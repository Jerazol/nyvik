// Naturfag 10. trinn, akt 1, Q6 – Platene. Kristian at the café with a laptop (world/jorda_nyvik.js puts
// one on the table): the plate-boundary simulator and the world map (ui/nat/plater.js), two questions,
// and a hint of what Nyvik's own rocks remember (Q7).
import C from '../../../../content/nat10/jorda/q6_platene.js';
import { inTown, face } from './felles.js';

function atCafe(G) {
  const k = G.jorda.spots.kristianKafe, table = { x: -11.4, z: 9 };
  G.cast.get('kristian').place(k.x, k.z, face(k, table));
  const e = { x: k.x + 1.5, z: k.z + 0.4 };
  G.cast.get('even').place(e.x, e.z, face(e, table));
}

export default {
  async start(G, s) {
    if (s.step === 'start') {
      inTown(G);
      await G.ui.lines(C.call);
      s.step = 'kristian';
    }
    atCafe(G);
  },

  wants: () => false,
  label: (G, id, s) => (s.step === 'kristian' && id === 'kristian' ? 'Platesimulatoren' : undefined),

  async interact(G, id, s) {
    const { ui, state } = G;
    if (s.step !== 'kristian') return false;
    if (id === 'even') { await ui.say(C.waitEven); return true; }
    if (id !== 'kristian') return false;
    await ui.lines(C.kristian1);
    const { runPlater } = await import('../../../ui/nat/plater.js');
    const r = await ui.custom(C.plater.by, 'plater', ctx => runPlater({ ...ctx, task: C.plater }));
    G.bonus(r.first ? 10 : 5, 'Plategrensene');
    ui.unlock('platetektonikk', 'kontinentalplate', 'havbunnsplate', 'vulkan', 'fjellkjede');
    await ui.ask(C.q_moetes, 'plater');
    await ui.ask(C.q_island, 'plater');
    await ui.lines(C.outro);
    state.choices.plater = C.choiceText;
    s.step = 'done';
    G.complete();
    return true;
  },

  objective: (G, s) => C.obj['step_' + s.step] ?? '',
  target: (G, s) => (s.step === 'kristian' ? 'kristian' : null),
  markers: (G, s) => (s.step === 'kristian' ? ['kristian'] : []),
};
