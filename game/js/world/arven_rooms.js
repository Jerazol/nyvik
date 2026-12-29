// Naturfag 10. trinn, akt 2 – Arven: oldemor Gudrun's greenhouse, inside (q2 and q3). Built far away on a
// raised floor the first time it is entered (same room interface as world/nat_rooms.js).
// Glass walls in a white frame, a gravel floor, pea plants in pots on the benches along the north wall
// (yellow peas on the left, green on the right, the offspring in the middle), snapdragons in red,
// white and pink on the south bench, and Gudrun's potting table with the seed tins in the middle.
// Spots: ertebenk (the potting table), lovemunn (the snapdragon bench), dh_utgang (the door, east end).
import * as THREE from 'three';
import { Batcher, Kit, box, cyl } from './kit.js';
import { canvasTex } from './terrain.js';

const FLOOR = 200, ORIGIN = { drivhus: [260, -560] }, SIZE = { drivhus: [9, 6.4] }, HEIGHT = 3.0;
const std = o => new THREE.MeshStandardMaterial({ roughness: 0.8, ...o });

export function buildInterior(G, name) {
  const { world } = G;
  const [ox, oz] = ORIGIN[name], [w, d] = SIZE[name], H = HEIGHT;
  const group = new THREE.Group(); group.position.set(ox, FLOOR, oz); G.scene.add(group);
  const batch = new Batcher(), kit = new Kit(batch);
  const room = { name, group, spots: {}, origin: [ox, oz], height: H + 1.1 };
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

  const M = {
    gravel: std({ map: canvasTex(128, (ctx, cw, ch) => {
      ctx.fillStyle = '#b8ac98'; ctx.fillRect(0, 0, cw, ch);
      for (let i = 0; i < 900; i++) { ctx.fillStyle = ['#a89a84', '#c8bca8', '#8a7e6a'][i % 3]; ctx.fillRect((i * 53) % cw, (i * 97) % ch, 2 + i % 3, 2); }
    }, { repeat: 4 }) }),
    frame: std({ color: 0xf4f4f0 }),
    // frosted glass: light and a little green, so the room reads as a greenhouse without a sky behind it
    glass: new THREE.MeshStandardMaterial({ color: 0xdcefe8, emissive: 0xcfe8de, emissiveIntensity: 0.55, roughness: 0.3 }),
    wood: std({ color: 0x9a7a52 }), top: std({ color: 0x7a5a3a }), soil: std({ color: 0x4a3426 }),
    pot: std({ color: 0xb0603e }), stem: std({ color: 0x5a9a3a }), leaf: std({ color: 0x6aaa48 }),
    yellow: std({ color: 0xe8cc40 }), green: std({ color: 0x5a9a30 }), pod: std({ color: 0x8ac05a }),
    red: std({ color: 0xc8303a }), white: std({ color: 0xf6f4ee }), pink: std({ color: 0xf090b0 }),
    tin: std({ color: 0xa8aeb4, metalness: 0.6, roughness: 0.35 }), dark: std({ color: 0x2a2a2e }),
  };

  // ---- shell: gravel floor, glass walls and roof in a white frame, the door at the east end
  kit.put(box(w, 0.2, d), M.gravel, 0, -0.1, 0);
  for (const s of [-1, 1]) {
    kit.put(box(w, H, 0.1), M.glass, 0, H / 2, s * d / 2);
    kit.put(box(0.1, H, d), M.glass, s * w / 2, H / 2, 0);
    boxCol(0, s * d / 2, w, 0.5); boxCol(s * w / 2, 0, 0.5, d);
    for (let x = -w / 2; x <= w / 2 + 0.01; x += w / 6) kit.put(box(0.07, H, 0.07), M.frame, x, H / 2, s * (d / 2 - 0.06));
    for (let z = -d / 2; z <= d / 2 + 0.01; z += d / 4) kit.put(box(0.07, H, 0.07), M.frame, s * (w / 2 - 0.06), H / 2, z);
    kit.put(box(w, 0.07, 0.07), M.frame, 0, H, s * (d / 2 - 0.06));
    kit.put(box(w, 0.07, 0.07), M.frame, 0, 1.0, s * (d / 2 - 0.06));
  }
  // the roof: two glass planes up to a ridge along x
  const R = 1.1, slope = Math.atan2(R, d / 2), len = Math.hypot(R, d / 2);
  for (const s of [-1, 1]) {
    kit.put(box(w, 0.05, len), M.glass, 0, H + R / 2, s * d / 4, 0, s * slope);
    for (let x = -w / 2; x <= w / 2 + 0.01; x += w / 6) kit.put(box(0.06, 0.06, len), M.frame, x, H + R / 2 - 0.04, s * d / 4, 0, s * slope);
  }
  kit.put(box(w, 0.1, 0.1), M.frame, 0, H + R, 0);
  for (const s of [-1, 1]) {        // the gables
    const g = new THREE.Shape(); g.moveTo(-d / 2, 0); g.lineTo(d / 2, 0); g.lineTo(0, R); g.lineTo(-d / 2, 0);
    kit.put(new THREE.ShapeGeometry(g), M.glass, s * (w / 2 - 0.02), H, 0, s * Math.PI / 2 * -1);
    kit.put(new THREE.ShapeGeometry(g), M.glass, s * (w / 2 - 0.04), H, 0, s * Math.PI / 2);
  }
  kit.put(box(0.06, 2.1, 1.0), M.dark, w / 2 - 0.08, 1.05, 0);              // the door

  // ---- a bench along the north wall with pea plants: yellow (left), green (right), offspring (middle)
  const pea = (x, z, colours) => {
    kit.put(cyl(0.16, 0.12, 0.24, 8), M.pot, x, 0.92, z);
    kit.put(cyl(0.15, 0.15, 0.03, 8), M.soil, x, 1.04, z);
    kit.put(cyl(0.012, 0.012, 0.9, 4), M.wood, x + 0.06, 1.48, z);            // the cane
    kit.put(cyl(0.02, 0.025, 0.7, 4), M.stem, x, 1.38, z);
    for (let i = 0; i < 4; i++) kit.put(new THREE.SphereGeometry(0.08, 6, 4), M.leaf, x + (i % 2 ? 0.09 : -0.09), 1.18 + i * 0.16, z, i, 0, 0, 1.2, 0.5, 0.8);
    colours.forEach((c, i) => {
      kit.put(new THREE.SphereGeometry(0.05, 6, 4), M.pod, x + (i % 2 ? -0.1 : 0.1), 1.3 + i * 0.14, z + 0.05, 0, 0, 0.5, 2.4, 0.9, 0.9);
      kit.put(new THREE.SphereGeometry(0.03, 6, 4), c, x + (i % 2 ? -0.1 : 0.1), 1.3 + i * 0.14, z + 0.1);
    });
  };
  kit.put(box(w - 1.6, 0.8, 0.8), M.wood, -0.4, 0.4, -d / 2 + 0.7);
  kit.put(box(w - 1.5, 0.05, 0.86), M.top, -0.4, 0.82, -d / 2 + 0.7);
  boxCol(-0.4, -d / 2 + 0.7, w - 1.5, 0.9);
  for (let i = 0; i < 9; i++) {
    const x = -3.8 + i * 0.85, z = -d / 2 + 0.7;
    pea(x, z, i < 3 ? [M.yellow, M.yellow, M.yellow] : i > 5 ? [M.green, M.green, M.green] : [M.yellow, M.green, M.yellow]);
  }
  // little signs on the pots: P (parents) and F1/F2 (offspring)
  const sign = (text, x, z) => {
    const t = canvasTex(64, (ctx, cw, ch) => { ctx.fillStyle = '#fbf8ef'; ctx.fillRect(0, 0, cw, ch); ctx.fillStyle = '#1d2433'; ctx.font = 'bold 40px system-ui, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, cw / 2, ch / 2 + 2); }, { w: 128 });
    const m = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.2), new THREE.MeshStandardMaterial({ map: t }));
    m.position.set(x, 1.1, z); m.rotation.x = -0.4; group.add(m);
  };
  sign('Gule', -3.0, -d / 2 + 1.12); sign('Avkom', -0.4, -d / 2 + 1.12); sign('Grønne', 2.2, -d / 2 + 1.12);

  // ---- the snapdragon bench along the south wall: red, white, and the pink offspring
  kit.put(box(w - 3.2, 0.7, 0.7), M.wood, -1.2, 0.35, d / 2 - 0.65);
  kit.put(box(w - 3.1, 0.05, 0.76), M.top, -1.2, 0.72, d / 2 - 0.65);
  boxCol(-1.2, d / 2 - 0.65, w - 3.1, 0.8);
  for (let i = 0; i < 10; i++) {
    const x = -3.9 + i * 0.6, z = d / 2 - 0.65, c = i < 3 ? M.red : i > 6 ? M.white : M.pink;
    kit.put(cyl(0.13, 0.1, 0.2, 7), M.pot, x, 0.84, z);
    kit.put(cyl(0.015, 0.02, 0.6, 4), M.stem, x, 1.2, z);
    for (let k = 0; k < 4; k++) kit.put(new THREE.SphereGeometry(0.05, 6, 4), c, x + (k % 2 ? 0.04 : -0.04), 1.28 + k * 0.08, z - 0.03);
    kit.put(new THREE.SphereGeometry(0.07, 5, 4), M.leaf, x, 1.0, z, i, 0, 0, 1.4, 0.4, 0.9);
  }

  // ---- Gudrun's potting table in the middle, with seed tins and a bowl of peas
  kit.put(box(1.6, 0.06, 0.9), M.top, -0.6, 0.86, 0.1);
  for (const sx of [-0.72, 0.72]) for (const sz of [-0.38, 0.38]) kit.put(box(0.06, 0.84, 0.06), M.wood, -0.6 + sx, 0.42, 0.1 + sz);
  boxCol(-0.6, 0.1, 1.7, 1.0);
  for (const [x, z] of [[-1.15, -0.15], [-0.95, -0.15], [-0.75, -0.15]]) kit.put(cyl(0.08, 0.08, 0.16, 10), M.tin, x, 0.97, z);
  kit.put(cyl(0.2, 0.12, 0.1, 12), M.white, -0.2, 0.94, 0.25);
  for (let i = 0; i < 14; i++) kit.put(new THREE.SphereGeometry(0.03, 5, 4), i % 4 === 3 ? M.green : M.yellow, -0.2 + Math.cos(i * 2.4) * 0.1 * (i % 3) / 2, 1.0, 0.25 + Math.sin(i * 2.4) * 0.1 * (i % 3) / 2);

  const lights = new THREE.Group(); group.add(lights);
  lights.add(new THREE.HemisphereLight(0xfffcf0, 0x8a8a70, 2.0));
  const dl = new THREE.DirectionalLight(0xfff4e0, 1.3); dl.position.set(-3, H + 3, 2); dl.target.position.set(0, 0, 0); lights.add(dl, dl.target);

  room.spot('ertebenk', -0.6, 1.2, 1.6, 'Plantebordet');
  room.spot('lovemunn', 1.0, d / 2 - 1.5, 1.5, 'Løvemunnene');
  room.spot('dh_utgang', w / 2 - 0.9, 0, 1.2, 'Gå ut av drivhuset');
  room.at = { gudrun: [0.5, -0.4], tiril: [-2.6, 0.6], kaja: [1.8, 1.0] };
  room.spawn = { ...room.world(w / 2 - 1.2, 0), yaw: Math.PI / 2 };

  batch.flush(group, false);
  group.traverse(o => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = false; } });
  return room;
}
