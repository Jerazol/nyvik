// Shared by the quests that use the library's exhibition room (world/nat10_rooms.js, room 'utstilling'):
// going in through the library door and out again.
export const ROOM = 'utstilling';
export const isIn = G => G.inside() === ROOM;

export async function goIn(G, fade, after) {
  const enter = async () => { await G.enterInterior(ROOM); await after?.(G.rooms[ROOM]); };
  if (fade) await G.ui.fade(fade, enter); else await enter();
}
export function goOut(G) {
  const d = G.village.spots.bibliotek;
  const p = { x: d.x + 0.4, z: d.z - 1.4 };
  G.exitInterior({ ...p, yaw: Math.atan2(-(0 - p.x), -(8 - p.z)) });
}
// local room coordinates → world, and a person placed there facing a local point
export function put(G, id, lx, lz, fx, fz) { G.rooms[ROOM].place(id, lx, lz, fx, fz); }
