// Interiors for Act III's time jump: the Storting chamber, the government's meeting room and
// a courtroom. Loaded only when the player first steps through the time stone.
// Rooms are built far outside the landscape on a raised platform; the outdoor world is
// hidden while the player is inside (see G.enterInterior in game.js).
import * as THREE from 'three';
import { Batcher, Kit, box, cyl } from './kit.js';
import { canvasTex } from './terrain.js';
import { addGlimpseStone } from './glimpses.js';

const FLOOR = 200;
const ORIGIN = { storting: [0, -400], regjering: [70, -400], retten: [140, -400] };

const std = o => new THREE.MeshStandardMaterial({ roughness: 0.85, ...o });
let MAT = null;
function materials() {
  if (MAT) return MAT;
  const panel = canvasTex(128, (ctx, w, h) => {
    ctx.fillStyle = '#c9b48c'; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = 'rgba(120,96,60,.35)'; ctx.lineWidth = 3;
    for (let x = 0; x < w; x += 64) for (let y = 0; y < h; y += 64) ctx.strokeRect(x + 6, y + 6, 52, 52);
  }, { repeat: 4 });
  const parquet = canvasTex(128, (ctx, w, h) => {
    ctx.fillStyle = '#5a3c24'; ctx.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 16) for (let x = 0; x < w; x += 64) {
      const v = 120 + Math.random() * 40 | 0; ctx.fillStyle = `rgb(${v},${v * 0.72 | 0},${v * 0.45 | 0})`;
      ctx.fillRect((x + ((y / 16) % 2) * 32) % w, y, 63, 15); ctx.fillRect((x + ((y / 16) % 2) * 32) - w, y, 63, 15);
    }
  }, { repeat: 8 });
  MAT = {
    wall: std({ map: panel }), floor: std({ map: parquet }), carpet: std({ color: 0x7a2a2e, roughness: 1 }),
    desk: std({ color: 0x5a3a24 }), chair: std({ color: 0x8a2a30 }), dark: std({ color: 0x2a2220 }),
    ceiling: std({ color: 0xeee6d6 }), gold: std({ color: 0xc8a040, metalness: 0.6, roughness: 0.35 }),
    lamp: new THREE.MeshStandardMaterial({ color: 0xfff0d0, emissive: 0xffe0a0, emissiveIntensity: 1.2 }),
    window: new THREE.MeshStandardMaterial({ color: 0xbcd6ee, emissive: 0x9ac0e8, emissiveIntensity: 0.7 }),
    blue: std({ color: 0x2a4a7a }), white: std({ color: 0xf2efe8 }), red: std({ color: 0xb0282a }),
  };
  return MAT;
}
// A painted canvas on a wall (mural, portraits, coat of arms)
function picture(draw, w, h) {
  const t = canvasTex(256, draw, { w: Math.round(256 * w / h) });
  return new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: t, roughness: 0.9 }));
}

