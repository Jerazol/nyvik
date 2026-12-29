// KRLE 8. trinn, Akt III «Pakta»: a synagogue in the city (the class trip). A generic interior built from
// the main features, not a copy of any real building: the ark (aron ha-kodesh) on the north wall with a
// curtain, the eternal light (ner tamid) hanging in front of it, a seven-branched menorah beside it, a star
// of David (magen David) in the round window on the west wall, the raised reading platform (bimah) in the
// middle, benches, and a women's gallery above the entrance (as in many Orthodox synagogues).
// The Torah scroll is NOT a room prop: only the rabbi holds it (torahScroll() makes a small mesh that a
// quest attaches to the rabbi's hand). Built far away on a raised floor (same interface as world/krle_rooms.js).
// Spots: syn_aron, syn_ner, syn_menora, syn_stjerne, syn_bimah, syn_utgang. room.at: rabbi, noa, hedda, a, b, c.
import * as THREE from 'three';
import { Batcher, Kit, box, cyl } from './kit.js';
import { canvasTex } from './terrain.js';

const FLOOR = 200, ORIGIN = { synagoge: [700, -480] }, SIZE = { synagoge: [16, 14] }, HEIGHT = 6.2;
const std = o => new THREE.MeshStandardMaterial({ roughness: 0.8, ...o });

