// Anime: semi-realistic anime. Cel shading (MeshToonMaterial with a 3-step ramp), outlines (inverted hull),
// a rim light on people, big painted eyes, hair made of locks, a painted sky with clouds, and shore foam in bands.
import * as THREE from 'three';
import { materialSet, sunAndSky, outliner, toonRamp, TEX } from './felles.js';
import { makeBodyKit, sculpt, gauss } from '../body.js';
import { makeTrees } from '../trees.js';
import { buildWater } from '../water.js';
import { canvasTex } from '../terrain.js';

const ramp = toonRamp([0.42, 0.75, 1.0]);
const skinRamp = toonRamp([0.62, 1.0]);
const OL = outliner({ color: 0x2a1e2a, px: 1.8 });

function toon(o = {}, { rim = 0 } = {}) {
  const { ramp: rp, ...rest } = o;
  const m = new THREE.MeshToonMaterial({ gradientMap: rp ?? ramp, ...rest });
  if (rim) {
    m.onBeforeCompile = sh => {
      sh.fragmentShader = sh.fragmentShader.replace('#include <opaque_fragment>', `
        float rimK = 1.0 - max(dot(normalize(normal), normalize(vViewPosition)), 0.0);
        outgoingLight += vec3(1.0, 0.96, 0.9) * smoothstep(0.62, 0.68, rimK) * ${rim.toFixed(2)};
        #include <opaque_fragment>`);
    };
    m.customProgramCacheKey = () => 'rim' + rim;
  }
  return m;
}

let tx;
const T = () => tx ??= {
  log: canvasTex(128, (ctx, w, h) => { ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, w, h); for (let i = 0; i < 14; i++) { ctx.fillStyle = `rgba(120,80,40,${0.08 + Math.random() * 0.1})`; ctx.fillRect(Math.random() * w, 0, 2 + Math.random() * 5, h); } }),
  ground: canvasTex(256, (ctx, w, h) => { ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, w, h); for (let i = 0; i < 160; i++) { const v = 228 + Math.random() * 27 | 0; ctx.fillStyle = `rgba(${v},${v},${v},.7)`; ctx.beginPath(); ctx.ellipse(Math.random() * w, Math.random() * h, 6 + Math.random() * 16, 3 + Math.random() * 6, Math.random() * 3, 0, 6.3); ctx.fill(); } }, { repeat: 40 }),
};

const mat = materialSet({
  default: { color: 0x888888 },
  log: { color: 0xc8925a, map: 'log' }, logRed: { color: 0xc84a3a, map: 'log' }, logEnd: { color: 0xf0c890 },
  plank: { color: 0xc89a68, map: 'log' }, shingle: { color: 0x7a4a3a }, greyWood: { color: 0xb0a89a },
  stone: { color: 0xa8a8b4 }, rock: { color: 0x9a9aac }, turf: { color: 0x6ab83a }, grassTuft: { color: 0x7ac840, outline: false },
  bark: { color: 0x6a4a32 }, frame: { color: 0xfaf6ee }, door: { color: 0x7a4a2a }, dark: { color: 0x3a2a24 }, iron: { color: 0x4a4a5a },
  window: { color: 0x8ac8f0, emissive: 0x204060 }, ember: { color: 0xffa040, emissive: 0xff6010 }, leather: { color: 0x7a4a2a },
  waterDark: { color: 0x2a4a7a }, boat: { color: 0xd8a060 }, boatInside: { color: 0xe8c08a }, soil: { color: 0x8a5a3a }, crop: { color: 0x5ab83a },
  hay: { color: 0xf0d070 }, pine: { color: 0x2f7a52 }, birchBark: { color: 0xf8f4ec }, birchLeaf: { color: 0x8ad04a }, bush: { color: 0x5ab04a },
}, d => toon({ color: d.color, map: d.map ? T()[d.map] : null, emissive: d.emissive ?? 0 }));

const cloth = materialSet({ default: {} }, (d, kind) => {
  const k = kind.split('#')[0];
  if (k === 'hair') return toon({ color: d.color }, { rim: 0.35 });
  return toon({ color: d.color, side: ['dress', 'linen', 'leather'].includes(k) ? THREE.DoubleSide : THREE.FrontSide }, { rim: 0.25 });
});

