// Naturfag 8. trinn, akt 1, Q3 – Bobler i lyset. The pupil walks into the naturfag room at the school
// (world/nat_rooms.js), puts on goggles by the door, and does the waterweed experiment at the teacher's
// bench (ui/nat/forsok.js): change only the distance, count bubbles, table and graph, conclusion – then
// two questions. Kaja: the word equation from cards and a short explanation in the pupil's own words
// with a concept hint (saved for the teacher). Then the class goes out again.
// The door («nr_utgang») can be used at any time; the school door takes the pupil back in.
import C from '../../../../content/nat8/tjernet/q3_bobler.js';
import { writeWithHint } from '../../nat/fritekst.js';

const INSIDE = ['briller', 'benk', 'kaja'];     // steps that happen in the room
const isIn = G => G.inside() === 'naturfagrom';

// Ingvild and Kaja wait by the school door (before and after the lesson)
function placeAtSchool(G) {
  const d = G.village.spots.skole; if (!d) return;
  const a = Math.atan2(-d.x, -d.z), side = [Math.cos(a), -Math.sin(a)];
  G.cast.get('ingvild').place(d.x + side[0] * 1.6, d.z + side[1] * 1.6, a);
  G.cast.get('kaja').place(d.x - side[0] * 1.8, d.z - side[1] * 1.8, a);
}
// …and in the room: Ingvild behind the teacher's bench, the pupils at their benches facing the board
function placeInRoom(G) {
  const room = G.rooms.naturfagrom, at = room.at;
  room.place('ingvild', ...at.ingvild, 0, 2);
  for (const id of ['kaja', 'sander', 'even']) room.place(id, ...at[id], at[id][0], -5);
}
async function goIn(G, withFade) {
  const enter = async () => { await G.enterInterior('naturfagrom'); placeInRoom(G); };
  if (withFade) await G.ui.fade(C.enterFade, enter); else await enter();
}
function goOut(G) {
  const d = G.village.spots.skole;
  G.exitInterior({ x: d.x, z: d.z, yaw: Math.atan2(d.x, d.z) });
  placeAtSchool(G);
}
const target = (G, s) => {
  if (s.step === 'skole' || (INSIDE.includes(s.step) && !isIn(G))) return 'skole';
  return ({ briller: 'briller', benk: 'benk', kaja: 'kaja' })[s.step] ?? null;
};

export default {
  async start(G, s) {
    if (s.step === 'start') { await G.ui.lines(C.call); s.step = 'skole'; }
    if (s.step === 'skole') placeAtSchool(G);
    if (INSIDE.includes(s.step)) await goIn(G, false);     // a saved game continues in the room
  },

  wants: (G, id, s) => (id === 'skole' && s.step !== 'done' && !isIn(G))
    || (isIn(G) && (id === 'nr_utgang' || (id === 'briller' && s.step === 'briller') || (id === 'benk' && s.step === 'benk'))),
  label: (G, id, s) => (id === 'skole' && !isIn(G) ? 'Gå inn på naturfagrommet' : id === 'briller' && s.step === 'briller' ? 'Ta på vernebriller' : undefined),

  async interact(G, id, s) {
    const { ui, state } = G;
    if (id === 'skole' && !isIn(G) && (s.step === 'skole' || INSIDE.includes(s.step))) {
      await goIn(G, true);
      if (s.step === 'skole') { await ui.lines(C.labIntro); s.step = 'briller'; }
      return true;
    }
    if (id === 'nr_utgang' && isIn(G)) { goOut(G); return true; }
    if (s.step === 'briller') {
      if (id === 'briller') { await ui.lines(C.briller); ui.toast('🥽 Vernebriller på'); s.step = 'benk'; return true; }
      if (id === 'ingvild') { await ui.say(C.brillerWaiting); return true; }
    }
    if (s.step === 'benk' && (id === 'benk' || id === 'ingvild')) {
      await ui.lines(C.bench);
      const { runForsok } = await import('../../../ui/nat/forsok.js');
      const r = await ui.custom(C.forsok.by, 'forsok', ctx => runForsok({ ...ctx, task: C.forsok }));
      G.bonus(r.first ? 10 : 5, 'Forsøket');
      state.choices.forsok = `Målingene dine: ${r.rows.sort((a, b) => a[0] - b[0]).map(([x, y]) => `${x} cm → ${y} bobler`).join(', ')}.`;
      ui.unlock('variabel');
      await ui.ask(C.q_uavhengig, 'bobler');
      await ui.ask(C.q_berre_lampa, 'bobler');
      s.step = 'kaja';
      return true;
    }
    if (s.step === 'kaja' && id === 'ingvild') { await ui.say(C.ingvildWaiting); return true; }
    if (s.step === 'kaja' && id === 'kaja') {
      await ui.lines(C.kaja1);
      const { runLikning } = await import('../../../ui/nat/likning.js');
      const r = await ui.custom(C.likning.by, 'likning', ctx => runLikning({ ...ctx, task: C.likning }));
      G.bonus(r.first ? 10 : 5, 'Ordlikninga');
      ui.unlock('fotosyntese');
      await writeWithHint(G, C.skriv);
      state.choices.bobler = C.choiceText;
      await ui.lines(C.outro.slice(0, -1));
      await ui.fade(C.exitFade, async () => {
        goOut(G);
        for (const id of ['sander', 'even']) G.cast.get(id).show(false);
      });
      await ui.say(C.outro[C.outro.length - 1]);
      s.step = 'done';
      G.complete();
      return true;
    }
    return false;
  },

  objective: (G, s) => (INSIDE.includes(s.step) && !isIn(G) ? C.obj.step_ute : C.obj['step_' + s.step] ?? ''),
  target,
  markers(G, s) { const t = target(G, s); return t ? [t] : []; },
};
