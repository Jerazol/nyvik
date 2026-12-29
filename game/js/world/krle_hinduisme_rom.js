// KRLE 10. trinn, akt 2 «Mange veier»: the Tamil Hindu temple (kovil) in the city, as an interior, and the
// dressing of the Sivakumar family's home shrine in the shared home room (world/krle_rooms.js).
//
// kovil (buildInterior(G, 'kovil'), ORIGIN 940, -480): many Tamil temples in Norway are in converted
// buildings with a decorated inside. Walking north from the door: a shoe rack, an entrance tower
// (gopuram) as an inner gateway, the pillared hall (mandapam) with bells and oil lamps, and at the far end
// the inner sanctum (garbhagriha) with its own small tower – only a warm glow is seen through its door
// (the murti is not shown). A brass rail and a line on the floor mark where visitors stop.
//   Spots: kv_sko (shoe rack), kv_gopuram, kv_hall, kv_linje (the line), kv_benk (the bench), kv_ut (out).
//   room.at: prest, kumaran, abi, paati (standing places, local x/z).
//   Same room API as world/krle_rooms.js: spot, place, world, contains, spawn, height.
// dressHome(room): gives the home room's 'sivakumar' prop set a readable shrine – a red and gold backdrop
//   with framed symbol pictures, a marigold garland, a lit lamp and a small brass murti behind the glass.
//   Shown only while room.props === 'sivakumar'. Safe to call more than once.
import * as THREE from 'three';
import { Batcher, Kit, box, cyl } from './kit.js';
import { canvasTex } from './terrain.js';

const FLOOR = 200, ORIGIN = { kovil: [940, -480] }, SIZE = { kovil: [14, 24] }, H = 5.2;
const std = o => new THREE.MeshStandardMaterial({ roughness: 0.8, ...o });

function pic(draw, w, h, px = 256) {
  const t = canvasTex(Math.round(px * h / w), draw, { w: px });
  return new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: t, roughness: 0.9 }));
}
// simple symbols drawn on canvas: trident, conch, spear (vel), lotus
const SYMBOL = {
  trefork(ctx, x, y, s) { ctx.beginPath(); ctx.moveTo(x, y + s); ctx.lineTo(x, y - s * 0.6); ctx.moveTo(x - s * 0.45, y - s * 0.75); ctx.quadraticCurveTo(x - s * 0.45, y - s * 0.2, x, y - s * 0.2); ctx.quadraticCurveTo(x + s * 0.45, y - s * 0.2, x + s * 0.45, y - s * 0.75); ctx.moveTo(x, y - s * 0.2); ctx.lineTo(x, y - s); ctx.stroke(); },
  konkylie(ctx, x, y, s) { ctx.beginPath(); for (let a = 0; a < 12; a += 0.2) { const r = s * 0.08 * a; ctx.lineTo(x + Math.cos(a) * r * 0.9, y + Math.sin(a) * r * 0.6); } ctx.stroke(); },
  spyd(ctx, x, y, s) { ctx.beginPath(); ctx.moveTo(x, y + s); ctx.lineTo(x, y - s * 0.3); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x, y - s); ctx.quadraticCurveTo(x + s * 0.35, y - s * 0.55, x, y - s * 0.25); ctx.quadraticCurveTo(x - s * 0.35, y - s * 0.55, x, y - s); ctx.fill(); },
  lotus(ctx, x, y, s) { for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.ellipse(x + i * s * 0.22, y - Math.abs(i) * -s * 0.06, s * 0.16, s * 0.5, i * 0.35, 0, 7); ctx.fill(); } },
};
function symbolPanel(names, bg = '#8a1a1a') {
  return (ctx, cw, ch) => {
    ctx.fillStyle = bg; ctx.fillRect(0, 0, cw, ch);
    ctx.strokeStyle = '#e8b830'; ctx.lineWidth = 10; ctx.strokeRect(5, 5, cw - 10, ch - 10);
    const n = names.length, cellW = (cw - 20) / n;
    names.forEach((nm, i) => {
      const x = 10 + cellW * (i + 0.5), y = ch * 0.5;
      ctx.fillStyle = '#f4e8c0'; ctx.fillRect(x - cellW * 0.4, y - ch * 0.36, cellW * 0.8, ch * 0.72);
      ctx.strokeStyle = '#c89020'; ctx.lineWidth = 4; ctx.strokeRect(x - cellW * 0.4, y - ch * 0.36, cellW * 0.8, ch * 0.72);
      ctx.strokeStyle = '#7a2a10'; ctx.fillStyle = '#7a2a10'; ctx.lineWidth = 5; ctx.lineCap = 'round';
      SYMBOL[nm](ctx, x, y, Math.min(cellW, ch) * 0.28);
    });
  };
}

