// Trees, rocks and bushes as InstancedMeshes – one draw call per part of each kind (style.js has the shapes).
import * as THREE from 'three';
import { ImprovedNoise } from 'three/addons/math/ImprovedNoise.js';
import { rand, fbm, distToPaths, inField, LIMIT } from './terrain.js';
import { MAT, treeParts } from './style.js';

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

  const T = treeParts();     // layered pines, birches with branches and leaf clumps, bushes (style.js)
  const leafy = new Set([MAT('pine'), MAT('birchLeaf'), MAT('bush')]);
  const plant = (parts, list, o = {}) => parts.forEach(p => instanced(p.geo, p.mat, list, { ...o, jitter: leafy.has(p.mat) ? 0.3 : 0 }));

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
  plant(T.pine, pines);
  plant(T.birch, birches);

  const rockGeo = roughen(new THREE.IcosahedronGeometry(1, 1), 0.35, 1.1, 9); rockGeo.scale(1, 0.65, 0.9);
  const rocks = [];
  for (let i = 0; i < preset.rocks * 6 && rocks.length < preset.rocks; i++) {
    const x = (rand() - 0.5) * 2 * LIMIT, z = (rand() - 0.5) * 2 * LIMIT;
    if ((!free(x, z, 30) && !(slopeAt(x, z) > 0.4)) || blocked(x, z, 1)) continue;
    const s = rand() < 0.15 ? 1.4 + rand() * 1.6 : 0.3 + rand() * 0.6;
    rocks.push({ x, y: heightAt(x, z) - s * 0.25, z, s, rot: rand() * 6.28, c1: rand(), c2: rand() });
    if (s > 0.8) addCollider(x, z, s * 0.85);
  }
  instanced(rockGeo, MAT('rock'), rocks, { jitter: 0.3 });

  const bushes = [];
  for (let i = 0; i < 2000 && bushes.length < preset.trees * 0.4; i++) {
    const x = (rand() - 0.5) * 2 * LIMIT, z = (rand() - 0.5) * 2 * LIMIT;
    if (!free(x, z, 26) || blocked(x, z, 1.5)) continue;
    bushes.push({ x, y: heightAt(x, z) - 0.1, z, s: 0.6 + rand() * 0.8, rot: rand() * 6.28, c1: rand(), c2: rand() });
  }
  plant(T.bush, bushes, { cast: false });
}