// ---------------------------------------------------------------- face textures
const faceTex = new Map();
function eyeTex(color) {
  const key = 'eye' + color;
  if (faceTex.has(key)) return faceTex.get(key);
  const c = new THREE.Color(color), hex = a => `rgb(${c.r * 255 * a | 0},${c.g * 255 * a | 0},${c.b * 255 * a | 0})`;
  const t = canvasTex(128, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    // white of the eye: almond shape
    ctx.fillStyle = '#fbf8f4'; ctx.beginPath(); ctx.moveTo(10, 62); ctx.quadraticCurveTo(60, 20, 118, 50); ctx.quadraticCurveTo(110, 118, 60, 122); ctx.quadraticCurveTo(20, 118, 10, 62); ctx.fill();
    ctx.save(); ctx.clip();
    // iris with gradient, pupil, highlights
    const g = ctx.createLinearGradient(0, 30, 0, 125); g.addColorStop(0, hex(0.35)); g.addColorStop(0.55, hex(0.85)); g.addColorStop(1, hex(1.35));
    ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(64, 80, 31, 42, 0, 0, 6.3); ctx.fill();
    ctx.strokeStyle = hex(0.25); ctx.lineWidth = 3; ctx.stroke();
    ctx.fillStyle = hex(0.15); ctx.beginPath(); ctx.ellipse(64, 78, 13, 20, 0, 0, 6.3); ctx.fill();
    ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fillRect(0, 0, w, 52);                  // shadow from the lid
    ctx.restore();
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.ellipse(50, 62, 10, 12, -0.4, 0, 6.3); ctx.fill();
    ctx.beginPath(); ctx.arc(78, 100, 5, 0, 6.3); ctx.fill();
    // upper lash, thick, with a little wing; a thin lower lash
    ctx.strokeStyle = '#1e1418'; ctx.lineCap = 'round'; ctx.lineWidth = 9;
    ctx.beginPath(); ctx.moveTo(8, 64); ctx.quadraticCurveTo(58, 16, 120, 46); ctx.lineTo(126, 38); ctx.stroke();
    ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(40, 120); ctx.quadraticCurveTo(80, 124, 108, 98); ctx.stroke();
  });
  faceTex.set(key, t); return t;
}
function strokeTex(key, draw, w = 128, h = 64) {
  if (faceTex.has(key)) return faceTex.get(key);
  const t = canvasTex(h, draw, { w }); faceTex.set(key, t); return t;
}
const faceMat = new Map();
const fm = (key, map, o = {}) => { if (!faceMat.has(key)) faceMat.set(key, new THREE.MeshBasicMaterial({ map, transparent: true, depthWrite: false, side: THREE.DoubleSide, ...o })); return faceMat.get(key); };

// ---------------------------------------------------------------- head
const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const SX = 0.86, SZ = 0.92;
function skullFn(v) {
  const k = smooth(0.1, -0.95, v.y) * smooth(-0.6, 0.2, v.z);          // jaw → pointed chin
  v.x *= SX * (1 - 0.45 * k); v.z *= SZ; v.z += k * 0.06;
  if (v.z < 0) v.z *= 1.08;                                            // fuller back of the head
  v.y *= 1.02;
  return v;
}
const geoCache = new Map();
const GG = (k, f) => { if (!geoCache.has(k)) geoCache.set(k, f()); return geoCache.get(k); };
function lockGeo(len, w, bend) {
  return GG(`lock${len.toFixed(3)},${w.toFixed(3)},${bend}`, () => {
    const g = new THREE.ConeGeometry(w, len, 8, 6, false);
    g.rotateX(Math.PI); g.translate(0, -len / 2, 0);                  // base at y=0, tip at y=-len
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const y = p.getY(i), t = Math.min(1, Math.max(0, -y / len));
      p.setZ(i, p.getZ(i) * 0.42 + t * t * bend * len);
      p.setX(i, p.getX(i) * (1 + 0.25 * Math.sin(t * Math.PI)));
    }
    g.computeVertexNormals(); return g;
  });
}

