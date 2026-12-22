// The fjord. One plane; the style hands in a base material, and this adds a depth map (from the terrain),
// shallow/deep colours, foam along the shore and waves (normal ripples, or real vertex waves for low poly).
import * as THREE from 'three';
import { WORLD, WATER_Y } from './terrain.js';

export function buildWater(scene, world, Q, o) {
  const W = WORLD, D = 170, CZ = 62;
  const segs = o.vertexWaves ? [70, 46] : [1, 1];
  const geo = new THREE.PlaneGeometry(W, D, ...segs); geo.rotateX(-Math.PI / 2);
  // depth map: 0 at the shore, 1 at 4 m depth
  const RX = 256, RZ = 168, data = new Uint8Array(RX * RZ * 4);
  for (let j = 0; j < RZ; j++) for (let i = 0; i < RX; i++) {
    const x = -W / 2 + (i + 0.5) / RX * W, z = CZ - D / 2 + (j + 0.5) / RZ * D;
    const d = Math.max(0, Math.min(1, (WATER_Y - world.groundAt(x, z)) / 4));
    const k = (j * RX + i) * 4; data[k] = d * 255; data[k + 1] = data[k + 2] = 0; data[k + 3] = 255;
  }
  const depthTex = new THREE.DataTexture(data, RX, RZ); depthTex.magFilter = depthTex.minFilter = THREE.LinearFilter; depthTex.needsUpdate = true;
  depthTex.flipY = false;

  const mat = o.material;
  const U = {
    uTime: { value: 0 }, uDepth: { value: depthTex }, uShallow: { value: new THREE.Color(o.shallow) }, uDeep: { value: new THREE.Color(o.deep) },
    uFoam: { value: new THREE.Color(o.foam ?? 0xffffff) }, uFoamAmt: { value: o.foamAmt ?? 0.6 }, uWave: { value: o.ripple ?? 0.25 },
    uArea: { value: new THREE.Vector4(-W / 2, CZ - D / 2, W, D) }, uToon: { value: o.toonFoam ? 1 : 0 }, uAmp: { value: o.vertexWaves ? 0.12 : 0 },
  };
  mat.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, U);
    sh.vertexShader = `uniform float uTime; uniform float uAmp; varying vec2 vWXZ;\n` + sh.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
      vec2 wxz = (modelMatrix * vec4(transformed, 1.0)).xz;
      transformed.y += uAmp * (sin(wxz.x * 0.35 + uTime * 1.1) + sin(wxz.y * 0.5 - uTime * 0.9) * 0.7);
      vWXZ = wxz;`);
    sh.fragmentShader = `uniform float uTime; uniform sampler2D uDepth; uniform vec3 uShallow; uniform vec3 uDeep; uniform vec3 uFoam;
      uniform float uFoamAmt; uniform float uWave; uniform vec4 uArea; uniform float uToon; varying vec2 vWXZ;
      float h21(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float vnoise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
        return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y); }
      ` + sh.fragmentShader
      .replace('#include <color_fragment>', `#include <color_fragment>
        vec2 duv = (vWXZ - uArea.xy) / uArea.zw;
        float depth = texture2D(uDepth, duv).r;
        vec3 wc = mix(uShallow, uDeep, smoothstep(0.0, 0.85, depth));
        float n = vnoise(vWXZ * 0.6 + vec2(uTime * 0.3, uTime * 0.2)) * 0.6 + vnoise(vWXZ * 1.7 - uTime * 0.25) * 0.4;
        float foam;
        if (uToon > 0.5) {
          float band = step(0.55, fract(depth * 9.0 - uTime * 0.35 + n * 0.5)) * (1.0 - smoothstep(0.08, 0.28, depth));
          foam = max(step(depth, 0.035 + n * 0.03), band * 0.9);
        } else {
          foam = (1.0 - smoothstep(0.0, 0.07 + n * 0.08, depth)) * (0.55 + 0.45 * n);
        }
        diffuseColor.rgb = mix(wc, uFoam, clamp(foam * uFoamAmt, 0.0, 1.0));`)
      .replace('#include <normal_fragment_begin>', `#include <normal_fragment_begin>
        if (uWave > 0.0) {
          vec2 p = vWXZ; float t = uTime;
          float dx = 0.0, dz = 0.0;
          dx += cos(p.x * 0.9 + p.y * 0.3 + t * 1.3) * 0.9; dz += cos(p.x * 0.9 + p.y * 0.3 + t * 1.3) * 0.3;
          dx += cos(p.x * -0.4 + p.y * 1.3 + t * 1.7) * -0.4 * 1.0; dz += cos(p.x * -0.4 + p.y * 1.3 + t * 1.7) * 1.3 * 0.7;
          dx += cos(p.x * 2.7 + p.y * 1.9 - t * 2.1) * 2.7 * 0.12; dz += cos(p.x * 2.7 + p.y * 1.9 - t * 2.1) * 1.9 * 0.12;
          dx += (vnoise(p * 3.0 + t) - 0.5) * 1.2; dz += (vnoise(p * 3.0 - t + 7.0) - 0.5) * 1.2;
          vec3 nW = normalize(vec3(-dx * uWave * 0.25, 1.0, -dz * uWave * 0.25));
          normal = normalize((viewMatrix * vec4(nW, 0.0)).xyz);
        }`);
  };
  mat.customProgramCacheKey = () => 'water' + (o.vertexWaves ? 'v' : '') + mat.type;
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(0, WATER_Y, CZ);
  mesh.receiveShadow = Q.shadows && !o.noShadow;
  scene.add(mesh);
  return { mesh, update: t => { U.uTime.value = t; } };
}
