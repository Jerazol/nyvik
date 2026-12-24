// Naturfag 8. trinn, akt 2, Q3 – Pulsen. In the gym (world/forskar_rooms.js): the pupil picks a
// hypothesis, sorts the variables, takes the 3-click risk check (ui/nat/risiko.js), and measures the
// pulse of Petter and four classmates at rest and after jumping jacks (ui/nat/forskar_puls.js): a table,
// a bar chart and the average. The data are kept in s.data for the lab report (q4) and the poster.
import C from '../../../../content/nat8/forskar/q3_pulsen.js';
import { inRoom, atSchool, hide, placeIn, goIn as enter, goOut } from './rom.js';

const ROOM = 'gymsal';
const INSIDE = ['ingvild', 'maale'];
const CLASS = ['petter', 'kaja', 'sander'];      // the others are still changing (fewer people in view on slow laptops)
const isIn = G => inRoom(G, ROOM);
function setup(G, room) {
  const at = room.at, spots = { ingvild: [...at.ingvild, 0, 0] };
  for (const id of CLASS) spots[id] = [...at[id], at[id][0], 0];
  placeIn(G, ROOM, spots);
}
const goIn = (G, fade) => enter(G, ROOM, { fade: fade && C.enterFade, then: room => setup(G, room) });
const target = (G, s) => {
  if (s.step === 'skole' || (INSIDE.includes(s.step) && !isIn(G))) return 'skole';
  return ({ ingvild: 'ingvild', maale: 'petter' })[s.step] ?? null;
};

export default {
  async start(G, s) {
    if (s.step === 'start') { atSchool(G, ['ingvild', 'petter']); await G.ui.lines(C.call); s.step = 'skole'; }
    if (s.step === 'skole') atSchool(G, ['ingvild', 'petter']);
    if (INSIDE.includes(s.step)) await goIn(G, false);
  },

  wants: (G, id, s) => (id === 'skole' && s.step !== 'done' && !isIn(G))
    || (isIn(G) && (id === 'gym_utgang' || (id === 'gym_bord' && INSIDE.includes(s.step)))),
  label: (G, id, s) => (id === 'skole' && !isIn(G) ? 'Gå til gymsalen' : id === 'petter' && s.step === 'maale' ? 'Mål pulsen til Petter' : undefined),

  async interact(G, id, s) {
    const { ui, state } = G;
    if (id === 'skole' && !isIn(G) && (s.step === 'skole' || INSIDE.includes(s.step))) {
      await goIn(G, true);
      if (s.step === 'skole') { await ui.lines(C.gymIntro); s.step = 'ingvild'; }
      return true;
    }
    if (id === 'gym_utgang' && isIn(G)) { goOut(G, ['ingvild', 'petter']); return true; }
    if (s.step === 'ingvild' && (id === 'ingvild' || id === 'gym_bord')) {
      const h = await ui.choose('ingvild', C.hypoText, C.hypos);
      s.hypo = h;
      state.choices.hypo_puls = C.hypoChoice.replace('{h}', C.hypos[h]);
      await ui.lines(C.hypoReply);
      await ui.sort(C.vars, 'pulsen');
      ui.unlock('uavhengig', 'avhengig', 'kontrollert');
      await ui.say(C.riskIntro);
      const { runRisiko } = await import('../../../ui/nat/risiko.js');
      const r = await ui.custom(C.risk.by, 'risiko', ctx => runRisiko({ ...ctx, task: C.risk }));
      if (r.first) G.bonus(5, 'Risikosjekken');
      await ui.lines(C.toPetter);
      s.step = 'maale';
      return true;
    }
    if (s.step === 'maale') {
      if (id === 'ingvild' || id === 'gym_bord') { await ui.say(C.ingvildWaiting); return true; }
      if (id !== 'petter') return false;
      await ui.lines(C.petter);
      const { runPuls } = await import('../../../ui/nat/forskar_puls.js');
      const r = await ui.custom(C.puls.by, 'puls', ctx => runPuls({ ...ctx, task: C.puls }));
      G.bonus(r.first ? 10 : 5, 'Pulsmålingene');
      s.data = { rows: r.rows, avg: r.avg };
      state.choices.puls = C.dataChoice.replace('{rest}', r.avg[0]).replace('{after}', r.avg[1]);
      ui.unlock('maling', 'gjennomsnitt');
      await ui.ask(C.q_avhengig, 'pulsen');
      await ui.ask(C.q_fleire, 'pulsen');
      await ui.say(s.hypo === 0 ? C.hypoCheck.up : C.hypoCheck.other);
      await ui.lines(C.outro);
      await ui.fade(C.exitFade, async () => { goOut(G); hide(G, ['ingvild', ...CLASS, 'tiril', 'even']); });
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
