// Shared by the quests in KRLE 8, akt III (Pakta): placing people in Nyvik, the Stern home, the synagogue
// trip, and the «Spør, ikke gjett» mechanic.
//   askAround(G, { by, text, questions: [{ q, good, reply, fix }], need }) – the pupil picks questions until
//     `need` good ones have been answered. A question that guesses or builds on a stereotype gets a polite
//     answer that corrects it, and its `fix` (a better way to ask) is kept in state.bedre and listed in
//     the summary at the end of the act (betterList). Questions already asked are removed from the list.
import { HOMES } from '../../../../content/krle8/jodedom/folk.js';
import { facing, goHome } from '../../krle/felles.js';
import { STERN } from '../../../world/krle_jodedom.js';

export function stand(G, p, look) { G.player.place(p.x, p.z, Math.atan2(-(look.x - p.x), -(look.z - p.z))); G.player.pitch = -0.05; }
export function near(G, id, spot, dx = 1.2, dz = 0.6, look) {
  const s = G.village.spots[spot], p = { x: s.x + dx, z: s.z + dz };
  G.cast.get(id).place(p.x, p.z, facing(p, look ?? s));
}
export function inTown(G, except = []) {
  for (const [id, h] of Object.entries(HOMES)) { if (except.includes(id)) continue; const n = G.cast.get(id); if (h) n.place(h[0], h[1]); else n.show(false); }
}
export const hideAll = (G, ids) => ids.forEach(id => G.cast.get(id).show(false));

// The Stern home (world/krle_rooms.js «heim» with the Stern props) – place = { id: 'host' | [lx, lz] }
export const inHome = G => G.inside() === 'heim';
export const goStern = (G, place, fade) => goHome(G, 'stern', { fade, place });
export function leaveStern(G) { G.exitInterior({ x: STERN.x, z: STERN.z, yaw: STERN.yaw }); }

// The synagogue (world/krle_jodedom_rooms.js)
export const inSynagogue = G => G.inside() === 'synagoge';
export async function goSynagogue(G, place, fade) {
  const enter = async () => {
    const room = await G.enterInterior('synagoge');
    for (const [id, where] of Object.entries(place)) { const p = typeof where === 'string' ? room.at[where] : where; room.place(id, p[0], p[1], 0, 0); }
    return room;
  };
  return fade ? G.ui.fade(fade, enter) : enter();
}

export async function askAround(G, { by, text, questions, need }) {
  const { ui, state } = G;
  const left = [...questions]; let good = 0;
  state.bedre ??= [];
  while (good < need && left.length) {
    const k = await ui.choose(by, text + (good ? ` (${good} av ${need} gode svar)` : ''), left.map(x => x.q));
    const x = left.splice(k, 1)[0];
    await ui.lines(x.reply);
    if (x.good) good++;
    else {
      if (!state.bedre.includes(x.fix)) state.bedre.push(x.fix);
      ui.toast('💬 Spør, ikke gjett: ' + x.fix);
    }
  }
}
// At the end of the act: the questions that could have been asked better, as one line in the summary.
export function betterList(G, none, some) {
  const b = G.state.bedre ?? [];
  G.state.choices.bedre = b.length ? `${some} ${b.join(' ')}` : none;
}
