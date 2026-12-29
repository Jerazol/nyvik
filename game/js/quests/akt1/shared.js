// Helpers shared by the Act I quests: facing, and putting the camp back the way it was
// after a reload (the shelter, the storm, who is where).
export const yawTo = (x, z, tx, tz) => Math.atan2(-(tx - x), -(tz - z));
export const HELPERS = ['mira', 'amir', 'siri'];

// Everyone around the fire during the storm night: four on the spruce bedding under the shelter (on the ground,
// knees drawn up), three on the log seats round the fire (world/camp.js: logs at r 3.6, seat top 0.48 m)
export function stormScene(G) {
  const c = G.cast;
  const at = { gyda: [-1.4, -5.2, 'ground'], aslak: [1.4, -5.2, 'ground'], siri: [-0.6, -5.35, 'ground'], embla: [0.6, -5.3, 'ground'],
    mira: [-3.05, -1.91, 0.48], amir: [1.02, -3.45, 0.48], tor: [3.44, 1.06, 0.48] };
  for (const [id, [x, z, seat]] of Object.entries(at)) { const n = c.get(id); n.follow(false); n.sit(x, z, Math.atan2(-x, -z), seat); }
  G.player.place(0, -3.4, yawTo(0, -3.4, 0, 0));
}

// The morning after: the flock gathers at the big stone
export function stoneScene(G) {
  const c = G.cast;
  const at = { gyda: [-1.6, -7.0], aslak: [-4.6, -6.6], mira: [-5.6, -8.4], amir: [-0.8, -9.8], siri: [-4.8, -10.8], tor: [-2.0, -10.6], embla: [-1.2, -7.6] };
  for (const [id, [x, z]] of Object.entries(at)) { const n = c.get(id); n.follow(false); n.place(x, z); n.face(-3, -9); }
}
