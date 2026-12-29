// Nyvik kyrkje – a white wooden long church west of the town centre, with a low stone wall round the churchyard,
// and its interior in Advent. Built for KRLE 10, akt 3 (Lysfestene); later acts may reuse it.
//
// buildExterior(G) – the church at (−36, 10) with the tower and door facing east (towards the town), the
//   churchyard wall with a gate at x = −25.5, a few plain gravestones. Village spots: «kyrkje» (the door) and
//   «kyrkjeport» (just outside the gate). Returns { door, gate, outside: {x, z} }.
// buildInterior(G, 'kyrkje') – the nave (8 × 16 m) with pews on both sides of the aisle, the altar with a
//   violet Advent cloth and a plain cross, the altar rail, a pulpit, an Advent candlestick with four candles,
//   a small organ at the back. God is never depicted. Same room interface as world/krle_rooms.js:
//   room.spot/place/world/contains/spawn/height, plus
//     room.advent(n) – how many of the four Advent candles burn (0–4),
//     room.service(on) – the congregation in the pews (merged, low-poly figures; off by default),
//     room.ladder(on) – the step ladder by the window where Torunn hangs the Advent star.
//   Spots: ky_alter (in front of the altar rail), ky_benk (the back pew), ky_utgang (the door).
//   room.at: marit (by the altar), torunn (by the ladder), guest (in the aisle), bench (the back pew, aisle
//   side), tiril (beside it), door.
import * as THREE from 'three';
import { Batcher, Kit, box, cyl, prism } from './kit.js';

const FLOOR = 200;
const ORIGIN = [1000, -480], W = 8, D = 16, H = 5.5;
const std = o => new THREE.MeshStandardMaterial({ roughness: 0.85, ...o });

// ------------------------------------------------------------------------------------------- exterior
const C = { x: -36, z: 10 };              // centre of the nave
const NAVE = { len: 12, wid: 7, h: 4.6 }, TOWER = { s: 3, h: 9.5 };
const WALL = { x0: -47, x1: -25.5, z0: 1, z1: 19, gate: 1.8 };

