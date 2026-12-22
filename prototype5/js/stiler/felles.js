// Shared pieces for the styles: a material set, canvas textures, sun + sky, and screen-space outlines.
import * as THREE from 'three';
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import { canvasTex } from '../terrain.js';

// materials by kind, made on first use. defs: kind -> options; make(options, kind) -> material
export function materialSet(defs, make) {
  const cache = new Map();
  const fn = (kind, color) => {
    const key = kind + (color ?? '');
    if (!cache.has(key)) {
      const d = { ...(defs[kind] ?? defs.default), ...(color !== undefined ? { color } : {}) };
      const m = make(d, kind);
      m.userData.kind = d.outline === false ? 'none' : undefined;
      if (d.noShadow) m.userData.noShadow = true;
      cache.set(key, m);
    }
    return cache.get(key);
  };
  return fn;
}

// ---------------------------------------------------------------- textures (r: 0 simple, 1 detailed)
const noise = (ctx, w, h, n, a, size = 2) => {
  for (let i = 0; i < n; i++) { const v = Math.random() * 255 | 0; ctx.fillStyle = `rgba(${v},${v},${v},${a})`; ctx.fillRect(Math.random() * w, Math.random() * h, size, size); }
};
export const TEX = {
  // grain runs along v (the length of a cylinder log)
  wood: (base = '#7a5a3c', size = 256, repeat = 1) => canvasTex(size, (ctx, w, h) => {
    ctx.fillStyle = base; ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 90; i++) {
      const x = Math.random() * w, l = Math.random() < 0.5 ? 'rgba(30,18,8,' : 'rgba(255,230,190,';
      ctx.strokeStyle = l + (0.05 + Math.random() * 0.12) + ')'; ctx.lineWidth = 0.5 + Math.random() * 2.5;
      ctx.beginPath(); ctx.moveTo(x, 0);
      for (let y = 0; y <= h; y += 16) ctx.lineTo(x + Math.sin(y * 0.05 + i) * 2, y);
      ctx.stroke();
    }
    for (let i = 0; i < 3; i++) {                     // knots
      const x = Math.random() * w, y = Math.random() * h;
      const g = ctx.createRadialGradient(x, y, 1, x, y, 7); g.addColorStop(0, 'rgba(40,24,10,.8)'); g.addColorStop(1, 'rgba(40,24,10,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(x, y, 5, 9, 0, 0, 6.3); ctx.fill();
    }
    noise(ctx, w, h, 1500, 0.06);
  }, { repeat }),
  planks: (base = '#8a6a48') => canvasTex(256, (ctx, w, h) => {
    ctx.fillStyle = base; ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 70; i++) { ctx.fillStyle = `rgba(40,24,10,${Math.random() * 0.12})`; ctx.fillRect(Math.random() * w, 0, 1 + Math.random() * 2, h); }
    noise(ctx, w, h, 1200, 0.06);
  }),
  stone: (base = '#77736c') => canvasTex(256, (ctx, w, h) => {
    ctx.fillStyle = base; ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 40; i++) {
      const v = 70 + Math.random() * 80 | 0; ctx.fillStyle = `rgba(${v},${v - 4},${v - 10},.35)`;
      ctx.beginPath(); ctx.ellipse(Math.random() * w, Math.random() * h, 10 + Math.random() * 30, 8 + Math.random() * 20, Math.random() * 3, 0, 6.3); ctx.fill();
    }
    for (let i = 0; i < 30; i++) { ctx.fillStyle = `rgba(60,90,40,${Math.random() * 0.2})`; ctx.beginPath(); ctx.arc(Math.random() * w, Math.random() * h, 4 + Math.random() * 10, 0, 6.3); ctx.fill(); } // moss
    noise(ctx, w, h, 4000, 0.1);
  }),
  turf: (base = '#4f6a2c') => canvasTex(256, (ctx, w, h) => {
    ctx.fillStyle = base; ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 2500; i++) {
      const hue = 70 + Math.random() * 30, l = 18 + Math.random() * 25;
      ctx.strokeStyle = `hsla(${hue},45%,${l}%,.7)`; ctx.lineWidth = 1;
      const x = Math.random() * w, y = Math.random() * h; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + (Math.random() - 0.5) * 4, y - 4 - Math.random() * 6); ctx.stroke();
    }
  }, { repeat: 2 }),
  birch: () => canvasTex(256, (ctx, w, h) => {
    ctx.fillStyle = '#e8e4dc'; ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 60; i++) {
      ctx.fillStyle = `rgba(20,20,20,${0.5 + Math.random() * 0.5})`;
      const y = Math.random() * h, x = Math.random() * w, l = 6 + Math.random() * 40;
      ctx.fillRect(x, y, l, 1.5 + Math.random() * 3);
    }
    for (let i = 0; i < 300; i++) { ctx.fillStyle = 'rgba(120,110,100,.25)'; ctx.fillRect(Math.random() * w, Math.random() * h, 3, 1); }
  }),
  ground: () => canvasTex(256, (ctx, s) => {
    ctx.fillStyle = '#d6d6d6'; ctx.fillRect(0, 0, s, s);
    for (let i = 0; i < 2600; i++) {
      const v = 150 + Math.random() * 105 | 0; ctx.fillStyle = `rgb(${v},${v},${v})`;
      ctx.fillRect(Math.random() * s, Math.random() * s, 1 + Math.random() * 1.5, 2 + Math.random() * 5);
    }
  }, { repeat: 80 }),
  cloth: (kind = 'weave') => canvasTex(128, (ctx, w, h) => {
    ctx.fillStyle = '#d8d8d8'; ctx.fillRect(0, 0, w, h);
    if (kind === 'knit') {
      for (let y = 0; y < h; y += 6) for (let x = 0; x < w; x += 6) { ctx.fillStyle = `rgba(0,0,0,${0.06 + Math.random() * 0.06})`; ctx.beginPath(); ctx.ellipse(x + 1.5, y + 3, 1.6, 2.8, 0.5, 0, 6.3); ctx.ellipse(x + 4.5, y + 3, 1.6, 2.8, -0.5, 0, 6.3); ctx.fill(); }
    } else {
      for (let y = 0; y < h; y += 2) { ctx.fillStyle = `rgba(0,0,0,${0.04 + Math.random() * 0.05})`; ctx.fillRect(0, y, w, 1); }
      for (let x = 0; x < w; x += 2) { ctx.fillStyle = `rgba(255,255,255,${0.03 + Math.random() * 0.05})`; ctx.fillRect(x, 0, 1, h); }
    }
    noise(ctx, w, h, 300, 0.05);
  }, { repeat: 4 }),
  grassTuft: (sat = 35, light = 1) => canvasTex(128, (ctx, s) => {
    for (let i = 0; i < 20; i++) {
      const x0 = 10 + Math.random() * (s - 20), lean = (Math.random() - 0.5) * 50, h = s * (0.45 + Math.random() * 0.55), w = 3 + Math.random() * 4;
      const g = ctx.createLinearGradient(0, s, 0, s - h);
      const hue = 70 + Math.random() * 26, l = (22 + Math.random() * 14) * light;
      g.addColorStop(0, `hsl(${hue},${sat}%,${l * 0.55}%)`); g.addColorStop(1, `hsl(${hue - 6},${sat + 5}%,${l + 14}%)`);
      ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x0 - w, s);
      ctx.quadraticCurveTo(x0 + lean * 0.3, s - h * 0.6, x0 + lean, s - h);
      ctx.quadraticCurveTo(x0 + lean * 0.3 + w * 0.5, s - h * 0.6, x0 + w, s); ctx.fill();
    }
  }),
};

