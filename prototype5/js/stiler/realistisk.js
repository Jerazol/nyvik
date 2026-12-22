// Realistisk: leans towards realistic humans. 7.5-heads proportions, sculpted heads (eye sockets, nose, cheekbones,
// lips), eyeballs with iris and blinking lids, hair shells with strands, hands with fingers; PBR materials with
// bump maps, a physical sky, soft shadows, card trees with needles and leaves, and ambient occlusion on «Høy».
import * as THREE from 'three';
import { materialSet, TEX, sunAndSky } from './felles.js';
import { makeBodyKit, sculpt, gauss } from '../body.js';
import { makeTrees, needleTex, leafTex } from '../trees.js';
import { buildWater } from '../water.js';
import { canvasTex } from '../terrain.js';

const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
let tx;
const T = () => tx ??= {
  log: TEX.wood('#6e5236', 512), logRed: TEX.wood('#7a3426', 512), planks: TEX.planks('#7a5c3e'), grey: TEX.wood('#77736a', 256),
  stone: TEX.stone('#6e6a64'), turf: TEX.turf('#47602a'), birch: TEX.birch(), weave: TEX.cloth('weave'), knit: TEX.cloth('knit'),
  needles: needleTex(canvasTex), leaves: leafTex(canvasTex, 88), bush: leafTex(canvasTex, 110),
  ground: TEX.ground(),
  strands: canvasTex(256, (ctx, w, h) => {
    ctx.fillStyle = '#bdbdbd'; ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 1400; i++) { const v = 120 + Math.random() * 135 | 0; ctx.strokeStyle = `rgba(${v},${v},${v},.55)`; ctx.lineWidth = 0.6 + Math.random(); const x = Math.random() * w; ctx.beginPath(); ctx.moveTo(x, 0); ctx.bezierCurveTo(x + 4, h * 0.3, x - 4, h * 0.6, x + Math.random() * 6 - 3, h); ctx.stroke(); }
  }, { repeat: 1 }),
  skin: canvasTex(256, (ctx, w, h) => { ctx.fillStyle = '#f2f2f2'; ctx.fillRect(0, 0, w, h); for (let i = 0; i < 9000; i++) { const v = 200 + Math.random() * 55 | 0; ctx.fillStyle = `rgba(${v},${v * 0.96 | 0},${v * 0.94 | 0},.35)`; ctx.fillRect(Math.random() * w, Math.random() * h, 1, 1); } }, { repeat: 3 }),
};
const ENV = 0.4;   // the sky environment is very bright: keep it as fill light, so the sun shapes the faces
const std = (o = {}) => new THREE.MeshStandardMaterial({ roughness: 0.85, envMapIntensity: ENV, ...o });

const mat = materialSet({
  default: { color: 0x888888 },
  log: { map: 'log', bump: 0.02 }, logRed: { map: 'logRed', bump: 0.02 }, logEnd: { color: 0xb08a62, rough: 0.9 },
  plank: { map: 'planks', bump: 0.01 }, shingle: { color: 0x5a463a, map: 'planks', bump: 0.02 }, greyWood: { map: 'grey', bump: 0.02 },
  stone: { map: 'stone', bump: 0.04 }, rock: { color: 0xb8b2a8, map: 'stone', bump: 0.06 }, turf: { map: 'turf', bump: 0.05, rough: 1 },
  grassTuft: { color: 0x4a6a2a, rough: 1 }, bark: { color: 0x4a3a2c, map: 'grey', bump: 0.04 },
  frame: { color: 0xd8d2c4, rough: 0.6 }, door: { color: 0x6a4a32, map: 'planks', bump: 0.02 }, dark: { color: 0x2a2018 },
  iron: { color: 0x3a3a3e, metal: 0.85, rough: 0.4 }, window: { color: 0x1a2228, rough: 0.03, metal: 0.6, emissive: 0xffb050, emissiveIntensity: 0.06 },
  ember: { color: 0xff7a2a, emissive: 0xff4a10, emissiveIntensity: 3 }, leather: { color: 0x4a3020, rough: 0.55 },
  waterDark: { color: 0x0a141a, rough: 0.05 }, boat: { map: 'log' }, boatInside: { color: 0xa88a64, map: 'planks' },
  soil: { color: 0x3e2e20, rough: 1 }, crop: { color: 0x3a5e28 }, hay: { color: 0xb89a58, rough: 1, map: 'grey' },
  birchBark: { map: 'birch', bump: 0.02 }, needles: { map: 'needles', alpha: true, color: 0xb8c8b0 }, leaves: { map: 'leaves', alpha: true },
  bushLeaves: { map: 'bush', alpha: true, color: 0xa0b090 },
  pine: { color: 0x1e3020, side: 2 }, birchLeaf: { color: 0x5a7a32 }, bush: { color: 0x3e5a2a },
}, d => {
  const map = d.map ? T()[d.map] : null;
  return std({
    color: d.color ?? 0xffffff, map, bumpMap: d.bump ? map : null, bumpScale: d.bump ?? 0, roughness: d.rough ?? 0.85, metalness: d.metal ?? 0,
    emissive: d.emissive ?? 0, emissiveIntensity: d.emissiveIntensity ?? 1,
    ...(d.alpha ? { alphaTest: 0.5, side: THREE.DoubleSide } : {}),
  });
});

