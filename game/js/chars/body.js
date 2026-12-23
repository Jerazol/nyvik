// Body kit: proportions, limbs, torso, hands, feet and clothing pieces for the rig.
// One kit per style: makeBodyKit({ prop, seg, flat, skin, cloth, head, decorate }).
//   prop: 'chunky' (the game's look), 'anime' (long legs, big head) or 'real' (7.5 heads tall)
import * as THREE from 'three';

const cache = new Map();
const G = (k, f) => { if (!cache.has(k)) cache.set(k, f()); return cache.get(k); };
const r3 = v => Math.round(v * 1000) / 1000;
const V2 = (x, y) => new THREE.Vector2(x, y);

const PROPS = {
  chunky: { hipY: 0.92, thigh: 0.44, shin: 0.4, legR: 0.085, armR: 0.06, ua: 0.29, fa: 0.29, shoulderW: 0.29, hipW: 0.1,
            torsoH: 0.64, neck: 0.08, neckR: 0.055, headLift: 0.08, headR: 0.12, width: 1.25, depth: 0.78, foot: 0.04 },
  anime:  { hipY: 0.86, thigh: 0.41, shin: 0.4, legR: 0.062, armR: 0.042, ua: 0.26, fa: 0.25, shoulderW: 0.19, hipW: 0.085,
            torsoH: 0.5, neck: 0.075, neckR: 0.036, headLift: 0.1, headR: 0.125, width: 1.0, depth: 0.72, foot: 0.045 },
  real:   { hipY: 0.93, thigh: 0.45, shin: 0.425, legR: 0.075, armR: 0.05, ua: 0.3, fa: 0.27, shoulderW: 0.21, hipW: 0.095,
            torsoH: 0.54, neck: 0.075, neckR: 0.058, headLift: 0.11, headR: 0.115, width: 1.0, depth: 0.68, foot: 0.06 },
};

// torso profiles (radius, height) normalised to height 1 and to a «unit» radius
const TORSO = {
  chunky: { m: [[0, -0.14], [0.75, -0.12], [0.9, 0.0], [0.8, 0.25], [0.84, 0.45], [1.0, 0.66], [0.98, 0.8], [0.68, 0.93], [0.28, 0.99], [0, 1]],
            f: [[0, -0.14], [0.8, -0.12], [0.95, 0.02], [0.76, 0.28], [0.74, 0.42], [0.88, 0.62], [0.88, 0.78], [0.62, 0.92], [0.26, 0.98], [0, 1]] },
  anime:  { m: [[0, -0.16], [0.78, -0.14], [0.9, 0.0], [0.76, 0.3], [0.78, 0.5], [0.96, 0.72], [1.0, 0.84], [0.82, 0.94], [0.3, 1.0], [0, 1.01]],
            f: [[0, -0.16], [0.86, -0.14], [0.98, 0.02], [0.7, 0.34], [0.68, 0.48], [0.84, 0.66], [0.86, 0.8], [0.72, 0.92], [0.28, 0.99], [0, 1.0]] },
  real:   { m: [[0, -0.18], [0.72, -0.17], [0.88, -0.05], [0.86, 0.1], [0.8, 0.3], [0.84, 0.48], [0.97, 0.66], [1.02, 0.8], [0.98, 0.88], [0.7, 0.95], [0.32, 0.99], [0, 1.0]],
            f: [[0, -0.18], [0.8, -0.17], [0.97, -0.03], [0.9, 0.12], [0.72, 0.32], [0.72, 0.46], [0.86, 0.62], [0.9, 0.76], [0.86, 0.87], [0.62, 0.95], [0.28, 0.99], [0, 1.0]] },
};

