// Shared by the quests of «Den siste siden»: the library door (spot «bibliotek», world/nor_sistesiden.js) and the
// renovated main hall (world/nor_sistesiden_rom.js, room «festsal»), the story world of «Lykta» behind the law
// stone (world/nor_manuset.js via G.manus) with the boat for the ending (G.slutt), and the norsk foundation UIs.
export const inSal = G => G.inside() === 'festsal';
const ALL = ['ragna', 'gudrun', 'guro', 'tiril', 'petter', 'kaja', 'even', 'sander', 'hanna'];

export function only(G, ids) { for (const id of ALL) if (!ids.includes(id)) G.cast.get(id).show(false); }

// people inside the hall: spots = { id: [lx, lz, faceX, faceZ] } (local), others hidden
export function inside(G, spots) {
  only(G, Object.keys(spots));
  const room = G.rooms.festsal; if (!room) return;
  for (const [id, [x, z, fx = 0, fz = 0]] of Object.entries(spots)) room.place(id, x, z, fx, fz);
}
// people by the law stone
export function atStone(G, ids) {
  only(G, ids);
  const st = G.village.spots.lawstone; if (!st) return;
  ids.forEach((id, i) => G.cast.get(id).place(st.x + 1.6 + i * 1.1, st.z + 2.2 - i * 0.4, Math.atan2(-1, 2)));
}
export async function goIn(G, { fade, then } = {}) {
  const enter = async () => { await G.enterInterior('festsal'); then?.(G.rooms.festsal); };
  if (fade) await G.ui.fade(fade, enter); else await enter();
}
export function goOut(G) {
  const d = G.village.spots.bibliotek;
  G.exitInterior({ x: d.x, z: d.z, yaw: Math.atan2(-(d.x - -5), -(d.z - 22)) + Math.PI });
  only(G, []);
}
// The door: in when the step needs the hall, out through «ut_festsal» whenever inside.
export async function door(G, id, s, { inSteps, setup, fade = 'Du går inn i biblioteket …' }) {
  if (id === 'bibliotek' && !inSal(G) && inSteps.includes(s.step)) { await goIn(G, { fade, then: room => setup(G, room) }); return true; }
  if (id === 'ut_festsal' && inSal(G)) { await G.ui.fade('Du går ut …', async () => goOut(G)); return true; }
  return false;
}
export const doorWants = (G, id, s, inSteps) => (id === 'bibliotek' && !inSal(G) && inSteps.includes(s.step)) || (id === 'ut_festsal' && inSal(G));
export const doorLabel = (G, id) => (id === 'bibliotek' && !inSal(G) ? 'Gå inn i biblioteket' : id === 'ut_festsal' ? 'Gå ut' : undefined);
export const viaDoor = (G, s, inSteps, inner) => (inSteps.includes(s.step) && !inSal(G) ? 'bibliotek' : inner);

// The story world: Hanna by the lantern post, the boat on the fjord (mode 'lukket' | 'apen').
export function story(G, on, mode) {
  G.manus.story(on);
  if (on) {
    const h = G.manus.spots.hanna; only(G, ['hanna']); G.cast.get('hanna').place(h.x, h.z, Math.atan2(4, 6));
    if (mode) G.slutt.sail(mode);
  } else { G.cast.get('hanna').show(false); G.slutt.reset(); }
}

// The pupil's last page, or a quick pick if Q2 has not been played (practice/jump-in): used by Q3–Q5.
export const lastPage = G => G.state.choices.sisteside_tekst ?? null;

const MODS = {
  leser: () => import('../../../ui/nor/leser.js').then(m => m.runLeser),
  verksted: () => import('../../../ui/nor/verksted.js').then(m => m.runVerksted),
  valg: () => import('../../../ui/nor/nor_ui.js').then(m => m.runChoice),
  revider: () => import('../../../ui/nor/sistesiden_revider.js').then(m => m.runRevider),
  bokprat: () => import('../../../ui/nor/sistesiden_bokprat.js').then(m => m.runBokprat),
};
export async function run(G, by, kind, task, extra = {}) {
  const fn = await MODS[kind]();
  return G.ui.custom(by, kind, ctx => fn({ ...ctx, task, ...extra }));
}
