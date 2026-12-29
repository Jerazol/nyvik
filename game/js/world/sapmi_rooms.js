// Rooms for 10. trinn, akt 4 – Sápmi, loaded only when first entered (see act.rooms in acts.js):
//  internat      – a boarding-school classroom with a dormitory corner, 1936 (Biret's memory, sepia)
//  sameting      – a plenary hall with seats in a half circle (Sametinget, Karasjok, today)
//  kommunestyre  – Nyvik's council hall, where the hearing on Storfjellet is held
// Same room interface as world/interiors.js: built far outside the landscape on a raised floor,
// and the outdoor world is hidden while the player is inside (G.enterInterior in game.js).
import * as THREE from 'three';
import { Batcher, Kit, box, cyl } from './kit.js';
import { canvasTex } from './terrain.js';

const FLOOR = 200;
const ORIGIN = { internat: [0, -480], sameting: [60, -480], kommunestyre: [120, -480] };
const SIZE = { internat: [16, 12], sameting: [22, 20], kommunestyre: [18, 14] };

const std = o => new THREE.MeshStandardMaterial({ roughness: 0.85, ...o });
function picture(draw, w, h) {
  const t = canvasTex(256, draw, { w: Math.round(256 * w / h) });
  return new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: t, roughness: 0.9 }));
}