const cloth = materialSet({ default: {} }, (d, kind) => {
  const k = kind.split('#')[0];
  if (k === 'eye') return new THREE.MeshPhysicalMaterial({ color: d.color, roughness: 0.15, clearcoat: 1, clearcoatRoughness: 0.05 });
  if (k === 'hair') return new THREE.MeshPhysicalMaterial({ envMapIntensity: ENV, color: d.color, map: T().strands, bumpMap: T().strands, bumpScale: 0.004, roughness: 0.5, sheen: 0.6, sheenColor: new THREE.Color(d.color).lerp(new THREE.Color(0xffffff), 0.4), sheenRoughness: 0.4 });
  const o = { color: d.color, roughness: 0.92, map: T().weave, bumpMap: T().weave, bumpScale: 0.002 };
  if (['wool', 'knit', 'felt'].includes(k)) Object.assign(o, { map: T().knit, bumpMap: T().knit, bumpScale: 0.004 });
  if (k === 'leather') Object.assign(o, { roughness: 0.55, map: null, bumpMap: T().skin, bumpScale: 0.003 });
  if (['dress', 'linen', 'leather'].includes(k)) o.side = THREE.DoubleSide;
  if (k === 'lid') return new THREE.MeshPhysicalMaterial({ envMapIntensity: 0.3, color: d.color, roughness: 0.55, sheen: 0.3, sheenColor: new THREE.Color(0xffccbb) });
  return std(o);
});

function skinMat(look) {
  const c = new THREE.Color(look.skin ?? 0xe0b090).multiplyScalar(0.8);
  return new THREE.MeshPhysicalMaterial({
    color: c, roughness: 0.6, envMapIntensity: 0.3, map: T().skin, bumpMap: T().skin, bumpScale: 0.0008, sheen: 0.15, sheenRoughness: 0.6,
    sheenColor: new THREE.Color(0xc86a5a),
  });
}

