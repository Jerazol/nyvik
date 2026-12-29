// Norsk 10. trinn: the Skuleavisa editorial office at Nyvik skole (docs/norsk-plan.md, «Nyvik, to år etter»).
// Shared by the 10th-grade norsk acts. Two parts in one module:
//   build(G)              – addon for today's Nyvik: a «SKULEAVISA» poster by the school door. The door spot
//                           is the town's own «skole» (world/town.js). Small and synchronous.
//   buildInterior(G, 'skuleavisa') – the office, loaded only when first entered (act.rooms):
//       north wall: the pinboard with the front page of the next issue; west wall: the whiteboard;
//       centre: four desks with laptops; south-west: a sofa corner; east: printer, paper and a coffee table.
// Room API (same interface as world/nor_rooms.js / world/nat_rooms.js):
//   room.spot(id, lx, lz, r, label), room.place(id, lx, lz, faceX, faceZ), room.world(lx, lz), room.contains(x, z)
//   room.board(title, sub)         – write on the whiteboard (two lines)
//   room.front(head, lines, kicker) – draw the front page on the pinboard (a headline, up to 4 lines, a small kicker)
//   room.at = { viken, tavle, sofa, sofa2, pult1..pult4, oppslag, skrivar, dor }  (local [x, z])
// Spots: red_tavle (whiteboard), red_sofa (sofa corner), red_pult (the desks), red_oppslag (pinboard),
//        red_skrivar (printer), ut_skuleavisa (the door out). Interior ORIGIN (780, -560), 13 × 10 m.
import * as THREE from 'three';
import { Batcher, Kit, box, cyl } from './kit.js';
import { canvasTex } from './terrain.js';

const POSTER_IN = 0.9;
const FLOOR = 200, ORIGIN = { skuleavisa: [780, -560] }, SIZE = { skuleavisa: [13, 10] }, HEIGHT = 3.2;
const std = o => new THREE.MeshStandardMaterial({ roughness: 0.82, ...o });

// a canvas plane that can be redrawn: { mesh, draw(fn) }
function board(w, h, px = 512) {
  const tex = canvasTex(Math.round(px * h / w), () => {}, { w: px });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9 }));
  return { mesh, draw(fn) { const c = tex.image; fn(c.getContext('2d'), c.width, c.height); tex.needsUpdate = true; } };
}
const fit = (ctx, t, weight, max, maxW, x, y) => { let n = max; do ctx.font = `${weight} ${n--}px system-ui, sans-serif`; while (ctx.measureText(t).width > maxW && n > 9); ctx.fillText(t, x, y); };
function wrap(ctx, text, x, y, maxW, lh, maxY) {
  let row = '';
  for (const word of String(text).split(' ')) {
    if (ctx.measureText(row + word).width > maxW && row) { ctx.fillText(row, x, y); y += lh; row = ''; if (y > maxY) return y; }
    row += word + ' ';
  }
  ctx.fillText(row, x, y); return y + lh;
}

// ---- addon: the poster by the school door
export function build(G) {
  const { scene, village, world } = G;
  const d = village.spots.skole; if (!d) return;
  // the school (town.js: x 12, z -31) faces the town centre; put the poster on the wall beside the door
  const rot = Math.atan2(-12, 31), c = Math.cos(rot), s = Math.sin(rot);
  const fx = Math.sin(rot), fz = Math.cos(rot), tx = c, tz = -s;          // facing out, along the wall
  const x = d.x + tx * 1.9 - fx * POSTER_IN, z = d.z + tz * 1.9 - fz * POSTER_IN;
  const tex = canvasTex(256, (ctx, cw, ch) => {
    ctx.fillStyle = '#1d2433'; ctx.fillRect(0, 0, cw, ch); ctx.fillStyle = '#f4d26a'; ctx.textAlign = 'center';
    ctx.font = 'bold 30px Georgia, serif'; { let n = 30; while (ctx.measureText('SKULEAVISA').width > cw - 16 && n > 12) ctx.font = `bold ${--n}px Georgia, serif`; } ctx.fillText('SKULEAVISA', cw / 2, 46);
    ctx.fillStyle = '#fff'; ctx.font = '17px system-ui, sans-serif';
    ['Redaksjonen søkjer', 'skribentar!', '', 'Noveller · nyheiter', 'teikneseriar', '', '2. etasje'].forEach((t, i) => ctx.fillText(t, cw / 2, 92 + i * 24));
  }, { w: 180 });
  const poster = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 1.0), new THREE.MeshStandardMaterial({ map: tex }));
  poster.position.set(x, world.heightAt(x, z) + 1.55, z); poster.rotation.y = rot; scene.add(poster);
}

