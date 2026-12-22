// Terrain for the walkaround: a farm terrace by the fjord, mountains around.
// Shared by every style; the style only chooses colours and material.
import * as THREE from 'three';
import { ImprovedNoise } from 'three/addons/math/ImprovedNoise.js';

export const WORLD = 260, LIMIT = 95, WATER_Y = -0.6;
const perlin = new ImprovedNoise();
export const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const lerp = THREE.MathUtils.lerp;
export function fbm(x, z, oct = 4, seed = 0) {
  let a = 1, f = 1, s = 0, n = 0;
  for (let i = 0; i < oct; i++) { s += a * perlin.noise(x * f, z * f, seed + i * 7.31); n += a; a *= 0.5; f *= 2.03; }
  return s / n;
}
let seed = 1234;
export const rand = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
export const resetRand = (s = 1234) => { seed = s; };

// Paths between the houses (kept free of grass and trees)
export const PATHS = [
  [[0, 0], [-7, 4], [-13, 6]],
  [[0, 0], [8, -1], [14, -3]],
  [[0, 0], [3, 9], [5, 18], [4, 27], [3, 33]],
  [[0, 0], [-2, -9], [-9, -15]],
  [[0, 0], [1, -16], [0, -34], [3, -60]],
  [[14, -3], [19, -9], [22, -12]],
];
export function distToPaths(x, z) {
  let best = Infinity;
  for (const p of PATHS) for (let i = 0; i < p.length - 1; i++) {
    const [ax, az] = p[i], [bx, bz] = p[i + 1], dx = bx - ax, dz = bz - az;
    const t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz)));
    best = Math.min(best, Math.hypot(x - ax - t * dx, z - az - t * dz));
  }
  return best;
}
export const FIELD = { x0: -34, x1: -14, z0: -34, z1: -18 };
export const inField = (x, z, m = 0) => x > FIELD.x0 - m && x < FIELD.x1 + m && z > FIELD.z0 - m && z < FIELD.z1 + m;

function rawHeight(x, z) {
  const d = Math.hypot(x, z + 4);
  const flat = smooth(30, 72, d);
  let h = fbm(x * 0.012, z * 0.012, 4) * 6 * (0.12 + 0.88 * flat) + flat * 5;
  h = lerp(h, -5, smooth(28, 44, z));                                  // the fjord
  const rim = Math.hypot(x, Math.min(z, 12) * 1.1);
  h += Math.pow(smooth(62, 115, rim), 1.6) * 46 * (0.6 + 0.4 * fbm(x * 0.02, z * 0.02, 3, 3));
  // far shore across the fjord
  h = Math.max(h, lerp(-6, 24, smooth(95, 125, z)) + fbm(x * 0.03, z * 0.03, 3, 9) * 6);
  return h;
}