// ---------------------------------------------------------------- the head
function faceFn(look) {
  const old = look.old ? 1 : 0, f = look.body === 'f' ? 1 : 0, child = look.child ? 1 : 0;
  return v => {
    const x = v.x, y = v.y, z = v.z, front = smooth(0.15, 0.65, z), ax = Math.abs(x);
    let X = x * 0.79, Y = y * 1.02, Z = z * 0.9;
    const jaw = smooth(0.05, -0.85, y) * smooth(-0.5, 0.3, z);
    X *= 1 - (0.3 + 0.06 * f) * jaw;
    if (z < 0) { Z *= 1.12; Y += 0.04 * smooth(0, 1, -z) * smooth(-0.2, 0.6, y); }
    Z -= 0.07 * smooth(0.45, 1.0, z);                                                     // flatter face
    Z += 0.06 * gauss(y + 0.84, 0.16) * gauss(x, 0.32) * front * (1 - 0.4 * f);            // chin
    Z -= (0.085 + 0.02 * old) * gauss(ax - 0.36, 0.15) * gauss(y - 0.12, 0.11) * front;      // eye sockets
    Z += (0.04 - 0.015 * f - 0.02 * child) * gauss(y - 0.27, 0.07) * gauss(x, 0.5) * front; // brow ridge
    let nose = 0;
    if (y < 0.24 && y > -0.3) nose = y > -0.17 ? 0.02 + (0.24 - y) / 0.41 * (0.26 - 0.06 * f - 0.09 * child) : (0.26 - 0.06 * f - 0.09 * child) * (1 - (-0.17 - y) / 0.13);
    Z += Math.max(0, nose) * gauss(x, 0.06 + 0.06 * smooth(0.05, -0.2, y)) * front;
    Z += 0.04 * gauss(ax - 0.1, 0.05) * gauss(y + 0.2, 0.05) * front;                       // nostril wings
    Z += 0.035 * gauss(ax - 0.44, 0.12) * gauss(y + 0.04, 0.12) * front * (1 + child);       // cheekbones/cheeks
    Z += 0.035 * gauss(y + 0.41, 0.035) * gauss(x, 0.17) * front;                            // upper lip
    Z += 0.032 * gauss(y + 0.5, 0.04) * gauss(x, 0.15) * front;                              // lower lip
    Z -= 0.018 * gauss(y + 0.455, 0.012) * gauss(x, 0.2) * front;                            // mouth line
    Z -= 0.02 * gauss(y + 0.62, 0.04) * gauss(x, 0.2) * front;                               // under the lip
    return new THREE.Vector3(X, Y, Z);
  };
}

// the head with vertex colours: darker in the eye sockets, under the nose, the mouth line and under the chin;
// warmer cheeks, nose tip and lips
function sculptShaded(r, fn, look) {
  const g = new THREE.SphereGeometry(1, 72, 56), p = g.attributes.position, v = new THREE.Vector3();
  const col = new Float32Array(p.count * 3), old = look.old ? 1 : 0;
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    const x = v.x, y = v.y, ax = Math.abs(x), front = smooth(0.15, 0.65, v.z);
    const ao = 1 - 1.7 * front * (0.22 * gauss(ax - 0.33, 0.13) * gauss(y - 0.1, 0.1) + 0.25 * gauss(y + 0.27, 0.04) * gauss(x, 0.14)
      + 0.35 * gauss(y + 0.455, 0.018) * gauss(x, 0.17) + 0.12 * gauss(ax - 0.12, 0.05) * gauss(y + 0.22, 0.05) + 0.1 * gauss(y + 0.62, 0.04) * gauss(x, 0.2))
      - 0.18 * smooth(-0.7, -1, y) - 0.06 * old * gauss(ax - 0.42, 0.1) * gauss(y + 0.2, 0.25);
    const warm = front * (0.5 * gauss(ax - 0.42, 0.14) * gauss(y + 0.12, 0.13) + 0.5 * gauss(y + 0.18, 0.06) * gauss(x, 0.08) + 1.0 * gauss(y + 0.455, 0.06) * gauss(x, 0.15));
    col[i * 3] = ao * (1 + 0.02 * warm); col[i * 3 + 1] = ao * (1 - 0.18 * warm); col[i * 3 + 2] = ao * (1 - 0.18 * warm);
    const o = fn(v.clone()).multiplyScalar(r); p.setXYZ(i, o.x, o.y, o.z);
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  g.computeVertexNormals();
  return g;
}

function strandShell(r, fn, keep, scale, segW = 56, segH = 40) {
  const g = new THREE.SphereGeometry(1, segW, segH), p = g.attributes.position, v = new THREE.Vector3();
  const ok = new Uint8Array(p.count);
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    ok[i] = keep(v) ? 1 : 0;
    const o = fn(v.clone()).multiplyScalar(r * scale(v));
    p.setXYZ(i, o.x, o.y, o.z);
  }
  const idx = g.index.array, out = [];
  for (let i = 0; i < idx.length; i += 3) if (ok[idx[i]] && ok[idx[i + 1]] && ok[idx[i + 2]]) out.push(idx[i], idx[i + 1], idx[i + 2]);
  g.setIndex(out); g.computeVertexNormals();
  return g;
}

