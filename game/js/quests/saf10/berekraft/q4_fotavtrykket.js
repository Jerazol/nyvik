// 10. trinn, akt 3, Q4 – Fotavtrykket. Back at school: the pupil's own footprint with Vilde, then the
// mayor on what one person, the kommune/Storting and the world can do – and the UN goals. Ends by
// pointing to the hearing on Storfjellet in Akt 4.
import C from '../../../../content/saf10/berekraft/q4_fotavtrykket.js';
import { school } from './common.js';

export default {
  async start(G, s) {
    const sc = school(G);
    G.cast.get('vilde').place(sc.x + 2.2, sc.z + 3.4, Math.atan2(-2.2, -3.4));
    G.cast.get('solveig').place(sc.x - 2.6, sc.z + 3.6, Math.atan2(2.6, -3.6));
    if (s.step === 'start') { await G.ui.lines(C.intro); s.step = 'vilde'; }
  },

  async interact(G, id, s) {
    const { ui, state } = G;
    if (s.step === 'vilde' && id === 'vilde') {
      await ui.lines(C.vilde1);
      const { runFotavtrykk } = await import('../../../ui/saf10/fotavtrykk.js');
      const r = await ui.custom(C.footprint.by, 'fotavtrykk', ctx => runFotavtrykk({ ...ctx, task: C.footprint }));
      state.choices.fotavtrykk = `${C.choiceText} ${C.footprint.levels[r.level].toLowerCase()} – ${r.picks.join(', ')}.`;
      G.bonus(5, 'Fotavtrykket ditt');
      ui.unlock('fotavtrykk');
      await ui.lines(C.vilde2);
      s.step = 'solveig';
      return true;
    }
    if (s.step === 'solveig' && id === 'solveig') {
      await ui.lines(C.solveig1);
      await ui.sort(C.sort_kven, 'fotavtrykk');
      await ui.ask(C.q_maal, 'fotavtrykk');
      ui.unlock('baerekraftsmaal', 'parisavtalen');
      await ui.lines(C.solveig2);
      await ui.lines(C.end);
      s.step = 'done';
      G.complete();
      return true;
    }
    return false;
  },

  objective: (G, s) => C.obj[s.step] ?? '',
  target: (G, s) => (s.step === 'vilde' ? 'vilde' : s.step === 'solveig' ? 'solveig' : null),
  markers: (G, s) => (s.step === 'vilde' ? ['vilde'] : s.step === 'solveig' ? ['solveig'] : []),
};
