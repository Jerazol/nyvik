// World: terrain, sky, water, vegetation, campfire and props.
import * as THREE from 'three';
import { ImprovedNoise } from 'three/addons/math/ImprovedNoise.js';
import { Sky } from 'three/addons/objects/Sky.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

export const WORLD = 400, SEG = 220, CELL = WORLD / SEG, WATER_Y = -1.0, LIMIT = 185;
export const LAKE = { x: 52, z: -44, r: 26 };
const PATH = [[0, 0], [5, -6], [13, -10], [22, -17], [30, -24], [38, -31]];

// ---------------------------------------------------------------------------
// Noise helpers
// ---------------------------------------------------------------------------
const perlin = new ImprovedNoise();
const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const lerp = THREE.MathUtils.lerp;
export function fbm(x, z, oct = 5, seed = 0) {
  let a = 1, f = 1, s = 0, n = 0;
  for (let i = 0; i < oct; i++) { s += a * perlin.noise(x * f, z * f, seed + i * 7.31); n += a; a *= 0.5; f *= 2.03; }
  return s / n;
}
// Deterministic pseudo random, so the world is the same on every load
let seed = 1337;
const rand = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;

function distToPath(x, z) {
  let best = Infinity;
  for (let i = 0; i < PATH.length - 1; i++) {
    const [ax, az] = PATH[i], [bx, bz] = PATH[i + 1];
    const dx = bx - ax, dz = bz - az;
    const t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz)));
    best = Math.min(best, Math.hypot(x - ax - t * dx, z - az - t * dz));
  }
  return best;
}

function rawHeight(x, z) {
  const d = Math.hypot(x, z);
  const flat = smooth(16, 60, d);
  let h = (fbm(x * 0.007, z * 0.007, 5) * 22 + 4) * flat
        + fbm(x * 0.04, z * 0.04, 3, 5) * (0.3 + 1.4 * flat);
  const ld = Math.hypot(x - LAKE.x, z - LAKE.z) / LAKE.r;           // lake basin
  h = lerp(h, -4.5 + ld * 2.5, 1 - smooth(0.55, 1.2, ld));
  const pd = distToPath(x, z);                                       // path is smoother and slightly sunken
  h = lerp(h, h * 0.6, 1 - smooth(1, 5, pd)) - (1 - smooth(0.6, 1.8, pd)) * 0.12;
  h += Math.pow(smooth(105, 200, d), 1.5) * 60 * (0.6 + 0.4 * fbm(x * 0.015, z * 0.015, 3, 3)); // mountain rim
  return h;
}

// ---------------------------------------------------------------------------
// Canvas textures
// ---------------------------------------------------------------------------
function canvasTex(size, draw, { srgb = true, repeat = 1 } = {}) {
  const c = document.createElement('canvas'); c.width = c.height = size;
  draw(c.getContext('2d'), size);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeat, repeat);
  t.anisotropy = 8;
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
const groundDetail = () => canvasTex(512, (ctx, s) => {
  ctx.fillStyle = '#d8d8d8'; ctx.fillRect(0, 0, s, s);
  for (let i = 0; i < 9000; i++) {
    const v = 150 + Math.random() * 105 | 0;
    ctx.fillStyle = `rgb(${v},${v},${v})`;
    const x = Math.random() * s, y = Math.random() * s, l = 2 + Math.random() * 6;
    ctx.fillRect(x, y, 1 + Math.random() * 1.5, l);
  }
}, { repeat: 90 });

const grassBlades = () => canvasTex(128, (ctx, s) => {
  for (let i = 0; i < 22; i++) {
    const x0 = 10 + Math.random() * (s - 20), lean = (Math.random() - 0.5) * 50, h = s * (0.45 + Math.random() * 0.55), w = 3 + Math.random() * 4;
    const g = ctx.createLinearGradient(0, s, 0, s - h);
    const hue = 62 + Math.random() * 26, l = 22 + Math.random() * 14;
    g.addColorStop(0, `hsl(${hue},35%,${l * 0.5}%)`); g.addColorStop(1, `hsl(${hue - 6},38%,${l + 14}%)`);
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.moveTo(x0 - w, s);
    ctx.quadraticCurveTo(x0 + lean * 0.3, s - h * 0.6, x0 + lean, s - h);
    ctx.quadraticCurveTo(x0 + lean * 0.3 + w * 0.5, s - h * 0.6, x0 + w, s);
    ctx.fill();
  }
});

