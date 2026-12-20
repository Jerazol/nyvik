// Helpers shared by the Act I quests: facing, and putting the camp back the way it was
// after a reload (the shelter, the storm, who is where).
export const yawTo = (x, z, tx, tz) => Math.atan2(-(tx - x), -(tz - z));
export const HELPERS = ['mira', 'amir', 'siri'];

// Everyone around the fire under the shelter during the storm night
export function stormScene(G) {
  const c = G.cast;
  const at = { gyda: [-1.4, -5.2], aslak: [1.4, -5.2], mira: [-2.9, -2.2], amir: [3.0, -2.0], siri: [-0.6, -5.35], tor: [3.4, 1.4], embla: [0.6, -5.3] };
  for (const [id, [x, z]] of Object.entries(at)) { const n = c.get(id); n.follow(false); n.place(x, z); n.face(0, 0); }
  G.player.place(0, -3.4, yawTo(0, -3.4, 0, 0));
}

// The morning after: the flock gathers at the big stone
export function stoneScene(G) {
  const c = G.cast;
  const at = { gyda: [-1.6, -7.0], aslak: [-4.6, -6.6], mira: [-5.6, -8.4], amir: [-0.8, -9.8], siri: [-4.8, -10.8], tor: [-2.0, -10.6], embla: [-1.2, -7.6] };
  for (const [id, [x, z]] of Object.entries(at)) { const n = c.get(id); n.follow(false); n.place(x, z); n.face(-3, -9); }
}
