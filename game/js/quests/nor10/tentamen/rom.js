// Shared by the quests of Tentamen. Three rooms, all reached through the school door (spot «skole»):
//   eksamen    – the exam classroom (world/nor_tentamen.js), out through «ut_eksamen»
//   samtale    – the fagsamtale room, through the door «eks_samtale» in the exam room, back through «ut_samtale»
//   skuleavisa – the Skuleavisa office (world/nor_skuleavisa.js, shared), out through «ut_skuleavisa»
// A quest gives a plan { step: room } and a setup { room: (G, room) => … } that places people inside.
const ALL = ['viken', 'solveig', 'even', 'ande', 'kaja', 'sander', 'hauge'];
const FADE = {
  eksamen: 'Du går inn i klasserommet. Pultene står én og én, som på eksamen …',
  samtale: 'Du banker på døra til samtalerommet og går inn …',
  skuleavisa: 'Du går opp trappa til redaksjonen …',
};
const LABEL = { eksamen: 'Gå inn i klasserommet', skuleavisa: 'Gå inn til Skuleavisa' };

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
// people inside: spots = { id: [lx, lz, faceX, faceZ] } (local coordinates), others hidden;
// [lx, lz, 'sit'] seats the person on the chair at (lx, lz), facing the whiteboard
export function inside(G, name, spots) {
  only(G, Object.keys(spots));
  const room = G.rooms[name]; if (!room) return;
  for (const [id, [x, z, fx = 0, fz = 0]] of Object.entries(spots)) {
    if (fx === 'sit') room.sit(id, x, z, x, -10); else room.place(id, x, z, fx, fz);
  }
}
export function goOut(G, people = []) {
  const d = G.village.spots.skole;
  G.exitInterior({ x: d.x, z: d.z, yaw: Math.atan2(-d.x, -d.z) + Math.PI });
  outside(G, people);
}
const firstRoom = r => (r === 'samtale' ? 'eksamen' : r);
async function enter(G, name, setup) {
  const room = await G.enterInterior(name);
  setup[name]?.(G, room);
}

// The doors. plan[s.step] names the room the step happens in (undefined: outdoors).
export async function door(G, id, s, plan, setup, { outPeople = [], onOut } = {}) {
  const want = plan[s.step], cur = G.inside();
  s.door = (s.door ?? 0) + 1;      // counts passages (the quest state changes, so tests see progress)
  if (id === 'skole' && !cur && want) { const r = firstRoom(want); await G.ui.fade(FADE[r], () => enter(G, r, setup)); return true; }
  if (id === 'eks_samtale' && cur === 'eksamen' && want === 'samtale') { await G.ui.fade(FADE.samtale, () => enter(G, 'samtale', setup)); return true; }
  if (id === 'ut_samtale' && cur === 'samtale') {
    await G.ui.fade('Du går tilbake til klasserommet …', async () => {
      const ex = G.rooms.eksamen ?? await G.enterInterior('eksamen');
      const d = ex.spots.eks_samtale;
      await G.enterInterior('eksamen', { x: d.x + 0.8, z: d.z, yaw: -Math.PI / 2 });
      setup.eksamen?.(G, G.rooms.eksamen);
    });
    return true;
  }
  if ((id === 'ut_eksamen' && cur === 'eksamen') || (id === 'ut_skuleavisa' && cur === 'skuleavisa')) {
    await G.ui.fade('Du går ut av skolen …', async () => { goOut(G, outPeople); onOut?.(G); }); return true;
  }
  s.door--;
  return false;
}
export const doorWants = (G, id, s, plan) => {
  const want = plan[s.step], cur = G.inside();
  return (id === 'skole' && !cur && !!want) || (id === 'eks_samtale' && cur === 'eksamen' && want === 'samtale')
    || (id === 'ut_samtale' && cur === 'samtale') || (id === 'ut_eksamen' && cur === 'eksamen') || (id === 'ut_skuleavisa' && cur === 'skuleavisa');
};
export const doorLabel = plan => (G, id, s) => {
  if (id === 'skole' && !G.inside() && plan[s.step]) return LABEL[firstRoom(plan[s.step])];
  if (id === 'eks_samtale' && plan[s.step] === 'samtale') return 'Gå inn i samtalerommet';
  return undefined;
};
// where the marker goes: the next door on the way to the step's room, or `inner` once there
export function viaDoor(G, s, plan, inner) {
  const want = plan[s.step], cur = G.inside();
  if (!want) return cur ? { eksamen: 'ut_eksamen', samtale: 'ut_samtale', skuleavisa: 'ut_skuleavisa' }[cur] : inner;
  if (cur === want) return inner;
  if (want === 'samtale' && cur === 'eksamen') return 'eks_samtale';
  if (cur === 'samtale') return 'ut_samtale';
  if (cur) return { eksamen: 'ut_eksamen', skuleavisa: 'ut_skuleavisa' }[cur];
  return 'skole';
}
// on start/resume: set the room up if the player is in it, otherwise clear the yard
export function restore(G, s, plan, setup, outPeople = []) {
  const cur = G.inside();
  if (cur && G.rooms[cur]) setup[cur]?.(G, G.rooms[cur]);
  else outside(G, outPeople);
}

// Run a foundation UI module (or one of the act's own) by name: run(G, by, 'leser', task)
const MODS = {
  leser: () => import('../../../ui/nor/leser.js').then(m => m.runLeser),
  verksted: () => import('../../../ui/nor/verksted.js').then(m => m.runVerksted),
  rekke: () => import('../../../ui/nor/rekke.js').then(m => m.runRekke),
  valg: () => import('../../../ui/nor/nor_ui.js').then(m => m.runChoice),
  venn: () => import('../../../ui/nor/tentamen_venn.js').then(m => m.runVenn2),
  samtale: () => import('../../../ui/nor/tentamen_samtale.js').then(m => m.runSamtale),
};
export async function run(G, by, kind, task, extra = {}) {
  const fn = await MODS[kind]();
  return G.ui.custom(by, kind, ctx => fn({ ...ctx, task, ...extra }));
}
// Write in Skriveverkstedet and keep the text in Skrivemappa. The summary (ui/summary.js) shows
// state.texts, so the checklist is added there as a last line.
const CHECK = { words: 'lengde', sentences: 'setninger', paragraphs: 'avsnitt', concepts: 'fagord', quote: 'sitat', capitals: 'stor bokstav', connectives: 'bindeord', standard: 'målform' };
export async function write(G, by, key, title, task) {
  const { getHovedmal } = await import('../../../ui/nor/hovedmal.js');
  const r = await run(G, by, 'verksted', { standard: getHovedmal(), ...task });
  const { addToMappa } = await import('../../../ui/nor/skrivemappa.js');
  addToMappa(G, key, { title, prompt: task.prompt, text: r.text, checks: r.checks, ticks: r.ticks });
  const ok = Object.entries(r.checks).filter(([, v]) => v).map(([k]) => CHECK[k] ?? k);
  const no = Object.entries(r.checks).filter(([, v]) => !v).map(([k]) => CHECK[k] ?? k);
  G.state.texts[title] = `${r.text}\n\nSjekkliste: ${ok.map(k => '✓ ' + k).join(' · ')}${no.length ? ' · Sjekk: ' + no.join(', ') : ''}`;
  G.save();
  return r;
}
export const plain = async T => (await import('../../../ui/nor/leser.js')).plainText(T);
