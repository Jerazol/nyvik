// Procedural RPG characters and creatures, built from primitives.
// Every model faces +Z. A character is a plain object describing its rig, so animate() can drive it.
import * as THREE from 'three';

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------
const cache = new Map();
export function M(color, o = {}) {
  const k = color + JSON.stringify(o);
  if (!cache.has(k)) cache.set(k, new THREE.MeshStandardMaterial({
    color, roughness: o.rough ?? 0.85, metalness: o.metal ?? 0, flatShading: !!o.flat,
    emissive: o.emissive ?? 0x000000, emissiveIntensity: o.ei ?? 1,
    transparent: o.opacity !== undefined, opacity: o.opacity ?? 1,
    side: o.double ? THREE.DoubleSide : THREE.FrontSide,
  }));
  return cache.get(k);
}
const metal = (c = 0xb8bcc4, rough = 0.3) => M(c, { metal: 0.9, rough });
const gold = () => M(0xc9a23a, { metal: 0.9, rough: 0.35 });
const leather = (c = 0x5a3d26) => M(c, { rough: 0.75 });

function part(geo, mat, x = 0, y = 0, z = 0, parent) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true;
  if (parent) parent.add(m);
  return m;
}
const cap = (r, len, seg = 12) => new THREE.CapsuleGeometry(r, Math.max(0.001, len), 4, seg);
const sph = (r, w = 16, h = 12) => new THREE.SphereGeometry(r, w, h);
const box = (x, y, z) => new THREE.BoxGeometry(x, y, z);
const cyl = (rt, rb, h, s = 12, open = false) => new THREE.CylinderGeometry(rt, rb, h, s, 1, open);
const cone = (r, h, s = 12) => new THREE.ConeGeometry(r, h, s);
const group = (parent, x = 0, y = 0, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); parent?.add(g); return g; };

// ---------------------------------------------------------------------------
// Humanoid rig
// ---------------------------------------------------------------------------
function humanoid(o) {
  const w = o.width ?? 1, hs = o.headScale ?? 1, hipY = o.hipY ?? 0.92, armLen = o.armLen ?? 0.58;
  const root = new THREE.Group();
  const rig = group(root); rig.scale.setScalar(o.scale ?? 1);
  const skin = M(o.skin ?? 0xd9a882, { rough: 0.7, flat: o.flat }), top = o.topMat ?? M(o.top ?? 0x777777, { flat: o.flat }),
        bottom = o.bottomMat ?? M(o.bottom ?? 0x4a4038, { flat: o.flat }), boots = M(o.boots ?? 0x3a2818, { rough: 0.7 });
  const sleeve = o.bareArms ? skin : (o.sleeveMat ?? top), glove = o.gloves ? M(o.gloves, { rough: 0.7 }) : skin;

  const hips = group(rig, 0, hipY, 0);
  // Legs: thigh -> knee -> shin -> boot
  const thighL = hipY * 0.5 - 0.02, shinL = hipY * 0.5 - 0.08;
  const legs = [1, -1].map(side => {
    const p = group(hips, side * 0.1 * w, 0, 0);
    part(cap(0.085 * w, Math.max(0.05, thighL - 0.17 * w)), bottom, 0, -thighL / 2, 0, p);
    const knee = group(p, 0, -thighL, 0);
    part(cap(0.068 * w, Math.max(0.05, shinL - 0.12)), bottom, 0, -shinL / 2, 0, knee);
    part(cyl(0.078 * w, 0.072 * w, 0.2, 12), boots, 0, -shinL + 0.07, 0, knee);
    part(box(0.135 * w, 0.12, 0.28), boots, 0, -shinL - 0.04, 0.045, knee);
    p.userData.knee = knee;
    return p;
  });
  // Torso: a lathed profile with a waist and a broad chest
  const torso = group(hips);
  const prof = [[0, -0.08], [0.14, -0.06], [0.17, 0.04], [0.15, 0.18], [0.165, 0.3], [0.195, 0.44], [0.19, 0.52], [0.13, 0.6], [0.05, 0.64], [0, 0.65]]
    .map(([x, y]) => new THREE.Vector2(x, y));
  const chest = part(new THREE.LatheGeometry(prof, 22), top, 0, 0, 0, torso);
  chest.scale.set(1.25 * w, 1, 0.78 * (0.6 + 0.4 * w));
  const pelvis = part(sph(0.17), bottom, 0, 0.02, 0, torso); pelvis.scale.set(1.12 * w, 0.62, 0.82 * (0.6 + 0.4 * w));
  // Arms: shoulder -> elbow -> hand
  const aw = Math.sqrt(w), ua = armLen * 0.5, fa = armLen * 0.5;
  const arms = [1, -1].map(side => {
    const p = group(torso, side * (0.22 * w + 0.07), 0.53, 0);
    part(sph(0.068 * aw, 12, 10), sleeve, 0, 0, 0, p);
    part(cap(0.06 * aw, ua - 0.1), sleeve, 0, -ua / 2, 0, p);
    const elbow = group(p, 0, -ua, 0); elbow.rotation.x = -0.15;
    part(cap(0.05 * aw, fa - 0.09), o.bareArms ? skin : (o.forearm ? M(o.forearm) : sleeve), 0, -fa / 2, 0, elbow);
    part(sph(0.058 * aw, 10, 8), glove, 0, -fa - 0.01, 0, elbow);
    const hand = group(elbow, 0, -fa - 0.03, 0);
    p.userData.hand = hand; p.userData.elbow = elbow;
    p.rotation.z = side * 0.1;
    return p;
  });
  part(cyl(0.052, 0.062, 0.14, 10), skin, 0, 0.66, 0, torso);
  const head = group(torso, 0, 0.8, 0); head.scale.setScalar(hs);
  const skull = part(sph(0.12, 22, 18), skin, 0, 0, 0, head); skull.scale.set(0.95, 1.1, 1.05);
  part(sph(0.085, 14, 10), skin, 0, -0.06, 0.035, head).scale.set(1, 0.8, 1); // jaw
  const es = o.eyeSize ?? 0.016;
  for (const side of [1, -1]) {
    part(sph(es, 8, 6), M(o.eyes ?? 0x1a1a1a, o.eyeGlow ? { emissive: o.eyes, ei: 2 } : { rough: 0.3 }), side * 0.042, 0.02, 0.105, head);
    if (o.brows !== false && !o.eyeGlow) part(box(0.045, 0.01, 0.015), M(o.hair ?? 0x2a1e14), side * 0.043, 0.048, 0.108, head).rotation.z = side * 0.12;
  }
  if (o.nose !== false) part(cone(0.02, 0.05, 6), skin, 0, -0.005, 0.128, head).rotation.x = Math.PI / 2;
  if (o.hair) { const h = part(new THREE.SphereGeometry(0.128, 18, 10, 0, Math.PI * 2, 0, Math.PI * 0.55), M(o.hair, { rough: 1 }), 0, 0.014, -0.012, head); h.scale.set(1.0, 1.1, 1.08); }

  return {
    kind: 'humanoid', root, rig, hips, torso, chest, pelvis, legs, arms, head,
    knees: legs.map(l => l.userData.knee), elbows: arms.map(a => a.userData.elbow),
    hands: arms.map(a => a.userData.hand), // [left, right]
    pose: { torsoX: 0, armX: [0, 0], armZ: 0.1, elbow: [-0.15, -0.15] }, waveArm: 1,
  };
}

