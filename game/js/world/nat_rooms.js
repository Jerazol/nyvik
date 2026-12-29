// Rooms for naturfag, loaded only when first entered (see act.rooms in js/acts/nat.js):
//  naturfagrom – the school's science room: pupil benches, the teacher's bench with the waterweed
//                experiment, a sink with an eye-wash station, a fume cupboard, goggles by the door,
//                shelves with labelled bottles and a hazard-pictogram poster.
// Same room interface as world/interiors.js: built far outside the landscape on a raised floor,
// and the outdoor world is hidden while the player is inside (G.enterInterior in game.js).
import * as THREE from 'three';
import { Batcher, Kit, box, cyl } from './kit.js';
import { canvasTex } from './terrain.js';

const FLOOR = 200;
const ORIGIN = { naturfagrom: [200, -480] };
const SIZE = { naturfagrom: [14, 11] }, HEIGHT = 3.2;

const std = o => new THREE.MeshStandardMaterial({ roughness: 0.8, ...o });
function picture(draw, w, h) {
  const t = canvasTex(256, draw, { w: Math.round(256 * w / h) });
  return new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: t, roughness: 0.9 }));
}

export function buildInterior(G, name) {
  const { world } = G;
  const [ox, oz] = ORIGIN[name], [w, d] = SIZE[name], H = HEIGHT;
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
  const col = (lx, lz, r) => world.addCollider(ox + lx, oz + lz, r);
  const boxCol = (lx, lz, bw, bd) => world.addBoxCollider(ox + lx, oz + lz, bw, bd, 0);
  const add = (mesh, x, y, z, ry = 0) => { mesh.position.set(x, y, z); mesh.rotation.y = ry; group.add(mesh); return mesh; };

  const M = {
    floor: std({ color: 0x8a948e, roughness: 0.6 }), wall: std({ color: 0xe8e6dc }), ceiling: std({ color: 0xf2f0ea }),
    bench: std({ color: 0xece8de }), top: std({ color: 0x2c3034, roughness: 0.45 }), stool: std({ color: 0x3a6a8a }),
    steel: std({ color: 0xb8bcc0, metalness: 0.6, roughness: 0.35 }), dark: std({ color: 0x2a2a2e }),
    wood: std({ color: 0xb08a5a }), board: std({ color: 0xf8f8f4, roughness: 0.3 }),
    glass: new THREE.MeshStandardMaterial({ color: 0xcfe6f0, transparent: true, opacity: 0.35, roughness: 0.05 }),
    water: new THREE.MeshStandardMaterial({ color: 0x9cc8d0, transparent: true, opacity: 0.55, roughness: 0.1 }),
    weed: std({ color: 0x3e7a2a }), green: std({ color: 0x1e8a4a }), yellow: new THREE.MeshStandardMaterial({ color: 0xf0d040, transparent: true, opacity: 0.8 }),
    window: new THREE.MeshStandardMaterial({ color: 0xbcd6ee, emissive: 0x9ac0e8, emissiveIntensity: 0.6 }),
    lamp: new THREE.MeshStandardMaterial({ color: 0xfff4c0, emissive: 0xfff0b0, emissiveIntensity: 1.6 }),
    panel: new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfff8ec, emissiveIntensity: 0.9 }),
    pot: std({ color: 0xa8543a }), soil: std({ color: 0x3a2a1e }),
    bottles: [0x8a5a2a, 0x2a5a8a, 0x3a7a3a, 0xd8d8d0].map(c => new THREE.MeshStandardMaterial({ color: c, transparent: true, opacity: 0.8, roughness: 0.15 })),
  };

  // ---- shell: floor, walls, ceiling with light panels, windows on the west wall, the door in the south wall
  kit.put(box(w, 0.2, d), M.floor, 0, -0.1, 0);
  kit.put(box(w, 0.3, d), M.ceiling, 0, H, 0);
  for (const [x, z] of [[-3.5, -2.5], [3.5, -2.5], [-3.5, 2.5], [3.5, 2.5]]) kit.put(box(2.2, 0.04, 0.7), M.panel, x, H - 0.17, z);
  for (const s of [-1, 1]) {
    kit.put(box(w, H, 0.3), M.wall, 0, H / 2, s * d / 2);
    kit.put(box(0.3, H, d), M.wall, s * w / 2, H / 2, 0);
    boxCol(0, s * d / 2, w, 0.6); boxCol(s * w / 2, 0, 0.6, d);
  }
  for (const z of [-3, 0, 3]) kit.put(box(0.1, 1.5, 2.2), M.window, -w / 2 + 0.17, 1.75, z);
  kit.put(box(1.1, 2.2, 0.1), M.dark, 0, 1.1, d / 2 - 0.2);           // the door
  const lights = new THREE.Group(); group.add(lights);
  lights.add(new THREE.HemisphereLight(0xfffaf0, 0x7a7a70, 1.7));
  const pl = new THREE.PointLight(0xfff4e0, 10, w * 1.3, 1.6); pl.position.set(0, H - 0.8, 0); lights.add(pl);
  const dl = new THREE.DirectionalLight(0xfff4e4, 1.0); dl.position.set(-6, H, 2); dl.target.position.set(0, 0, 0); lights.add(dl, dl.target);

  // ---- the whiteboard with today's question, and the teacher's bench with the experiment
  kit.put(box(4.4, 1.3, 0.05), M.board, 0, 1.75, -d / 2 + 0.18);
  // the board text is redrawn for each lesson: room.board(question, subtitle)
  const boardMesh = add(picture(() => {}, 4.2, 1.2), 0, 1.75, -d / 2 + 0.21);
  room.board = (q, sub = '') => {
    const tex = boardMesh.material.map, c = tex.image, ctx = c.getContext('2d'), cw = c.width, ch = c.height;
    ctx.fillStyle = '#f8f8f4'; ctx.fillRect(0, 0, cw, ch); ctx.textAlign = 'center';
    const fit = (text, font, max, y) => { let n = max; do ctx.font = `${font} ${n--}px Georgia, serif`; while (ctx.measureText(text).width > cw - 40 && n > 10); ctx.fillText(text, cw / 2, y); };
    ctx.fillStyle = '#1a3a8a'; fit(q, 'italic bold', 40, ch * 0.35);
    ctx.fillStyle = '#2a7a3a'; fit(sub, 'italic', 28, ch * 0.68);
    tex.needsUpdate = true;
  };
  room.board('Gir meir lys fleire bobler?', 'Hypotese · variabel · måling · konklusjon');
  const tb = { x: 0, z: -3.3 };
  kit.put(box(3.0, 0.9, 0.85), M.bench, tb.x, 0.45, tb.z); kit.put(box(3.1, 0.05, 0.95), M.top, tb.x, 0.92, tb.z);
  boxCol(tb.x, tb.z, 3.1, 1.0);
  // beaker with waterweed, the LED lamp on a stand, a ruler between them
  kit.put(cyl(0.09, 0.09, 0.24, 16), M.glass, tb.x + 0.5, 1.07, tb.z + 0.1);
  kit.put(cyl(0.085, 0.085, 0.19, 16), M.water, tb.x + 0.5, 1.045, tb.z + 0.1);
  for (const [dx, h, rz] of [[-0.02, 0.17, 0.15], [0.03, 0.15, -0.2], [0, 0.18, 0]]) kit.put(cyl(0.006, 0.008, h, 4), M.weed, tb.x + 0.5 + dx, 0.96 + h / 2, tb.z + 0.1, 0, 0, rz);
  kit.put(cyl(0.08, 0.1, 0.03, 10), M.dark, tb.x - 0.1, 0.96, tb.z + 0.1);
  kit.put(cyl(0.012, 0.012, 0.42, 6), M.steel, tb.x - 0.1, 1.17, tb.z + 0.1);
  kit.put(cyl(0.05, 0.09, 0.1, 12), M.steel, tb.x - 0.02, 1.36, tb.z + 0.1, 0, 0, -Math.PI / 2.4);
  kit.put(cyl(0.04, 0.04, 0.01, 10), M.lamp, tb.x + 0.03, 1.34, tb.z + 0.1, 0, 0, -Math.PI / 2.4);
  kit.put(box(0.5, 0.004, 0.04), M.yellow, tb.x + 0.2, 0.96, tb.z + 0.28);
  room.spot('benk', tb.x + 0.2, tb.z + 1.2, 1.8, 'Forsøksbenken');

  // ---- four pupil benches with stools, facing the board
  for (const z of [-0.6, 2.0]) for (const x of [-3.4, 3.4]) {
    kit.put(box(3.2, 0.88, 1.0), M.bench, x, 0.44, z); kit.put(box(3.3, 0.05, 1.1), M.top, x, 0.9, z);
    boxCol(x, z, 3.3, 1.1);
    for (const sx of [-1, 0, 1]) { kit.put(cyl(0.17, 0.17, 0.05, 10), M.stool, x + sx, 0.62, z + 0.85); kit.put(cyl(0.025, 0.025, 0.6, 5), M.steel, x + sx, 0.3, z + 0.85); }
  }
  // two cress trays on Kaja's bench (q5: sown densely and sparsely), pots with plants on the windowsill
  kit.put(box(0.5, 0.06, 0.32), M.soil, -3.7, 0.95, -0.6);
  for (let i = 0; i < 40; i++) kit.put(cyl(0.003, 0.003, 0.09, 3), M.weed, -3.92 + (i % 10) * 0.045, 1.025, -0.72 + Math.floor(i / 10) * 0.07);
  kit.put(box(0.5, 0.06, 0.32), M.soil, -3.05, 0.95, -0.6);
  for (let i = 0; i < 8; i++) kit.put(cyl(0.006, 0.006, 0.06, 3), M.weed, -3.22 + (i % 4) * 0.11, 1.01, -0.68 + Math.floor(i / 4) * 0.15);
  for (const z of [-3.6, -2.4, 0.6, 2.4]) {
    kit.put(cyl(0.11, 0.08, 0.16, 10), M.pot, -w / 2 + 0.35, 1.08, z);
    kit.put(new THREE.IcosahedronGeometry(0.16, 0), M.weed, -w / 2 + 0.35, 1.3, z);
  }
  kit.put(box(0.3, 0.06, d - 1), M.bench, -w / 2 + 0.3, 0.98, 0);     // the windowsill

  // ---- east wall: sink with the eye-wash station, the fume cupboard
  const sk = { x: w / 2 - 0.45, z: -3.2 };
  kit.put(box(0.8, 0.9, 1.8), M.bench, sk.x, 0.45, sk.z); kit.put(box(0.85, 0.05, 1.85), M.top, sk.x, 0.92, sk.z);
  kit.put(box(0.5, 0.06, 0.6), M.steel, sk.x, 0.93, sk.z);
  kit.put(cyl(0.015, 0.015, 0.3, 6), M.steel, sk.x + 0.25, 1.1, sk.z); kit.put(cyl(0.015, 0.015, 0.22, 6), M.steel, sk.x + 0.15, 1.25, sk.z, 0, 0, Math.PI / 2);
  kit.put(cyl(0.05, 0.05, 0.2, 10), M.green, sk.x + 0.25, 1.4, sk.z + 0.6);   // eye-wash bottle
  boxCol(sk.x, sk.z, 0.9, 1.9);
  add(picture((ctx, cw, ch) => {
    ctx.fillStyle = '#1e8a4a'; ctx.fillRect(0, 0, cw, ch); ctx.fillStyle = '#fff'; ctx.textAlign = 'center';
    ctx.font = 'bold 70px system-ui'; ctx.fillText('👁', cw / 2, ch * 0.48);
    ctx.font = 'bold 40px system-ui'; ctx.fillText('ØYEDUSJ', cw / 2, ch * 0.85);
  }, 0.45, 0.45), w / 2 - 0.17, 1.85, sk.z + 0.6, -Math.PI / 2);
  const fc = { x: w / 2 - 0.55, z: 1.4 };
  kit.put(box(1.0, 0.9, 1.6), M.bench, fc.x, 0.45, fc.z);
  kit.put(box(1.0, 1.4, 0.06), M.bench, fc.x, 1.6, fc.z - 0.8); kit.put(box(1.0, 1.4, 0.06), M.bench, fc.x, 1.6, fc.z + 0.8);
  kit.put(box(1.0, 0.3, 1.66), M.bench, fc.x, 2.45, fc.z);
  kit.put(box(0.04, 1.0, 1.5), M.glass, fc.x - 0.48, 1.45, fc.z);
  boxCol(fc.x, fc.z, 1.1, 1.7);
  add(picture((ctx, cw, ch) => {
    ctx.fillStyle = '#f4f4f0'; ctx.fillRect(0, 0, cw, ch); ctx.fillStyle = '#1a1a1a'; ctx.textAlign = 'center';
    ctx.font = 'bold 34px system-ui'; ctx.fillText('AVTREKKSKAP', cw / 2, ch * 0.62);
  }, 0.9, 0.2), fc.x - 0.5, 2.45, fc.z, -Math.PI / 2);

  // ---- a poster with hazard pictograms (red diamonds), between the sink and the fume cupboard
  add(picture((ctx, cw, ch) => {
    ctx.fillStyle = '#fbfaf4'; ctx.fillRect(0, 0, cw, ch); ctx.textAlign = 'center';
    ctx.fillStyle = '#1a1a1a'; ctx.font = 'bold 26px system-ui'; ctx.fillText('FAREPIKTOGRAM', cw / 2, 34);
    const sym = ['!', '🔥', '☠', '⚗'];
    sym.forEach((t, i) => {
      const x = cw * (0.2 + 0.2 * i), y = ch * 0.6, r = 34;
      ctx.save(); ctx.translate(x, y); ctx.rotate(Math.PI / 4);
      ctx.fillStyle = '#fff'; ctx.fillRect(-r, -r, 2 * r, 2 * r); ctx.lineWidth = 7; ctx.strokeStyle = '#d0201a'; ctx.strokeRect(-r, -r, 2 * r, 2 * r);
      ctx.restore(); ctx.fillStyle = '#111'; ctx.font = 'bold 36px system-ui'; ctx.fillText(t, x, y + 12);
    });
  }, 1.4, 0.75), w / 2 - 0.17, 1.9, -1.0, -Math.PI / 2);

  // ---- south wall: shelves with labelled bottles (left of the door), goggles on hooks (right of it)
  const sh = { x: -3.5, z: d / 2 - 0.3 };
  for (const y of [0.9, 1.4, 1.9]) kit.put(box(2.6, 0.04, 0.32), M.wood, sh.x, y, sh.z);
  kit.put(box(2.6, 1.5, 0.04), M.wood, sh.x, 1.4, sh.z + 0.15);
  for (const [i, y] of [0.9, 1.4, 1.9].entries()) for (let k = 0; k < 7; k++) kit.put(cyl(0.05, 0.05, 0.2, 8), M.bottles[(k + i) % 4], sh.x - 1.1 + k * 0.36, y + 0.12, sh.z);
  boxCol(sh.x, sh.z, 2.6, 0.5);
  const gg = { x: 2.2, z: d / 2 - 0.2 };
  kit.put(box(1.3, 0.5, 0.04), M.wood, gg.x, 1.55, gg.z);
  for (let k = 0; k < 6; k++) kit.put(box(0.16, 0.07, 0.07), M.yellow, gg.x - 0.5 + k * 0.2, 1.5, gg.z - 0.05);
  add(picture((ctx, cw, ch) => {
    ctx.fillStyle = '#1a5aa8'; ctx.fillRect(0, 0, cw, ch); ctx.fillStyle = '#fff'; ctx.textAlign = 'center';
    ctx.font = 'bold 120px system-ui'; ctx.textBaseline = 'middle'; ctx.fillText('VERNEBRILLER', cw / 2, ch * 0.54);
  }, 1.3, 0.3), gg.x, 1.98, gg.z - 0.03, Math.PI);
  room.spot('briller', gg.x, gg.z - 1.1, 1.6, 'Vernebrillene');
  room.spot('nr_utgang', 0, d / 2 - 1.0, 1.4, 'Gå ut av naturfagrommet');

  // where people stand (local x, z)
  room.at = { ingvild: [1.4, -4.3], kaja: [-3.4, 0.4], sander: [3.0, 0.4], even: [3.8, 2.9] };
  room.spawn = { ...room.world(0, 4.2), yaw: 0 };

  batch.flush(group, false);
  group.traverse(o => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = false; } });
  return room;
}
