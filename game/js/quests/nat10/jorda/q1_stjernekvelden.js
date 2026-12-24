// Naturfag 10. trinn, akt 1, Q1 – Stjernekvelden. Ingvild presents the exhibition outside the library;
// in the evening the class takes the bus up to Storfjellet (night look on the plateau). Kristian shows
// the Andromeda galaxy and explains redshift; Kaja's balloon universe on the experiment bench
// (ui/nat/forsok.js with the balloon model from ui/nat/jorda_ballong.js), then Big Bang, one question,
// a sort (what the model gets right and wrong) and one more question. The act stays on the mountain
// for Q2.
import C from '../../../../content/nat10/jorda/q1_stjernekvelden.js';
import { onMountain, stand } from './felles.js';

const UP = ['kristian', 'benk'];
const target = (G, s) => ({ ingvild: 'ingvild', kristian: 'kristian', benk: 'kaja' })[s.step] ?? null;

export default {
  async start(G, s) {
    if (s.step === 'start') { await G.ui.lines(C.recap); s.step = 'ingvild'; }
    if (UP.includes(s.step)) onMountain(G);
  },

  wants: () => false,
  label: (G, id, s) => (s.step === 'kristian' && id === 'kristian' ? 'Se i teleskopet' : s.step === 'benk' && id === 'kaja' ? 'Ballongmodellen' : undefined),

  async interact(G, id, s) {
    const { ui, state } = G;
    if (s.step === 'ingvild' && id === 'ingvild') {
      await ui.lines(C.intro);
      await ui.lines(C.plan);
      await ui.fade(C.busFade, async () => {
        onMountain(G);
        stand(G, G.jorda.spots.arrive, G.jorda.spots.kristian);
      });
      await ui.lines(C.arrive);
      s.step = 'kristian';
      return true;
    }
    if (s.step === 'kristian' && id === 'ingvild') { await ui.say(C.ingvildWaiting); return true; }
    if (s.step === 'kristian' && id === 'kristian') {
      await ui.lines(C.telescope);
      ui.unlock('galakse', 'rodforskyvning');
      s.step = 'benk';
      return true;
    }
    if (s.step === 'benk' && id === 'kristian') { await ui.say(C.benchWaiting); return true; }
    if (s.step === 'benk' && id === 'kaja') {
      await ui.lines(C.benchIntro);
      const [{ runForsok }, B] = await Promise.all([import('../../../ui/nat/forsok.js'), import('../../../ui/nat/jorda_ballong.js')]);
      const r = await ui.custom(C.forsok.by, 'forsok', ctx => runForsok({ ...ctx, task: C.forsok, models: B.MODELS, scenes: B.SCENES }));
      G.bonus(r.first ? 10 : 5, 'Ballongmodellen');
      await ui.lines(C.bigBang);
      ui.unlock('bigbang');
      await ui.ask(C.q_rod, 'stjerne');
      await ui.sort(C.sort_modell, 'stjerne');
      await ui.ask(C.q_svakhet, 'stjerne');
      await ui.lines(C.outro);
      state.choices.stjerne = C.choiceText;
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
