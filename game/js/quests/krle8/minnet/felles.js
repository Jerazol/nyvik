// Shared by the quests in KRLE 8, akt IV (Minnet): placing people in Nyvik, the stumbling-stone street
// (world/krle_minnet.js, G.gate), and the two rooms (world/krle_minnet_rooms.js). No scores in q2 and q3.
import { HOMES } from '../../../../content/krle8/minnet/folk.js';
import { facing } from '../../krle/felles.js';
import { STERN } from '../../../world/krle_jodedom.js';

export { STERN };
export function stand(G, p, look) { G.player.place(p.x, p.z, Math.atan2(-(look.x - p.x), -(look.z - p.z))); G.player.pitch = -0.05; }
export function near(G, id, spot, dx = 1.2, dz = 0.6, look) {
  const s = G.village.spots[spot], p = { x: s.x + dx, z: s.z + dz };
  G.cast.get(id).place(p.x, p.z, facing(p, look ?? s));
}
export function inTown(G) {
  for (const [id, h] of Object.entries(HOMES)) { const n = G.cast.get(id); if (h) n.place(h[0], h[1]); else n.show(false); }
}
export const hideAll = (G, ids) => ids.forEach(id => G.cast.get(id).show(false));
export const onStreet = G => !G.inside() && G.gate.inside(G.player.pos.x, G.player.pos.z);
export const inRoom = (G, name) => G.inside() === name;
export async function goRoom(G, name, place = {}, fade) {
  const enter = async () => {
    const room = await G.enterInterior(name);
    for (const [id, where] of Object.entries(place)) { const p = typeof where === 'string' ? room.at[where] : where; room.place(id, p[0], p[1], p[2] ?? 0, p[3] ?? 0); }
    return room;
  };
  return fade ? G.ui.fade(fade, enter) : enter();
}
// Back to the school door (from a trip)
export function toSchool(G) { const d = G.village.spots.skole; G.exitInterior({ x: d.x, z: d.z, yaw: Math.atan2(d.x, d.z) }); }
// Back at the law stone
export function toLawstone(G) {
  const l = G.village.spots.lawstone;
  if (G.inside()) G.exitInterior();
  stand(G, { x: l.x + 1.4, z: l.z + 2.2 }, l);
}
