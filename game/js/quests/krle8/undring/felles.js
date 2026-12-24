// Shared by the quests in KRLE 8, akt I (Undringa): placing people in Nyvik, the hop to Athens and back
// (world/krle_athen.js), and standing the player somewhere.
import { HOMES } from '../../../../content/krle8/undring/folk.js';
import { facing } from '../../krle/felles.js';

const ATHENS = ['sokrates', 'kriton', 'lysis', 'melitta'];
// Stand the player at p, looking at a point.
export function stand(G, p, look) { G.player.place(p.x, p.z, Math.atan2(-(look.x - p.x), -(look.z - p.z))); G.player.pitch = -0.05; }
// Put a person next to a village spot (dx, dz from the spot), facing the spot or a given point.
export function near(G, id, spot, dx = 1.2, dz = 0.6, look) {
  const s = G.village.spots[spot], p = { x: s.x + dx, z: s.z + dz };
  G.cast.get(id).place(p.x, p.z, facing(p, look ?? s));
}
export const inAthens = G => G.athen.inside(G.player.pos.x, G.player.pos.z);

// Back in Nyvik: everyone at their usual place (or hidden); the people of Athens hidden.
export function inTown(G) {
  for (const [id, h] of Object.entries(HOMES)) { const n = G.cast.get(id); if (h) n.place(h[0], h[1]); else n.show(false); }
}
// In Athens: the people of Nyvik hidden, the named Athenians at the given spots: { id: [lx, lz, lookX, lookZ] }
// (local coordinates of the agora, see world/krle_athen.js).
export function inAthensWith(G, who) {
  for (const id of Object.keys(HOMES)) G.cast.get(id).show(false);
  for (const id of ATHENS) {
    const w = who[id]; if (!w) continue;
    const p = G.athen.at(w[0], w[1]), l = G.athen.at(w[2], w[3]);
    G.cast.get(id).place(p.x, p.z, facing(p, l));
  }
}
// Arrive at the boundary stone, looking north over the agora
export function arriveAthens(G) { const a = G.athen.spots.arrive; stand(G, a, G.athen.at(0, -10)); }
// Home at the law stone
export function arriveNyvik(G) {
  const l = G.village.spots.lawstone;
  stand(G, { x: l.x + 1.4, z: l.z + 2.2 }, l);
  inTown(G);
}

// The people of Athens in each scene (local agora coordinates: x, z, look-at x, z)
export const SCENES = {
  torget: {
    sokrates: [-1.2, -11.2, 2, -6], lysis: [1.0, -10.6, -1.2, -11.2],
    melitta: [-10, -3.4, -10, -5],
  },
  rettssak: {
    sokrates: [-14, 11.6, -14, 16], kriton: [-17.8, 16.8, -14, 11.6],
  },
  fengsel: {
    sokrates: [-20.6, 23.8, -19.2, 22.4], kriton: [-19.4, 21.0, -20.6, 23.8],
  },
};
