// Shared by the quests in naturfag 10, akt 1 (Jorda): going up to Storfjellet and back, and placing
// people there or at their usual places in town (see js/world/jorda_nyvik.js for the plateau).
import { HOMES } from '../../../../content/nat10/jorda/folk.js';

export const face = (from, to) => Math.atan2(to.x - from.x, to.z - from.z);
// Stand the player at p, looking at a point.
export function stand(G, p, look) { G.player.place(p.x, p.z, Math.atan2(-(look.x - p.x), -(look.z - p.z))); G.player.pitch = -0.05; }

const CLASS = ['ingvild', 'kristian', 'even', 'tiril', 'kaja'];
// On the mountain (look: 'natt', 'kollisjon' or 'is'): the named people at their spots, facing the telescope;
// everyone else from the cast is hidden.
export function onMountain(G, look = 'natt', ids = CLASS) {
  const J = G.jorda;
  J.look(look);
  const t = J.spots.telescope;
  for (const id of Object.keys(HOMES)) {
    const n = G.cast.get(id), p = J.spots[id];
    if (ids.includes(id) && p) n.place(p.x, p.z, face(p, t)); else n.show(false);
  }
}
// Back in town: today's sky, and everyone at their usual place (or hidden).
export function inTown(G) {
  G.jorda.look(null);
  for (const [id, h] of Object.entries(HOMES)) { const n = G.cast.get(id); if (h) n.place(h[0], h[1]); else n.show(false); }
}
export const onPlateau = G => Math.abs(G.player.pos.x - G.jorda.at(0, 0).x) < 80;