function animeHead(look, P, { skin }, K) {
  const r = P.headR, g = new THREE.Group();
  const hairM = K.cloth(look.hair ?? 0x4a3020, 'hair');
  const add = (geo, m, x = 0, y = 0, z = 0, parent = g) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); parent.add(o); return o; };
  add(GG('skull' + r, () => sculpt(r, 40, 30, skullFn)), skin);
  for (const s of [1, -1]) { const e = add(GG('ear' + r, () => new THREE.SphereGeometry(r * 0.16, 10, 8)), skin, s * r * 0.84, -r * 0.08, -r * 0.05); e.scale.set(0.4, 1, 0.7); }

  // face planes
  const face = new THREE.Group(); g.add(face);
  const plane = GG('plane', () => new THREE.PlaneGeometry(1, 1));
  const facePart = (m, w, h, x, y, ry = 0) => {
    const v = skullFn(new THREE.Vector3(x / r / SX, y / r, 0).setZ(Math.sqrt(Math.max(0, 1 - (x / r / SX) ** 2 - (y / r) ** 2))));
    const o = add(plane, m, x, y, v.z * r + r * 0.02, face); o.scale.set(w, h, 1); o.rotation.y = ry; o.renderOrder = 2; o.userData.noOutline = true; o.userData.noShadow = true;
    return o;
  };
  const eyes = [1, -1].map(s => { const e = facePart(fm('eye' + look.eyes, eyeTex(look.eyes ?? 0x4a6a8a)), r * 0.44, r * 0.44, s * r * 0.37, -r * 0.12, s * 0.4); e.scale.x *= -s; return e; });
  const browT = strokeTex('brow', (ctx, w, h) => { ctx.strokeStyle = '#fff'; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(10, 44); ctx.quadraticCurveTo(60, 14, 118, 30); ctx.stroke(); });
  const hairC = new THREE.Color(look.hair ?? 0x4a3020).multiplyScalar(0.7);
  const brows = [1, -1].map(s => { const b = facePart(fm('brow' + look.hair, browT, { color: hairC }), r * 0.38, r * 0.19, s * r * 0.38, r * 0.2, s * 0.4); b.scale.x *= -s; return b; });
  const mouthClosed = facePart(fm('mc', strokeTex('mc', (ctx) => { ctx.strokeStyle = '#7a3a3a'; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(34, 26); ctx.quadraticCurveTo(64, 40, 94, 26); ctx.stroke(); })), r * 0.32, r * 0.16, 0, -r * 0.56);
  const mouthOpen = facePart(fm('mo', strokeTex('mo', (ctx) => { ctx.fillStyle = '#7a2a30'; ctx.beginPath(); ctx.moveTo(40, 18); ctx.quadraticCurveTo(64, 26, 88, 18); ctx.quadraticCurveTo(84, 56, 64, 58); ctx.quadraticCurveTo(44, 56, 40, 18); ctx.fill(); ctx.fillStyle = '#e88a8a'; ctx.beginPath(); ctx.ellipse(64, 48, 12, 6, 0, 0, 6.3); ctx.fill(); })), r * 0.3, r * 0.2, 0, -r * 0.57);
  mouthOpen.visible = false;
  facePart(fm('nose', strokeTex('nose', (ctx) => { ctx.strokeStyle = 'rgba(160,90,80,.7)'; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(60, 20); ctx.lineTo(68, 44); ctx.stroke(); })), r * 0.18, r * 0.12, r * 0.02, -r * 0.32);
  if (!look.beard && !look.old) for (const s of [1, -1]) {
    facePart(fm('blush', strokeTex('blush', (ctx, w, h) => {
      const gr = ctx.createRadialGradient(64, 32, 2, 64, 32, 40); gr.addColorStop(0, 'rgba(255,120,130,.55)'); gr.addColorStop(1, 'rgba(255,120,130,0)');
      ctx.fillStyle = gr; ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = 'rgba(230,90,100,.6)'; ctx.lineWidth = 3; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(44 + i * 14, 40); ctx.lineTo(54 + i * 14, 24); ctx.stroke(); }
    })), r * 0.34, r * 0.17, s * r * 0.48, -r * 0.36, s * 0.55);
  }

  // --- hair: a cap and locks ---
  const style = look.hairStyle ?? 'short';
  const lock = (az, el, len, w, bendOut, down = 1, fwd = 0) => {
    const dir = new THREE.Vector3(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el));
    const pos = skullFn(dir.clone()).multiplyScalar(r * 1.05);
    const out = new THREE.Vector3(dir.x, 0, dir.z).normalize();
    const d = new THREE.Vector3(0, -down, 0).addScaledVector(out, bendOut).addScaledVector(new THREE.Vector3(0, 0, 1), fwd).normalize();
    const yAxis = d.clone().negate(), zAxis = dir.clone().sub(yAxis.clone().multiplyScalar(dir.dot(yAxis))).normalize(), xAxis = new THREE.Vector3().crossVectors(yAxis, zAxis);
    const o = add(lockGeo(len, w, 0.25), hairM);
    o.position.copy(pos); o.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(xAxis, yAxis, zAxis));
    return o;
  };
  if (!look.scarf && style !== 'bald') {
    const cap = add(GG('hcap' + r, () => sculpt(r * 1.07, 36, 24, v => skullFn(v))), hairM);
    cap.geometry = GG('hcap2' + r, () => { const s = new THREE.SphereGeometry(r * 1.07, 36, 20, 0, Math.PI * 2, 0, Math.PI * 0.58); const p = s.attributes.position, v = new THREE.Vector3(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).divideScalar(r * 1.07); skullFn(v); p.setXYZ(i, v.x * r * 1.07, v.y * r * 1.07, v.z * r * 1.07); } s.computeVertexNormals(); return s; });
    cap.rotation.x = -0.5; cap.position.set(0, r * 0.05, -r * 0.03);
    // bangs over the forehead
    const n = 7;
    for (let i = 0; i < n; i++) { const a = (i / (n - 1) - 0.5) * 1.7; lock(a, 0.62, r * (0.62 + 0.12 * Math.cos(i * 1.9)), r * 0.2, 0.2, 1, 0.25); }
    // sides
    const sideLen = style === 'short' ? 0.55 : 1.0;
    for (const s of [1, -1]) for (const a of [1.25, 1.6]) lock(s * a, 0.3, r * sideLen * (a > 1.4 ? 0.9 : 1), r * 0.22, 0.12);
    // back
    const backLen = style === 'long' ? 2.6 : style === 'short' ? 0.7 : 0.85;
    for (let i = 0; i < 7; i++) { const a = Math.PI + (i / 6 - 0.5) * 2.2; lock(a, 0.25 + (i % 2) * 0.12, r * backLen * (0.85 + 0.15 * Math.sin(i * 2.1)), r * 0.26, 0.08); }
    if (style === 'short') for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2 + 0.3; lock(a, 1.05, r * 0.42, r * 0.17, 1.0, 0.2, -0.3); }
    if (style === 'ponytail') { add(GG('tie', () => new THREE.SphereGeometry(r * 0.12, 10, 8)), hairM, 0, r * 0.35, -r * 1.02); const p = add(lockGeo(r * 2.2, r * 0.3, 0.3), hairM, 0, r * 0.35, -r * 1.08); p.rotation.x = -0.25; }
    if (style === 'bun') add(GG('bun' + r, () => new THREE.SphereGeometry(r * 0.38, 16, 12)), hairM, 0, r * 0.5, -r * 1.0);
    if (style === 'braids') for (const s of [1, -1]) for (let i = 0; i < 8; i++) {
      add(GG('bead' + r + i, () => new THREE.SphereGeometry(r * (0.2 - i * 0.012), 12, 8)), hairM, s * (r * 0.78 + i * r * 0.02), -r * 0.55 - i * r * 0.28, -r * 0.2 + i * r * 0.03).scale.set(1, 1.25, 1);
      if (i === 7) add(GG('rib', () => new THREE.SphereGeometry(r * 0.1, 8, 6)), K.cloth(look.ribbon ?? 0xc83a3a, 'cloth'), s * r * 0.95, -r * 2.55, 0).scale.set(1.6, 0.8, 0.6);
    }
  }
  if (look.scarf) {
    const sm = K.cloth(look.scarf, 'scarf');
    const sc = add(GG('scarf' + r, () => new THREE.SphereGeometry(r * 1.13, 28, 18, 0, Math.PI * 2, 0, Math.PI * 0.62)), sm, 0, r * 0.02, -r * 0.08);
    sc.rotation.x = -0.35; sc.scale.set(0.95, 1.05, 1.05);
    add(GG('knot' + r, () => new THREE.ConeGeometry(r * 0.4, r * 0.9, 8)), sm, 0, -r * 0.75, -r * 0.85).rotation.x = Math.PI + 0.5;
    for (let i = 0; i < 3; i++) lock((i - 1) * 0.5, 0.55, r * 0.35, r * 0.18, 0.2, 1, 0.2);
  }
  if (look.cap) {
    const cm = K.cloth(look.cap, 'wool');
    const c = add(GG('flatcap' + r, () => new THREE.SphereGeometry(r * 1.14, 24, 12, 0, Math.PI * 2, 0, Math.PI * 0.42)), cm, 0, r * 0.15, -r * 0.05); c.scale.set(1, 0.8, 1.05);
    add(GG('peak' + r, () => new THREE.CylinderGeometry(r * 0.75, r * 0.75, r * 0.07, 16, 1, false, -1.1, 2.2)), cm, 0, r * 0.38, r * 0.5);
  }
  if (look.hat) {
    const hm = K.cloth(look.hat, 'felt');
    add(GG('brim' + r, () => new THREE.CylinderGeometry(r * 1.75, r * 1.8, r * 0.1, 28)), hm, 0, r * 0.68, 0);
    add(GG('crown' + r, () => new THREE.CylinderGeometry(r * 0.92, r * 1.02, r * 0.95, 24)), hm, 0, r * 1.15, 0);
  }
  if (look.beard) {
    const bm = K.cloth(look.beard, 'hair');
    // the beard's upper edge runs from the sideburns (by the ears) down under the mouth at the front,
    // so the eyes, nose and mouth stay free
    add(GG('beard' + r, () => {
      const s = new THREE.SphereGeometry(1, 32, 14, 0, Math.PI * 2, 0, 1), p = s.attributes.position, v = new THREE.Vector3();
      for (let i = 0; i < p.count; i++) {
        v.fromBufferAttribute(p, i);
        const u = Math.acos(Math.max(-1, Math.min(1, v.y))), az = Math.atan2(v.x, v.z);   // u: 0 → top row, 1 → bottom row
        const front = smooth(1.45, 0.5, Math.abs(az)), top = Math.PI * (0.56 + 0.17 * front);
        const th = top + u * (Math.PI - top);
        v.set(Math.sin(th) * Math.sin(az), Math.cos(th), Math.sin(th) * Math.cos(az));
        skullFn(v); v.multiplyScalar(r * 1.035); v.y *= 1.06;
        p.setXYZ(i, v.x, v.y, v.z);
      }
      s.computeVertexNormals(); return s;
    }), bm, 0, -r * 0.02, r * 0.01);
    for (const s of [1, -1]) {                                                       // moustache
      const m = add(GG('mous' + r, () => new THREE.CapsuleGeometry(r * 0.05, r * 0.2, 3, 8)), bm, s * r * 0.11, -r * 0.45, 0);
      m.position.z = skullFn(new THREE.Vector3(s * 0.11 / SX, -0.45, Math.sqrt(1 - (0.11 / SX) ** 2 - 0.45 ** 2))).z * r + r * 0.02;
      m.rotation.z = s * 1.2;
    }
    mouthClosed.position.y -= r * 0.03; mouthOpen.position.y -= r * 0.03;
  }

  let blinkT = 2 + Math.random() * 3;
  return {
    group: g,
    update(dt, t, talking) {
      blinkT -= dt;
      const closed = blinkT < 0.12;
      for (const e of eyes) e.scale.y = r * 0.44 * (closed ? 0.12 : 1);
      if (blinkT < 0) blinkT = 2 + Math.random() * 4;
      const open = talking && Math.sin(t * 12) > 0;
      mouthOpen.visible = open; mouthClosed.visible = !open;
      for (const b of brows) b.position.y = r * 0.2 + (talking ? Math.abs(Math.sin(t * 4)) * r * 0.04 : 0);
    },
  };
}

