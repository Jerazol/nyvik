// Humanoid rig with period clothing for Nyvik, in the game's «Forfinet» look (from prototype 5):
// shaped limbs and torso, hands with a thumb, shoes, and a head with eyes that blink, brows and a mouth
// that moves when the person talks. Geometries and materials are cached and shared between all characters.
//
// look: { skin, hair, hairStyle: 'short'|'long'|'bun'|'ponytail'|'braids'|'bald', eyes, top, bottom, boots, dress,
//         apron, vest, scarf, cap, hat, beard, scale, width, headScale, belt, hood, tie, glasses, rolledSleeves,
//         body: 'm'|'f' (guessed when missing), child (guessed from scale when missing) }
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { makeBodyKit } from './body.js';
import { chunkyHead } from './head.js';
import { cloth } from '../world/style.js';

const geoCache = new Map();
const G = (key, make) => { if (!geoCache.has(key)) geoCache.set(key, make()); return geoCache.get(key); };

// one body kit per level of detail: round enough up close on «Høy», light on «Lav»
const DETAIL = { lav: [10, 12], middels: [13, 15], hoy: [16, 18] };
const kits = new Map();
const kitFor = level => {
  if (!kits.has(level)) {
    const [seg, headSeg] = DETAIL[level] ?? DETAIL.middels;
    kits.set(level, makeBodyKit({
      prop: 'chunky', seg,
      skin: look => cloth('skin', look.skin ?? 0xe0b090),
      cloth: (color, kind) => cloth(kind, color),
      head: (look, P, mats, K) => chunkyHead(look, P, mats, K, { face: 'full', seg: headSeg }),
    }));
  }
  return kits.get(level);
};

let castShadows = true, detail = 'middels';
export const setShadowCasting = on => { castShadows = on; };
export const setDetail = level => { detail = level; };       // 'lav' | 'middels' | 'hoy', from the quality preset

// The game's looks were written for the old rig; fill in what the new one needs.
const LONG_HAIR = ['bun', 'braids', 'ponytail', 'long'];
function normalise(look) {
  const l = { ...look };
  l.body ??= look.dress || (LONG_HAIR.includes(look.hairStyle) && !look.beard) ? 'f' : 'm';
  l.child ??= (look.scale ?? 1) < 0.72;
  if (look.width && look.width !== 1) l.build = look.width;
  return l;
}

