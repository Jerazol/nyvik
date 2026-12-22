// The village by the fjord, built once for every style. The style decides materials (S.mat),
// how detailed the geometry is (S.detail 0–2), what trees look like (S.trees) and the water (S.water).
// Static pieces are merged per material, so the whole village costs a handful of draw calls.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { rand, resetRand, fbm, distToPaths, inField, FIELD, WATER_Y } from './terrain.js';

class Batcher {
  constructor() { this.groups = new Map(); }
  add(geo, mat, matrix) {
    let g = geo.index ? geo.toNonIndexed() : geo.clone();
    for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(k)) g.deleteAttribute(k);
    if (!g.attributes.uv) g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2));
    g.applyMatrix4(matrix);
    if (!this.groups.has(mat)) this.groups.set(mat, []);
    this.groups.get(mat).push(g);
  }
  flush(scene, shadows, decorate, kind = 'world') {
    const out = [];
    for (const [mat, list] of this.groups) {
      const m = new THREE.Mesh(mergeGeometries(list), mat);
      m.castShadow = shadows && !mat.userData.noShadow; m.receiveShadow = shadows;
      scene.add(m); out.push(m);
      decorate?.(m, mat.userData.kind ?? kind);
    }
    this.groups.clear();
    return out;
  }
}
class Kit {
  constructor(batch) { this.batch = batch; this.stack = [new THREE.Matrix4()]; }
  get m() { return this.stack[this.stack.length - 1]; }
  push(x = 0, y = 0, z = 0, ry = 0, rx = 0, rz = 0) {
    const local = new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx, ry, rz, 'YXZ')).setPosition(x, y, z);
    this.stack.push(this.m.clone().multiply(local));
  }
  pop() { this.stack.pop(); }
  put(geo, mat, x = 0, y = 0, z = 0, ry = 0, rx = 0, rz = 0, sx = 1, sy = 1, sz = 1) {
    const local = new THREE.Matrix4().compose(new THREE.Vector3(x, y, z),
      new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz, 'YXZ')), new THREE.Vector3(sx, sy, sz));
    this.batch.add(geo, mat, this.m.clone().multiply(local));
  }
}

// geometry cache
const GC = new Map();
const G = (k, f) => { if (!GC.has(k)) GC.set(k, f()); return GC.get(k); };
const box = (x, y, z) => G(`b${x},${y},${z}`, () => new THREE.BoxGeometry(x, y, z));
const cyl = (a, b, h, s = 8) => G(`c${a},${b},${h},${s}`, () => new THREE.CylinderGeometry(a, b, h, s));
function prism(w, h, d) {
  return G(`p${w},${h},${d}`, () => {
    const s = new THREE.Shape(); s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(0, h); s.lineTo(-w / 2, 0);
    const g = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false }); g.translate(0, 0, -d / 2); return g;
  });
}
// rounded box for detail ≥ 1
function rbox(x, y, z, r, S) {
  if (S.detail < 1) return box(x, y, z);
  return G(`rb${x},${y},${z},${r}`, () => {
    const g = new THREE.BoxGeometry(x, y, z, 2, 2, 2), p = g.attributes.position, v = new THREE.Vector3();
    const hx = x / 2 - r, hy = y / 2 - r, hz = z / 2 - r;
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i);
      const c = new THREE.Vector3(Math.max(-hx, Math.min(hx, v.x)), Math.max(-hy, Math.min(hy, v.y)), Math.max(-hz, Math.min(hz, v.z)));
      const d = v.clone().sub(c); if (d.lengthSq() > 0) d.setLength(r);
      p.setXYZ(i, c.x + d.x, c.y + d.y, c.z + d.z);
    }
    g.computeVertexNormals(); return g;
  });
}
export function rockGeo(S, seedv) {
  const g = new THREE.IcosahedronGeometry(1, S.detail >= 2 ? 3 : S.detail >= 1 ? 2 : 0), p = g.attributes.position, v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    const n = fbm(v.x * 1.3 + seedv, v.y * 1.3, 3, seedv) * 0.45 + fbm(v.x * 4 + seedv, v.z * 4, 2, 7) * (S.detail >= 2 ? 0.12 : 0);
    v.multiplyScalar(1 + n); v.y *= 0.62; p.setXYZ(i, v.x, v.y, v.z);
  }
  if (S.flat) { const ng = g.toNonIndexed(); ng.computeVertexNormals(); return ng; }
  g.computeVertexNormals(); return g;
}

