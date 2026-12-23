// Wind-swept grass tufts. Loaded only when the quality preset asks for grass.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { canvasTex, rand, fbm, distToPaths, inField } from './terrain.js';

export function buildGrass(scene, world, preset) {
  const { heightAt, groundAt, slopeAt, blocked, WATER_Y } = world;
  const tex = canvasTex(128, (ctx, s) => {
    for (let i = 0; i < 20; i++) {
      const x0 = 10 + Math.random() * (s - 20), lean = (Math.random() - 0.5) * 50, h = s * (0.45 + Math.random() * 0.55), w = 3 + Math.random() * 4;
      const g = ctx.createLinearGradient(0, s, 0, s - h);
      const hue = 70 + Math.random() * 26, l = 22 + Math.random() * 14;
      g.addColorStop(0, `hsl(${hue},35%,${l * 0.55}%)`); g.addColorStop(1, `hsl(${hue - 6},38%,${l + 14}%)`);
      ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x0 - w, s);
      ctx.quadraticCurveTo(x0 + lean * 0.3, s - h * 0.6, x0 + lean, s - h);
      ctx.quadraticCurveTo(x0 + lean * 0.3 + w * 0.5, s - h * 0.6, x0 + w, s); ctx.fill();
    }
  });
  const a = new THREE.PlaneGeometry(0.7, 0.42); a.translate(0, 0.21, 0);
  const b = a.clone(); b.rotateY(Math.PI / 3);
  const c = a.clone(); c.rotateY(-Math.PI / 3);
  const tuft = mergeGeometries([a, b, c]);
  const n = tuft.attributes.normal; for (let i = 0; i < n.count; i++) n.setXYZ(i, 0, 1, 0);

  const time = { value: 0 };
  const mat = new THREE.MeshStandardMaterial({ map: tex, alphaTest: 0.45, side: THREE.DoubleSide, roughness: 1 });
  mat.onBeforeCompile = sh => {
    sh.uniforms.uTime = time;
    sh.vertexShader = 'uniform float uTime;\n' + sh.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
      float gh = clamp(position.y / 0.42, 0.0, 1.0);
      vec2 ip = instanceMatrix[3].xz;
      float sway = (sin(uTime * 2.2 + ip.x * 0.7 + ip.y * 0.5) * 0.6 + 0.4) * (0.6 + 0.4 * sin(uTime * 1.3 + ip.x * 0.11));
      transformed.x += sway * gh * gh * 0.1; transformed.z += sway * gh * gh * 0.06;`);
  };

  const list = [];
  for (let i = 0; i < preset.grass * 5 && list.length < preset.grass; i++) {
    const r = Math.sqrt(rand()) * 70, ang = rand() * 6.28;
    const x = Math.cos(ang) * r, z = Math.sin(ang) * r - 4;
    if (Math.hypot(x, z) < (world.modern ? 9.5 : 5) || (!world.camp && (distToPaths(x, z) < (world.modern ? 2.6 : 1.1) || inField(x, z, 0.5))) || groundAt(x, z) < WATER_Y + 0.5 || slopeAt(x, z) > 0.5 || world.inPond(x, z, 0.4)) continue;
    if (blocked(x, z, 0.1) || fbm(x * 0.08, z * 0.08, 2, 61) + rand() * 0.5 < 0) continue;
    list.push([x, z, 0.55 + rand() * 0.5, rand() * 6.28]);
  }
  const im = new THREE.InstancedMesh(tuft, mat, list.length);
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), col = new THREE.Color();
  list.forEach(([x, z, s, r], i) => {
    q.setFromAxisAngle(up, r);
    m4.compose(new THREE.Vector3(x, heightAt(x, z) - 0.03, z), q, new THREE.Vector3(s, s * (0.75 + rand() * 0.5), s));
    im.setMatrixAt(i, m4);
    im.setColorAt(i, col.setRGB(1 - 0.3 * rand(), 1 - 0.15 * rand(), 1 - 0.25 * rand()));
  });
  im.receiveShadow = preset.shadows;
  scene.add(im);
  return { update: t => { time.value = t; } };
}