export function buildPerson(input) {
  const look = normalise(input), K = kitFor(detail);
  const P = K.P(look);
  const shadows = castShadows;
  const root = new THREE.Group();
  const rig = new THREE.Group(); rig.scale.setScalar(look.scale ?? 1); root.add(rig);
  const part = (geo, mat, x = 0, y = 0, z = 0, parent) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z); m.castShadow = shadows;
    parent.add(m); return m;
  };
  const group = (parent, x = 0, y = 0, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g); return g; };
  const castAll = o => o.traverse(m => { if (m.isMesh) m.castShadow = shadows && !m.userData.noShadow; });
  const skin = K.skin(look), top = K.cloth(look.top ?? 0x8a7a60, 'top'), bottom = K.cloth(look.bottom ?? 0x4a4038, 'bottom');
  const shoe = K.cloth(look.boots ?? 0x3a2818, 'leather');
  // under a long dress the legs are hidden while standing; give them the dress colour so a seated person's lap is covered
  const dressLeg = look.dress ? K.cloth(look.dress, 'dress') : null;

  const hips = group(rig, 0, P.hipY, 0);
  const legs = [1, -1].map(side => {
    const p = group(hips, side * P.hipW, 0, 0);
    part(K.limb(P.legR, P.legR * 0.78, P.thigh, 'thigh'), look.dress ? dressLeg : bottom, 0, 0, 0, p);
    const knee = group(p, 0, -P.thigh, 0);
    part(K.limb(P.legR * 0.74, P.legR * 0.5, P.shin, 'shin'), look.dress ? dressLeg : bottom, 0, 0, 0, knee);
    const foot = K.foot(P, shoe); foot.position.y = -P.shin; knee.add(foot); castAll(foot);
    p.userData.knee = knee;
    return p;
  });

  const torso = group(hips);
  const torsoGeo = K.torso(look, P);
  part(torsoGeo, top, 0, 0, 0, torso);
  if (!torsoGeo.boundingBox) torsoGeo.computeBoundingBox();
  const arms = [1, -1].map(side => {
    const p = group(torso, side * P.shoulderW, P.torsoH - P.armR * 1.3, 0);
    part(K.limb(P.armR, P.armR * 0.82, P.ua, 'upperArm'), top, 0, 0, 0, p);
    const elbow = group(p, 0, -P.ua, 0); elbow.rotation.x = -0.15;
    const sleeveEnd = look.rolledSleeves ? 0.25 : 0.88;
    part(K.limb(P.armR * 0.8, P.armR * 0.62, P.fa * sleeveEnd, 'foreArm'), top, 0, 0, 0, elbow);
    part(K.limb(P.armR * 0.66, P.armR * 0.5, P.fa * (1 - sleeveEnd) + 0.01, 'foreArm'), skin, 0, -P.fa * sleeveEnd + 0.005, 0, elbow);
    if (look.rolledSleeves) part(K.limb(P.armR * 0.95, P.armR * 0.9, 0.05, 'cuff'), top, 0, -P.fa * 0.25 + 0.03, 0, elbow);
    const hand = K.hand(P, skin, side); hand.position.y = -P.fa; elbow.add(hand); castAll(hand);
    // carried things are attached here (quests add children to it)
    const grip = group(elbow, 0, -P.fa - 0.06, 0);
    p.userData = { hand: grip, elbow };
    p.rotation.z = side * 0.08;
    return p;
  });
  part(K.limb(P.neckR, P.neckR * 1.1, P.neck + 0.04, 'neck'), skin, 0, P.torsoH + P.neck, 0, torso);
  const head = group(torso, 0, P.torsoH + P.neck + P.headLift, 0);
  head.scale.setScalar(look.headScale ?? 1);
  const H = K.head(look, P, { skin });
  head.add(H.group); castAll(H.group);
  // small face parts (eyes, brows, mouth, blush, nose …): hidden at a distance to save draw calls
  const fine = [];
  H.group.traverse(o => { if (!o.isMesh) return; o.geometry.computeBoundingSphere(); if (o.geometry.boundingSphere.radius * Math.max(o.scale.x, o.scale.y, o.scale.z) < 0.035) fine.push(o); });

  // --- clothing ---
  const W = P.width, D = P.depth;
  if (look.dress) part(K.skirt(P, P.hipY - 0.08), K.cloth(look.dress, 'dress'), 0, 0.06, 0, hips);
  if (look.apron) part(K.apron(P, look), K.cloth(look.apron, 'linen'), 0, 0, 0, torso);
  if (look.vest) part(K.torso(look, P, 'vest'), K.cloth(look.vest, 'wool'), 0, 0, 0, torso).scale.set(1.06, 0.97, 1.07);
  if (look.belt) part(K.belt(P), K.cloth(look.belt, 'leather'), 0, P.torsoH * 0.12, 0, torso);
  if (look.hood) {               // hoodie: the hood lying on the back, and a front pocket
    const hm = K.cloth(look.hood, 'hood');
    const h = part(G('hood', () => new THREE.SphereGeometry(0.15, 16, 8, 0, Math.PI * 2, 0, Math.PI * 0.5)), hm, 0, P.torsoH * 0.98, -0.1 * D, torso);
    h.rotation.x = -1.9; h.scale.set(1.1 * W, 1, 0.7);
    part(G('pocket', () => new THREE.BoxGeometry(0.2, 0.1, 0.02)), K.cloth(look.hood, 'top'), 0, P.torsoH * 0.3, 0.155 * D, torso).scale.x = W;
  }
  if (look.tie) {
    const tie = part(G('tie', () => { const g = new THREE.CylinderGeometry(0.028, 0.012, 0.3, 4, 1); g.rotateY(Math.PI / 4); g.scale(1, 1, 0.3); return g; }),
      K.cloth(look.tie, 'linen'), 0, P.torsoH * 0.72, 0.16 * D, torso);
    tie.rotation.x = -0.12;
  }
  if (look.glasses) {
    const gm = cloth('glass', 0x1a1a1a);
    for (const sx of [1, -1]) part(G('lens', () => new THREE.TorusGeometry(0.024, 0.0045, 6, 16)), gm, sx * 0.043, 0.012, 0.128, head);
    part(G('bridge', () => new THREE.BoxGeometry(0.03, 0.005, 0.005)), gm, 0, 0.016, 0.131, head);
    for (const sx of [1, -1]) part(G('temple', () => new THREE.BoxGeometry(0.005, 0.005, 0.11)), gm, sx * 0.066, 0.014, 0.075, head);
  }

  root.updateMatrixWorld(true);
  const bb = new THREE.Box3().setFromObject(root);
  // Draw calls: a person is built from ~70 small meshes (every finger, every hair tuft). Everything that does
  // not move on its own is merged into one mesh per material on the joint it hangs from, which brings a
  // person down to ~25 draw calls. The joints (and the eyes, brows and mouth, which the head animates) stay.
  const joints = new Set([rig, hips, torso, ...legs, ...legs.map(l => l.userData.knee), ...arms, ...arms.map(a => a.userData.elbow),
    ...arms.map(a => a.userData.hand), head, H.group, ...(H.keep ?? [])]);
  const fineSet = new Set(fine);
  fine.length = 0;
  collapse(rig, joints, fineSet, fine);
  return {
    root, rig, hips, torso, legs, arms, head, H, fine, fineOn: true,
    knees: legs.map(l => l.userData.knee), elbows: arms.map(a => a.userData.elbow), hands: arms.map(a => a.userData.hand),
    height: bb.max.y, radius: 0.4 * (look.scale ?? 1) * Math.max(1, input.width ?? 1),
    phase: Math.random() * 10, mb: 0, seed: Math.random() * 100,
    thigh: P.thigh * (look.scale ?? 1),          // how far the body drops when the person sits down
    hipH: P.hipY * (look.scale ?? 1),
    // how far the seat of the body (pelvis, thighs) reaches below the hip joint: rest that on the chair, not the joint
    seatClear: Math.max(-torsoGeo.boundingBox.min.y, P.legR * 0.95) * (look.scale ?? 1) + 0.012,
  };
}

