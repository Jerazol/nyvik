// Norsk 10. trinn, akt 4 «Tentamen»: two small rooms at Nyvik skole, loaded only when first entered (act.rooms).
//   buildInterior(G, 'eksamen') – the exam classroom: four rows of single desks, a wall clock, the whiteboard
//                                 with the exam text, the teacher's desk and a door to the fagsamtale room.
//                                 ORIGIN (1100, -560), 12 × 10 m.
//   buildInterior(G, 'samtale') – the small fagsamtale room: a table, two chairs, a window, a water jug.
//                                 ORIGIN (1140, -560), 6 × 5 m.
// Room API (same interface as world/nor_skuleavisa.js):
//   room.spot, room.place(id, lx, lz, faceX, faceZ), room.sit(…same…), room.world, room.contains, room.board(title, sub), room.at
// Spots: eks_kateter (teacher's desk), eks_pult (the pupil's desk), eks_samtale (door to the fagsamtale room),
//        ut_eksamen (out); sam_bord (the table), ut_samtale (back to the exam room).
import * as THREE from 'three';
import { Batcher, Kit, box, cyl } from './kit.js';
import { canvasTex } from './terrain.js';

const FLOOR = 200, ORIGIN = { eksamen: [1100, -560], samtale: [1140, -560] }, SIZE = { eksamen: [12, 10], samtale: [6, 5] };
const std = o => new THREE.MeshStandardMaterial({ roughness: 0.82, ...o });

function board(w, h, px = 512) {
  const tex = canvasTex(Math.round(px * h / w), () => {}, { w: px });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9 }));
  return { mesh, draw(fn) { const c = tex.image; fn(c.getContext('2d'), c.width, c.height); tex.needsUpdate = true; } };
}
const fit = (ctx, t, weight, max, maxW, x, y) => { let n = max; do ctx.font = `${weight} ${n--}px system-ui, sans-serif`; while (ctx.measureText(t).width > maxW && n > 9); ctx.fillText(t, x, y); };