export function buildExterior(G) {
  const { scene, world, village } = G;
  const batch = new Batcher(), kit = new Kit(batch), group = new THREE.Group(); group.name = 'kyrkje'; scene.add(group);
  const M = {
    white: std({ color: 0xf2efe6 }), roof: std({ color: 0x3a3a40 }), stone: std({ color: 0x8a8880, roughness: 1 }),
    dark: std({ color: 0x5a3a24 }), win: new THREE.MeshStandardMaterial({ color: 0xf8e2a8, emissive: 0xf0c060, emissiveIntensity: 0.55 }),
    grave: std({ color: 0x9a9a94 }), cross: std({ color: 0xd8c890, metalness: 0.4, roughness: 0.4 }),
  };
  const g0 = world.groundAt(C.x, C.z);
  const x0 = C.x - NAVE.len / 2, x1 = C.x + NAVE.len / 2;
  // a stone footing so the building sits well on uneven ground
  kit.put(box(NAVE.len + 0.4, 1.2, NAVE.wid + 0.4), M.stone, C.x, g0 - 0.4, C.z);
  kit.put(box(NAVE.len, NAVE.h, NAVE.wid), M.white, C.x, g0 + NAVE.h / 2, C.z);
  // the roof: two slopes over a gable
  const pitch = 2.6, half = NAVE.wid / 2 + 0.35, slope = Math.hypot(half, pitch), ang = Math.atan2(pitch, half);
  for (const s of [-1, 1]) kit.put(box(NAVE.len + 0.6, 0.18, slope), M.roof, C.x, g0 + NAVE.h + pitch / 2, C.z + s * half / 2, 0, s * ang);
  kit.push(C.x, g0 + NAVE.h, C.z, Math.PI / 2); kit.put(prism(NAVE.wid, pitch, NAVE.len - 0.1), M.white, 0, 0, 0); kit.pop();
  // the choir (a lower annex at the west end)
  kit.put(box(3, 3.4, 4.6), M.white, x0 - 1.5, g0 + 1.7, C.z);
  kit.push(x0 - 1.5, g0 + 3.4, C.z, Math.PI / 2); kit.put(prism(4.6, 1.6, 3.0), M.roof, 0, 0, 0); kit.pop();
  // tall windows along both sides
  for (let i = 0; i < 4; i++) for (const s of [-1, 1]) kit.put(box(0.9, 2.0, 0.06), M.win, x0 + 2 + i * 2.7, g0 + 2.6, C.z + s * (NAVE.wid / 2 + 0.03));
  // the tower with a spire and a cross on top, the door facing east
  const tx = x1 + TOWER.s / 2;
  kit.put(box(TOWER.s, TOWER.h, TOWER.s), M.white, tx, g0 + TOWER.h / 2, C.z);
  kit.put(box(TOWER.s + 0.3, 0.2, TOWER.s + 0.3), M.roof, tx, g0 + TOWER.h, C.z);
  kit.put(cyl(0.01, TOWER.s * 0.72, 4.2, 4), M.roof, tx, g0 + TOWER.h + 2.1, C.z, Math.PI / 4);
  kit.put(box(0.08, 0.9, 0.08), M.cross, tx, g0 + TOWER.h + 4.6, C.z); kit.put(box(0.08, 0.08, 0.5), M.cross, tx, g0 + TOWER.h + 4.75, C.z);
  for (const s of [-1, 1]) kit.put(box(0.06, 0.8, 0.5), M.dark, tx + s * 0, g0 + TOWER.h - 1.4, C.z + s * (TOWER.s / 2 + 0.03), Math.PI / 2);
  kit.put(box(0.06, 0.8, 0.5), M.dark, tx + TOWER.s / 2 + 0.03, g0 + TOWER.h - 1.4, C.z);
  kit.put(box(0.1, 2.3, 1.4), M.dark, tx + TOWER.s / 2 + 0.05, g0 + 1.15, C.z);
  kit.put(box(1.4, 0.2, 2.2), M.stone, tx + TOWER.s / 2 + 0.7, g0 + 0.05, C.z);
  world.addBoxCollider(C.x - 0.75, C.z, NAVE.len + 1.5 + 3, NAVE.wid + 0.4, 0);
  world.addBoxCollider(tx, C.z, TOWER.s, TOWER.s, 0);

  // the churchyard wall, in two-metre pieces that follow the ground, with the gate in the east side
  const seg = (ax, az, bx, bz) => {
    const len = Math.hypot(bx - ax, bz - az), n = Math.max(1, Math.round(len / 2));
    for (let i = 0; i < n; i++) {
      const x = ax + (bx - ax) * (i + 0.5) / n, z = az + (bz - az) * (i + 0.5) / n, l = len / n + 0.05;
      kit.put(box(Math.abs(bx - ax) > 0.1 ? l : 0.5, 0.8, Math.abs(bz - az) > 0.1 ? l : 0.5), M.stone, x, world.groundAt(x, z) + 0.25, z);
    }
    world.addBoxCollider((ax + bx) / 2, (az + bz) / 2, Math.max(0.5, Math.abs(bx - ax)), Math.max(0.5, Math.abs(bz - az)), 0);
  };
  const gz0 = C.z - WALL.gate / 2, gz1 = C.z + WALL.gate / 2;
  seg(WALL.x0, WALL.z0, WALL.x1, WALL.z0); seg(WALL.x0, WALL.z1, WALL.x1, WALL.z1); seg(WALL.x0, WALL.z0, WALL.x0, WALL.z1);
  seg(WALL.x1, WALL.z0, WALL.x1, gz0); seg(WALL.x1, gz1, WALL.x1, WALL.z1);
  for (const z of [gz0, gz1]) kit.put(box(0.6, 1.3, 0.6), M.stone, WALL.x1, world.groundAt(WALL.x1, z) + 0.5, z);
  // a few plain gravestones in rows south and north of the church
  for (const [gx, gz] of [[-44, 3], [-42, 3], [-40, 3], [-38, 3.2], [-44, 17], [-41.5, 17], [-39, 17], [-34, 16.8], [-32, 17]]) {
    const y = world.groundAt(gx, gz);
    kit.put(box(0.6, 0.75, 0.14), M.grave, gx, y + 0.3, gz);
  }
  batch.flush(group, true);

  const door = { x: tx + TOWER.s / 2 + 1.4, z: C.z }, gate = { x: WALL.x1 + 1.6, z: C.z };
  village.spots.kyrkje = { id: 'kyrkje', x: door.x, z: door.z, r: 2.4, label: 'Nyvik kyrkje' };
  village.spots.kyrkjeport = { id: 'kyrkjeport', x: gate.x, z: gate.z, r: 2.6, label: 'Porten til kyrkjegarden' };
  return { door, gate, group };
}

