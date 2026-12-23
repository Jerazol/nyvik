// The village of Nyvik. Static pieces are collected in a Batcher and merged into one
// mesh per material, so the whole village costs a handful of draw calls.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { canvasTex, rand, FIELD, distToPaths } from './terrain.js';
import { Batcher, Kit, box, cyl, prism, rbox } from './kit.js';
import { MAT } from './style.js';

export function buildVillage(scene, world, preset) {
  const { heightAt, addCollider, addBoxCollider } = world;
  const batch = new Batcher(), kit = new Kit(batch);
  const std = o => new THREE.MeshStandardMaterial({ roughness: 0.9, ...o });

  // --- materials (shared) ---
  const logTex = canvasTex(128, (ctx, w, h) => {
    ctx.fillStyle = '#6b4c32'; ctx.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 16) {
      const g = ctx.createLinearGradient(0, y, 0, y + 16);
      g.addColorStop(0, '#3a2818'); g.addColorStop(0.2, '#7d5a3c'); g.addColorStop(0.7, '#6a4a30'); g.addColorStop(1, '#2e2014');
      ctx.fillStyle = g; ctx.fillRect(0, y, w, 16);
      for (let i = 0; i < 8; i++) { ctx.fillStyle = 'rgba(30,20,10,.25)'; ctx.fillRect(Math.random() * w, y + 4 + Math.random() * 8, 10 + Math.random() * 30, 1); }
    }
  }, { repeat: 3 });
  const M = {
    log: std({ map: logTex }),
    logRed: std({ map: logTex, color: 0xd08a78 }),
    turf: MAT('turf'), wood: MAT('plank', 0xb89470), dark: MAT('dark'), light: MAT('plank', 0xe0c8a0),
    stone: MAT('stone'), door: MAT('door'), frame: MAT('frame'), bark: MAT('bark'), tuft: MAT('grassTuft'), iron2: MAT('iron'),
    window: std({ color: 0x3a4650, roughness: 0.1, metalness: 0.3, emissive: 0xffb050, emissiveIntensity: 0.15 }),
    cloth: std({ color: 0xa8483a, side: THREE.DoubleSide }), straw: MAT('hay'),
    iron: std({ color: 0x3c3c40, metalness: 0.7, roughness: 0.5 }),
    ember: new THREE.MeshStandardMaterial({ color: 0xff7a2a, emissive: 0xff5a10, emissiveIntensity: 2.5 }),
    water: std({ color: 0x1e3640, roughness: 0.15 }), apple: std({ color: 0xb8302a, roughness: 0.5 }),
  };

  const ground = (x, z) => heightAt(x, z);
  const spots = {};
  const spot = (id, x, z, r, label) => { spots[id] = { id, x, z, r, label }; };
  const facing = (x, z, tx = 0, tz = 0) => Math.atan2(tx - x, tz - z);

  // --- laftehus: stacked logs with corner overhangs, turf roof with tufts, framed door and windows (door on local +z) ---
  const tuftGeo = new THREE.ConeGeometry(0.12, 0.35, 5);
  function house({ x, z, w = 6, d = 5, h = 2.6, rot = facing(x, z), mat = M.log, chimney = true, window: win = true }) {
    const y = ground(x, z) - 0.15, wall = mat === M.logRed ? MAT('logRed') : MAT('log'), seg = 10;
    kit.push(x, y, z, rot);
    kit.put(rbox(w + 0.5, 0.55, d + 0.5, 0.08), M.stone, 0, 0.1, 0);                  // stone foundation
    const r = 0.16, step = 0.29, n = Math.round(h / step);
    const logX = cyl(r, r, w + 0.7, seg), logZ = cyl(r, r, d + 0.7, seg);
    for (let i = 0; i < n; i++) {                                                    // alternating levels, like real laft
      const ly = 0.47 + i * step;
      for (const s of [-1, 1]) {
        kit.put(logX, wall, 0, ly + (i % 2 ? step / 2 : 0), s * d / 2, 0, 0, Math.PI / 2);
        kit.put(logZ, wall, s * w / 2, ly + (i % 2 ? 0 : step / 2), 0, 0, Math.PI / 2, 0);
      }
    }
    kit.put(box(w - 0.1, h, d - 0.1), wall, 0, h / 2 + 0.4, 0);                         // fills the gaps behind the logs
    const rh = w * 0.42, top = h + 0.35, gn = Math.floor(rh / step);
    for (let j = 0; j < gn; j++) {                                                   // gables: shorter logs towards the ridge
      const len = w * (1 - (j + 0.5) / gn) + 0.1;
      for (const s of [-1, 1]) kit.put(cyl(r, r, len, seg), wall, 0, top + 0.12 + j * step, s * d / 2, 0, 0, Math.PI / 2);
    }
    kit.put(prism(w - 0.2, rh, d - 0.2), wall, 0, top, 0);
    const ang = Math.atan2(rh, w / 2), len = Math.hypot(w / 2, rh) + 0.6;
    for (const s of [-1, 1]) {
      kit.push(s * (w / 4 + 0.05), top + rh / 2, 0, 0, 0, -s * ang);
      kit.put(rbox(len, 0.08, d + 1.0, 0.03), M.wood, 0, 0.02, 0);                   // roof boards
      kit.put(rbox(len, 0.06, d + 1.06, 0.02), M.bark, 0, 0.08, 0);                  // birch bark under the turf
      kit.put(rbox(len - 0.1, 0.3, d + 0.9, 0.12), M.turf, 0, 0.26, 0);
      kit.put(cyl(0.11, 0.11, d + 0.9, seg), wall, s * (len / 2 - 0.1), 0.2, 0, 0, Math.PI / 2); // torvvol: the log that holds the turf
      for (let i = 0; i < 22; i++) kit.put(tuftGeo, M.tuft, (rand() - 0.5) * (len - 0.4), 0.5, (rand() - 0.5) * (d + 0.6), rand() * 6, (rand() - 0.5) * 0.4, 0);
      kit.pop();
    }
    kit.put(cyl(0.12, 0.12, d + 1.0, seg), wall, 0, top + rh + 0.38, 0, 0, Math.PI / 2); // ridge
    const fz = d / 2 + 0.18;
    kit.put(rbox(1.2, 2.1, 0.1, 0.02), M.frame, -w * 0.2, 1.45, fz - 0.02);
    kit.put(rbox(1.0, 1.9, 0.1, 0.02), M.door, -w * 0.2, 1.38, fz + 0.02);
    for (const k of [-0.3, 0, 0.3]) kit.put(box(0.02, 1.85, 0.03), M.dark, -w * 0.2 + k + 0.15, 1.38, fz + 0.08);
    kit.put(box(0.06, 0.18, 0.06), M.iron2, -w * 0.2 + 0.35, 1.35, fz + 0.1);
    kit.put(rbox(1.5, 0.18, 0.7, 0.03), M.stone, -w * 0.2, 0.35, fz + 0.4);         // door step
    if (win) {
      const wx = w * 0.22;
      kit.put(rbox(1.15, 0.95, 0.1, 0.02), M.frame, wx, 1.7, fz);
      kit.put(box(0.95, 0.75, 0.06), M.window, wx, 1.7, fz + 0.02);
      kit.put(box(0.05, 0.78, 0.08), M.frame, wx, 1.7, fz + 0.04);
      kit.put(box(0.98, 0.05, 0.08), M.frame, wx, 1.7, fz + 0.04);
      kit.put(rbox(1.3, 0.08, 0.22, 0.02), M.frame, wx, 1.2, fz + 0.08);
      kit.push(w / 2 + 0.18, 0, 0, Math.PI / 2);                                      // a side window
      kit.put(rbox(1.0, 0.85, 0.1, 0.02), M.frame, 0, 1.7, 0);
      kit.put(box(0.82, 0.66, 0.06), M.window, 0, 1.7, 0.02);
      kit.put(box(0.05, 0.7, 0.08), M.frame, 0, 1.7, 0.04);
      kit.pop();
    }
    if (chimney) {
      kit.put(rbox(0.65, 1.6, 0.65, 0.06), M.stone, w * 0.25, top + rh * 0.55 + 0.7, -d * 0.15);
      kit.put(rbox(0.8, 0.12, 0.8, 0.03), M.stone, w * 0.25, top + rh * 0.55 + 1.5, -d * 0.15);
    }
    kit.pop();
    addBoxCollider(x, z, w + 0.6, d + 0.6, rot);
    // world position of the door (for «knock on the door» etc.)
    const dx = -w * 0.2, dz = d / 2 + 1.2;
    return { door: { x: x + dx * Math.cos(rot) + dz * Math.sin(rot), z: z - dx * Math.sin(rot) + dz * Math.cos(rot) }, rot };
  }

  const gunhild = house({ x: -15, z: 6, w: 6.5, d: 5 });
  house({ x: -10, z: -16, w: 5.5, d: 4.5 });                         // Sigrid
  const vakt = house({ x: -21, z: -4, w: 5, d: 4.5, mat: M.logRed });  // Halvor's guard house
  house({ x: 22, z: -13, w: 6, d: 5 });                              // Ivar's house
  house({ x: -22, z: 17, w: 5.5, d: 4.5, window: false });
  house({ x: 24, z: 13, w: 5, d: 4.5, mat: M.logRed });
  house({ x: 30, z: -1, w: 4.5, d: 4, chimney: false });
  spot('door_vakt', vakt.door.x, vakt.door.z, 2.2, 'Gå til døra');

  // --- stabbur (storehouse on stilts) ---
  {
    const x = 8, z = -19, y = ground(x, z), rot = facing(x, z);
    kit.push(x, y, z, rot);
    for (const [px, pz] of [[-1.5, -1.3], [1.5, -1.3], [-1.5, 1.3], [1.5, 1.3]]) kit.put(cyl(0.2, 0.25, 1.1), M.stone, px, 0.55, pz);
    kit.put(box(3.6, 2.2, 3.2), M.log, 0, 2.2, 0);
    kit.put(prism(3.6, 1.5, 3.2), M.log, 0, 3.3, 0);
    const ang = Math.atan2(1.5, 1.8), len = Math.hypot(1.8, 1.5) + 0.5;
    for (const s of [-1, 1]) kit.put(box(len, 0.25, 4), M.turf, s * 0.95, 3.3 + 0.75 + 0.12, 0, 0, 0, -s * ang);
    kit.put(box(0.9, 0.12, 1.6), M.wood, -0.6, 0.6, 2.2, 0, 0.6);   // plank from the ground up to the door
    kit.put(box(0.8, 1.6, 0.1), M.door, -0.6, 2.1, 1.62);
    kit.pop();
    addBoxCollider(x, z, 4, 3.6, rot);
    spot('stabbur', x + Math.sin(rot) * 3, z + Math.cos(rot) * 3, 2.6, 'Stabburet');
  }

  // --- the forge: open shed, hearth, anvil, chimney ---
  {
    const x = 15, z = -4, y = ground(x, z), rot = facing(x, z);
    kit.push(x, y, z, rot);
    for (const [px, pz] of [[-2.6, 2], [2.6, 2], [-2.6, -2], [2.6, -2]]) kit.put(cyl(0.14, 0.16, 2.6), M.wood, px, 1.3, pz);
    kit.put(box(5.6, 2.6, 0.3), M.stone, 0, 1.3, -2.1);
    kit.put(box(0.3, 2.6, 4.2), M.log, -2.7, 1.3, 0);
    const ang = 0.3;
    kit.put(box(6.2, 0.3, 5.4), M.turf, 0, 3.0, 0, 0, ang);
    kit.put(box(1.8, 1.0, 1.4), M.stone, 1.3, 0.5, -1.2);          // hearth (essa)
    kit.put(box(1.2, 0.12, 0.9), M.ember, 1.3, 1.02, -1.2);         // glowing coal
    kit.put(box(1.0, 3.4, 1.0), M.stone, 1.3, 2.7, -1.7);           // chimney
    kit.put(cyl(0.3, 0.35, 0.6), M.wood, -0.6, 0.3, 0.4);           // stump
    kit.put(box(0.7, 0.25, 0.3), M.iron, -0.6, 0.72, 0.4);          // anvil
    kit.put(new THREE.ConeGeometry(0.12, 0.35, 6), M.iron, -0.08, 0.72, 0.4, 0, 0, -Math.PI / 2);
    kit.put(box(0.12, 0.04, 0.5), M.iron, 0.2, 0.86, 0.6, 0.6);     // tongs
    kit.pop();
    addBoxCollider(x, z - 2 * Math.cos(rot), 5.6, 0.6, rot);
    const loc = (lx, lz) => ({ x: x + lx * Math.cos(rot) + lz * Math.sin(rot), z: z - lx * Math.sin(rot) + lz * Math.cos(rot) });
    const hearth = loc(1.3, -1.2), anvil = loc(-0.6, 0.4);
    addCollider(hearth.x, hearth.z, 0.9); addCollider(anvil.x, anvil.z, 0.45);
    spot('hearth', hearth.x, hearth.z, 2.6, 'Essa');
    spot('anvil', anvil.x, anvil.z, 2.2, 'Ambolten');
    if (preset.fireLight) { const front = loc(0.6, 0.4), l = new THREE.PointLight(0xff7a30, 3.5, 8, 2); l.position.set(front.x, y + 1.3, front.z); scene.add(l); }
  }

  // --- well with a queue spot ---
  {
    const x = 7, z = 9, y = ground(x, z);
    kit.push(x, y, z, 0.3);
    kit.put(cyl(1.0, 1.05, 0.8, 14), M.stone, 0, 0.4, 0);
    kit.put(cyl(0.8, 0.8, 0.05, 14), M.water, 0, 0.62, 0);
    for (const s of [-1, 1]) kit.put(cyl(0.08, 0.1, 2.2), M.wood, s * 1.0, 1.1, 0);
    kit.put(cyl(0.06, 0.06, 2.3), M.wood, 0, 2.0, 0, 0, 0, Math.PI / 2);
    for (const s of [-1, 1]) kit.put(box(2.6, 0.08, 0.9), M.wood, 0, 2.35, s * 0.35, 0, s * 0.5);
    kit.put(cyl(0.18, 0.14, 0.3), M.wood, 0.3, 1.3, 0);
    kit.pop();
    addCollider(x, z, 1.2);
    spot('well', x, z, 2.8, 'Brønnen');
  }

  // --- law stone with runes (own material, not batched) ---
  {
    const x = -3, z = -9, y = ground(x, z);
    const runes = canvasTex(128, (ctx, w, h) => {
      ctx.fillStyle = '#86827a'; ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 900; i++) { const v = 100 + Math.random() * 60 | 0; ctx.fillStyle = `rgb(${v},${v},${v - 6})`; ctx.fillRect(Math.random() * w, Math.random() * h, 2, 2); }
      ctx.strokeStyle = '#3a3630'; ctx.lineWidth = 2.5;
      for (let row = 0; row < 6; row++) for (let i = 0; i < 6; i++) {
        const cx = 14 + i * 18, cy = 14 + row * 20;
        ctx.beginPath(); ctx.moveTo(cx, cy - 7); ctx.lineTo(cx, cy + 7);
        const k = Math.random() * 4 | 0;
        if (k === 0) { ctx.moveTo(cx, cy - 7); ctx.lineTo(cx + 6, cy - 2); }
        if (k === 1) { ctx.moveTo(cx - 5, cy - 3); ctx.lineTo(cx + 5, cy + 3); }
        if (k === 2) { ctx.moveTo(cx, cy); ctx.lineTo(cx + 6, cy - 5); ctx.moveTo(cx, cy); ctx.lineTo(cx + 6, cy + 5); }
        if (k === 3) { ctx.moveTo(cx, cy - 7); ctx.lineTo(cx + 6, cy - 3); ctx.lineTo(cx, cy + 1); }
        ctx.stroke();
      }
    });
    const g = new THREE.CylinderGeometry(0.5, 0.75, 3, 7, 3);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) p.setX(i, p.getX(i) * (1 + (rand() - 0.5) * 0.15));
    g.computeVertexNormals();
    const stone = new THREE.Mesh(g, std({ map: runes, flatShading: true }));
    stone.scale.z = 0.5; stone.position.set(x, y + 1.3, z); stone.rotation.set(0.05, 0.4, -0.04);
    stone.castShadow = stone.receiveShadow = preset.shadows;
    scene.add(stone);
    addCollider(x, z, 0.7);
    spot('lawstone', x, z, 2.8, 'Lovsteinen');
  }

  // --- the yard (tun): bonfire, log benches and the high seat ---
  {
    const y = ground(0, 0);
    for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; kit.put(new THREE.IcosahedronGeometry(0.22, 0), M.stone, Math.cos(a) * 0.95, y + 0.1, Math.sin(a) * 0.95); }
    for (let i = 0; i < 5; i++) kit.put(cyl(0.08, 0.1, 1.3, 6), M.wood, 0, y + 0.35, 0, i * Math.PI * 2 / 5, Math.PI / 2 - 0.55);
    addCollider(0, 0, 1.2);
    for (const a of [0.5, 1.4, 2.4, 3.9, 5.2]) {
      const x = Math.cos(a) * 3.6, z = Math.sin(a) * 3.6;
      kit.put(cyl(0.22, 0.24, 2.0, 8), M.wood, x, ground(x, z) + 0.22, z, Math.PI / 2 - a, 0, Math.PI / 2);
      addCollider(x, z, 0.5);
    }
    // the high seat (høgsetet), reserved for the eldest – on the north side, facing the fire
    const sx = 0, sz = -3.7, sy = ground(sx, sz);
    kit.push(sx, sy, sz, 0);
    kit.put(box(0.9, 0.12, 0.8), M.dark, 0, 0.55, 0);
    kit.put(box(0.9, 1.3, 0.12), M.dark, 0, 1.15, -0.36);
    for (const s of [-1, 1]) {
      kit.put(box(0.12, 1.7, 0.12), M.dark, s * 0.45, 0.85, -0.36);
      kit.put(new THREE.ConeGeometry(0.09, 0.3, 5), M.light, s * 0.45, 1.85, -0.36);
      kit.put(box(0.1, 0.55, 0.1), M.dark, s * 0.4, 0.27, 0.3);
    }
    kit.pop();
    addCollider(sx, sz, 0.55);
    spot('seat', sx, sz, 2.3, 'Høgsetet');
  }

  // --- Gunhild's outdoor table ---
  {
    const x = -10, z = 8.5, y = ground(x, z), rot = gunhild.rot;
    kit.push(x, y, z, rot);
    kit.put(box(2.4, 0.1, 0.9), M.wood, 0, 0.78, 0);
    for (const [px, pz] of [[-1, -0.35], [1, -0.35], [-1, 0.35], [1, 0.35]]) kit.put(box(0.09, 0.78, 0.09), M.dark, px, 0.39, pz);
    for (const s of [-1, 1]) {
      kit.put(box(2.2, 0.08, 0.3), M.wood, 0, 0.45, s * 0.75);
      for (const bx of [-0.9, 0.9]) kit.put(box(0.08, 0.42, 0.24), M.dark, bx, 0.21, s * 0.75);
    }
    for (const bx of [-0.7, 0, 0.7]) kit.put(new THREE.CylinderGeometry(0.14, 0.09, 0.08, 10), M.light, bx, 0.87, 0);
    kit.pop();
    addBoxCollider(x, z, 2.5, 1.0, rot);
    spot('table', x, z, 2.6, 'Bordet');
  }

  // --- woodpile ---
  {
    const x = 21, z = 3, y = ground(x, z);
    for (let row = 0; row < 4; row++) for (let i = 0; i < 7 - row; i++) {
      kit.put(cyl(0.16, 0.16, 1.2, 7), M.wood, x - 1.1 + i * 0.34 + row * 0.17, y + 0.17 + row * 0.3, z, 0, Math.PI / 2);
    }
    addBoxCollider(x, z, 2.8, 1.3, 0);
    spot('woodpile', x, z + 1.2, 2.4, 'Vedstabelen');
  }

  // --- market stand with apples ---
  {
    const x = 13, z = 20, y = ground(x, z), rot = facing(x, z, 8, 18);
    kit.push(x, y, z, rot);
    kit.put(box(2.6, 0.1, 1.1), M.wood, 0, 0.9, 0);
    kit.put(box(2.6, 0.85, 0.1), M.dark, 0, 0.45, 0.5);
    for (const [px, pz] of [[-1.25, 0.5], [1.25, 0.5], [-1.25, -0.6], [1.25, -0.6]]) kit.put(cyl(0.05, 0.05, 2.4, 6), M.wood, px, 1.2, pz);
    kit.put(box(3.0, 0.05, 1.6), M.cloth, 0, 2.35, 0, 0, 0.2);
    for (const bx of [-0.7, 0.4]) {
      kit.put(box(0.8, 0.3, 0.6), M.light, bx, 1.1, 0);
      for (let i = 0; i < 9; i++) kit.put(new THREE.IcosahedronGeometry(0.08, 1), M.apple, bx - 0.25 + (i % 3) * 0.25, 1.3, -0.18 + (i / 3 | 0) * 0.18);
    }
    kit.pop();
    addBoxCollider(x, z, 2.8, 1.2, rot);
    spot('stand', x + Math.sin(rot) * 1.4, z + Math.cos(rot) * 1.4, 2.4, 'Eplene til Edvard');
  }

  // --- jetty and boat ---
  {
    // the deck starts on dry land (where the beach is level with it) and runs out to z = 52
    const x = 4, end = 52;
    let z0 = 36; while (z0 > 24 && world.groundAt(x, z0 - 0.5) < -0.05) z0--;
    for (let z = z0; z < end; z++) {
      kit.put(box(2.2, 0.1, 0.95), M.wood, x, 0.15, z + 0.5);
      if ((z - z0) % 3 === 0 && world.groundAt(x, z + 0.5) < 0.05) for (const s of [-1, 1]) kit.put(cyl(0.1, 0.12, 3), M.dark, x + s * 1.05, -1, z + 0.5);
    }
    world.addPlatform(x - 1.1, x + 1.1, z0, end, 0.2);
    rowingBoat(x + 2.9, 46, 0.12);
  }
  // A small wooden rowing boat floating on the water, tied up by the jetty
  function rowingBoat(bx, bz, rot) {
    kit.push(bx, world.WATER_Y, bz, rot);
    kit.put(box(1.1, 0.12, 3.2), M.wood, 0, 0.02, 0);                                    // bottom
    for (const s of [-1, 1]) kit.put(box(0.08, 0.5, 3.4), M.wood, s * 0.62, 0.25, 0, 0, 0, s * 0.18);   // sides, flaring out
    kit.put(box(1.3, 0.5, 0.08), M.wood, 0, 0.25, -1.68);                                // stern
    kit.put(box(0.92, 0.5, 0.92), M.wood, 0, 0.25, 1.62, Math.PI / 4);                     // pointed bow
    for (const z of [-0.7, 0.5]) kit.put(box(1.2, 0.06, 0.3), M.light, 0, 0.36, z);       // thwarts
    for (const s of [-1, 1]) kit.put(cyl(0.03, 0.03, 2.6, 5), M.light, s * 0.3, 0.42, 0.2, 0.1 * s, Math.PI / 2);   // oars
    kit.pop();
  }

  // --- the field: fence and grain ---
  {
    const { x0, x1, z0, z1 } = FIELD;
    const fence = (ax, az, bx, bz) => {
      const n = Math.ceil(Math.hypot(bx - ax, bz - az) / 2.5);
      for (let i = 0; i <= n; i++) {
        const x = ax + (bx - ax) * i / n, z = az + (bz - az) * i / n;
        kit.put(cyl(0.06, 0.07, 1.1, 5), M.wood, x, ground(x, z) + 0.5, z);
        if (i < n) {
          const x2 = ax + (bx - ax) * (i + 1) / n, z2 = az + (bz - az) * (i + 1) / n;
          const len = Math.hypot(x2 - x, z2 - z), a = Math.atan2(x2 - x, z2 - z);
          for (const h of [0.45, 0.85]) kit.put(cyl(0.035, 0.035, len, 4), M.light, (x + x2) / 2, ground((x + x2) / 2, (z + z2) / 2) + h, (z + z2) / 2, a, Math.PI / 2);
        }
      }
    };
    fence(x0, z0, x1, z0); fence(x1, z0, x1, z1 - 0.01); fence(x0, z1, x0, z0);
    fence(x0, z1, -17.5, z1); fence(-14.5, z1, x1, z1);              // gate gap on the near side
    // grain as instanced cross-quads
    const tex = canvasTex(64, (ctx, w, h) => {
      for (let i = 0; i < 9; i++) {
        const x = 6 + i * 6 + Math.random() * 3;
        ctx.strokeStyle = `hsl(${42 + Math.random() * 8},55%,${45 + Math.random() * 15}%)`; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(x, h); ctx.lineTo(x + (Math.random() - 0.5) * 6, 14); ctx.stroke();
        ctx.fillStyle = `hsl(44,60%,${55 + Math.random() * 12}%)`; ctx.fillRect(x - 2, 4 + Math.random() * 6, 4, 12);
      }
    });
    const a = new THREE.PlaneGeometry(0.8, 1.0); a.translate(0, 0.5, 0);
    const b = a.clone(); b.rotateY(Math.PI / 2);
    const geo = mergeGeometries([a, b]);
    const n = geo.attributes.normal; for (let i = 0; i < n.count; i++) n.setXYZ(i, 0, 1, 0);
    const im = new THREE.InstancedMesh(geo, std({ map: tex, alphaTest: 0.4, side: THREE.DoubleSide }), preset.grain);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0);
    for (let i = 0; i < preset.grain; i++) {
      const x = x0 + 0.6 + rand() * (x1 - x0 - 1.2), z = z0 + 0.6 + rand() * (z1 - z0 - 1.2), s = 0.8 + rand() * 0.4;
      q.setFromAxisAngle(up, rand() * 6.28);
      m4.compose(new THREE.Vector3(x, ground(x, z) - 0.05, z), q, new THREE.Vector3(s, s, s));
      im.setMatrixAt(i, m4);
    }
    im.receiveShadow = preset.shadows;
    scene.add(im);
  }

  // --- Jon's cooking spot by the smith's house ---
  {
    const x = 18.5, z = -8.5, y = ground(x, z);
    for (let i = 0; i < 3; i++) { const a = i * 2.1; kit.put(cyl(0.035, 0.035, 1.6, 5), M.dark, x + Math.cos(a) * 0.4, y + 0.75, z + Math.sin(a) * 0.4, -a, 0, 0.28); }
    kit.put(new THREE.SphereGeometry(0.3, 10, 6, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), M.iron, x, y + 0.75, z);
    for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; kit.put(new THREE.IcosahedronGeometry(0.12, 0), M.stone, x + Math.cos(a) * 0.45, y + 0.06, z + Math.sin(a) * 0.45); }
    kit.put(box(0.4, 0.1, 0.4), M.ember, x, y + 0.08, z);
    addCollider(x, z, 0.6);
    spot('pot', x, z, 2.4, 'Gryta');
  }

  batch.flush(scene, preset.shadows);

  // --- bonfire flames & smoke (recycled sprites) ---
  const dot = (a, b) => canvasTex(64, (ctx, w) => { const g = ctx.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2); g.addColorStop(0, a); g.addColorStop(1, b); ctx.fillStyle = g; ctx.fillRect(0, 0, w, w); });
  const flameTex = dot('rgba(255,240,200,1)', 'rgba(255,120,20,0)'), smokeTex = dot('rgba(120,120,120,.5)', 'rgba(120,120,120,0)');
  const fires = [];
  function fire(x, z, scale = 1, n = 10) {
    const base = new THREE.Vector3(x, ground(x, z) + 0.2, z);
    const fl = Array.from({ length: n }, (_, i) => {
      const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: flameTex, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
      s.userData.l = i / n; scene.add(s); return s;
    });
    const sm = Array.from({ length: Math.ceil(n * 0.7) }, (_, i) => {
      const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: smokeTex, depthWrite: false, transparent: true }));
      s.userData.l = i / 7; s.userData.dx = rand() - 0.5; scene.add(s); return s;
    });
    fires.push({ base, fl, sm, scale });
  }
  fire(0, 0, 1, preset.fireLight ? 12 : 7);
  fire(18.5, -8.5, 0.45, 5);
  let fireLight = null;
  if (preset.fireLight) { fireLight = new THREE.PointLight(0xff8a3a, 22, 26, 2); fireLight.position.set(0, ground(0, 0) + 1, 0); scene.add(fireLight); }

  function update(dt, t) {
    for (const f of fires) {
      for (const s of f.fl) {
        let l = s.userData.l += dt * 1.6;
        if (l > 1) { l = s.userData.l = 0; s.userData.ox = (Math.random() - 0.5) * 0.5; s.userData.oz = (Math.random() - 0.5) * 0.5; }
        s.position.set(f.base.x + (s.userData.ox ?? 0) * (1 - l) * f.scale, f.base.y + l * 1.3 * f.scale, f.base.z + (s.userData.oz ?? 0) * (1 - l) * f.scale);
        const sc = ((1 - l) * 0.9 + 0.15) * f.scale; s.scale.set(sc, sc * 1.4, 1);
        s.material.opacity = Math.sin(l * Math.PI); s.material.color.setHSL(0.08 - l * 0.05, 1, 0.55);
      }
      for (const s of f.sm) {
        let l = s.userData.l += dt * 0.12;
        if (l > 1) l = s.userData.l = 0;
        s.position.set(f.base.x + s.userData.dx * l * 2 + l * l * 2, f.base.y + (1.2 + l * 7) * f.scale, f.base.z + l);
        const sc = (0.6 + l * 3.5) * f.scale; s.scale.set(sc, sc, 1);
        s.material.opacity = Math.sin(l * Math.PI) * 0.45;
      }
    }
    if (fireLight) fireLight.intensity = 20 + Math.sin(t * 17) * 3 + Math.sin(t * 7.3) * 4;
  }

  function setEvening(k) { M.window.emissiveIntensity = 0.15 + 1.6 * k; if (fireLight) fireLight.distance = 26 + 14 * k; }

  return { spots, update, setEvening, materials: M, house, kit, batch };
}
