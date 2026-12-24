// KRLE 8. trinn, akt III, Q4 – Året rundt. Noa at the café: the Jewish year as a wheel (ui/krle/jodedom_kalender.js),
// her bat mitzvah and a question. Then Lina and Kaja plan the end-of-term menu: a multi-correct question that
// fits kosher-ish, halal and vegetarian.
import C from '../../../../content/krle8/jodedom/q4_aaret.js';
import { record } from '../../krle/felles.js';
import { inTown, near, hideAll } from './felles.js';

function place(G, s) {
  near(G, 'noa', 'kafe', 1.3, 0.9);
  if (s.step === 'meny') { near(G, 'lina', 'kafe', -1.2, 1.0); near(G, 'kaja', 'kafe', -0.2, 1.8); }
}
const target = (G, s) => ({ noa: 'noa', meny: 'lina' })[s.step] ?? null;

export default {
  async start(G, s) {
    if (s.step === 'start') { inTown(G); await G.ui.lines(C.call); s.step = 'noa'; }
    if (s.step !== 'done') place(G, s);
  },
  wants: () => false,
  label(G, id, s) {
    if (s.step === 'noa' && id === 'noa') return 'Hjelp Noa med plakaten';
    if (s.step === 'meny' && ['lina', 'kaja', 'noa'].includes(id)) return 'Planlegg maten til juleavslutningen';
    return undefined;
  },
  async interact(G, id, s) {
    const { ui, state } = G;
    if (s.step === 'noa' && id === 'noa') {
      await ui.lines(C.noa);
      const { runKalender } = await import('../../../ui/krle/jodedom_kalender.js');
      const r = await ui.custom('noa', 'kalender', ctx => runKalender({ ...ctx, task: C.kalender }));
      G.bonus(r?.first ? 10 : 5, 'Årshjulet');
      await ui.lines(C.bat);
      ui.unlock('bar_mitzvah');
      await ui.ask(C.q_bat, 'aaret');
      record(G, ...C.clip);
      s.step = 'meny'; place(G, s);
      return true;
    }
    if (s.step === 'meny' && ['lina', 'kaja', 'noa'].includes(id)) {
      await ui.lines(C.meny);
      ui.unlock('kosher');
      await ui.ask(C.q_meny, 'aaret');
      await ui.lines(C.menyEnd);
      hideAll(G, ['noa', 'lina', 'kaja']);
      state.choices.aaret = C.choiceText;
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