const birchBark = () => canvasTex(128, (ctx, s) => {
  ctx.fillStyle = '#e4e0d6'; ctx.fillRect(0, 0, s, s);
  for (let i = 0; i < 40; i++) {
    ctx.fillStyle = `rgba(30,28,25,${0.5 + Math.random() * 0.5})`;
    const y = Math.random() * s, w = 8 + Math.random() * 30;
    ctx.fillRect(Math.random() * s, y, w, 1 + Math.random() * 3);
  }
});

const barkTex = () => canvasTex(128, (ctx, s) => {
  ctx.fillStyle = '#5a4433'; ctx.fillRect(0, 0, s, s);
  for (let i = 0; i < 60; i++) {
    const v = 40 + Math.random() * 50 | 0;
    ctx.strokeStyle = `rgb(${v},${v * 0.8 | 0},${v * 0.6 | 0})`; ctx.lineWidth = 1 + Math.random() * 3;
    const x = Math.random() * s; ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + (Math.random() - 0.5) * 10, s); ctx.stroke();
  }
});

// Tileable normal map from a sum of integer-frequency sine waves
function waterNormals(size = 256) {
  const waves = Array.from({ length: 14 }, () => ({
    kx: Math.round((Math.random() - 0.5) * 16), ky: Math.round((Math.random() - 0.5) * 16), p: Math.random() * 6.28, a: Math.random(),
  }));
  const H = (x, y) => waves.reduce((s, w) => s + w.a * Math.sin((w.kx * x + w.ky * y) * 2 * Math.PI / size + w.p), 0);
  return canvasTex(size, (ctx, s) => {
    const img = ctx.createImageData(s, s);
    for (let y = 0; y < s; y++) for (let x = 0; x < s; x++) {
      const dx = H(x + 1, y) - H(x - 1, y), dy = H(x, y + 1) - H(x, y - 1);
      const n = new THREE.Vector3(-dx * 0.6, -dy * 0.6, 1).normalize();
      const i = (y * s + x) * 4;
      img.data[i] = (n.x * 0.5 + 0.5) * 255; img.data[i + 1] = (n.y * 0.5 + 0.5) * 255; img.data[i + 2] = (n.z * 0.5 + 0.5) * 255; img.data[i + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);
  }, { srgb: false, repeat: 30 });
}

const softDot = (inner, outer) => canvasTex(64, (ctx, s) => {
  const g = ctx.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
  g.addColorStop(0, inner); g.addColorStop(1, outer);
  ctx.fillStyle = g; ctx.fillRect(0, 0, s, s);
});

// Displace vertices with noise. Hashing by position keeps duplicated seam vertices together.
function roughen(geo, amount, freq = 1.3, s = 0) {
  const p = geo.attributes.position, v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    const n = perlin.noise(v.x * freq + s, v.y * freq + s * 2, v.z * freq);
    v.multiplyScalar(1 + n * amount);
    p.setXYZ(i, v.x, v.y, v.z);
  }
  geo.computeVertexNormals();
  return geo;
}

