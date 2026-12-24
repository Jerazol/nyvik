// Naturfag 8. trinn, akt 2, Q4 – Rapporten. In the naturfag room: build the lab report from the pulse
// experiment (ui/nat/rapport.js – the pieces carry the pupil's own hypothesis and averages from q3), then
// find four mistakes in Sander's report. The finished report is kept in state.texts for the teacher.
import C from '../../../../content/nat8/forskar/q4_rapporten.js';
import { inRoom, atSchool, hide, placeIn, goIn as enter, goOut } from './rom.js';

const ROOM = 'naturfagrom';
const INSIDE = ['rapport', 'sander'];
const isIn = G => inRoom(G, ROOM);
function setup(G, room) {
  const at = room.at;
  placeIn(G, ROOM, { ingvild: [...at.ingvild, 0, 2], kaja: [...at.kaja, -3.4, -0.6], sander: [...at.sander, 3.0, -0.6], even: [...at.even, 3.8, 2.0] });
  room.board?.('Labrapporten', 'Kan ein annan klasse gjere det same forsøket?');
}
const goIn = (G, fade) => enter(G, ROOM, { fade: fade && C.enterFade, then: room => setup(G, room) });
const target = (G, s) => {
  if (s.step === 'skole' || (INSIDE.includes(s.step) && !isIn(G))) return 'skole';
  return ({ rapport: 'benk', sander: 'sander' })[s.step] ?? null;
};
// the report pieces, filled in with the pupil's own results from q3
function cards(G) {
  const p = G.state.q.pulsen ?? {}, hypo = p.hypo ?? 0, avg = p.data?.avg ?? [76, 131];
  const R = C.rapport;
  return R.cards.map(([t, k]) => [t.replace('{hypo}', R.hypos[hypo]).replace('{rest}', avg[0]).replace('{after}', avg[1])
    .replace('{conclusion}', R.conclusions[hypo === 0 ? 0 : 1]), k]);
}

export default {
  async start(G, s) {
    if (s.step === 'start') { atSchool(G, ['ingvild']); await G.ui.lines(C.call); s.step = 'skole'; }
    if (s.step === 'skole') atSchool(G, ['ingvild']);
    if (INSIDE.includes(s.step)) await goIn(G, false);
  },

  wants: (G, id, s) => (id === 'skole' && s.step !== 'done' && !isIn(G))
    || (isIn(G) && (id === 'nr_utgang' || (id === 'benk' && s.step === 'rapport'))),
  label: (G, id, s) => (id === 'skole' && !isIn(G) ? 'Gå inn på naturfagrommet' : id === 'benk' && s.step === 'rapport' ? 'Sett sammen labrapporten' : undefined),

  async interact(G, id, s) {
    const { ui, state } = G;
    if (id === 'skole' && !isIn(G) && (s.step === 'skole' || INSIDE.includes(s.step))) {
      await goIn(G, true);
      if (s.step === 'skole') { await ui.lines(C.intro); s.step = 'rapport'; }
      return true;
    }
    if (id === 'nr_utgang' && isIn(G)) { goOut(G, ['ingvild']); return true; }
    if (s.step === 'rapport') {
      if (id === 'ingvild') { await ui.say(C.benchWaiting); return true; }
      if (id !== 'benk') return false;
      await ui.lines(C.bench);
      const { runRapport } = await import('../../../ui/nat/rapport.js');
      const task = { ...C.rapport, cards: cards(G) };
      const r = await ui.custom(task.by, 'rapport', ctx => runRapport({ ...ctx, task }));
      G.bonus(r.first ? 15 : 5, 'Labrapporten');
      state.texts[C.reportKey] = r.text;
      ui.unlock('labrapport');
      await ui.ask(C.q_feilkjelder, 'rapporten');
      ui.unlock('feilkilde');
      await ui.lines(C.toSander);
      s.step = 'sander';
      return true;
    }
    if (s.step === 'sander') {
      if (id === 'ingvild' || id === 'benk') { await ui.say(C.sanderWaiting); return true; }
      if (id !== 'sander') return false;
      await ui.lines(C.sander);
      const { runFeil } = await import('../../../ui/nat/rapport.js');
      const r = await ui.custom(C.feil.by, 'feil', ctx => runFeil({ ...ctx, task: C.feil }));
      G.bonus(r.first ? 10 : 5, 'Feilene i rapporten');
      await ui.ask(C.q_sander, 'rapporten');
      ui.unlock('konklusjon');
      await ui.lines(C.outro);
      state.choices.rapporten = C.choiceText;
      await ui.fade(C.exitFade, async () => { goOut(G); hide(G, ['ingvild', 'kaja', 'sander', 'even']); });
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
