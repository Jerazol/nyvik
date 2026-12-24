// Shared by the quests of Manuset: people outside the library's back door, going down into the archive
// cellar (world/nor_manuset_rom.js, room «arkiv») and up again, the story world behind the law stone
// (world/nor_manuset.js, G.manus), and running the norsk foundation UIs.
export const inArkiv = G => G.inside() === 'arkiv';
const ALL = ['ragna', 'gudrun', 'tiril', 'petter', 'hanna'];

// keep only `ids` visible
export function only(G, ids) { for (const id of ALL) if (!ids.includes(id)) G.cast.get(id).show(false); }

// people in a half-circle outside the library's back door, facing out to the street
export function outside(G, ids) {
  only(G, ids);
  const d = G.village.spots.bibliotek; if (!d) return;
  const a = Math.atan2(-(-5 - d.x), -(22 - d.z)), fx = Math.sin(a), fz = Math.cos(a), sx = Math.cos(a), sz = -Math.sin(a);
  ids.forEach((id, i) => {
    const k = i - (ids.length - 1) / 2, out = 1.4 + Math.abs(k) * 0.4;
    G.cast.get(id).place(d.x + fx * out + sx * k * 1.4, d.z + fz * out + sz * k * 1.4, a + k * 0.2);
  });
}
// people by the law stone, facing the player's way in from the square
export function atStone(G, ids) {
  only(G, ids);
  const st = G.village.spots.lawstone; if (!st) return;
  ids.forEach((id, i) => G.cast.get(id).place(st.x + 1.6 + i * 1.1, st.z + 2.2 - i * 0.4, Math.atan2(-1, 2)));
}
// people inside: spots = { id: [lx, lz, faceX, faceZ] } (local coordinates), others hidden
export function inside(G, spots) {
  only(G, Object.keys(spots));
  const room = G.rooms.arkiv; if (!room) return;
  for (const [id, [x, z, fx = 0, fz = 0]] of Object.entries(spots)) room.place(id, x, z, fx, fz);
}
export async function goIn(G, { fade, then } = {}) {
  const enter = async () => { await G.enterInterior('arkiv'); then?.(G.rooms.arkiv); };
  if (fade) await G.ui.fade(fade, enter); else await enter();
}
export function goOut(G, people = []) {
  const d = G.village.spots.bibliotek;
  G.exitInterior({ x: d.x, z: d.z, yaw: Math.atan2(-(d.x - -5), -(d.z - 22)) + Math.PI });
  outside(G, people);
}
// The door: down into the cellar when the step needs the room, up again through «ut_arkiv».
export async function door(G, id, s, { inSteps, setup, outPeople = [], fade = 'Du går ned trappa til arkivkjelleren …' }) {
  if (id === 'bibliotek' && !inArkiv(G) && inSteps.includes(s.step)) { await goIn(G, { fade, then: room => setup(G, room) }); return true; }
  if (id === 'ut_arkiv' && inArkiv(G)) { await G.ui.fade('Du går opp trappa og ut …', async () => goOut(G, outPeople)); return true; }
  return false;
}
export const doorWants = (G, id, s, inSteps) => (id === 'bibliotek' && !inArkiv(G) && inSteps.includes(s.step)) || (id === 'ut_arkiv' && inArkiv(G));
export const doorLabel = (G, id) => (id === 'bibliotek' && !inArkiv(G) ? 'Gå ned i arkivkjelleren' : undefined);
export const viaDoor = (G, s, inSteps, inner) => (inSteps.includes(s.step) && !inArkiv(G) ? 'bibliotek' : inner);

// The story world: Hanna by the lantern post. Turns the 1920 layer on or off.
export function story(G, on) {
  G.manus.story(on);
  if (on) { const h = G.manus.spots.hanna; only(G, ['hanna']); G.cast.get('hanna').place(h.x, h.z, Math.atan2(4, 6)); }
  else G.cast.get('hanna').show(false);
}

// Run a foundation UI module by name: run(G, by, 'leser', task) etc.
const MODS = {
  leser: () => import('../../../ui/nor/leser.js').then(m => m.runLeser),
  verksted: () => import('../../../ui/nor/verksted.js').then(m => m.runVerksted),
  rekke: () => import('../../../ui/nor/rekke.js').then(m => m.runRekke),
  valg: () => import('../../../ui/nor/nor_ui.js').then(m => m.runChoice),
};
export async function run(G, by, kind, task, extra = {}) {
  const fn = await MODS[kind]();
  return G.ui.custom(by, kind, ctx => fn({ ...ctx, task, ...extra }));
}
