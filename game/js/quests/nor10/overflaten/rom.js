// Shared by the quests of Under overflaten: people outside the school door, going in and out of the
// Skuleavisa office (world/nor_skuleavisa.js, room «skuleavisa») and where people stand inside.
export const inRoom = G => G.inside() === 'skuleavisa';
const ALL = ['viken', 'tiril', 'sander', 'kaja', 'ande', 'petter'];

export function only(G, ids) { for (const id of ALL) if (!ids.includes(id)) G.cast.get(id).show(false); }

// people in a half-circle outside the school door, facing the town
export function outside(G, ids) {
  only(G, ids);
  const d = G.village.spots.skole; if (!d) return;
  const a = Math.atan2(-d.x, -d.z), fx = Math.sin(a), fz = Math.cos(a), sx = Math.cos(a), sz = -Math.sin(a);
  ids.forEach((id, i) => {
    const k = i - (ids.length - 1) / 2, out = 1.6 + Math.abs(k) * 0.4;
    G.cast.get(id).place(d.x + fx * out + sx * k * 1.4, d.z + fz * out + sz * k * 1.4, a + k * 0.2);
  });
}
// people inside: spots = { id: [lx, lz, faceX, faceZ] } (local coordinates), others hidden
export function inside(G, spots) {
  only(G, Object.keys(spots));
  const room = G.rooms.skuleavisa; if (!room) return;
  for (const [id, [x, z, fx = 0, fz = 0]] of Object.entries(spots)) room.place(id, x, z, fx, fz);
}
export function goOut(G, people = []) {
  const d = G.village.spots.skole;
  G.exitInterior({ x: d.x, z: d.z, yaw: Math.atan2(-d.x, -d.z) + Math.PI });
  outside(G, people);
}

// The door: into the office when the quest step needs the room, out again through «ut_skuleavisa».
export async function door(G, id, s, { inSteps, setup, outPeople = [], fade = 'Du går opp trappa til redaksjonen …' }) {
  if (id === 'skole' && !inRoom(G) && inSteps.includes(s.step)) {
    await G.ui.fade(fade, async () => { await G.enterInterior('skuleavisa'); setup(G, G.rooms.skuleavisa); });
    return true;
  }
  if (id === 'ut_skuleavisa' && inRoom(G)) { await G.ui.fade('Du går ut av skolen …', async () => goOut(G, outPeople)); return true; }
  return false;
}
export const doorWants = (G, id, s, inSteps) => (id === 'skole' && !inRoom(G) && inSteps.includes(s.step)) || (id === 'ut_skuleavisa' && inRoom(G));
export const doorLabel = (G, id) => (id === 'skole' && !inRoom(G) ? 'Gå inn til Skuleavisa' : undefined);
export const viaDoor = (G, s, inSteps, inner) => (inSteps.includes(s.step) && !inRoom(G) ? 'skole' : inner);
// on start/resume: set the room up if the player is in it, otherwise clear the yard
export function restore(G, s, inSteps, setup) {
  if (!inSteps.includes(s.step)) return;
  if (inRoom(G)) setup(G, G.rooms.skuleavisa); else outside(G, []);
}

// Run a foundation UI module by name: run(G, by, 'leser', task)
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
// Write in Skriveverkstedet in the pupil's hovedmål and keep the text in Skrivemappa
export async function write(G, by, key, title, task) {
  const { getHovedmal } = await import('../../../ui/nor/hovedmal.js');
  const r = await run(G, by, 'verksted', { standard: getHovedmal(), ...task });
  const { addToMappa } = await import('../../../ui/nor/skrivemappa.js');
  addToMappa(G, key, { title, prompt: task.prompt, text: r.text, checks: r.checks, ticks: r.ticks });
  return r;
}
export const plain = async T => (await import('../../../ui/nor/leser.js')).plainText(T);