// ---------------------------------------------------------------- sun and sky
// sky: 'physical' (Sky shader + environment map) or 'gradient' ({ top, mid, bottom })
export async function sunAndSky({ renderer, scene, Q, sky = 'physical', elev = 30, az = 35, sunColor = 0xfff0d8, sunI = 3,
  hemi = [0xc8dcff, 0x4a4630, 0.5], fog = [0xb0c2cf, 0.006], grad, turbidity = 5, rayleigh = 1.4, shadowBox = 38, envIntensity = 1 }) {
  const h = new THREE.HemisphereLight(...hemi);
  const sun = new THREE.DirectionalLight(sunColor, sunI);
  sun.castShadow = Q.shadows;
  if (Q.shadows) {
    sun.shadow.mapSize.set(Q.shadowSize, Q.shadowSize);
    Object.assign(sun.shadow.camera, { left: -shadowBox, right: shadowBox, top: shadowBox, bottom: -shadowBox, near: 1, far: 220 });
    sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.03; sun.shadow.radius = 3;
  }
  scene.add(h, sun, sun.target);
  if (fog) scene.fog = new THREE.FogExp2(fog[0], fog[1]);
  const dir = new THREE.Vector3().setFromSphericalCoords(1, THREE.MathUtils.degToRad(90 - elev), THREE.MathUtils.degToRad(az));
  if (sky === 'physical') {
    const { Sky } = await import('three/addons/objects/Sky.js');
    const s = new Sky(); s.scale.setScalar(2000);
    const u = s.material.uniforms;
    u.turbidity.value = turbidity; u.rayleigh.value = rayleigh; u.mieCoefficient.value = 0.004; u.mieDirectionalG.value = 0.82;
    u.sunPosition.value.copy(dir);
    const pm = new THREE.PMREMGenerator(renderer), tmp = new THREE.Scene(); tmp.add(s);
    const rt = pm.fromScene(tmp); scene.environment = rt.texture;
    scene.add(s);
    if ('environmentIntensity' in scene) scene.environmentIntensity = envIntensity;
  } else if (grad) {
    scene.background = canvasTex(256, (ctx, w, hh) => {
      const g = ctx.createLinearGradient(0, 0, 0, hh);
      g.addColorStop(0, grad.top); g.addColorStop(0.47, grad.mid); g.addColorStop(0.52, grad.bottom ?? grad.mid); g.addColorStop(1, grad.bottom ?? grad.mid);
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, hh);
    }, { w: 4 });
    scene.background.mapping = THREE.EquirectangularReflectionMapping;
    if (grad.env) scene.environment = scene.background;
  }
  return {
    sun, hemi: h, dir,
    follow(p) { sun.position.copy(p).addScaledVector(dir, 100); sun.target.position.copy(p); },
  };
}

