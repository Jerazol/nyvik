// Humanoid rig built from primitives, with period clothing for Nyvik.
// Geometries and materials are cached and shared between all characters to save memory.
import * as THREE from 'three';

const matCache = new Map(), geoCache = new Map();
export function M(color, o = {}) {
  const k = color + JSON.stringify(o);
  if (!matCache.has(k)) matCache.set(k, new THREE.MeshStandardMaterial({
    color, roughness: o.rough ?? 0.85, metalness: o.metal ?? 0, flatShading: !!o.flat,
    side: o.double ? THREE.DoubleSide : THREE.FrontSide,
  }));
  return matCache.get(k);
}
const G = (key, make) => { if (!geoCache.has(key)) geoCache.set(key, make()); return geoCache.get(key); };
const r3 = v => Math.round(v * 1000) / 1000;
const cap = (r, len) => G(`cap${r3(r)},${r3(len)}`, () => new THREE.CapsuleGeometry(r, Math.max(0.001, len), 3, 10));
const sph = (r, w = 14, h = 10) => G(`sph${r3(r)},${w},${h}`, () => new THREE.SphereGeometry(r, w, h));
const box = (x, y, z) => G(`box${r3(x)},${r3(y)},${r3(z)}`, () => new THREE.BoxGeometry(x, y, z));
const cyl = (a, b, h, s = 12, open = false) => G(`cyl${r3(a)},${r3(b)},${r3(h)},${s},${open}`, () => new THREE.CylinderGeometry(a, b, h, s, 1, open));
const cone = (r, h, s = 10) => G(`cone${r3(r)},${r3(h)},${s}`, () => new THREE.ConeGeometry(r, h, s));
const dome = (r, frac) => G(`dome${r3(r)},${frac}`, () => new THREE.SphereGeometry(r, 16, 8, 0, Math.PI * 2, 0, Math.PI * frac));
const TORSO = () => G('torso', () => new THREE.LatheGeometry(
  [[0, -0.08], [0.14, -0.06], [0.17, 0.04], [0.15, 0.18], [0.165, 0.3], [0.195, 0.44], [0.19, 0.52], [0.13, 0.6], [0.05, 0.64], [0, 0.65]]
    .map(([x, y]) => new THREE.Vector2(x, y)), 16));

let castShadows = true;
export const setShadowCasting = on => { castShadows = on; };
function part(geo, mat, x = 0, y = 0, z = 0, parent) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z); m.castShadow = castShadows;
  parent?.add(m);
  return m;
}
const group = (parent, x = 0, y = 0, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); parent?.add(g); return g; };

