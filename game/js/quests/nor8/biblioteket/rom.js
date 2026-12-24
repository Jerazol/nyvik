// Shared by the quests of Biblioteket: people outside the library door, going in and out through it,
// and where people stand inside (world/nor_rooms.js, room «bibliotek»).
export const inLib = G => G.inside() === 'bibliotek';
const ALL = ['ragna', 'viken', 'tiril', 'kaja', 'sander', 'petter', 'even'];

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
// people inside: spots = { id: [lx, lz, faceX, faceZ] } (local coordinates), others hidden
export function inside(G, spots) {
  only(G, Object.keys(spots));
  const room = G.rooms.bibliotek; if (!room) return;
  for (const [id, [x, z, fx = 0, fz = 0]] of Object.entries(spots)) room.place(id, x, z, fx, fz);
}
export async function goIn(G, { fade, then } = {}) {
  const enter = async () => { await G.enterInterior('bibliotek'); then?.(G.rooms.bibliotek); };
  if (fade) await G.ui.fade(fade, enter); else await enter();
}
export function goOut(G, people = []) {
  const d = G.village.spots.bibliotek;
  G.exitInterior({ x: d.x, z: d.z, yaw: Math.atan2(-(d.x - -5), -(d.z - 22)) + Math.PI });
  outside(G, people);
}

// The door: into the library when the quest step needs the room, out again through «ut_bibliotek».
// opts = { inSteps: [...], setup: (G, room) => …, outPeople: [...] }. Returns true if it handled the id.
export async function door(G, id, s, { inSteps, setup, outPeople = [], fade = 'Du går inn i biblioteket …' }) {
  if (id === 'bibliotek' && !inLib(G) && inSteps.includes(s.step)) { await goIn(G, { fade, then: room => setup(G, room) }); return true; }
  if (id === 'ut_bibliotek' && inLib(G)) { await G.ui.fade('Du går ut av biblioteket …', async () => goOut(G, outPeople)); return true; }
  return false;
}
export const doorWants = (G, id, s, inSteps) => (id === 'bibliotek' && !inLib(G) && inSteps.includes(s.step)) || (id === 'ut_bibliotek' && inLib(G));
export const doorLabel = (G, id) => (id === 'bibliotek' && !inLib(G) ? 'Gå inn i biblioteket' : undefined);
// the compass: the door while the room is needed but the player is outside
export const viaDoor = (G, s, inSteps, inner) => (inSteps.includes(s.step) && !inLib(G) ? 'bibliotek' : inner);

// Run a foundation UI module by name: ui(G, by, 'leser', task) etc.
const MODS = {
  leser: () => import('../../../ui/nor/leser.js').then(m => m.runLeser),
  verksted: () => import('../../../ui/nor/verksted.js').then(m => m.runVerksted),
  vol: () => import('../../../ui/nor/vol.js').then(m => m.runVol),
  tankekart: () => import('../../../ui/nor/tankekart.js').then(m => m.runTankekart),
  scena: () => import('../../../ui/nor/scena.js').then(m => m.runScena),
  valg: () => import('../../../ui/nor/nor_ui.js').then(m => m.runChoice),
  lesemaate: () => import('../../../ui/nor/lesemaate.js').then(m => m.runLesemaate),
};
export async function run(G, by, kind, task, extra = {}) {
  const fn = await MODS[kind]();
  return G.ui.custom(by, kind, ctx => fn({ ...ctx, task, ...extra }));
}