// ---------------------------------------------------------------------------
// Build
// ---------------------------------------------------------------------------
export function buildWorld(renderer, scene) {
  const updaters = [];
  const std = (o) => new THREE.MeshStandardMaterial({ roughness: 0.9, ...o });

  // --- Sky + image based lighting -----------------------------------------
  const sunDir = new THREE.Vector3().setFromSphericalCoords(1, THREE.MathUtils.degToRad(90 - 30), THREE.MathUtils.degToRad(35));
  const sky = new Sky();
  sky.scale.setScalar(5000);
  const u = sky.material.uniforms;
  u.turbidity.value = 5; u.rayleigh.value = 1.4; u.mieCoefficient.value = 0.004; u.mieDirectionalG.value = 0.82;
  u.sunPosition.value.copy(sunDir);
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene(); envScene.add(sky);
  const env = pmrem.fromScene(envScene).texture;
  scene.add(sky);
  scene.environment = env;

  const FOG = new THREE.Color(0xaebfcc);
  scene.fog = new THREE.FogExp2(FOG, 0.0085);

  const hemi = new THREE.HemisphereLight(0xc8dcff, 0x4a4630, 0.35);
  scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xffeccc, 3.2);
  sun.castShadow = true;
  sun.shadow.mapSize.set(4096, 4096);
  Object.assign(sun.shadow.camera, { left: -55, right: 55, top: 55, bottom: -55, near: 1, far: 260 });
  sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.04;
  scene.add(sun, sun.target);

  // --- Terrain ----------------------------------------------------------
  const H = new Float32Array((SEG + 1) * (SEG + 1));
  const geo = new THREE.PlaneGeometry(WORLD, WORLD, SEG, SEG);
  geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), z = pos.getZ(i), y = rawHeight(x, z);
    pos.setY(i, y);
    const ix = Math.round((x + WORLD / 2) / CELL), iz = Math.round((z + WORLD / 2) / CELL);
    H[iz * (SEG + 1) + ix] = y;
  }
  geo.computeVertexNormals();

  const col = new Float32Array(pos.count * 3);
  const C = {
    grassA: new THREE.Color(0x435426), grassB: new THREE.Color(0x5a6631), dry: new THREE.Color(0x7a7246),
    dirt: new THREE.Color(0x6a5238), rock: new THREE.Color(0x6e6b66), sand: new THREE.Color(0xa8966e),
    mud: new THREE.Color(0x4a4232), snow: new THREE.Color(0xe9eef2),
  };
  const c = new THREE.Color(), nrm = geo.attributes.normal;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i), slope = 1 - nrm.getY(i);
    c.copy(C.grassA).lerp(C.grassB, smooth(-0.3, 0.4, fbm(x * 0.03, z * 0.03, 3, 11)));
    c.lerp(C.dry, smooth(0.15, 0.45, fbm(x * 0.012, z * 0.012, 3, 21)) * 0.7);
    c.lerp(C.dirt, smooth(0.28, 0.42, fbm(x * 0.06, z * 0.06, 3, 31)) * 0.8);
    c.lerp(C.dirt, 1 - smooth(1.0, 2.4, distToPath(x, z)));
    c.lerp(C.dirt, 1 - smooth(3, 7, Math.hypot(x, z)));
    c.lerp(C.sand, 1 - smooth(WATER_Y + 0.4, WATER_Y + 1.3, y));
    c.lerp(C.mud, 1 - smooth(WATER_Y - 1.5, WATER_Y, y));
    c.lerp(C.rock, Math.max(smooth(0.2, 0.38, slope), smooth(22, 32, y)));
    c.lerp(C.snow, smooth(42, 50, y) * (1 - smooth(0.35, 0.55, slope)));
    col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const terrain = new THREE.Mesh(geo, std({ vertexColors: true, map: groundDetail(), roughness: 1 }));
  terrain.receiveShadow = true;
  scene.add(terrain);

  function heightAt(x, z) {
    const fx = Math.min(SEG - 0.001, Math.max(0, (x + WORLD / 2) / CELL));
    const fz = Math.min(SEG - 0.001, Math.max(0, (z + WORLD / 2) / CELL));
    const ix = fx | 0, iz = fz | 0, tx = fx - ix, tz = fz - iz, R = SEG + 1;
    const a = H[iz * R + ix], b = H[iz * R + ix + 1], c2 = H[(iz + 1) * R + ix], d = H[(iz + 1) * R + ix + 1];
    return lerp(lerp(a, b, tx), lerp(c2, d, tx), tz);
  }
  const slopeAt = (x, z) => {
    const e = 1;
    return Math.hypot(heightAt(x + e, z) - heightAt(x - e, z), heightAt(x, z + e) - heightAt(x, z - e)) / (2 * e);
  };

  // --- Water -------------------------------------------------------------
  const wn = waterNormals();
  const water = new THREE.Mesh(new THREE.PlaneGeometry(WORLD, WORLD),
    new THREE.MeshStandardMaterial({ color: 0x1f3c44, roughness: 0.06, metalness: 0.15, normalMap: wn,
      normalScale: new THREE.Vector2(0.25, 0.25), transparent: true, opacity: 0.86 }));
  water.rotation.x = -Math.PI / 2; water.position.y = WATER_Y;
  water.receiveShadow = true;
  scene.add(water);
  updaters.push(dt => { wn.offset.x += dt * 0.006; wn.offset.y += dt * 0.004; });

  // --- Colliders (spatial hash) -----------------------------------------
  const GC = 6, grid = new Map();
  const key = (cx, cz) => cx * 10007 + cz;
  function addCollider(x, z, r) {
    const k = key(Math.floor(x / GC), Math.floor(z / GC));
    if (!grid.has(k)) grid.set(k, []);
    grid.get(k).push({ x, z, r });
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

  const dry = (x, z, margin = 0.5) => heightAt(x, z) > WATER_Y + margin;
  const clearOf = (x, z) => Math.hypot(x, z) > 24 && distToPath(x, z) > 3;

  // --- Trees -----------------------------------------------------------
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), tint = new THREE.Color();
  function instanced(geo, mat, list, { cast = true, colorJitter = 0 } = {}) {
    const im = new THREE.InstancedMesh(geo, mat, list.length);
    list.forEach((t, i) => {
      q.setFromAxisAngle(up, t.rot);
      m4.compose(new THREE.Vector3(t.x, t.y, t.z), q, new THREE.Vector3(t.sx ?? t.s, t.sy ?? t.s, t.sz ?? t.s));
      im.setMatrixAt(i, m4);
      if (colorJitter) im.setColorAt(i, tint.setRGB(1 - colorJitter * t.c1, 1 - colorJitter * t.c2 * 0.6, 1 - colorJitter * t.c1 * 0.8));
    });
    im.castShadow = cast; im.receiveShadow = true;
    scene.add(im);
    return im;
  }

  // Pine geometry
  const pineTrunk = new THREE.CylinderGeometry(0.1, 0.24, 4, 7); pineTrunk.translate(0, 2, 0);
  const pineFoliage = mergeGeometries([0, 1, 2, 3, 4].map(i => {
    const r = 1.9 - i * 0.35, h = 2.4 - i * 0.22;
    const g = new THREE.ConeGeometry(r, h, 10, 2); g.translate(0, 2.0 + i * 1.05 + h / 2, 0);
    return roughen(g.toNonIndexed(), 0.08, 1.7, i);
  }));
  // Birch geometry
  const birchTrunk = new THREE.CylinderGeometry(0.08, 0.15, 5.5, 8); birchTrunk.translate(0, 2.75, 0);
  const birchFoliage = mergeGeometries(Array.from({ length: 11 }, (_, i) => {
    const a = i * 2.4, r = 0.55 + (i % 3) * 0.15, rad = i === 0 ? 0 : 0.5 + (i % 4) * 0.25;
    const g = roughen(new THREE.IcosahedronGeometry(r, 1), 0.35, 2.2, i * 3);
    g.translate(Math.cos(a) * rad, 3.9 + (i / 11) * 2.8, Math.sin(a) * rad);
    return g;
  }));

  const pines = [], birches = [], rocks = [[], [], []], bushes = [];
  for (let i = 0; i < 9000 && pines.length + birches.length < 2300; i++) {
    const x = (rand() - 0.5) * 2 * LIMIT, z = (rand() - 0.5) * 2 * LIMIT;
    if (!clearOf(x, z) || !dry(x, z, 0.6)) continue;
    const y = heightAt(x, z);
    if (y > 34 || slopeAt(x, z) > 0.7) continue;
    if (fbm(x * 0.018, z * 0.018, 3, 41) + rand() * 0.35 < 0.02) continue; // forest clusters & glades
    const s = 0.75 + rand() * 0.8;
    const birch = fbm(x * 0.02, z * 0.02, 2, 51) > 0.12 && y < 18;
    const t = { x, y: y - 0.1, z, s, rot: rand() * 6.28, c1: rand(), c2: rand() };
    (birch ? birches : pines).push(t);
    addCollider(x, z, (birch ? 0.18 : 0.28) * s + 0.1);
  }
  const bark = barkTex(), bbark = birchBark();
  instanced(pineTrunk, std({ map: bark }), pines);
  instanced(pineFoliage, std({ color: 0x263d22, flatShading: true }), pines, { colorJitter: 0.35 });
  instanced(birchTrunk, std({ map: bbark }), birches);
  instanced(birchFoliage, std({ color: 0x4f6e2c, flatShading: true }), birches, { colorJitter: 0.35 });

  // Rocks
  const rockGeos = [0, 1, 2].map(i => { const g = roughen(new THREE.IcosahedronGeometry(1, 1), 0.35, 1.1, i * 9); g.scale(1, 0.65, 0.9); return g; });
  for (let i = 0; i < 1400; i++) {
    const x = (rand() - 0.5) * 2 * LIMIT, z = (rand() - 0.5) * 2 * LIMIT;
    if (Math.hypot(x, z) < 9 || distToPath(x, z) < 2) continue;
    const s = rand() < 0.15 ? 1.5 + rand() * 2 : 0.25 + rand() * 0.8;
    if (rand() > 0.45 && slopeAt(x, z) < 0.3) continue; // more rocks on slopes
    const y = heightAt(x, z) - s * 0.25;
    rocks[i % 3].push({ x, y, z, s, rot: rand() * 6.28, c1: rand(), c2: rand() });
    if (s > 0.8) addCollider(x, z, s * 0.85);
  }
  const rockMat = std({ color: 0x7a7670, flatShading: true });
  rocks.forEach((list, i) => instanced(rockGeos[i], rockMat, list, { colorJitter: 0.3 }));

  // Bushes
  const bushGeo = mergeGeometries([[0, 0.35, 0, 0.55], [0.45, 0.28, 0.1, 0.42], [-0.35, 0.3, -0.2, 0.45], [0.1, 0.6, -0.1, 0.4]].map(([x, y, z, r], i) => {
    const g = roughen(new THREE.IcosahedronGeometry(r, 1), 0.3, 2.5, 77 + i); g.translate(x, y, z); return g; }));
  for (let i = 0; i < 3000 && bushes.length < 500; i++) {
    const x = (rand() - 0.5) * 2 * LIMIT, z = (rand() - 0.5) * 2 * LIMIT;
    const d = Math.hypot(x, z);
    if (d < 14 || distToPath(x, z) < 2 || !dry(x, z, 0.4) || heightAt(x, z) > 30) continue;
    bushes.push({ x, y: heightAt(x, z) - 0.1, z, s: 0.6 + rand() * 0.9, rot: rand() * 6.28, c1: rand(), c2: rand() });
  }
  instanced(bushGeo, std({ color: 0x34482a, flatShading: true }), bushes, { colorJitter: 0.35 });

  // --- Grass (instanced tufts swaying in the wind) ----------------------
  const timeU = { value: 0 };
  {
    const a = new THREE.PlaneGeometry(0.7, 0.42); a.translate(0, 0.21, 0);
    const b = a.clone(); b.rotateY(Math.PI / 3);
    const c3 = a.clone(); c3.rotateY(-Math.PI / 3);
    const tuft = mergeGeometries([a, b, c3]);
    const n = tuft.attributes.normal; for (let i = 0; i < n.count; i++) n.setXYZ(i, 0, 1, 0); // lit like the ground
    const mat = std({ map: grassBlades(), alphaTest: 0.45, side: THREE.DoubleSide, roughness: 1 });
    mat.onBeforeCompile = sh => {
      sh.uniforms.uTime = timeU;
      sh.vertexShader = 'uniform float uTime;\n' + sh.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
        float gh = clamp(position.y / 0.42, 0.0, 1.0);
        #ifdef USE_INSTANCING
          vec2 ip = instanceMatrix[3].xz;
        #else
          vec2 ip = vec2(0.0);
        #endif
        float gust = sin(uTime * 1.3 + ip.x * 0.11 + ip.y * 0.07) * 0.5 + 0.5;
        float sway = (sin(uTime * 2.2 + ip.x * 0.7 + ip.y * 0.5) * 0.6 + 0.4) * (0.4 + gust);
        transformed.x += sway * gh * gh * 0.1;
        transformed.z += sway * gh * gh * 0.06;`);
    };
    const list = [];
    for (let i = 0; i < 220000 && list.length < 70000; i++) {
      const r = Math.sqrt(rand()) * 95, a2 = rand() * 6.28;
      const x = Math.cos(a2) * r, z = Math.sin(a2) * r;
      if (Math.hypot(x, z) < 4.5 || distToPath(x, z) < 1.1 || !dry(x, z, 0.5) || slopeAt(x, z) > 0.5) continue;
      if (fbm(x * 0.08, z * 0.08, 2, 61) + rand() * 0.5 < 0.0) continue;
      const s = 0.55 + rand() * 0.5;
      list.push({ x, y: heightAt(x, z) - 0.03, z, s, sy: s * (0.75 + rand() * 0.5), rot: rand() * 6.28, c1: rand(), c2: rand() });
    }
    instanced(tuft, mat, list, { cast: false, colorJitter: 0.3 });

    // Small flowers among the grass
    const flowerGeo = new THREE.IcosahedronGeometry(0.05, 0); flowerGeo.translate(0, 0.36, 0);
    const fl = list.filter(() => rand() < 0.06).map(t => ({ ...t, s: 1, sy: 1 }));
    const fm = instanced(flowerGeo, std({ color: 0xffffff, roughness: 0.6 }), fl, { cast: false });
    const palette = [0xf2efe6, 0xf3d34a, 0xb88be0, 0xe86a6a, 0x7aa7ef];
    fl.forEach((_, i) => fm.setColorAt(i, tint.setHex(palette[i % palette.length])));
  }
  updaters.push((dt, t) => { timeU.value = t; });

  // --- Camp: fire, tents, benches, cart --------------------------------
  const camp = new THREE.Group(); scene.add(camp);
  const place = (obj, x, z, yOff = 0) => { obj.position.set(x, heightAt(x, z) + yOff, z); camp.add(obj); return obj; };
  const stoneMat = std({ color: 0x77736c, flatShading: true });
  const woodMat = std({ map: bark });
  for (let i = 0; i < 12; i++) {
    const a = i / 12 * Math.PI * 2;
    const s = new THREE.Mesh(roughen(new THREE.IcosahedronGeometry(0.22, 1), 0.3, 3, i), stoneMat);
    s.castShadow = s.receiveShadow = true; place(s, Math.cos(a) * 0.95, Math.sin(a) * 0.95, 0.08);
  }
  for (let i = 0; i < 5; i++) {
    const l = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 1.3, 7), woodMat);
    l.rotation.set(Math.PI / 2 - 0.55, i * Math.PI * 2 / 5, 0, 'YXZ'); l.castShadow = true;
    place(l, 0, 0, 0.32);
  }
  addCollider(0, 0, 1.2);

  // Flames and smoke from recycled sprites
  const flameTex = softDot('rgba(255,240,200,1)', 'rgba(255,120,20,0)');
  const smokeTex = softDot('rgba(120,120,120,.55)', 'rgba(120,120,120,0)');
  const fireBase = new THREE.Vector3(0, heightAt(0, 0) + 0.2, 0);
  const flames = Array.from({ length: 14 }, (_, i) => {
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: flameTex, blending: THREE.AdditiveBlending, depthWrite: false, color: 0xffa040, fog: false }));
    sp.userData.life = i / 14; camp.add(sp); return sp;
  });
  const smokes = Array.from({ length: 12 }, (_, i) => {
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: smokeTex, depthWrite: false, transparent: true }));
    sp.userData.life = i / 12; sp.userData.dx = (rand() - 0.5); camp.add(sp); return sp;
  });
  const fireLight = new THREE.PointLight(0xff8a3a, 30, 30, 2);
  fireLight.position.copy(fireBase).add(new THREE.Vector3(0, 0.8, 0));
  fireLight.castShadow = false;
  camp.add(fireLight);
  updaters.push((dt, t) => {
    for (const f of flames) {
      let l = f.userData.life += dt * 1.6;
      if (l > 1) { l = f.userData.life = 0; f.userData.ox = (Math.random() - 0.5) * 0.5; f.userData.oz = (Math.random() - 0.5) * 0.5; }
      const ox = f.userData.ox ?? 0, oz = f.userData.oz ?? 0;
      f.position.set(fireBase.x + ox * (1 - l), fireBase.y + l * 1.3, fireBase.z + oz * (1 - l));
      const s = (1 - l) * 0.9 + 0.15; f.scale.set(s, s * 1.4, 1);
      f.material.opacity = Math.sin(l * Math.PI);
      f.material.color.setHSL(0.08 - l * 0.05, 1, 0.55);
    }
    for (const s of smokes) {
      let l = s.userData.life += dt * 0.12;
      if (l > 1) l = s.userData.life = 0;
      s.position.set(fireBase.x + s.userData.dx * l * 2 + l * l * 2, fireBase.y + 1.2 + l * 7, fireBase.z + l * 1.2);
      const sc = 0.6 + l * 3.5; s.scale.set(sc, sc, 1);
      s.material.opacity = Math.sin(l * Math.PI) * 0.5;
    }
    fireLight.intensity = 26 + Math.sin(t * 17) * 3 + Math.sin(t * 7.3) * 4;
  });

  // Tents
  const canvasMat = std({ color: 0xb9a888, side: THREE.DoubleSide, roughness: 1 });
  function tent(x, z, rot, color) {
    const g = new THREE.Group();
    const body = new THREE.Mesh(new THREE.ConeGeometry(1.9, 2.3, 4, 1, true), color ? std({ color, side: THREE.DoubleSide, roughness: 1 }) : canvasMat);
    body.rotation.y = Math.PI / 4; body.position.y = 1.15; body.scale.z = 1.5;
    const door = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 1.4), std({ color: 0x1c1712 }));
    door.position.set(0, 0.6, 1.36 * 1.5 * 0.7); door.rotation.x = -0.3;
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 2.6), woodMat); pole.position.y = 1.3;
    for (const m of [body, door, pole]) { m.castShadow = m.receiveShadow = true; g.add(m); }
    g.rotation.y = rot;
    place(g, x, z, -0.05);
    addCollider(x, z, 1.7);
  }
  tent(-9, -6, Math.atan2(9, 6));
  tent(-11, 3, Math.atan2(11, -3), 0x8a6a4a);
  tent(9, -9, Math.atan2(-9, 9), 0x6f7a5a);

  // Log benches around the fire
  for (const [a, len] of [[0.4, 2.4], [2.2, 2.0], [3.6, 2.6], [5.0, 2.2]]) {
    const x = Math.cos(a) * 3.4, z = Math.sin(a) * 3.4;
    const lg = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.25, len, 10), woodMat);
    lg.rotation.set(0, Math.PI / 2 - a, Math.PI / 2, 'YXZ'); lg.castShadow = lg.receiveShadow = true;
    place(lg, x, z, 0.2);
    addCollider(x, z, 0.5);
  }

  // Merchant cart
  {
    const g = new THREE.Group();
    const plank = std({ color: 0x7a5636 });
    const bed = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.15, 2.4), plank); bed.position.y = 0.75;
    const sides = [[-0.68, 0, 0.06, 2.4], [0.68, 0, 0.06, 2.4]].map(([x]) => { const m = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.4, 2.4), plank); m.position.set(x, 1.0, 0); return m; });
    const wheels = [-0.8, 0.8].map(x => { const w = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.06, 6, 16), plank); w.position.set(x, 0.45, 0); w.rotation.y = Math.PI / 2; return w; });
    const hubs = [-0.8, 0.8].map(x => { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.95, 6), plank); w.position.set(x * 0.5, 0.45, 0); w.rotation.z = Math.PI / 2; return w; });
    const crates = [[0.25, 1.1, 0.5, 0.5], [-0.25, 1.05, -0.4, 0.4], [0.3, 1.0, -0.6, 0.35]].map(([x, y, z, s]) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(s, s, s), std({ color: 0x9a7a4a })); m.position.set(x, y, z); m.rotation.y = x; return m; });
    const shafts = [-0.4, 0.4].map(x => { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 2), plank); m.position.set(x, 0.55, 2); m.rotation.x = Math.PI / 2 + 0.3; return m; });
    for (const m of [bed, ...sides, ...wheels, ...hubs, ...crates, ...shafts]) { m.castShadow = m.receiveShadow = true; g.add(m); }
    g.rotation.y = -0.7;
    place(g, 10, 6);
    addCollider(10, 6, 1.6);
  }

  // Wooden sign by the path
  {
    const g = new THREE.Group();
    const p = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 2.2), woodMat); p.position.y = 1.1;
    const b = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.3, 0.05), std({ color: 0x8a6a44 })); b.position.set(0.4, 1.8, 0); b.rotation.z = -0.08;
    for (const m of [p, b]) { m.castShadow = true; g.add(m); }
    g.rotation.y = -0.6;
    place(g, 7.5, -5);
    addCollider(7.5, -5, 0.25);
  }

  // Keep the shadow camera centred on the player
  function followShadow(target) {
    sun.position.copy(target).addScaledVector(sunDir, 120);
    sun.target.position.copy(target);
  }

  return {
    heightAt, blocked, addCollider, followShadow, env, sunDir,
    update(dt, t) { for (const f of updaters) f(dt, t); },
  };
}
