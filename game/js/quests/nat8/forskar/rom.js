// Shared by the quests of Forskarlaget: going in and out through the school door (the naturfag room,
// the gym and the school hall are all reached from it), where people stand, and the props this act adds
// to the naturfag room at runtime (the six hazards in q2, the four experiment kits in q5).
import * as THREE from 'three';

export const inRoom = (G, name) => G.inside() === name;

// people wait in a half-circle in front of the school door, facing the schoolyard
export function atSchool(G, ids) {
  const d = G.village.spots.skole; if (!d) return;
  const a = Math.atan2(-d.x, -d.z), fx = Math.sin(a), fz = Math.cos(a), sx = Math.cos(a), sz = -Math.sin(a);
  ids.forEach((id, i) => {
    const k = i - (ids.length - 1) / 2, out = 2.2 + Math.abs(k) * 0.5;
    const x = d.x + fx * out + sx * k * 1.5, z = d.z + fz * out + sz * k * 1.5;
    G.cast.get(id).place(x, z, a + k * 0.15);       // facing the schoolyard, slightly towards each other
  });
}
export function hide(G, ids) { for (const id of ids) G.cast.get(id).show(false); }

// people in a room: spots = { id: [lx, lz, faceX, faceZ] } (local coordinates)
export function placeIn(G, name, spots) {
  const room = G.rooms[name];
  for (const [id, [x, z, fx = 0, fz = 0]] of Object.entries(spots)) room.place(id, x, z, fx, fz);
}

// into a room through the school door; then() places people, props and the board
export async function goIn(G, name, { fade, then } = {}) {
  const enter = async () => { await G.enterInterior(name); await then?.(G.rooms[name]); };
  if (fade) await G.ui.fade(fade, enter); else await enter();
}
export function goOut(G, people = []) {
  const d = G.village.spots.skole;
  G.exitInterior({ x: d.x, z: d.z, yaw: Math.atan2(d.x, d.z) });
  if (people.length) atSchool(G, people);
}
// the player stands just inside the door, facing into the room
export function faceRoom(G, name) {
  const s = G.rooms[name].spawn; G.player.place(s.x, s.z, s.yaw ?? 0);
}

// ---------------------------------------------------------------- props in the naturfag room
const std = o => new THREE.MeshStandardMaterial({ roughness: 0.8, ...o });
const mesh = (geo, mat, x, y, z, ry = 0) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.rotation.y = ry; return m; };