// Merge the static meshes under each joint: one mesh per (material, shadow, fine) bucket.
function collapse(top, joints, fineSet, fine) {
  // a group that holds a joint somewhere below it must stay a group (its transform matters)
  const holdsJoint = o => joints.has(o) || o.children.some(holdsJoint);
  const containers = [];
  top.traverse(o => { if (joints.has(o) || (o === top)) containers.push(o); });
  const inv = new THREE.Matrix4();
  for (const c of containers) {
    const buckets = new Map(), victims = [];
    c.updateMatrixWorld(true); inv.copy(c.matrixWorld).invert();
    const visit = o => {
      for (const ch of [...o.children]) {
        if (joints.has(ch)) continue;
        if (!ch.isMesh && holdsJoint(ch)) { joints.add(ch); containers.push(ch); continue; }   // handled as its own container
        if (ch.isMesh) {
          const g = ch.geometry, sig = Object.keys(g.attributes).sort().join() + (g.index ? '|i' : '');
          const key = [ch.material.uuid, ch.castShadow, fineSet.has(ch), sig].join('/');
          if (!buckets.has(key)) buckets.set(key, { mat: ch.material, cast: ch.castShadow, fine: fineSet.has(ch), list: [] });
          buckets.get(key).list.push(ch);
        }
        if (ch.children.length) visit(ch);
        victims.push(ch);
      }
    };
    visit(c);
    if (!victims.length) continue;
    let ok = true;
    const made = [];
    for (const b of buckets.values()) {
      const geos = b.list.map(m => m.geometry.clone().applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv, m.matrixWorld)));
      const geo = geos.length === 1 ? geos[0] : mergeGeometries(geos);
      if (!geo) { ok = false; break; }
      const m = new THREE.Mesh(geo, b.mat); m.castShadow = b.cast; m.userData.fine = b.fine;
      made.push(m);
    }
    if (!ok) { for (const m of made) m.geometry.dispose(); for (const v of victims) if (v.isMesh && fineSet.has(v)) fine.push(v); continue; }
    for (const v of victims) if (v.parent && !joints.has(v)) v.parent.remove(v);
    for (const m of made) { c.add(m); if (m.userData.fine) fine.push(m); }
  }
  // fine meshes that are joints themselves (brows, mouth) or sit inside kept groups
  for (const m of fineSet) if (m.parent && !fine.includes(m) && joints.has(m)) fine.push(m);
}