// ---------------------------------------------------------------------------
// Props & gear
// ---------------------------------------------------------------------------
function sword(len = 0.85, blade = metal()) {
  const g = new THREE.Group();
  part(box(0.05, len, 0.012), blade, 0, 0.12 + len / 2, 0, g);
  part(cone(0.025, 0.08, 4), blade, 0, 0.12 + len + 0.04, 0, g).scale.z = 0.25;
  part(box(0.22, 0.035, 0.05), gold(), 0, 0.1, 0, g);
  part(cyl(0.022, 0.022, 0.16, 8), leather(0x3a2416), 0, 0, 0, g);
  part(sph(0.035, 8, 6), gold(), 0, -0.09, 0, g);
  return g;
}
function shield(color, trim = metal(0x9a9ea6, 0.4)) {
  const g = new THREE.Group();
  part(cyl(0.3, 0.3, 0.04, 28), M(color), 0, 0, 0, g).rotation.x = Math.PI / 2;
  part(new THREE.TorusGeometry(0.3, 0.025, 6, 28), trim, 0, 0, 0, g);
  part(sph(0.06, 12, 8), trim, 0, 0, 0.03, g).scale.z = 0.6;
  part(box(0.06, 0.4, 0.01), M(0xe8d9a8), 0, 0, 0.022, g);
  part(box(0.4, 0.06, 0.01), M(0xe8d9a8), 0, 0.05, 0.022, g);
  return g;
}
function staff(len = 1.7, crystalColor = 0x6ab8ff) {
  const g = new THREE.Group();
  part(cyl(0.022, 0.03, len, 8), leather(0x4a3220), 0, len * 0.3, 0, g);
  const top = len * 0.8 + 0.02;
  part(new THREE.TorusGeometry(0.06, 0.012, 6, 12), leather(0x4a3220), 0, top, 0, g);
  part(new THREE.OctahedronGeometry(0.07), M(crystalColor, { emissive: crystalColor, ei: 2.5, rough: 0.2 }), 0, top + 0.08, 0, g).scale.y = 1.6;
  return g;
}
function hood(color, parent) {
  const m = M(color, { double: true });
  part(new THREE.SphereGeometry(0.15, 18, 10, 0, Math.PI * 2, 0, Math.PI * 0.32), m, 0, 0.01, -0.01, parent);
  const sides = part(new THREE.SphereGeometry(0.15, 18, 10, Math.PI / 2 + 0.85, Math.PI * 2 - 1.7, Math.PI * 0.3, Math.PI * 0.45), m, 0, 0.01, -0.01, parent);
  sides.scale.set(1, 1.1, 1.1);
  part(cone(0.06, 0.18, 8), m, 0, 0.08, -0.15, parent).rotation.x = -2.2;
}
function beard(color, size = 1, parent) {
  const m = M(color, { rough: 1, flat: true });
  const full = part(new THREE.IcosahedronGeometry(0.1, 1), m, 0, -0.09 - 0.03 * size, 0.06, parent);
  full.scale.set(1.05, 0.9 + 0.5 * size, 0.75);
  const tip = part(cone(0.07, 0.12 + 0.12 * size, 8), m, 0, -0.17 - 0.12 * size, 0.07, parent);
  tip.rotation.x = Math.PI - 0.25;
  for (const s of [1, -1]) { const mu = part(cap(0.018, 0.06, 6), m, s * 0.035, -0.035, 0.12, parent); mu.rotation.z = s * 1.2; }
}
function skirt(mat, hipY, w = 1, flare = 1) {
  const s = new THREE.Mesh(cyl(0.21 * w, 0.32 * w * flare, hipY + 0.02, 16, true), mat);
  s.material.side = THREE.DoubleSide; s.castShadow = true; s.receiveShadow = true;
  s.position.y = -hipY / 2 + 0.06;
  return s;
}