export function buildWorld(scene, world, S, Q) {
  resetRand(777);
  const { heightAt, addCollider, addBoxCollider, addPlatform, addClear } = world;
  const batch = new Batcher(), kit = new Kit(batch);
  const M = S.mat;
  const seg = S.detail >= 2 ? 14 : S.detail >= 1 ? 10 : 6;
  const facing = (x, z, tx = 0, tz = 0) => Math.atan2(tx - x, tz - z);
  const lights = [];

  // ---------------------------------------------------------------- log house (laftehus) with turf roof
  function house({ x, z, w = 6, d = 5, h = 2.6, rot = facing(x, z), red = false, chimney = true, win = true }) {
    const y = heightAt(x, z) - 0.1, wall = red ? M('logRed') : M('log');
    kit.push(x, y, z, rot);
    kit.put(rbox(w + 0.5, 0.55, d + 0.5, 0.08, S), M('stone'), 0, 0.05, 0);          // stone foundation
    if (S.detail >= 1) {
      // stacked logs with corner overhangs, alternating levels like real laft
      const r = 0.16, step = 0.29, n = Math.round(h / step);
      const logX = cyl(r, r, w + 0.7, seg), logZ = cyl(r, r, d + 0.7, seg);
      for (let i = 0; i < n; i++) {
        const ly = 0.42 + i * step;
        for (const s of [-1, 1]) {
          kit.put(logX, wall, 0, ly + (i % 2 ? step / 2 : 0), s * d / 2, 0, 0, Math.PI / 2);
          kit.put(logZ, wall, s * w / 2, ly + (i % 2 ? 0 : step / 2), 0, 0, Math.PI / 2, 0);
        }
      }
      kit.put(box(w - 0.1, h, d - 0.1), wall, 0, h / 2 + 0.35, 0);                    // fills the gaps behind the logs
      // gables: logs that get shorter towards the ridge
      const rh = w * 0.42, gn = Math.floor(rh / step);
      for (let j = 0; j < gn; j++) {
        const len = w * (1 - (j + 0.5) / gn) + 0.1;
        for (const s of [-1, 1]) kit.put(cyl(r, r, len, seg), wall, 0, h + 0.42 + j * step, s * d / 2, 0, 0, Math.PI / 2);
      }
      kit.put(prism(w - 0.2, rh, d - 0.2), wall, 0, h + 0.3, 0);
    } else {
      kit.put(box(w, h, d), wall, 0, h / 2 + 0.3, 0);
      kit.put(prism(w, w * 0.42, d), wall, 0, h + 0.3, 0);
    }
    const rh = w * 0.42, top = h + 0.3;
    const ang = Math.atan2(rh, w / 2), len = Math.hypot(w / 2, rh) + 0.6;
    for (const s of [-1, 1]) {
      kit.push(s * (w / 4 + 0.05), top + rh / 2, 0, 0, 0, -s * ang);
      kit.put(rbox(len, 0.08, d + 1.0, 0.03, S), M('plank'), 0, 0.02, 0);                 // roof boards
      kit.put(rbox(len, 0.06, d + 1.06, 0.02, S), M('bark'), 0, 0.08, 0);                 // birch bark under the turf
      kit.put(rbox(len - 0.1, 0.3, d + 0.9, 0.12, S), M('turf'), 0, 0.26, 0);
      if (S.detail >= 1) {
        kit.put(cyl(0.11, 0.11, d + 0.9, seg), M('log'), s * (len / 2 - 0.1), 0.2, 0, 0, Math.PI / 2); // torvvol: log that holds the turf
        // tufts of grass and a few flowers on the roof
        for (let i = 0; i < 26; i++) {
          const tx = (rand() - 0.5) * (len - 0.4), tz = (rand() - 0.5) * (d + 0.6);
          kit.put(G('tuft', () => new THREE.ConeGeometry(0.12, 0.35, 5)), M('grassTuft'), tx, 0.5, tz, rand() * 6, (rand() - 0.5) * 0.4, 0);
        }
      }
      kit.pop();
    }
    // ridge
    if (S.detail >= 1) kit.put(cyl(0.12, 0.12, d + 1.0, seg), M('log'), 0, top + rh + 0.38, 0, 0, Math.PI / 2);
    // door
    const fz = d / 2 + (S.detail >= 1 ? 0.18 : 0.03);
    kit.put(rbox(1.2, 2.1, 0.1, 0.02, S), M('frame'), -w * 0.2, 1.4, fz - 0.02);
    kit.put(rbox(1.0, 1.9, 0.1, 0.02, S), M('door'), -w * 0.2, 1.33, fz + 0.02);
    if (S.detail >= 1) {
      for (const k of [-0.3, 0, 0.3]) kit.put(box(0.02, 1.85, 0.03), M('dark'), -w * 0.2 + k + 0.15, 1.33, fz + 0.08);
      kit.put(box(0.06, 0.18, 0.06), M('iron'), -w * 0.2 + 0.35, 1.3, fz + 0.1);
      kit.put(rbox(1.5, 0.18, 0.7, 0.03, S), M('stone'), -w * 0.2, 0.3, fz + 0.4);         // door step
    }
    // windows: frame, cross bar, panes
    if (win) for (const wx of [w * 0.22]) {
      kit.put(rbox(1.15, 0.95, 0.1, 0.02, S), M('frame'), wx, 1.65, fz);
      kit.put(box(0.95, 0.75, 0.06), M('window'), wx, 1.65, fz + 0.02);
      if (S.detail >= 1) {
        kit.put(box(0.05, 0.78, 0.08), M('frame'), wx, 1.65, fz + 0.04);
        kit.put(box(0.98, 0.05, 0.08), M('frame'), wx, 1.65, fz + 0.04);
        kit.put(rbox(1.3, 0.08, 0.22, 0.02, S), M('frame'), wx, 1.15, fz + 0.08);
      }
    }
    if (win && S.detail >= 1) {                                                         // a side window
      kit.push(w / 2 + 0.18, 0, 0, Math.PI / 2);
      kit.put(rbox(1.0, 0.85, 0.1, 0.02, S), M('frame'), 0, 1.65, 0);
      kit.put(box(0.82, 0.66, 0.06), M('window'), 0, 1.65, 0.02);
      kit.put(box(0.05, 0.7, 0.08), M('frame'), 0, 1.65, 0.04);
      kit.pop();
    }
    if (chimney) {
      kit.put(rbox(0.65, 1.6, 0.65, 0.06, S), M('stone'), w * 0.25, top + rh * 0.55 + 0.7, -d * 0.15);
      kit.put(rbox(0.8, 0.12, 0.8, 0.03, S), M('stone'), w * 0.25, top + rh * 0.55 + 1.5, -d * 0.15);
    }
    kit.pop();
    addBoxCollider(x, z, w + 0.6, d + 0.6, rot);
  }

  house({ x: -15, z: 6, w: 6.5, d: 5 });
  house({ x: -11, z: -17, w: 5.5, d: 4.5 });
  house({ x: 23, z: -14, w: 6, d: 5, red: true });
  house({ x: -23, z: 18, w: 5.5, d: 4.5, win: false });
  house({ x: 25, z: 12, w: 5, d: 4.5 });

  // ---------------------------------------------------------------- stabbur (storehouse on stilts)
  {
    const x = 8, z = -19, y = heightAt(x, z), rot = facing(x, z);
    kit.push(x, y, z, rot);
    for (const [px, pz] of [[-1.5, -1.3], [1.5, -1.3], [-1.5, 1.3], [1.5, 1.3]]) {
      kit.put(cyl(0.18, 0.24, 1.1, seg), M('log'), px, 0.55, pz);
      kit.put(rbox(0.6, 0.15, 0.6, 0.04, S), M('stone'), px, 1.15, pz);
    }
    kit.put(rbox(3.6, 2.0, 3.2, 0.05, S), M('logRed'), 0, 2.25, 0);
    kit.put(rbox(4.3, 1.2, 3.9, 0.05, S), M('logRed'), 0, 3.6, 0);                       // overhanging loft
    if (S.detail >= 1) for (let i = 0; i < 8; i++) kit.put(box(4.32, 0.03, 3.92), M('dark'), 0, 3.05 + i * 0.15, 0);
    kit.put(prism(4.3, 1.7, 3.9), M('logRed'), 0, 4.2, 0);
    const ang = Math.atan2(1.7, 2.15), len = Math.hypot(2.15, 1.7) + 0.5;
    for (const s of [-1, 1]) {
      kit.push(s * 1.1, 5.05, 0, 0, 0, -s * ang);
      if (S.detail >= 1) for (let i = 0; i < 6; i++) kit.put(rbox(len / 6 + 0.1, 0.07, 4.6, 0.02, S), M('shingle'), -len / 2 + (i + 0.5) * len / 6, 0.06 + (i % 2) * 0.02, 0, 0, 0, 0.12);
      else kit.put(box(len, 0.15, 4.6), M('shingle'), 0, 0.06, 0);
      kit.pop();
    }
    kit.put(rbox(1.0, 0.1, 1.6, 0.02, S), M('plank'), 0, 1.05, 2.0, 0, -0.5, 0);           // steps (loose, as they should be)
    kit.put(rbox(0.9, 1.6, 0.08, 0.02, S), M('door'), 0, 2.1, 1.62);
    kit.pop();
    addBoxCollider(x, z, 4, 3.6, rot);
  }

  // ---------------------------------------------------------------- the smithy, open towards the square
  const forge = { x: 15, z: 4 };
  {
    const { x, z } = forge, y = heightAt(x, z), rot = facing(x, z);
    kit.push(x, y, z, rot);
    for (const [px, pz] of [[-2.2, -1.8], [2.2, -1.8], [-2.2, 1.8], [2.2, 1.8]]) kit.put(cyl(0.12, 0.14, 2.8, seg), M('log'), px, 1.4, pz);
    kit.put(rbox(4.6, 2.6, 0.2, 0.04, S), M('plank'), 0, 1.3, -1.9);
    kit.put(rbox(0.2, 2.6, 3.8, 0.04, S), M('plank'), -2.3, 1.3, 0);
    kit.push(0, 2.95, 0, 0, -0.18, 0);
    kit.put(rbox(5.2, 0.12, 4.6, 0.03, S), M('plank'), 0, 0, 0);
    kit.put(rbox(5.1, 0.25, 4.5, 0.1, S), M('turf'), 0, 0.17, 0);
    kit.pop();
    kit.put(rbox(1.4, 0.9, 1.2, 0.08, S), M('stone'), -1.2, 0.45, -1.2);                  // the forge hearth
    kit.put(cyl(0.38, 0.38, 0.12, seg), M('ember'), -1.2, 0.93, -1.2);
    kit.put(rbox(0.5, 1.6, 0.5, 0.05, S), M('stone'), -1.2, 1.9, -1.55);                  // chimney hood
    kit.put(cyl(0.25, 0.3, 0.55, seg), M('log'), 0.6, 0.28, 0.1);                         // anvil block
    kit.put(rbox(0.55, 0.16, 0.2, 0.03, S), M('iron'), 0.6, 0.64, 0.1);
    kit.put(G('horn', () => new THREE.ConeGeometry(0.08, 0.3, 8)), M('iron'), 0.95, 0.64, 0.1, 0, 0, -Math.PI / 2);
    kit.put(rbox(0.9, 0.18, 0.5, 0.04, S), M('leather'), -2.0, 0.9, -0.2, 0, 0, 0.2);    // bellows
    kit.put(cyl(0.3, 0.26, 0.5, seg), M('log'), 1.6, 0.25, -1.2);                         // quench barrel
    kit.pop();
    addBoxCollider(x - Math.sin(rot) * 1.6, z - Math.cos(rot) * 1.6, 4.6, 1.2, rot);
    addCollider(x + Math.sin(rot + 0.6) * -1.5, z + Math.cos(rot + 0.6) * -1.5, 0.9);
    if (Q.pointLights) {
      const l = new THREE.PointLight(0xff8a3a, 3, 7, 1.6);
      const lx = -1.2, lz = -1.2;
      l.position.set(x + lx * Math.cos(rot) + lz * Math.sin(rot), y + 1.3, z - lx * Math.sin(rot) + lz * Math.cos(rot));
      scene.add(l); lights.push(l);
    }
  }

  // ---------------------------------------------------------------- well on the square
  {
    const x = -2.5, z = 2.5, y = heightAt(x, z);
    kit.push(x, y, z);
    const ring = G('wellring', () => new THREE.CylinderGeometry(0.9, 0.95, 0.8, S.detail >= 1 ? 18 : 8, 1, true));
    kit.put(ring, M('stone'), 0, 0.4, 0);
    kit.put(cyl(0.75, 0.75, 0.05, 16), M('waterDark'), 0, 0.55, 0);
    kit.put(G('wellrim', () => new THREE.TorusGeometry(0.92, 0.12, 6, S.detail >= 1 ? 20 : 8)), M('stone'), 0, 0.8, 0, 0, Math.PI / 2);
    for (const s of [-1, 1]) kit.put(cyl(0.07, 0.08, 1.9, seg), M('log'), s * 1.0, 1.25, 0);
    kit.put(cyl(0.06, 0.06, 2.2, seg), M('log'), 0, 1.75, 0, 0, 0, Math.PI / 2);
    kit.push(0, 2.3, 0);
    for (const s of [-1, 1]) kit.put(rbox(0.9, 0.06, 1.3, 0.02, S), M('shingle'), s * 0.38, 0, 0, 0, 0, -s * 0.6);
    kit.pop();
    kit.put(cyl(0.16, 0.13, 0.25, seg), M('plank'), 0.2, 1.35, 0);                         // bucket
    kit.pop();
    addCollider(x, z, 1.1); addClear(x, z, 2);
  }

  // ---------------------------------------------------------------- pier and boat
  {
    const x0 = 1.5, x1 = 4.5, z0 = 30, z1 = 44, py = 0.45;
    for (let zz = z0; zz <= z1; zz += 2.2) for (const xx of [x0, x1]) kit.put(cyl(0.13, 0.13, 3.2, seg), M('log'), xx, py - 1.4, zz);
    const plank = rbox(0.42, 0.08, 3.4, 0.02, S);
    for (let zz = z0; zz < z1; zz += 0.46) kit.put(plank, M('plank'), (x0 + x1) / 2, py, zz + 0.2, Math.PI / 2 + (rand() - 0.5) * 0.02);
    for (const xx of [x0 - 0.1, x1 + 0.1]) kit.put(box(0.12, 0.12, z1 - z0), M('log'), xx, py - 0.05, (z0 + z1) / 2);
    addPlatform(x0 - 0.2, x1 + 0.2, z0 - 1, z1, py + 0.04);
    addClear((x0 + x1) / 2, 32, 4);
    // the boat (færing): a lathe hull squashed sideways
    const hull = G('hull', () => {
      const pts = [];
      for (let i = 0; i <= 10; i++) { const t = i / 10; pts.push(new THREE.Vector2(Math.sin(t * Math.PI / 2) * 0.62 + 0.02, -0.45 + t * 0.6)); }
      const g = new THREE.LatheGeometry(pts, S.detail >= 1 ? 24 : 10, 0, Math.PI); g.rotateZ(Math.PI / 2); g.rotateY(Math.PI / 2);
      g.scale(1, 1, 1);
      const p = g.attributes.position;
      for (let i = 0; i < p.count; i++) {
        const zz = p.getZ(i), xx = p.getX(i), yy = p.getY(i);
        p.setX(i, xx * 0.9); p.setZ(i, zz * 4.2); p.setY(i, yy + Math.pow(Math.abs(zz) * 1.6, 2) * 0.2);
      }
      g.computeVertexNormals(); return g;
    });
    const boat = new THREE.Group();
    const hm = new THREE.Mesh(hull, M('boat')); hm.castShadow = Q.shadows; boat.add(hm);
    const hm2 = hm.clone(); hm2.material = M('boatInside'); hm2.scale.set(0.93, 0.95, 0.97); hm2.position.y = 0.03; boat.add(hm2);
    for (const bz of [-0.8, 0.6]) { const b = new THREE.Mesh(box(1.0, 0.06, 0.25), M('plank')); b.position.set(0, -0.05, bz); boat.add(b); }
    boat.position.set(6.4, WATER_Y + 0.15, 38); boat.rotation.y = 0.12;
    scene.add(boat); S.decorate?.(hm, 'world');
    world.boat = boat;
  }

  // ---------------------------------------------------------------- the field: fence (skigard), potato rows, hay racks
  {
    const F = FIELD, pts = [[F.x0, F.z0], [F.x1, F.z0], [F.x1, F.z1], [F.x0 + 6, F.z1]];
    for (let s = 0; s < pts.length - 1; s++) {
      const [ax, az] = pts[s], [bx, bz] = pts[s + 1], L = Math.hypot(bx - ax, bz - az), rot = Math.atan2(bx - ax, bz - az);
      for (let d = 0; d < L; d += 1.1) {
        const px = ax + (bx - ax) * d / L, pz = az + (bz - az) * d / L, y = heightAt(px, pz);
        kit.push(px, y, pz, rot);
        for (const sx of [-0.12, 0.12]) kit.put(cyl(0.035, 0.04, 1.6, 5), M('greyWood'), sx, 0.75, 0);
        kit.put(cyl(0.03, 0.035, 2.0, 5), M('greyWood'), 0, 0.6, 0.2, 0, 0.95, 0);
        if (S.detail >= 1) kit.put(cyl(0.03, 0.035, 2.0, 5), M('greyWood'), 0, 0.85, 0.15, 0, 0.9, 0);
        kit.pop();
      }
      addBoxCollider((ax + bx) / 2, (az + bz) / 2, 0.4, L, rot);
    }
    if (S.detail >= 1) for (let z = F.z0 + 1.5; z < F.z1 - 0.5; z += 1.1) {
      const x = (F.x0 + F.x1) / 2 + 3;
      kit.put(G('ridge', () => { const g = new THREE.CylinderGeometry(0.28, 0.28, 13, 6, 1); g.scale(1, 1, 0.55); return g; }), M('soil'), x, heightAt(x, z) - 0.06, z, 0, 0, Math.PI / 2);
      for (let k = -6; k < 6; k += 0.7) kit.put(G('leafy', () => new THREE.IcosahedronGeometry(0.22, 0)), M('crop'), x + k, heightAt(x + k, z) + 0.22, z, rand() * 6);
    }
    // hay drying rack (hesje)
    const hx = F.x0 + 5, hz = F.z0 + 4, hy = heightAt(hx, hz);
    kit.push(hx, hy, hz, 0.1);
    for (let i = -3; i <= 3; i++) kit.put(cyl(0.05, 0.06, 1.9, 5), M('greyWood'), i * 1.2, 0.95, 0);
    kit.put(rbox(7.6, 1.15, 0.45, 0.2, S), M('hay'), 0, 1.05, 0);
    if (S.detail >= 1) for (let i = 0; i < 14; i++) kit.put(G('haytuft', () => new THREE.ConeGeometry(0.2, 0.5, 5)), M('hay'), -3.6 + i * 0.55, 0.45, (i % 2 - 0.5) * 0.3, 0, Math.PI);
    kit.pop();
    addBoxCollider(hx, hz, 7.6, 0.6, 0.1);
  }

  // ---------------------------------------------------------------- props: wood pile, chopping block, barrels, cart
  {
    const x = -10, z = 9.5, y = heightAt(x, z);
    kit.push(x, y, z, 0.3);
    for (let r = 0; r < 4; r++) for (let i = 0; i < 9 - r; i++) {
      kit.put(cyl(0.12, 0.12, 0.6, seg), M('log'), -1 + i * 0.25 + r * 0.12, 0.12 + r * 0.21, 0, rand() * 0.2, Math.PI / 2);
      if (S.detail >= 1) kit.put(cyl(0.1, 0.1, 0.61, seg), M('logEnd'), -1 + i * 0.25 + r * 0.12, 0.12 + r * 0.21, 0.001, 0, Math.PI / 2);
    }
    kit.put(cyl(0.3, 0.32, 0.5, seg), M('log'), 1.8, 0.25, 0.4);
    kit.put(cyl(0.29, 0.29, 0.02, seg), M('logEnd'), 1.8, 0.51, 0.4);
    kit.pop();
    addBoxCollider(x, z, 2.6, 0.9, 0.3);

    for (const [bx, bz] of [[19, 6.5], [19.8, 7.2]]) {
      const by = heightAt(bx, bz);
      const barrel = G('barrel', () => {
        const pts = []; for (let i = 0; i <= 8; i++) { const t = i / 8; pts.push(new THREE.Vector2(0.3 + Math.sin(t * Math.PI) * 0.06, t * 0.9)); }
        return new THREE.LatheGeometry(pts, seg + 4);
      });
      kit.put(barrel, M('plank'), bx, by, bz);
      for (const h of [0.15, 0.75]) kit.put(G('hoop', () => new THREE.TorusGeometry(0.33, 0.02, 4, seg + 4)), M('iron'), bx, by + h, bz, 0, Math.PI / 2);
      kit.put(cyl(0.3, 0.3, 0.02, seg + 4), M('logEnd'), bx, by + 0.9, bz);
      addCollider(bx, bz, 0.4);
    }
    // cart
    const cx = -6, cz = -6, cy = heightAt(cx, cz);
    kit.push(cx, cy, cz, 1.1);
    kit.put(rbox(1.4, 0.1, 2.2, 0.02, S), M('plank'), 0, 0.75, 0);
    for (const s of [-1, 1]) {
      kit.put(rbox(0.06, 0.35, 2.2, 0.02, S), M('plank'), s * 0.68, 0.95, 0);
      kit.put(G('wheel', () => new THREE.TorusGeometry(0.42, 0.05, 6, S.detail >= 1 ? 18 : 8)), M('log'), s * 0.8, 0.45, 0, Math.PI / 2);
      for (let k = 0; k < (S.detail >= 1 ? 4 : 2); k++) kit.put(box(0.04, 0.8, 0.04), M('log'), s * 0.8, 0.45, 0, 0, k * Math.PI / 4 * (S.detail >= 1 ? 1 : 2), 0);
      kit.put(cyl(0.03, 0.03, 2.2, 5), M('log'), s * 0.25, 0.7, 2.0, 0, Math.PI / 2 - 0.12);
    }
    kit.put(cyl(0.04, 0.04, 1.7, 6), M('iron'), 0, 0.45, 0, 0, 0, Math.PI / 2);
    kit.put(rbox(1.1, 0.35, 1.1, 0.15, S), M('hay'), 0, 0.95, -0.3);
    kit.pop();
    addBoxCollider(cx, cz, 1.6, 2.4, 1.1);
  }

  // ---------------------------------------------------------------- rocks
  const rocks = [0, 1, 2, 3].map(i => rockGeo(S, i * 3.1));
  for (let i = 0, n = 0; i < 900 && n < Q.rocks; i++) {
    const r = 10 + Math.sqrt(rand()) * 85, a = rand() * 6.28, x = Math.cos(a) * r, z = Math.sin(a) * r;
    if (distToPaths(x, z) < 2 || inField(x, z, 1.5) || world.isClear(x, z, 1) || world.blocked(x, z, 1.5) || heightAt(x, z) < WATER_Y - 0.6) continue;
    const s = 0.3 + Math.pow(rand(), 3) * 2.2;
    kit.put(rocks[n % 4], M('rock'), x, heightAt(x, z) - s * 0.2, z, rand() * 6, 0, 0, s * (0.8 + rand() * 0.5), s, s * (0.8 + rand() * 0.5));
    if (s > 0.9 && r < 60) addCollider(x, z, s * 0.9);
    n++;
  }
  const worldMeshes = batch.flush(scene, Q.shadows, S.decorate);

  // ---------------------------------------------------------------- trees (style-made geometry, merged per material)
  const tb = new Batcher(), tk = new Kit(tb);
  const kinds = S.trees(Q);   // { pine: [{geo, mat}], birch: [...], bush: [...] } – each a list of parts at origin, 1 m scale
  const place = (kind, x, z, s, r) => {
    tk.push(x, heightAt(x, z) - 0.1, z, r);
    for (const p of kinds[kind]) tk.put(p.geo, p.mat, 0, 0, 0, 0, 0, 0, s, s, s);
    tk.pop();
  };
  let trees = 0;
  for (let i = 0; i < 5000 && trees < Q.trees; i++) {
    const r = 18 + Math.sqrt(rand()) * 85, a = rand() * 6.28, x = Math.cos(a) * r, z = Math.sin(a) * r - 6;
    const h = heightAt(x, z);
    if (h < WATER_Y + 0.6 || distToPaths(x, z) < 2.5 || inField(x, z, 2) || world.isClear(x, z, 1.5) || world.blocked(x, z, 1.5) || world.slopeAt(x, z) > 0.9 || h > 30) continue;
    const dense = fbm(x * 0.04, z * 0.04, 2, 5) + (r > 40 ? 0.3 : -0.1);
    if (dense + rand() * 0.4 < 0.15) continue;
    const birch = h < 9 && rand() < 0.55;
    const s = birch ? 0.8 + rand() * 0.5 : 0.7 + rand() * 0.8;
    place(birch ? 'birch' : 'pine', x, z, s, rand() * 6.28);
    if (r < 60) addCollider(x, z, 0.4 * s);
    trees++;
  }
  // a few birches and bushes inside the village
  for (const [x, z, s] of [[-6, -3, 1.1], [10, 10, 1], [-19, -6, 1.2], [6, -10, 0.9], [18, -24, 1.0], [-28, 4, 1.1]]) { place('birch', x, z, s, rand() * 6); addCollider(x, z, 0.4); }
  for (let i = 0, n = 0; i < 600 && n < Q.trees / 3; i++) {
    const r = 9 + Math.sqrt(rand()) * 60, a = rand() * 6.28, x = Math.cos(a) * r, z = Math.sin(a) * r;
    if (heightAt(x, z) < WATER_Y + 0.6 || distToPaths(x, z) < 1.8 || inField(x, z, 1.5) || world.isClear(x, z, 1) || world.blocked(x, z, 0.8)) continue;
    place('bush', x, z, 0.6 + rand() * 0.6, rand() * 6); n++;
  }
  const treeMeshes = tb.flush(scene, Q.shadows, S.decorate, 'tree');

  // ---------------------------------------------------------------- water and grass
  const water = S.water(scene, world, Q);
  const grass = S.grass ? buildGrass(scene, world, S, Q) : null;

  return {
    forge, lights, meshes: [...worldMeshes, ...treeMeshes],
    update(t) {
      water?.update?.(t); grass?.update?.(t);
      for (const l of lights) l.intensity = 2.6 + Math.sin(t * 13) * 0.3 + Math.sin(t * 7.3) * 0.3;
      if (world.boat) { world.boat.position.y = WATER_Y + 0.12 + Math.sin(t * 1.3) * 0.04; world.boat.rotation.z = Math.sin(t * 0.9) * 0.03; }
    },
  };
}

