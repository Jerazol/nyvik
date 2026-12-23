// The game's look («Forfinet», chosen from prototype 5): textured materials shared by every world, cloth and skin
// for people, the layered trees and the fjord with shore foam. Everything is made on first use and cached,
// so a world only pays for the materials it actually uses.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { canvasTex, fbm, WORLD, WATER_Y } from './terrain.js';

// ---------------------------------------------------------------- textures
const noise = (ctx, w, h, n, a, size = 2) => {
  for (let i = 0; i < n; i++) { const v = Math.random() * 255 | 0; ctx.fillStyle = `rgba(${v},${v},${v},${a})`; ctx.fillRect(Math.random() * w, Math.random() * h, size, size); }
};
const TEXMAKE = {
  // grain runs along v (the length of a cylinder log)
  wood: (base = '#7a5a3c', size = 256, repeat = 1) => canvasTex(size, (ctx, w, h) => {
    ctx.fillStyle = base; ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 90; i++) {
      const x = Math.random() * w, l = Math.random() < 0.5 ? 'rgba(30,18,8,' : 'rgba(255,230,190,';
      ctx.strokeStyle = l + (0.05 + Math.random() * 0.12) + ')'; ctx.lineWidth = 0.5 + Math.random() * 2.5;
      ctx.beginPath(); ctx.moveTo(x, 0);
      for (let y = 0; y <= h; y += 16) ctx.lineTo(x + Math.sin(y * 0.05 + i) * 2, y);
      ctx.stroke();
    }
    for (let i = 0; i < 3; i++) {                     // knots
      const x = Math.random() * w, y = Math.random() * h;
      const g = ctx.createRadialGradient(x, y, 1, x, y, 7); g.addColorStop(0, 'rgba(40,24,10,.8)'); g.addColorStop(1, 'rgba(40,24,10,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(x, y, 5, 9, 0, 0, 6.3); ctx.fill();
    }
    noise(ctx, w, h, 1500, 0.06);
  }, { repeat }),
  planks: (base = '#8a6a48') => canvasTex(256, (ctx, w, h) => {
    ctx.fillStyle = base; ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 70; i++) { ctx.fillStyle = `rgba(40,24,10,${Math.random() * 0.12})`; ctx.fillRect(Math.random() * w, 0, 1 + Math.random() * 2, h); }
    noise(ctx, w, h, 1200, 0.06);
  }),
  stone: (base = '#77736c') => canvasTex(256, (ctx, w, h) => {
    ctx.fillStyle = base; ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 40; i++) {
      const v = 70 + Math.random() * 80 | 0; ctx.fillStyle = `rgba(${v},${v - 4},${v - 10},.35)`;
      ctx.beginPath(); ctx.ellipse(Math.random() * w, Math.random() * h, 10 + Math.random() * 30, 8 + Math.random() * 20, Math.random() * 3, 0, 6.3); ctx.fill();
    }
    for (let i = 0; i < 30; i++) { ctx.fillStyle = `rgba(60,90,40,${Math.random() * 0.2})`; ctx.beginPath(); ctx.arc(Math.random() * w, Math.random() * h, 4 + Math.random() * 10, 0, 6.3); ctx.fill(); } // moss
    noise(ctx, w, h, 4000, 0.1);
  }),
  turf: (base = '#4f6a2c') => canvasTex(256, (ctx, w, h) => {
    ctx.fillStyle = base; ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 2500; i++) {
      const hue = 70 + Math.random() * 30, l = 18 + Math.random() * 25;
      ctx.strokeStyle = `hsla(${hue},45%,${l}%,.7)`; ctx.lineWidth = 1;
      const x = Math.random() * w, y = Math.random() * h; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + (Math.random() - 0.5) * 4, y - 4 - Math.random() * 6); ctx.stroke();
    }
  }, { repeat: 2 }),
  birch: () => canvasTex(256, (ctx, w, h) => {
    ctx.fillStyle = '#e8e4dc'; ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 60; i++) {
      ctx.fillStyle = `rgba(20,20,20,${0.5 + Math.random() * 0.5})`;
      const y = Math.random() * h, x = Math.random() * w, l = 6 + Math.random() * 40;
      ctx.fillRect(x, y, l, 1.5 + Math.random() * 3);
    }
    for (let i = 0; i < 300; i++) { ctx.fillStyle = 'rgba(120,110,100,.25)'; ctx.fillRect(Math.random() * w, Math.random() * h, 3, 1); }
  }),
  ground: () => canvasTex(256, (ctx, s) => {
    ctx.fillStyle = '#d6d6d6'; ctx.fillRect(0, 0, s, s);
    for (let i = 0; i < 2600; i++) {
      const v = 150 + Math.random() * 105 | 0; ctx.fillStyle = `rgb(${v},${v},${v})`;
      ctx.fillRect(Math.random() * s, Math.random() * s, 1 + Math.random() * 1.5, 2 + Math.random() * 5);
    }
  }, { repeat: 80 }),
  cloth: (kind = 'weave') => canvasTex(128, (ctx, w, h) => {
    ctx.fillStyle = '#d8d8d8'; ctx.fillRect(0, 0, w, h);
    if (kind === 'knit') {
      for (let y = 0; y < h; y += 6) for (let x = 0; x < w; x += 6) { ctx.fillStyle = `rgba(0,0,0,${0.06 + Math.random() * 0.06})`; ctx.beginPath(); ctx.ellipse(x + 1.5, y + 3, 1.6, 2.8, 0.5, 0, 6.3); ctx.ellipse(x + 4.5, y + 3, 1.6, 2.8, -0.5, 0, 6.3); ctx.fill(); }
    } else {
      for (let y = 0; y < h; y += 2) { ctx.fillStyle = `rgba(0,0,0,${0.04 + Math.random() * 0.05})`; ctx.fillRect(0, y, w, 1); }
      for (let x = 0; x < w; x += 2) { ctx.fillStyle = `rgba(255,255,255,${0.03 + Math.random() * 0.05})`; ctx.fillRect(x, 0, 1, h); }
    }
    noise(ctx, w, h, 300, 0.05);
  }, { repeat: 4 }),
  grassTuft: (sat = 35, light = 1) => canvasTex(128, (ctx, s) => {
    for (let i = 0; i < 20; i++) {
      const x0 = 10 + Math.random() * (s - 20), lean = (Math.random() - 0.5) * 50, h = s * (0.45 + Math.random() * 0.55), w = 3 + Math.random() * 4;
      const g = ctx.createLinearGradient(0, s, 0, s - h);
      const hue = 70 + Math.random() * 26, l = (22 + Math.random() * 14) * light;
      g.addColorStop(0, `hsl(${hue},${sat}%,${l * 0.55}%)`); g.addColorStop(1, `hsl(${hue - 6},${sat + 5}%,${l + 14}%)`);
      ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x0 - w, s);
      ctx.quadraticCurveTo(x0 + lean * 0.3, s - h * 0.6, x0 + lean, s - h);
      ctx.quadraticCurveTo(x0 + lean * 0.3 + w * 0.5, s - h * 0.6, x0 + w, s); ctx.fill();
    }
  }),
};

