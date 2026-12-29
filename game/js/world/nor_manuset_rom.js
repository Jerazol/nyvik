// Norsk 8. trinn, Akt 2 «Manuset»: the archive cellar under Nyvik bibliotek, where the writing club works
// while the library upstairs is being painted. Low ceiling, steel shelves with archive boxes, a long table
// with donated books, a work table under a lamp, and eight loose manuscript pages of «Lykta» scattered
// around the room. Loaded only when first entered (act.rooms).
// Spots: bokbord (the table of donated books), arbeidsbord (the work table), side1 … side8 (the pages,
// hidden with room.pages()), ut_arkiv (the stairs up). room.at: where people stand.
// room.pages(found): show the pages not yet found (found = array of page numbers 1–8).
// Same room interface as world/nor_rooms.js (built far away on a raised floor; G.enterInterior).
import * as THREE from 'three';
import { Batcher, Kit, box, cyl } from './kit.js';

const FLOOR = 200, ORIGIN = { arkiv: [620, -560] }, SIZE = { arkiv: [12, 9] }, HEIGHT = 3.3;
const std = o => new THREE.MeshStandardMaterial({ roughness: 0.85, ...o });
// where the eight pages lie (local x, y, z): under a shelf, on a box, by the stairs …
const PAGES = [[-4.6, 0.02, -3.2], [-1.8, 0.92, -3.7], [1.2, 0.02, -2.6], [4.8, 0.62, -3.4], [4.9, 0.02, 0.4], [3.0, 0.79, 2.0], [-4.9, 1.32, 1.2], [-2.2, 0.02, 2.9]];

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

  const M = {
    floor: std({ color: 0x7a7468, roughness: 0.95 }), wall: std({ color: 0xd8d0bc }), ceiling: std({ color: 0xe4ddcc }),
    steel: std({ color: 0x8a9096, metalness: 0.4, roughness: 0.5 }), card: std({ color: 0xb89060 }), card2: std({ color: 0x9a7a50 }),
    wood: std({ color: 0x8a6a44 }), dark: std({ color: 0x2e2a28 }), pipe: std({ color: 0x6a6a6a, metalness: 0.5, roughness: 0.4 }),
    paper: std({ color: 0xf0e6c8, roughness: 1 }), oldpaper: new THREE.MeshStandardMaterial({ color: 0xf4e4b0, emissive: 0x6a5020, emissiveIntensity: 0.5, roughness: 1 }),
    lamp: new THREE.MeshStandardMaterial({ color: 0xfff4d8, emissive: 0xffe0a0, emissiveIntensity: 1.6 }),
    books: [0x8a3a2a, 0x2a4a7a, 0x3a6a3a, 0xc8a040, 0x5a3a6a, 0xd8d0c0].map(c => std({ color: c })),
  };

  // ---- shell: concrete walls, pipes under the ceiling, the stairs up in the south-west corner
  kit.put(box(w, 0.2, d), M.floor, 0, -0.1, 0);
  kit.put(box(w, 0.3, d), M.ceiling, 0, H, 0);
  for (const s of [-1, 1]) {
    kit.put(box(w, H, 0.3), M.wall, 0, H / 2, s * d / 2);
    kit.put(box(0.3, H, d), M.wall, s * w / 2, H / 2, 0);
    col(0, s * d / 2, w, 0.6); col(s * w / 2, 0, 0.6, d);
  }
  for (const z of [-2.8, 1.8]) kit.put(cyl(0.07, 0.07, w - 0.6, 8), M.pipe, 0, H - 0.25, z, 0, 0, Math.PI / 2);
  for (let k = 0; k < 6; k++) kit.put(box(1.4, 0.18 + k * 0.18, 0.3), M.wood, -4.2, (0.18 + k * 0.18) / 2, d / 2 - 0.3 - (5 - k) * 0.3);   // steps up to the door
  kit.put(box(1.0, 1.6, 0.08), M.dark, -4.2, 1.08 + 0.8, d / 2 - 0.2);
  col(-4.2, d / 2 - 1.2, 1.5, 1.6);
  const lights = new THREE.Group(); group.add(lights);
  lights.add(new THREE.HemisphereLight(0xfff0dc, 0x5a5048, 1.3));
  for (const x of [-2.6, 2.6]) {
    kit.put(cyl(0.18, 0.22, 0.12, 10), M.lamp, x, H - 0.2, 0);
    const pl = new THREE.PointLight(0xffe8c8, 6, 8, 1.6); pl.position.set(x, H - 0.4, 0); lights.add(pl);
  }

  // ---- steel shelves with archive boxes along the north wall and the west wall
  const shelf = (x, z, ry, len) => {
    kit.push(x, 0, z, ry);
    for (const sx of [-len / 2, len / 2]) for (const sz of [-0.22, 0.22]) kit.put(box(0.05, 2.1, 0.05), M.steel, sx, 1.05, sz);
    for (let r = 0; r < 4; r++) {
      kit.put(box(len, 0.03, 0.5), M.steel, 0, 0.3 + r * 0.55, 0);
      for (let k = 0; k < Math.floor(len / 0.45); k++) kit.put(box(0.38, 0.3, 0.4), (k + r) % 3 ? M.card : M.card2, -len / 2 + 0.25 + k * 0.45, 0.47 + r * 0.55, 0);
    }
    kit.pop();
  };
  shelf(-3.0, -d / 2 + 0.5, 0, 3.4); shelf(2.2, -d / 2 + 0.5, 0, 3.4);
  col(-3.0, -d / 2 + 0.5, 3.5, 0.6); col(2.2, -d / 2 + 0.5, 3.5, 0.6);
  shelf(-w / 2 + 0.5, 1.0, Math.PI / 2, 2.6); col(-w / 2 + 0.5, 1.0, 0.6, 2.7);
  // loose boxes on the floor in the north-east corner
  for (const [x, y, z, ry] of [[4.8, 0.2, -3.4, 0.2], [4.9, 0.2, -2.8, -0.1], [4.8, 0.6, -3.3, 0.4], [3.9, 0.2, -3.6, 0.3]]) kit.put(box(0.55, 0.4, 0.45), M.card, x, y, z, ry);
  col(4.6, -3.2, 1.6, 1.1);

  // ---- the long table with donated books (Q1): ten books lying open, covers up
  kit.put(box(3.0, 0.06, 1.0), M.wood, -1.0, 0.76, 0.4);
  for (const sx of [-1.4, 1.4]) for (const sz of [-0.42, 0.42]) kit.put(box(0.06, 0.74, 0.06), M.wood, -1.0 + sx, 0.37, 0.4 + sz);
  for (let k = 0; k < 10; k++) {
    const x = -2.3 + (k % 5) * 0.62, z = 0.18 + Math.floor(k / 5) * 0.44;
    kit.put(box(0.36, 0.05 + (k % 3) * 0.02, 0.26), M.books[k % 6], x, 0.81 + (k % 3) * 0.01, z, (k % 4 - 1.5) * 0.12);
  }
  col(-1.0, 0.4, 3.2, 1.2);
  room.spot('bokbord', -1.0, 1.4, 1.6, 'Bordet med gamle bøker');

  // ---- the work table under a lamp in the south-east (Q2 and Q4), with a magnifier and a reading lamp
  kit.put(box(1.8, 0.06, 1.0), M.wood, 3.0, 0.76, 2.0);
  for (const sx of [-0.85, 0.85]) for (const sz of [-0.42, 0.42]) kit.put(box(0.06, 0.74, 0.06), M.wood, 3.0 + sx, 0.37, 2.0 + sz);
  kit.put(cyl(0.08, 0.1, 0.03, 10), M.dark, 3.6, 0.8, 1.8); kit.put(cyl(0.012, 0.012, 0.4, 5), M.dark, 3.6, 1.0, 1.8);
  kit.put(new THREE.ConeGeometry(0.14, 0.16, 10, 1, true), M.lamp, 3.6, 1.22, 1.8);
  const desk = new THREE.PointLight(0xffd8a0, 3, 3.5, 2); desk.position.set(3.6, 1.15, 1.8); lights.add(desk);
  col(3.0, 2.0, 2.0, 1.2);
  room.spot('arbeidsbord', 3.0, 0.8, 1.6, 'Arbeidsbordet');

  // ---- the eight pages (separate meshes, so they can be picked up one by one)
  const pageMeshes = PAGES.map(([x, y, z], i) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.4), M.oldpaper);
    m.rotation.x = -Math.PI / 2; m.rotation.z = i * 0.7; m.position.set(x, y + 0.01, z); group.add(m);
    room.spot('side' + (i + 1), x, z + (z < -2 ? 0.9 : z > 2.5 ? -0.8 : 0), 1.3, `Et løst ark (side ${i + 1}?)`);
    return m;
  });
  // the found pages lie in a neat stack on the work table
  const stack = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.02, 0.4), M.paper); stack.position.set(2.6, 0.8, 2.0); group.add(stack);
  room.pages = (found = []) => {
    pageMeshes.forEach((m, i) => { m.visible = !found.includes(i + 1); });
    stack.visible = found.length > 0; stack.scale.y = Math.max(1, found.length);
  };
  room.pages([]);

  room.spot('ut_arkiv', -4.2, d / 2 - 2.3, 1.3, 'Gå opp trappa og ut');
  // where people stand (local x, z)
  room.at = {
    ragna: [-3.0, 0.3], tiril: [1.3, 1.4], petter: [0.4, 2.4], bord: [3.0, 3.2], bord2: [1.6, 2.9], gudrun: [4.2, 3.2],
  };
  room.spawn = { ...room.world(-3.0, d / 2 - 2.6), yaw: 0 };

  batch.flush(group, false);
  group.traverse(o => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = false; } });
  return room;
}
