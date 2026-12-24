// Shared by the quests of Målstriden (norsk 10, akt 3): where people stand in town, the Skuleavisa office
// (world/nor_skuleavisa.js), the council hall (world/sapmi_rooms.js, «kommunestyre», reused read-only), the two
// time-hop rooms behind the law stone (world/nor_malstriden_rom.js) and the foundation UI modules.
export const ALL = ['sander', 'kaja', 'even', 'ande', 'gudrun', 'solveig', 'aasen', 'kare', 'hilde', 'leif', 'tore', 'mina',
  'sjur', 'tora', 'gudrun_ung', 'laerer'];
export const inRoom = (G, name = 'skuleavisa') => G.inside() === name;
export function only(G, ids) { for (const id of ALL) if (!ids.includes(id)) G.cast.get(id)?.show(false); }

// someone beside a town spot, moved towards the town centre (side: sideways offset), facing the town centre
export function near(G, id, spot, dist = 1.6, side = 0) {
  const sp = G.village.spots[spot]; if (!sp) return;
  const n = Math.hypot(sp.x, sp.z) || 1, ux = -sp.x / n, uz = -sp.z / n;
  const x = sp.x + ux * dist + uz * side, z = sp.z + uz * dist - ux * side;
  G.cast.get(id).place(x, z, Math.atan2(ux, uz));
}

// people in a half-circle outside the school door, facing the town
export function outside(G, ids, spot = 'skole') {
  const d = G.village.spots[spot]; if (!d) return;
  const a = Math.atan2(-d.x, -d.z), fx = Math.sin(a), fz = Math.cos(a), sx = Math.cos(a), sz = -Math.sin(a);
  ids.forEach((id, i) => {
    const k = i - (ids.length - 1) / 2, out = 1.6 + Math.abs(k) * 0.4;
    G.cast.get(id).place(d.x + fx * out + sx * k * 1.4, d.z + fz * out + sz * k * 1.4, a + k * 0.2);
  });
}
// people inside a room: spots = { id: [lx, lz, faceX, faceZ] } (local coordinates), the others hidden
export function inside(G, name, spots) {
  only(G, Object.keys(spots));
  const room = G.rooms[name]; if (!room) return;
  for (const [id, [x, z, fx = 0, fz = 0]] of Object.entries(spots)) room.place(id, x, z, fx, fz);
}
// back out to a town spot (dist m towards the town centre), facing away from it
export function exitTo(G, spot, dist = 1.2) {
  const d = G.village.spots[spot];
  const n = Math.hypot(d.x, d.z) || 1, x = d.x - d.x / n * dist, z = d.z - d.z / n * dist;
  G.exitInterior({ x, z, yaw: Math.atan2(d.x, d.z) });
}

// ---- the Skuleavisa office: in through the town's «skole» spot, out through «ut_skuleavisa»
export async function door(G, id, s, { inSteps, setup, fade = 'Du går opp trappa til redaksjonen …', after }) {
  if (id === 'skole' && !inRoom(G) && inSteps.includes(s.step)) {
    await G.ui.fade(fade, async () => { await G.enterInterior('skuleavisa'); setup(G, G.rooms.skuleavisa); });
    return true;
  }
  if (id === 'ut_skuleavisa' && inRoom(G)) { await G.ui.fade('Du går ut av skolen …', async () => { exitTo(G, 'skole'); only(G, []); after?.(G); }); return true; }
  return false;
}
export const doorWants = (G, id, s, inSteps) => (id === 'skole' && !inRoom(G) && inSteps.includes(s.step)) || (id === 'ut_skuleavisa' && inRoom(G));
export const doorLabel = (G, id) => (id === 'skole' && !inRoom(G) ? 'Gå inn til Skuleavisa' : undefined);
export const viaDoor = (G, s, inSteps, inner) => (inSteps.includes(s.step) && !inRoom(G) ? 'skole' : inner);

// Run a foundation UI module or one of the act's own: run(G, by, 'leser', task)
const MODS = {
  leser: () => import('../../../ui/nor/leser.js').then(m => m.runLeser),
  verksted: () => import('../../../ui/nor/verksted.js').then(m => m.runVerksted),
  rekke: () => import('../../../ui/nor/rekke.js').then(m => m.runRekke),
  kart: () => import('../../../ui/nor/malstriden_kart.js').then(m => m.runKart),
  bok: () => import('../../../ui/nor/malstriden_bok.js').then(m => m.runBok),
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