export function buildInterior(G, name) {
  const { world } = G;
  const [ox, oz] = ORIGIN[name], [w, d] = SIZE[name], H = 3.2;
  const group = new THREE.Group(); group.position.set(ox, FLOOR, oz); G.scene.add(group);
  const batch = new Batcher(), kit = new Kit(batch);
  const room = { name, group, spots: {}, origin: [ox, oz], height: H };
  room.contains = (x, z) => Math.abs(x - ox) < w / 2 + 1 && Math.abs(z - oz) < d / 2 + 1;
  room.world = (lx, lz) => ({ x: ox + lx, z: oz + lz });
  room.spot = (id, lx, lz, r, label) => { const s = { id, x: ox + lx, z: oz + lz, r, label }; room.spots[id] = s; G.village.spots[id] = s; };
  room.place = (id, lx, lz, faceX = 0, faceZ = 0) => {
    const n = G.cast.get(id); n.place(ox + lx, oz + lz, Math.atan2(faceX - lx, faceZ - lz)); n.root.visible = true; n.show(true); return n;
  };
  room.sit = (id, lx, lz, faceX = 0, faceZ = 0, seatH) => {
    const n = G.cast.get(id); n.sit(ox + lx, oz + lz, Math.atan2(faceX - lx, faceZ - lz), seatH); n.root.visible = true; return n;
  };
  world.addZone(ox - w / 2 - 2, ox + w / 2 + 2, oz - d / 2 - 2, oz + d / 2 + 2);
  world.addPlatform(ox - w / 2 - 1, ox + w / 2 + 1, oz - d / 2 - 1, oz + d / 2 + 1, FLOOR);
  const col = (lx, lz, bw, bd) => world.addBoxCollider(ox + lx, oz + lz, bw, bd, 0);
  const add = (mesh, x, y, z, ry = 0) => { mesh.position.set(x, y, z); mesh.rotation.y = ry; group.add(mesh); return mesh; };

  const M = {
    floor: std({ color: name === 'eksamen' ? 0x9a8a72 : 0x7a8a8a, roughness: 0.6 }), wall: std({ color: name === 'eksamen' ? 0xece6d6 : 0xe4ecea }),
    ceiling: std({ color: 0xf6f2e8 }), desk: std({ color: 0xd0b890 }), metal: std({ color: 0x8a9096, metalness: 0.4, roughness: 0.45 }),
    chair: std({ color: 0x3a6a5a }), dark: std({ color: 0x2a2c30 }), paper: std({ color: 0xf8f6f0 }), white: std({ color: 0xfafafa }),
    window: new THREE.MeshStandardMaterial({ color: 0xcfe6f6, emissive: 0x9ac0e0, emissiveIntensity: 0.55 }),
    panel: new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfff4e4, emissiveIntensity: 0.9 }),
    plant: std({ color: 0x4a8a4a }), pot: std({ color: 0xa8603a }), glass: new THREE.MeshStandardMaterial({ color: 0xbfe0f0, transparent: true, opacity: 0.55, roughness: 0.1 }),
  };

  // shell with the door in the south wall and windows in the east wall
  kit.put(box(w, 0.2, d), M.floor, 0, -0.1, 0);
  kit.put(box(w, 0.3, d), M.ceiling, 0, H, 0);
  for (const s of [-1, 1]) {
    kit.put(box(w, H, 0.3), M.wall, 0, H / 2, s * d / 2);
    kit.put(box(0.3, H, d), M.wall, s * w / 2, H / 2, 0);
    col(0, s * d / 2, w, 0.6); col(s * w / 2, 0, 0.6, d);
  }
  kit.put(box(1.2, 2.3, 0.1), M.dark, 0, 1.15, d / 2 - 0.2);
  const lights = new THREE.Group(); group.add(lights);
  lights.add(new THREE.HemisphereLight(0xfff8ec, 0x5a5a60, 1.7));
  const pl = new THREE.PointLight(0xfff0dc, name === 'eksamen' ? 9 : 6, w * 1.4, 1.6); pl.position.set(0, H - 0.8, 0); lights.add(pl);

  if (name === 'eksamen') {
    for (const [x, z] of [[-3, -2], [3, -2], [-3, 2], [3, 2]]) kit.put(box(1.8, 0.04, 0.6), M.panel, x, H - 0.17, z);
    for (const z of [-2.6, 0.2, 2.8]) kit.put(box(0.05, 1.3, 2.0), M.window, w / 2 - 0.17, 1.75, z);
    // four rows of three single desks, facing the whiteboard on the north wall
    for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) {
      const x = -3.2 + c * 2.6, z = -1.7 + r * 1.55;
      kit.push(x, 0, z, 0);
      kit.put(box(1.0, 0.04, 0.6), M.desk, 0, 0.74, 0);
      for (const sx of [-0.44, 0.44]) kit.put(cyl(0.022, 0.022, 0.72, 5), M.metal, sx, 0.36, 0);
      kit.put(box(0.3, 0.01, 0.21), M.paper, 0.1, 0.765, -0.05, 0.1);              // the exam paper
      kit.put(box(0.42, 0.04, 0.42), M.chair, 0, 0.45, 0.5);
      kit.put(box(0.42, 0.42, 0.04), M.chair, 0, 0.68, 0.72);
      kit.pop();
      col(x, z + 0.2, 1.0, 0.8);
    }
    // the teacher's desk, a plant
    kit.put(box(1.8, 0.05, 0.8), M.desk, 0, 0.76, -3.6); kit.put(box(1.7, 0.7, 0.05), M.desk, 0, 0.4, -3.25);
    kit.put(box(0.36, 0.24, 0.015), M.dark, 0.4, 0.92, -3.75, -0.25);
    col(0, -3.6, 1.9, 0.9);
    kit.put(cyl(0.18, 0.14, 0.32, 8), M.pot, w / 2 - 0.6, 0.16, -d / 2 + 0.6); kit.put(cyl(0.05, 0.32, 0.7, 7), M.plant, w / 2 - 0.6, 0.65, -d / 2 + 0.6);
    // the whiteboard
    kit.put(box(3.4, 1.3, 0.05), M.metal, -0.6, 1.65, -d / 2 + 0.18);
    const tavle = board(3.3, 1.2);
    add(tavle.mesh, -0.6, 1.65, -d / 2 + 0.22);
    room.board = (title, sub = '') => tavle.draw((ctx, cw, ch) => {
      ctx.fillStyle = '#fbfbf8'; ctx.fillRect(0, 0, cw, ch); ctx.fillStyle = '#1d3a7a'; ctx.textAlign = 'center';
      fit(ctx, title, 'bold', 48, cw - 40, cw / 2, ch * 0.42);
      ctx.fillStyle = '#b8402a'; fit(ctx, sub, '', 28, cw - 40, cw / 2, ch * 0.74);
    });
    room.board('Tentamen i norsk', 'Les oppgavene nøye · Lykke til!');
    // the wall clock (east of the whiteboard), a quiet sign by the door
    const clock = board(0.6, 0.6, 128);
    clock.draw((ctx, cw, ch) => {
      ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(cw / 2, ch / 2, cw / 2 - 4, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#1d2433'; ctx.lineWidth = 6; ctx.stroke();
      for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; ctx.fillStyle = '#1d2433'; ctx.fillRect(cw / 2 + Math.sin(a) * 50 - 2, ch / 2 - Math.cos(a) * 50 - 2, 4, 4); }
      ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(cw / 2, ch / 2); ctx.lineTo(cw / 2 + 22, ch / 2 - 18); ctx.stroke();
      ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(cw / 2, ch / 2); ctx.lineTo(cw / 2, ch / 2 - 44); ctx.stroke();
    });
    clock.mesh.material.transparent = true;
    add(clock.mesh, 2.6, 2.4, -d / 2 + 0.2);
    const sign = board(0.7, 0.32, 256);
    sign.draw((ctx, cw, ch) => { ctx.fillStyle = '#c8553d'; ctx.fillRect(0, 0, cw, ch); ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; fit(ctx, 'STILLE – PRØVE', 'bold', 40, cw - 20, cw / 2, ch * 0.64); });
    add(sign.mesh, 1.4, 1.9, d / 2 - 0.17, Math.PI);
    // the door to the fagsamtale room in the west wall
    kit.put(box(0.1, 2.2, 1.1), M.chair, -w / 2 + 0.17, 1.1, -2.6);
    const ds = board(0.8, 0.26, 256);
    ds.draw((ctx, cw, ch) => { ctx.fillStyle = '#2a3a5a'; ctx.fillRect(0, 0, cw, ch); ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; fit(ctx, 'Samtalerom', 'bold', 40, cw - 20, cw / 2, ch * 0.66); });
    add(ds.mesh, -w / 2 + 0.2, 2.45, -2.6, Math.PI / 2);
    room.spot('eks_kateter', 0, -2.6, 1.6, 'Kateteret');
    room.spot('eks_pult', 3.3, 1.6, 1.3, 'Pulten din ved vinduet');
    room.spot('eks_samtale', -w / 2 + 1.0, -2.6, 1.3, 'Døra til samtalerommet');
    room.spot('ut_eksamen', 0, d / 2 - 1.0, 1.4, 'Gå ut av klasserommet');
    room.at = { viken: [0, -2.7], aisle1: [-1.9, 1.5], aisle2: [0.7, -0.2], aisle3: [-1.9, -0.2], aisle4: [0.7, 2.2], dor: [0, d / 2 - 1.6] };
    // chairs at three of the desks (seat centres), for pupils who sit and write: inside(G, 'eksamen', { id: [...room.at.pult1, 'sit'] })
    Object.assign(room.at, { pult1: [-3.2, 1.9], pult2: [-0.6, 0.35], pult3: [-3.2, 0.35] });
  } else {
    kit.put(box(1.8, 0.04, 0.6), M.panel, 0, H - 0.17, 0);
    kit.put(box(0.05, 1.3, 2.0), M.window, w / 2 - 0.17, 1.75, -0.4);
    // the table with two chairs facing each other, a jug and two glasses, the sensor's papers
    kit.put(box(1.6, 0.05, 0.9), M.desk, 0, 0.74, -0.4);
    for (const sx of [-0.72, 0.72]) for (const sz of [-0.36, 0.36]) kit.put(cyl(0.025, 0.025, 0.72, 5), M.metal, sx, 0.36, -0.4 + sz);
    for (const z of [-1.35, 0.55]) { kit.put(box(0.44, 0.04, 0.44), M.chair, 0, 0.45, z); kit.put(box(0.44, 0.42, 0.04), M.chair, 0, 0.68, z + (z < 0 ? -0.2 : 0.2)); }
    kit.put(cyl(0.06, 0.07, 0.22, 8), M.glass, -0.5, 0.88, -0.5);
    for (const x of [-0.3, 0.3]) kit.put(cyl(0.035, 0.03, 0.1, 8), M.glass, x, 0.82, -0.3);
    kit.put(box(0.3, 0.01, 0.21), M.paper, 0.35, 0.77, -0.7, 0.2); kit.put(box(0.3, 0.01, 0.21), M.paper, 0.0, 0.77, -0.1, -0.1);
    col(0, -0.4, 1.7, 1.0);
    kit.put(cyl(0.16, 0.12, 0.28, 8), M.pot, -w / 2 + 0.5, 0.14, -d / 2 + 0.5); kit.put(cyl(0.05, 0.28, 0.6, 7), M.plant, -w / 2 + 0.5, 0.58, -d / 2 + 0.5);
    room.board = () => {};
    room.spot('sam_bord', 0, 0.6, 0.9, 'Bordet');
    room.spot('ut_samtale', 0, d / 2 - 0.5, 0.6, 'Tilbake til klasserommet');
    room.at = { hauge: [0, -1.45], dor: [0, d / 2 - 1.3] };
  }
  room.spawn = { ...room.world(...room.at.dor), yaw: 0 };

  batch.flush(group, false);
  group.traverse(o => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = false; } });
  return room;
}