function irisTex(color) {
  // equirectangular: the iris (about 30° half-angle) sits at the texture centre, which faces forward
  const c = new THREE.Color(color);
  return canvasTex(128, (ctx, w, h) => {
    ctx.fillStyle = '#efe9e2'; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = 'rgba(200,120,110,.25)'; ctx.fillRect(0, 0, w * 0.3, h); ctx.fillRect(w * 0.7, 0, w * 0.3, h);   // a hint of red at the sides
    const rgb = a => `rgb(${Math.min(255, c.r * 255 * a) | 0},${Math.min(255, c.g * 255 * a) | 0},${Math.min(255, c.b * 255 * a) | 0})`;
    const R = 21, cx = w / 2, cy = h / 2;
    const g = ctx.createRadialGradient(cx, cy, 3, cx, cy, R);
    g.addColorStop(0, rgb(1.4)); g.addColorStop(0.55, rgb(1)); g.addColorStop(0.9, rgb(0.5)); g.addColorStop(1, 'rgb(25,25,25)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 6.3); ctx.fill();
    for (let i = 0; i < 60; i++) { const a = Math.random() * 6.28; ctx.strokeStyle = `rgba(255,255,255,${Math.random() * 0.2})`; ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * 8, cy + Math.sin(a) * 8); ctx.lineTo(cx + Math.cos(a) * R * 0.95, cy + Math.sin(a) * R * 0.95); ctx.stroke(); }
    ctx.fillStyle = '#080808'; ctx.beginPath(); ctx.arc(cx, cy, 7.5, 0, 6.3); ctx.fill();
  }, { w: 256 });
}
const irisCache = new Map();