// ---------------------------------------------------------------------------
// Roster
// ---------------------------------------------------------------------------
export const ROSTER = [
  {
    id: 'knight', name: 'Sir Aldren', title: 'Knight', hi: 'Hi there, traveller!',
    desc: 'A sworn protector in polished plate. Slow, sturdy and stubbornly polite.',
    build() {
      const c = humanoid({ topMat: metal(0xb7bcc6, 0.28), bottomMat: metal(0x8e939c, 0.4), boots: 0x6a6e76, gloves: 0x6a6e76, width: 1.12 });
      // tabard
      part(box(0.3, 0.62, 0.02), M(0x2d4f8a), 0, 0.2, 0.17, c.torso);
      part(box(0.08, 0.08, 0.01), gold(), 0, 0.34, 0.185, c.torso);
      // pauldrons
      for (const s of [1, -1]) { const p = part(sph(0.12, 14, 10), metal(0xa9aeb8, 0.3), 0, 0.03, 0, c.arms[s === 1 ? 0 : 1]); p.scale.set(1.15, 0.8, 1.1); }
      // helmet
      part(cyl(0.135, 0.14, 0.2, 18), metal(0xb7bcc6, 0.25), 0, 0.01, 0, c.head);
      part(new THREE.SphereGeometry(0.135, 18, 8, 0, Math.PI * 2, 0, Math.PI / 2), metal(0xb7bcc6, 0.25), 0, 0.11, 0, c.head);
      part(box(0.18, 0.018, 0.02), M(0x111111), 0, 0.025, 0.135, c.head);
      const plume = part(cone(0.04, 0.32, 8), M(0xb3302a, { rough: 1 }), 0, 0.3, -0.04, c.head); plume.rotation.x = -0.5;
      const sw = sword(); sw.rotation.x = Math.PI - 0.35; c.hands[1].add(sw);
      const sh = shield(0x2d4f8a); sh.position.set(0.1, -0.12, 0.05); sh.rotation.y = 1.15; c.elbows[0].add(sh);
      c.pose.armX = [-0.25, -0.15];
      return c;
    },
  },
  {
    id: 'mage', name: 'Ysolde', title: 'Mage', hi: 'Hi! Mind the sparks.',
    desc: 'A scholar of the arcane, never far from her crystal staff or a dusty book.',
    build() {
      const robe = M(0x4b3a7a);
      const c = humanoid({ top: 0x4b3a7a, bottomMat: robe, skin: 0xe6bfa0, hair: 0xc9c9c9 });
      c.hips.add(skirt(M(0x4b3a7a, { double: true }), 0.92, 1.1, 1.4));
      part(new THREE.TorusGeometry(0.2, 0.025, 6, 20), gold(), 0, 0.12, 0, c.torso).rotation.x = Math.PI / 2;
      part(cyl(0.26, 0.26, 0.02, 24), robe, 0, 0.1, 0, c.head);
      const hat = part(cone(0.15, 0.45, 16), robe, 0, 0.33, -0.02, c.head); hat.rotation.x = -0.18;
      part(new THREE.TorusGeometry(0.14, 0.015, 6, 18), gold(), 0, 0.13, 0, c.head).rotation.x = Math.PI / 2;
      beard(0xcfcfcf, 0.6, c.head);
      const st = staff(1.75); st.rotation.x = 0.35; st.position.z = 0.04; c.hands[1].add(st);
      c.pose.armX = [0.05, -0.35];
      c.waveArm = 0;
      return c;
    },
  },
  {
    id: 'ranger', name: 'Kestrel', title: 'Ranger', hi: 'Hi. Quietly, please.',
    desc: 'Tracker and archer of the deep woods. Hears you long before you see her.',
    build() {
      const c = humanoid({ top: 0x4e5a34, bottom: 0x4a3a2a, skin: 0xc8946c, boots: 0x3a2818, gloves: 0x3a2818 });
      hood(0x34452a, c.head);
      const cloak = part(box(0.5, 1.05, 0.025), M(0x34452a, { double: true }), 0, 0.05, -0.2, c.torso); cloak.rotation.x = 0.1;
      part(box(0.42, 0.05, 0.3), leather(), 0, 0.1, 0, c.torso);
      // quiver
      const qv = group(c.torso, 0.1, 0.42, -0.22); qv.rotation.z = 0.35;
      part(cyl(0.07, 0.06, 0.55, 10), leather(0x6a4a2a), 0, 0, 0, qv);
      for (let i = 0; i < 4; i++) {
        part(cyl(0.006, 0.006, 0.25, 4), leather(0x8a6a4a), (i - 1.5) * 0.025, 0.37, 0, qv);
        part(box(0.004, 0.06, 0.025), M(0xd8d0c0), (i - 1.5) * 0.025, 0.47, 0, qv);
      }
      // bow
      const bow = group(c.hands[0]); bow.rotation.y = -Math.PI / 2;
      const inner = group(bow, -0.55, 0, 0);
      part(new THREE.TorusGeometry(0.55, 0.017, 6, 28, Math.PI * 0.9), leather(0x5a3a20), 0, 0, 0, inner).rotation.z = -Math.PI * 0.45;
      part(cyl(0.003, 0.003, 2 * 0.55 * Math.sin(Math.PI * 0.45), 4), M(0xeeeeee), 0.55 * Math.cos(Math.PI * 0.45), 0, 0, inner);
      c.pose.armX = [-0.1, 0];
      return c;
    },
  },
  {
    id: 'dwarf', name: 'Dunmar Stoutbeard', title: 'Dwarf smith', hi: 'Hi! Ha! Need something forged?',
    desc: 'Short, broad and loud. Can tell good iron by its smell, or so he claims.',
    build() {
      const c = humanoid({ scale: 0.74, width: 1.45, headScale: 1.2, top: 0x6a4030, bottom: 0x4a3a2e, skin: 0xd8a07a, hipY: 0.78, armLen: 0.52, gloves: 0x3a2818 });
      beard(0xb5541c, 1.6, c.head);
      part(box(0.42, 0.55, 0.04), leather(0x3a2a1c), 0, 0.2, 0.17, c.torso); // apron
      part(new THREE.SphereGeometry(0.135, 18, 8, 0, Math.PI * 2, 0, Math.PI / 2), metal(0x7a7a7a, 0.5), 0, 0.03, 0, c.head);
      part(new THREE.TorusGeometry(0.135, 0.02, 6, 20), metal(0x8a8a8a, 0.4), 0, 0.03, 0, c.head).rotation.x = Math.PI / 2;
      // hammer
      const h = group(c.hands[1]); h.rotation.x = 1.3;
      part(cyl(0.022, 0.022, 0.6, 8), leather(0x5a3a20), 0, 0.2, 0, h);
      part(box(0.22, 0.11, 0.11), metal(0x5f6168, 0.45), 0, 0.48, 0, h);
      c.pose.armX = [0, -0.2];
      return c;
    },
  },
  {
    id: 'cleric', name: 'Sister Elin', title: 'Cleric', hi: 'Hi, and blessings to you.',
    desc: 'A travelling healer. Carries a book of prayers and far too many bandages.',
    build() {
      const white = M(0xe8e4da);
      const c = humanoid({ top: 0xe8e4da, bottomMat: white, skin: 0xf0c8a8, hair: 0x7a4a2a });
      c.hips.add(skirt(M(0xe8e4da, { double: true }), 0.92, 1, 1.25));
      part(box(0.1, 0.7, 0.02), M(0x3a5a9a), 0, 0.15, 0.175, c.torso);
      part(new THREE.TorusGeometry(0.05, 0.012, 6, 16), M(0xe8c050, { metal: 1, rough: 0.3, emissive: 0x8a6010, ei: 0.6 }), 0, 0.42, 0.19, c.torso);
      part(new THREE.TorusGeometry(0.19, 0.02, 6, 20), gold(), 0, 0.1, 0, c.torso).rotation.x = Math.PI / 2;
      part(new THREE.SphereGeometry(0.14, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.5), white, 0, 0.0, -0.01, c.head).scale.set(1, 1.2, 1.1);
      const book = part(box(0.2, 0.26, 0.06), M(0x6a2a2a), 0, 0.05, 0.08, c.hands[0]); book.rotation.x = -0.4;
      c.pose.armX = [-0.6, 0];
      return c;
    },
  },
  {
    id: 'merchant', name: 'Old Pell', title: 'Merchant', hi: 'Hi! Care to see my wares?',
    desc: 'Sells anything, buys anything. His cart is older than most of his customers.',
    build() {
      const c = humanoid({ width: 1.35, top: 0x8a4a2a, bottom: 0x5a4a3a, skin: 0xe0b08a, hair: 0x8a8a8a });
      part(sph(0.2), M(0x8a4a2a), 0, 0.22, 0.08, c.torso).scale.set(1.2, 1, 0.9); // belly
      part(box(0.36, 0.5, 0.02), M(0xc8b890), 0, 0.12, 0.27, c.torso);
      part(cyl(0.29, 0.29, 0.02, 24), M(0x4a3a2a), 0, 0.1, 0, c.head);
      part(cyl(0.12, 0.13, 0.13, 16), M(0x4a3a2a), 0, 0.17, 0, c.head);
      beard(0x9a9a9a, 0.8, c.head);
      part(box(0.4, 0.5, 0.25), leather(0x6a4a2a), 0, 0.35, -0.3, c.torso);
      part(cyl(0.09, 0.09, 0.45, 12), M(0x7a3a3a), 0, 0.65, -0.3, c.torso).rotation.z = Math.PI / 2;
      part(sph(0.06), leather(0x8a6a3a), 0.2, 0.02, 0.17, c.torso);
      return c;
    },
  },
  {
    id: 'rogue', name: 'Wren', title: 'Rogue', hi: '...Hi. You didn\'t see me.',
    desc: 'Nobody knows where Wren came from. Your coin purse might, briefly.',
    build() {
      const c = humanoid({ top: 0x2a2a30, bottom: 0x24242a, skin: 0xd0a080, boots: 0x1a1a1e, gloves: 0x1a1a1e, eyes: 0x2a5a3a });
      hood(0x1e1e24, c.head);
      part(cyl(0.123, 0.123, 0.08, 16), M(0x1e1e24), 0, -0.065, 0.005, c.head);
      part(new THREE.TorusGeometry(0.2, 0.02, 6, 20), leather(0x4a3020), 0, 0.12, 0, c.torso).rotation.x = Math.PI / 2;
      for (const x of [-0.12, 0.05, 0.16]) part(box(0.07, 0.08, 0.05), leather(0x5a3a22), x, 0.1, 0.18, c.torso);
      const d1 = sword(0.3); d1.rotation.x = Math.PI - 0.4; c.hands[1].add(d1);
      const d2 = sword(0.3); d2.rotation.x = Math.PI - 0.4; c.hands[0].add(d2);
      c.pose.torsoX = 0.08;
      c.pose.armX = [-0.15, -0.15];
      return c;
    },
  },
  {
    id: 'goblin', name: 'Snikk', title: 'Goblin', hi: 'Hi hi hi! Shiny?',
    desc: 'Small, quick and endlessly curious about anything that glitters.',
    wander: 6, speed: 1.6,
    build() {
      const c = humanoid({ scale: 0.62, headScale: 1.5, skin: 0x7b9a3a, top: 0x5a4a30, bottom: 0x4a3a26, bareArms: true, eyes: 0xf2d23a, eyeGlow: true, eyeSize: 0.026, nose: false, boots: 0x5d7a2a, flat: true });
      for (const s of [1, -1]) { const e = part(cone(0.045, 0.24, 6), M(0x7b9a3a, { flat: true }), s * 0.15, 0.03, -0.01, c.head); e.rotation.z = -s * (Math.PI / 2 - 0.35); }
      part(cone(0.03, 0.12, 6), M(0x7b9a3a, { flat: true }), 0, -0.01, 0.16, c.head).rotation.x = Math.PI / 2 - 0.3;
      part(box(0.09, 0.015, 0.01), M(0x2a1a10), 0, -0.07, 0.115, c.head);
      const sp = group(c.hands[1]); sp.rotation.x = 0.4;
      part(cyl(0.02, 0.02, 1.4, 6), leather(0x6a5030), 0, 0.3, 0, sp);
      part(cone(0.045, 0.16, 4), metal(0x7a6a5a, 0.6), 0, 1.08, 0, sp);
      c.pose.torsoX = 0.28; c.pose.armX = [0.1, -0.4];
      c.waveArm = 0;
      return c;
    },
  },
  {
    id: 'orc', name: 'Gruk', title: 'Orc warrior', hi: 'Hi. Grr. ...That means hi.',
    desc: 'Big, scarred and surprisingly fond of flowers. Do not mention the flowers.',
    build() {
      const c = humanoid({ scale: 1.12, width: 1.45, headScale: 1.05, skin: 0x5f7a46, top: 0x4a3626, bottom: 0x3e3226, bareArms: true, eyes: 0xb83020, boots: 0x2a1e14, flat: true });
      for (const s of [1, -1]) part(cone(0.016, 0.07, 6), M(0xe8e0c8), s * 0.05, -0.06, 0.1, c.head);
      part(box(0.2, 0.035, 0.06), M(0x5f7a46, { flat: true }), 0, 0.055, 0.09, c.head);
      part(box(0.04, 0.06, 0.18), M(0x1a1a1a), 0, 0.14, -0.02, c.head);
      for (const s of [1, -1]) { const p = part(sph(0.13, 8, 6), leather(0x3a2a1c), 0, 0.03, 0, c.arms[s === 1 ? 0 : 1]); p.scale.set(1.2, 0.7, 1.1); }
      const club = group(c.hands[1]); club.rotation.x = 1.2;
      part(cyl(0.07, 0.035, 0.8, 8), leather(0x5a4028), 0, 0.3, 0, club);
      for (let i = 0; i < 6; i++) { const sp = part(cone(0.02, 0.07, 5), metal(0x8a8a8a, 0.5), Math.cos(i) * 0.065, 0.5 + (i % 3) * 0.08, Math.sin(i) * 0.065, club); sp.rotation.set(Math.sin(i) * 1.5, 0, -Math.cos(i) * 1.5); }
      c.pose.armX = [0, -0.2];
      return c;
    },
  },
  {
    id: 'troll', name: 'Mossback', title: 'Forest troll', hi: 'Hiiii... *rumble*',
    desc: 'An ancient, slow giant. Birds nest in the moss on its shoulders.',
    wander: 4, speed: 0.6,
    build() {
      const skin = 0x7c8a74;
      const c = humanoid({ scale: 1.6, width: 1.5, headScale: 0.85, skin, top: skin, bottom: 0x5a4a38, bareArms: true, armLen: 0.8, eyes: 0xd8c860, eyeGlow: true, boots: 0x6a7864, flat: true });
      part(cone(0.04, 0.16, 6), M(skin, { flat: true }), 0, -0.02, 0.16, c.head).rotation.x = Math.PI / 2 - 0.2;
      for (const s of [1, -1]) { const e = part(cone(0.04, 0.14, 5), M(skin, { flat: true }), s * 0.13, 0.04, 0, c.head); e.rotation.z = -s * (Math.PI / 2 - 0.6); }
      const moss = M(0x4a6a2a, { rough: 1, flat: true });
      for (const [x, y, z, r] of [[0.15, 0.55, -0.05, 0.12], [-0.17, 0.56, 0, 0.1], [0, 0.45, -0.17, 0.14], [0.05, 0.25, -0.18, 0.1]]) part(new THREE.IcosahedronGeometry(r, 1), moss, x, y, z, c.torso).scale.y = 0.6;
      part(box(0.45, 0.25, 0.3), leather(0x5a4a38), 0, -0.02, 0, c.torso);
      const club = group(c.hands[1]); club.rotation.x = 0.3;
      part(cyl(0.05, 0.09, 1.3, 7), M(0x5a4430, { flat: true }), 0, 0.0, 0, club);
      part(new THREE.IcosahedronGeometry(0.06, 0), moss, 0.06, -0.3, 0.04, club);
      c.pose.torsoX = 0.42; c.pose.armX = [-0.2, -0.3];
      c.waveArm = 0;
      return c;
    },
  },
  {
    id: 'skeleton', name: 'Rattles', title: 'Skeleton', hi: '*clack clack* Hi.',
    desc: 'Used to be a soldier. Still is, mostly. Missing a few ribs.',
    wander: 3, speed: 0.8,
    build() {
      const bone = M(0xe2d9c0, { rough: 0.7 });
      const c = humanoid({ width: 0.55, skin: 0xe2d9c0, topMat: bone, bottomMat: bone, boots: 0xd8cfb4, bareArms: true, nose: false, brows: false, eyes: 0x050505, eyeSize: 0.032 });
      c.chest.visible = false; c.pelvis.visible = false;
      part(cyl(0.025, 0.025, 0.62, 6), bone, 0, 0.3, -0.04, c.torso);
      for (let i = 0; i < 5; i++) {
        const r = part(new THREE.TorusGeometry(0.13 - i * 0.008, 0.012, 5, 16, Math.PI * 1.6), bone, 0, 0.5 - i * 0.075, 0.0, c.torso);
        r.rotation.set(Math.PI / 2, 0, Math.PI * 0.7); r.scale.set(1.15, 0.85, 1);
      }
      part(new THREE.TorusGeometry(0.1, 0.022, 6, 14), bone, 0, 0.02, 0, c.torso).rotation.x = Math.PI / 2;
      part(box(0.13, 0.04, 0.08), bone, 0, -0.1, 0.06, c.head);
      for (const s of [1, -1]) part(sph(0.012, 6, 4), M(0xff5020, { emissive: 0xff3010, ei: 3 }), s * 0.045, 0.02, 0.118, c.head);
      const sw = sword(0.7, M(0x7a5a44, { metal: 0.6, rough: 0.7 })); sw.rotation.x = 1.0; c.hands[1].add(sw);
      const rag = part(box(0.3, 0.3, 0.01), M(0x4a3a3a, { double: true, rough: 1 }), 0, -0.1, 0.08, c.torso); rag.rotation.x = -0.15;
      c.pose.armX = [0, -0.2];
      return c;
    },
  },
  {
    id: 'wolf', name: 'Ash', title: 'Grey wolf', hi: 'Wrrf... hi! *wags tail*',
    desc: 'Followed the smell of the campfire one winter, and never left.',
    wander: 10, speed: 2.2,
    build() {
      const fur = M(0x6e6860, { flat: true, rough: 1 }), dark = M(0x3d3a36, { flat: true, rough: 1 }), light = M(0xb0a898, { flat: true, rough: 1 });
      const root = new THREE.Group(), rig = group(root);
      const body = group(rig, 0, 0.62, 0);
      part(cap(0.19, 0.55, 8), fur, 0, 0, -0.02, body).rotation.x = Math.PI / 2;
      part(new THREE.IcosahedronGeometry(0.24, 1), fur, 0, 0.04, 0.26, body).scale.set(0.95, 1, 1.05);
      part(new THREE.IcosahedronGeometry(0.17, 1), light, 0, -0.08, 0.32, body);
      const neck = part(cap(0.12, 0.18, 8), fur, 0, 0.15, 0.45, body); neck.rotation.x = -0.8;
      const head = group(body, 0, 0.27, 0.58);
      part(new THREE.IcosahedronGeometry(0.14, 1), fur, 0, 0, 0, head).scale.set(1, 0.9, 1.1);
      const snout = part(box(0.1, 0.09, 0.2), light, 0, -0.04, 0.16, head); snout.rotation.x = 0.12;
      part(sph(0.025, 8, 6), M(0x111111), 0, -0.01, 0.27, head);
      for (const s of [1, -1]) {
        const ear = part(cone(0.05, 0.13, 4), dark, s * 0.07, 0.13, -0.03, head); ear.rotation.z = -s * 0.2;
        part(sph(0.018, 8, 6), M(0xd8a030, { emissive: 0x6a4a00, ei: 1 }), s * 0.06, 0.03, 0.11, head);
      }
      const legs = [[0.11, 0.3], [-0.11, 0.3], [0.11, -0.3], [-0.11, -0.3]].map(([x, z]) => {
        const p = group(body, x, -0.02, z);
        part(cap(0.05, 0.42, 6), z > 0 ? fur : dark, 0, -0.3, 0, p);
        part(sph(0.05, 8, 6), dark, 0, -0.58, 0.02, p);
        return p;
      });
      const tail = group(body, 0, 0.08, -0.38);
      part(cap(0.06, 0.32, 6), fur, 0, -0.17, -0.05, tail);
      tail.rotation.x = -2.3;
      return { kind: 'quad', root, rig, body, head, legs, tail, pose: {} };
    },
  },
  {
    id: 'slime', name: 'Blib', title: 'Slime', hi: 'Hi! *blorp*',
    desc: 'A cheerful blob of goo. Mostly harmless. Slightly sticky.',
    wander: 5, speed: 1.2,
    build() {
      const root = new THREE.Group(), rig = group(root);
      const body = group(rig);
      part(new THREE.SphereGeometry(0.45, 32, 20), M(0x55c85a, { rough: 0.12, opacity: 0.78 }), 0, 0.33, 0, body).scale.set(1, 0.75, 1);
      part(sph(0.15), M(0x2a8a3a, { rough: 0.3, opacity: 0.9 }), 0.05, 0.3, -0.05, body);
      for (const s of [1, -1]) {
        part(sph(0.075), M(0xffffff, { rough: 0.2 }), s * 0.14, 0.45, 0.33, body);
        part(sph(0.035), M(0x111111, { rough: 0.2 }), s * 0.14, 0.46, 0.39, body);
      }
      part(new THREE.TorusGeometry(0.06, 0.012, 6, 12, Math.PI), M(0x1a4a1a), 0, 0.34, 0.39, body).rotation.z = Math.PI;
      return { kind: 'slime', root, rig, body, pose: {} };
    },
  },
];

