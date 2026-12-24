// Sky, sun and time of day. «simple» uses a gradient texture (cheap);
// «physical» lazy-loads the Sky shader and builds an environment map from it.
import * as THREE from 'three';
import { canvasTex } from './terrain.js';

const TIMES = {
  dag:   { elev: 32, az: 35, sun: 0xfff0d8, sunI: 2.3, hemi: 0.35, top: '#6f9fd0', mid: '#a9c3da', fog: 0xb4c6d2, evening: 0 },
  storm: { elev: 14, az: 250, sun: 0x9aa4b0, sunI: 0.6, hemi: 0.34, top: '#2a323c', mid: '#4a525c', fog: 0x4a525a, evening: 0.7 },
  kveld: { elev: 4,  az: 280, sun: 0xff9a5a, sunI: 1.65, hemi: 0.26, top: '#2c3a6a', mid: '#e0915a', fog: 0x8a7a80, evening: 1 },
};

const FILL = 8;

export async function buildSky(scene, renderer, preset) {
  const hemi = new THREE.HemisphereLight(0xc8dcff, 0x4a4630, 0.45);
  const sun = new THREE.DirectionalLight(0xffeccc, 3);
  sun.castShadow = preset.shadows;
  if (preset.shadows) {
    sun.shadow.mapSize.set(preset.shadowSize, preset.shadowSize);
    Object.assign(sun.shadow.camera, { left: -35, right: 35, top: 35, bottom: -35, near: 1, far: 200 });
    sun.shadow.bias = -0.0005; sun.shadow.normalBias = 0.04;
  }
  scene.add(hemi, sun, sun.target);
  const fog = scene.fog = new THREE.FogExp2(0xb0c2cf, preset.fog);

  let sky = null;
  if (preset.sky === 'physical') {
    const { Sky } = await import('three/addons/objects/Sky.js');
    sky = new Sky(); sky.scale.setScalar(3000);
    const u = sky.material.uniforms;
    u.turbidity.value = 5; u.rayleigh.value = 1.4; u.mieCoefficient.value = 0.004; u.mieDirectionalG.value = 0.82;
    scene.add(sky);
  }
  // «simple» (Lav) has no environment map, so everything facing away from the sun would be almost black.
  // A stronger sky light with a paler ground side stands in for it, at no cost per frame.
  const fill = sky ? 1 : FILL;
  if (!sky) hemi.groundColor.set(0x9a9a88);
  const pmrem = sky ? new THREE.PMREMGenerator(renderer) : null;
  let envRT = null, inside = false;
  const sunDir = new THREE.Vector3();
  let gradTex = null;

  function apply(t, rebuildEnv) {
    sunDir.setFromSphericalCoords(1, THREE.MathUtils.degToRad(90 - t.elev), THREE.MathUtils.degToRad(t.az));
    sun.color.set(t.sun); sun.intensity = t.sunI; hemi.intensity = t.hemi * fill;
    fog.color.set(t.fog);
    if (sky) {
      sky.material.uniforms.sunPosition.value.copy(sunDir);
      if (rebuildEnv) {
        const s = new THREE.Scene(); scene.remove(sky); s.add(sky);
        envRT?.dispose(); envRT = pmrem.fromScene(s);
        if (!inside) scene.environment = envRT.texture;
        scene.add(sky);
      }
    } else {
      gradTex?.dispose();
      gradTex = canvasTex(256, (ctx, w, h) => {
        const g = ctx.createLinearGradient(0, 0, 0, h);
        g.addColorStop(0, t.top); g.addColorStop(0.5, t.mid); g.addColorStop(1, '#' + new THREE.Color(t.fog).getHexString());
        ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
      }, { w: 4 });
      gradTex.mapping = THREE.EquirectangularReflectionMapping;
      scene.background = gradTex;
    }
  }

  let current = 'dag', anim = null;
  apply(TIMES.dag, true);

  return {
    sun, sunDir,
    get time() { return current; },
    // Inside a building: the outdoor sun, sky light and environment are switched off.
    indoor(on) {
      sun.visible = hemi.visible = !on;
      renderer.toneMappingExposure = on ? 0.95 : 0.8;      // rooms are lit by lamps tuned for the brighter setting
      // may be called several times in a row (from one room straight into another), so nothing is read back from the scene
      inside = on;
      scene.environment = on ? null : envRT?.texture ?? null;
      scene.fog = on ? null : fog;
    },
    setTime(name, seconds = 4) {
      if (name === current) return;
      const from = { ...TIMES[current] }, to = TIMES[name];
      current = name; anim = { from, to, t: 0, d: seconds };
    },
    update(dt, playerPos, village) {
      if (anim) {
        anim.t = Math.min(1, anim.t + dt / anim.d);
        const k = anim.t, f = anim.from, to = anim.to, L = (a, b) => a + (b - a) * k;
        const mixC = (a, b) => '#' + new THREE.Color(a).lerp(new THREE.Color(b), k).getHexString();
        const az = f.az + ((((to.az - f.az) % 360) + 540) % 360 - 180) * k;
        const t = { elev: L(f.elev, to.elev), az, sun: mixC(f.sun, to.sun), sunI: L(f.sunI, to.sunI), hemi: L(f.hemi, to.hemi),
          top: mixC(f.top, to.top), mid: mixC(f.mid, to.mid), fog: mixC(f.fog, to.fog) };
        apply(t, k >= 1);
        village?.setEvening(L(f.evening, to.evening));
        if (k >= 1) anim = null;
      }
      sun.position.copy(playerPos).addScaledVector(sunDir, 100);
      sun.target.position.copy(playerPos);
    },
  };
}