export default {
  id: 'anime', detail: 1,
  mat,
  decorate: (m, kind) => OL.decorate(m, kind),
  ground: {
    palette: { grassA: 0x5aa83a, grassB: 0x7ac048, dry: 0xa8b858, dirt: 0xc89a68, soil: 0x8a5a3a, rock: 0x9a98a8, sand: 0xf0d8a0, mud: 0x6a6a5a, snow: 0xffffff },
    material: () => toon({ vertexColors: true, map: T().ground }),
  },
  trees: () => makeTrees('puffy', mat),
  water: (scene, world, Q) => buildWater(scene, world, Q, {
    material: toon({ color: 0xffffff, transparent: true, opacity: 0.94 }), shallow: 0x5ad8d0, deep: 0x2a6ac0, foam: 0xffffff, foamAmt: 1, ripple: 0.1, toonFoam: true, noShadow: true,
  }),
  grass: { tex: () => TEX.grassTuft(62, 1.35), material: t => toon({ map: t, alphaTest: 0.5, side: THREE.DoubleSide }) },
  body: makeBodyKit({
    prop: 'anime', seg: 20, hand: 'mitten',
    skin: look => toon({ color: new THREE.Color(look.skin ?? 0xf0c8a8).offsetHSL(0, 0.05, 0.04), ramp: skinRamp }, { rim: 0.3 }),
    cloth: (color, kind) => cloth(kind + '#' + color, color),
    head: animeHead,
    decorate: m => OL.decorate(m, 'person'),
  }),
  async setup({ renderer, scene, camera, Q }) {
    renderer.toneMapping = THREE.NoToneMapping;
    const s = await sunAndSky({ renderer, scene, Q, sky: 'none', sunI: 2.2, sunColor: 0xfff4e0, hemi: [0xcfe8ff, 0x7a9a5a, 1.1], fog: [0xc8e4f4, 0.0045], elev: 38 });
    // sky dome with a soft gradient and a sun glow
    const R = camera.far * 0.9;
    const dome = new THREE.Mesh(new THREE.SphereGeometry(R, 32, 16), new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false, fog: false,
      uniforms: { uSun: { value: s.dir } },
      vertexShader: 'varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: `uniform vec3 uSun; varying vec3 vD;
        void main(){ float h = clamp(vD.y, 0.0, 1.0);
          vec3 c = mix(vec3(0.80, 0.91, 0.97), vec3(0.24, 0.52, 0.92), pow(h, 0.6));
          float sd = max(dot(vD, normalize(uSun)), 0.0); c += vec3(1.0, 0.95, 0.8) * (pow(sd, 400.0) * 1.5 + pow(sd, 12.0) * 0.18);
          gl_FragColor = vec4(c, 1.0);
          #include <colorspace_fragment>
        }`,
    }));
    dome.renderOrder = -1; scene.add(dome);
    // painted clouds
    const cloudTex = canvasTex(256, (ctx, w, h) => {
      ctx.clearRect(0, 0, w, h);
      const puffs = [];
      for (let i = 0; i < 9; i++) puffs.push([40 + i * 22 + Math.random() * 10, 150 - Math.sin(i / 8 * Math.PI) * 70 - Math.random() * 20, 26 + Math.sin(i / 8 * Math.PI) * 28]);
      ctx.fillStyle = '#c8d4ec'; for (const [x, y, r] of puffs) { ctx.beginPath(); ctx.arc(x, y + 8, r, 0, 6.3); ctx.fill(); }
      ctx.fillStyle = '#ffffff'; for (const [x, y, r] of puffs) { ctx.beginPath(); ctx.arc(x - 3, y, r * 0.92, 0, 6.3); ctx.fill(); }
      ctx.clearRect(0, 172, w, h);
    });
    for (let i = 0; i < 16; i++) {
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: cloudTex, fog: false, transparent: true, depthWrite: false }));
      const a = Math.random() * 6.28, el = 0.08 + Math.random() * 0.3, d = R * 0.8;
      sp.position.set(Math.sin(a) * Math.cos(el) * d, Math.sin(el) * d, Math.cos(a) * Math.cos(el) * d);
      const sc = (140 + Math.random() * 160) * R / 800; sp.scale.set(sc, sc * 0.68, 1); sp.renderOrder = -1;
      dome.add(sp);
    }
    let composer = null;
    if (Q.post) {
      const { EffectComposer } = await import('three/addons/postprocessing/EffectComposer.js');
      const { RenderPass } = await import('three/addons/postprocessing/RenderPass.js');
      const { UnrealBloomPass } = await import('three/addons/postprocessing/UnrealBloomPass.js');
      const { OutputPass } = await import('three/addons/postprocessing/OutputPass.js');
      composer = new EffectComposer(renderer);
      composer.addPass(new RenderPass(scene, camera));
      composer.addPass(new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), 0.35, 0.5, 0.88));
      composer.addPass(new OutputPass());
    }
    OL.sync(scene);
    return {
      update: (dt, t, p) => { s.follow(p); dome.position.copy(camera.position); },
      render: () => composer ? composer.render() : renderer.render(scene, camera),
      resize: (w, h) => composer?.setSize(w, h),
    };
  },
};