// Instanced grass tufts with wind. S.grass = { tex(), material(tex, timeUniform), height }
function buildGrass(scene, world, S, Q) {
  const { heightAt, slopeAt, blocked } = world;
  const tex = S.grass.tex();
  const hgt = S.grass.height ?? 0.45;
  const a = new THREE.PlaneGeometry(0.7, hgt); a.translate(0, hgt / 2, 0);
  const b = a.clone(); b.rotateY(Math.PI / 3);
  const c = a.clone(); c.rotateY(-Math.PI / 3);
  const tuft = mergeGeometries([a, b, c]);
  const n = tuft.attributes.normal; for (let i = 0; i < n.count; i++) n.setXYZ(i, 0, 1, 0);
  const time = { value: 0 };
  const mat = S.grass.material(tex);
  const prev = mat.onBeforeCompile;
  mat.onBeforeCompile = (sh, r) => {
    prev?.call(mat, sh, r);
    sh.uniforms.uTime = time;
    sh.vertexShader = 'uniform float uTime;\n' + sh.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
      float gh = clamp(position.y / ${hgt.toFixed(2)}, 0.0, 1.0);
      vec2 ip = instanceMatrix[3].xz;
      float sway = (sin(uTime * 2.2 + ip.x * 0.7 + ip.y * 0.5) * 0.6 + 0.4) * (0.6 + 0.4 * sin(uTime * 1.3 + ip.x * 0.11));
      transformed.x += sway * gh * gh * 0.1; transformed.z += sway * gh * gh * 0.06;`);
  };
  const list = [];
  for (let i = 0; i < Q.grass * 5 && list.length < Q.grass; i++) {
    const r = Math.sqrt(rand()) * 62, ang = rand() * 6.28, x = Math.cos(ang) * r, z = Math.sin(ang) * r - 4;
    if (Math.hypot(x, z) < 5 || distToPaths(x, z) < 1.1 || inField(x, z, 0.5) || heightAt(x, z) < WATER_Y + 0.5 || slopeAt(x, z) > 0.5) continue;
    if (blocked(x, z, 0.1) || fbm(x * 0.08, z * 0.08, 2, 61) + rand() * 0.5 < 0) continue;
    list.push([x, z, 0.55 + rand() * 0.5, rand() * 6.28]);
  }
  const im = new THREE.InstancedMesh(tuft, mat, list.length);
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), col = new THREE.Color();
  list.forEach(([x, z, s, r], i) => {
    q.setFromAxisAngle(up, r);
    m4.compose(new THREE.Vector3(x, heightAt(x, z) - 0.03, z), q, new THREE.Vector3(s, s * (0.75 + rand() * 0.5), s));
    im.setMatrixAt(i, m4);
    im.setColorAt(i, col.setRGB(1 - 0.25 * rand(), 1 - 0.12 * rand(), 1 - 0.2 * rand()));
  });
  im.receiveShadow = Q.shadows;
  scene.add(im);
  return { update: t => { time.value = t; } };
}
