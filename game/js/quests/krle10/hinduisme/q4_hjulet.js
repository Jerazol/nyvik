// KRLE 10. trinn, akt 2, Q4 – Hjulet. On the bench by the fountain: the wheel of samsara with Abi
// (ui/krle/hjul.js), then Sander and Kumaran on caste – religion or society? The pupil takes a stance and
// then gives the strongest argument for a view they do not hold.
import C from '../../../../content/krle10/hinduisme/q4_hjulet.js';
import { who, dressTown, stand } from './felles.js';

const people = (G, s) => who(G, s.step === 'debatt' ? { abi: 'abiBench', sander: 'sanderBench', kumaran: 'kumaranBench' } : { abi: 'abiBench' }, 'bench');

export default {
  async start(G, s) {
    dressTown(G);
    if (s.step === 'start') { s.step = 'abi'; people(G, s); await G.ui.lines(C.call); return; }
    people(G, s);
  },
  wants: () => false,
  label: () => undefined,

  async interact(G, id, s) {
    const { ui, state } = G;
    if (s.step === 'abi' && id === 'abi') {
      await ui.lines(C.abi);
      const { runHjul } = await import('../../../ui/krle/hjul.js');
      const r = await ui.custom(C.hjul.by, 'hjul', ctx => runHjul({ ...ctx, task: C.hjul }));
      G.bonus(r.first ? 10 : 5, 'Samsara-hjulet');
      state.results.push({ quest: 'hjulet', q: 'Samsara-hjulet', firstTry: r.first });
      ui.unlock('samsara', 'karma', 'atman', 'dharma', 'moksha');
      await ui.ask(C.q_karma, 'hjulet');
      s.step = 'debatt'; people(G, s);
      stand(G, G.krleH.spots.bench, G.krleH.spots.sanderBench);
      return true;
    }
    if (s.step === 'debatt' && ['abi', 'sander', 'kumaran'].includes(id)) {
      await ui.lines(C.debate);
      ui.unlock('kaste', 'renhet');
      const k = await ui.choose(C.view.by, C.view.text, C.view.options);
      state.choices.kasteSyn = C.view.options[k];
      await ui.lines(C.viewReply[k]);
      await ui.ask(C.steelman[k], 'hjulet');
      await ui.ask(C.q_kaste, 'hjulet');
      await ui.lines(C.outro);
      state.choices.hjulet = C.choiceText[k];
      s.step = 'done';
      G.complete();
      return true;
    }
    return false;
  },
  objective: (G, s) => C.obj['step_' + s.step] ?? '',
  target: (G, s) => (s.step === 'abi' ? 'abi' : s.step === 'debatt' ? 'kumaran' : null),
  markers: (G, s) => (s.step === 'abi' ? ['abi'] : s.step === 'debatt' ? ['kumaran'] : []),
};
