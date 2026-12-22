// The game's head, refined: ears, nose, eyes with iris and blink, brows, a mouth that moves when talking,
// fuller hair (fringe, braids made of beads), skaut, cap, hat and beard. Used by Forfinet, Akvarell and Lavpoly.
// opts: { face: 'full' | 'dots', seg }
import * as THREE from 'three';

const cache = new Map();
const G = (k, f) => { if (!cache.has(k)) cache.set(k, f()); return cache.get(k); };

export function chunkyHead(look, P, { skin }, K, opts = {}) {
  const seg = opts.seg ?? K.seg ?? 16, flatG = g => { if (opts.flat) { g = g.toNonIndexed(); g.computeVertexNormals(); } return g; };
  const sph = (r, w = seg + 4, h = seg) => G(`s${r},${w},${h},${!!opts.flat}`, () => flatG(new THREE.SphereGeometry(r, w, h)));
  const g = new THREE.Group();
  const hs = look.child ? 1.12 : 1;
  g.scale.setScalar(hs);
  const add = (geo, mat, x, y, z, sx = 1, sy = 1, sz = 1, parent = g) => {
    const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.scale.set(sx, sy, sz); parent.add(m); return m;
  };
  const hairM = K.cloth(look.hair ?? 0x4a3020, 'hair');
  add(sph(0.12), skin, 0, 0, 0, 0.95, 1.1, 1.05);
  add(sph(0.085), skin, 0, -0.06, 0.035, 1, 0.8, 1);                                  // jaw and cheeks
  for (const s of [1, -1]) add(sph(0.03, 10, 8), skin, s * 0.112, -0.005, 0.0, 0.45, 1, 0.8); // ears
  add(sph(0.017, 10, 8), skin, 0, -0.018, 0.125, 0.85, 1, 1.1);                        // nose

  // eyes (with a blink) and brows
  const eyes = new THREE.Group(); g.add(eyes);
  const brows = [];
  if (opts.face === 'dots') {
    for (const s of [1, -1]) add(sph(0.014, 8, 6), K.cloth(0x1a1a22, 'eye'), s * 0.042, 0.012, 0.117, 1, 1.25, 0.6, eyes);
  } else {
    const white = K.cloth(0xf4f1ea, 'eye'), iris = K.cloth(look.eyes ?? 0x4a6a8a, 'eye'), pupil = K.cloth(0x111111, 'eye'), shine = K.cloth(0xffffff, 'shine');
    for (const s of [1, -1]) {
      add(sph(0.021, 14, 10), white, s * 0.043, 0.012, 0.113, 1, 0.9, 0.55, eyes).rotation.y = s * 0.3;
      add(sph(0.012, 12, 8), iris, s * 0.042, 0.011, 0.1235, 1, 1, 0.45, eyes);
      add(sph(0.0065, 8, 6), pupil, s * 0.042, 0.011, 0.1275, 1, 1, 0.4, eyes);
      add(sph(0.0035, 6, 4), shine, s * 0.042 + 0.004, 0.016, 0.1295, 1, 1, 0.5, eyes).userData.noShadow = true;
      const b = add(G('brow', () => new THREE.CapsuleGeometry(0.006, 0.03, 3, 6)), hairM, s * 0.043, 0.045, 0.12, 1, 1, 0.6);
      b.rotation.z = Math.PI / 2 + s * 0.14; brows.push(b);
    }
  }
  const mouthM = K.cloth(0x8a3a34, 'lip');
  const mouth = add(G('mouth', () => new THREE.TorusGeometry(0.018, 0.0045, 6, 12, Math.PI)), mouthM, 0, -0.06, 0.119);
  mouth.rotation.z = Math.PI;
  if (opts.face !== 'dots' && !look.beard) for (const s of [1, -1]) {                         // a hint of blush
    const c = add(sph(0.018, 10, 6), K.cloth(0xe89a8a, 'blush'), s * 0.062, -0.025, 0.104, 1.2, 0.7, 0.3);
    c.userData.noShadow = true;
  }

  // --- hair ---
  const style = look.hairStyle ?? 'short';
  const dome = (r, frac) => G(`dome${r},${frac},${seg}`, () => flatG(new THREE.SphereGeometry(r, seg + 6, seg, 0, Math.PI * 2, 0, Math.PI * frac)));
  if (style !== 'bald' && !look.scarf) {
    const cap = add(dome(0.13, 0.56), hairM, 0, 0.012, -0.02, 1, 1.1, 1.08);
    cap.rotation.x = -0.42;                                                              // hairline high at the front, low at the neck
    for (let i = 0; i < 5; i++) {                                                         // fringe tufts
      const a = (i - 2) * 0.32;
      const t = add(sph(0.03, 10, 8), hairM, Math.sin(a) * 0.1, 0.088 - Math.abs(i - 2) * 0.01, Math.cos(a) * 0.088, 1, 0.75, 0.8);
      t.rotation.z = a * 0.6;
    }
    for (const s of [1, -1]) add(sph(0.05, 10, 8), hairM, s * 0.1, 0.01, -0.03, 0.45, 1.1, 1);  // sides over the ears
    if (style === 'long') add(G('longhair', () => flatG(new THREE.CapsuleGeometry(0.11, 0.18, 4, seg))), hairM, 0, -0.1, -0.07, 1.05, 1, 0.55);
    if (style === 'bun') { add(sph(0.06), hairM, 0, 0.07, -0.13); add(sph(0.12), hairM, 0, 0.005, -0.03, 1, 1.03, 1.05); }
    if (style === 'ponytail') {
      add(sph(0.03), hairM, 0, 0.0, -0.13);
      const t = add(G('pony', () => flatG(new THREE.CapsuleGeometry(0.035, 0.18, 4, seg))), hairM, 0, -0.1, -0.16); t.rotation.x = 0.3;
    }
    if (style === 'braids') for (const s of [1, -1]) for (let i = 0; i < 7; i++) {           // braids as a chain of beads
      add(sph(0.026 - i * 0.0015, 10, 8), hairM, s * (0.1 + i * 0.004), -0.07 - i * 0.04, -0.02 + i * 0.004, 1, 1.2, 1);
      if (i === 6) add(sph(0.012, 8, 6), K.cloth(look.ribbon ?? 0xc83a3a, 'cloth'), s * 0.13, -0.36, 0.01);
    }
  }
  if (look.scarf) {                                                                        // skaut
    const sm = K.cloth(look.scarf, 'scarf');
    add(dome(0.145, 0.62), sm, 0, 0.0, -0.012, 1, 1.07, 1.12);
    add(G('knot', () => flatG(new THREE.ConeGeometry(0.06, 0.13, 8))), sm, 0, -0.12, -0.12).rotation.x = Math.PI + 0.4;
    add(sph(0.03, 10, 8), hairM, 0, 0.085, 0.11, 2.2, 0.6, 0.5);                           // a little hair at the forehead
  }
  if (look.cap) {
    const cm = K.cloth(look.cap, 'wool');
    add(dome(0.138, 0.5), cm, 0, 0.035, -0.005);
    add(G('peak', () => flatG(new THREE.CylinderGeometry(0.09, 0.09, 0.012, 16, 1, false, -1.2, 2.4))), cm, 0, 0.04, 0.07, 1, 1, 0.9);
  }
  if (look.hat) {
    const hm = K.cloth(look.hat, 'felt');
    add(G('brim', () => flatG(new THREE.CylinderGeometry(0.21, 0.22, 0.015, 24))), hm, 0, 0.09, 0);
    add(G('crown', () => flatG(new THREE.CylinderGeometry(0.115, 0.13, 0.13, 20))), hm, 0, 0.16, 0);
    add(G('band', () => new THREE.CylinderGeometry(0.131, 0.131, 0.025, 20, 1, true)), K.cloth(0x2a1a10, 'leather'), 0, 0.11, 0);
  }
  if (look.beard) {
    const bm = K.cloth(look.beard, 'hair');
    add(G('beard', () => flatG(new THREE.SphereGeometry(0.1, seg, seg, 0, Math.PI * 2, Math.PI * 0.5, Math.PI * 0.5))), bm, 0, -0.03, 0.03, 1.08, 1.5, 1.02);
    for (const s of [1, -1]) add(G('mous', () => new THREE.CapsuleGeometry(0.014, 0.04, 3, 6)), bm, s * 0.025, -0.04, 0.131).rotation.z = s * 1.25;
    mouth.position.z = 0.134; mouth.position.y = -0.05;
  }

  let blinkT = 2 + Math.random() * 3, talk = 0;
  return {
    group: g,
    update(dt, t, talking) {
      blinkT -= dt;
      const closed = blinkT < 0.12;
      eyes.scale.y = closed ? 0.15 : 1; eyes.position.y = closed ? 0.0102 : 0;
      if (blinkT < 0) blinkT = 2 + Math.random() * 4;
      talk = talking ? Math.abs(Math.sin(t * 13)) * Math.abs(Math.sin(t * 4.7)) : talk * 0.8;
      mouth.scale.y = 1 + talk * 2.2;
      brows.forEach(b => { b.position.y = 0.045 + talk * 0.004; });
    },
  };
}
