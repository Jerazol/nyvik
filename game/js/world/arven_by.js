// Naturfag 10. trinn, akt 2 – Arven: what the act adds to today's Nyvik. Oldemor Gudrun's greenhouse
// west of her house (the door spot «drivhus» leads into the room in world/arven_rooms.js), Tiril's
// rabbit hutch with a small run by the bicycle workshop (spot «kaninbur»), and the library with its
// exhibition banner (world/bibliotek.js). Everything is batched: a few draw calls in all.
import * as THREE from 'three';
import { Batcher, Kit, box, cyl, prism } from './kit.js';
import { build as buildLibrary } from './bibliotek.js';

export const GREENHOUSE = { x: -29.5, z: 19.5, w: 4.2, d: 3.2 };   // long side along x, the door at the east end (+x)
export const HUTCH = { x: 21.0, z: 1.6, rot: Math.atan2(-21, -1.6) };   // the run faces the square

const std = o => new THREE.MeshStandardMaterial({ roughness: 0.85, ...o });

export function build(G) {
  const { scene, village, world, preset } = G;
  buildLibrary(G);
  const batch = new Batcher(), kit = new Kit(batch);
  const ground = (x, z) => world.groundAt(x, z);
  // few materials on purpose: every material is one draw call for both buildings together
  const M = {
    frame: std({ color: 0xf2f2ee }), glass: std({ color: 0xcfe6e4, roughness: 0.15, metalness: 0.1, transparent: true, opacity: 0.38, depthWrite: false }),
    leaf: std({ color: 0x5a9a3a }), wood: std({ color: 0x8a6a48 }), dark: std({ color: 0x3a2e22 }),
  };
  M.soil = M.dark; M.mesh = M.glass; M.roof = M.dark; M.brown = M.wood; M.white = M.frame; M.straw = M.wood;

  // ---- the greenhouse: a white frame, glass walls, a glass gable roof, green rows inside
  { const h = GREENHOUSE, y = ground(h.x, h.z), W = h.w, D = h.d, H = 2.0, R = 0.9;
    world.addClear(h.x, h.z, 4.5);
    kit.push(h.x, y, h.z);
    kit.put(box(W + 0.2, 0.16, D + 0.2), M.dark, 0, 0.08, 0);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) kit.put(box(0.08, H, 0.08), M.frame, sx * W / 2, H / 2, sz * D / 2);
    for (const x of [-W / 6, W / 6]) for (const sz of [-1, 1]) kit.put(box(0.05, H, 0.05), M.frame, x * 2, H / 2, sz * D / 2);
    for (const sz of [-1, 1]) kit.put(box(W, 0.08, 0.08), M.frame, 0, H, sz * D / 2);
    for (const sx of [-1, 1]) kit.put(box(0.08, 0.08, D), M.frame, sx * W / 2, H, 0);
    // the ridge and the roof planes (along x, sloping down towards ±z)
    kit.put(box(W + 0.1, 0.08, 0.08), M.frame, 0, H + R, 0);
    const slope = Math.atan2(R, D / 2), len = Math.hypot(R, D / 2);
    for (const sz of [-1, 1]) kit.put(box(W, 0.03, len), M.glass, 0, H + R / 2, sz * D / 4, 0, sz * slope);
    // the walls (the door, local +x end, is an open frame)
    for (const sz of [-1, 1]) kit.put(box(W, H, 0.03), M.glass, 0, H / 2, sz * D / 2);
    kit.put(box(0.03, H, D), M.glass, -W / 2, H / 2, 0);
    kit.put(prism(D, R, 0.03), M.glass, -W / 2, H, 0, Math.PI / 2);
    kit.put(prism(D, R, 0.03), M.glass, W / 2, H, 0, Math.PI / 2);
    for (const sz of [-1, 1]) kit.put(box(0.03, H, D * 0.3), M.glass, W / 2, H / 2, sz * D * 0.35);
    // the rows of peas and flowers seen through the glass
    for (const sz of [-1, 1]) {
      kit.put(box(W - 0.6, 0.5, 0.7), M.wood, -0.1, 0.25, sz * 0.95);
      kit.put(box(W - 0.7, 0.06, 0.6), M.soil, -0.1, 0.52, sz * 0.95);
      for (let i = 0; i < 6; i++) kit.put(cyl(0.12, 0.2, 0.7 + (i % 3) * 0.12, 5), M.leaf, -1.5 + i * 0.56, 0.9, sz * 0.95);
    }
    kit.pop();
    world.addBoxCollider(h.x, h.z, W, D, 0);
    const door = { x: h.x + W / 2 + 0.9, z: h.z };
    village.spots.drivhus = { id: 'drivhus', x: door.x, z: door.z, r: 2.2, label: 'Drivhuset til oldemor Gudrun' };
  }

  // ---- Tiril's rabbit hutch: a wooden house on legs and a fenced run with two rabbits
  { const h = HUTCH, y = ground(h.x, h.z);
    kit.push(h.x, y, h.z, h.rot);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) kit.put(box(0.07, 0.5, 0.07), M.wood, sx * 0.7, 0.25, sz * 0.35);
    kit.put(box(1.5, 0.7, 0.8), M.wood, 0, 0.85, 0);
    kit.put(box(0.9, 0.5, 0.02), M.mesh, 0.25, 0.85, 0.41);
    kit.put(box(1.7, 0.06, 1.0), M.roof, 0, 1.25, 0, 0, 0.12);
    kit.put(box(1.4, 0.05, 0.6), M.straw, 0, 0.52, 0.05);
    // the run in front (open top), with four rails
    for (const sx of [-1, 1]) for (const sz of [0.45, 2.0]) kit.put(box(0.05, 0.6, 0.05), M.wood, sx * 0.9, 0.3, sz);
    for (const sx of [-1, 1]) kit.put(box(0.03, 0.55, 1.55), M.mesh, sx * 0.9, 0.3, 1.22);
    kit.put(box(1.8, 0.55, 0.03), M.mesh, 0, 0.3, 2.0);
    // two rabbits: Mokka (brown) and Pepper (brown)
    for (const [x, z, r] of [[-0.35, 1.2, 0.6], [0.4, 1.55, -0.9]]) {
      kit.push(x, 0, z, r);
      kit.put(new THREE.SphereGeometry(0.13, 8, 6), M.brown, 0, 0.11, 0, 0, 0, 0, 1, 0.8, 1.35);
      kit.put(new THREE.SphereGeometry(0.075, 8, 6), M.brown, 0, 0.2, 0.15);
      for (const ex of [-0.03, 0.03]) kit.put(new THREE.SphereGeometry(0.025, 5, 4), M.brown, ex, 0.3, 0.13, 0, 0, 0, 1, 3.2, 1);
      kit.put(new THREE.SphereGeometry(0.035, 5, 4), M.white, 0, 0.13, -0.17);
      kit.pop();
    }
    kit.pop();
    world.addCollider(h.x, h.z, 0.9);
    const c = Math.cos(h.rot), s = Math.sin(h.rot);
    // the spot is in front of the run (local +z)
    const sp = { x: h.x + 2.8 * s, z: h.z + 2.8 * c };
    world.addCollider(h.x + 1.2 * s, h.z + 1.2 * c, 0.9);
    village.spots.kaninbur = { id: 'kaninbur', x: sp.x, z: sp.z, r: 2.4, label: 'Kaninburet til Tiril' };
  }

  batch.flush(scene, preset.shadows);
  if (village.spots.skole) village.spots.skole.label = 'Naturfagrommet på skolen';
}
