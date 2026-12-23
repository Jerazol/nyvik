// Terrain: a farming village on a flat terrace, a fjord to the south, mountains around.
// Also owns height lookup, colliders, paths and the shared canvas-texture helpers.
import * as THREE from 'three';
import { ImprovedNoise } from 'three/addons/math/ImprovedNoise.js';
import { buildWater } from './style.js';

export const WORLD = 240, LIMIT = 112, WATER_Y = -0.6;

const perlin = new ImprovedNoise();
export const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const lerp = THREE.MathUtils.lerp;
export function fbm(x, z, oct = 4, seed = 0) {
  let a = 1, f = 1, s = 0, n = 0;
  for (let i = 0; i < oct; i++) { s += a * perlin.noise(x * f, z * f, seed + i * 7.31); n += a; a *= 0.5; f *= 2.03; }
  return s / n;
}
let seed = 4242;
export const rand = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;

// Village paths (polylines) – coloured as dirt and kept free of vegetation
export const PATHS = [
  [[0, 0], [-6, 4], [-11, 6]],                     // Gunhild
  [[0, 0], [7, -1], [12, -2]],                     // the forge
  [[0, 0], [4, 8], [8, 15], [10, 24], [5, 33], [4, 37]], // well, market stand, jetty
  [[0, 0], [-2, -8], [-8, -13]],                   // law stone, Sigrid
  [[0, 0], [-1, -14], [0, -30], [2, -55], [0, -100]], // north road
  [[0, 0], [-10, -2], [-17, -3]],                  // guard house
  [[-1, -18], [-10, -24], [-16, -27]],             // the field
  [[12, -2], [19, -8], [20, -11]],                 // Ivar's house
];
export function distToPaths(x, z) {
  let best = Infinity;
  for (const path of PATHS) for (let i = 0; i < path.length - 1; i++) {
    const [ax, az] = path[i], [bx, bz] = path[i + 1];
    const dx = bx - ax, dz = bz - az;
    const t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz)));
    best = Math.min(best, Math.hypot(x - ax - t * dx, z - az - t * dz));
  }
  return best;
}
export const FIELD = { x0: -30, x1: -6, z0: -42, z1: -24 };
export const inField = (x, z, m = 0) => x > FIELD.x0 - m && x < FIELD.x1 + m && z > FIELD.z0 - m && z < FIELD.z1 + m;

function rawHeight(x, z) {
  const d = Math.hypot(x, z + 4);
  const flat = smooth(32, 75, d);
  let h = fbm(x * 0.012, z * 0.012, 4) * 7 * (0.12 + 0.88 * flat) + flat * 5;
  h = lerp(h, -5, smooth(30, 46, z));                                 // the fjord
  const rim = Math.hypot(x, Math.min(z, 10) * 1.15);
  h += Math.pow(smooth(68, 118, rim), 1.6) * 42 * (0.6 + 0.4 * fbm(x * 0.02, z * 0.02, 3, 3)); // mountains
  return h;
}

// ---------------------------------------------------------------- textures
export function canvasTex(size, draw, { srgb = true, repeat = 1, w } = {}) {
  const c = document.createElement('canvas'); c.width = w ?? size; c.height = size;
  draw(c.getContext('2d'), c.width, c.height);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeat, repeat); t.anisotropy = 4;
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
const groundDetail = () => canvasTex(256, (ctx, s) => {
  ctx.fillStyle = '#d6d6d6'; ctx.fillRect(0, 0, s, s);
  for (let i = 0; i < 2600; i++) {
    const v = 150 + Math.random() * 105 | 0; ctx.fillStyle = `rgb(${v},${v},${v})`;
    ctx.fillRect(Math.random() * s, Math.random() * s, 1 + Math.random() * 1.5, 2 + Math.random() * 5);
  }
}, { repeat: 70 });