const damp = (c, t, k, dt) => c + (t - c) * Math.min(1, k * dt);
// moving: walking; greet: waving; mood: 'prat' (talking), 'lei' (sad), 'glad', 'sint' (cross), 'smi' (hammering)
// sit: seated on a chair (thighs forward, knees bent, hands in the lap). true: a chair of natural height for
// this person (the body is lowered by the thigh length); a number: the seat height in metres (a high seat);
// 'ground': on the ground or a bedding (about 7 cm of spruce twigs), knees drawn up and the arms round them.
export function animate(c, dt, t, { moving = false, speed = 1, greet = false, mood = null, sit = false } = {}) {
  c.mb = damp(c.mb, moving && !sit ? 1 : 0, 6, dt);
  c.phase += dt * speed * 5.5 * c.mb;
  const mb = c.mb, sw = Math.sin(c.phase) * 0.55 * mb;
  c.sb = damp(c.sb ?? 0, sit ? 1 : 0, 8, dt);
  const sb = c.sb;
  if (sit) c.ground = sit === 'ground';
  const legX = c.ground ? 2.05 : 1.52, kneeX = c.ground ? 2.35 : 1.52, spread = c.ground ? 0.18 : 0.06;
  c.legs.forEach((l, i) => { l.rotation.x = (i ? -sw : sw) * (1 - sb) - legX * sb; l.rotation.z = (i ? -1 : 1) * spread * sb; });
  c.knees.forEach((k, i) => { k.rotation.x = Math.max(0, Math.sin(c.phase + (i ? Math.PI : 0) + 1.3)) * 0.85 * mb * (1 - sb) + kneeX * sb; });
  const bounce = mood === 'glad' && !sit ? Math.abs(Math.sin(t * 6)) * 0.05 : 0;
  if (sit) c.seatLift = c.ground ? 0.07 + (c.seatClear ?? 0.1) - (c.hipH - c.thigh) : typeof sit === 'number' ? sit + (c.seatClear ?? 0) - (c.hipH - c.thigh) : 0;
  c.rig.position.y = Math.abs(Math.cos(c.phase)) * 0.035 * mb + bounce + (c.seatLift ?? 0) * sb - c.thigh * sb;
  c.torso.rotation.x = (mood === 'lei' ? 0.12 : mood === 'smi' ? 0.15 : 0) - 0.06 * sb + Math.sin(t * 1.6 + c.seed) * 0.015;
  c.torso.rotation.y = Math.sin(c.phase) * 0.08 * mb;
  c.arms.forEach((a, i) => {
    const side = i === 0 ? 1 : -1;
    let tx = (i === 0 ? -sw : sw) * 0.9 + Math.sin(t * 1.6 + c.seed + i) * 0.03, tz = side * 0.08, te = -0.15 - Math.abs(sw) * 0.4;
    if (greet && i === 1) { tx = -0.2; tz = side * (2.5 + Math.sin(t * 11) * 0.35); te = -0.7 + Math.sin(t * 11) * 0.15; }
    if (mood === 'sint' && !moving) { tx = -0.5; tz = side * 0.5; te = -1.8; }         // arms crossed-ish
    if (mood === 'prat' && i === 0 && !moving) { tx = -0.5 + Math.sin(t * 3 + c.seed) * 0.2; te = -0.9 + Math.sin(t * 2.3) * 0.2; }
    if (mood === 'smi' && i === 0) { const k = Math.max(0, Math.sin(t * 4)); tx = -0.6 - k * 1.2; te = -1.2 + k * 0.6; }
    if (mood === 'smi' && i === 1) { tx = -0.7; te = -1.1; tz = side * 0.3; }
    if (sit && !greet && !(mood === 'prat' && i === 0) && mood !== 'sint') {
      if (c.ground) { tx = -0.55; tz = side * 0.14; te = -0.6; }                          // hands on the knees
      else { tx = -0.45; tz = side * 0.12; te = -0.85; }                                // hands in the lap
    }
    a.rotation.x = damp(a.rotation.x, tx, mood === 'smi' ? 30 : 10, dt); a.rotation.z = damp(a.rotation.z, tz, 10, dt);
    c.elbows[i].rotation.x = damp(c.elbows[i].rotation.x, te, mood === 'smi' ? 30 : 10, dt);
  });
  const headX = mood === 'lei' ? 0.35 : mood === 'smi' ? 0.3 : greet ? Math.sin(t * 5) * 0.12 : 0;
  c.head.rotation.x = damp(c.head.rotation.x, headX, 6, dt);
  c.head.rotation.y = mood === 'sint' ? Math.sin(t * 2) * 0.2 : Math.sin(t * 0.4 + c.seed) * 0.15 * (1 - mb);
  c.H.update?.(dt, t, mood === 'prat');
}
