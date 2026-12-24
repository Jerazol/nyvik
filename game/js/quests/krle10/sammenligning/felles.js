// Shared by the quests in KRLE 10, akt 3 (Lysfestene): people in town, the chosen comparison, the rooms
// (school library and living room from world/krle_rooms.js, «kyrkje» from world/krle_kyrkje.js) and the
// light festival (world/krle_lysfest.js: G.lysfest).
import { HOMES } from '../../../../content/krle10/sammenligning/folk.js';
import { facing } from '../../krle/felles.js';

// The tradition the pupil compares with Hinduism (chosen in q1; Christianity if the save has none)
export const partnerOf = G => G.state.q.velg?.partner ?? 'kristendom';

export function stand(G, p, look) { G.player.place(p.x, p.z, Math.atan2(-(look.x - p.x), -(look.z - p.z))); G.player.pitch = -0.05; }
export function put(G, id, p, look) { const n = G.cast.get(id); n.place(p.x, p.z, facing(p, look)); n.show(true); return n; }
// Everyone hidden (each quest puts out the people it needs)
export function inTown(G) { for (const id of Object.keys(HOMES)) G.cast.get(id).show(false); }

export const inRoom = (G, name) => G.inside() === name;
export async function goRoom(G, name, { fade, place = {}, setup } = {}) {
  const enter = async () => {
    await G.enterInterior(name);
    const room = G.rooms[name];
    setup?.(room);
    for (const [id, where] of Object.entries(place)) { const p = typeof where === 'string' ? room.at[where] : where; room.place(id, p[0], p[1], p[2] ?? 0, p[3] ?? 0); }
    return room;
  };
  if (fade) await G.ui.fade(fade, enter); else await enter();
  return G.rooms[name];
}
// Out of a room to a village spot, facing away from the building's centre
export function leaveTo(G, spot, from = { x: 0, z: 0 }) {
  const d = G.village.spots[spot];
  G.exitInterior({ x: d.x, z: d.z, yaw: Math.atan2(-(d.x - from.x), -(d.z - from.z)) });
}
// The festival evening: dark sky, the hosts at their stalls
export function evening(G) { G.sky?.setTime?.('kveld', 0.2); G.state.day = 'kveld'; }
export function festival(G) {
  const S = G.lysfest.stalls;
  const at = { abi: ['deepavali', 'host'], kumaran: ['deepavali', 'host2'], noa: ['hanukka', 'host'], rakel: ['hanukka', 'host2'],
    torunn: ['kyrkje', 'host'], tiril: ['kyrkje', 'host2'], karin: ['solverv', 'host'], kaja: ['solverv', 'host2'] };
  for (const [id, [k, w]] of Object.entries(at)) put(G, id, S[k][w], S[k].front);
}