export function buildInterior(G, name) {
  const { world } = G;
  const [ox, oz] = ORIGIN[name];
  const M = materials();
  const group = new THREE.Group(); group.position.set(ox, FLOOR, oz); G.scene.add(group);
  const batch = new Batcher(), kit = new Kit(batch);
  const room = { name, group, spots: {}, origin: [ox, oz] };
  const W = { storting: [28, 26], regjering: [16, 14], retten: [18, 18] }[name];
  const [w, d] = W, H = name === 'storting' ? 8 : 5;
  room.contains = (x, z) => Math.abs(x - ox) < w / 2 + 1 && Math.abs(z - oz) < d / 2 + 1;
  room.world = (lx, lz) => ({ x: ox + lx, z: oz + lz });
  room.spot = (id, lx, lz, r, label) => { const s = { id, x: ox + lx, z: oz + lz, r, label }; room.spots[id] = s; G.village.spots[id] = s; };
  room.place = (id, lx, lz, faceX = 0, faceZ = 0) => {
    const n = G.cast.get(id); n.place(ox + lx, oz + lz, Math.atan2(faceX - lx, faceZ - lz)); n.root.visible = true; return n;
  };
  // room.sit(id, lx, lz, faceX, faceZ): seat a person on a chair whose seat centre is at (lx, lz), facing (faceX, faceZ)
  room.sit = (id, lx, lz, faceX = 0, faceZ = 0) => {
    const n = G.cast.get(id); n.sit(ox + lx, oz + lz, Math.atan2(faceX - lx, faceZ - lz)); n.root.visible = true; return n;
  };
  world.addZone(ox - w / 2 - 2, ox + w / 2 + 2, oz - d / 2 - 2, oz + d / 2 + 2);
  world.addPlatform(ox - w / 2 - 1, ox + w / 2 + 1, oz - d / 2 - 1, oz + d / 2 + 1, FLOOR);
  const col = (lx, lz, r) => world.addCollider(ox + lx, oz + lz, r);
  const boxCol = (lx, lz, bw, bd, rot = 0) => world.addBoxCollider(ox + lx, oz + lz, bw, bd, rot);
  // A chair with four legs and a back (cushioned in `cushion`); the sitter faces local +z, turned by `ry`.
  const chair = (lx, lz, ry, cushion, { y = 0, back = 0.75 } = {}) => {
    kit.push(lx, y, lz, ry);
    kit.put(box(0.55, 0.08, 0.5), M.desk, 0, 0.46, 0);
    for (const [px, pz] of [[-0.23, -0.2], [0.23, -0.2], [-0.23, 0.2], [0.23, 0.2]]) kit.put(box(0.05, 0.44, 0.05), M.dark, px, 0.22, pz);
    kit.put(box(0.55, back, 0.07), M.desk, 0, 0.5 + back / 2, -0.24);
    kit.put(box(0.45, back * 0.75, 0.03), cushion, 0, 0.5 + back / 2, -0.2);
    kit.put(box(0.47, 0.05, 0.42), cushion, 0, 0.52, 0.01);
    kit.pop();
  };

  // shell: floor, walls, ceiling
  kit.put(box(w, 0.2, d), name === 'storting' ? M.carpet : M.floor, 0, -0.1, 0);
  kit.put(box(w, 0.3, d), M.ceiling, 0, H, 0);
  for (const s of [-1, 1]) {
    kit.put(box(w, H, 0.3), M.wall, 0, H / 2, s * d / 2);
    kit.put(box(0.3, H, d), M.wall, s * w / 2, H / 2, 0);
    boxCol(0, s * d / 2, w, 0.6); boxCol(s * w / 2, 0, 0.6, d);
  }
  const lights = new THREE.Group(); group.add(lights);
  lights.add(new THREE.HemisphereLight(0xfff4e0, 0x6a5a48, 1.6));
  const pl = new THREE.PointLight(0xffe8c0, 14, w * 1.4, 1.6); pl.position.set(0, H - 1.2, 0); lights.add(pl);
  const dl = new THREE.DirectionalLight(0xfff0dc, 1.2); dl.position.set(3, H, 6); dl.target.position.set(0, 0, 0); lights.add(dl, dl.target);

  if (name === 'storting') buildStorting(); else if (name === 'regjering') buildRegjering(); else buildRetten();

  batch.flush(group, false);
  group.traverse(o => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = false; } });
  // glimpse stones that belong in this room
  for (const [id, g] of Object.entries(G.act.glimpses)) if (g.interior === name) addGlimpseStone(G, id, ox + g.x, oz + g.z, { indoor: true });
  return room;

  // ---------------------------------------------------------------- the Storting chamber
  function buildStorting() {
    // horseshoe of desks facing the rostrum (centre at local 0,-8)
    const cz = -8;
    [[5.2, 11], [6.8, 15], [8.4, 19]].forEach(([r, n], row) => {
      for (let i = 0; i < n; i++) {
        const a = -1.75 + (i / (n - 1)) * 3.5;               // radians from +z
        const x = Math.sin(a) * r, z = cz + Math.cos(a) * r;
        if (z > 7 || Math.abs(a) < 0.24) continue;      // a centre aisle from the lobby
        kit.push(x, row * 0.25, z, a + Math.PI);
        kit.put(box(1.0, 0.1, 0.55), M.desk, 0, 0.78, 0);
        kit.put(box(1.0, 0.7, 0.08), M.desk, 0, 0.4, 0.27);
        kit.put(box(0.55, 0.5, 0.5), M.chair, 0, 0.3, -0.5);
        kit.put(box(0.55, 0.6, 0.08), M.chair, 0, 0.75, -0.78);
        kit.pop();
      }
      // raised step under the row
      if (row) for (let i = 0; i < 24; i++) {
        const a = -1.8 + (i / 23) * 3.6, x = Math.sin(a) * r, z = cz + Math.cos(a) * r;
        if (z < 7 && Math.abs(a) > 0.24) kit.put(box(1.1, row * 0.25, 1.6), M.carpet, x, row * 0.125 - 0.01, z, a);
      }
    });
    for (let i = 0; i < 30; i++) {
      const a = -1.75 + (i / 29) * 3.5; if (Math.abs(a) < 0.3) continue;
      for (const r of [5.2, 6.8, 8.4]) { const z = cz + Math.cos(a) * r; if (z < 7) col(Math.sin(a) * r, z, 0.5); }
    }
    // the president's rostrum and the speaker's lectern
    kit.put(box(5, 1.2, 1.6), M.desk, 0, 0.6, cz - 2.6);
    kit.put(box(5.2, 0.1, 1.8), M.gold, 0, 1.22, cz - 2.6);
    kit.put(box(0.9, 1.5, 0.9), M.chair, 0, 1.9, cz - 3.0);
    kit.put(box(1.2, 1.1, 0.7), M.desk, 0, 0.55, cz - 0.9);           // talerstolen
    boxCol(0, cz - 2.6, 5.2, 1.8); col(0, cz - 0.9, 0.6);
    // big mural behind the rostrum
    const mural = picture((ctx, cw, ch) => {
      const g = ctx.createLinearGradient(0, 0, 0, ch); g.addColorStop(0, '#9ab8d0'); g.addColorStop(1, '#d8c8a0');
      ctx.fillStyle = g; ctx.fillRect(0, 0, cw, ch);
      ctx.fillStyle = '#4a6a4a'; ctx.beginPath(); ctx.moveTo(0, ch * 0.7);
      for (let x = 0; x <= cw; x += 20) ctx.lineTo(x, ch * (0.55 + 0.12 * Math.sin(x * 0.03)));
      ctx.lineTo(cw, ch); ctx.lineTo(0, ch); ctx.fill();
      for (let i = 0; i < 14; i++) {                         // people gathered at a ting
        const x = 40 + i * (cw - 80) / 13, y = ch * 0.78;
        ctx.fillStyle = ['#7a3a2a', '#2a4a7a', '#6a6a3a', '#5a2a5a'][i % 4]; ctx.fillRect(x - 6, y - 26, 12, 26);
        ctx.fillStyle = '#e0b090'; ctx.beginPath(); ctx.arc(x, y - 32, 6, 0, 7); ctx.fill();
      }
      ctx.fillStyle = '#3a2a1c'; ctx.font = 'bold 22px Georgia'; ctx.textAlign = 'center'; ctx.fillText('ALT FOLKET', cw / 2, 30);
    }, 12, 4);
    mural.position.set(0, 4.6, -d / 2 + 0.17); group.add(mural);
    // chandelier
    kit.put(cyl(1.6, 1.2, 0.3, 16), M.gold, 0, H - 1.0, -3);
    kit.put(cyl(1.3, 1.3, 0.2, 16), M.lamp, 0, H - 1.25, -3);
    // tall windows on the side walls
    for (const s of [-1, 1]) for (const z of [-8, -2, 4]) kit.put(box(0.1, 3.2, 1.6), M.window, s * (w / 2 - 0.17), 3.6, z);
    // lobby: a railing between the chamber and the visitors' area
    for (const x of [-12, -9, -6, 6, 9, 12]) kit.put(box(2.8, 0.9, 0.12), M.desk, x, 0.45, 5.6);
    room.spawn = { ...room.world(0, 10), yaw: 0 };
    room.spot('st_utgang', 0, 12, 2, 'Gå tilbake gjennom tidssteinen');
    room.spot('st_regjering', 12, 10, 2.2, 'Gå til regjeringen');
    const doorL = box(1.8, 3, 0.1); kit.put(doorL, M.dark, 12, 1.5, d / 2 - 0.2); kit.put(doorL, M.dark, 0, 1.5, d / 2 - 0.2);
    const sign = picture((ctx, cw, ch) => { ctx.fillStyle = '#2a2220'; ctx.fillRect(0, 0, cw, ch); ctx.fillStyle = '#f2e6c8'; ctx.font = 'bold 60px Georgia'; ctx.textAlign = 'center'; ctx.fillText('REGJERINGEN →', cw / 2, ch * 0.62); }, 2.2, 0.5);
    sign.position.set(12, 3.4, d / 2 - 0.2); sign.rotation.y = Math.PI; group.add(sign);
  }

  // ---------------------------------------------------------------- the government's meeting room
  function buildRegjering() {
    kit.put(box(7, 0.1, 2.2), M.desk, 0, 0.8, -1.5);
    for (const [x, z] of [[-3, 0.5], [3, 0.5], [-3, -3.5], [3, -3.5]]) kit.put(box(0.1, 0.8, 0.1), M.dark, x, 0.4, z * 0.4 - 0.9);
    boxCol(0, -1.5, 7.2, 2.4);
    for (let i = 0; i < 6; i++) for (const s of [-1, 1]) chair(-2.8 + i * 1.1, -1.5 + s * 1.5, s < 0 ? 0 : Math.PI, M.blue);
    chair(-4.1, -1.5, Math.PI / 2, M.blue, { back: 1.0 });   // the prime minister at the end of the table
    for (const x of [-5.5, -2, 2, 5.5]) {
      const p = picture((ctx, cw, ch) => {
        ctx.fillStyle = '#4a3a2a'; ctx.fillRect(0, 0, cw, ch); ctx.fillStyle = `hsl(${(x * 40 + 400) % 360},25%,55%)`; ctx.fillRect(12, 12, cw - 24, ch - 24);
        ctx.fillStyle = '#e0b090'; ctx.beginPath(); ctx.arc(cw / 2, ch * 0.42, cw * 0.16, 0, 7); ctx.fill();
        ctx.fillStyle = '#2a2a3a'; ctx.fillRect(cw * 0.28, ch * 0.62, cw * 0.44, ch * 0.3);
      }, 1.1, 1.4);
      p.position.set(x, 3, -d / 2 + 0.17); group.add(p);
    }
    for (const s of [-1, 1]) for (const z of [-3, 2]) kit.put(box(0.1, 2.4, 1.4), M.window, s * (w / 2 - 0.17), 2.6, z);
    room.spawn = { ...room.world(0, 5), yaw: 0 };
    room.spot('rg_retten', 6, 6, 2.2, 'Gå videre til tingretten');
    kit.put(box(1.6, 2.8, 0.1), M.dark, 6, 1.4, d / 2 - 0.2);
  }

  // ---------------------------------------------------------------- the courtroom
  function buildRetten() {
    // the bench: judge in the middle, two lay judges (meddommere) at the sides
    kit.put(box(7, 0.4, 2.6), M.desk, 0, 0.2, -6.4);
    kit.put(box(7, 0.8, 0.3), M.desk, 0, 0.8, -5.2);
    kit.put(box(7.2, 0.08, 0.9), M.desk, 0, 1.24, -5.5);
    // high-backed chairs behind the bench, on the raised floor (the dais is walkable)
    for (const x of [-2.2, 0, 2.2]) chair(x, -7.4, 0, x ? M.blue : M.red, { y: 0.4, back: x ? 0.9 : 1.25 });
    world.addPlatform(ox - 3.5, ox + 3.5, oz - 7.7, oz - 6.0, FLOOR + 0.4);
    boxCol(0, -5.6, 7.2, 0.8);
    // coat of arms
    const arms = picture((ctx, cw, ch) => {
      ctx.fillStyle = '#b0282a'; ctx.beginPath(); ctx.moveTo(cw * 0.15, ch * 0.08); ctx.lineTo(cw * 0.85, ch * 0.08); ctx.lineTo(cw * 0.85, ch * 0.55);
      ctx.quadraticCurveTo(cw * 0.85, ch * 0.88, cw / 2, ch * 0.96); ctx.quadraticCurveTo(cw * 0.15, ch * 0.88, cw * 0.15, ch * 0.55); ctx.fill();
      ctx.fillStyle = '#e8c040'; ctx.beginPath(); ctx.arc(cw / 2, ch * 0.48, cw * 0.18, 0, 7); ctx.fill();
      ctx.fillRect(cw * 0.36, ch * 0.16, cw * 0.28, ch * 0.1);
    }, 1.2, 1.5);
    arms.position.set(0, 3.4, -d / 2 + 0.17); group.add(arms);
    // witness stand, prosecution and defence tables, public benches
    kit.put(box(1.2, 1.1, 0.8), M.desk, 0, 0.55, -1.6); col(0, -1.6, 0.7);
    for (const x of [-4.5, 4.5]) { kit.put(box(2.6, 0.08, 1.0), M.desk, x, 0.78, 0.4); kit.put(box(2.6, 0.76, 0.08), M.desk, x, 0.38, -0.08); boxCol(x, 0.4, 2.6, 1.0); }
    for (const z of [4.2, 5.8]) for (const x of [-4.5, 4.5]) { kit.put(box(4.4, 0.45, 0.6), M.desk, x, 0.23, z); boxCol(x, z, 4.4, 0.6); }
    for (const s of [-1, 1]) for (const z of [-4, 2]) kit.put(box(0.1, 2.4, 1.4), M.window, s * (w / 2 - 0.17), 2.6, z);
    room.spawn = { ...room.world(0, 7.5), yaw: 0 };
    room.bench = room.world(2.2, -6.7);
    room.spot('rt_utgang', 0, 8.4, 2, 'Gå tilbake til Nyvik');
    kit.put(box(1.6, 2.8, 0.1), M.dark, 0, 1.4, d / 2 - 0.2);
  }
}