export function buildInterior(G, name) {
  const { world } = G;
  const [ox, oz] = ORIGIN[name], [w, d] = SIZE[name], H = name === 'sameting' ? 6 : 3.6;
  const group = new THREE.Group(); group.position.set(ox, FLOOR, oz); G.scene.add(group);
  const batch = new Batcher(), kit = new Kit(batch);
  const room = { name, group, spots: {}, origin: [ox, oz] };
  room.contains = (x, z) => Math.abs(x - ox) < w / 2 + 1 && Math.abs(z - oz) < d / 2 + 1;
  room.world = (lx, lz) => ({ x: ox + lx, z: oz + lz });
  room.spot = (id, lx, lz, r, label) => { const s = { id, x: ox + lx, z: oz + lz, r, label }; room.spots[id] = s; G.village.spots[id] = s; };
  room.place = (id, lx, lz, faceX = 0, faceZ = 0) => {
    const n = G.cast.get(id); n.place(ox + lx, oz + lz, Math.atan2(faceX - lx, faceZ - lz)); n.root.visible = true; return n;
  };
  room.sit = (id, lx, lz, faceX = 0, faceZ = 0, seatH) => {
    const n = G.cast.get(id); n.sit(ox + lx, oz + lz, Math.atan2(faceX - lx, faceZ - lz), seatH); n.root.visible = true; return n;
  };
  world.addZone(ox - w / 2 - 2, ox + w / 2 + 2, oz - d / 2 - 2, oz + d / 2 + 2);
  world.addPlatform(ox - w / 2 - 1, ox + w / 2 + 1, oz - d / 2 - 1, oz + d / 2 + 1, FLOOR);
  const col = (lx, lz, r) => world.addCollider(ox + lx, oz + lz, r);
  const boxCol = (lx, lz, bw, bd, rot = 0) => world.addBoxCollider(ox + lx, oz + lz, bw, bd, rot);

  const M = {
    plank: std({ color: name === 'internat' ? 0x8a6a48 : 0xb08a5a }), wall: std({ color: { internat: 0xc8bca0, sameting: 0xd8c8a8, kommunestyre: 0xe8e4da }[name] }),
    ceiling: std({ color: 0xeee6d6 }), desk: std({ color: 0x5a3a24 }), dark: std({ color: 0x2a2220 }), seat: std({ color: 0x2a4a7a }),
    board: std({ color: 0x24302a }), iron: std({ color: 0x3a3a3e, metalness: 0.4, roughness: 0.6 }), blanket: std({ color: 0x6a6a58 }),
    window: new THREE.MeshStandardMaterial({ color: 0xbcd6ee, emissive: 0x9ac0e8, emissiveIntensity: 0.6 }),
    red: std({ color: 0xb0282a }), blue: std({ color: 0x1a4a9a }), green: std({ color: 0x2a7a3a }), yellow: std({ color: 0xe8c020 }),
    carpet: std({ color: 0x5a3a2e, roughness: 1 }), white: std({ color: 0xf2efe8 }),
  };
  // shell: floor, walls, ceiling, windows
  kit.put(box(w, 0.2, d), name === 'kommunestyre' ? M.carpet : M.plank, 0, -0.1, 0);
  kit.put(box(w, 0.3, d), M.ceiling, 0, H, 0);
  for (const s of [-1, 1]) {
    kit.put(box(w, H, 0.3), M.wall, 0, H / 2, s * d / 2);
    kit.put(box(0.3, H, d), M.wall, s * w / 2, H / 2, 0);
    boxCol(0, s * d / 2, w, 0.6); boxCol(s * w / 2, 0, 0.6, d);
    for (const z of [-d / 4, d / 4]) kit.put(box(0.1, 1.6, 1.6), M.window, s * (w / 2 - 0.17), H * 0.55, z);
  }
  kit.put(box(1.4, 2.4, 0.1), M.dark, 0, 1.2, d / 2 - 0.2);          // the door
  const lights = new THREE.Group(); group.add(lights);
  lights.add(new THREE.HemisphereLight(0xfff4e0, 0x6a5a48, 1.6));
  const pl = new THREE.PointLight(0xffe8c0, 12, w * 1.4, 1.6); pl.position.set(0, H - 1, 0); lights.add(pl);
  const dl = new THREE.DirectionalLight(0xfff0dc, 1.1); dl.position.set(3, H, 6); dl.target.position.set(0, 0, 0); lights.add(dl, dl.target);

  if (name === 'internat') buildInternat(); else if (name === 'sameting') buildSameting(); else buildKommunestyre();
  batch.flush(group, false);
  group.traverse(o => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = false; } });
  return room;

  // ---------------------------------------------------------------- the boarding school, 1936
  function buildInternat() {
    // classroom half (z < 1): rows of double desks facing the blackboard at the north wall
    for (let r = 0; r < 3; r++) for (const x of [-4.5, -1.5, 1.5]) {
      const z = -2.4 + r * 1.6;
      kit.put(box(1.6, 0.08, 0.6), M.desk, x, 0.75, z); kit.put(box(1.6, 0.7, 0.06), M.desk, x, 0.37, z + 0.3);
      kit.put(box(1.5, 0.06, 0.35), M.desk, x, 0.45, z + 0.65);
      boxCol(x, z + 0.3, 1.6, 1.0);
    }
    kit.put(box(5, 1.6, 0.06), M.board, -1.5, 1.8, -d / 2 + 0.2);
    kit.put(box(1.4, 0.8, 0.7), M.desk, -1.5, 0.4, -4.3); boxCol(-1.5, -4.3, 1.4, 0.7);
    // a wood stove in the corner
    kit.put(cyl(0.35, 0.35, 1.0, 10), M.iron, -7, 0.5, -5); kit.put(cyl(0.08, 0.08, 2.6, 6), M.iron, -7, 2.3, -5); col(-7, -5, 0.5);
    // dormitory corner behind a half wall (x > 3.5): iron beds in a row
    kit.put(box(0.15, 1.8, 7), M.wall, 3.5, 0.9, 1.5); boxCol(3.5, 1.5, 0.3, 7);
    for (let i = 0; i < 4; i++) {
      const z = -4.6 + i * 2.2;
      kit.put(box(1.9, 0.1, 0.9), M.blanket, 6.3, 0.55, z); kit.put(box(0.05, 0.9, 0.9), M.iron, 7.3, 0.45, z); kit.put(box(0.05, 0.6, 0.9), M.iron, 5.35, 0.3, z);
      kit.put(box(0.45, 0.12, 0.6), M.white, 6.95, 0.65, z);
      boxCol(6.3, z, 2.0, 1.0);
    }
    // writing on the blackboard and a Norwegian reading chart
    const chalk = picture((ctx, cw, ch) => {
      ctx.fillStyle = '#24302a'; ctx.fillRect(0, 0, cw, ch);
      ctx.fillStyle = '#e8e8e0'; ctx.font = '42px Georgia'; ctx.textAlign = 'center';
      ctx.fillText('Norsk lesebok', cw / 2, ch * 0.4); ctx.font = '32px Georgia'; ctx.fillText('Lekse: side 12', cw / 2, ch * 0.75);
    }, 4.6, 1.4);
    chalk.position.set(-1.5, 1.8, -d / 2 + 0.24); group.add(chalk);
    room.spawn = { ...room.world(-1.5, 4.2), yaw: 0 };
    room.spot('seng', 5.0, 2.0, 1.8, 'Gå til senga di');
    room.at = { dahl: [-1.5, -3.6], biret_ung: [-1.1, -0.15], seng: [5.0, 2.0] };   // biret_ung: on the bench of the middle desk
  }

  // ---------------------------------------------------------------- Sametinget's plenary hall (simplified)
  function buildSameting() {
    const cz = -4;
    // 39 seats in two half circles round the president's table
    [[4.6, 17], [6.4, 22]].forEach(([r, n], row) => {
      for (let i = 0; i < n; i++) {
        const a = -1.6 + (i / (n - 1)) * 3.2, x = Math.sin(a) * r, z = cz + Math.cos(a) * r;
        if (Math.abs(a) < 0.18) continue;
        kit.push(x, row * 0.2, z, a + Math.PI);
        kit.put(box(0.9, 0.08, 0.5), M.desk, 0, 0.76, 0); kit.put(box(0.9, 0.7, 0.06), M.desk, 0, 0.38, 0.25);
        kit.put(box(0.5, 0.45, 0.45), M.seat, 0, 0.25, -0.45); kit.put(box(0.5, 0.55, 0.06), M.seat, 0, 0.7, -0.68);
        kit.pop();
        col(x, z, 0.45);
      }
    });
    kit.put(box(4, 1.0, 1.2), M.desk, 0, 0.5, cz - 2.2); boxCol(0, cz - 2.2, 4, 1.2);
    kit.put(box(1.0, 1.1, 0.6), M.desk, 0, 0.55, cz + 0.4); col(0, cz + 0.4, 0.5);
    // a banner in the four colours of the Sami flag behind the president's table (not the flag itself)
    const cols = [M.green, M.yellow, M.red, M.blue];
    cols.forEach((m, i) => kit.put(box(0.6, 3.2, 0.05), m, -0.9 + i * 0.6, 3.2, -d / 2 + 0.2));
    room.spawn = { ...room.world(0, 8), yaw: 0 };
    room.spot('st_utgang', 0, 9.0, 1.8, 'Gå ut av salen');
    room.at = { ristin: [-1.2, cz + 1.4], solveig: [2.2, 3.6], ande: [-2.4, 6.4] };
  }

  // ---------------------------------------------------------------- Nyvik's council hall
  function buildKommunestyre() {
    // a U of tables for the council, the mayor at the top, benches for the public
    kit.put(box(6, 0.08, 1.0), M.desk, 0, 0.76, -4.5); kit.put(box(6, 0.7, 0.06), M.desk, 0, 0.38, -4.0); boxCol(0, -4.5, 6, 1.0);
    for (const s of [-1, 1]) { kit.put(box(1.0, 0.08, 6), M.desk, s * 4, 0.76, -1); kit.put(box(0.06, 0.7, 6), M.desk, s * 3.5, 0.38, -1); boxCol(s * 4, -1, 1.0, 6); }
    for (const s of [-1, 1]) for (let i = 0; i < 5; i++) kit.put(box(0.5, 0.5, 0.5), M.seat, s * 4.8, 0.25, -3.4 + i * 1.2);
    for (let i = 0; i < 7; i++) kit.put(box(0.5, 0.5, 0.5), M.seat, -3 + i, 0.25, -5.3);
    kit.put(box(1.0, 1.1, 0.6), M.desk, 0, 0.55, 0.8); col(0, 0.8, 0.5);           // the speakers' lectern
    for (const z of [3.6, 5.0]) for (const x of [-4.5, 4.5]) { kit.put(box(4.4, 0.45, 0.6), M.desk, x, 0.23, z); boxCol(x, z, 4.4, 0.6); }
    const arms = picture((ctx, cw, ch) => {
      ctx.fillStyle = '#e8e4da'; ctx.fillRect(0, 0, cw, ch);
      ctx.fillStyle = '#1a4a7a'; ctx.beginPath(); ctx.moveTo(cw * 0.25, ch * 0.15); ctx.lineTo(cw * 0.75, ch * 0.15); ctx.lineTo(cw * 0.75, ch * 0.6); ctx.quadraticCurveTo(cw / 2, ch * 0.95, cw * 0.25, ch * 0.6); ctx.fill();
      ctx.fillStyle = '#f0c040'; ctx.beginPath(); ctx.arc(cw / 2, ch * 0.45, cw * 0.1, 0, 7); ctx.fill();
      ctx.fillStyle = '#1d2433'; ctx.font = 'bold 18px system-ui'; ctx.textAlign = 'center'; ctx.fillText('NYVIK KOMMUNE', cw / 2, ch * 0.97);
    }, 1.4, 1.6);
    arms.position.set(0, 2.2, -d / 2 + 0.17); group.add(arms);
    room.spawn = { ...room.world(0, 6.0), yaw: 0 };
    room.spot('ks_utgang', 0, 6.6, 1.6, 'Gå ut av kommunestyresalen');
    room.at = { solveig: [0, -5.3], terje: [-4.8, -2.2], vilde: [4.8, -2.2], elle: [-4.8, 0.2], even: [4.8, 0.2], ande: [-2.5, 3.0] };
  }
}
