// Naturfag 8. trinn, akt 2, Q1 – Korleis kan vi vite? Two rumours on the class chat (the phone, key M).
// At the school door: Ingvild sorts claims (testable / not testable / already known) and asks which
// question can be tested; Even turns the rumours into testable questions and hypotheses
// (ui/nat/forskar_hypo.js); Petter checks the rumour's source with the source magnifier (ui/kildelupen.js).
import C from '../../../../content/nat8/forskar/q1_vite.js';
import { atSchool } from './rom.js';

const PEOPLE = ['ingvild', 'even', 'petter'];
const target = (G, s) => ({ ingvild: 'ingvild', even: 'even', petter: 'petter' })[s.step] ?? null;

export default {
  async start(G, s) {
    atSchool(G, PEOPLE);
    if (s.step === 'start') {
      G.phone?.post(C.postMoon);
      G.phone?.post(C.postWater);
      await G.ui.lines(C.intro);
      s.step = 'ingvild';
    }
  },

  async interact(G, id, s) {
    const { ui, state } = G;
    if (s.step === 'ingvild' && id === 'ingvild') {
      await ui.lines(C.meet);
      await ui.sort(C.sort, 'vite');
      await ui.ask(C.q_teste, 'vite');
      ui.unlock('problemstilling');
      await ui.lines(C.toEven);
      s.step = 'even';
      return true;
    }
    if (s.step === 'even') {
      if (id === 'ingvild') { await ui.say(C.ingvildWaiting); return true; }
      if (id !== 'even') return false;
      await ui.lines(C.even);
      const { runHypotese } = await import('../../../ui/nat/forskar_hypo.js');
      const r = await ui.custom(C.hypo.by, 'hypotese', ctx => runHypotese({ ...ctx, task: C.hypo }));
      G.bonus(r.first ? 10 : 5, 'Hypotesene');
      state.choices.hypoteser = `Hypotesene dine om ryktene: «${r.hypos.join('» og «')}»`;
      ui.unlock('hypotese');
      await ui.ask(C.q_hypotese, 'vite');
      await ui.lines(C.afterHypo);
      s.step = 'petter';
      return true;
    }
    if (s.step === 'petter') {
      if (id === 'even') { await ui.say(C.evenWaiting); return true; }
      if (id !== 'petter') return false;
      await ui.lines(C.petter);
      ui.close();
      const { inspect } = await import('../../../ui/kildelupen.js');
      const r = await inspect(ui, C.post);
      state.results.push({ quest: 'vite', q: 'Kildelupen: ryktet om Myrtjernet', firstTry: r.correct });
      if (r.correct) G.bonus(5, 'riktig vurdert');
      await ui.lines(C.outro);
      state.choices.vite = C.choiceText;
      s.step = 'done';
      G.complete();
      return true;
    }
    return false;
  },

  objective: (G, s) => C.obj['step_' + s.step] ?? '',
  target,
  markers(G, s) { const t = target(G, s); return t ? [t] : []; },
};