// ---------------------------------------------------------------- build
// Ponds (an act's `ponds`): a bowl with a flat bog around it. Each gets `level`, its water surface.
function pondHeight(h, x, z, ponds) {
  for (const p of ponds) {
    const d = Math.hypot(x - p.x, z - p.z);
    if (d > p.r + 9) continue;
    const rim = p.level + 0.18;
    h = lerp(h, rim, 1 - smooth(p.r, p.r + 9, d));                      // the bog: nearly flat
    if (d < p.r) h = rim - (p.depth ?? 1.4) * smooth(0, 0.7, 1 - d / p.r); // the bowl
  }
  return h;
}

export function buildTerrain(scene, preset, { era = 'bygd', ponds = [] } = {}) {
  ponds = ponds.map(p => ({ ...p, level: p.level ?? rawHeight(p.x, p.z) - 0.1 }));
  const inPond = (x, z, m = 0) => ponds.some(p => Math.hypot(x - p.x, z - p.z) < p.r + m);
  const modern = era === 'by', camp = era === 'leir';   // leir: Act I, before the village – no paths, no field
  const SEG = preset.terrainSeg, CELL = WORLD / SEG;
  const H = new Float32Array((SEG + 1) * (SEG + 1));
  const geo = new THREE.PlaneGeometry(WORLD, WORLD, SEG, SEG);
  geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), z = pos.getZ(i), y = ponds.length ? pondHeight(rawHeight(x, z), x, z, ponds) : rawHeight(x, z);
    pos.setY(i, y);
    H[Math.round((z + WORLD / 2) / CELL) * (SEG + 1) + Math.round((x + WORLD / 2) / CELL)] = y;
  }
  geo.computeVertexNormals();

  const C = {
    grassA: new THREE.Color(0x4f6e2a), grassB: new THREE.Color(0x6a8434), dry: new THREE.Color(0x7e7446),
    dirt: new THREE.Color(0x6e573c), soil: new THREE.Color(0x4e3c2a), rock: new THREE.Color(0x6e6b66),
    asphalt: new THREE.Color(0x48484a), pitch: new THREE.Color(0x3f6e2c),
    sand: new THREE.Color(0xa0907a), mud: new THREE.Color(0x3e3a2e), snow: new THREE.Color(0xe9eef2),
    bog: new THREE.Color(0x6e6a3a),
  };
  const col = new Float32Array(pos.count * 3), c = new THREE.Color(), nrm = geo.attributes.normal;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i), slope = 1 - nrm.getY(i);
    c.copy(C.grassA).lerp(C.grassB, smooth(-0.3, 0.4, fbm(x * 0.03, z * 0.03, 3, 11)));
    c.lerp(C.dry, smooth(0.15, 0.45, fbm(x * 0.015, z * 0.015, 3, 21)) * 0.6);
    if (modern) {                       // roads and a paved square; the field is a football pitch
      c.lerp(C.asphalt, 1 - smooth(1.6, 2.3, distToPaths(x, z)));
      c.lerp(C.asphalt, 1 - smooth(8, 9, Math.hypot(x, z)));
      if (inField(x, z, 0.5)) c.copy(C.pitch);
    } else if (camp) {
      c.lerp(C.dirt, (1 - smooth(3, 6, Math.hypot(x, z))) * 0.85);
    } else {
      c.lerp(C.dirt, 1 - smooth(0.9, 2.0, distToPaths(x, z)));
      c.lerp(C.dirt, 1 - smooth(4, 7, Math.hypot(x, z)));
      if (inField(x, z, 0.5)) c.lerp(C.soil, 0.8);
    }
    for (const p of ponds) {                // bog colours around the pond, mud at its edge
      const d = Math.hypot(x - p.x, z - p.z);
      c.lerp(C.bog, (1 - smooth(p.r + 1, p.r + 7, d)) * (0.55 + 0.3 * fbm(x * 0.3, z * 0.3, 2, 5)));
      c.lerp(C.mud, 1 - smooth(p.r - 0.6, p.r + 0.8, d));
    }
    c.lerp(C.sand, 1 - smooth(WATER_Y + 0.05, WATER_Y + 0.5, y));
    c.lerp(C.mud, 1 - smooth(WATER_Y - 1.5, WATER_Y, y));
    c.lerp(C.rock, Math.max(smooth(0.22, 0.4, slope), smooth(20, 30, y)));
    c.lerp(C.snow, smooth(36, 44, y) * (1 - smooth(0.4, 0.6, slope)));
    col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const mesh = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, map: groundDetail(), roughness: 1 }));
  mesh.receiveShadow = preset.shadows;
  scene.add(mesh);

  // Walkable platforms above the terrain (the jetty): { x0, x1, z0, z1, y }
  const platforms = [];
  const addPlatform = (x0, x1, z0, z1, y) => platforms.push({ x0, x1, z0, z1, y });
  function heightAt(x, z) {
    let h = groundAt(x, z);
    for (const p of platforms) if (x > p.x0 && x < p.x1 && z > p.z0 && z < p.z1) h = Math.max(h, p.y);
    return h;
  }
  function groundAt(x, z) {
    const fx = Math.min(SEG - 0.001, Math.max(0, (x + WORLD / 2) / CELL));
    const fz = Math.min(SEG - 0.001, Math.max(0, (z + WORLD / 2) / CELL));
    const ix = fx | 0, iz = fz | 0, tx = fx - ix, tz = fz - iz, R = SEG + 1;
    return lerp(lerp(H[iz * R + ix], H[iz * R + ix + 1], tx), lerp(H[(iz + 1) * R + ix], H[(iz + 1) * R + ix + 1], tx), tz);
  }
  const slopeAt = (x, z) => Math.hypot(heightAt(x + 1, z) - heightAt(x - 1, z), heightAt(x, z + 1) - heightAt(x, z - 1)) / 2;

  // Colliders in a spatial hash
  const GC = 6, grid = new Map(), key = (cx, cz) => cx * 10007 + cz;
  function addCollider(x, z, r) {
    const k = key(Math.floor(x / GC), Math.floor(z / GC));
    if (!grid.has(k)) grid.set(k, []);
    const c = { x, z, r }; grid.get(k).push(c); return c;
  }
  // Box collider approximated by a row of circles
  function addBoxCollider(x, z, w, d, rot) {
    const r = Math.min(w, d) / 2, long = Math.max(w, d), n = Math.max(1, Math.ceil(long / (r * 1.5)));
    const ax = w >= d ? 1 : 0;
    for (let i = 0; i < n; i++) {
      const o = (i / Math.max(1, n - 1) - 0.5) * (long - 2 * r);
      const lx = ax ? o : 0, lz = ax ? 0 : o;
      addCollider(x + lx * Math.cos(rot) + lz * Math.sin(rot), z - lx * Math.sin(rot) + lz * Math.cos(rot), r);
    }
  }
  // Interiors are built far outside the landscape; zones let the player walk there.
  const zones = [];
  const addZone = (x0, x1, z0, z1) => zones.push({ x0, x1, z0, z1 });
  function blocked(x, z, r) {
    if ((Math.abs(x) > LIMIT || Math.abs(z) > LIMIT) && !zones.some(q => x > q.x0 && x < q.x1 && z > q.z0 && z < q.z1)) return true;
    const cx = Math.floor(x / GC), cz = Math.floor(z / GC);
    for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) {
      const list = grid.get(key(cx + i, cz + j));
      if (list) for (const o of list) if (Math.hypot(x - o.x, z - o.z) < o.r + r) return true;
    }
    return false;
  }

  // places that must stay free of trees and rocks (camp spots, memory shards)
  const clear = [];
  const addClear = (x, z, r) => clear.push({ x, z, r });
  const isClear = (x, z, m = 0) => clear.some(c => Math.hypot(x - c.x, z - c.z) < c.r + m);
  const water = buildWater(scene, { groundAt }, preset);     // the fjord, with foam along the shore
  return { addClear, isClear, inPond, ponds, era, heightAt, groundAt, addPlatform, addZone, modern, camp, slopeAt, addCollider, addBoxCollider, blocked, WATER_Y, water };
}