// ---- the office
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
  const col = (lx, lz, bw, bd) => world.addBoxCollider(ox + lx, oz + lz, bw, bd, 0);
  const add = (mesh, x, y, z, ry = 0) => { mesh.position.set(x, y, z); mesh.rotation.y = ry; group.add(mesh); return mesh; };

  const M = {
    floor: std({ color: 0x8a8f96, roughness: 0.7 }), wall: std({ color: 0xeee8dc }), accent: std({ color: 0xc8553d }), ceiling: std({ color: 0xf6f2e8 }),
    desk: std({ color: 0xc8b08a }), dark: std({ color: 0x2a2c30 }), metal: std({ color: 0x9aa0a6, metalness: 0.4, roughness: 0.45 }),
    screen: new THREE.MeshStandardMaterial({ color: 0x9ac8f0, emissive: 0x4a7aa8, emissiveIntensity: 0.6 }),
    sofa: std({ color: 0x3a5a8a }), cork: std({ color: 0xb8925a }), paper: std({ color: 0xf8f6f0 }), white: std({ color: 0xfafafa }),
    plant: std({ color: 0x4a8a4a }), pot: std({ color: 0xa8603a }), mug: std({ color: 0xe8e0d0 }),
    window: new THREE.MeshStandardMaterial({ color: 0xcfe6f6, emissive: 0x9ac0e0, emissiveIntensity: 0.5 }),
    panel: new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfff4e4, emissiveIntensity: 0.9 }),
  };

  // shell, the door in the south wall, windows in the east wall
  kit.put(box(w, 0.2, d), M.floor, 0, -0.1, 0);
  kit.put(box(w, 0.3, d), M.ceiling, 0, H, 0);
  for (const [x, z] of [[-3, -2], [3, -2], [-3, 2], [3, 2]]) kit.put(box(1.8, 0.04, 0.6), M.panel, x, H - 0.17, z);
  for (const s of [-1, 1]) {
    kit.put(box(w, H, 0.3), M.wall, 0, H / 2, s * d / 2);
    kit.put(box(0.3, H, d), M.wall, s * w / 2, H / 2, 0);
    col(0, s * d / 2, w, 0.6); col(s * w / 2, 0, 0.6, d);
  }
  kit.put(box(w - 0.4, 0.12, 0.05), M.accent, 0, 1.0, -d / 2 + 0.17);         // a red stripe on the north wall
  kit.put(box(1.2, 2.3, 0.1), M.dark, 0, 1.15, d / 2 - 0.2);                     // the door
  for (const z of [-2.4, 1.2]) kit.put(box(0.05, 1.3, 2.2), M.window, w / 2 - 0.17, 1.75, z);
  const lights = new THREE.Group(); group.add(lights);
  lights.add(new THREE.HemisphereLight(0xfff8ec, 0x5a5a60, 1.7));
  const pl = new THREE.PointLight(0xfff0dc, 9, w * 1.3, 1.6); pl.position.set(0, H - 0.8, 0); lights.add(pl);

  // four desks in a block in the centre, laptops and chairs
  const desks = [[-1.0, -0.7, 0], [1.0, -0.7, 0], [-1.0, 0.7, Math.PI], [1.0, 0.7, Math.PI]];
  for (const [x, z, ry] of desks) {
    kit.push(x, 0, z, ry);
    kit.put(box(1.9, 0.05, 1.3), M.desk, 0, 0.74, 0);
    for (const sx of [-0.88, 0.88]) for (const sz of [-0.58, 0.58]) kit.put(cyl(0.025, 0.025, 0.72, 5), M.metal, sx, 0.36, sz);
    kit.put(box(0.36, 0.02, 0.26), M.dark, 0, 0.775, -0.25);                      // laptop base
    kit.put(box(0.36, 0.24, 0.015), M.dark, 0, 0.9, -0.38, -0.25);                // lid
    kit.put(box(0.32, 0.2, 0.005), M.screen, 0, 0.9, -0.37, -0.25);
    kit.put(box(0.3, 0.01, 0.21), M.paper, 0.55, 0.77, -0.15, 0.2);              // a print-out
    kit.put(box(0.45, 0.05, 0.45), M.sofa, 0, 0.45, 0.45 + 0.35);                 // chair
    kit.put(box(0.45, 0.45, 0.05), M.sofa, 0, 0.7, 0.45 + 0.6);
    kit.pop();
  }
  col(0, 0, 4.0, 2.8);
  room.spot('red_pult', 0, 2.2, 1.6, 'Pultene');

  // the whiteboard on the west wall
  kit.put(box(0.05, 1.3, 2.6), M.metal, -w / 2 + 0.19, 1.6, -0.6);
  const tavle = board(2.5, 1.2);
  add(tavle.mesh, -w / 2 + 0.23, 1.6, -0.6, Math.PI / 2);
  room.board = (title, sub = '') => tavle.draw((ctx, cw, ch) => {
    ctx.fillStyle = '#fbfbf8'; ctx.fillRect(0, 0, cw, ch); ctx.fillStyle = '#1d3a7a'; ctx.textAlign = 'center';
    fit(ctx, title, 'bold', 44, cw - 40, cw / 2, ch * 0.42);
    ctx.fillStyle = '#b8402a'; fit(ctx, sub, '', 28, cw - 40, cw / 2, ch * 0.74);
  });
  room.board('Skuleavisa', 'Nr. 1 · deadline fredag');
  room.spot('red_tavle', -w / 2 + 1.5, -0.6, 1.6, 'Tavla');

  // the pinboard with the front page on the north wall
  kit.put(box(3.0, 1.5, 0.05), M.cork, 2.2, 1.75, -d / 2 + 0.18);
  for (const [x, y] of [[1.0, 2.2], [1.1, 1.4], [3.5, 2.25], [3.3, 1.35]]) kit.put(box(0.42, 0.3, 0.01), M.paper, x, y, -d / 2 + 0.21);
  const front = board(1.1, 1.3, 384);
  add(front.mesh, 2.25, 1.75, -d / 2 + 0.22);
  room.front = (head, lines = [], kicker = 'SKULEAVISA · NR. 1') => front.draw((ctx, cw, ch) => {
    ctx.fillStyle = '#fbf8ef'; ctx.fillRect(0, 0, cw, ch);
    ctx.fillStyle = '#c8553d'; ctx.fillRect(0, 0, cw, 56); ctx.fillStyle = '#fff'; ctx.textAlign = 'center';
    fit(ctx, kicker, 'bold', 26, cw - 20, cw / 2, 38);
    ctx.fillStyle = '#1d2433'; ctx.textAlign = 'left';
    ctx.font = 'bold 34px Georgia, serif'; let y = wrap(ctx, head, 20, 104, cw - 40, 38, ch - 60);
    ctx.fillStyle = '#d8d2c4'; ctx.fillRect(20, y - 18, cw - 40, 3);
    ctx.fillStyle = '#3a3a3a'; ctx.font = '20px Georgia, serif';
    for (const l of lines) { y = wrap(ctx, l, 20, y + 14, cw - 40, 24, ch - 20); if (y > ch - 20) break; }
  });
  room.front('Første nummer kommer snart', ['Noveller, nyheter og en tegneserie.', 'Vil du skrive? Snakk med Sander.']);
  room.spot('red_oppslag', 2.2, -d / 2 + 1.5, 1.5, 'Oppslagstavla');

  // the sofa corner (south-west): a sofa, a low table, a plant
  kit.put(box(2.2, 0.45, 0.8), M.sofa, -4.2, 0.23, 4.2); kit.put(box(2.2, 0.6, 0.2), M.sofa, -4.2, 0.7, 4.52);
  kit.put(box(0.2, 0.6, 0.8), M.sofa, -5.3, 0.45, 4.2);
  col(-4.2, 4.2, 2.4, 0.9);
  kit.put(box(1.0, 0.35, 0.55), M.desk, -4.2, 0.18, 3.1); col(-4.2, 3.1, 1.1, 0.6);
  kit.put(box(0.3, 0.02, 0.22), M.paper, -4.4, 0.37, 3.1, 0.3); kit.put(cyl(0.04, 0.035, 0.09, 8), M.mug, -3.9, 0.4, 3.0);
  kit.put(cyl(0.18, 0.14, 0.36, 8), M.pot, -5.8, 0.18, 2.8); kit.put(new THREE.SphereGeometry(0.34, 8, 6), M.plant, -5.8, 0.65, 2.8);
  room.spot('red_sofa', -3.8, 2.6, 1.6, 'Sofakroken');

  // the printer and paper (east)
  kit.put(box(0.9, 0.7, 0.6), M.desk, w / 2 - 0.7, 0.35, 3.6); kit.put(box(0.6, 0.35, 0.5), M.white, w / 2 - 0.7, 0.88, 3.6);
  kit.put(box(0.4, 0.04, 0.3), M.paper, w / 2 - 0.7, 1.07, 3.6);
  for (let k = 0; k < 4; k++) kit.put(box(0.32, 0.12, 0.24), M.paper, w / 2 - 0.6, 0.06 + k * 0.12, 2.6);
  col(w / 2 - 0.7, 3.3, 1.0, 1.4);
  room.spot('red_skrivar', w / 2 - 1.8, 3.4, 1.4, 'Skrivaren');

  // the sign over the door inside
  const sign = board(2.2, 0.4, 384);
  sign.draw((ctx, cw, ch) => { ctx.fillStyle = '#1d2433'; ctx.fillRect(0, 0, cw, ch); ctx.fillStyle = '#f4d26a'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = 'bold 40px Georgia, serif'; ctx.fillText('SKULEAVISA', cw / 2, ch / 2 + 2); });
  add(sign.mesh, 0, 2.75, d / 2 - 0.17, Math.PI);

  room.spot('ut_skuleavisa', 0, d / 2 - 1.0, 1.4, 'Gå ut av redaksjonen');
  room.at = {
    viken: [-4.6, -1.6], tavle: [-4.9, -0.2], sofa: [-4.6, 3.6], sofa2: [-3.4, 3.7],
    pult1: [-1.0, -1.7], pult2: [1.0, -1.7], pult3: [-1.0, 1.7], pult4: [1.0, 1.7],
    oppslag: [2.2, -3.8], skrivar: [5.0, 2.4], dor: [0, 3.6],
  };
  room.spawn = { ...room.world(0, d / 2 - 1.6), yaw: 0 };

  batch.flush(group, false);
  group.traverse(o => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = false; } });
  return room;
}
