// Norsk 10. trinn, Akt 2 «Smia»: Olav's workshop and shop inside (docs/norsk-plan.md, 10. trinn Akt 2).
// Loaded only when first entered (act.rooms). Built far away on a raised floor (same room interface as
// world/nor_rooms.js and world/nat_rooms.js; G.enterInterior('smia')).
//   west: the forge (esse) with glowing coals, the hood, bellows, the anvil and a tool rack;
//   north: the shop shelves with knives, hooks, axes, bells and bracelets, and the price board above them;
//   east: the counter with the till, and the notice board; south: the door, a window and the workbench with
//   the four verb «moulds» (a-, e-, j- and kortverb).
// API: room.prices(lines)          – write the price board (lines: strings)
//      room.labels(list)           – write the shelf labels (up to 8 strings)
//      room.notice(title, paras, fixed) – write the notice on the board (fixed: a green «retta» stamp)
// Spots: ut_smia (the door). People stand at room.at.* (local x, z); quests use room.place(id, lx, lz, fx, fz).
import * as THREE from 'three';
import { Batcher, Kit, box, cyl } from './kit.js';
import { canvasTex } from './terrain.js';

const FLOOR = 200, ORIGIN = { smia: [880, -560] }, SIZE = { smia: [14, 11] }, HEIGHT = 3.4;
const std = o => new THREE.MeshStandardMaterial({ roughness: 0.82, ...o });

function board(w, h, px = 512) {
  const tex = canvasTex(Math.round(px * h / w), () => {}, { w: px });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9 }));
  return { mesh, draw(fn) { const c = tex.image; fn(c.getContext('2d'), c.width, c.height); tex.needsUpdate = true; } };
}
const fit = (ctx, text, font, size, maxW) => { let n = size; do ctx.font = `${font} ${n--}px Georgia, serif`; while (ctx.measureText(text).width > maxW && n > 8); };
function wrapLines(ctx, text, maxW) {
  const out = []; let row = '';
  for (const w of String(text).split(' ')) { if (ctx.measureText(row + w).width > maxW && row) { out.push(row.trim()); row = ''; } row += w + ' '; }
  if (row.trim()) out.push(row.trim());
  return out;
}