export function canvasTex(size, draw, { srgb = true, repeat = 1, w } = {}) {
  const c = document.createElement('canvas'); c.width = w ?? size; c.height = size;
  draw(c.getContext('2d'), c.width, c.height);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeat, repeat); t.anisotropy = 8;
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// S.ground: { palette:{grassA,grassB,dry,dirt,soil,rock,sand,mud,snow}, material(geo) }
export function buildTerrain(scene, S, Q) {
  const SEG = Q.terrainSeg, CELL = WORLD / SEG;
  const H = new Float32Array((SEG + 1) * (SEG + 1));
  const geo = new THREE.PlaneGeometry(WORLD, WORLD, SEG, SEG);
  geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), z = pos.getZ(i), y = rawHeight(x, z);
    pos.setY(i, y);
    H[Math.round((z + WORLD / 2) / CELL) * (SEG + 1) + Math.round((x + WORLD / 2) / CELL)] = y;
  }
  geo.computeVertexNormals();
  const P = Object.fromEntries(Object.entries(S.ground.palette).map(([k, v]) => [k, new THREE.Color(v)]));
  const col = new Float32Array(pos.count * 3), c = new THREE.Color(), nrm = geo.attributes.normal;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i), slope = 1 - nrm.getY(i);
    c.copy(P.grassA).lerp(P.grassB, smooth(-0.3, 0.4, fbm(x * 0.03, z * 0.03, 3, 11)));
    c.lerp(P.dry, smooth(0.15, 0.45, fbm(x * 0.015, z * 0.015, 3, 21)) * 0.6);
    c.lerp(P.dirt, 1 - smooth(0.9, 2.0, distToPaths(x, z)));
    c.lerp(P.dirt, 1 - smooth(3.5, 6, Math.hypot(x, z)));
    if (inField(x, z, 0.5)) c.lerp(P.soil, 0.85);
    c.lerp(P.sand, 1 - smooth(WATER_Y + 0.05, WATER_Y + 0.45, y));
    c.lerp(P.mud, 1 - smooth(WATER_Y - 1.5, WATER_Y, y));
    c.lerp(P.rock, Math.max(smooth(0.22, 0.42, slope), smooth(22, 32, y)));
    c.lerp(P.snow, smooth(36, 44, y) * (1 - smooth(0.45, 0.65, slope)));
    col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const mesh = new THREE.Mesh(geo, S.ground.material());
  mesh.receiveShadow = Q.shadows;
  scene.add(mesh);

  const platforms = [];
  const addPlatform = (x0, x1, z0, z1, y) => platforms.push({ x0, x1, z0, z1, y });
  function groundAt(x, z) {
    const fx = Math.min(SEG - 0.001, Math.max(0, (x + WORLD / 2) / CELL));
    const fz = Math.min(SEG - 0.001, Math.max(0, (z + WORLD / 2) / CELL));
    const ix = fx | 0, iz = fz | 0, tx = fx - ix, tz = fz - iz, R = SEG + 1;
    return lerp(lerp(H[iz * R + ix], H[iz * R + ix + 1], tx), lerp(H[(iz + 1) * R + ix], H[(iz + 1) * R + ix + 1], tx), tz);
  }
  function heightAt(x, z) {
    let h = groundAt(x, z);
    for (const p of platforms) if (x > p.x0 && x < p.x1 && z > p.z0 && z < p.z1) h = Math.max(h, p.y);
    return h;
  }
  const slopeAt = (x, z) => Math.hypot(groundAt(x + 1, z) - groundAt(x - 1, z), groundAt(x, z + 1) - groundAt(x, z - 1)) / 2;

  const GC = 6, grid = new Map(), key = (cx, cz) => cx * 10007 + cz;
  function addCollider(x, z, r) {
    const k = key(Math.floor(x / GC), Math.floor(z / GC));
    if (!grid.has(k)) grid.set(k, []);
    grid.get(k).push({ x, z, r });
  }
  function addBoxCollider(x, z, w, d, rot) {
    const r = Math.min(w, d) / 2, long = Math.max(w, d), n = Math.max(1, Math.ceil(long / (r * 1.5)));
    const ax = w >= d ? 1 : 0;
    for (let i = 0; i < n; i++) {
      const o = (i / Math.max(1, n - 1) - 0.5) * (long - 2 * r);
      const lx = ax ? o : 0, lz = ax ? 0 : o;
      addCollider(x + lx * Math.cos(rot) + lz * Math.sin(rot), z - lx * Math.sin(rot) + lz * Math.cos(rot), r);
    }
  }
  function blocked(x, z, r) {
    if (Math.abs(x) > LIMIT || Math.abs(z) > LIMIT) return true;
    const cx = Math.floor(x / GC), cz = Math.floor(z / GC);
    for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) {
      const list = grid.get(key(cx + i, cz + j));
      if (list) for (const o of list) if (Math.hypot(x - o.x, z - o.z) < o.r + r) return true;
    }
    return false;
  }
  const clear = [];
  const addClear = (x, z, r) => clear.push({ x, z, r });
  const isClear = (x, z, m = 0) => clear.some(q => Math.hypot(x - q.x, z - q.z) < q.r + m);
  return { mesh, heightAt, groundAt, slopeAt, addPlatform, addCollider, addBoxCollider, blocked, addClear, isClear, WATER_Y };
}