// the inside of the shrine cabinet as seen through its glass door: a red niche with a gold arch, three framed
// pictures (symbols only), flowers and a small lamp; a faint glint of the glass on top
function cabinetFront(ctx, cw, ch) {
  const g = ctx.createRadialGradient(cw / 2, ch * 0.7, 10, cw / 2, ch * 0.6, cw * 0.8);
  g.addColorStop(0, '#c8402a'); g.addColorStop(1, '#4a0c0a'); ctx.fillStyle = g; ctx.fillRect(0, 0, cw, ch);
  ctx.strokeStyle = '#e8b830'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(cw * 0.1, ch * 0.95); ctx.lineTo(cw * 0.1, ch * 0.3);
  ctx.quadraticCurveTo(cw / 2, -ch * 0.05, cw * 0.9, ch * 0.3); ctx.lineTo(cw * 0.9, ch * 0.95); ctx.stroke();
  [['trefork', 0.27, 0.5], ['spyd', 0.5, 0.42], ['lotus', 0.73, 0.5]].forEach(([nm, fx, fy]) => {
    const x = cw * fx, y = ch * fy, w = cw * 0.18, h = ch * 0.22;
    ctx.fillStyle = '#c89020'; ctx.fillRect(x - w / 2 - 5, y - h / 2 - 5, w + 10, h + 10);
    ctx.fillStyle = '#f4e8c0'; ctx.fillRect(x - w / 2, y - h / 2, w, h);
    ctx.strokeStyle = '#7a2a10'; ctx.fillStyle = '#7a2a10'; ctx.lineWidth = 4; ctx.lineCap = 'round';
    SYMBOL[nm](ctx, x, y, h * 0.36);
  });
  for (let i = 0; i < 9; i++) { ctx.fillStyle = i % 2 ? '#f8c020' : '#f08a10'; ctx.beginPath(); ctx.arc(cw * (0.2 + i * 0.075), ch * 0.86, 7, 0, 7); ctx.fill(); }
  const f = ctx.createRadialGradient(cw / 2, ch * 0.74, 2, cw / 2, ch * 0.74, 34); f.addColorStop(0, '#fff4c0'); f.addColorStop(1, 'rgba(255,170,60,0)');
  ctx.fillStyle = f; ctx.fillRect(cw / 2 - 40, ch * 0.74 - 40, 80, 80);
  ctx.fillStyle = 'rgba(255,255,255,0.14)'; ctx.beginPath(); ctx.moveTo(cw * 0.62, 0); ctx.lineTo(cw * 0.78, 0); ctx.lineTo(cw * 0.3, ch); ctx.lineTo(cw * 0.14, ch); ctx.fill();
}

export function dressHome(room) {
  if (room.k10hShrine) return;
  const sb = { x: 0.6, z: -4 + 0.35 };                     // the sideboard in world/krle_rooms.js (heim is 10 × 8 m)
  const g = new THREE.Group(); room.group.add(g); g.visible = false; room.k10hShrine = g;
  const front = pic(cabinetFront, 0.74, 0.84, 256);
  front.position.set(sb.x, 1.3, sb.z + 0.225); g.add(front);           // just in front of the glass door in world/krle_rooms.js
  const back = pic(symbolPanel(['trefork', 'konkylie', 'spyd', 'lotus']), 0.72, 0.34, 384);
  back.position.set(sb.x, 2.12, -4 + 0.03); g.add(back);                // above the cabinet, on the wall
  const gold = std({ color: 0xd8a830, metalness: 0.6, roughness: 0.35 });
  const murti = new THREE.Group();
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 0.04, 10), gold); base.position.y = 0.02;
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.04, 0.12, 8), gold); body.position.y = 0.1;
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.025, 8, 6), gold); head.position.y = 0.18;
  murti.add(base, body, head); murti.position.set(sb.x + 0.24, 0.86, sb.z + 0.3); g.add(murti);   // on the sideboard, in front of the cabinet
  const flame = new THREE.Mesh(new THREE.ConeGeometry(0.016, 0.06, 6), new THREE.MeshStandardMaterial({ color: 0xffc040, emissive: 0xffa020, emissiveIntensity: 1.8 }));
  flame.position.set(sb.x - 0.22, 0.95, sb.z + 0.3); g.add(flame);
  const lamp = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.035, 0.04, 10), gold); lamp.position.set(sb.x - 0.22, 0.88, sb.z + 0.3); g.add(lamp);
  const glow = new THREE.PointLight(0xffb060, 0.25, 1.6, 2); glow.position.set(sb.x - 0.1, 1.15, sb.z + 0.6); g.add(glow);
  // a marigold garland hanging in a curve over the cabinet front
  const beads = new THREE.InstancedMesh(new THREE.SphereGeometry(0.03, 6, 4), std({ color: 0xffffff }), 19), m4 = new THREE.Matrix4();
  for (let i = 0; i <= 18; i++) {
    const t = i / 18, x = sb.x - 0.42 + t * 0.84, y = 1.78 - Math.sin(t * Math.PI) * 0.16;
    beads.setMatrixAt(i, m4.makeTranslation(x, y, sb.z + 0.23)); beads.setColorAt(i, new THREE.Color(i % 2 ? 0xf8c020 : 0xf08a10));
  }
  g.add(beads);
  const was = room.setProps;
  room.setProps = nm => { was(nm); g.visible = nm === 'sivakumar'; };
  if (room.props === 'sivakumar') g.visible = true;
}

