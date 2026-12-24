// Naturfag 10. trinn, akt 2 «Arven», Q4 – Arv og miljø. At the fountain on Brønntorget: Sander asks
// about mutants; Ingvild explains mutations as typos and the pupil sorts examples (no effect, harmful,
// useful). Kaja on identical twins raised apart – natural clones that are still not alike. Ingvild gives
// a careful introduction to epigenetics, and the pupil explains heredity and environment in their own
// words (a concept hint, saved for the teacher).
import C from '../../../../content/nat10/arven/q4_miljo.js';
import { writeWithHint } from '../../nat/fritekst.js';

// around the fountain (spot «fountain», 0, 2.9): Ingvild, Sander and Kaja
const AT = { ingvild: [-2.0, 5.4], sander: [1.6, 5.8], kaja: [3.2, 3.6] };
function gather(G) {
  for (const [id, [x, z]] of Object.entries(AT)) G.cast.get(id).place(x, z, Math.atan2(0.4 - x, 7.6 - z));
  for (const id of ['tiril', 'gudrun']) G.cast.get(id).show(false);
}
const target = (G, s) => (s.step === 'torget' ? 'sander' : s.step === 'kaja' ? 'kaja' : null);

export default {
  async start(G, s) {
    if (G.inside()) {          // the act comes from Gudrun's greenhouse
      await G.ui.fade(C.leaveFade, async () => { G.exitInterior({ x: 0.4, z: 9.6, yaw: 0 }); gather(G); });
    } else gather(G);
    if (s.step === 'start') { await G.ui.lines(C.call); s.step = 'torget'; }
  },
  wants: () => false,
  label: (G, id, s) => (id === target(G, s) ? `Snakk med ${G.cast.get(id).name}` : undefined),

  async interact(G, id, s) {
    const { ui, state } = G;
    if (s.step === 'torget' && id === 'sander') {
      await ui.lines(C.sander1);
      await ui.sort(C.sort_mutasjon, 'miljo');
      await ui.ask(C.q_mutasjon, 'miljo');
      ui.unlock('mutasjon');
      await ui.lines(C.sander2);
      s.step = 'kaja';
      return true;
    }
    if (s.step === 'kaja' && id === 'kaja') {
      await ui.lines(C.kaja1);
      await ui.ask(C.q_tvilling, 'miljo');
      ui.unlock('klon');
      await ui.lines(C.epi);
      ui.unlock('epigenetikk');
      await writeWithHint(G, C.skriv);
      await ui.lines(C.outro);
      state.choices.miljo = C.choiceText;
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
