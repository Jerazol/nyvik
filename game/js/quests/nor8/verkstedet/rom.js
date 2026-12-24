// Shared by the quests of Skriveverkstedet: people outside the library door, the workshop room («verksted»)
// and the story world of «Lykta» («fortelling»), both in world/nor_verkstedet.js.
export const inV = G => G.inside() === 'verksted';
export const inF = G => G.inside() === 'fortelling';
const ALL = ['ragna', 'viken', 'tiril', 'petter', 'even', 'jenta'];

// keep only `ids` visible
export function only(G, ids) { for (const id of ALL) if (!ids.includes(id)) G.cast.get(id).show(false); }

// people in a half-circle outside the library door, facing out to the street
export function outside(G, ids) {
  only(G, ids);
  const d = G.village.spots.bibliotek; if (!d) return;
  const a = Math.atan2(-(-5 - d.x), -(22 - d.z)), fx = Math.sin(a), fz = Math.cos(a), sx = Math.cos(a), sz = -Math.sin(a);
  ids.forEach((id, i) => {
    const k = i - (ids.length - 1) / 2, out = 1.4 + Math.abs(k) * 0.4;
    G.cast.get(id).place(d.x + fx * out + sx * k * 1.4, d.z + fz * out + sz * k * 1.4, a + k * 0.2);
  });
}
// people inside a room: spots = { id: [lx, lz, faceX, faceZ] } (local coordinates), the others hidden
export function inside(G, spots, roomName = 'verksted') {
  only(G, Object.keys(spots));
  const room = G.rooms[roomName]; if (!room) return;
  for (const [id, [x, z, fx = 0, fz = 0]] of Object.entries(spots)) room.place(id, x, z, fx, fz);
}
export async function goIn(G, { fade = 'Du går inn bakdøra til biblioteket …', then } = {}) {
  await G.ui.fade(fade, async () => { await G.enterInterior('verksted'); then?.(G.rooms.verksted); });
}
export function goOut(G, people = []) {
  const d = G.village.spots.bibliotek;
  G.exitInterior({ x: d.x, z: d.z, yaw: Math.atan2(-(d.x - -5), -(d.z - 22)) + Math.PI });
  outside(G, people);
}
// the door: into the workshop while the quest needs it, out again through «ut_verksted» (only when allowed)
export async function door(G, id, s, { inSteps, setup, outPeople = [], canLeave = true }) {
  if (id === 'bibliotek' && !inV(G) && !inF(G) && inSteps.includes(s.step)) { await goIn(G, { then: room => setup(G, room) }); return true; }
  if (id === 'ut_verksted' && inV(G)) {
    if (!canLeave) { await G.ui.say(['forteller', 'Du har ikke gjort ferdig her inne ennå.']); return true; }
    await G.ui.fade('Du går ut av biblioteket …', async () => goOut(G, outPeople)); return true;
  }
  return false;
}
export const doorWants = (G, id, s, inSteps) => (id === 'bibliotek' && !inV(G) && !inF(G) && inSteps.includes(s.step)) || (id === 'ut_verksted' && inV(G));
export const doorLabel = (G, id) => (id === 'bibliotek' && !inV(G) ? 'Gå inn bakdøra til biblioteket' : undefined);
// the compass: the door while the room is needed but the player is outside
export const viaDoor = (G, s, inSteps, inner) => (inSteps.includes(s.step) && !inV(G) && !inF(G) ? 'bibliotek' : inner);

// the usual places in the workshop for each quest
export function workshopPeople(G, room, quest) {
  const at = room.at;
  const sets = {
    linser: { ragna: [...at.ragna, 0, 0] },
    fire: { ragna: [...at.ragna, 0, 0], tiril: [...at.vest, -3.4, 0.8] },
    apning: { ragna: [...at.ragna, 0, 0], even: [...at.tavle, 0, -5], tiril: [...at.vest, -3.4, 0.8], petter: [...at.aust, 3.4, 0.8] },
    okta: { ragna: [...at.ragna, 0, 0], viken: [...at.aust2, 3.4, 1.6] },
    andre: { ragna: [...at.ragna, 0, 0], petter: [...at.aust, 3.4, 0.8], tiril: [...at.vest, -3.4, 0.8] },
  };
  inside(G, sets[quest] ?? {});
}

// Run a mini-game by name: run(G, by, 'leser', task) etc. (foundation modules and this act's own)
const MODS = {
  leser: () => import('../../../ui/nor/leser.js').then(m => m.runLeser),
  verksted: () => import('../../../ui/nor/verksted.js').then(m => m.runVerksted),
  valg: () => import('../../../ui/nor/nor_ui.js').then(m => m.runChoice),
  fire: () => import('../../../ui/nor/verkstedet_ui.js').then(m => m.runFire),
  merk: () => import('../../../ui/nor/verkstedet_ui.js').then(m => m.runMerk),
  ppp: () => import('../../../ui/nor/verkstedet_ui.js').then(m => m.runPPP),
  respons: () => import('../../../ui/nor/verkstedet_ui.js').then(m => m.runRespons),
  stemmer: () => import('../../../ui/nor/verkstedet_ui.js').then(m => m.runStemmer),
};
export async function run(G, by, kind, task, extra = {}) {
  const fn = await MODS[kind]();
  return G.ui.custom(by, kind, ctx => fn({ ...ctx, task, ...extra }));
}
export async function hovedmal() { return (await import('../../../ui/nor/hovedmal.js')).getHovedmal(); }
export async function mappa(G, key, entry) { (await import('../../../ui/nor/skrivemappa.js')).addToMappa(G, key, entry); }