export function makeBodyKit({ prop = 'chunky', seg = 14, flat = false, skin, cloth, head, decorate, hand: handStyle, extras }) {
  const base = PROPS[prop];
  const finish = g => { if (flat) { g = g.toNonIndexed(); g.computeVertexNormals(); } return g; };

  const K = {
    seg,
    P(look) {
      const P = { ...base };
      if (look.body === 'f') { P.shoulderW *= 0.88; P.hipW *= 1.06; P.armR *= 0.88; P.neckR *= 0.9; }
      if (look.build) { P.width *= look.build; P.legR *= Math.sqrt(look.build); P.armR *= Math.sqrt(look.build); P.shoulderW *= Math.sqrt(look.build); }
      if (look.child) { P.headR *= 1.18; P.headLift *= 1.15; P.torsoH *= 0.92; P.thigh *= 0.9; P.shin *= 0.9; P.hipY = P.thigh + P.shin + P.foot; }
      P.body = look.body ?? 'm';
      P.unit = prop === 'chunky' ? 0.19 : P.shoulderW * 0.8;
      return P;
    },
    skin, cloth, decorate, extras,
    head: (look, P, mats) => head(look, P, mats, K),

    // limb hanging from y=0 to y=-len, rounded at both ends; 'real' gets a muscle bulge
    limb(r0, r1, len, kind) {
      return G(`limb${prop}${r3(r0)},${r3(r1)},${r3(len)},${kind}`, () => {
        const pts = [], n = prop === 'real' ? 10 : 2;                     // a straight taper needs no rings in between
        for (let i = 0; i <= n; i++) {
          const t = i / n;
          let r = r0 + (r1 - r0) * t;
          if (prop === 'real') {
            if (kind === 'thigh') r *= 1 + 0.08 * Math.sin(Math.PI * Math.min(1, t * 1.3));
            if (kind === 'shin') r *= 1 + 0.14 * Math.exp(-Math.pow((t - 0.3) / 0.18, 2));
            if (kind === 'upperArm') r *= 1 + 0.1 * Math.exp(-Math.pow((t - 0.4) / 0.22, 2));
            if (kind === 'foreArm') r *= 1 + 0.12 * Math.exp(-Math.pow((t - 0.2) / 0.2, 2));
          }
          pts.push(V2(r, -t * len));
        }
        // round caps
        const cap = [], cn = prop === 'real' ? 4 : 3;
        for (let i = 1; i <= cn; i++) { const a = (i / cn) * Math.PI / 2; cap.push(V2(r0 * Math.cos(a), Math.sin(a) * r0 * 0.9)); }
        const bot = [];
        for (let i = 1; i <= cn; i++) { const a = (i / cn) * Math.PI / 2; bot.push(V2(r1 * Math.cos(a), -len - Math.sin(a) * r1 * 0.9)); }
        const prof = [...cap.reverse(), ...pts, ...bot].reverse();     // bottom to top, so faces and normals point outwards
        const g = new THREE.LatheGeometry(prof, seg);
        if (kind === 'thigh' || kind === 'upperArm') g.scale(1, 1, 0.92);
        return finish(g);
      });
    },

    torso(look, P, variant = 'body') {
      const prof = TORSO[prop][P.body === 'f' ? 'f' : 'm'];
      return G(`torso${prop}${P.body}${r3(P.torsoH)},${r3(P.width)},${r3(P.shoulderW)},${variant}`, () => {
        const unit = P.unit;
        const g = new THREE.LatheGeometry(prof.map(([r, y]) => V2(r * unit, y * P.torsoH)), seg + 4);
        g.scale(P.width * (prop === 'chunky' ? 1 : 1.05), 1, P.depth);
        if (P.body === 'f' && prop !== 'chunky' && variant === 'body') {        // a modest bust
          const p = g.attributes.position;
          for (let i = 0; i < p.count; i++) {
            const x = p.getX(i), y = p.getY(i) / P.torsoH, z = p.getZ(i);
            if (z <= 0) continue;
            const k = Math.exp(-Math.pow((y - 0.68) / 0.11, 2)) * Math.exp(-Math.pow((Math.abs(x) - unit * 0.42) / (unit * 0.38), 2));
            p.setZ(i, z + k * unit * (prop === 'anime' ? 0.22 : 0.25));
          }
        }
        if (prop === 'real' && variant === 'body') {                              // shoulder blades / chest plane
          const p = g.attributes.position;
          for (let i = 0; i < p.count; i++) {
            const y = p.getY(i) / P.torsoH, z = p.getZ(i);
            p.setZ(i, z * (1 - 0.1 * Math.exp(-Math.pow((y - 0.35) / 0.15, 2))));
          }
        }
        g.computeVertexNormals();
        return finish(g);
      });
    },

    skirt(P, len) {
      return G(`skirt${prop}${r3(P.unit)},${r3(len)}`, () => {
        const top = prop === 'chunky' ? 0.2 : P.unit * 1.12;
        const bot = top * (prop === 'anime' ? 1.55 : 1.7);
        const g = new THREE.CylinderGeometry(top, bot, len, seg * 2, 6, true);
        g.translate(0, -len / 2, 0);
        if (prop !== 'chunky') {                                    // folds that get deeper towards the hem
          const p = g.attributes.position;
          for (let i = 0; i < p.count; i++) {
            const x = p.getX(i), y = p.getY(i), z = p.getZ(i), a = Math.atan2(x, z), t = -y / len;
            const f = 1 + Math.sin(a * 9) * 0.05 * t;
            p.setX(i, x * f); p.setZ(i, z * f * (0.85 + 0.15 * t));
          }
          g.computeVertexNormals();
        } else g.scale(1, 1, 0.85);
        return finish(g);
      });
    },

    apron(P, look) {
      const long = !!look.dress || !!look.leatherApron;
      return G(`apron${prop}${r3(P.torsoH)},${long},${P.body}`, () => {
        const r = (prop === 'chunky' ? 0.24 : P.unit * 1.2) * (P.body === 'f' ? 1.05 : 1);
        const y0 = long && look.leatherApron ? P.torsoH * 0.82 : P.torsoH * 0.18, y1 = long ? -P.hipY * 0.72 : -P.hipY * 0.15;
        const g = new THREE.CylinderGeometry(r, r * 1.35, y0 - y1, 10, 4, true, -0.85, 1.7);
        g.translate(0, (y0 + y1) / 2, 0);
        g.scale(1, 1, P.depth * 1.08);
        return finish(g);
      });
    },

    belt(P) {
      return G(`belt${prop}${r3(P.width)},${r3(P.unit)}`, () => {
        const r = prop === 'chunky' ? 0.17 : P.unit * 0.92;
        const g = new THREE.CylinderGeometry(r, r, 0.05, seg + 4, 1, true);
        g.scale(P.width * (prop === 'chunky' ? 1.02 : 1.08), 1, P.depth * 1.05); return g;
      });
    },

    hand(P, mat, side) {
      const g = new THREE.Group();
      const s = prop === 'chunky' ? 1.15 : prop === 'anime' ? 0.85 : 1;
      if (handStyle === 'mitten' || prop === 'chunky') {
        const palm = new THREE.Mesh(G(`palm${prop}`, () => finish(new THREE.SphereGeometry(0.05 * s, seg, 8))), mat);
        palm.scale.set(0.85, 1.25, 0.55); palm.position.y = -0.04 * s; g.add(palm);
        const th = new THREE.Mesh(K.limb(0.017 * s, 0.014 * s, 0.035 * s, 'finger'), mat);
        th.position.set(-side * 0.03 * s, -0.025 * s, 0.022 * s); th.rotation.set(0.4, 0, -side * 0.7); g.add(th);
        return g;
      }
      // palm + four fingers + thumb, gently curled
      const palm = new THREE.Mesh(G(`palm${prop}`, () => {
        const b = new THREE.BoxGeometry(0.075 * s, 0.085 * s, 0.028 * s, 3, 3, 2), p = b.attributes.position, v = new THREE.Vector3();
        for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const k = 1 - 0.25 * Math.pow(Math.abs(v.y) / (0.0425 * s), 3); p.setX(i, v.x * k); p.setZ(i, v.z * (1 - 0.3 * Math.pow(Math.abs(v.x) / (0.0375 * s), 2))); }
        b.computeVertexNormals(); return finish(b);
      }), mat);
      palm.position.y = -0.045 * s; g.add(palm);
      for (let i = 0; i < 4; i++) {
        const len = (i === 1 ? 0.075 : i === 2 ? 0.07 : i === 0 ? 0.068 : 0.055) * s;
        const f = new THREE.Group(); f.position.set((i - 1.5) * 0.019 * s, -0.088 * s, 0); f.rotation.x = 0.35 + i * 0.05; g.add(f);
        const a = new THREE.Mesh(K.limb(0.0085 * s, 0.0078 * s, len * 0.55, 'finger'), mat); f.add(a);
        const k = new THREE.Group(); k.position.y = -len * 0.55; k.rotation.x = 0.5; f.add(k);
        k.add(new THREE.Mesh(K.limb(0.0078 * s, 0.0065 * s, len * 0.45, 'finger'), mat));
      }
      const th = new THREE.Mesh(K.limb(0.011 * s, 0.009 * s, 0.05 * s, 'finger'), mat);
      th.position.set(-side * 0.032 * s, -0.03 * s, 0.012 * s); th.rotation.set(0.5, 0, -side * 0.55); g.add(th);
      return g;
    },

    foot(P, mat) {
      const g = new THREE.Group();
      const shoe = new THREE.Mesh(G(`shoe${prop}`, () => {
        const len = prop === 'chunky' ? 0.27 : prop === 'anime' ? 0.22 : 0.26, w = prop === 'chunky' ? 0.14 : prop === 'anime' ? 0.085 : 0.095, h = P.foot + 0.05;
        const b = new THREE.BoxGeometry(w, h, len, 3, 3, 5), p = b.attributes.position, v = new THREE.Vector3();
        for (let i = 0; i < p.count; i++) {
          v.fromBufferAttribute(p, i);
          const t = (v.z / len) + 0.5;                      // 0 heel → 1 toe
          const toe = Math.max(0, t - 0.55) / 0.45;
          v.y -= toe * toe * (v.y + h / 2) * 0.55;           // the toe gets lower
          v.x *= 1 - 0.35 * toe * toe - 0.15 * Math.pow(1 - t, 4);
          if (v.y > 0) v.x *= 0.9;
          p.setXYZ(i, v.x, v.y, v.z);
        }
        b.translate(0, -h / 2 + 0.005, len * 0.28);
        b.computeVertexNormals();
        if (prop !== 'chunky' || !flat) { /* keep smooth */ }
        return finish(b);
      }), mat);
      g.add(shoe);
      return g;
    },
  };
  return K;
}

// ---------------------------------------------------------------- helpers for heads
// A sphere whose vertices are moved by a function of the unit direction: (v) => scale factors / offsets.
export function sculpt(radius, wSeg, hSeg, fn) {
  const g = new THREE.SphereGeometry(radius, wSeg, hSeg), p = g.attributes.position, v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i).divideScalar(radius);
    const o = fn(v.clone());
    p.setXYZ(i, o.x * radius, o.y * radius, o.z * radius);
  }
  g.computeVertexNormals();
  return g;
}
export const gauss = (x, w) => Math.exp(-(x * x) / (w * w));
