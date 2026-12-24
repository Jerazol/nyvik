// Naturfag 8. trinn, akt 2, Q5 – Mitt eget forsøk. In the naturfag room: pick one of four experiment
// kits, plan it (variables and a hypothesis), take the 3-click risk check and run it three times per
// group with realistic noise (ui/nat/forskar_eget.js), judge whether the data support the hypothesis,
// and write the conclusion. Then the class tests the rumour from q1 at Myrtjernet: water samples, a day
// in the incubator and a colony count (ui/nat/forskar_bakterie.js). The result goes on the class chat.
import C from '../../../../content/nat8/forskar/q5_forsok.js';
import { writeWithHint } from '../../nat/fritekst.js';
import { inRoom, atSchool, hide, placeIn, goIn as enter, goOut, kitProps, hideKits } from './rom.js';

const ROOM = 'naturfagrom';
const INSIDE = ['velg', 'tjern'];
const KEYS = Object.keys(C.experiments);
const isIn = G => inRoom(G, ROOM);
// at the pond: the sample spot out on the jetty, and where everyone stands on the east shore
const POND = { spot: [-41.8, 6.0], player: [-38.4, 6.0], ingvild: [-37.0, 7.9], even: [-37.2, 4.2], petter: [-36.0, 6.2] };

function setup(G, room) {
  kitProps(G);
  const at = room.at;
  placeIn(G, ROOM, { ingvild: [...at.ingvild, 0, 2], kaja: [...at.kaja, -3.4, -0.6], even: [...at.even, 3.8, 2.0], petter: [3.0, 0.4, 3.0, -0.6] });
  room.board?.('Mitt eget forsøk', 'Plan · risikosjekk · forsøk · konklusjon');
}
const goIn = (G, fade) => enter(G, ROOM, { fade: fade && C.enterFade, then: room => setup(G, room) });
function atPond(G) {
  G.village.spots.vassprove = { id: 'vassprove', x: POND.spot[0], z: POND.spot[1], r: 2.0, label: 'Prøveflaskene på brygga' };
  for (const id of ['ingvild', 'even', 'petter']) { const [x, z] = POND[id]; G.cast.get(id).place(x, z, Math.atan2(POND.spot[0] - x, POND.spot[1] - z)); }
}
const target = (G, s) => {
  if (s.step === 'skole' || (INSIDE.includes(s.step) && !isIn(G))) return 'skole';
  return ({ velg: 'kassene', tjern: 'ingvild', prove: 'vassprove' })[s.step] ?? null;
};

export default {
  async start(G, s) {
    if (s.step === 'start') { atSchool(G, ['ingvild', 'kaja']); await G.ui.lines(C.call); s.step = 'skole'; }
    if (s.step === 'skole') atSchool(G, ['ingvild', 'kaja']);
    if (INSIDE.includes(s.step)) await goIn(G, false);
    if (s.step === 'prove') atPond(G);
  },

  wants: (G, id, s) => (id === 'skole' && (s.step === 'skole' || INSIDE.includes(s.step)) && !isIn(G))
    || (isIn(G) && (id === 'nr_utgang' || (id === 'kassene' && s.step === 'velg')))
    || (id === 'vassprove' && s.step === 'prove'),
  label: (G, id, s) => (id === 'skole' && !isIn(G) ? 'Gå inn på naturfagrommet' : id === 'kassene' ? 'Velg et forsøk' : undefined),

  async interact(G, id, s) {
    const { ui, state } = G;
    if (id === 'skole' && !isIn(G) && (s.step === 'skole' || INSIDE.includes(s.step))) {
      await goIn(G, true);
      if (s.step === 'skole') { await ui.lines(C.intro); s.step = 'velg'; }
      return true;
    }
    if (id === 'nr_utgang' && isIn(G)) { goOut(G, ['ingvild', 'kaja']); return true; }
    if (s.step === 'velg') {
      if (id === 'ingvild') { await ui.say(C.kitsWaiting); return true; }
      if (id !== 'kassene') return false;
      const k = KEYS[await ui.choose('ingvild', C.pickText, KEYS.map(k => C.experiments[k].pick))];
      const E = C.experiments[k];
      const { runPlan, runTrials } = await import('../../../ui/nat/forskar_eget.js');
      const plan = await ui.custom(E.plan.by, 'plan', ctx => runPlan({ ...ctx, task: E }));
      G.bonus(plan.first ? 10 : 5, 'Forsøksplanen');
      const { runRisiko } = await import('../../../ui/nat/risiko.js');
      const risk = await ui.custom(C.risk[k].by, 'risiko', ctx => runRisiko({ ...ctx, task: C.risk[k] }));
      if (risk.first) G.bonus(5, 'Risikosjekken');
      const run = await ui.custom(E.plan.by, 'forsok', ctx => runTrials({ ...ctx, task: { name: E.name, run: E.run, judge: C.judge, accept: E.support[plan.hypo] } }));
      G.bonus(run.first ? 10 : 5, 'Vurderingen av dataene');
      const avgs = run.rows.map(([l, , a]) => [l, a]);
      s.result = { exp: k, hypo: plan.hypo, avgs, judge: run.judge };
      state.choices.eget = C.choiceText.replace('{exp}', E.question).replace('{hypo}', E.plan.hypos[plan.hypo])
        .replace('{avgs}', avgs.map(([l, a]) => `${l} ${String(a).replace('.', ',')} ${E.run.unit}`).join(', ')).replace('{judge}', C.judge.options[run.judge].toLowerCase());
      state.texts['Planen for mitt eget forsøk'] = plan.text;
      ui.unlock('forsok');
      await ui.ask(C.q_likt[k], 'eget');
      await ui.ask(C.q_neste, 'eget');
      const w = await writeWithHint(G, C.skriv);
      s.conclusion = w.text;
      s.step = 'tjern';
      return true;
    }
    if (s.step === 'tjern' && id === 'ingvild') {
      await ui.lines(C.toPond);
      await ui.fade(C.pondFade, async () => {
        G.exitInterior({ x: POND.player[0], z: POND.player[1], yaw: Math.atan2(-(POND.spot[0] - POND.player[0]), -(POND.spot[1] - POND.player[1])) });
        hide(G, ['kaja']); hideKits(G);
        atPond(G);
      });
      await ui.lines(C.pond);
      s.step = 'prove';
      return true;
    }
    if (s.step === 'prove') {
      if (id === 'ingvild') { await ui.say(C.pondWaiting); return true; }
      if (id !== 'vassprove') return false;
      const { runBakterie } = await import('../../../ui/nat/forskar_bakterie.js');
      const r = await ui.custom(C.bakterie.by, 'bakterie', ctx => runBakterie({ ...ctx, task: C.bakterie }));
      G.bonus(r.first ? 10 : 5, 'Vannprøvene');
      state.choices.vannprove = C.pondChoice;
      ui.unlock('observasjon');
      await ui.lines(C.after);
      G.phone?.post(C.petterPost);
      await ui.lines(C.outro);
      delete G.village.spots.vassprove;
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