// one texture of each kind and colour per page
const texCache = new Map();
export const tex = (kind, ...args) => {
  const k = kind + JSON.stringify(args);
  if (!texCache.has(k)) texCache.set(k, TEXMAKE[kind](...args));
  return texCache.get(k);
};

// ---------------------------------------------------------------- world materials
const std = (o = {}) => new THREE.MeshStandardMaterial({ roughness: 0.85, ...o });
const T = {
  log: () => tex('wood', '#7a5a3c'), logRed: () => tex('wood', '#8a3a2a'), grey: () => tex('wood', '#8a8478'),
  planks: () => tex('planks'), stone: () => tex('stone'), turf: () => tex('turf'), birch: () => tex('birch'),
  weave: () => tex('cloth', 'weave'), knit: () => tex('cloth', 'knit'),
};
const DEFS = {
  log: { color: 0xffffff, map: 'log' }, logRed: { color: 0xffffff, map: 'logRed' }, logEnd: { color: 0xc8a070 },
  plank: { color: 0xffffff, map: 'planks' }, shingle: { color: 0x6a5040, map: 'planks' }, greyWood: { color: 0xffffff, map: 'grey' },
  stone: { color: 0xffffff, map: 'stone' }, rock: { color: 0xa09a90, map: 'stone' },
  turf: { color: 0xffffff, map: 'turf', rough: 1 }, grassTuft: { color: 0x5a7a2e, rough: 1 }, bark: { color: 0x3a2a1c },
  frame: { color: 0xe8e2d4 }, door: { color: 0x5a3a24, map: 'planks' }, dark: { color: 0x2e2218 }, iron: { color: 0x3c3c40, metal: 0.7, rough: 0.45 },
  window: { color: 0x2a3a44, rough: 0.08, metal: 0.4, emissive: 0xffb050, emissiveIntensity: 0.12 },
  ember: { color: 0xff7a2a, emissive: 0xff5a10, emissiveIntensity: 2.5 }, leather: { color: 0x5a3a22 },
  soil: { color: 0x4e3a28, rough: 1 }, crop: { color: 0x4a7a32 }, hay: { color: 0xc8a85a, rough: 1 },
  pine: { color: 0x2c4a2c }, birchBark: { color: 0xffffff, map: 'birch' }, birchLeaf: { color: 0x6a8e3a }, bush: { color: 0x4a6a30 },
  pineBark: { color: 0x6a5240, map: 'log' },
};
const matCache = new Map();
// MAT('log') or MAT('plank', 0xc0a080): a shared material of that kind (optionally tinted)
export function MAT(kind, color) {
  const key = kind + (color ?? '');
  if (!matCache.has(key)) {
    const d = { ...(DEFS[kind] ?? { color: 0x888888 }), ...(color !== undefined ? { color } : {}) };
    matCache.set(key, std({ color: d.color, map: d.map ? T[d.map]() : null, roughness: d.rough ?? 0.85, metalness: d.metal ?? 0,
      emissive: d.emissive ?? 0, emissiveIntensity: d.emissiveIntensity ?? 1 }));
  }
  return matCache.get(key);
}