// ------------------------------------------------------------------------------------------- interior
export function buildInterior(G, name) {
  const { world } = G;
  const [ox, oz] = ORIGIN;
  const group = new THREE.Group(); group.position.set(ox, FLOOR, oz); G.scene.add(group);
  const batch = new Batcher(), kit = new Kit(batch);
  const room = { name, group, spots: {}, origin: [ox, oz], height: H };
  room.contains = (x, z) => Math.abs(x - ox) < W / 2 + 1 && Math.abs(z - oz) < D / 2 + 1;
  room.world = (lx, lz) => ({ x: ox + lx, z: oz + lz });
  room.spot = (id, lx, lz, r, label) => { const s = { id, x: ox + lx, z: oz + lz, r, label }; room.spots[id] = s; G.village.spots[id] = s; };
  room.place = (id, lx, lz, faceX = 0, faceZ = 0) => {
    const n = G.cast.get(id); n.place(ox + lx, oz + lz, Math.atan2(faceX - lx, faceZ - lz)); n.root.visible = true; n.show(true); return n;
  };
  // room.sit(…same as place…): seat the person on a chair whose seat centre is at (lx, lz)
  room.sit = (id, lx, lz, faceX = 0, faceZ = 0, seatH) => { room.place(id, lx, lz, faceX, faceZ); const n = G.cast.get(id); n.sit(n.root.position.x, n.root.position.z, n.faceAngle, seatH); return n; };
  world.addZone(ox - W / 2 - 2, ox + W / 2 + 2, oz - D / 2 - 2, oz + D / 2 + 2);
  world.addPlatform(ox - W / 2 - 1, ox + W / 2 + 1, oz - D / 2 - 1, oz + D / 2 + 1, FLOOR);
  const boxCol = (lx, lz, bw, bd) => world.addBoxCollider(ox + lx, oz + lz, bw, bd, 0);

  const M = {
    wall: std({ color: 0xf0ece2 }), ceiling: std({ color: 0x8a6a48 }), floor: std({ color: 0x9a7a58, roughness: 0.6 }),
    pew: std({ color: 0x6a4a30 }), wood: std({ color: 0xa8804e }), runner: std({ color: 0x8a2a2a, roughness: 1 }),
    violet: std({ color: 0x5a2a7a, roughness: 1 }), white: std({ color: 0xf6f4ee }), gold: std({ color: 0xc8a040, metalness: 0.6, roughness: 0.35 }),
    candle: std({ color: 0xf6f0e0 }), green: std({ color: 0x2e5a34 }), pipe: std({ color: 0xc0c4c8, metalness: 0.6, roughness: 0.3 }),
    window: new THREE.MeshStandardMaterial({ color: 0x3a4a6a, emissive: 0x1a2a4a, emissiveIntensity: 0.6 }),
    flame: new THREE.MeshStandardMaterial({ color: 0xffd080, emissive: 0xffb040, emissiveIntensity: 2.2 }),
    star: new THREE.MeshStandardMaterial({ color: 0xfff0c0, emissive: 0xffd070, emissiveIntensity: 1.2 }),
  };
  // shell: floor, walls, a pitched wooden ceiling, tall windows on both long sides, the door in the south wall
  kit.put(box(W, 0.2, D), M.floor, 0, -0.1, 0);
  kit.put(box(1.4, 0.02, D - 2), M.runner, 0, 0.01, 0.5);
  for (const s of [-1, 1]) {
    kit.put(box(W, H, 0.3), M.wall, 0, H / 2, s * D / 2);
    kit.put(box(0.3, H, D), M.wall, s * W / 2, H / 2, 0);
    kit.put(box(W / 2 + 0.6, 0.15, D), M.ceiling, s * W / 4, H + 0.8, 0, 0, 0, -s * 0.38);
    boxCol(0, s * D / 2, W, 0.6); boxCol(s * W / 2, 0, 0.6, D);
    for (const z of [-4.5, -1, 2.5, 6]) kit.put(box(0.08, 2.4, 0.9), M.window, s * (W / 2 - 0.17), 2.9, z);
  }
  kit.put(box(W, 1.6, 0.3), M.wall, 0, H + 0.6, -D / 2); kit.put(box(W, 1.6, 0.3), M.wall, 0, H + 0.6, D / 2);
  kit.put(box(1.4, 2.4, 0.1), M.pew, 0, 1.2, D / 2 - 0.2);
  // the chancel: a step, the altar rail with an opening, the altar with a violet cloth, a plain cross
  const az = -D / 2;
  kit.put(box(W - 0.6, 0.2, 3.4), M.floor, 0, 0.1, az + 1.7);
  for (const s of [-1, 1]) { kit.put(box(2.6, 0.08, 0.14), M.wood, s * 2.0, 0.85, az + 3.4); for (let i = 0; i < 6; i++) kit.put(box(0.05, 0.7, 0.05), M.wood, s * (0.9 + i * 0.44), 0.5, az + 3.4); kit.put(box(2.6, 0.18, 0.4), M.violet, s * 2.0, 0.28, az + 3.65); }
  boxCol(-2.0, az + 3.4, 2.7, 0.4); boxCol(2.0, az + 3.4, 2.7, 0.4);
  kit.put(box(2.0, 1.0, 0.8), M.white, 0, 0.7, az + 0.9);
  kit.put(box(2.04, 0.6, 0.82), M.violet, 0, 0.85, az + 0.9);
  kit.put(box(0.6, 0.03, 0.84), M.white, 0, 1.2, az + 0.9);
  for (const sx of [-0.7, 0.7]) { kit.put(cyl(0.06, 0.08, 0.3, 8), M.gold, sx, 1.35, az + 0.9); kit.put(cyl(0.035, 0.035, 0.35, 8), M.candle, sx, 1.67, az + 0.9); }
  kit.put(box(0.12, 1.6, 0.06), M.gold, 0, 2.9, az + 0.2); kit.put(box(0.9, 0.12, 0.06), M.gold, 0, 3.25, az + 0.2);
  boxCol(0, az + 0.9, 2.2, 1.0);
  // the pulpit on the north-east side
  kit.put(cyl(0.55, 0.45, 1.2, 8), M.wood, 3.0, 1.6, az + 4.4); kit.put(cyl(0.2, 0.3, 1.0, 8), M.wood, 3.0, 0.5, az + 4.4);
  kit.put(box(0.6, 0.06, 0.4), M.violet, 3.0, 2.2, az + 4.1, 0, -0.3);
  boxCol(3.0, az + 4.4, 1.1, 1.1);
  // the Advent candlestick on a stand by the chancel (four candles; the flames are their own small mesh)
  const ac = { x: -2.6, z: az + 4.4 };
  kit.put(cyl(0.05, 0.25, 1.0, 8), M.wood, ac.x, 0.5, ac.z); kit.put(box(0.9, 0.08, 0.26), M.green, ac.x, 1.04, ac.z);
  const flames = [];
  for (let i = 0; i < 4; i++) {
    const cx = ac.x - 0.33 + i * 0.22; kit.put(cyl(0.035, 0.035, 0.26, 8), M.violet, cx, 1.21, ac.z);
    const f = new THREE.Mesh(new THREE.ConeGeometry(0.025, 0.08, 6), M.flame); f.position.set(cx, 1.39, ac.z); group.add(f); flames.push(f);
  }
  boxCol(ac.x, ac.z, 0.7, 0.5);
  room.advent = n => flames.forEach((f, i) => { f.visible = i < n; });
  // pews: six rows on each side of the aisle
  const ROWS = [-2.4, -1.1, 0.2, 1.5, 2.8, 4.1];
  for (const z of ROWS) for (const s of [-1, 1]) {
    const x = s * 2.35;
    kit.put(box(2.7, 0.08, 0.45), M.pew, x, 0.45, z); kit.put(box(2.7, 0.7, 0.07), M.pew, x, 0.8, z + 0.26);
    for (const e of [-1, 1]) kit.put(box(0.07, 0.95, 0.55), M.pew, x + e * 1.33, 0.48, z + 0.05);
    boxCol(x, z + 0.05, 2.8, 0.6);
  }
  // the organ at the back (west corner) and a hymn board
  kit.put(box(1.6, 1.2, 0.7), M.pew, -2.6, 0.6, D / 2 - 1.0);
  for (let i = 0; i < 7; i++) kit.put(cyl(0.06, 0.06, 1.2 + (3 - Math.abs(i - 3)) * 0.25, 6), M.pipe, -3.2 + i * 0.2, 1.8 + (3 - Math.abs(i - 3)) * 0.12, D / 2 - 1.2);
  boxCol(-2.6, D / 2 - 1.0, 1.7, 0.8);
  kit.put(box(0.7, 1.0, 0.05), M.pew, 3.7, 2.4, az + 6.0, -Math.PI / 2);
  // the Advent star hung in the first window on the east side, and the ladder below it (Torunn's job)
  const star = new THREE.Group(); group.add(star);
  { const b = new Batcher(), k = new Kit(b); for (let i = 0; i < 5; i++) k.put(new THREE.ConeGeometry(0.09, 0.32, 4), M.star, 0, 0, 0, 0, 0, i * Math.PI * 2 / 5); b.flush(star, false); star.position.set(W / 2 - 0.5, 3.0, -4.5); star.rotation.y = Math.PI / 2; }
  const ladder = new THREE.Group(); group.add(ladder);
  { const b = new Batcher(), k = new Kit(b); for (const s of [-1, 1]) k.put(box(0.06, 1.8, 0.06), M.wood, 0, 0.9, s * 0.25, 0, 0, s * 0.0 + 0.12); for (let i = 0; i < 4; i++) k.put(box(0.06, 0.04, 0.5), M.wood, 0.1 - i * 0.03, 0.4 + i * 0.4, 0); b.flush(ladder, false); ladder.position.set(W / 2 - 0.8, 0, -3.6); }
  room.ladder = on => { ladder.visible = on; };
  // the congregation: simple seated figures, merged (shown only during the service)
  const folk = new THREE.Group(); group.add(folk); folk.visible = false;
  {
    const b = new Batcher(), k = new Kit(b);
    const coats = [0x3a4a6a, 0x6a3a3a, 0x2a2a2e, 0x5a6a4a, 0x7a6a5a, 0x4a3a5a].map(c => std({ color: c })), skin = std({ color: 0xe0b896 }), hair = std({ color: 0x4a3a2a });
    let n = 0;
    for (const z of ROWS.slice(0, 5)) for (const s of [-1, 1]) for (const dx of [-0.8, 0.5]) {
      if ((n++ * 7) % 5 === 0) continue;
      const x = s * 2.35 + dx + ((n * 13) % 5) * 0.06;
      k.put(box(0.42, 0.62, 0.3), coats[n % 6], x, 0.78, z + 0.02);
      k.put(new THREE.SphereGeometry(0.13, 8, 6), skin, x, 1.22, z);
      k.put(new THREE.SphereGeometry(0.135, 8, 6), hair, x, 1.26, z + 0.04, 0, 0, 0, 1, 0.8, 1);
    }
    b.flush(folk, false);
  }
  room.service = on => { folk.visible = on; };
  // light: soft daylight from the windows and warm lamps under the ceiling
  group.add(new THREE.HemisphereLight(0xfff4e0, 0x6a5a4a, 1.6));
  const pl = new THREE.PointLight(0xffe8c8, 10, 14, 1.4); pl.position.set(0, H - 0.5, -2); group.add(pl);
  const pl2 = new THREE.PointLight(0xffd8a0, 4, 6, 1.6); pl2.position.set(0, 2.2, az + 2.2); group.add(pl2);

  room.spot('ky_alter', 0, az + 4.4, 1.7, 'Alteret');
  room.spot('ky_benk', 0, 4.9, 1.5, 'Benken bakerst');
  room.spot('ky_utgang', 0, D / 2 - 1.0, 1.4, 'Gå ut av kyrkja');
  room.at = { marit: [0, az + 2.6], torunn: [W / 2 - 1.6, -3.2], guest: [0, -3.4], bench: [-0.6, 4.9], tiril: [-1.1, 4.3], door: [0.6, D / 2 - 1.6] };
  room.spawn = { ...room.world(0, D / 2 - 1.6), yaw: 0 };
  room.advent(2); room.ladder(false);

  batch.flush(group, false);
  group.traverse(o => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = false; } });
  return room;
}