// look: { skin, hair, hairStyle: 'short'|'long'|'bun'|'bald', top, bottom, boots, dress, apron, vest,
//         scarf, cap, hat, beard, scale, width, headScale, belt }
export function buildPerson(look) {
  const w = look.width ?? 1, hs = look.headScale ?? 1, hipY = 0.92, armLen = 0.58;
  const root = new THREE.Group();
  const rig = group(root); rig.scale.setScalar(look.scale ?? 1);
  const skin = M(look.skin ?? 0xe0b090, { rough: 0.7 }), top = M(look.top ?? 0x8a7a60), bottom = M(look.bottom ?? 0x4a4038),
        boots = M(look.boots ?? 0x3a2818, { rough: 0.7 });

  const hips = group(rig, 0, hipY, 0);
  const thighL = hipY * 0.5 - 0.02, shinL = hipY * 0.5 - 0.08;
  const legs = [1, -1].map(side => {
    const p = group(hips, side * 0.1 * w, 0, 0);
    part(cap(0.085 * w, thighL - 0.17 * w), bottom, 0, -thighL / 2, 0, p);
    const knee = group(p, 0, -thighL, 0);
    part(cap(0.068 * w, shinL - 0.12), bottom, 0, -shinL / 2, 0, knee);
    part(box(0.135 * w, 0.12, 0.28), boots, 0, -shinL - 0.04, 0.045, knee);
    p.userData.knee = knee;
    return p;
  });
  const torso = group(hips);
  const chest = part(TORSO(), top, 0, 0, 0, torso); chest.scale.set(1.25 * w, 1, 0.78 * (0.6 + 0.4 * w));
  const pelvis = part(sph(0.17), look.dress ? top : bottom, 0, 0.02, 0, torso); pelvis.scale.set(1.12 * w, 0.62, 0.82 * (0.6 + 0.4 * w));
  const aw = Math.sqrt(w), ua = armLen * 0.5, fa = armLen * 0.5;
  const arms = [1, -1].map(side => {
    const p = group(torso, side * (0.22 * w + 0.07), 0.53, 0);
    part(sph(0.068 * aw), top, 0, 0, 0, p);
    part(cap(0.06 * aw, ua - 0.1), top, 0, -ua / 2, 0, p);
    const elbow = group(p, 0, -ua, 0); elbow.rotation.x = -0.15;
    part(cap(0.05 * aw, fa - 0.09), look.rolledSleeves ? skin : top, 0, -fa / 2, 0, elbow);
    part(sph(0.058 * aw, 10, 8), skin, 0, -fa - 0.01, 0, elbow);
    const hand = group(elbow, 0, -fa - 0.03, 0);
    p.userData = { hand, elbow };
    p.rotation.z = side * 0.1;
    return p;
  });
  part(cyl(0.052, 0.062, 0.14, 8), skin, 0, 0.66, 0, torso);
  const head = group(torso, 0, 0.8, 0); head.scale.setScalar(hs);
  part(sph(0.12, 18, 14), skin, 0, 0, 0, head).scale.set(0.95, 1.1, 1.05);
  part(sph(0.085, 12, 8), skin, 0, -0.06, 0.035, head).scale.set(1, 0.8, 1);
  const hairM = M(look.hair ?? 0x4a3020, { rough: 1 });
  for (const s of [1, -1]) {
    part(sph(0.016, 8, 6), M(0x1a1a1a, { rough: 0.3 }), s * 0.042, 0.02, 0.105, head);
    part(box(0.045, 0.01, 0.015), hairM, s * 0.043, 0.048, 0.108, head).rotation.z = s * 0.12;
  }
  part(cone(0.02, 0.05, 6), skin, 0, -0.005, 0.128, head).rotation.x = Math.PI / 2;

  // --- hair ---
  const style = look.hairStyle ?? 'short';
  if (style !== 'bald') {
    part(dome(0.128, 0.55), hairM, 0, 0.014, -0.012, head).scale.set(1, 1.1, 1.08);
    if (style === 'long') { const l = part(box(0.22, 0.3, 0.06), hairM, 0, -0.1, -0.1, head); l.rotation.x = 0.1; }
    if (style === 'bun') part(sph(0.06), hairM, 0, 0.06, -0.14, head);
    if (style === 'ponytail') { const t = part(cap(0.035, 0.18), hairM, 0, -0.06, -0.15, head); t.rotation.x = 0.35; }
    if (style === 'braids') for (const s of [1, -1]) { const b = part(cap(0.03, 0.22), hairM, s * 0.1, -0.16, -0.04, head); b.rotation.z = s * 0.15; }
  }
  // --- clothing ---
  if (look.dress) {
    const sk = part(cyl(0.21 * w, 0.36 * w, hipY - 0.06, 16, true), M(look.dress, { double: true }), 0, -hipY / 2 + 0.05, 0, hips);
    sk.castShadow = castShadows;
  }
  if (look.apron) part(box(0.3 * w, look.dress ? 0.85 : 0.55, 0.02), M(look.apron), 0, look.dress ? -0.1 : 0.15, 0.2 * (0.6 + 0.4 * w) + 0.02, torso);
  if (look.vest) {
    const v = part(TORSO(), M(look.vest), 0, 0.02, 0, torso); v.scale.set(1.3 * w, 0.92, 0.82 * (0.6 + 0.4 * w));
    v.visible = true;
  }
  if (look.belt) part(cyl(0.2 * w, 0.2 * w, 0.05, 14), M(look.belt), 0, 0.1, 0, torso).scale.z = 0.8;
  if (look.scarf) { // skaut (headscarf)
    part(dome(0.14, 0.6), M(look.scarf, { double: true }), 0, 0.0, -0.01, head).scale.set(1, 1.05, 1.1);
    const knot = part(cone(0.05, 0.12, 6), M(look.scarf), 0, -0.1, -0.12, head); knot.rotation.x = Math.PI + 0.4;
  }
  if (look.cap) { part(dome(0.135, 0.5), M(look.cap), 0, 0.04, 0, head); part(cone(0.04, 0.12, 6), M(look.cap), 0, 0.18, -0.03, head).rotation.x = -0.6; }
  if (look.hat) { part(cyl(0.22, 0.22, 0.02, 18), M(look.hat), 0, 0.1, 0, head); part(cyl(0.12, 0.13, 0.13, 14), M(look.hat), 0, 0.17, 0, head); }
  if (look.hood) {               // hoodie: hood lying on the back + front pocket
    const hm = M(look.hood, { double: true });
    const h = part(dome(0.15, 0.5), hm, 0, 0.66, -0.13, torso); h.rotation.x = -1.9; h.scale.set(1.1, 1, 0.7);
    part(box(0.22, 0.12, 0.02), M(look.hood), 0, 0.2, 0.2 * (0.6 + 0.4 * w) + 0.01, torso);
  }
  if (look.tie) part(box(0.05, 0.3, 0.02), M(look.tie), 0, 0.45, 0.17 * (0.6 + 0.4 * w) + 0.02, torso);
  if (look.glasses) {
    const gm = M(0x1a1a1a, { rough: 0.4 });
    for (const sx of [1, -1]) { const r = part(G('torus', () => new THREE.TorusGeometry(0.03, 0.006, 6, 14)), gm, sx * 0.042, 0.02, 0.112, head); }
    part(box(0.03, 0.006, 0.006), gm, 0, 0.022, 0.115, head);
  }
  if (look.beard) {
    const bm = M(look.beard, { rough: 1, flat: true });
    const b = part(new THREE.IcosahedronGeometry(0.1, 1), bm, 0, -0.11, 0.06, head); b.scale.set(1.05, 1.2, 0.75);
    for (const s of [1, -1]) part(cap(0.018, 0.06), bm, s * 0.035, -0.035, 0.12, head).rotation.z = s * 1.2;
  }

  root.updateMatrixWorld(true);
  const bb = new THREE.Box3().setFromObject(root);
  return {
    root, rig, hips, torso, legs, arms, head,
    knees: legs.map(l => l.userData.knee), elbows: arms.map(a => a.userData.elbow), hands: arms.map(a => a.userData.hand),
    height: bb.max.y, radius: 0.4 * (look.scale ?? 1) * Math.max(1, w),
    phase: Math.random() * 10, mb: 0, seed: Math.random() * 100,
  };
}