// ---------------------------------------------------------------- people: skin and cloth
const clothCache = new Map();
export function cloth(kind, color) {
  const key = kind + '#' + color;
  if (clothCache.has(key)) return clothCache.get(key);
  let m;
  if (kind === 'shine') m = new THREE.MeshBasicMaterial({ color: 0xffffff });
  else if (kind === 'blush') m = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.28, depthWrite: false });
  else {
    const o = { color, roughness: 0.9 };
    if (kind === 'eye') o.roughness = 0.15;
    if (kind === 'lip') o.roughness = 0.5;
    if (kind === 'hair') o.roughness = 0.65;
    if (kind === 'leather' || kind === 'skin') o.roughness = kind === 'skin' ? 0.55 : 0.6;
    if (['top', 'bottom', 'dress', 'linen', 'scarf'].includes(kind)) o.map = T.weave();
    if (['wool', 'knit'].includes(kind)) o.map = T.knit();
    if (['dress', 'linen', 'leather', 'hood'].includes(kind)) o.side = THREE.DoubleSide;
    if (kind === 'glass') Object.assign(o, { roughness: 0.3, metalness: 0.2 });
    m = std(o);
  }
  clothCache.set(key, m);
  return m;
}

// ---------------------------------------------------------------- trees
// { pine, birch, bush }: each a list of { geo, mat } parts at 1 m scale with the origin at the foot.
let s0 = 99;
const rnd = () => ((s0 = (s0 * 16807) % 2147483647) - 1) / 2147483646;
const clean = g => { g = g.index ? g.toNonIndexed() : g; for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(k)) g.deleteAttribute(k); return g; };
const merge = list => mergeGeometries(list.map(clean));
function blob(r, detail, seed, rough = 0.25) {
  const g = new THREE.IcosahedronGeometry(r, detail), p = g.attributes.position, v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    v.multiplyScalar(1 + fbm(v.x * 2 + seed, v.y * 2, 2, seed) * rough); p.setXYZ(i, v.x, v.y, v.z);
  }
  g.computeVertexNormals();
  return g;
}
let treeCache = null;
export function treeParts() {
  if (treeCache) return treeCache;
  s0 = 99;
  const M = MAT;
  const pine = [], birch = [], bush = [];
  const trunk = (r0, r1, h, seg) => { const g = new THREE.CylinderGeometry(r1, r0, h, seg); g.translate(0, h / 2, 0); return g; };
  {
    pine.push({ geo: trunk(0.22, 0.1, 2.2, 8), mat: M('pineBark') });
    const layers = [], n = 6;
    for (let i = 0; i < n; i++) {
      const t = i / (n - 1), r = 1.9 - t * 1.45, h = 1.9 - t * 0.6;
      const c = new THREE.ConeGeometry(r, h, 9, 2, false);
      const p = c.attributes.position;
      for (let k = 0; k < p.count; k++) {
        const x = p.getX(k), y = p.getY(k), z = p.getZ(k), a = Math.atan2(x, z);
        const edge = (0.5 - y / h);                        // 1 at the bottom rim
        const j = 1 + (fbm(Math.cos(a) * 2 + i, Math.sin(a) * 2, 2, i) * 0.6 + Math.sin(a * 9 + i) * 0.08) * edge;
        p.setXYZ(k, x * j, y - edge * 0.35 * (0.5 + 0.5 * Math.sin(a * 5 + i)), z * j);
      }
      c.computeVertexNormals();
      c.rotateY(i * 0.7); c.translate(0, 1.7 + i * 1.05 + h / 2, 0);
      layers.push(c);
    }
    pine.push({ geo: merge(layers), mat: M('pine') });

    birch.push({ geo: trunk(0.13, 0.06, 5.2, 8), mat: M('birchBark') });
    const br = [];
    for (let i = 0; i < 4; i++) {
      const b = new THREE.CylinderGeometry(0.03, 0.05, 1.3, 5); b.translate(0, 0.65, 0); b.rotateZ(0.8); b.rotateY(i * 1.6 + 0.3); b.translate(0, 2.6 + i * 0.5, 0);
      br.push(b);
    }
    birch.push({ geo: merge(br), mat: M('birchBark') });
    const leaves = [];
    for (let i = 0; i < 7; i++) {
      const a = i * 2.4, r = i === 0 ? 0 : 0.8 + rnd() * 0.5, y = 4.0 + (i === 0 ? 1.0 : rnd() * 1.6);
      const b = blob(0.8 + rnd() * 0.4, 1, i * 3.3, 0.3);
      b.scale(1, 0.85, 1); b.translate(Math.cos(a) * r, y, Math.sin(a) * r); leaves.push(b);
    }
    birch.push({ geo: merge(leaves), mat: M('birchLeaf') });
    const bl = [];
    for (let i = 0; i < 3; i++) {
      const b = blob(0.5, 1, i * 5.1, 0.3);
      b.scale(1, 0.75, 1); b.translate((i - 1) * 0.45, 0.35, (i % 2) * 0.3); bl.push(b);
    }
    bush.push({ geo: merge(bl), mat: M('bush') });
  }
  return (treeCache = { pine, birch, bush });
}


