// Shared helpers for 10. trinn, akt 3: travelling between Nyvik and the mountain area
// (see js/world/storfjellet.js) and placing people in either place.
import { HOMES } from '../../../../content/saf10/berekraft/folk.js';

const face = (from, to) => Math.atan2(to.x - from.x, to.z - from.z);

// Put people on the mountain at the named spots, all facing the player's arrival point.
export function onMountain(G, season, ids = []) {
  const S = G.storfjellet;
  S.setSeason(season);
  const a = S.spots.arrive;
  for (const id of ids) { const p = S.spots[id]; if (p) G.cast.get(id).place(p.x, p.z, face(p, a)); }
}

// Back in town: everyone to their usual place, the mountain back to summer without turbines.
export function homeAgain(G, ids = []) {
  const S = G.storfjellet;
  S.setSeason('sommar'); S.showFarm(false); S.herdFollow(null); S.herdAt(-22, 28);
  for (const id of ids) {
    const h = HOMES[id], n = G.cast.get(id);
    if (h) n.place(h[0], h[1]); else n.show(false);
  }
}

export async function travel(G, text, during) {
  await G.ui.fade(text, async () => { await during(); });
}

// Stand the player at a spot, looking at a point.
export function stand(G, p, look) { G.player.place(p.x, p.z, Math.atan2(-(look.x - p.x), -(look.z - p.z))); G.player.pitch = -0.08; }

// The school: where the class meets
export const school = G => { const s = G.village.spots.skole; return { x: s.x, z: s.z }; };