export function buildInterior(G, name) {
  const { world } = G;
  const [ox, oz] = ORIGIN[name], [w, d] = SIZE[name], Hh = HEIGHT;
  const group = new THREE.Group(); group.position.set(ox, FLOOR, oz); G.scene.add(group);
  const batch = new Batcher(), kit = new Kit(batch);
  const room = { name, group, spots: {}, origin: [ox, oz], height: Hh };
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

  const M = {
    floor: std({ color: 0x6a5a4a, roughness: 0.9 }), wall: std({ color: 0xe8dcc4 }), beam: std({ color: 0x5a3e26 }), ceiling: std({ color: 0xd8ccb4 }),
    brick: std({ color: 0x9a4a38 }), soot: std({ color: 0x2a2624 }), iron: std({ color: 0x3a3a3e, metalness: 0.6, roughness: 0.45 }),
    steel: std({ color: 0xb8bcc4, metalness: 0.7, roughness: 0.3 }), wood: std({ color: 0x8a6a44 }), dark: std({ color: 0x3a2a1e }),
    leather: std({ color: 0x6a3a20 }), brass: std({ color: 0xc8a040, metalness: 0.6, roughness: 0.35 }), copper: std({ color: 0xb8683a, metalness: 0.6, roughness: 0.4 }),
    coal: new THREE.MeshStandardMaterial({ color: 0x3a1a0a, emissive: 0xff5a10, emissiveIntensity: 1.6, roughness: 0.9 }),
    glass: new THREE.MeshStandardMaterial({ color: 0xc8e0f0, emissive: 0x8ab0d0, emissiveIntensity: 0.5, roughness: 0.1 }),
    panel: new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfff0d8, emissiveIntensity: 0.9 }),
    cork: std({ color: 0xb88a5a }), green: std({ color: 0x3a6a4a }),
  };

  // ---- shell: plank floor, timber walls, beams, the door in the south wall
  kit.put(box(w, 0.2, d), M.floor, 0, -0.1, 0);
  kit.put(box(w, 0.3, d), M.ceiling, 0, Hh, 0);
  for (const bx of [-4.5, -1.5, 1.5, 4.5]) kit.put(box(0.24, 0.26, d), M.beam, bx, Hh - 0.25, 0);
  for (const [x, z] of [[-3, -2], [3, -2], [0, 2.4]]) kit.put(box(1.6, 0.04, 0.5), M.panel, x, Hh - 0.4, z);
  for (const s of [-1, 1]) {
    kit.put(box(w, Hh, 0.3), M.wall, 0, Hh / 2, s * d / 2);
    kit.put(box(0.3, Hh, d), M.wall, s * w / 2, Hh / 2, 0);
    col(0, s * d / 2, w, 0.6); col(s * w / 2, 0, 0.6, d);
  }
  kit.put(box(1.2, 2.3, 0.1), M.dark, 0, 1.15, d / 2 - 0.2);
  kit.put(box(1.8, 1.1, 0.08), M.glass, 3.2, 1.7, d / 2 - 0.18);                       // window
  kit.put(box(1.96, 0.08, 0.14), M.wood, 3.2, 1.12, d / 2 - 0.2);
  const lights = new THREE.Group(); group.add(lights);
  lights.add(new THREE.HemisphereLight(0xfff4e0, 0x5a4a3a, 1.5));
  const pl = new THREE.PointLight(0xffecd0, 8, w * 1.3, 1.6); pl.position.set(1.5, Hh - 0.8, 0.5); lights.add(pl);

  // ---- the forge (esse) on the west wall, with the hood, bellows and the anvil
  kit.put(box(1.7, 0.95, 1.2), M.brick, -6.0, 0.47, -2.4);
  kit.put(box(1.2, 0.08, 0.8), M.coal, -6.0, 0.98, -2.4);
  kit.put(box(1.9, 0.12, 1.4), M.soot, -6.0, 2.2, -2.4);
  kit.put(box(1.1, 1.0, 0.9), M.soot, -6.2, 2.75, -2.4);
  kit.put(box(0.5, 0.7, 0.5), M.soot, -6.4, 3.25, -2.4);
  kit.put(box(0.6, 0.9, 0.5), M.wood, -6.2, 0.45, -1.3);                              // bellows on its stand
  kit.put(box(0.7, 0.28, 0.55), M.leather, -6.2, 1.04, -1.3); kit.put(box(0.06, 0.06, 0.5), M.wood, -6.2, 1.12, -0.85);
  col(-6.0, -2.4, 1.9, 1.5); col(-6.2, -1.3, 0.7, 0.6);
  const ember = new THREE.PointLight(0xff7a2a, 4, 5, 2); ember.position.set(-5.7, 1.4, -2.4); lights.add(ember);
  kit.put(cyl(0.32, 0.36, 0.55, 10), M.wood, -4.4, 0.27, -1.0);                       // anvil on its stump
  kit.put(box(0.6, 0.16, 0.24), M.iron, -4.4, 0.66, -1.0); kit.put(box(0.3, 0.14, 0.16), M.iron, -4.4, 0.53, -1.0);
  kit.put(cyl(0.02, 0.1, 0.24, 6), M.iron, -4.04, 0.67, -1.0, 0, 0, Math.PI / 2);
  col(-4.4, -1.0, 0.8, 0.8);
  kit.put(box(0.08, 0.7, 2.4), M.wood, -6.82, 1.8, 0.8);                               // tool rack: tongs and hammers
  for (let i = 0; i < 6; i++) {
    const z = -0.1 + i * 0.36;
    if (i % 2) { kit.put(cyl(0.018, 0.018, 0.5, 5), M.wood, -6.72, 1.6, z); kit.put(box(0.1, 0.06, 0.16), M.iron, -6.72, 1.88, z); }
    else { kit.put(box(0.02, 0.55, 0.03), M.iron, -6.72, 1.62, z - 0.03); kit.put(box(0.02, 0.55, 0.03), M.iron, -6.72, 1.62, z + 0.03); }
  }
  kit.put(cyl(0.34, 0.3, 0.7, 10), M.wood, -6.2, 0.35, 2.4); kit.put(cyl(0.3, 0.3, 0.02, 10), M.steel, -6.2, 0.68, 2.4);   // quench barrel
  col(-6.2, 2.4, 0.8, 0.8);

  // ---- the shop shelves on the north wall, with the goods
  for (let r = 0; r < 3; r++) kit.put(box(5.6, 0.06, 0.5), M.wood, 1.6, 0.5 + r * 0.6, -d / 2 + 0.45);
  for (const sx of [-1.2, 1.6, 4.4]) kit.put(box(0.06, 1.8, 0.5), M.wood, sx, 0.9, -d / 2 + 0.45);
  col(1.6, -d / 2 + 0.45, 5.8, 0.7);
  for (let i = 0; i < 5; i++) {                                                         // knives
    kit.put(box(0.04, 0.02, 0.26), M.steel, -0.9 + i * 0.12, 0.55, -d / 2 + 0.42); kit.put(box(0.05, 0.03, 0.12), M.dark, -0.9 + i * 0.12, 0.56, -d / 2 + 0.6);
  }
  for (let i = 0; i < 6; i++) kit.put(box(0.04, 0.16, 0.04), M.iron, 0.6 + i * 0.16, 0.6, -d / 2 + 0.4);            // hooks
  for (let i = 0; i < 2; i++) { kit.put(cyl(0.02, 0.02, 0.5, 5), M.wood, 2.4 + i * 0.6, 0.78, -d / 2 + 0.45, 0, 0, 0.3); kit.put(box(0.16, 0.12, 0.04), M.iron, 2.5 + i * 0.6, 1.0, -d / 2 + 0.45); }   // axes
  for (let i = 0; i < 3; i++) kit.put(cyl(0.05, 0.08, 0.12, 8), M.brass, -0.7 + i * 0.4, 1.17, -d / 2 + 0.45);     // bells
  for (let i = 0; i < 4; i++) kit.put(cyl(0.07, 0.07, 0.02, 10), M.copper, 1.0 + i * 0.3, 1.13, -d / 2 + 0.45);    // bracelets
  for (let i = 0; i < 3; i++) { kit.put(cyl(0.03, 0.06, 0.32, 6), M.iron, 2.6 + i * 0.4, 1.28, -d / 2 + 0.45); }   // candle holders
  for (let i = 0; i < 6; i++) kit.put(box(0.12, 0.03, 0.08), M.iron, -0.8 + i * 0.3, 1.73, -d / 2 + 0.45);         // fittings
  const priceBoard = board(3.2, 0.9, 512); add(priceBoard.mesh, 1.6, 2.55, -d / 2 + 0.16);
  const labelBoard = board(5.4, 0.22, 1024); add(labelBoard.mesh, 1.6, 0.36, -d / 2 + 0.71);

  // ---- the counter, the till and the notice board on the east side
  kit.put(box(0.8, 1.0, 3.0), M.wood, 5.2, 0.5, -0.2); kit.put(box(0.9, 0.05, 3.1), M.dark, 5.2, 1.02, -0.2);
  kit.put(box(0.36, 0.22, 0.3), M.iron, 5.2, 1.16, -1.0); kit.put(box(0.3, 0.12, 0.02), M.green, 5.12, 1.3, -1.0);
  col(5.2, -0.2, 1.0, 3.2);
  kit.put(box(0.06, 1.3, 1.9), M.cork, w / 2 - 0.18, 1.75, 2.6);
  const noticeBoard = board(1.0, 1.25, 384); add(noticeBoard.mesh, w / 2 - 0.22, 1.75, 2.6, -Math.PI / 2);

  // ---- the workbench with the four verb moulds on the south side
  kit.put(box(3.2, 0.08, 0.9), M.wood, -3.6, 0.9, 4.3); for (const sx of [-1.45, 1.45]) kit.put(box(0.1, 0.9, 0.8), M.wood, -3.6 + sx, 0.45, 4.3);
  col(-3.6, 4.3, 3.3, 1.0);
  const MOULDS = [['a-verb', '#c8553d'], ['e-verb', '#3a6ab0'], ['j-verb', '#3a7a3a'], ['kortverb', '#8a5aa0']];
  const mouldTex = board(3.0, 0.5, 768);
  mouldTex.draw((ctx, cw, ch) => {
    ctx.fillStyle = '#2a2624'; ctx.fillRect(0, 0, cw, ch);
    MOULDS.forEach(([t, c], i) => { const x = i * cw / 4; ctx.fillStyle = c; ctx.fillRect(x + 14, 14, cw / 4 - 28, ch - 28); ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; fit(ctx, t, 'bold', 44, cw / 4 - 40); ctx.fillText(t, x + cw / 8, ch / 2); });
  });
  for (let i = 0; i < 4; i++) kit.put(box(0.72, 0.16, 0.5), M.iron, -4.725 + i * 0.75, 1.02, 4.25);
  // the labels lie on top of the moulds, readable for someone standing in front of the bench (north of it)
  const mt = add(mouldTex.mesh, -3.6, 1.105, 4.25, Math.PI); mt.rotation.order = 'YXZ'; mt.rotation.x = -Math.PI / 2;

  // ---- the drawable texts
  room.prices = (lines = []) => priceBoard.draw((ctx, cw, ch) => {
    ctx.fillStyle = '#2a1e16'; ctx.fillRect(0, 0, cw, ch); ctx.strokeStyle = '#c8a060'; ctx.lineWidth = 6; ctx.strokeRect(5, 5, cw - 10, ch - 10);
    ctx.fillStyle = '#f0c070'; ctx.textAlign = 'center'; fit(ctx, 'PRISAR', 'bold', 26, cw); ctx.fillText('PRISAR', cw / 2, 32);
    ctx.fillStyle = '#f4f0e4'; ctx.textAlign = 'left';
    const colW = (cw - 40) / 2;
    lines.slice(0, 6).forEach((l, i) => { fit(ctx, l, 'italic', 22, colW - 10); ctx.fillText(l, 22 + (i % 2) * colW, 70 + Math.floor(i / 2) * 30); });
    if (!lines.length) { ctx.textAlign = 'center'; fit(ctx, '(prisane kjem)', 'italic', 20, cw); ctx.fillText('(prisane kjem)', cw / 2, 90); }
  });
  room.labels = (list = []) => labelBoard.draw((ctx, cw, ch) => {
    ctx.fillStyle = '#6a4e30'; ctx.fillRect(0, 0, cw, ch);
    const n = Math.max(1, Math.min(8, list.length)), slot = cw / Math.max(n, 4);
    list.slice(0, 8).forEach((t, i) => {
      ctx.fillStyle = '#fffbe8'; ctx.fillRect(i * slot + 6, 6, slot - 12, ch - 12);
      ctx.fillStyle = '#2a2a22'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; fit(ctx, t, 'bold', 22, slot - 24); ctx.fillText(t, i * slot + slot / 2, ch / 2 + 1);
    });
  });
  room.notice = (title = '', paras = [], fixed = false) => noticeBoard.draw((ctx, cw, ch) => {
    ctx.fillStyle = '#b88a5a'; ctx.fillRect(0, 0, cw, ch);
    ctx.fillStyle = '#fffdf2'; ctx.fillRect(14, 14, cw - 28, ch - 28);
    ctx.fillStyle = '#1d2433'; ctx.textAlign = 'center'; fit(ctx, title, 'bold', 30, cw - 50); ctx.fillText(title, cw / 2, 54);
    ctx.textAlign = 'left'; ctx.font = '17px Georgia, serif';
    let yy = 88;
    for (const p of paras) { for (const l of wrapLines(ctx, p, cw - 56)) { ctx.fillText(l, 28, yy); yy += 21; } yy += 8; }
    if (fixed) { ctx.save(); ctx.translate(cw - 90, ch - 60); ctx.rotate(-0.2); ctx.strokeStyle = '#2a7a3a'; ctx.lineWidth = 4; ctx.strokeRect(-62, -22, 124, 44); ctx.fillStyle = '#2a7a3a'; ctx.textAlign = 'center'; ctx.font = 'bold 24px system-ui'; ctx.fillText('RETTA ✓', 0, 9); ctx.restore(); }
    ctx.fillStyle = '#c83a3a'; ctx.beginPath(); ctx.arc(cw / 2, 26, 7, 0, Math.PI * 2); ctx.fill();
  });
  room.prices([]); room.labels([]); room.notice('', []);

  room.spot('ut_smia', 0, d / 2 - 0.9, 1.3, 'Gå ut av Smia');
  room.spot('esse', -4.6, -1.9, 1.4, 'Essa');
  room.spot('hylle', 1.6, -3.7, 1.6, 'Hylla med varer');
  room.spot('benk', -3.6, 3.4, 1.5, 'Arbeidsbenken');
  room.spot('oppslag', 5.6, 2.6, 1.3, 'Tavla med oppslaget');
  room.spot('disk', 4.3, -0.2, 1.4, 'Disken');
  // where people stand (local x, z)
  room.at = {
    olav: [-4.6, -2.3], tiril: [1.2, -3.5], benk: [-2.2, 3.1], even: [-1.6, 3.4], disk: [4.1, 0.4], solveig: [3.4, 1.4],
    oppslag: [5.4, 2.6], mid: [0.4, 0.6],
  };
  room.spawn = { ...room.world(0, d / 2 - 1.5), yaw: 0 };

  batch.flush(group, false);
  group.traverse(o => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = false; } });
  return room;
}
