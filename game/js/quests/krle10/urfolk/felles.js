// Shared by the quests in KRLE 10, akt 1 (Det hellige landskapet): people in town, the walk on Storfjellet
// (world/krle_urfolk.js: G.urfolk), the travelling exhibition (room «museum») and Biret's kitchen (room
// «kjokken», both in world/krle_urfolk_rooms.js).
import { HOMES } from '../../../../content/krle10/urfolk/folk.js';
import { facing } from '../../krle/felles.js';

// Stand the player at p, looking at a point.
export function stand(G, p, look) { G.player.place(p.x, p.z, Math.atan2(-(look.x - p.x), -(look.z - p.z))); G.player.pitch = -0.05; }
// Put a person at p (x, z), facing a point
export function put(G, id, p, look) { G.cast.get(id).place(p.x, p.z, facing(p, look)); }
// Next to a village spot (dx, dz from the spot), facing the spot or a point
export function near(G, id, spot, dx = 1.2, dz = 0.6, look) {
  const s = G.village.spots[spot], p = { x: s.x + dx, z: s.z + dz };
  put(G, id, p, look ?? s);
}
// Everyone at their usual place in town (most are hidden until a quest needs them)
export function inTown(G) {
  for (const [id, h] of Object.entries(HOMES)) { const n = G.cast.get(id); if (h) n.place(h[0], h[1]); else n.show(false); }
}
export const onMountain = G => G.urfolk.onMountain(G.player.pos.x, G.player.pos.z);
// On the mountain: only Ánde and Elle (two people keep the draw calls low), placed by the quest
export function mountainOnly(G) { for (const id of Object.keys(HOMES)) if (id !== 'ande' && id !== 'elle') G.cast.get(id).show(false); }
export function arriveMountain(G) { const U = G.urfolk; stand(G, U.arrive, U.stops[0]); }
// Outside a door spot in town, looking away from the door
export function outside(G, spot, back = 1.6) {
  const d = G.village.spots[spot], len = Math.hypot(d.x, d.z) || 1, p = { x: d.x - d.x / len * back, z: d.z - d.z / len * back };
  stand(G, p, { x: p.x - d.x / len, z: p.z - d.z / len });
}

// The exhibition and the kitchen
export const inRoom = (G, name) => G.inside() === name;
export async function goRoom(G, name, { fade, place = {} } = {}) {
  const enter = async () => {
    await G.enterInterior(name);
    const room = G.rooms[name];
    for (const [id, where] of Object.entries(place)) { const p = room.at[where]; room.place(id, p[0], p[1], 0, 1.5); }
  };
  if (fade) await G.ui.fade(fade, enter); else await enter();
  return G.rooms[name];
}
export function leaveRoom(G, spot) {
  const d = G.village.spots[spot];
  G.exitInterior({ x: d.x, z: d.z, yaw: Math.atan2(d.x, d.z) });
}
