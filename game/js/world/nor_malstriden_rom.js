// Norsk 10. trinn, akt 3 – Målstriden: the two rooms the law stone takes the pupil to (loaded on demand).
//   stue1840   – a farmhouse living room in Nyvik in the 1840s (the smed family): an open hearth, a table where
//                the word collector Sjur writes, benches, a bed alcove, a shelf with wooden bowls. ORIGIN (930, -560).
//   klasse1950 – a classroom in the early 1950s (young Gudrun's school): rows of desks, a blackboard, the
//                teacher's desk, a stove and a wall map. ORIGIN (975, -560).
// Same room interface as world/nor_skuleavisa.js:
//   room.spot(id, lx, lz, r, label), room.place(id, lx, lz, faceX, faceZ), room.world(lx, lz), room.contains(x, z),
//   room.at (local [x, z]), room.spawn.
// Spots: stue1840 – st_bord (the table), ut_stue (back to the law stone);
//        klasse1950 – kl_pult (Gudrun's desk), ut_klasse (back to the law stone).
import * as THREE from 'three';
import { Batcher, Kit, box, cyl } from './kit.js';
import { canvasTex } from './terrain.js';

const FLOOR = 200;
const ORIGIN = { stue1840: [930, -560], klasse1950: [975, -560] };
const SIZE = { stue1840: [9, 7], klasse1950: [11, 8] };
const HEIGHT = { stue1840: 3.0, klasse1950: 3.2 };
const std = o => new THREE.MeshStandardMaterial({ roughness: 0.88, ...o });

function picture(draw, w, h, px = 512) {
  const tex = canvasTex(Math.round(px * h / w), draw, { w: px });
  return new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9 }));
}

