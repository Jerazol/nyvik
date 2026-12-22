// Tree builders. Each returns { pine, birch, bush }: lists of { geo, mat } parts at 1 m scale, origin at the foot.
// kind: 'cone' (low poly), 'layered' (the refined game look), 'puffy' (anime), 'cards' (realistic, alpha cards)
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { fbm } from './terrain.js';

let s0 = 99;
const rnd = () => ((s0 = (s0 * 16807) % 2147483647) - 1) / 2147483646;
const clean = g => { g = g.index ? g.toNonIndexed() : g; for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(k)) g.deleteAttribute(k); return g; };
const merge = list => mergeGeometries(list.map(clean));
const flatten = g => { g = g.toNonIndexed(); g.computeVertexNormals(); return g; };

function blob(r, detail, seed, rough = 0.25) {
  const g = new THREE.IcosahedronGeometry(r, detail), p = g.attributes.position, v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    const n = fbm(v.x * 2 + seed, v.y * 2, 2, seed) * rough;
    v.multiplyScalar(1 + n); p.setXYZ(i, v.x, v.y, v.z);
  }
  g.computeVertexNormals();
  return g;
}

export function makeTrees(kind, M) {
  s0 = 99;
  const pine = [], birch = [], bush = [];
  const trunk = (r0, r1, h, seg) => { const g = new THREE.CylinderGeometry(r1, r0, h, seg); g.translate(0, h / 2, 0); return g; };

  if (kind === 'cone') {
    pine.push({ geo: flatten(trunk(0.2, 0.12, 1.4, 5)), mat: M('bark') });
    const cones = [];
    for (let i = 0; i < 3; i++) { const c = new THREE.ConeGeometry(1.7 - i * 0.42, 2.6 - i * 0.3, 6); c.translate(0, 1.6 + i * 1.5 + 1.2, 0); cones.push(c); }
    pine.push({ geo: flatten(merge(cones)), mat: M('pine') });
    birch.push({ geo: flatten(trunk(0.12, 0.08, 3.2, 5)), mat: M('birchBark') });
    const b = new THREE.IcosahedronGeometry(1.6, 0); b.scale(1, 1.3, 1); b.translate(0, 4.3, 0);
    birch.push({ geo: flatten(b), mat: M('birchLeaf') });
    const u = new THREE.IcosahedronGeometry(0.8, 0); u.scale(1, 0.75, 1); u.translate(0, 0.5, 0);
    bush.push({ geo: flatten(u), mat: M('bush') });
    return { pine, birch, bush };
  }

  if (kind === 'layered' || kind === 'puffy') {
    const puffy = kind === 'puffy';
    pine.push({ geo: trunk(0.22, 0.1, 2.2, 8), mat: M('bark') });
    const layers = [], n = puffy ? 5 : 6;
    for (let i = 0; i < n; i++) {
      const t = i / (n - 1), r = 1.9 - t * 1.45, h = 1.9 - t * 0.6;
      const c = new THREE.ConeGeometry(r, h, puffy ? 14 : 11, 3, false);
      const p = c.attributes.position;
      for (let k = 0; k < p.count; k++) {
        const x = p.getX(k), y = p.getY(k), z = p.getZ(k), a = Math.atan2(x, z);
        const edge = (0.5 - y / h);                        // 1 at the bottom rim
        if (puffy) {
          const sc = 1 + Math.sin(a * 7) * 0.07 * edge;    // scalloped
          p.setXYZ(k, x * sc, y - edge * edge * 0.25, z * sc);
        } else {
          const j = 1 + (fbm(Math.cos(a) * 2 + i, Math.sin(a) * 2, 2, i) * 0.6 + Math.sin(a * 9 + i) * 0.08) * edge;
          p.setXYZ(k, x * j, y - edge * 0.35 * (0.5 + 0.5 * Math.sin(a * 5 + i)), z * j);
        }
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
    for (let i = 0; i < (puffy ? 6 : 7); i++) {
      const a = i * 2.4, r = i === 0 ? 0 : 0.8 + rnd() * 0.5, y = 4.0 + (i === 0 ? 1.0 : rnd() * 1.6);
      const b = puffy ? new THREE.SphereGeometry(0.85 + rnd() * 0.35, 14, 10) : blob(0.8 + rnd() * 0.4, 2, i * 3.3, 0.3);
      b.scale(1, 0.85, 1); b.translate(Math.cos(a) * r, y, Math.sin(a) * r); leaves.push(b);
    }
    birch.push({ geo: merge(leaves), mat: M('birchLeaf') });
    const bl = [];
    for (let i = 0; i < 3; i++) {
      const b = puffy ? new THREE.SphereGeometry(0.5, 12, 8) : blob(0.5, 1, i * 5.1, 0.3);
      b.scale(1, 0.75, 1); b.translate((i - 1) * 0.45, 0.35, (i % 2) * 0.3); bl.push(b);
    }
    bush.push({ geo: merge(bl), mat: M('bush') });
    return { pine, birch, bush };
  }

  // 'cards': trunk + branch cards with an alpha texture (needles/leaves)
  pine.push({ geo: trunk(0.24, 0.05, 7.6, 10), mat: M('bark') });
  const cards = [];
  const core = new THREE.ConeGeometry(1.3, 6.0, 9, 1, true); core.translate(0, 4.6, 0);
  pine.push({ geo: core, mat: M('pine') });
  for (let i = 0; i < 80; i++) {
    const t = i / 80, y = 1.6 + t * 5.8, len = 2.1 * (1 - t) + 0.45;
    const c = new THREE.PlaneGeometry(len, len * 0.85, 2, 1);
    const p = c.attributes.position;                       // droop towards the tip
    for (let k = 0; k < p.count; k++) { const x = p.getX(k) / len + 0.5; p.setZ(k, -x * x * 0.35 * len); }
    c.translate(len / 2, 0, 0); c.rotateX(-Math.PI / 2 + 0.25); c.rotateZ(-0.25 - rnd() * 0.2);
    c.rotateY(i * 2.39996 + rnd() * 0.3); c.translate(0, y, 0);
    cards.push(c);
  }
  pine.push({ geo: merge(cards), mat: M('needles') });

  birch.push({ geo: trunk(0.14, 0.05, 6.2, 10), mat: M('birchBark') });
  const br = [], lv = [];
  for (let i = 0; i < 7; i++) {
    const a = i * 2.4, y = 2.6 + i * 0.45, L = 1.6 - i * 0.12;
    const b = new THREE.CylinderGeometry(0.02, 0.05, L, 5); b.translate(0, L / 2, 0); b.rotateZ(0.9 - i * 0.05); b.rotateY(a); b.translate(0, y, 0); br.push(b);
    for (let k = 0; k < 7; k++) {
      const c = new THREE.PlaneGeometry(1.0, 1.0);
      c.rotateX(-Math.PI / 2 + (rnd() - 0.5) * 1.6); c.rotateY(rnd() * 6.28);
      const d = 0.4 + rnd() * L * 0.8;
      c.translate(Math.cos(-a) * Math.sin(0.9) * d * 0.9 + (rnd() - 0.5) * 0.5, y + Math.cos(0.9) * d + 0.2 + rnd() * 0.5, Math.sin(-a) * Math.sin(0.9) * d * 0.9 + (rnd() - 0.5) * 0.5);
      lv.push(c);
    }
  }
  for (let k = 0; k < 10; k++) { const c = new THREE.PlaneGeometry(1.1, 1.1); c.rotateX(-Math.PI / 2 + (rnd() - 0.5) * 1.4); c.rotateY(rnd() * 6.28); c.translate((rnd() - 0.5) * 0.8, 5.6 + rnd() * 0.9, (rnd() - 0.5) * 0.8); lv.push(c); }
  birch.push({ geo: merge(br), mat: M('birchBark') });
  birch.push({ geo: merge(lv), mat: M('leaves') });
  const bc = [];
  for (let k = 0; k < 14; k++) { const c = new THREE.PlaneGeometry(0.9, 0.9); c.rotateX(-Math.PI / 2 + (rnd() - 0.5) * 2); c.rotateY(rnd() * 6.28); c.translate((rnd() - 0.5) * 0.9, 0.3 + rnd() * 0.5, (rnd() - 0.5) * 0.9); bc.push(c); }
  bush.push({ geo: merge(bc), mat: M('bushLeaves') });
  return { pine, birch, bush };
}

// ---------------------------------------------------------------- alpha textures for the card trees
export function needleTex(canvasTex) {
  return canvasTex(256, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#3a2a1a'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(0, h / 2); ctx.lineTo(w * 0.95, h / 2); ctx.stroke();
    for (let i = 0; i < 26; i++) {                                   // twigs
      const x = 8 + i * (w - 20) / 26, side = i % 2 ? 1 : -1, len = (1 - x / w) * h * 0.46 + 18;
      ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, h / 2); ctx.lineTo(x + len * 0.5, h / 2 + side * len); ctx.stroke();
      for (let k = 0; k < 26; k++) {                                // needles
        const t = k / 18, px = x + len * 0.5 * t, py = h / 2 + side * len * t;
        const g = 30 + Math.random() * 40 | 0;
        ctx.strokeStyle = `rgb(${g * 0.5 | 0},${g + 30},${g * 0.55 | 0})`; ctx.lineWidth = 2.2;
        for (const d of [-1, 1]) { ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px + 9, py + d * 7 + side * 3); ctx.stroke(); }
      }
      ctx.strokeStyle = '#3a2a1a';
    }
  }, { srgb: true });
}
export function leafTex(canvasTex, hue = 95) {
  return canvasTex(256, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    for (let i = 0; i < 70; i++) {
      const x = w / 2 + (Math.random() - 0.5) * w * 0.8, y = h / 2 + (Math.random() - 0.5) * h * 0.8;
      if (Math.hypot(x - w / 2, y - h / 2) > w * 0.42) continue;
      const r = 9 + Math.random() * 7, a = Math.random() * 6.28;
      ctx.save(); ctx.translate(x, y); ctx.rotate(a);
      const l = 26 + Math.random() * 22;
      ctx.fillStyle = `hsl(${hue + Math.random() * 20 - 10},${45 + Math.random() * 20}%,${l}%)`;
      ctx.beginPath(); ctx.moveTo(0, -r * 1.3); ctx.quadraticCurveTo(r, 0, 0, r * 1.3); ctx.quadraticCurveTo(-r, 0, 0, -r * 1.3); ctx.fill();
      ctx.strokeStyle = `hsla(${hue},40%,${l - 10}%,0.6)`; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(0, -r * 1.2); ctx.lineTo(0, r * 1.2); ctx.stroke();
      ctx.restore();
    }
  }, { srgb: true });
}
