// Shared by the quests that use the naturfag room (q3–q5): going in and out through the school door,
// and where Ingvild and the classmates stand inside and outside.
export const isIn = G => G.inside() === 'naturfagrom';

// Ingvild and Kaja wait by the school door (before and after a lesson)
export function placeAtSchool(G) {
  const d = G.village.spots.skole; if (!d) return;
  const a = Math.atan2(-d.x, -d.z), side = [Math.cos(a), -Math.sin(a)];
  G.cast.get('ingvild').place(d.x + side[0] * 1.6, d.z + side[1] * 1.6, a);
  G.cast.get('kaja').place(d.x - side[0] * 1.8, d.z - side[1] * 1.8, a);
}
// …and in the room: Ingvild behind the teacher's bench, the pupils at their benches facing the board
export function placeInRoom(G) {
  const room = G.rooms.naturfagrom, at = room.at;
  room.place('ingvild', ...at.ingvild, 0, 2);
  for (const id of ['kaja', 'sander', 'even']) room.place(id, ...at[id], at[id][0], -5);
}
// board = [question, subtitle] for the whiteboard
export async function goIn(G, { fade, board } = {}) {
  const enter = async () => {
    await G.enterInterior('naturfagrom');
    placeInRoom(G);
    if (board) G.rooms.naturfagrom.board?.(...board);
  };
  if (fade) await G.ui.fade(fade, enter); else await enter();
}
export function goOut(G) {
  const d = G.village.spots.skole;
  G.exitInterior({ x: d.x, z: d.z, yaw: Math.atan2(d.x, d.z) });
  placeAtSchool(G);
}