// A rolled Torah scroll on two wooden rollers, in an embroidered mantle (for the rabbi's hand).
export function torahScroll() {
  const g = new THREE.Group();
  const wood = std({ color: 0x6a4a2a }), mantle = std({ color: 0x2a3a7a }), gold = std({ color: 0xd8b040, metalness: 0.6, roughness: 0.35 });
  for (const sx of [-0.06, 0.06]) {
    const r = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.72, 6), wood); r.position.set(sx, 0, 0); g.add(r);
    const k = new THREE.Mesh(new THREE.SphereGeometry(0.03, 8, 6), gold); k.position.set(sx, 0.38, 0); g.add(k);
  }
  const m = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.11, 0.48, 12), mantle); m.scale.z = 0.7; g.add(m);
  const band = new THREE.Mesh(new THREE.CylinderGeometry(0.102, 0.102, 0.04, 12), gold); band.scale.z = 0.7; band.position.y = 0.14; g.add(band);
  return g;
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
  const boxCol = (lx, lz, bw, bd) => world.addBoxCollider(ox + lx, oz + lz, bw, bd, 0);
  const add = (mesh, x, y, z, ry = 0) => { mesh.position.set(x, y, z); mesh.rotation.y = ry; group.add(mesh); return mesh; };
  const M = {
    wall: std({ color: 0xe8dcc4 }), ceiling: std({ color: 0xf2ead8 }), floor: std({ color: 0x8a6a4a, roughness: 0.6 }),
    wood: std({ color: 0x7a5232 }), dark: std({ color: 0x4a3222 }), stone: std({ color: 0xd8ccb4 }),
    curtain: std({ color: 0x7a1e2a }), tablet: std({ color: 0x8a8e96 }), gold: std({ color: 0xd8b040, metalness: 0.6, roughness: 0.35 }),
    blue: std({ color: 0x2a4a8a }), carpet: std({ color: 0x5a2a2a, roughness: 1 }),
    window: new THREE.MeshStandardMaterial({ color: 0xc8dcf0, emissive: 0xb0cce8, emissiveIntensity: 0.7 }),
    lamp: new THREE.MeshStandardMaterial({ color: 0xffd890, emissive: 0xffc860, emissiveIntensity: 1.6 }),
    panel: new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfff4e4, emissiveIntensity: 0.9 }),
  };
  // ---- shell
  kit.put(box(w, 0.2, d), M.floor, 0, -0.1, 0);
  kit.put(box(w, 0.3, d), M.ceiling, 0, H, 0);
  for (const s of [-1, 1]) {
    kit.put(box(w, H, 0.3), M.wall, 0, H / 2, s * d / 2);
    kit.put(box(0.3, H, d), M.wall, s * w / 2, H / 2, 0);
    boxCol(0, s * d / 2, w, 0.6); boxCol(s * w / 2, 0, 0.6, d);
  }
  // tall windows on the east wall, a round window with the star of David on the west wall
  for (const z of [-3.6, 0, 3.6]) kit.put(box(0.1, 2.8, 1.2), M.window, w / 2 - 0.17, 3.0, z);
  const star = add(new THREE.Mesh(new THREE.CircleGeometry(1.0, 32), new THREE.MeshStandardMaterial({ map: canvasTex(256, (ctx, cw, ch) => {
    ctx.fillStyle = '#c8dcf0'; ctx.fillRect(0, 0, cw, ch);
    ctx.strokeStyle = '#2a4a8a'; ctx.lineWidth = 14; const r = cw * 0.36, cx = cw / 2, cy = ch / 2;
    for (const a0 of [-Math.PI / 2, Math.PI / 2]) { ctx.beginPath(); for (let i = 0; i < 3; i++) { const a = a0 + i * 2 * Math.PI / 3; ctx[i ? 'lineTo' : 'moveTo'](cx + Math.cos(a) * r, cy + Math.sin(a) * r); } ctx.closePath(); ctx.stroke(); }
    ctx.strokeStyle = '#6a5a3a'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(cx, cy, cw / 2 - 6, 0, 7); ctx.stroke();
  }), emissive: 0x8ab0d8, emissiveIntensity: 0.35 })), -w / 2 + 0.17, 3.6, 0, Math.PI / 2);
  void star;
  const lights = new THREE.Group(); group.add(lights);
  lights.add(new THREE.HemisphereLight(0xfff4e0, 0x6a5040, 1.6));
  const pl = new THREE.PointLight(0xfff0d0, 12, w * 1.4, 1.5); pl.position.set(0, H - 1.2, 0); lights.add(pl);
  for (const [x, z] of [[-4, -3], [4, -3], [-4, 3], [4, 3]]) kit.put(box(1.4, 0.05, 0.5), M.panel, x, H - 0.18, z);

  // ---- the ark on the north wall: a raised step, a wooden cabinet with a red curtain, the tablets above
  const ak = { x: 0, z: -d / 2 + 0.6 };
  kit.put(box(4.0, 0.3, 1.8), M.stone, ak.x, 0.15, ak.z + 0.3);
  kit.put(box(2.4, 3.0, 0.7), M.wood, ak.x, 1.8, ak.z);
  kit.put(box(1.8, 2.3, 0.05), M.curtain, ak.x, 1.75, ak.z + 0.37);
  kit.put(box(1.8, 0.12, 0.06), M.gold, ak.x, 2.9, ak.z + 0.38);
  for (const sx of [-0.32, 0.32]) { kit.put(box(0.55, 0.75, 0.08), M.tablet, ak.x + sx, 3.75, ak.z + 0.1); kit.put(new THREE.CylinderGeometry(0.275, 0.275, 0.08, 16, 1, false, -Math.PI / 2, Math.PI), M.tablet, ak.x + sx, 4.12, ak.z + 0.1, 0, Math.PI / 2, 0); }
  boxCol(ak.x, ak.z + 0.3, 4.0, 1.8);
  // the eternal light hanging in front of the ark
  kit.put(cyl(0.008, 0.008, 1.6, 4), M.gold, ak.x, H - 0.8, ak.z + 1.4);
  kit.put(cyl(0.12, 0.08, 0.2, 10), M.gold, ak.x, H - 1.7, ak.z + 1.4);
  kit.put(cyl(0.06, 0.06, 0.1, 8), M.lamp, ak.x, H - 1.85, ak.z + 1.4);
  const glow = new THREE.PointLight(0xff9a40, 1.2, 4, 2); glow.position.set(ak.x, H - 2.0, ak.z + 1.4); lights.add(glow);
  // the seven-branched menorah to the right of the ark
  const mn = { x: 3.0, z: -d / 2 + 0.9 };
  kit.put(cyl(0.22, 0.28, 0.12, 12), M.gold, mn.x, 0.36, mn.z); kit.put(cyl(0.035, 0.04, 1.2, 8), M.gold, mn.x, 0.9, mn.z);
  for (let i = 1; i <= 3; i++) {
    const r = i * 0.17;
    for (let k = 0; k <= 8; k++) { const a = Math.PI * k / 8; kit.put(box(0.03, 0.03, 0.03), M.gold, mn.x + Math.cos(a) * r, 1.5 - Math.sin(a) * r, mn.z); }
    for (const sx of [-1, 1]) kit.put(cyl(0.02, 0.02, 0.14, 6), M.gold, mn.x + sx * r, 1.57, mn.z);
  }
  kit.put(cyl(0.02, 0.02, 0.14, 6), M.gold, mn.x, 1.57, mn.z);
  boxCol(mn.x, mn.z, 0.6, 0.6);

  // ---- the bimah in the middle: a raised platform with a rail and a slanted reading table
  const bm = { x: 0, z: 0.6 };
  kit.put(box(3.0, 0.45, 2.4), M.wood, bm.x, 0.225, bm.z);
  for (const [sx, sz, len, rx] of [[0, -1.2, 3.0, 0], [0, 1.2, 1.0, 0], [-1.5, 0, 2.4, 1], [1.5, 0, 2.4, 1]]) {
    kit.put(rx ? box(0.06, 0.06, len) : box(len, 0.06, 0.06), M.dark, bm.x + sx, 1.4, bm.z + sz);
  }
  for (const [sx, sz] of [[-1.5, -1.2], [1.5, -1.2], [-1.5, 1.2], [1.5, 1.2], [-0.5, 1.2], [0.5, 1.2]]) kit.put(box(0.06, 0.95, 0.06), M.dark, bm.x + sx, 0.92, bm.z + sz);
  kit.put(box(1.1, 0.06, 0.7), M.curtain, bm.x, 1.42, bm.z - 0.2, 0, -0.25);
  kit.put(box(0.9, 0.95, 0.5), M.dark, bm.x, 0.92, bm.z - 0.2);
  boxCol(bm.x, bm.z, 3.1, 2.5);
  // ---- benches on both sides of the bimah, facing the ark
  for (const sx of [-1, 1]) for (let r = 0; r < 4; r++) {
    const x = sx * 5.0, z = -2.6 + r * 1.6;
    kit.put(box(3.2, 0.08, 0.45), M.wood, x, 0.45, z); kit.put(box(3.2, 0.5, 0.06), M.wood, x, 0.75, z + 0.24);
    for (const ex of [-1.5, 1.5]) kit.put(box(0.06, 0.45, 0.45), M.dark, x + ex, 0.22, z);
    boxCol(x, z + 0.05, 3.3, 0.6);
  }
  kit.put(box(1.4, 0.02, 5.4), M.carpet, 0, 0.01, 3.9);
  // ---- the women's gallery above the entrance (south wall), on two posts
  kit.put(box(w - 0.6, 0.25, 2.2), M.wood, 0, 3.0, d / 2 - 1.25);
  kit.put(box(w - 0.6, 0.9, 0.06), M.dark, 0, 3.55, d / 2 - 2.32);
  for (const sx of [-5.5, 5.5]) { kit.put(cyl(0.12, 0.12, 3.0, 8), M.stone, sx, 1.5, d / 2 - 2.3); boxCol(sx, d / 2 - 2.3, 0.4, 0.4); }
  // ---- the door and a small table with kippot (head coverings) for visitors
  kit.put(box(1.4, 2.4, 0.1), M.dark, 0, 1.2, d / 2 - 0.2);
  kit.put(box(0.9, 0.8, 0.45), M.wood, 2.0, 0.4, d / 2 - 0.6); boxCol(2.0, d / 2 - 0.6, 0.9, 0.45);
  for (let i = 0; i < 5; i++) kit.put(cyl(0.08, 0.08, 0.03, 10), i % 2 ? M.blue : M.dark, 1.75 + i * 0.12, 0.83 + (i % 2) * 0.02, d / 2 - 0.6);
  // a framed sign by the door, in Norwegian
  add(new THREE.Mesh(new THREE.PlaneGeometry(0.8, 0.55), new THREE.MeshStandardMaterial({ map: canvasTex(128, (ctx, cw, ch) => {
    ctx.fillStyle = '#f4efe2'; ctx.fillRect(0, 0, cw, ch); ctx.strokeStyle = '#6a5a3a'; ctx.lineWidth = 8; ctx.strokeRect(0, 0, cw, ch);
    ctx.fillStyle = '#2a2a2a'; ctx.textAlign = 'center'; ctx.font = 'bold 22px Georgia, serif'; ctx.fillText('Velkommen', cw / 2, 40);
    ctx.font = '15px Georgia, serif'; ['Besøkende kan låne', 'en kippa ved døra.', 'Vis respekt for dem', 'som ber.'].forEach((t, i) => ctx.fillText(t, cw / 2, 60 + i * 18));
  }, { w: 186 }) })), -1.6, 1.6, d / 2 - 0.17, Math.PI);

  room.spot('syn_aron', ak.x, ak.z + 2.2, 1.3, 'Det hellige skapet');
  room.spot('syn_ner', ak.x - 2.4, ak.z + 2.0, 1.2, 'Lampen som alltid lyser');
  room.spot('syn_menora', mn.x + 0.3, mn.z + 1.5, 1.2, 'Lysestaken med sju armer');
  room.spot('syn_stjerne', -w / 2 + 1.8, 0, 1.4, 'Det runde vinduet');
  room.spot('syn_bimah', bm.x, bm.z + 2.0, 1.3, 'Plattformen i midten');
  room.spot('syn_utgang', 0, d / 2 - 1.0, 1.2, 'Gå ut av synagogen');
  room.at = { rabbi: [1.3, 2.3], noa: [1.2, 3.6], hedda: [-1.4, 3.8], a: [2.4, 3.2], b: [-2.6, 3.0], c: [3.0, 4.6] };
  room.spawn = { ...room.world(0, d / 2 - 1.6), yaw: 0 };

  batch.flush(group, false);
  group.traverse(o => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = false; } });
  return room;
}
