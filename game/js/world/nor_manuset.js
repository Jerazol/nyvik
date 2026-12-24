// Norsk 8. trinn, Akt 2 «Manuset»: today's Nyvik with the town library closed for renovation (a sign, the
// yellow notice and the back-door spot «bibliotek» – the writing club now works down in the archive
// cellar, world/nor_manuset_rom.js), and a hidden layer for the story world of the manuscript «Lykta»:
// Nyvik around 1920 by the shore – a boathouse (naust), an upturned rowboat, a lantern post, fish racks –
// with storm rain, dark sky and a sepia filter. Small and synchronous; one batch per layer.
// API: G.manus = { story(on), storm(k), today, past, spots: { hanna, naust, fjorden, arrive } }
//   (spots «naust» and «fjorden» exist only while the story world is shown; Hanna is a cast member)
//   story(true) hides today's additions and the town's cars and lamps, turns on sepia, storm sky and rain.
import * as THREE from 'three';
import { canvasTex } from './terrain.js';
import { Batcher, Kit, box, cyl, prism } from './kit.js';

const LIB = { x: -5, z: 22, w: 6, d: 5 };
const NAUST = { x: -8.5, z: 30.4, ry: 0 };            // the door faces the fjord (+z)

function sign(lines, bg, fg, w = 384, h = 64) {
  return canvasTex(h, (ctx, cw, ch) => {
    ctx.fillStyle = bg; ctx.fillRect(0, 0, cw, ch);
    ctx.fillStyle = fg; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    lines.forEach(([t, size, y]) => { let n = size; do ctx.font = `bold ${n--}px system-ui, sans-serif`; while (ctx.measureText(t).width > cw - 20 && n > 8); ctx.fillText(t, cw / 2, ch * y); });
  }, { w });
}

