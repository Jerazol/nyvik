// Shared building helpers: a Batcher that merges static geometry per material
// (a whole village costs a handful of draw calls) and a Kit with a matrix stack.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

export class Batcher {
  constructor() { this.groups = new Map(); }
  add(geo, mat, matrix) {
    let g = geo.index ? geo.toNonIndexed() : geo.clone();
    for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(k)) g.deleteAttribute(k);
    g.applyMatrix4(matrix);
    if (!this.groups.has(mat)) this.groups.set(mat, []);
    this.groups.get(mat).push(g);
  }
  flush(scene, shadows) {
    for (const [mat, list] of this.groups) {
      const m = new THREE.Mesh(mergeGeometries(list), mat);
      m.castShadow = m.receiveShadow = shadows;
      scene.add(m);
    }
    this.groups.clear();
  }
}

// Builds objects in a local frame and hands them to the batcher.
export class Kit {
  constructor(batch) { this.batch = batch; this.stack = [new THREE.Matrix4()]; }
  get m() { return this.stack[this.stack.length - 1]; }
  push(x = 0, y = 0, z = 0, ry = 0, rx = 0, rz = 0) {
    const e = new THREE.Euler(rx, ry, rz, 'YXZ');
    const local = new THREE.Matrix4().makeRotationFromEuler(e).setPosition(x, y, z);
    this.stack.push(this.m.clone().multiply(local));
  }
  pop() { this.stack.pop(); }
  put(geo, mat, x = 0, y = 0, z = 0, ry = 0, rx = 0, rz = 0, sx = 1, sy = 1, sz = 1) {
    const local = new THREE.Matrix4().compose(new THREE.Vector3(x, y, z),
      new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz, 'YXZ')), new THREE.Vector3(sx, sy, sz));
    this.batch.add(geo, mat, this.m.clone().multiply(local));
  }
}

export const box = (x, y, z) => new THREE.BoxGeometry(x, y, z);
export const cyl = (a, b, h, s = 8) => new THREE.CylinderGeometry(a, b, h, s);
export function prism(w, h, d) { // triangular gable prism, base on y=0, apex at h
  const s = new THREE.Shape(); s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(0, h); s.lineTo(-w / 2, 0);
  const g = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false }); g.translate(0, 0, -d / 2); return g;
}