// ---------------------------------------------------------------- the fjord
// One plane with a depth map from the terrain: shallow/deep colours, foam along the shore and rippling normals.
export function buildWater(scene, world, preset) {
  const W = WORLD, D = 150, CZ = 50;
  const geo = new THREE.PlaneGeometry(W, D); geo.rotateX(-Math.PI / 2);
  const RX = 256, RZ = 160, data = new Uint8Array(RX * RZ * 4);
  for (let j = 0; j < RZ; j++) for (let i = 0; i < RX; i++) {
    const x = -W / 2 + (i + 0.5) / RX * W, z = CZ - D / 2 + (j + 0.5) / RZ * D;
    const d = Math.max(0, Math.min(1, (WATER_Y - world.groundAt(x, z)) / 4));
    const k = (j * RX + i) * 4; data[k] = d * 255; data[k + 3] = 255;
  }
  const depthTex = new THREE.DataTexture(data, RX, RZ); depthTex.magFilter = depthTex.minFilter = THREE.LinearFilter; depthTex.needsUpdate = true;
  const mat = std({ color: 0xffffff, roughness: 0.08, metalness: 0.15, transparent: true, opacity: 0.92 });
  const U = {
    uTime: { value: 0 }, uDepth: { value: depthTex }, uShallow: { value: new THREE.Color(0x3e7e78) }, uDeep: { value: new THREE.Color(0x123444) },
    uFoam: { value: new THREE.Color(0xe8f0f0) }, uWave: { value: 0.35 }, uArea: { value: new THREE.Vector4(-W / 2, CZ - D / 2, W, D) },
  };
  mat.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, U);
    sh.vertexShader = 'varying vec2 vWXZ;\n' + sh.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
      vWXZ = (modelMatrix * vec4(transformed, 1.0)).xz;`);
    sh.fragmentShader = `uniform float uTime; uniform sampler2D uDepth; uniform vec3 uShallow; uniform vec3 uDeep; uniform vec3 uFoam;
      uniform float uWave; uniform vec4 uArea; varying vec2 vWXZ;
      float h21(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float vnoise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
        return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y); }
      ` + sh.fragmentShader
      .replace('#include <color_fragment>', `#include <color_fragment>
        float depth = texture2D(uDepth, (vWXZ - uArea.xy) / uArea.zw).r;
        vec3 wc = mix(uShallow, uDeep, smoothstep(0.0, 0.85, depth));
        float n = vnoise(vWXZ * 0.6 + vec2(uTime * 0.3, uTime * 0.2)) * 0.6 + vnoise(vWXZ * 1.7 - uTime * 0.25) * 0.4;
        float foam = (1.0 - smoothstep(0.0, 0.07 + n * 0.08, depth)) * (0.55 + 0.45 * n);
        diffuseColor.rgb = mix(wc, uFoam, clamp(foam * 0.55, 0.0, 1.0));`)
      .replace('#include <normal_fragment_begin>', `#include <normal_fragment_begin>
        {
          vec2 p = vWXZ; float t = uTime, dx = 0.0, dz = 0.0;
          dx += cos(p.x * 0.9 + p.y * 0.3 + t * 1.3) * 0.9; dz += cos(p.x * 0.9 + p.y * 0.3 + t * 1.3) * 0.3;
          dx -= cos(p.x * -0.4 + p.y * 1.3 + t * 1.7) * 0.4; dz += cos(p.x * -0.4 + p.y * 1.3 + t * 1.7) * 0.91;
          dx += cos(p.x * 2.7 + p.y * 1.9 - t * 2.1) * 0.32; dz += cos(p.x * 2.7 + p.y * 1.9 - t * 2.1) * 0.23;
          dx += (vnoise(p * 3.0 + t) - 0.5) * 1.2; dz += (vnoise(p * 3.0 - t + 7.0) - 0.5) * 1.2;
          normal = normalize((viewMatrix * vec4(normalize(vec3(-dx * uWave * 0.25, 1.0, -dz * uWave * 0.25)), 0.0)).xyz);
        }`);
  };
  mat.customProgramCacheKey = () => 'nyvik-water';
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(0, WATER_Y, CZ);
  mesh.receiveShadow = preset.shadows;
  mesh.userData.update = t => { U.uTime.value = t; };
  scene.add(mesh);
  return mesh;
}
