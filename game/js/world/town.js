// Nyvik today (Act IV): the same layout as the village, but painted wooden houses with dark
// roofs, asphalt roads, Brønntorget with a fountain, the newspaper, a café, the school and a
// marina. Built with the same Batcher/Kit, so it costs about the same number of draw calls.
import * as THREE from 'three';
import { canvasTex, FIELD } from './terrain.js';
import { Batcher, Kit, box, cyl, prism } from './kit.js';

function signTex(text, bg = '#1e2a3a', fg = '#f4efe2') {
  return canvasTex(64, (ctx, w, h) => {
    ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = fg; ctx.font = 'bold 30px Helvetica, Arial, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(text, w / 2, h / 2 + 2);
  }, { w: 384 });
}

export function buildTown(scene, world, preset) {
  const { heightAt, addCollider, addBoxCollider } = world;
  const batch = new Batcher(), kit = new Kit(batch);
  const std = o => new THREE.MeshStandardMaterial({ roughness: 0.85, ...o });
  const ground = (x, z) => heightAt(x, z);
  const spots = {};
  const spot = (id, x, z, r, label) => { spots[id] = { id, x, z, r, label }; };
  const facing = (x, z, tx = 0, tz = 0) => Math.atan2(tx - x, tz - z);

  const panel = canvasTex(128, (ctx, w, h) => {
    ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, w, h);
    for (let x = 0; x < w; x += 16) { ctx.fillStyle = 'rgba(0,0,0,.18)'; ctx.fillRect(x, 0, 2, h); ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.fillRect(x + 2, 0, 1, h); }
  }, { repeat: 3 });
  const paint = c => std({ map: panel, color: c });
  const M = {
    white: paint(0xf2efe6), yellow: paint(0xe8c66a), red: paint(0xa8392e), blue: paint(0x8fa6b8), green: paint(0x9cb08a), grey: paint(0xb5b2aa),
    roof: std({ color: 0x2e3034, roughness: 0.7 }), door: std({ color: 0x3a3f4a }),
    window: std({ color: 0x9ab8d0, emissive: 0xffc070, emissiveIntensity: 0.05, roughness: 0.2, metalness: 0.3 }),
    concrete: std({ color: 0x8e8a84 }), stone: std({ color: 0x6f6a64, flatShading: true }), wood: std({ color: 0x7a5a3a }),
    metal: std({ color: 0x4a4e55, metalness: 0.6, roughness: 0.4 }), water: std({ color: 0x3a7a8a, roughness: 0.1, metalness: 0.2 }),
    lamp: new THREE.MeshStandardMaterial({ color: 0xfff2c0, emissive: 0xffd080, emissiveIntensity: 0.2 }),
    white2: std({ color: 0xf4f4f4 }), brick: std({ color: 0x9a4a38 }),
    car: [0xb23a3a, 0x3a5aa8].map(c => std({ color: c, roughness: 0.4, metalness: 0.3 })),
    tyre: std({ color: 0x1a1a1a }), umbrella: std({ color: 0xc84a3a, side: THREE.DoubleSide }), bronze: std({ color: 0x6a5a3a, metalness: 0.6, roughness: 0.45 }),
  };
  M.frame = M.white2; M.glass = M.window; M.car.push(M.white2, M.roof);

  // --- painted house with dark pitched roof (door on local +z) ---
  function house({ x, z, w = 7, d = 5.5, h = 3.2, floors = 1, rot = facing(x, z), mat = M.white, chimney = true, sign = null, bigWindow = false }) {
    const y = ground(x, z) - 0.15, H = h * floors;
    kit.push(x, y, z, rot);
    kit.put(box(w + 0.2, 0.5, d + 0.2), M.concrete, 0, 0.1, 0);
    kit.put(box(w, H, d), mat, 0, H / 2 + 0.3, 0);
    const rh = w * 0.3, ang = Math.atan2(rh, w / 2), len = Math.hypot(w / 2, rh) + 0.45;
    kit.put(prism(w, rh, d), mat, 0, H + 0.3, 0);
    for (const s of [-1, 1]) kit.put(box(len, 0.14, d + 0.6), M.roof, s * (w / 4 + 0.03), H + 0.3 + rh / 2 + 0.08, 0, 0, 0, -s * ang);
    // door with a little canopy
    kit.put(box(1.1, 2.1, 0.1), M.door, -w * 0.22, 1.35, d / 2 + 0.03);
    kit.put(box(1.5, 0.08, 0.8), M.roof, -w * 0.22, 2.6, d / 2 + 0.4);
    // windows with white frames on every floor
    for (let f = 0; f < floors; f++) {
      const wy = 1.7 + f * h;
      const list = bigWindow && f === 0 ? [[w * 0.2, 2.6, 1.5]] : [[w * 0.12, 0.9, 1.1], [w * 0.34, 0.9, 1.1]];
      if (f > 0) list.push([-w * 0.22, 0.9, 1.1]);
      for (const [wx, ww, wh] of list) {
        kit.put(box(ww + 0.18, wh + 0.18, 0.06), M.frame, wx, wy, d / 2 + 0.02);
        kit.put(box(ww, wh, 0.08), M.window, wx, wy, d / 2 + 0.04);
      }
      for (const sx of [-1, 1]) {  // side windows
        kit.put(box(0.06, 1.1, 1.0), M.frame, sx * (w / 2 + 0.02), wy, 0);
        kit.put(box(0.08, 0.9, 0.8), M.window, sx * (w / 2 + 0.04), wy, 0);
      }
    }
    if (chimney) kit.put(box(0.55, 1.2, 0.55), M.brick, w * 0.25, H + rh * 0.55 + 0.6, -d * 0.18);
    kit.pop();
    addBoxCollider(x, z, w + 0.3, d + 0.3, rot);
    const loc = (lx, lz) => ({ x: x + lx * Math.cos(rot) + lz * Math.sin(rot), z: z - lx * Math.sin(rot) + lz * Math.cos(rot) });
    if (sign) {
      const p = loc(w * 0.12, d / 2 + 0.12);
      const s = new THREE.Mesh(new THREE.PlaneGeometry(Math.min(w * 0.8, 4.2), 0.62), new THREE.MeshStandardMaterial({ map: signTex(sign.text, sign.bg, sign.fg) }));
      s.position.set(p.x, y + 2.95 + (floors - 1) * 0.2, p.z); s.rotation.y = rot; scene.add(s);
    }
    return { door: loc(-w * 0.22, d / 2 + 1.2), rot, loc };
  }

  // --- the buildings of Nyvik today ---
  const B = {};
  B.kafe = house({ x: -15, z: 6, w: 7, d: 5, mat: M.red, bigWindow: true, sign: { text: 'KAFÉ BRYGGA', bg: '#f4efe2', fg: '#7a2a20' } });
  B.kommune = house({ x: -10, z: -16, w: 8, d: 6, floors: 2, mat: M.white, chimney: false, sign: { text: 'NYVIK KOMMUNE' } });
  B.politi = house({ x: -21, z: -4, w: 6, d: 5, mat: M.blue, chimney: false, sign: { text: 'POLITI', bg: '#1a2a5a' } });
  house({ x: 22, z: -13, w: 6, d: 5, mat: M.yellow });
  house({ x: -22, z: 17, w: 5.5, d: 4.5, mat: M.white });
  B.avis = house({ x: 24, z: 13, w: 7, d: 5.5, floors: 2, mat: M.yellow, chimney: false, sign: { text: 'NYVIK TIDENDE', bg: '#f4efe2', fg: '#1a1a1a' } });
  house({ x: 30, z: -1, w: 5, d: 4.5, mat: M.green });
  house({ x: -28, z: -12, w: 7, d: 5, mat: M.red });
  B.butikk = house({ x: 13, z: 21, w: 7, d: 5, mat: M.white, chimney: false, bigWindow: true, sign: { text: "KREMMER'N", bg: '#2a6a3a' } });
  B.verksted = house({ x: 15, z: -5, w: 6.5, d: 5, mat: M.grey, chimney: false, sign: { text: 'SYKKELVERKSTED', bg: '#3a3a3a', fg: '#f0c040' } });
  B.skole = house({ x: 12, z: -31, w: 14, d: 7, floors: 2, mat: M.red, sign: { text: 'NYVIK SKOLE' } });
  house({ x: -5, z: 22, w: 6, d: 5, mat: M.blue });
  spot('door_avis', B.avis.door.x, B.avis.door.z, 2.4, 'Nyvik Tidende');
  spot('door_politi', B.politi.door.x, B.politi.door.z, 2.4, 'Politistasjonen');
  spot('door_kommune', B.kommune.door.x, B.kommune.door.z, 2.4, 'Kommunehuset');
  spot('door_butikk', B.butikk.door.x, B.butikk.door.z, 2.4, "Kremmer'n");
  spot('verksted', B.verksted.door.x, B.verksted.door.z, 2.4, 'Sykkelverkstedet');
  spot('skole', B.skole.door.x, B.skole.door.z, 2.6, 'Skolen');

  // --- Brønntorget: fountain with a bronze statue of the old law stone keeper ---
  {
    const y = ground(0, 0);
    kit.put(cyl(2.6, 2.7, 0.55, 20), M.stone, 0, y + 0.27, 0);
    kit.put(cyl(2.3, 2.3, 0.06, 20), M.water, 0, y + 0.48, 0);
    kit.put(cyl(0.5, 0.6, 1.2, 10), M.stone, 0, y + 1.0, 0);
    kit.put(cyl(1.0, 0.6, 0.2, 14), M.stone, 0, y + 1.65, 0);
    kit.put(cyl(0.85, 0.85, 0.04, 14), M.water, 0, y + 1.74, 0);
    kit.put(cyl(0.22, 0.3, 1.1, 8), M.bronze, 0, y + 2.3, 0);            // statue: a robed figure
    kit.put(new THREE.SphereGeometry(0.2, 10, 8), M.bronze, 0, y + 3.0, 0);
    kit.put(box(0.12, 0.8, 0.12), M.bronze, 0.32, y + 2.4, 0.05, 0, 0, -0.4);
    addCollider(0, 0, 2.8);
    spot('fountain', 0, 2.9, 3.2, 'Fontena på Brønntorget');
    for (const a of [0.9, 2.2, 4.1, 5.4]) {                                  // benches around the square
      const bx = Math.cos(a) * 6, bz = Math.sin(a) * 6, r = Math.atan2(-bx, -bz);
      kit.push(bx, ground(bx, bz), bz, r);
      kit.put(box(1.8, 0.08, 0.45), M.wood, 0, 0.48, 0); kit.put(box(1.8, 0.4, 0.06), M.wood, 0, 0.75, -0.22);
      for (const s of [-1, 1]) kit.put(box(0.08, 0.48, 0.45), M.metal, s * 0.8, 0.24, 0);
      kit.pop(); addBoxCollider(bx, bz, 1.9, 0.6, r);
    }
  }
  // the old well, kept as a monument with a plaque
  {
    const x = 7, z = 9, y = ground(x, z);
    kit.put(cyl(1.0, 1.05, 0.8, 14), M.stone, x, y + 0.4, z);
    kit.put(cyl(0.85, 0.85, 0.1, 14), M.metal, x, y + 0.82, z);
    kit.put(box(0.6, 0.4, 0.06), M.bronze, x, y + 0.5, z - 1.05);
    addCollider(x, z, 1.2);
    spot('well', x, z, 2.8, 'Den gamle brønnen');
  }
  // the law stone, now behind a little fence
  {
    const x = -3, z = -9, y = ground(x, z);
    const g = new THREE.CylinderGeometry(0.5, 0.75, 3, 7, 1); const st = new THREE.Mesh(g, std({ color: 0x86827a, flatShading: true }));
    st.scale.z = 0.5; st.position.set(x, y + 1.3, z); st.rotation.set(0.05, 0.4, -0.04); st.castShadow = preset.shadows; scene.add(st);
    for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; kit.put(cyl(0.04, 0.04, 0.7, 5), M.metal, x + Math.cos(a) * 1.3, y + 0.35, z + Math.sin(a) * 1.3); }
    addCollider(x, z, 1.4);
    spot('lawstone', x, z, 2.8, 'Lovsteinen');
  }
  // café terrace with tables and umbrellas
  {
    const x = -10, z = 9;
    for (const [dx, dz] of [[-1.4, 0], [1.4, 0.4]]) {
      const tx = x + dx, tz = z + dz, y = ground(tx, tz);
      kit.put(cyl(0.45, 0.45, 0.05, 12), M.white2, tx, y + 0.75, tz); kit.put(cyl(0.04, 0.04, 0.75, 6), M.metal, tx, y + 0.37, tz);
      kit.put(cyl(0.03, 0.03, 2.3, 6), M.metal, tx, y + 1.15, tz); kit.put(new THREE.ConeGeometry(1.2, 0.45, 10, 1, true), M.umbrella, tx, y + 2.3, tz);
      for (const s of [-1, 1]) kit.put(box(0.4, 0.06, 0.4), M.metal, tx + s * 0.75, y + 0.45, tz);
      addCollider(tx, tz, 0.7);
    }
    spot('kafe', x, z + 1.2, 2.8, 'Kafeen');
  }
  // newspaper box outside Nyvik Tidende
  // Street lights and parked cars go in their own group («modern»), so a scene set in the past
  // (10th grade: Gudrun's 1945) can hide them. A few extra draw calls, nothing more.
  const modernBatch = new Batcher(), mkit = new Kit(modernBatch);
  // --- streetlights along the roads ---
  const lamps = [];
  for (const [lx, lz] of [[3, -4], [-5, 3], [5, 6], [-4, -12], [9, 18], [8, -1], [-12, -1], [1, -24], [6, 30], [16, -6.5]]) {
    const y = ground(lx, lz);
    mkit.put(cyl(0.06, 0.08, 4, 6), M.metal, lx, y + 2, lz);
    mkit.put(box(0.6, 0.08, 0.2), M.metal, lx + 0.25, y + 4, lz);
    mkit.put(box(0.3, 0.06, 0.16), M.lamp, lx + 0.45, y + 3.94, lz);
    addCollider(lx, lz, 0.25);
    lamps.push([lx + 0.45, y + 3.8, lz]);
  }
  // --- parked cars ---
  {
    let i = 0;
    for (const [cx, cz, r] of [[-6.5, -5, 1.2], [10.5, -2.6, 0.15], [18, 17.5, 0.5], [-14, 0.5, 1.4], [3, -18, 0]]) {
      const y = ground(cx, cz), m = M.car[i++ % M.car.length];
      mkit.push(cx, y, cz, r);
      mkit.put(box(1.8, 0.65, 4.0), m, 0, 0.6, 0); mkit.put(box(1.6, 0.55, 2.0), m, 0, 1.2, -0.2);
      mkit.put(box(1.62, 0.45, 1.9), M.glass, 0, 1.22, -0.2);
      for (const [wx, wz] of [[-0.85, 1.3], [0.85, 1.3], [-0.85, -1.3], [0.85, -1.3]]) mkit.put(cyl(0.33, 0.33, 0.25, 10), M.tyre, wx, 0.33, wz, 0, 0, Math.PI / 2);
      mkit.pop(); addBoxCollider(cx, cz, 2.0, 4.2, r);
    }
  }
  // --- marina: a longer jetty and two small boats ---
  {
    // the deck starts on dry land (where the shore is level with it) and runs out to z = 52
    const x = 4, z0 = 36, end = 52;
    let zs = z0; while (zs > 24 && world.groundAt(x, zs - 0.5) < -0.05) zs--;
    for (let z = zs; z < end; z++) {
      kit.put(box(2.4, 0.1, 0.95), M.wood, x, 0.15, z + 0.5);
      if ((z - zs) % 3 === 0 && world.groundAt(x, z + 0.5) < 0.05) for (const s of [-1, 1]) kit.put(cyl(0.1, 0.12, 3), M.concrete, x + s * 1.15, -1, z + 0.5);
    }
    world.addPlatform(x - 1.2, x + 1.2, zs, end, 0.2);
    for (const [bx, bz, c] of [[x + 3, z0 + 8, 2], [x - 3.2, z0 + 12, 0]]) {
      kit.push(bx, world.WATER_Y + 0.2, bz, 0.1);
      kit.put(box(1.6, 0.5, 4.2), M.car[c], 0, 0.25, 0); kit.put(box(1.0, 0.6, 1.2), M.white2, 0, 0.75, -0.4);
      kit.pop();
    }
    spot('jetty', x, z0 + 4, 2.6, 'Brygga');
  }
  // --- football pitch with goals and lines ---
  {
    const { x0, x1, z0, z1 } = FIELD, cz = (z0 + z1) / 2, y = ground((x0 + x1) / 2, cz);
    for (const gx of [x0 + 1, x1 - 1]) {
      kit.put(cyl(0.06, 0.06, 2, 6), M.white2, gx, y + 1, cz - 2.5); kit.put(cyl(0.06, 0.06, 2, 6), M.white2, gx, y + 1, cz + 2.5);
      kit.put(cyl(0.06, 0.06, 5, 6), M.white2, gx, y + 2, cz, 0, Math.PI / 2);
    }
    kit.put(box(0.12, 0.02, z1 - z0 - 2), M.white2, (x0 + x1) / 2, y + 0.02, cz);
    spot('pitch', (x0 + x1) / 2, z1 + 1, 3, 'Fotballbanen');
  }

  batch.flush(scene, preset.shadows);
  const modern = new THREE.Group(); scene.add(modern);
  modernBatch.flush(modern, preset.shadows);

  // --- fountain spray (a few recycled sprites) ---
  const dropTex = canvasTex(32, (ctx, w) => { const g = ctx.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2); g.addColorStop(0, 'rgba(220,240,255,.9)'); g.addColorStop(1, 'rgba(220,240,255,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, w, w); });
  // one Points object (a single draw call) instead of a sprite per drop
  const N = preset.fireLight ? 24 : 12;
  const dropPos = new Float32Array(N * 3), dropL = Array.from({ length: N }, (_, i) => i / N), dropA = Array.from({ length: N }, () => Math.random() * 6.28);
  const dropGeo = new THREE.BufferGeometry(); dropGeo.setAttribute('position', new THREE.BufferAttribute(dropPos, 3));
  const drops = new THREE.Points(dropGeo, new THREE.PointsMaterial({ map: dropTex, size: 0.28, transparent: true, depthWrite: false, opacity: 0.8 }));
  drops.frustumCulled = false; scene.add(drops);
  const fy = ground(0, 0) + 3.2;
  let lampLight = null;
  if (preset.fireLight) { lampLight = new THREE.PointLight(0xffd59a, 0, 30, 2); lampLight.position.set(0, ground(0, 0) + 5, 0); scene.add(lampLight); }

  function update(dt) {
    for (let i = 0; i < N; i++) {
      let l = dropL[i] += dt * 0.7;
      if (l > 1) { l = dropL[i] = 0; dropA[i] = Math.random() * 6.28; }
      const r = l * 0.8;
      dropPos[i * 3] = Math.cos(dropA[i]) * r; dropPos[i * 3 + 1] = fy + l * 0.6 - l * l * 1.9; dropPos[i * 3 + 2] = Math.sin(dropA[i]) * r;
    }
    dropGeo.attributes.position.needsUpdate = true;
  }
  // tint the fountain water (Act IV: «the water turned green»)
  function setFountain(color) { M.water.color.set(color); }
  function setEvening(k) {
    M.window.emissiveIntensity = 0.05 + 1.4 * k; M.lamp.emissiveIntensity = 0.2 + 2.5 * k;
    if (lampLight) lampLight.intensity = 18 * k;
  }

  return { spots, update, setEvening, setFountain, materials: M, house, kit, batch, buildings: B, modern };
}