function realHead(look, P, { skin }, K) {
  const r = P.headR * (look.child ? 1.0 : 1), g = new THREE.Group();
  const fn = faceFn(look);
  const headSkin = skin.clone(); headSkin.vertexColors = true;
  const skull = new THREE.Mesh(sculptShaded(r, fn, look), headSkin); g.add(skull);
  // lips a little redder: a second, thin shell clipped to the mouth
  const lipM = new THREE.MeshPhysicalMaterial({ envMapIntensity: 0.3, color: new THREE.Color(look.skin ?? 0xe0b090).lerp(new THREE.Color(0xb05a5a), 0.35), roughness: 0.4, sheen: 0.3 });
  g.add(new THREE.Mesh(strandShell(r, fn, v => v.z > 0.55 && Math.abs(v.x) < 0.17 && v.y < -0.37 && v.y > -0.54, () => 1.004, 96, 72), lipM));
  // ears
  for (const s of [1, -1]) {
    const e = new THREE.Mesh(new THREE.SphereGeometry(r * 0.28, 16, 12), skin);
    e.scale.set(0.3, 0.95, 0.6); e.position.set(s * r * 0.8, -r * 0.02, -r * 0.08); e.rotation.y = s * 0.3; g.add(e);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(r * 0.2, r * 0.035, 6, 16, Math.PI * 1.4), skin);
    rim.position.copy(e.position); rim.position.x += s * r * 0.04; rim.rotation.set(0, s * Math.PI / 2, Math.PI * 0.8); rim.scale.set(1, 1.25, 1); g.add(rim);
  }
  // eyes: eyeball, iris disc, upper and lower lid
  const eyeR = r * 0.105, lids = [];
  if (!irisCache.has(look.eyes)) irisCache.set(look.eyes, irisTex(look.eyes ?? 0x5a6a7a));
  const eyeM = new THREE.MeshPhysicalMaterial({ map: irisCache.get(look.eyes), roughness: 0.05, clearcoat: 1, clearcoatRoughness: 0.02 });
  const lidM = skin;
  for (const s of [1, -1]) {
    const c = fn(new THREE.Vector3(s * 0.36, 0.12, 0).setZ(Math.sqrt(1 - 0.36 * 0.36 - 0.12 * 0.12))).multiplyScalar(r);
    const eg = new THREE.Group(); eg.position.set(c.x, c.y, c.z - eyeR * 0.55); g.add(eg);
    const ball = new THREE.Mesh(new THREE.SphereGeometry(eyeR, 32, 24), eyeM);
    ball.rotation.y = -Math.PI / 2; eg.add(ball);                                   // the texture centre (the iris) faces +z
    const up = new THREE.Mesh(new THREE.SphereGeometry(eyeR * 1.08, 24, 12, 0, Math.PI * 2, 0, Math.PI * 0.5), lidM);
    up.rotation.x = -0.25; eg.add(up); lids.push(up);
    const lo = new THREE.Mesh(new THREE.SphereGeometry(eyeR * 1.06, 24, 8, 0, Math.PI * 2, Math.PI * 0.72, Math.PI * 0.28), lidM);
    eg.add(lo);
    const lash = new THREE.Mesh(new THREE.TorusGeometry(eyeR * 1.06, eyeR * 0.07, 4, 20, Math.PI), new THREE.MeshStandardMaterial({ color: 0x1a1410, roughness: 0.8 }));
    lash.rotation.x = Math.PI / 2; up.add(lash);
    // brows: small flattened strokes along an arc
    const bm = K.cloth(new THREE.Color(look.hair ?? 0x3a2a1a).multiplyScalar(look.old ? 1 : 0.75).getHex(), 'hair');
    for (let i = 0; i < 6; i++) {
      const t = i / 5, bx = s * (0.2 + t * 0.32), by = 0.27 + Math.sin(t * Math.PI) * 0.04 - t * 0.02;
      const p = fn(new THREE.Vector3(bx, by, Math.sqrt(Math.max(0, 1 - bx * bx - by * by)))).multiplyScalar(r * 1.005);
      const b = new THREE.Mesh(new THREE.CapsuleGeometry(r * 0.022 * (1 - t * 0.4), r * 0.05, 2, 6), bm);
      b.position.copy(p); b.rotation.set(0, s * 0.35, Math.PI / 2 - s * (0.25 - t * 0.5)); b.scale.set(1, 1, 0.45); g.add(b);
    }
  }

  // --- hair ---
  const style = look.hairStyle ?? 'short';
  const hairM = K.cloth(look.hair ?? 0x3a2a1a, 'hair');
  const hairline = v => {
    const back = smooth(0.7, -0.4, v.z);
    let hl = 0.6 - 0.26 * smooth(0.05, 0.5, Math.abs(v.x)) - back * (style === 'short' ? 1.05 : 1.25);
    if (Math.abs(v.x) > 0.6 && v.z > -0.3) hl = Math.max(hl, style === 'short' ? 0.15 : -0.05);   // above the ears
    if (look.body === 'f' && v.z > 0.5) hl += 0.03;
    return hl;
  };
  const inHair = v => v.y > hairline(v);
  if (!look.scarf && style !== 'bald') {
    // thin at the hairline, so it melts into the skin; fuller on top
    const thick = v => 1.006 + smooth(0, 0.16, v.y - hairline(v)) * (0.04 + 0.03 * smooth(0.2, 1, v.y) + (look.body === 'f' ? 0.015 : 0));
    g.add(new THREE.Mesh(strandShell(r, fn, inHair, thick), hairM));
    if (style === 'long') {
      const d = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.8, r * 1.1, r * 2.6, 24, 4, true, Math.PI * 0.55, Math.PI * 0.9), hairM);
      d.position.set(0, -r * 1.1, -r * 0.15); g.add(d);
    }
    if (style === 'bun') { const b = new THREE.Mesh(new THREE.SphereGeometry(r * 0.32, 20, 14), hairM); b.position.set(0, r * 0.35, -r * 1.0); b.scale.set(1, 0.85, 0.8); g.add(b); }
    if (style === 'ponytail') {
      const pts = []; for (let i = 0; i <= 10; i++) { const t = i / 10; pts.push(new THREE.Vector2(r * (0.16 + Math.sin(t * Math.PI) * 0.14) * (1 - t * 0.6), -t * r * 2.4)); }
      const pt = new THREE.Mesh(new THREE.LatheGeometry(pts.reverse(), 14), hairM); pt.position.set(0, r * 0.25, -r * 1.02); pt.rotation.x = -0.2; g.add(pt);
    }
    if (style === 'braids') for (const s of [1, -1]) {
      for (let i = 0; i < 12; i++) {
        const b = new THREE.Mesh(new THREE.SphereGeometry(r * 0.13 * (1 - i * 0.03), 12, 8), hairM);
        b.position.set(s * (r * 0.72 + i * r * 0.012), -r * 0.45 - i * r * 0.2, -r * 0.15 + i * r * 0.03);
        b.rotation.z = (i % 2 ? 0.5 : -0.5); b.scale.set(0.8, 1.3, 0.8); g.add(b);
      }
      const t = new THREE.Mesh(new THREE.SphereGeometry(r * 0.07, 10, 8), K.cloth(look.ribbon ?? 0xa83a3a, 'cloth'));
      t.position.set(s * r * 0.88, -r * 2.85, r * 0.2); t.scale.set(1.8, 0.8, 0.8); g.add(t);
    }
  }
  if (look.scarf) {
    // a little grey hair at the front, then the skaut over it, knotted at the neck
    g.add(new THREE.Mesh(strandShell(r, fn, v => v.y > 0.3 && v.z > 0.55, () => 1.04), hairM));
    const sm = K.cloth(look.scarf, 'scarf');
    const sk = new THREE.Mesh(strandShell(r, fn, v => v.y > 0.32 - 1.3 * smooth(0.75, -0.2, v.z) || (v.z < -0.2 && v.y > -0.9), v => 1.1 + 0.03 * smooth(0, 1, v.y)), sm);
    g.add(sk);
    const knot = new THREE.Mesh(new THREE.SphereGeometry(r * 0.2, 12, 10), sm); knot.position.set(0, -r * 0.9, -r * 0.95); knot.scale.set(1.3, 0.8, 0.8); g.add(knot);
    for (const s of [1, -1]) { const e = new THREE.Mesh(new THREE.ConeGeometry(r * 0.22, r * 0.9, 8, 1, true), sm); e.position.set(s * r * 0.15, -r * 1.35, -r * 1.0); e.rotation.set(0.2, 0, s * 0.3 + Math.PI); g.add(e); }
  }
  if (look.cap) {
    const cm = K.cloth(look.cap, 'wool');
    const c = new THREE.Mesh(strandShell(r, fn, v => v.y > 0.35 - 0.6 * smooth(0.6, -0.6, v.z), v => 1.12 + 0.06 * smooth(0, 1, v.y)), cm); c.position.y = r * 0.05; g.add(c);
    const pk = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.75, r * 0.78, r * 0.05, 20, 1, false, -1.0, 2.0), cm);
    pk.position.set(0, r * 0.5, r * 0.45); pk.rotation.x = 0.15; g.add(pk);
  }
  if (look.hat) {
    const hm = K.cloth(look.hat, 'felt');
    const brim = new THREE.Mesh(new THREE.CylinderGeometry(r * 1.7, r * 1.75, r * 0.06, 36), hm); brim.position.y = r * 0.5; brim.scale.z = 1.08; g.add(brim);
    const crown = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.85, r * 0.98, r * 0.9, 32), hm); crown.position.y = r * 0.95; crown.scale.z = 1.12; g.add(crown);
    const band = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.985, r * 0.99, r * 0.18, 32, 1, true), K.cloth(0x1a1410, 'leather')); band.position.y = r * 0.6; band.scale.z = 1.12; g.add(band);
    if (!look.scarf) g.add(new THREE.Mesh(strandShell(r, fn, v => v.y > -0.1 && v.y < 0.45 && (v.z < 0.3 || Math.abs(v.x) > 0.75), () => 1.05), hairM));
  }
  if (look.beard) {
    const bm = K.cloth(look.beard, 'hair');
    const beardKeep = v => v.z > -0.35 && !(Math.abs(v.x) < 0.2 && v.y > -0.56 && v.y < -0.36 && v.z > 0.5) && ((Math.abs(v.x) > 0.6 && v.y < -0.02) || v.y < -0.3 || (Math.abs(v.x) > 0.3 && v.y < -0.18));
    g.add(new THREE.Mesh(strandShell(r, fn, beardKeep, v => 1.04 + 0.1 * smooth(-0.3, -1, v.y)), bm));
    for (const s of [1, -1]) {
      const m = new THREE.Mesh(new THREE.CapsuleGeometry(r * 0.06, r * 0.22, 3, 8), bm);
      const p = fn(new THREE.Vector3(s * 0.12, -0.33, 0.93)).multiplyScalar(r * 1.03);
      m.position.copy(p); m.rotation.z = s * 1.2; m.scale.z = 0.6; g.add(m);
    }
  }

  let blinkT = 2 + Math.random() * 3;
  return {
    group: g,
    update(dt) {
      blinkT -= dt;
      const closed = blinkT < 0.13;
      for (const l of lids) l.rotation.x = closed ? 0.55 : -0.25 + (look.old ? 0.15 : 0);
      if (blinkT < 0) blinkT = 2 + Math.random() * 4;
    },
  };
}