export function buildInterior(G, name) {
  const { world } = G;
  const [ox, oz] = ORIGIN[name], [w, d] = SIZE[name], H = HEIGHT[name];
  const group = new THREE.Group(); group.position.set(ox, FLOOR, oz); G.scene.add(group);
  const batch = new Batcher(), kit = new Kit(batch);
  const room = { name, group, spots: {}, origin: [ox, oz], height: H };
  room.contains = (x, z) => Math.abs(x - ox) < w / 2 + 1 && Math.abs(z - oz) < d / 2 + 1;
  room.world = (lx, lz) => ({ x: ox + lx, z: oz + lz });
  room.spot = (id, lx, lz, r, label) => { const s = { id, x: ox + lx, z: oz + lz, r, label }; room.spots[id] = s; G.village.spots[id] = s; };
  room.place = (id, lx, lz, faceX = 0, faceZ = 0) => {
    const n = G.cast.get(id); n.place(ox + lx, oz + lz, Math.atan2(faceX - lx, faceZ - lz)); n.root.visible = true; n.show(true); return n;
  };
  // room.sit(…same as place…): seat the person on a chair whose seat centre is at (lx, lz)
  room.sit = (id, lx, lz, faceX = 0, faceZ = 0, seatH) => { room.place(id, lx, lz, faceX, faceZ); const n = G.cast.get(id); n.sit(n.root.position.x, n.root.position.z, n.faceAngle, seatH); return n; };
  world.addZone(ox - w / 2 - 2, ox + w / 2 + 2, oz - d / 2 - 2, oz + d / 2 + 2);
  world.addPlatform(ox - w / 2 - 1, ox + w / 2 + 1, oz - d / 2 - 1, oz + d / 2 + 1, FLOOR);
  const col = (lx, lz, bw, bd) => world.addBoxCollider(ox + lx, oz + lz, bw, bd, 0);
  const add = (mesh, x, y, z, ry = 0) => { mesh.position.set(x, y, z); mesh.rotation.y = ry; group.add(mesh); return mesh; };
  const lights = new THREE.Group(); group.add(lights);

  if (name === 'stue1840') buildStue(); else buildKlasse();
  batch.flush(group, false);
  group.traverse(o => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = false; } });
  return room;

  // ------------------------------------------------------------------ the 1840s living room
  function buildStue() {
    const M = {
      log: std({ color: 0xa87a4e }), logDark: std({ color: 0x8a6038 }), floor: std({ color: 0xa8825a }), stone: std({ color: 0x7a7570 }),
      soot: std({ color: 0x2a2624 }), wood: std({ color: 0x9a7448 }), wool: std({ color: 0x8a3a2a }), linen: std({ color: 0xe8dcc0 }),
      fire: new THREE.MeshStandardMaterial({ color: 0xffa040, emissive: 0xff7a20, emissiveIntensity: 1.6 }),
      window: new THREE.MeshStandardMaterial({ color: 0xc8d8e0, emissive: 0x8aa0b0, emissiveIntensity: 0.5 }),
      paper: std({ color: 0xf0e6c8 }), ink: std({ color: 0x1a1a22 }),
    };
    kit.put(box(w, 0.2, d), M.floor, 0, -0.1, 0);
    kit.put(box(w, 0.25, d), M.logDark, 0, H, 0);
    // walls of stacked logs
    for (let i = 0; i < 9; i++) {
      const y = 0.15 + i * 0.29, m = i % 2 ? M.log : M.logDark;
      for (const s of [-1, 1]) { kit.put(box(w + 0.3, 0.3, 0.32), m, 0, y, s * d / 2); kit.put(box(0.32, 0.3, d + 0.3), m, s * w / 2, y, 0); }
    }
    for (const s of [-1, 1]) { col(0, s * d / 2, w, 0.6); col(s * w / 2, 0, 0.6, d); }
    for (let k = -2; k <= 2; k++) kit.put(box(0.18, 0.18, d), M.logDark, k * 1.8, H - 0.2, 0);          // ceiling beams
    kit.put(box(1.0, 1.9, 0.1), M.logDark, 0, 0.95, d / 2 - 0.2);                                   // the door
    kit.put(box(0.6, 0.5, 0.05), M.window, w / 2 - 0.18, 1.5, -1.0, Math.PI / 2);                       // a small window
    // the open hearth (grue) in the north-west corner, with a smoke hood
    kit.put(box(1.6, 0.5, 1.3), M.stone, -w / 2 + 1.0, 0.25, -d / 2 + 0.9);
    kit.put(box(1.5, 1.2, 0.2), M.stone, -w / 2 + 1.0, 1.1, -d / 2 + 0.3);
    kit.put(box(1.7, 0.8, 1.3), M.soot, -w / 2 + 1.0, 2.1, -d / 2 + 0.85);
    for (let k = 0; k < 3; k++) kit.put(cyl(0.05, 0.05, 0.6, 5), M.wood, -w / 2 + 0.85 + k * 0.15, 0.56, -d / 2 + 0.9, 0, 0, Math.PI / 2 + k * 0.4);
    kit.put(new THREE.ConeGeometry(0.22, 0.4, 6), M.fire, -w / 2 + 1.0, 0.72, -d / 2 + 0.9);
    col(-w / 2 + 1.0, -d / 2 + 0.9, 1.7, 1.4);
    const fire = new THREE.PointLight(0xff9a40, 6, 7, 1.8); fire.position.set(-w / 2 + 1.0, 1.0, -d / 2 + 1.3); lights.add(fire);
    lights.add(new THREE.HemisphereLight(0xfff0d8, 0x6a5038, 2.2));
    const top = new THREE.PointLight(0xffe0b0, 7, w * 1.4, 1.4); top.position.set(1, H - 0.6, 0.5); lights.add(top);
    // the table with benches, Sjur's notebook, an ink pot and a candle
    kit.put(box(2.2, 0.08, 0.9), M.wood, 1.0, 0.76, -0.6);
    for (const sx of [-0.95, 0.95]) for (const sz of [-0.35, 0.35]) kit.put(box(0.08, 0.74, 0.08), M.logDark, 1.0 + sx, 0.37, -0.6 + sz);
    for (const sz of [-1.35, 0.15]) kit.put(box(2.2, 0.06, 0.32), M.wood, 1.0, 0.45, sz), kit.put(box(2.0, 0.4, 0.06), M.logDark, 1.0, 0.22, sz);
    col(1.0, -0.6, 2.3, 1.0);
    kit.put(box(0.32, 0.02, 0.24), M.paper, 1.3, 0.81, -0.5, 0.15); kit.put(box(0.3, 0.02, 0.22), M.paper, 1.0, 0.81, -0.55, -0.1);
    kit.put(cyl(0.04, 0.05, 0.07, 8), M.ink, 1.6, 0.84, -0.7);
    kit.put(cyl(0.025, 0.025, 0.16, 6), M.linen, 0.4, 0.88, -0.7); kit.put(new THREE.ConeGeometry(0.02, 0.05, 5), M.fire, 0.4, 0.99, -0.7);
    // a bed alcove (east wall) and a shelf with wooden bowls
    kit.put(box(1.0, 0.5, 2.0), M.logDark, w / 2 - 0.7, 0.25, 1.9); kit.put(box(0.9, 0.12, 1.9), M.wool, w / 2 - 0.7, 0.56, 1.9);
    kit.put(box(0.95, 0.1, 0.5), M.linen, w / 2 - 0.7, 0.66, 1.15);
    col(w / 2 - 0.7, 1.9, 1.1, 2.1);
    kit.put(box(1.8, 0.05, 0.3), M.wood, -1.5, 1.6, d / 2 - 0.35);
    for (let k = 0; k < 4; k++) kit.put(cyl(0.12, 0.08, 0.1, 8), M.wood, -2.2 + k * 0.45, 1.68, d / 2 - 0.35);
    room.spot('st_bord', 1.0, 0.9, 1.6, 'Bordet');
    room.spot('ut_stue', 0, d / 2 - 0.9, 1.3, 'Tilbake til lovsteinen');
    room.at = { sjur: [1.6, -1.35], tora: [-1.6, -1.2], jon: [-2.6, 0.4] };
    room.spawn = { ...room.world(0, d / 2 - 1.4), yaw: 0 };
  }

  // ------------------------------------------------------------------ the 1950s classroom
  function buildKlasse() {
    const M = {
      floor: std({ color: 0x9a7a52 }), wall: std({ color: 0xe8e0c8 }), lower: std({ color: 0x5a7a5a }), ceiling: std({ color: 0xf2eee4 }),
      desk: std({ color: 0x8a6a42 }), dark: std({ color: 0x2a2a26 }), board: std({ color: 0x24302a }), iron: std({ color: 0x3a3a3a }),
      window: new THREE.MeshStandardMaterial({ color: 0xd8e8f0, emissive: 0xa8c0d0, emissiveIntensity: 0.6 }),
      lamp: new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfff0d0, emissiveIntensity: 0.9 }), paper: std({ color: 0xf0ead8 }),
    };
    kit.put(box(w, 0.2, d), M.floor, 0, -0.1, 0);
    kit.put(box(w, 0.25, d), M.ceiling, 0, H, 0);
    for (const s of [-1, 1]) {
      kit.put(box(w, H, 0.3), M.wall, 0, H / 2, s * d / 2); kit.put(box(0.3, H, d), M.wall, s * w / 2, H / 2, 0);
      kit.put(box(w, 1.0, 0.32), M.lower, 0, 0.5, s * d / 2); kit.put(box(0.32, 1.0, d), M.lower, s * w / 2, 0.5, 0);
      col(0, s * d / 2, w, 0.6); col(s * w / 2, 0, 0.6, d);
    }
    for (const z of [-2.2, 0.4, 2.6]) kit.put(box(0.05, 1.6, 1.4), M.window, w / 2 - 0.17, 1.8, z);
    kit.put(box(1.1, 2.2, 0.1), M.dark, -w / 2 + 1.4, 1.1, d / 2 - 0.2);                             // the door
    for (const x of [-2.5, 2.5]) { kit.put(cyl(0.02, 0.02, 0.6, 4), M.iron, x, H - 0.3, 0); kit.put(new THREE.SphereGeometry(0.2, 10, 8), M.lamp, x, H - 0.65, 0); }
    lights.add(new THREE.HemisphereLight(0xfff8e8, 0x6a5a40, 1.7));
    const pl = new THREE.PointLight(0xfff0d8, 8, w * 1.3, 1.6); pl.position.set(0, H - 0.8, 0); lights.add(pl);
    // rows of double desks facing the blackboard (north)
    for (let r = 0; r < 3; r++) for (const x of [-3, 0, 3]) {
      const z = -1.0 + r * 1.5;
      kit.put(box(1.5, 0.06, 0.55), M.desk, x, 0.74, z); kit.put(box(1.5, 0.7, 0.05), M.desk, x, 0.36, z + 0.27);
      kit.put(box(1.4, 0.05, 0.32), M.desk, x, 0.44, z + 0.6);
      col(x, z + 0.25, 1.5, 0.9);
    }
    kit.put(box(0.32, 0.02, 0.24), M.paper, -3.3, 0.78, 2.0, 0.1);                                    // Gudrun's reader
    kit.put(box(4.4, 1.4, 0.06), M.board, 0, 1.7, -d / 2 + 0.2);
    kit.put(box(1.4, 0.8, 0.7), M.desk, 0, 0.4, -2.7); col(0, -2.7, 1.4, 0.7);
    kit.put(cyl(0.3, 0.3, 0.9, 10), M.iron, w / 2 - 0.8, 0.45, -d / 2 + 0.8); kit.put(cyl(0.07, 0.07, 2.4, 6), M.iron, w / 2 - 0.8, 2.1, -d / 2 + 0.8);
    col(w / 2 - 0.8, -d / 2 + 0.8, 0.8, 0.8);
    const chalk = picture((ctx, cw, ch) => {
      ctx.fillStyle = '#24302a'; ctx.fillRect(0, 0, cw, ch); ctx.fillStyle = '#ece8dc'; ctx.textAlign = 'center';
      ctx.font = 'italic 40px Georgia, serif'; ctx.fillText('Rettskrivning', cw / 2, ch * 0.36);
      ctx.font = '30px Georgia, serif'; ctx.fillText('boka · sola · brua · jenta', cw / 2, ch * 0.66);
      ctx.font = '22px Georgia, serif'; ctx.fillText('Lesestykke side 34', cw / 2, ch * 0.88);
    }, 4.2, 1.3);
    add(chalk, 0, 1.7, -d / 2 + 0.24);
    const map = picture((ctx, cw, ch) => {
      ctx.fillStyle = '#e8dcb0'; ctx.fillRect(0, 0, cw, ch); ctx.fillStyle = '#7aa0b8'; ctx.fillRect(0, 0, cw * 0.4, ch);
      ctx.fillStyle = '#6a8a4a'; ctx.beginPath(); ctx.moveTo(cw * 0.45, ch * 0.95); ctx.lineTo(cw * 0.35, ch * 0.6); ctx.lineTo(cw * 0.55, ch * 0.3); ctx.lineTo(cw * 0.8, ch * 0.08); ctx.lineTo(cw * 0.9, ch * 0.15); ctx.lineTo(cw * 0.7, ch * 0.5); ctx.lineTo(cw * 0.62, ch * 0.95); ctx.fill();
      ctx.fillStyle = '#2a2a22'; ctx.font = 'bold 24px Georgia, serif'; ctx.textAlign = 'center'; ctx.fillText('NORGE', cw * 0.55, ch * 0.75);
    }, 1.1, 1.5, 256);
    add(map, -w / 2 + 0.19, 1.8, -1.6, Math.PI / 2);
    room.spot('kl_pult', -3.0, 2.9, 1.5, 'Pulten til Gudrun');
    room.spot('ut_klasse', -w / 2 + 1.4, d / 2 - 0.9, 1.3, 'Tilbake til lovsteinen');
    room.at = { gudrun_ung: [-3.4, 2.4], laerer: [0, -3.4], elev: [3.3, 0.9] };
    room.spawn = { ...room.world(-w / 2 + 1.4, d / 2 - 1.5), yaw: 0 };
  }
}
