// Norsk 8. trinn: Nyvik bibliotek inside, half closed for renovation (docs/norsk-plan.md, Akt 1). The
// writing club meets in the part that is open. Loaded only when first entered (act.rooms).
//   south: the door, Ragna's counter and the returns trolley; west: shelves and the reading corner;
//   north: the stage corner with chairs; east: plastic sheets, a ladder and paint (the renovation),
//   and the door to the archive in the north-east corner.
// Spots: skranke, tralla, lesekrok, scene, arkiv, ut_bibliotek. room.at: where people stand.
// room.lykta(on): the old box with the manuscript «Lykta» on the archive shelf (shown at the end of Akt 1).
// Same room interface as world/nat_rooms.js (built far away on a raised floor; G.enterInterior).
import * as THREE from 'three';
import { Batcher, Kit, box, cyl } from './kit.js';
import { canvasTex } from './terrain.js';

const FLOOR = 200, ORIGIN = { bibliotek: [460, -560] }, SIZE = { bibliotek: [16, 12] }, HEIGHT = 3.4;
const std = o => new THREE.MeshStandardMaterial({ roughness: 0.82, ...o });

function signMesh(w, h, draw, px = 512) {
  const tex = canvasTex(Math.round(px * h / w), draw, { w: px });
  return new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9 }));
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
  const col = (lx, lz, bw, bd) => world.addBoxCollider(ox + lx, oz + lz, bw, bd, 0);
  const add = (mesh, x, y, z, ry = 0) => { mesh.position.set(x, y, z); mesh.rotation.y = ry; group.add(mesh); return mesh; };

  const M = {
    floor: std({ color: 0xa88a62, roughness: 0.6 }), wall: std({ color: 0xf0ead8 }), accent: std({ color: 0x3a5a7a }), ceiling: std({ color: 0xf6f2e8 }),
    wood: std({ color: 0x8a6a44 }), dark: std({ color: 0x2e2a28 }), sofa: std({ color: 0x5a7a5a }), rug: std({ color: 0xb8553d }), bean: std({ color: 0xd8a040 }),
    plastic: new THREE.MeshStandardMaterial({ color: 0xe8eef0, transparent: true, opacity: 0.55, roughness: 0.3 }),
    metal: std({ color: 0x9aa0a6, metalness: 0.5, roughness: 0.4 }), paint: std({ color: 0xf4f4f0 }), card: std({ color: 0xc8a060 }),
    panel: new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfff4e4, emissiveIntensity: 0.9 }),
    books: [0x8a3a2a, 0x2a4a7a, 0x3a6a3a, 0xc8a040, 0x5a3a6a, 0xd8d0c0].map(c => std({ color: c })),
  };

  // ---- shell, the door in the south wall
  kit.put(box(w, 0.2, d), M.floor, 0, -0.1, 0);
  kit.put(box(w, 0.3, d), M.ceiling, 0, H, 0);
  for (const [x, z] of [[-4, -2.5], [4, -2.5], [-4, 2.5], [4, 2.5]]) kit.put(box(2.0, 0.04, 0.6), M.panel, x, H - 0.17, z);
  for (const s of [-1, 1]) {
    kit.put(box(w, H, 0.3), M.wall, 0, H / 2, s * d / 2);
    kit.put(box(0.3, H, d), M.wall, s * w / 2, H / 2, 0);
    col(0, s * d / 2, w, 0.6); col(s * w / 2, 0, 0.6, d);
  }
  kit.put(box(w - 0.4, 0.9, 0.05), M.accent, 0, 0.45, -d / 2 + 0.17);          // a blue dado on the north wall
  kit.put(box(1.2, 2.3, 0.1), M.dark, 0, 1.15, d / 2 - 0.2);                     // the door
  const lights = new THREE.Group(); group.add(lights);
  lights.add(new THREE.HemisphereLight(0xfff8ec, 0x6a5a4a, 1.6));
  const pl = new THREE.PointLight(0xfff0dc, 10, w * 1.3, 1.6); pl.position.set(-1, H - 0.8, 0); lights.add(pl);

  // ---- shelves with books: along the west wall and two free-standing rows
  const shelf = (x, z, len, ry, rows = 5) => {
    kit.push(x, 0, z, ry);
    kit.put(box(len, 2.0, 0.45), M.wood, 0, 1.0, 0);
    for (let r = 0; r < rows; r++) for (let k = 0; k < Math.floor(len / 0.24); k++) {
      if ((k * 7 + r * 3) % 11 === 0) continue;                                  // a gap now and then
      kit.put(box(0.07 + (k % 3) * 0.025, 0.3 + (k % 2) * 0.04, 0.3), M.books[(k + r * 2) % 6], -len / 2 + 0.16 + k * 0.24, 0.27 + r * 0.38, 0.1);
    }
    kit.pop();
  };
  shelf(-w / 2 + 0.4, -1.4, 6.5, Math.PI / 2); col(-w / 2 + 0.4, -1.4, 0.6, 6.6);
  shelf(-3.6, -1.9, 3.2, 0); col(-3.6, -1.9, 3.3, 0.6);
  shelf(-3.6, 0.6, 3.2, Math.PI); col(-3.6, 0.6, 3.3, 0.6);

  // ---- the reading corner (south-west): rug, sofa, two beanbags, a low table
  kit.put(box(3.4, 0.02, 2.6), M.rug, -5.2, 0.01, 3.6);
  kit.put(box(2.4, 0.45, 0.8), M.sofa, -5.6, 0.23, 5.3); kit.put(box(2.4, 0.6, 0.2), M.sofa, -5.6, 0.7, 5.62);
  col(-5.6, 5.3, 2.5, 0.9);
  kit.put(new THREE.SphereGeometry(0.42, 10, 8), M.bean, -6.6, 0.3, 3.0, 0, 0, 0, 1, 0.65, 1);
  kit.put(new THREE.SphereGeometry(0.42, 10, 8), M.bean, -3.8, 0.3, 2.8, 0, 0, 0, 1, 0.65, 1);
  kit.put(box(1.0, 0.35, 0.6), M.wood, -5.2, 0.18, 3.9); col(-5.2, 3.9, 1.1, 0.7);
  kit.put(box(0.3, 0.04, 0.22), M.books[1], -5.3, 0.38, 3.9); kit.put(box(0.28, 0.04, 0.2), M.books[3], -5.0, 0.42, 3.85);
  room.spot('lesekrok', -4.6, 3.0, 1.6, 'Lesekroken');

  // ---- Ragna's counter by the door, the returns trolley in front of it
  kit.put(box(2.6, 1.05, 0.7), M.wood, 4.2, 0.53, 3.6); kit.put(box(2.7, 0.05, 0.8), M.dark, 4.2, 1.08, 3.6);
  kit.put(box(0.5, 0.35, 0.05), M.dark, 4.6, 1.3, 3.5);                         // a screen
  col(4.2, 3.6, 2.7, 0.8);
  room.spot('skranke', 4.2, 2.4, 1.6, 'Skranken');
  kit.push(1.8, 0, 1.6, 0.3);
  kit.put(box(1.1, 0.04, 0.5), M.metal, 0, 0.35, 0); kit.put(box(1.1, 0.04, 0.5), M.metal, 0, 0.8, 0);
  for (const sx of [-0.52, 0.52]) for (const sz of [-0.22, 0.22]) kit.put(cyl(0.015, 0.015, 0.9, 5), M.metal, sx, 0.45, sz);
  for (let k = 0; k < 8; k++) kit.put(box(0.06 + (k % 2) * 0.03, 0.28, 0.22), M.books[k % 6], -0.4 + k * 0.11, 0.52 + (k > 3 ? 0.45 : 0), 0);
  kit.pop(); col(1.8, 1.6, 1.0, 0.7);
  room.spot('tralla', 1.4, 2.6, 1.5, 'Innleveringstralla');

  // ---- the stage corner (north): a low platform, a microphone stand, chairs facing it
  kit.put(box(3.4, 0.2, 1.8), M.wood, -0.6, 0.1, -4.8);
  kit.put(cyl(0.02, 0.02, 1.4, 6), M.dark, -0.6, 0.9, -4.5); kit.put(new THREE.SphereGeometry(0.05, 8, 6), M.dark, -0.6, 1.62, -4.5);
  for (let i = 0; i < 6; i++) {
    const x = -2.4 + (i % 3) * 1.2 + (i >= 3 ? 0.6 : 0), z = -2.6 + (i >= 3 ? 1.0 : 0);
    kit.push(x, 0, z, 0);
    kit.put(box(0.45, 0.05, 0.45), M.accent, 0, 0.45, 0); kit.put(box(0.45, 0.45, 0.05), M.accent, 0, 0.7, 0.2);
    for (const sx of [-0.2, 0.2]) for (const sz of [-0.2, 0.2]) kit.put(cyl(0.015, 0.015, 0.45, 4), M.metal, sx, 0.22, sz);
    kit.pop();
  }
  const banner = signMesh(3.2, 0.55, (ctx, cw, ch) => {
    ctx.fillStyle = '#3a5a7a'; ctx.fillRect(0, 0, cw, ch); ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = 'bold 40px system-ui, sans-serif'; ctx.fillText('SKRIVEKLUBBEN', cw / 2, ch / 2 + 2);
  });
  add(banner, -0.6, 2.55, -d / 2 + 0.17);
  room.spot('scene', -0.6, -3.4, 1.7, 'Scenehjørnet');

  // ---- the renovation (east): plastic sheets over a shelf, a ladder, paint buckets, a notice
  shelf(w / 2 - 0.4, -0.5, 5, -Math.PI / 2, 4); col(w / 2 - 0.4, -0.5, 0.6, 5.1);
  kit.put(box(0.06, 2.3, 5.4), M.plastic, w / 2 - 0.75, 1.15, -0.5);
  kit.push(5.6, 0, 1.3, 0.5);
  for (const sx of [-0.22, 0.22]) kit.put(box(0.05, 2.2, 0.05), M.metal, sx, 1.1, 0, 0, 0.12);
  for (let k = 0; k < 6; k++) kit.put(box(0.44, 0.03, 0.05), M.metal, 0, 0.3 + k * 0.33, 0);
  kit.pop(); col(5.6, 1.3, 0.7, 0.6);
  for (const [x, z] of [[6.4, 2.2], [6.0, 2.6], [6.6, 2.7]]) { kit.put(cyl(0.14, 0.13, 0.28, 10), M.paint, x, 0.14, z); kit.put(cyl(0.145, 0.145, 0.02, 10), M.accent, x, 0.29, z); }
  const notice = signMesh(1.2, 0.6, (ctx, cw, ch) => {
    ctx.fillStyle = '#f4d040'; ctx.fillRect(0, 0, cw, ch); ctx.fillStyle = '#1a1a1a'; ctx.textAlign = 'center';
    ctx.font = 'bold 44px system-ui, sans-serif'; ctx.fillText('MÅLING PÅGÅR', cw / 2, ch * 0.42);
    ctx.font = '30px system-ui, sans-serif'; ctx.fillText('Ikkje gå bak plasten', cw / 2, ch * 0.78);
  });
  add(notice, w / 2 - 0.82, 1.6, 2.8, -Math.PI / 2);

  // ---- the archive door (north-east corner) and the old box with «Lykta»
  kit.put(box(1.0, 2.2, 0.08), M.wood, 5.8, 1.1, -d / 2 + 0.2);
  kit.put(new THREE.SphereGeometry(0.04, 6, 5), M.metal, 5.45, 1.05, -d / 2 + 0.27);
  const arch = signMesh(0.8, 0.22, (ctx, cw, ch) => { ctx.fillStyle = '#fbf8ef'; ctx.fillRect(0, 0, cw, ch); ctx.fillStyle = '#2a2a2a'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = 'bold 40px system-ui, sans-serif'; ctx.fillText('ARKIV', cw / 2, ch / 2 + 2); }, 256);
  add(arch, 5.8, 2.4, -d / 2 + 0.25);
  for (const [x, y, z, ry] of [[4.3, 0.2, -5.2, 0.1], [4.35, 0.6, -5.15, -0.1], [3.7, 0.2, -5.3, 0.3]]) kit.put(box(0.55, 0.4, 0.4), M.card, x, y, z, ry);
  col(4.1, -5.2, 1.4, 0.7);
  room.spot('arkiv', 5.6, -4.6, 1.5, 'Arkivdøra');
  const lykta = new THREE.Group(); group.add(lykta); lykta.visible = false;
  {
    const old = std({ color: 0x6a4a2a, roughness: 0.9 }), paper = std({ color: 0xe8dcb8 });
    const bx = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.22, 0.36), old); bx.position.set(5.2, 1.3, -4.9); lykta.add(bx);
    const pages = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.05, 0.3), paper); pages.position.set(5.2, 1.44, -4.9); lykta.add(pages);
    const glow = new THREE.PointLight(0xffd890, 2.5, 3, 2); glow.position.set(5.2, 2.0, -4.6); lykta.add(glow);
    kit.put(box(0.9, 0.06, 0.45), M.wood, 5.2, 1.17, -4.9);                    // a small wall shelf it stands on
  }
  room.lykta = on => { lykta.visible = on; };

  room.spot('ut_bibliotek', 0, d / 2 - 1.0, 1.4, 'Gå ut av biblioteket');
  // where people stand (local x, z)
  room.at = {
    ragna: [3.6, 2.4], viken: [2.2, 3.8], lesekrok: [-5.6, 2.2], lesekrok2: [-3.6, 3.6], tralla: [2.6, 1.2], tralla2: [0.8, 1.0],
    scene: [-0.6, -4.7], publikum: [[-2.4, -2.6], [-1.2, -2.6], [0.0, -2.6], [-1.8, -1.6]], arkiv: [4.6, -4.2],
  };
  room.spawn = { ...room.world(0, d / 2 - 1.6), yaw: 0 };

  batch.flush(group, false);
  group.traverse(o => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = false; } });
  return room;
}
