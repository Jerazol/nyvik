// Trees, rocks and bushes as InstancedMeshes – one draw call per kind.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { ImprovedNoise } from 'three/addons/math/ImprovedNoise.js';
import { canvasTex, rand, fbm, distToPaths, inField, LIMIT } from './terrain.js';

const perlin = new ImprovedNoise();
function roughen(geo, amount, freq = 1.3, s = 0) {
  const p = geo.attributes.position, v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    v.multiplyScalar(1 + perlin.noise(v.x * freq + s, v.y * freq + s * 2, v.z * freq) * amount);
    p.setXYZ(i, v.x, v.y, v.z);
  }
  geo.computeVertexNormals();
  return geo;
}

export function buildNature(scene, world, preset) {
  const { heightAt, groundAt, slopeAt, addCollider, blocked, WATER_Y } = world;
  const std = o => new THREE.MeshStandardMaterial({ roughness: 0.9, ...o });
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), tint = new THREE.Color();
  function instanced(geo, mat, list, { cast = preset.shadows, jitter = 0 } = {}) {
    if (!list.length) return;
    const im = new THREE.InstancedMesh(geo, mat, list.length);
    list.forEach((t, i) => {
      q.setFromAxisAngle(up, t.rot);
      m4.compose(new THREE.Vector3(t.x, t.y, t.z), q, new THREE.Vector3(t.s, t.s * (t.sy ?? 1), t.s));
      im.setMatrixAt(i, m4);
      if (jitter) im.setColorAt(i, tint.setRGB(1 - jitter * t.c1, 1 - jitter * t.c2 * 0.6, 1 - jitter * t.c1 * 0.8));
    });
    im.castShadow = cast; im.receiveShadow = preset.shadows;
    scene.add(im);
  }
  const camp = world.camp;   // Act I: no paths or field yet, and the forest grows closer to the camp
  const free = (x, z, d = 38) => Math.hypot(x, z + 2) > (camp ? d * 0.8 : d) && (camp || (distToPaths(x, z) > 3 && !inField(x, z, 3))) && groundAt(x, z) > WATER_Y + 0.6 && !world.isClear(x, z, 1.5);  // groundAt: the jetty deck doesn't count as land

  const bark = canvasTex(64, (ctx, w, h) => {
    ctx.fillStyle = '#5a4433'; ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 30; i++) { ctx.strokeStyle = `rgb(${40 + Math.random() * 40 | 0},30,20)`; ctx.lineWidth = 1 + Math.random() * 2; const x = Math.random() * w; ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
  });
  const birch = canvasTex(64, (ctx, w, h) => {
    ctx.fillStyle = '#e4e0d6'; ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 22; i++) { ctx.fillStyle = `rgba(30,28,25,${0.5 + Math.random() * 0.5})`; ctx.fillRect(Math.random() * w, Math.random() * h, 6 + Math.random() * 18, 1 + Math.random() * 2); }
  });

  const pineTrunk = new THREE.CylinderGeometry(0.1, 0.24, 4, 6); pineTrunk.translate(0, 2, 0);
  const pineTop = mergeGeometries([0, 1, 2, 3].map(i => {
    const r = 1.8 - i * 0.38, h = 2.4 - i * 0.25;
    const g = new THREE.ConeGeometry(r, h, 8, 1); g.translate(0, 2.0 + i * 1.1 + h / 2, 0);
    return roughen(g.toNonIndexed(), 0.08, 1.7, i);
  }));
  const birchTrunk = new THREE.CylinderGeometry(0.08, 0.15, 5.5, 6); birchTrunk.translate(0, 2.75, 0);
  const birchTop = mergeGeometries(Array.from({ length: 7 }, (_, i) => {
    const a = i * 2.4, r = 0.65 + (i % 3) * 0.15, rad = i === 0 ? 0 : 0.6 + (i % 3) * 0.2;
    const g = roughen(new THREE.IcosahedronGeometry(r, 1), 0.3, 2.2, i * 3);
    g.translate(Math.cos(a) * rad, 4.0 + (i / 7) * 2.6, Math.sin(a) * rad);
    return g;
  }));

  const pines = [], birches = [];
  for (let i = 0; i < preset.trees * 12 && pines.length + birches.length < preset.trees; i++) {
    const x = (rand() - 0.5) * 2 * LIMIT, z = (rand() - 0.5) * 2 * LIMIT;
    if (!free(x, z) || slopeAt(x, z) > 0.75 || heightAt(x, z) > 30) continue;
    if (fbm(x * 0.02, z * 0.02, 2, 41) + rand() * 0.4 < 0.05) continue;
    const s = 0.75 + rand() * 0.8, isBirch = fbm(x * 0.025, z * 0.025, 2, 51) > 0.1 && heightAt(x, z) < 14;
    (isBirch ? birches : pines).push({ x, y: heightAt(x, z) - 0.1, z, s, rot: rand() * 6.28, c1: rand(), c2: rand() });
    addCollider(x, z, (isBirch ? 0.18 : 0.28) * s + 0.1);
  }
  // A few trees inside the village for character
  for (const [x, z] of camp ? [[-27, -14], [27, 22], [-30, 25], [32, -18], [-24, -20], [24, -20]] : [[-27, -14], [9, 28], [-6, 22], [27, 22], [-30, 25], [32, -18]]) {
    if (blocked(x, z, 1)) continue;
    birches.push({ x, y: heightAt(x, z) - 0.1, z, s: 1.1, rot: rand() * 6, c1: rand(), c2: rand() }); addCollider(x, z, 0.3);
  }
  instanced(pineTrunk, std({ map: bark }), pines);
  instanced(pineTop, std({ color: 0x263d22, flatShading: true }), pines, { jitter: 0.3 });
  instanced(birchTrunk, std({ map: birch }), birches);
  instanced(birchTop, std({ color: 0x4f6e2c, flatShading: true }), birches, { jitter: 0.3 });

  const rockGeo = roughen(new THREE.IcosahedronGeometry(1, 1), 0.35, 1.1, 9); rockGeo.scale(1, 0.65, 0.9);
  const rocks = [];
  for (let i = 0; i < preset.rocks * 6 && rocks.length < preset.rocks; i++) {
    const x = (rand() - 0.5) * 2 * LIMIT, z = (rand() - 0.5) * 2 * LIMIT;
    if ((!free(x, z, 30) && !(slopeAt(x, z) > 0.4)) || blocked(x, z, 1)) continue;
    const s = rand() < 0.15 ? 1.4 + rand() * 1.6 : 0.3 + rand() * 0.6;
    rocks.push({ x, y: heightAt(x, z) - s * 0.25, z, s, rot: rand() * 6.28, c1: rand(), c2: rand() });
    if (s > 0.8) addCollider(x, z, s * 0.85);
  }
  instanced(rockGeo, std({ color: 0x7a7670, flatShading: true }), rocks, { jitter: 0.3 });

  const bushGeo = mergeGeometries([[0, 0.35, 0, 0.55], [0.45, 0.28, 0.1, 0.42], [-0.35, 0.3, -0.2, 0.45]].map(([x, y, z, r], i) => {
    const g = roughen(new THREE.IcosahedronGeometry(r, 1), 0.3, 2.5, 77 + i); g.translate(x, y, z); return g; }));
  const bushes = [];
  for (let i = 0; i < 2000 && bushes.length < preset.trees * 0.4; i++) {
    const x = (rand() - 0.5) * 2 * LIMIT, z = (rand() - 0.5) * 2 * LIMIT;
    if (!free(x, z, 26) || blocked(x, z, 1.5)) continue;
    bushes.push({ x, y: heightAt(x, z) - 0.1, z, s: 0.6 + rand() * 0.8, rot: rand() * 6.28, c1: rand(), c2: rand() });
  }
  instanced(bushGeo, std({ color: 0x34482a, flatShading: true }), bushes, { jitter: 0.3, cast: false });
}
