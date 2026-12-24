// Shared by the quests in «Arven»: going in and out of the three rooms – the naturfag room at the school
// (world/nat_rooms.js), oldemor Gudrun's greenhouse (world/arven_rooms.js) and the library's exhibition
// room (world/nat10_rooms.js) – and where people stand inside and outside.
export const inRoom = (G, name) => G.inside() === name;

// ---- the naturfag room. `who` = the classmates in the room (placed at the room's pupil places)
const PUPIL_AT = ['kaja', 'sander', 'even'];
export function placeAtSchool(G, who = ['ingvild', 'kaja']) {
  const d = G.village.spots.skole; if (!d) return;
  const a = Math.atan2(-d.x, -d.z), side = [Math.cos(a), -Math.sin(a)];
  who.forEach((id, i) => { const k = [1.6, -1.8, 3.2][i] ?? 0; G.cast.get(id).place(d.x + side[0] * k, d.z + side[1] * k, a); });
}
export async function goInClass(G, { fade, board, who = ['kaja', 'sander'] } = {}) {
  const enter = async () => {
    const room = await G.enterInterior('naturfagrom');
    room.place('ingvild', ...room.at.ingvild, 0, 2);
    who.forEach((id, i) => { const at = room.at[PUPIL_AT[i]]; room.place(id, ...at, at[0], -5); });
    if (board) room.board?.(...board);
  };
  if (fade) await G.ui.fade(fade, enter); else await enter();
}
export function goOutOfClass(G, who) {
  const d = G.village.spots.skole;
  G.exitInterior({ x: d.x, z: d.z, yaw: Math.atan2(d.x, d.z) });
  placeAtSchool(G, who);
}

// ---- the greenhouse
export async function goInGreenhouse(G, { fade, who = ['gudrun'] } = {}) {
  const enter = async () => {
    const room = await G.enterInterior('drivhus');
    for (const id of who) room.place(id, ...room.at[id], 4, 0);
  };
  if (fade) await G.ui.fade(fade, enter); else await enter();
}
export function goOutOfGreenhouse(G) {
  const d = G.village.spots.drivhus;
  G.exitInterior({ x: d.x + 0.6, z: d.z, yaw: -Math.PI / 2 });
  placeByGreenhouse(G);
}
export function placeByGreenhouse(G) {
  const d = G.village.spots.drivhus;
  G.cast.get('gudrun').place(d.x + 0.4, d.z - 1.5, Math.PI / 2);
}

// ---- the exhibition room at the library
export async function goInLibrary(G, { fade, who = [] } = {}) {
  const enter = async () => {
    const room = await G.enterInterior('utstilling');
    room.place('ingvild', ...room.at.arven, 0, 1);          // the guide's place by the heredity case
    for (const [id, at] of who) room.place(id, ...room.at[at], ...room.at.ingvild);
    return room;
  };
  if (fade) await G.ui.fade(fade, enter); else await enter();
  return G.rooms.utstilling;
}
export function goOutOfLibrary(G) {
  const d = G.village.spots.bibliotek;
  G.exitInterior({ x: d.x, z: d.z, yaw: Math.atan2(d.x, d.z) });
}
// a person outside, a little to the side of a spot, facing the player who comes from the spot
export function placeNear(G, id, spot, dx, dz) {
  const s = G.village.spots[spot]; if (!s) return;
  G.cast.get(id).place(s.x + dx, s.z + dz, Math.atan2(-dx, -dz));
}