export function buildInterior(G, name) {
  const { world } = G;
  const [ox, oz] = ORIGIN[name], [w, d] = SIZE[name];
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
  const add = (m, x, y, z, ry = 0) => { m.position.set(x, y, z); m.rotation.y = ry; group.add(m); return m; };

  const M = {
    floor: std({ color: 0xd8ccb4, roughness: 0.5 }), wall: std({ color: 0xf0e4c8 }), ceiling: std({ color: 0xf6efe0 }),
    red: std({ color: 0xb8302a }), gold: std({ color: 0xd8a830, metalness: 0.5, roughness: 0.4 }), cream: std({ color: 0xf4e6c4 }),
    blue: std({ color: 0x2a6a9a }), green: std({ color: 0x3a8a5a }), orange: std({ color: 0xe8862a }), pink: std({ color: 0xe87a9a }),
    stone: std({ color: 0xb8a888 }), dark: std({ color: 0x1a120c, roughness: 1 }), wood: std({ color: 0x6a4a2a }),
    brass: std({ color: 0xc8962a, metalness: 0.6, roughness: 0.35 }),
    glow: new THREE.MeshStandardMaterial({ color: 0xffd080, emissive: 0xffa040, emissiveIntensity: 1.2 }),
    flame: new THREE.MeshStandardMaterial({ color: 0xffc040, emissive: 0xffa020, emissiveIntensity: 1.8 }),
    panel: new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfff2dc, emissiveIntensity: 0.8 }),
  };

  // ---- the shell (south wall with the door at z = +d/2)
  kit.put(box(w, 0.2, d), M.floor, 0, -0.1, 0);
  kit.put(box(w, 0.3, d), M.ceiling, 0, H, 0);
  for (const z of [8, 3, -2]) kit.put(box(1.8, 0.04, 0.6), M.panel, 0, H - 0.17, z);
  for (const s of [-1, 1]) {
    kit.put(box(w, H, 0.3), M.wall, 0, H / 2, s * d / 2); col(0, s * d / 2, w, 0.6);
    kit.put(box(0.3, H, d), M.wall, s * w / 2, H / 2, 0); col(s * w / 2, 0, 0.6, d);
    kit.put(box(0.05, 0.4, d - 1), M.red, s * (w / 2 - 0.17), 0.2, 0);                     // red skirting along the walls
    kit.put(box(0.05, 0.12, d - 1), M.gold, s * (w / 2 - 0.17), 3.6, 0);
  }
  kit.put(box(1.4, 2.4, 0.1), M.wood, 0, 1.2, d / 2 - 0.2);
  // floor runner from the door to the line
  kit.put(box(1.6, 0.02, 15.5), M.red, 0, 0.01, 2.2);

  // ---- shoe rack by the door
  kit.put(box(1.8, 0.9, 0.4), M.wood, -4.6, 0.45, 10.6); col(-4.6, 10.6, 1.9, 0.5);
  const shoeC = [0x2a2a2a, 0x8a3a2a, 0xe8e8e8, 0x3a4a8a, 0x6a5a3a];
  for (let r = 0; r < 2; r++) for (let i = 0; i < 6; i++) kit.put(box(0.12, 0.08, 0.26), std({ color: shoeC[(i + r * 2) % 5] }), -5.3 + i * 0.27, 0.34 + r * 0.42, 10.6);

  // ---- the gopuram: a gateway with five painted tiers, getting smaller towards the top
  const gz = 6.5;
  for (const sx of [-1, 1]) { kit.put(box(1.6, 2.6, 1.4), M.cream, sx * 1.9, 1.3, gz); col(sx * 1.9, gz, 1.7, 1.5); kit.put(box(1.7, 0.18, 1.5), M.gold, sx * 1.9, 2.66, gz); }
  const tierC = [M.orange, M.blue, M.pink, M.green, M.red];
  for (let t = 0; t < 5; t++) {
    const tw = 5.4 - t * 0.85, th = 0.42, y = 2.75 + t * 0.44;
    kit.put(box(tw, th, 1.5 - t * 0.14), M.cream, 0, y + th / 2, gz);
    kit.put(box(tw + 0.06, 0.07, 1.56 - t * 0.14), tierC[t], 0, y + th, gz);
    for (let k = 0; k < 4 + (4 - t); k++) {                                             // little niches with colour
      const x = -tw / 2 + 0.35 + k * (tw - 0.7) / Math.max(1, 3 + (4 - t));
      kit.put(box(0.18, 0.24, 0.04), tierC[(k + t) % 5], x, y + 0.22, gz + (1.5 - t * 0.14) / 2 + 0.01);
    }
  }
  kit.put(box(1.0, 0.25, 0.6), M.gold, 0, 2.75 + 5 * 0.44 + 0.12, gz);                    // the top with its finials
  for (const x of [-0.3, 0, 0.3]) kit.put(cyl(0.05, 0.09, 0.22, 8), M.gold, x, 2.75 + 5 * 0.44 + 0.36, gz);

  // ---- the hall: two rows of carved pillars, bells, oil lamp stands
  for (const z of [3.5, 0.5, -2.5]) for (const sx of [-1, 1]) {
    kit.put(box(0.5, 0.3, 0.5), M.stone, sx * 3.2, 0.15, z);
    kit.put(box(0.36, 3.6, 0.36), M.stone, sx * 3.2, 2.1, z);
    for (const y of [1.2, 2.4]) kit.put(box(0.42, 0.12, 0.42), M.gold, sx * 3.2, y, z);
    kit.put(box(0.6, 0.25, 0.6), M.stone, sx * 3.2, 3.95, z);
    col(sx * 3.2, z, 0.55, 0.55);
    // a lamp stand between the pillars
  }
  for (const [x, z] of [[-1.6, 2.0], [1.6, 2.0], [-1.6, -1.0], [1.6, -1.0]]) {
    kit.put(cyl(0.18, 0.24, 0.05, 10), M.brass, x, 0.03, z); kit.put(cyl(0.025, 0.03, 1.1, 6), M.brass, x, 0.6, z);
    kit.put(cyl(0.14, 0.06, 0.05, 10), M.brass, x, 1.17, z); kit.put(cyl(0.012, 0.012, 0.06, 5), M.flame, x + 0.08, 1.23, z);
    col(x, z, 0.3, 0.3);
  }
  for (const [x, z] of [[-1.2, 4.6], [1.2, 4.6]]) { kit.put(cyl(0.004, 0.004, 1.0, 4), M.brass, x, H - 0.65, z); kit.put(cyl(0.05, 0.11, 0.18, 10), M.brass, x, H - 1.2, z); }

  // ---- the inner sanctum at the north end: a small stone house with a tower (vimana) on top
  const sz = -8.6;
  kit.put(box(3.6, 2.8, 3.2), M.stone, 0, 1.4, sz - 0.4); col(0, sz - 0.4, 3.7, 3.3);
  kit.put(box(1.1, 1.9, 0.08), M.dark, 0, 0.95, sz + 1.22);                              // the dark doorway
  kit.put(box(1.4, 0.12, 0.14), M.gold, 0, 1.96, sz + 1.24); for (const sx of [-0.62, 0.62]) kit.put(box(0.12, 1.95, 0.14), M.gold, sx, 0.97, sz + 1.24);
  {                                                                                          // a warm glow inside, no figure shown
    const t = canvasTex(256, (ctx, w, h) => {
      const g = ctx.createRadialGradient(w / 2, h * 0.62, 4, w / 2, h * 0.62, w * 0.75);
      g.addColorStop(0, '#fff0b8'); g.addColorStop(0.25, '#f8a840'); g.addColorStop(0.6, '#6a2a10'); g.addColorStop(1, '#140a06');
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    }, { w: 144 });
    const door = new THREE.Mesh(new THREE.PlaneGeometry(1.08, 1.88), new THREE.MeshBasicMaterial({ map: t }));
    door.position.set(0, 0.95, sz + 1.27); group.add(door);
  }
  for (let t = 0; t < 4; t++) kit.put(box(3.0 - t * 0.62, 0.42, 2.7 - t * 0.55), t % 2 ? M.orange : M.cream, 0, 3.0 + t * 0.42, sz - 0.4);
  kit.put(cyl(0.12, 0.28, 0.3, 10), M.gold, 0, 4.85, sz - 0.4);
  // the line and the brass rail where visitors stop
  const lz = -5.9;
  kit.put(box(5.6, 0.02, 0.12), M.gold, 0, 0.02, lz);
  for (const x of [-2.6, -1.3, 1.3, 2.6]) kit.put(cyl(0.035, 0.035, 0.85, 6), M.brass, x, 0.43, lz);
  for (const sx of [-1, 1]) kit.put(cyl(0.02, 0.02, 1.3, 6), M.brass, sx * 1.95, 0.85, lz, 0, 0, Math.PI / 2);
  col(-2.0, lz, 1.6, 0.3); col(2.0, lz, 1.6, 0.3);
  col(0, lz - 0.3, 2.4, 0.25);                                                        // the gap in the rail is closed too: visitors stop here

  // ---- a bench along the east wall, and a notice board with the texts
  kit.put(box(0.5, 0.45, 2.4), M.wood, w / 2 - 0.6, 0.23, -1.0); col(w / 2 - 0.6, -1.0, 0.6, 2.5);
  const board = pic((ctx, cw, ch) => {
    ctx.fillStyle = '#f8f0dc'; ctx.fillRect(0, 0, cw, ch); ctx.strokeStyle = '#8a1a1a'; ctx.lineWidth = 10; ctx.strokeRect(5, 5, cw - 10, ch - 10);
    ctx.fillStyle = '#8a1a1a'; ctx.font = 'bold 30px system-ui, sans-serif'; ctx.textAlign = 'center'; ctx.fillText('Velkommen til templet', cw / 2, 50);
    ctx.fillStyle = '#2a2a22'; ctx.font = '22px system-ui, sans-serif';
    ['Ta av skoene ved døra.', 'Gå stille gjennom hallen.', 'Det innerste rommet er for prestene.', 'Spør gjerne om det du lurer på.'].forEach((t, i) => ctx.fillText(t, cw / 2, 100 + i * 38));
  }, 1.4, 0.95, 384);
  add(board, w / 2 - 0.17, 1.7, 9.2, -Math.PI / 2);
  const welcome = pic(symbolPanel(['lotus', 'spyd', 'trefork', 'konkylie'], '#1a4a6a'), 2.4, 0.6, 512);
  add(welcome, 0, 2.75 + 5 * 0.44 + 0.95, gz - 0.9);

  // ---- lights
  group.add(new THREE.HemisphereLight(0xfff4e0, 0x8a6a4a, 1.6));
  const l1 = new THREE.PointLight(0xffe0b0, 9, 16, 1.6); l1.position.set(0, H - 0.8, 3); group.add(l1);
  const l2 = new THREE.PointLight(0xffb060, 5, 8, 1.8); l2.position.set(0, 2.2, sz + 2.4); group.add(l2);

  room.spot('kv_sko', -4.6, 9.4, 1.5, 'Skohylla');
  room.spot('kv_gopuram', 0, 8.2, 1.6, 'Inngangstårnet (gopuram)');
  room.spot('kv_hall', 0, 1.0, 1.8, 'Hallen');
  room.spot('kv_linje', 0, lz + 1.2, 1.6, 'Streken foran det innerste rommet');
  room.spot('kv_benk', w / 2 - 1.5, -1.0, 1.6, 'Benken');
  room.spot('kv_ut', 0, d / 2 - 1.0, 1.4, 'Gå ut av templet');
  room.at = { prest: [1.6, lz + 0.9], kumaran: [-1.4, 0.2], abi: [-0.9, 9.2], paati: [-1.7, lz + 1.6], benk: [w / 2 - 1.0, -1.6] };
  room.spawn = { ...room.world(0, d / 2 - 1.6), yaw: 0 };

  batch.flush(group, false);
  group.traverse(o => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = false; } });
  return room;
}