export function build(G) {
  const { scene, village, world, preset } = G;
  const ground = (x, z) => world.heightAt(x, z);

  // ---- today: the library sign, the notice and the back door
  const today = new THREE.Group(); scene.add(today);
  {
    const h = LIB, rot = Math.atan2(-h.x, -h.z), c = Math.cos(rot), s = Math.sin(rot);
    const loc = (lx, lz) => ({ x: h.x + lx * c + lz * s, z: h.z - lx * s + lz * c });
    const y = ground(h.x, h.z) - 0.15;
    const p = loc(h.w * 0.12, h.d / 2 + 0.12);
    const board = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 0.62), new THREE.MeshStandardMaterial({ map: sign([['NYVIK BIBLIOTEK', 34, 0.55]], '#2a3a6a', '#f4efe2') }));
    board.position.set(p.x, y + 2.95, p.z); board.rotation.y = rot; today.add(board);
    const q = loc(-h.w * 0.22 - 1.0, h.d / 2 + 0.14);
    const notice = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.62), new THREE.MeshStandardMaterial({ map: sign([['STENGT', 40, 0.24], ['for oppussing', 24, 0.5], ['Opnar før jul!', 22, 0.74], ['Skriveklubben: bakdøra', 16, 0.92]], '#f4d040', '#1a1a1a', 192, 132) }));
    notice.position.set(q.x, y + 1.55, q.z); notice.rotation.y = rot; notice.name = 'stengt'; today.add(notice);
    const door = loc(-h.w * 0.22, h.d / 2 + 1.2);
    village.spots.bibliotek = { id: 'bibliotek', x: door.x, z: door.z, r: 2.6, label: 'Nyvik bibliotek (bakdøra til arkivkjelleren)' };
  }

  // ---- 1920: the shore with the boathouse (hidden until the pupil walks into the story)
  const past = new THREE.Group(); past.visible = false; scene.add(past);
  const pb = new Batcher(), pk = new Kit(pb);
  const M = {
    tar: new THREE.MeshStandardMaterial({ color: 0x4a3426, roughness: 0.95 }), plank: new THREE.MeshStandardMaterial({ color: 0x7a5a3a, roughness: 0.9 }),
    turf: new THREE.MeshStandardMaterial({ color: 0x5a6a3a, roughness: 1 }), stone: new THREE.MeshStandardMaterial({ color: 0x7a766e, roughness: 1, flatShading: true }),
    boat: new THREE.MeshStandardMaterial({ color: 0x5a4a3a, roughness: 0.9 }), rope: new THREE.MeshStandardMaterial({ color: 0xb8a070, roughness: 1 }),
    iron: new THREE.MeshStandardMaterial({ color: 0x2a2a2a, roughness: 0.6, metalness: 0.4 }),
    glow: new THREE.MeshStandardMaterial({ color: 0xffd890, emissive: 0xffb040, emissiveIntensity: 2.2 }),
    fish: new THREE.MeshStandardMaterial({ color: 0x9a9080, roughness: 0.8 }),
  };
  {
    const { x, z, ry } = NAUST, y = ground(x, z) - 0.1;
    pk.push(x, y, z, ry);
    pk.put(box(3.6, 0.5, 5.2), M.stone, 0, 0.25, 0);                                 // a stone foundation
    for (const sx of [-1, 1]) pk.put(box(0.15, 2.0, 5.0), M.tar, sx * 1.72, 1.5, 0);  // tarred plank walls
    pk.put(box(3.6, 2.0, 0.15), M.tar, 0, 1.5, -2.5);
    for (const sx of [-1, 1]) pk.put(box(1.2, 2.0, 0.15), M.tar, sx * 1.2, 1.5, 2.5);    // the front, with a wide door gap
    pk.put(box(1.2, 1.9, 0.08), M.plank, 0, 1.45, 2.56, 0.08);                        // the door, a little open
    const roof = prism(3.9, 1.3, 5.6);
    pk.put(roof, M.turf, 0, 2.5, 0);
    pk.put(box(0.12, 0.12, 5.6), M.plank, 0, 3.82, 0);
    // a slipway of logs down to the water
    for (let k = 0; k < 4; k++) pk.put(cyl(0.12, 0.12, 2.0, 6), M.plank, 0, 0.12, 3.4 + k * 0.9, 0, 0, Math.PI / 2);
    pk.pop();
    world.addBoxCollider(x, z, 3.8, 5.4, ry);
    // an upturned rowboat on trestles beside the boathouse
    pk.push(x + 3.4, ground(x + 3.4, z + 0.6), z + 0.6, 0.3);
    for (const dz of [-1, 1]) pk.put(box(1.1, 0.5, 0.12), M.plank, 0, 0.25, dz);
    pk.put(new THREE.SphereGeometry(1, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), M.boat, 0, 0.55, 0, 0, Math.PI, 0, 0.6, 0.35, 1.9);
    pk.pop();
    world.addBoxCollider(x + 3.4, z + 0.6, 1.4, 3.8, 0.3);
    // fish racks (hjell) behind it
    pk.push(x - 0.5, ground(x - 0.5, z - 5), z - 5, 0.1);
    for (const sx of [-2, 0, 2]) pk.put(cyl(0.06, 0.06, 2.2, 5), M.plank, sx, 1.1, 0);
    pk.put(cyl(0.05, 0.05, 4.4, 5), M.plank, 0, 2.0, 0, 0, 0, Math.PI / 2);
    for (let k = 0; k < 9; k++) pk.put(box(0.12, 0.6, 0.05), M.fish, -1.8 + k * 0.45, 1.65, 0.05 * (k % 2));
    pk.pop();
    // the lantern post on the point, where Hanna waits
    const lx = x + 4.2, lz = z + 2.6, ly = ground(lx, lz);
    pk.put(cyl(0.07, 0.09, 1.6, 6), M.plank, lx, ly + 0.8, lz);
    pk.put(box(0.6, 0.06, 0.06), M.plank, lx + 0.25, ly + 1.55, lz);
    for (let k = 0; k < 6; k++) { const a = k / 6 * Math.PI * 2; pk.put(new THREE.DodecahedronGeometry(0.35 + (k % 3) * 0.12), M.stone, lx + Math.cos(a) * 1.4, ly + 0.1, lz + 0.5 + Math.sin(a) * 1.1); }
    pb.flush(past, preset.shadows);
    // the lantern itself: a small glowing box that sways in the wind, and its light
    const lantern = new THREE.Group(); lantern.position.set(lx + 0.5, ly + 1.5, lz); past.add(lantern);
    const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.24, 0.16), M.glow); lamp.position.y = -0.18; lantern.add(lamp);
    const cap = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.1, 4), M.iron); cap.position.y = -0.03; cap.rotation.y = Math.PI / 4; lantern.add(cap);
    const light = new THREE.PointLight(0xffc070, 6, 9, 1.6); light.position.y = -0.2; lantern.add(light);
    // a faint light far out on the fjord: the father's boat
    const far = new THREE.Mesh(new THREE.SphereGeometry(0.18, 8, 6), M.glow); far.position.set(10, world.WATER_Y + 0.6, 70); past.add(far);
    G._manusLantern = { lantern, far, light };
  }
  // the rain (line streaks around the player), as in the camp storm of Act I
  const nRain = preset.grass > 0 ? 1200 : 500;
  const rainPos = new Float32Array(nRain * 6);
  const rainGeo = new THREE.BufferGeometry(); rainGeo.setAttribute('position', new THREE.BufferAttribute(rainPos, 3));
  const rain = new THREE.LineSegments(rainGeo, new THREE.LineBasicMaterial({ color: 0xaab8c8, transparent: true, opacity: 0.45 }));
  rain.frustumCulled = false; rain.visible = false; scene.add(rain);
  let seed = 11; const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  const drops = Array.from({ length: nRain }, () => ({ x: (rnd() - 0.5) * 40, y: rnd() * 18, z: (rnd() - 0.5) * 40, v: 14 + rnd() * 6 }));
  let storm = 0;

  // hook into the town's update (no other per-frame hook for addons)
  const baseUpdate = village.update;
  village.update = (dt, t, playerPos) => {
    baseUpdate(dt, t, playerPos);
    if (!past.visible) return;
    if (keep && physSky()) scene.environment = null;            // the sky's time change rebuilds it a frame later
    const L = G._manusLantern;
    L.lantern.rotation.z = Math.sin(t * 2.3) * 0.25 * (0.3 + storm); L.lantern.rotation.x = Math.sin(t * 1.7) * 0.1;
    L.light.intensity = 5 + Math.sin(t * 13) * 0.8 + Math.sin(t * 5.1) * 0.6;
    L.far.visible = Math.sin(t * 1.3) > -0.6;                       // it comes and goes behind the waves
    if (rain.visible) {
      const wind = 2.5 * storm;
      for (let i = 0; i < nRain; i++) {
        const d = drops[i];
        d.y -= d.v * dt; d.x += wind * dt;
        if (d.y < -1) { d.y = 16 + rnd() * 3; d.x = (rnd() - 0.5) * 40; d.z = (rnd() - 0.5) * 40; }
        const px = playerPos.x + d.x, pz = playerPos.z + d.z;
        rainPos.set([px, playerPos.y + d.y, pz, px - wind * 0.04, playerPos.y + d.y + 0.5, pz], i * 6);
      }
      rainGeo.attributes.position.needsUpdate = true;
    }
  };

  const spot = (id, x, z, r, label) => { village.spots[id] = { id, x, z, r, label }; };
  const S = {
    hanna: { x: NAUST.x + 5.0, z: NAUST.z + 1.6 }, naust: { x: NAUST.x + 0.2, z: NAUST.z + 4.0 },
    fjorden: { x: NAUST.x + 8.5, z: NAUST.z + 3.6 }, arrive: { x: NAUST.x + 6.0, z: NAUST.z - 4.5 },
  };
  let fogBase = null, keep = null;
  // Middels/Høy use the physical Sky shader, which stays bright whatever the time of day: hide it in the
  // story world and use a dark storm background and a lower exposure instead (restored on the way out).
  const physSky = () => scene.children.find(o => o.material?.uniforms?.turbidity);
  const darken = on => {
    const sky = physSky();
    if (on && !keep) {
      keep = { bg: scene.background, env: scene.environment, exp: G.renderer.toneMappingExposure, sky: sky?.visible };
      if (sky) { sky.visible = false; scene.background = new THREE.Color(0x3a424c); scene.environment = null; G.renderer.toneMappingExposure = keep.exp * 0.8; }
    } else if (!on && keep) {
      if (sky) { sky.visible = keep.sky; scene.background = keep.bg; scene.environment = keep.env; G.renderer.toneMappingExposure = keep.exp; }
      keep = null;
    }
  };
  G.manus = {
    today, past, spots: S,
    story(on) {
      past.visible = on; today.visible = !on; rain.visible = on;
      if (village.modern) village.modern.visible = !on;
      document.body.classList.toggle('past1945', on);           // the sepia filter from samfunnsfag (game.html)
      if (on) {
        fogBase ??= scene.fog?.density;
        if (scene.fog) scene.fog.density = Math.max(fogBase ?? 0, 0.045);
        G.sky.setTime('storm', 0.01); darken(true);
        spot('naust', S.naust.x, S.naust.z, 2.4, 'Naustet');
        spot('fjorden', S.fjorden.x, S.fjorden.z, 2.6, 'Fjorden i stormen');
      } else {
        if (scene.fog && fogBase != null) scene.fog.density = fogBase;
        G.sky.setTime('dag', 0.01); darken(false);
        for (const id of ['naust', 'fjorden']) delete village.spots[id];
      }
      storm = on ? 1 : 0;
    },
    storm(k) { storm = k; },
  };
}