const damp = (c, t, k, dt) => c + (t - c) * Math.min(1, k * dt);
// moving: walking; greet: waving; sad: head down; happy: little bounce; talk: gesturing
export function animate(c, dt, t, { moving = false, speed = 1, greet = false, mood = null } = {}) {
  c.mb = damp(c.mb, moving ? 1 : 0, 6, dt);
  c.phase += dt * speed * 5.5 * c.mb;
  const mb = c.mb, sw = Math.sin(c.phase) * 0.55 * mb;
  c.legs[0].rotation.x = sw; c.legs[1].rotation.x = -sw;
  c.knees.forEach((k, i) => { k.rotation.x = Math.max(0, Math.sin(c.phase + (i ? Math.PI : 0) + 1.3)) * 0.85 * mb; });
  const bounce = mood === 'glad' ? Math.abs(Math.sin(t * 6)) * 0.05 : 0;
  c.rig.position.y = Math.abs(Math.cos(c.phase)) * 0.035 * mb + bounce;
  c.torso.rotation.x = (mood === 'lei' ? 0.12 : 0) + Math.sin(t * 1.6 + c.seed) * 0.015;
  c.arms.forEach((a, i) => {
    const side = i === 0 ? 1 : -1;
    let tx = (i === 0 ? -sw : sw) * 0.9 + Math.sin(t * 1.6 + c.seed + i) * 0.03, tz = side * 0.1, te = -0.15 - Math.abs(sw) * 0.4;
    if (greet && i === 1) { tx = -0.2; tz = side * (2.5 + Math.sin(t * 11) * 0.35); te = -0.7 + Math.sin(t * 11) * 0.15; }
    if (mood === 'sint' && !moving) { tx = -0.5; tz = side * 0.5; te = -1.8; }         // arms crossed-ish
    if (mood === 'prat' && i === 0 && !moving) { tx = -0.5 + Math.sin(t * 3) * 0.2; te = -0.9; }
    a.rotation.x = damp(a.rotation.x, tx, 10, dt); a.rotation.z = damp(a.rotation.z, tz, 10, dt);
    c.elbows[i].rotation.x = damp(c.elbows[i].rotation.x, te, 10, dt);
  });
  const headX = mood === 'lei' ? 0.35 : greet ? Math.sin(t * 5) * 0.12 : 0;
  c.head.rotation.x = damp(c.head.rotation.x, headX, 6, dt);
  c.head.rotation.y = mood === 'sint' ? Math.sin(t * 2) * 0.2 : Math.sin(t * 0.4 + c.seed) * 0.15 * (1 - mb);
}