// The six hazards of q2 (local coordinates in the room). Each id → the meshes that go away when found
// (the bottle instead gets a label). Built once; found() hides what was fixed.
export const HAZARDS = {
  fare_flaske: { spot: [-2.2, 0.35] },
  fare_haar:   { spot: [-1.7, 3.05] },
  fare_mat:    { spot: [3.7, 3.05] },
  fare_veske:  { spot: [0.3, 0.9] },
  fare_dusj:   { spot: [4.85, -3.2] },
  fare_glass:  { spot: [4.6, 1.0] },
};
export function hazardProps(G) {
  const room = G.rooms.naturfagrom;
  if (room.forskarHazards) return room.forskarHazards;
  const g = new THREE.Group(); room.group.add(g);
  const M = {
    glass: new THREE.MeshStandardMaterial({ color: 0xcfe6f0, transparent: true, opacity: 0.55, roughness: 0.05 }),
    liquid: new THREE.MeshStandardMaterial({ color: 0xe8f0f4, transparent: true, opacity: 0.7, roughness: 0.1 }),
    label: std({ color: 0xffffff }), steel: std({ color: 0x8a8e92, metalness: 0.6, roughness: 0.35 }),
    flame: new THREE.MeshStandardMaterial({ color: 0x5a8aff, emissive: 0x3a6aff, emissiveIntensity: 2, transparent: true, opacity: 0.8 }),
    card: std({ color: 0xc8a060 }), bag: std({ color: 0x2a6a4a }), bread: std({ color: 0xd8b070 }), juice: std({ color: 0xf0a020 }),
  };
  const items = {};
  // a bottle without a label on Kaja's bench (the label appears when it is found)
  const bottle = mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.22, 10), M.liquid, -2.2, 1.04, -0.45);
  const label = mesh(new THREE.BoxGeometry(0.08, 0.06, 0.005), M.label, -2.2, 1.04, -0.392); label.visible = false;
  g.add(bottle, label);
  items.fare_flaske = { hide: [], show: [label] };
  // a gas burner with a flame on the bench by the door (Tiril leans over it)
  const burner = mesh(new THREE.CylinderGeometry(0.04, 0.06, 0.16, 10), M.steel, -2.6, 1.0, 1.85);
  const flame = mesh(new THREE.ConeGeometry(0.03, 0.12, 8), M.flame, -2.6, 1.14, 1.85);
  g.add(burner, flame);
  items.fare_haar = { hide: [flame] };
  // a packed lunch and a juice carton on the bench by the fume cupboard
  const bread = mesh(new THREE.BoxGeometry(0.18, 0.04, 0.12), M.bread, 2.9, 0.95, 1.75, 0.3);
  const juice = mesh(new THREE.BoxGeometry(0.07, 0.16, 0.07), M.juice, 3.15, 1.0, 1.7);
  g.add(bread, juice);
  items.fare_mat = { hide: [bread, juice] };
  // a school bag in the walkway
  const bag = mesh(new THREE.BoxGeometry(0.4, 0.3, 0.22), M.bag, 0.3, 0.15, 0.2, 0.4);
  g.add(bag);
  items.fare_veske = { hide: [bag] };
  // three cardboard boxes in front of the sink and the eye-wash station
  const boxes = [[5.75, 0.22, -3.25, 0.1], [5.7, 0.22, -2.7, -0.15], [5.72, 0.62, -3.0, 0.2]].map(([x, y, z, r]) => mesh(new THREE.BoxGeometry(0.45, 0.42, 0.45), M.card, x, y, z, r));
  g.add(...boxes);
  items.fare_dusj = { hide: boxes };
  // broken glass on the floor by the fume cupboard
  const shards = [];
  for (let k = 0; k < 7; k++) { const s = mesh(new THREE.TetrahedronGeometry(0.035 + (k % 3) * 0.012), M.glass, 5.2 + Math.cos(k * 2.1) * 0.22, 0.02, 1.0 + Math.sin(k * 1.7) * 0.2, k); shards.push(s); }
  g.add(...shards);
  items.fare_glass = { hide: shards };
  for (const [id, h] of Object.entries(HAZARDS)) room.spot(id, ...h.spot, 1.3, 'Se nærmere');
  room.spot('hylla', -3.5, 4.3, 1.6, 'Hylla med flasker');
  room.forskarHazards = { group: g, items };
  return room.forskarHazards;
}
export function fixHazard(G, id) {
  const it = hazardProps(G).items[id];
  for (const m of it.hide ?? []) m.visible = false;
  for (const m of it.show ?? []) m.visible = true;
}
export function removeHazards(G) {
  const h = G.rooms.naturfagrom?.forskarHazards; if (!h) return;
  h.group.visible = false;
}

// four experiment kits (q5) on the bench by the door, each a box with a coloured lid
export function kitProps(G) {
  const room = G.rooms.naturfagrom;
  if (room.forskarKits) { room.forskarKits.visible = true; return; }
  const g = new THREE.Group(); room.group.add(g);
  const card = std({ color: 0xc8a060 });
  [0x3a6ab0, 0x8a8a8a, 0xd8742a, 0x3e8a2a].forEach((c, i) => {
    g.add(mesh(new THREE.BoxGeometry(0.42, 0.22, 0.3), card, -4.5 + i * 0.6, 1.03, 1.9));
    g.add(mesh(new THREE.BoxGeometry(0.44, 0.03, 0.32), std({ color: c }), -4.5 + i * 0.6, 1.155, 1.9));
  });
  room.spot('kassene', -3.4, 3.0, 1.6, 'Forsøkskassene');
  room.forskarKits = g;
}
export function hideKits(G) { if (G.rooms.naturfagrom?.forskarKits) G.rooms.naturfagrom.forskarKits.visible = false; }