// ---------------------------------------------------------------- outlines (inverted hull, constant-ish width on screen)
export function outliner({ color = 0x1a1420, px = 2.2, fogRef }) {
  const U = { uColor: { value: new THREE.Color(color) }, uPx: { value: px }, uRes: { value: new THREE.Vector2(innerWidth, innerHeight) },
    uFogColor: { value: new THREE.Color(0xffffff) }, uFogD: { value: 0 } };
  addEventListener('resize', () => U.uRes.value.set(innerWidth, innerHeight));
  const mat = (scale) => new THREE.ShaderMaterial({
    uniforms: { ...U, uScale: { value: scale } }, side: THREE.BackSide,
    vertexShader: `uniform float uPx; uniform vec2 uRes; uniform float uScale; varying float vDist;
      #include <common>
      #ifdef USE_INSTANCING
      #endif
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vec4 clip = projectionMatrix * mv;
        vec3 n = normalize(normalMatrix * normal);
        vec2 dir = normalize((projectionMatrix * vec4(n, 0.0)).xy + 1e-5);
        float w = uPx * uScale * clamp(10.0 / clip.w, 0.3, 1.0);
        clip.xy += dir * w * 2.0 / uRes * clip.w;
        clip.z += 0.00002 * clip.w;
        vDist = -mv.z;
        gl_Position = clip;
      }`,
    fragmentShader: `uniform vec3 uColor; uniform vec3 uFogColor; uniform float uFogD; varying float vDist;
      void main() {
        float f = 1.0 - exp(-uFogD * uFogD * vDist * vDist);
        gl_FragColor = vec4(mix(uColor, uFogColor, clamp(f, 0.0, 1.0)), 1.0);
        #include <colorspace_fragment>
      }`,
  });
  const mats = { world: mat(1), tree: mat(0.9), person: mat(0.75) };
  const hullCache = new Map();
  function hullGeo(geo) {
    if (hullCache.has(geo)) return hullCache.get(geo);
    const g = new THREE.BufferGeometry(); g.setAttribute('position', geo.attributes.position.clone());
    if (geo.index) g.setIndex(geo.index.clone());
    const m = mergeVertices(g, 1e-3); m.computeVertexNormals();
    hullCache.set(geo, m); return m;
  }
  return {
    sync(scene) { if (scene.fog) { U.uFogColor.value.copy(scene.fog.color); U.uFogD.value = scene.fog.density; } },
    decorate(mesh, kind = 'world') {
      if (kind === 'none' || mesh.material?.userData?.kind === 'none' || mesh.userData.noOutline) return;
      const h = new THREE.Mesh(hullGeo(mesh.geometry), mats[kind] ?? mats.world);
      h.castShadow = false; h.receiveShadow = false; h.raycast = () => {};
      h.matrixAutoUpdate = true;
      mesh.add(h);
    },
  };
}

// a 3- or 4-step gradient map for MeshToonMaterial
export function toonRamp(steps = [0.35, 0.7, 1.0]) {
  const d = new Uint8Array(steps.length * 4);
  steps.forEach((v, i) => { d[i * 4] = d[i * 4 + 1] = d[i * 4 + 2] = v * 255; d[i * 4 + 3] = 255; });
  const t = new THREE.DataTexture(d, steps.length, 1); t.minFilter = t.magFilter = THREE.NearestFilter; t.needsUpdate = true;
  return t;
}