export function createCharacter(id) {
  const def = ROSTER.find(d => d.id === id);
  const c = def.build();
  c.def = def;
  c.seed = Math.random() * 100;
  c.phase = 0; c.mb = 0; c.greetBlend = 0;
  c.root.updateMatrixWorld(true);
  const bb = new THREE.Box3().setFromObject(c.root);
  c.height = bb.max.y;
  c.width = Math.max(bb.max.x - bb.min.x, bb.max.z - bb.min.z);
  c.radius = Math.max(0.35, Math.max(bb.max.x - bb.min.x, bb.max.z - bb.min.z) * 0.3);
  return c;
}

// ---------------------------------------------------------------------------
// Animation
// ---------------------------------------------------------------------------
const damp = (cur, target, k, dt) => cur + (target - cur) * Math.min(1, k * dt);

export function animate(c, dt, t, { moving = false, speed = 1, greeting = false } = {}) {
  c.mb = damp(c.mb, moving ? 1 : 0, 6, dt);
  c.greetBlend = damp(c.greetBlend, greeting ? 1 : 0, 8, dt);
  c.phase += dt * speed * 5.5 * c.mb;
  const s = Math.sin(c.phase), mb = c.mb;

  if (c.kind === 'humanoid') {
    const sw = s * 0.55 * mb;
    c.legs[0].rotation.x = sw; c.legs[1].rotation.x = -sw;
    c.knees.forEach((k, i) => { k.rotation.x = Math.max(0, Math.sin(c.phase + (i ? Math.PI : 0) + 1.3)) * 0.85 * mb; });
    c.rig.position.y = Math.abs(Math.cos(c.phase)) * 0.035 * mb;
    c.torso.rotation.x = c.pose.torsoX + Math.sin(t * 1.6 + c.seed) * 0.015;
    c.torso.rotation.y = Math.sin(c.phase) * 0.06 * mb;
    c.arms.forEach((a, i) => {
      const side = i === 0 ? 1 : -1;
      const swing = (i === 0 ? -sw : sw) * (c.pose.armX[i] ? 0.35 : 0.9);
      let tx = c.pose.armX[i] + swing + Math.sin(t * 1.6 + c.seed + i) * 0.03;
      let tz = side * c.pose.armZ;
      if (greeting && i === c.waveArm) { tx = -0.2; tz = side * (2.5 + Math.sin(t * 11) * 0.35); }
      a.rotation.x = damp(a.rotation.x, tx, 10, dt);
      a.rotation.z = damp(a.rotation.z, tz, 10, dt);
      const waving = greeting && i === c.waveArm;
      const te = waving ? -0.7 + Math.sin(t * 11) * 0.15 : c.pose.elbow[i] - Math.abs(swing) * 0.4;
      c.elbows[i].rotation.x = damp(c.elbows[i].rotation.x, te, 10, dt);
    });
    c.head.rotation.x = damp(c.head.rotation.x, greeting ? Math.sin(t * 5) * 0.12 - c.pose.torsoX * 0.6 : -c.pose.torsoX * 0.6, 6, dt);
    c.head.rotation.y = Math.sin(t * 0.4 + c.seed) * 0.15 * (1 - mb) * (1 - c.greetBlend);
  } else if (c.kind === 'quad') {
    const g = s * 0.65 * mb;
    c.legs[0].rotation.x = g; c.legs[3].rotation.x = g;
    c.legs[1].rotation.x = -g; c.legs[2].rotation.x = -g;
    c.body.position.y = 0.62 + Math.abs(Math.cos(c.phase)) * 0.04 * mb + Math.sin(t * 2 + c.seed) * 0.005;
    c.tail.rotation.y = Math.sin(t * (greeting ? 16 : 2.5)) * (greeting ? 0.7 : 0.15);
    c.tail.rotation.x = damp(c.tail.rotation.x, greeting ? -1.6 : -2.3, 6, dt);
    c.head.rotation.z = damp(c.head.rotation.z, greeting ? Math.sin(t * 3) * 0.3 : 0, 6, dt);
    c.head.rotation.x = damp(c.head.rotation.x, greeting ? -0.2 : 0.1 * Math.sin(t * 0.5 + c.seed), 4, dt);
  } else if (c.kind === 'slime') {
    const hopSpeed = greeting ? 7 : 4.5;
    const hop = greeting || mb > 0.1 ? Math.abs(Math.sin(t * hopSpeed + c.seed)) : 0;
    const k = greeting ? 0.6 : 0.3 * mb;
    c.body.position.y = hop * k;
    const squash = 1 + Math.sin(t * 2.5 + c.seed) * 0.04 + (hop < 0.25 && k > 0 ? -0.18 : 0.08 * hop * (k > 0 ? 1 : 0));
    c.body.scale.set(1 / Math.sqrt(squash), squash, 1 / Math.sqrt(squash));
  }
}
