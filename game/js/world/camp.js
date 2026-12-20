// Act I «Flokken»: the camp by the fjord, long before Nyvik was a village.
// Lavvos and a turf hut around a fire, a drying rack, a half-built boat, Siri's herbs,
// the big stone that later becomes the law stone, the log for the shelter, nine memory
// shards – and a storm (rain + darker fog). Static pieces are batched like the village.
import * as THREE from 'three';
import { canvasTex, rand } from './terrain.js';
import { Batcher, Kit, box, cyl } from './kit.js';

// Where the memory shards lie (Act I, quest 2)
export const SHARDS = {
  familie: [-15, 12], venner: [7, 15], sprak: [-2, 24], kultur: [-17, -5], interesser: [21, 9],
  livssyn: [13, -15], hjemsted: [4, 30], erfaringer: [-21, 17], digitalt: [23, -7],
};
export const SHELTER = { x: 0, z: -6 };
export const LOG = { x: 17, z: -20 };

export function buildCamp(scene, world, preset) {
  const { heightAt, addCollider, addBoxCollider } = world;
  const batch = new Batcher(), kit = new Kit(batch);
  const std = o => new THREE.MeshStandardMaterial({ roughness: 0.9, ...o });
  const ground = (x, z) => heightAt(x, z);
  const spots = {};
  const spot = (id, x, z, r, label) => { spots[id] = { id, x, z, r, label }; world.addClear(x, z, r + 1); };
  world.addClear(-8.5, 31, 3);   // Gyda's place by the shore

  const hideTex = canvasTex(128, (ctx, w, h) => {
    ctx.fillStyle = '#a88a64'; ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 500; i++) { const v = Math.random() * 30 - 15; ctx.fillStyle = `rgba(${120 + v | 0},${95 + v | 0},${65 + v | 0},.35)`; ctx.fillRect(Math.random() * w, Math.random() * h, 3, 2); }
    ctx.strokeStyle = 'rgba(70,50,30,.6)'; ctx.lineWidth = 1.5; ctx.setLineDash([3, 3]);
    for (const x of [32, 75, 110]) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + 6, h); ctx.stroke(); }
    ctx.beginPath(); ctx.moveTo(0, 70); ctx.lineTo(w, 64); ctx.stroke();
  }, { repeat: 1 });
  const M = {
    hide: std({ map: hideTex, side: THREE.DoubleSide }), hideDark: std({ color: 0x6a5238, side: THREE.DoubleSide }),
    pole: std({ color: 0x7a5c3c }), dark: std({ color: 0x3a2a1c }), turf: std({ color: 0x4f5e2c, flatShading: true, roughness: 1 }),
    stone: std({ color: 0x5f5b56, flatShading: true }), spruce: std({ color: 0x2c4a26, flatShading: true }),
    fish: std({ color: 0xa8b4c0, metalness: 0.4, roughness: 0.4 }), herb: std({ color: 0x6a7a3a, flatShading: true }),
    flower: std({ color: 0xb89ad0 }), basket: std({ color: 0xb08a50 }), flint: std({ color: 0x3a3a40, flatShading: true, roughness: 0.4 }),
    ember: new THREE.MeshStandardMaterial({ color: 0xff7a2a, emissive: 0xff5a10, emissiveIntensity: 2.5 }),
    bark: std({ color: 0x5a4433 }),
  };

  // --- lavvo: a cone of hides over long poles (door faces the fire) ---
  function lavvo(x, z, r = 2.2, h = 3.4) {
    const y = ground(x, z), rot = Math.atan2(-x, -z);
    kit.push(x, y, z, rot);
    kit.put(new THREE.ConeGeometry(r, h, 12, 1, true), M.hide, 0, h / 2, 0);
    for (let i = 0; i < 7; i++) {
      const a = i / 7 * Math.PI * 2 + 0.2, len = h + 0.9;
      kit.put(cyl(0.035, 0.05, len, 5), M.pole, Math.cos(a) * r * 0.32, len / 2 - 0.05, Math.sin(a) * r * 0.32, 0, 0, 0);
      kit.put(cyl(0.035, 0.035, 0.9, 5), M.pole, Math.cos(a) * 0.12, h + 0.3, Math.sin(a) * 0.12, 0, Math.cos(a) * 0.35, Math.sin(a) * -0.35);
    }
    kit.put(new THREE.PlaneGeometry(0.9, 1.4), M.hideDark, 0, 0.7, r * 0.62, 0, -0.35);   // door opening
    kit.pop();
    addCollider(x, z, r * 0.9);
  }
  lavvo(-10, -3); lavvo(10, -5, 2.4, 3.6); lavvo(-8, 10, 2.0, 3.1); lavvo(12, 5);

  // --- gamme: a turf hut ---
  {
    const x = -18, z = 6, y = ground(x, z), rot = Math.atan2(-x, -z);
    kit.push(x, y - 0.2, z, rot);
    kit.put(new THREE.SphereGeometry(2.6, 12, 6, 0, Math.PI * 2, 0, Math.PI / 2), M.turf, 0, 0, 0, 0, 0, 0, 1, 0.75, 1);
    kit.put(box(1.0, 1.5, 0.6), M.dark, 0, 0.75, 2.3);
    kit.put(box(1.3, 0.2, 0.8), M.pole, 0, 1.55, 2.35);
    kit.put(cyl(0.12, 0.15, 0.6, 6), M.stone, 0.6, 2.0, -0.2);                          // smoke hole
    kit.pop();
    addCollider(x, z, 2.5);
  }

  // --- fire pit with stones and log seats ---
  {
    const y = ground(0, 0);
    for (let i = 0; i < 11; i++) { const a = i / 11 * Math.PI * 2; kit.put(new THREE.IcosahedronGeometry(0.24, 0), M.stone, Math.cos(a) * 1.0, y + 0.1, Math.sin(a) * 1.0); }
    for (let i = 0; i < 6; i++) kit.put(cyl(0.08, 0.11, 1.4, 6), M.dark, 0, y + 0.35, 0, i * Math.PI / 3, Math.PI / 2 - 0.5);
    kit.put(box(0.6, 0.08, 0.6), M.ember, 0, y + 0.1, 0);
    addCollider(0, 0, 1.2);
    for (const a of [0.3, 1.5, 2.6, 3.7, 5.0]) {
      const x = Math.cos(a) * 3.6, z = Math.sin(a) * 3.6;
      kit.put(cyl(0.24, 0.26, 2.0, 8), M.bark, x, ground(x, z) + 0.22, z, Math.PI / 2 - a, 0, Math.PI / 2);
      addCollider(x, z, 0.5);
    }
    spot('fire', 0, 0, 3.2, 'Bålet');
  }

  // --- drying rack (hjell) with fish, by the shore ---
  {
    const x = 7, z = 27, y = ground(x, z);
    for (const s of [-1.6, 1.6]) for (const t of [-1, 1]) kit.put(cyl(0.05, 0.06, 2.4, 5), M.pole, x + s + t * 0.3, y + 1.1, z, 0, 0, t * 0.25);
    kit.put(cyl(0.05, 0.05, 3.6, 5), M.pole, x, y + 2.1, z, 0, 0, Math.PI / 2);
    for (let i = 0; i < 9; i++) kit.put(new THREE.SphereGeometry(0.09, 8, 6), M.fish, x - 1.4 + i * 0.35, y + 1.75, z, 0, 0, 0, 0.9, 3, 0.6);
    addBoxCollider(x, z, 3.8, 0.6, 0);
    spot('hjell', x, z + 1.2, 2.6, 'Fiskehjellen');
  }
  // --- a dugout canoe on the beach ---
  {
    const x = 1.5, z = 33, y = Math.max(ground(x, z), world.WATER_Y + 0.05);
    kit.push(x, y + 0.12, z, 0.3);
    kit.put(new THREE.CylinderGeometry(0.45, 0.45, 4.6, 10, 1, false, Math.PI / 2, Math.PI), M.pole, 0, 0, 0, 0, Math.PI / 2, 0, 1, 1, 0.6);
    kit.pop();
  }
  // --- Amir's half-built boat ---
  {
    const x = 15, z = 17, y = ground(x, z), rot = 0.9;
    kit.push(x, y, z, rot);
    kit.put(box(0.2, 0.25, 5), M.pole, 0, 0.3, 0);                                         // keel
    for (let i = 0; i < 6; i++) kit.put(new THREE.TorusGeometry(0.75, 0.05, 5, 10, Math.PI), M.pole, 0, 0.95, -1.9 + i * 0.75, 0, 0, Math.PI);
    kit.put(box(0.15, 0.15, 4.4), M.pole, 0.7, 0.95, 0); kit.put(box(0.15, 0.15, 4.4), M.pole, -0.7, 0.95, 0);
    for (let i = 0; i < 12; i++) kit.put(box(0.12, 0.03, 0.06), M.pole, (rand() - 0.5) * 3, 0.02, (rand() - 0.5) * 4, rand() * 3);
    kit.pop();
    addBoxCollider(x, z, 1.8, 5.2, rot);
    spot('baat', x + 1.6, z - 1.4, 2.6, 'Båten til Amir');
  }
  // --- Siri's herbs: a drying rack with bundles and baskets ---
  {
    const x = -20, z = -11, y = ground(x, z);
    for (const s of [-1, 1]) kit.put(cyl(0.05, 0.06, 1.9, 5), M.pole, x + s * 1.1, y + 0.95, z);
    kit.put(cyl(0.04, 0.04, 2.4, 5), M.pole, x, y + 1.8, z, 0, 0, Math.PI / 2);
    for (let i = 0; i < 6; i++) kit.put(new THREE.ConeGeometry(0.12, 0.5, 6), i % 2 ? M.herb : M.flower, x - 0.9 + i * 0.36, y + 1.5, z);
    for (const [bx, bz] of [[0.6, 0.9], [-0.5, 1.1]]) kit.put(new THREE.CylinderGeometry(0.3, 0.22, 0.3, 10), M.basket, x + bx, y + 0.15, z + bz);
    addBoxCollider(x, z, 2.6, 0.5, 0);
    spot('urter', x, z + 1.6, 2.4, 'Urtene til Siri');
  }
  // --- Tor's flint workplace ---
  {
    const x = -5, z = 14, y = ground(x, z);
    kit.put(box(1.2, 0.35, 0.9), M.stone, x, y + 0.15, z, 0.3);
    for (let i = 0; i < 10; i++) kit.put(new THREE.TetrahedronGeometry(0.07), M.flint, x + (rand() - 0.5) * 1.6, y + 0.04, z + (rand() - 0.5) * 1.4, rand() * 3, rand() * 3);
    addCollider(x, z, 0.7);
  }
  // --- Gyda's rock by the shore ---
  {
    const x = -9.5, z = 31.5, y = ground(x, z);
    kit.put(new THREE.IcosahedronGeometry(1.0, 0), M.stone, x, y + 0.2, z, 0.5, 0, 0, 1.3, 0.6, 1);
    addCollider(x, z, 1.1);
  }

  batch.flush(scene, preset.shadows);

  // --- the big stone (later the law stone). Own material: runes are carved at the end of the act ---
  const stoneTex = (runes) => canvasTex(128, (ctx, w, h) => {
    ctx.fillStyle = '#86827a'; ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 900; i++) { const v = 100 + Math.random() * 60 | 0; ctx.fillStyle = `rgb(${v},${v},${v - 6})`; ctx.fillRect(Math.random() * w, Math.random() * h, 2, 2); }
    if (!runes) return;
    ctx.strokeStyle = '#3a3630'; ctx.lineWidth = 2.5;
    for (let row = 0; row < 3; row++) for (let i = 0; i < 6; i++) {
      const cx = 14 + i * 18, cy = 30 + row * 26;
      ctx.beginPath(); ctx.moveTo(cx, cy - 8); ctx.lineTo(cx, cy + 8);
      const k = (row * 6 + i) % 4;
      if (k === 0) { ctx.moveTo(cx, cy - 8); ctx.lineTo(cx + 6, cy - 2); }
      if (k === 1) { ctx.moveTo(cx - 5, cy - 3); ctx.lineTo(cx + 5, cy + 3); }
      if (k === 2) { ctx.moveTo(cx, cy); ctx.lineTo(cx + 6, cy - 5); ctx.moveTo(cx, cy); ctx.lineTo(cx + 6, cy + 5); }
      if (k === 3) { ctx.moveTo(cx, cy - 8); ctx.lineTo(cx + 6, cy - 3); ctx.lineTo(cx, cy + 1); }
      ctx.stroke();
    }
  });
  const stoneMat = std({ map: stoneTex(false), flatShading: true });
  {
    const x = -3, z = -9, y = ground(x, z);
    const g = new THREE.CylinderGeometry(0.5, 0.75, 3, 7, 3);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) p.setX(i, p.getX(i) * (1 + (rand() - 0.5) * 0.15));
    g.computeVertexNormals();
    const stone = new THREE.Mesh(g, stoneMat);
    stone.scale.z = 0.5; stone.position.set(x, y + 1.3, z); stone.rotation.set(0.05, 0.4, -0.04);
    stone.castShadow = stone.receiveShadow = preset.shadows;
    scene.add(stone);
    addCollider(x, z, 0.7);
    spot('stone', x, z, 2.8, 'Den store steinen');
  }
  function setCarved(on) { stoneMat.map?.dispose(); stoneMat.map = stoneTex(on); stoneMat.needsUpdate = true; }

  // --- the big log at the edge of the forest (moves to the shelter later) ---
  const log = new THREE.Group();
  {
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.4, 5.2, 10), M.bark);
    trunk.rotation.z = Math.PI / 2; log.add(trunk);
    for (const [px, a] of [[-1.2, 0.6], [0.4, -0.8], [1.6, 2.2]]) {
      const b = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.09, 0.6, 5), M.bark);
      b.position.set(px, 0.3, 0); b.rotation.set(a, 0, 0.3); log.add(b);
    }
    log.traverse(o => { o.castShadow = o.receiveShadow = preset.shadows; });
    log.position.set(LOG.x, ground(LOG.x, LOG.z) + 0.35, LOG.z); log.rotation.y = 0.4;
    scene.add(log);
  }
  const logCollider = addCollider(LOG.x, LOG.z, 1.0);
  spot('log', LOG.x, LOG.z + 1.2, 3, 'Den store stokken');

  // --- the shelter (gapahuk) by the fire, built piece by piece in the storm ---
  const shelter = new THREE.Group();
  const pieces = [];
  {
    const { x, z } = SHELTER, y = ground(x, z);
    shelter.position.set(x, y, z);
    const add = (geo, mat, px, py, pz, rx = 0, ry = 0, rz = 0) => {
      const m = new THREE.Mesh(geo, mat); m.position.set(px, py, pz); m.rotation.set(rx, ry, rz);
      m.castShadow = m.receiveShadow = preset.shadows; m.visible = false; shelter.add(m); pieces.push(m); return m;
    };
    // A lean-to: two front posts, the big log as the ridge (z = +1, y = 2.2), poles and spruce
    // down to the ground at the back (z = -1.6), and spruce walls on the sides.
    const H = 2.2, RUN = 2.6, L = Math.hypot(H, RUN), tilt = Math.atan2(RUN, H);
    for (const s of [-1.9, 1.9]) add(cyl(0.09, 0.11, H, 6), M.pole, s, H / 2, 1.0);
    pieces.push('ridge');                                          // the big log goes here
    for (let i = 0; i < 7; i++) add(cyl(0.05, 0.06, L, 5), M.pole, -1.8 + i * 0.6, H / 2, 1.0 - RUN / 2, tilt);
    for (let i = 0; i < 3; i++) { const t = (i + 0.5) / 3; add(box(4.6, 0.16, L / 3 + 0.05), M.spruce, 0, t * H + 0.12, 1.0 - RUN + t * RUN, -Math.atan2(H, RUN)); }
    for (const s of [-1, 1]) {
      const tri = new THREE.Shape(); tri.moveTo(0, 0); tri.lineTo(RUN, 0); tri.lineTo(0, H); tri.lineTo(0, 0);
      const g = new THREE.ExtrudeGeometry(tri, { depth: 0.12, bevelEnabled: false }); g.rotateY(Math.PI / 2); g.translate(s * 2.25 - 0.06, 0, 1.0);
      add(g, M.spruce, 0, 0, 0);
    }
    add(box(4.2, 0.06, 2.4), M.spruce, 0, 0.04, -0.2);             // spruce bedding
    scene.add(shelter);
  }
  let built = 0, buildT = 0;
  const shelterBuilt = () => built >= pieces.length;
  function placeLogOnShelter() {
    log.position.set(SHELTER.x, ground(SHELTER.x, SHELTER.z) + 2.25, SHELTER.z + 1.0); log.rotation.set(0, 0, 0);
    logCollider.r = 0;
  }
  function buildShelter(instant = false) {
    if (instant) { built = pieces.length; for (const p of pieces) if (p !== 'ridge') { p.visible = true; p.scale.setScalar(1); } placeLogOnShelter(); finishShelter(); return Promise.resolve(); }
    return new Promise(res => { buildT = 0; built = 0; shelterDone = res; });
  }
  let shelterDone = null, shelterCollided = false;
  function finishShelter() {
    if (shelterCollided) return; shelterCollided = true;
    const { x, z } = SHELTER;
    addBoxCollider(x, z - 1.3, 4.6, 0.6, 0);
    addCollider(x - 2.1, z, 0.4); addCollider(x + 2.1, z, 0.4);
  }

  // --- memory shards ---
  const shardMat = new THREE.MeshStandardMaterial({ color: 0xfff3c0, emissive: 0xffc860, emissiveIntensity: 1.6, flatShading: true, transparent: true, opacity: 0.92 });
  const glowTex = canvasTex(64, (ctx, w) => { const g = ctx.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2); g.addColorStop(0, 'rgba(255,230,150,.9)'); g.addColorStop(1, 'rgba(255,200,80,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, w, w); });
  const shards = new Map();
  for (const [id, [x, z]] of Object.entries(SHARDS)) {
    const g = new THREE.Group();
    const m = new THREE.Mesh(new THREE.OctahedronGeometry(0.22, 0), shardMat); m.scale.y = 1.6; g.add(m);
    const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
    glow.scale.set(1.3, 1.3, 1); g.add(glow);
    g.position.set(x, ground(x, z) + 0.9, z); g.visible = false; scene.add(g);
    shards.set(id, { g, m, x, z, y: g.position.y, phase: rand() * 6 });
    spot('shard_' + id, x, z, 2.2, 'Ta opp minnebiten');
  }
  function showShards(ids) { for (const [id, s] of shards) s.g.visible = ids.includes(id); }

  // --- fire: flames and smoke as recycled sprites ---
  const dot = (a, b) => canvasTex(64, (ctx, w) => { const g = ctx.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2); g.addColorStop(0, a); g.addColorStop(1, b); ctx.fillStyle = g; ctx.fillRect(0, 0, w, w); });
  const flameTex = dot('rgba(255,240,200,1)', 'rgba(255,120,20,0)'), smokeTex = dot('rgba(120,120,120,.5)', 'rgba(120,120,120,0)');
  const base = new THREE.Vector3(0, ground(0, 0) + 0.2, 0);
  const nF = preset.fireLight ? 12 : 7;
  const flames = Array.from({ length: nF }, (_, i) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: flameTex, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })); s.userData.l = i / nF; scene.add(s); return s; });
  const smoke = Array.from({ length: 8 }, (_, i) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: smokeTex, depthWrite: false, transparent: true })); s.userData.l = i / 8; s.userData.dx = rand() - 0.5; scene.add(s); return s; });
  let fireLight = null;
  if (preset.fireLight) { fireLight = new THREE.PointLight(0xff8a3a, 22, 26, 2); fireLight.position.set(0, base.y + 1, 0); scene.add(fireLight); }

  // --- rain (line streaks around the player) ---
  const nRain = preset.grass > 0 ? 1400 : 600;
  const rainPos = new Float32Array(nRain * 6);
  const rainGeo = new THREE.BufferGeometry(); rainGeo.setAttribute('position', new THREE.BufferAttribute(rainPos, 3));
  const rain = new THREE.LineSegments(rainGeo, new THREE.LineBasicMaterial({ color: 0xaab8c8, transparent: true, opacity: 0.45 }));
  rain.frustumCulled = false; rain.visible = false; scene.add(rain);
  const drops = Array.from({ length: nRain }, () => ({ x: (rand() - 0.5) * 40, y: rand() * 18, z: (rand() - 0.5) * 40, v: 14 + rand() * 6 }));
  let storm = 0, stormTarget = 0;
  const baseFog = scene.fog?.density;
  function setStorm(k, instant = false) { stormTarget = k; if (instant) storm = k; }

  function update(dt, t, playerPos) {
    // fire (the storm pushes smoke sideways and makes the flames lower)
    const wind = storm * 2.5;
    for (const s of flames) {
      let l = s.userData.l += dt * 1.6;
      if (l > 1) { l = s.userData.l = 0; s.userData.ox = (Math.random() - 0.5) * 0.5; s.userData.oz = (Math.random() - 0.5) * 0.5; }
      s.position.set(base.x + (s.userData.ox ?? 0) * (1 - l) + wind * l * 0.3, base.y + l * 1.3 * (1 - storm * 0.35), base.z + (s.userData.oz ?? 0) * (1 - l));
      const sc = (1 - l) * 0.9 + 0.15; s.scale.set(sc, sc * 1.4, 1);
      s.material.opacity = Math.sin(l * Math.PI); s.material.color.setHSL(0.08 - l * 0.05, 1, 0.55);
    }
    for (const s of smoke) {
      let l = s.userData.l += dt * 0.12 * (1 + storm);
      if (l > 1) l = s.userData.l = 0;
      s.position.set(base.x + s.userData.dx * l * 2 + l * l * 2 + wind * l * 4, base.y + 1.2 + l * 7 * (1 - storm * 0.5), base.z + l);
      const sc = 0.6 + l * 3.5; s.scale.set(sc, sc, 1);
      s.material.opacity = Math.sin(l * Math.PI) * 0.45;
    }
    if (fireLight) fireLight.intensity = 20 + Math.sin(t * 17) * 3 + Math.sin(t * 7.3) * 4;
    // shards bob and spin
    for (const s of shards.values()) if (s.g.visible) { s.g.position.y = s.y + Math.sin(t * 2 + s.phase) * 0.12; s.m.rotation.y += dt * 1.2; }
    // shelter: pieces pop in one by one
    if (shelterDone || (built < pieces.length && buildT > 0)) {
      buildT += dt;
      const want = Math.min(pieces.length, Math.floor(buildT / 0.45));
      while (built < want) {
        const p = pieces[built++];
        if (p === 'ridge') placeLogOnShelter(); else { p.visible = true; p.scale.setScalar(0.01); }
      }
      if (built >= pieces.length && buildT > pieces.length * 0.45 + 0.6) { finishShelter(); const r = shelterDone; shelterDone = null; r?.(); }
    }
    for (const p of pieces) if (p !== 'ridge' && p.visible && p.scale.x < 1) p.scale.setScalar(Math.min(1, p.scale.x + dt * 3));
    // storm
    if (storm !== stormTarget) storm += Math.sign(stormTarget - storm) * Math.min(Math.abs(stormTarget - storm), dt * 0.4);
    if (scene.fog && baseFog) scene.fog.density = baseFog * (1 + storm * 2.2);
    rain.visible = storm > 0.05;
    if (rain.visible && playerPos) {
      rain.material.opacity = 0.45 * storm;
      const n = Math.floor(nRain * Math.min(1, storm * 1.2));
      for (let i = 0; i < nRain; i++) {
        const d = drops[i];
        d.y -= d.v * dt; if (d.y < -2) { d.y = 16 + rand() * 4; d.x = (rand() - 0.5) * 40; d.z = (rand() - 0.5) * 40; }
        const x = playerPos.x + d.x, z = playerPos.z + d.z, y = (i < n ? playerPos.y ?? 0 : -500) + d.y;
        rainPos.set([x, y, z, x + 0.25 * storm, y + 0.7, z + 0.1], i * 6);
      }
      rainGeo.attributes.position.needsUpdate = true;
    }
  }
  function setEvening(k) { if (fireLight) fireLight.distance = 26 + 14 * k; }

  return {
    spots, update, setEvening, setStorm, setCarved, buildShelter, shelterBuilt, showShards, shards, log,
    get storm() { return storm; },
  };
}