export default {
  id: 'realistisk', detail: 2,
  mat,
  ground: {
    palette: { grassA: 0x3e5422, grassB: 0x56682c, dry: 0x7a7046, dirt: 0x5e4a34, soil: 0x3a2c1e, rock: 0x66625c, sand: 0x8c7c62, mud: 0x2e2a22, snow: 0xeef2f6 },
    material: () => std({ vertexColors: true, map: T().ground, bumpMap: T().ground, bumpScale: 0.03, roughness: 1 }),
  },
  trees: () => makeTrees('cards', mat),
  water: (scene, world, Q) => buildWater(scene, world, Q, {
    material: new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.03, metalness: 0, transparent: true, opacity: 0.9, ior: 1.33, specularIntensity: 1 }),
    shallow: 0x3a6a62, deep: 0x0a2430, foam: 0xd8e4e4, foamAmt: 0.35, ripple: 0.5,
  }),
  grass: { tex: () => TEX.grassTuft(30, 0.9), height: 0.55, material: t => std({ map: t, alphaTest: 0.45, side: THREE.DoubleSide, roughness: 1 }) },
  body: makeBodyKit({
    prop: 'real', seg: 24,
    skin: skinMat,
    cloth: (color, kind) => cloth(kind + '#' + color, color),
    head: realHead,
  }),
  async setup({ renderer, scene, camera, Q }) {
    renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.0;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    const s = await sunAndSky({ renderer, scene, Q, sky: 'physical', elev: 26, az: 40, sunI: 3.2, sunColor: 0xffe8cc, hemi: [0xbcd0e8, 0x3a3424, 0.2],
      fog: [0xa6bacb, 0.0042], turbidity: 6, rayleigh: 1.2, shadowBox: 30 });
    let composer = null;
    if (Q.post) {
      const { EffectComposer } = await import('three/addons/postprocessing/EffectComposer.js');
      const { RenderPass } = await import('three/addons/postprocessing/RenderPass.js');
      const { GTAOPass } = await import('three/addons/postprocessing/GTAOPass.js');
      const { OutputPass } = await import('three/addons/postprocessing/OutputPass.js');
      composer = new EffectComposer(renderer);
      composer.addPass(new RenderPass(scene, camera));
      const ao = new GTAOPass(scene, camera, innerWidth, innerHeight);
      ao.updateGtaoMaterial({ radius: 0.5, distanceExponent: 1, thickness: 1, scale: 1 });
      ao.blendIntensity = 0.8;
      composer.addPass(ao);
      composer.addPass(new OutputPass());
    }
    return {
      update: (dt, t, p) => s.follow(p),
      render: () => composer ? composer.render() : renderer.render(scene, camera),
      resize: (w, h) => composer?.setSize(w, h),
    };
  },
};
