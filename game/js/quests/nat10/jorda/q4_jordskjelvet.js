// Naturfag 10. trinn, akt 1, Q4 – Jordskjelvet. A small, harmless earthquake shakes Nyvik (the camera
// shakes for a moment). At the jetty Kristian and the pupil read three seismograms and find the
// epicentre with three circles (ui/nat/seismo.js, runSeismo); one question. Then Tiril asks how anyone can
// know what the Earth looks like inside: build the layers and send waves through (runLag); two questions.
import C from '../../../../content/nat10/jorda/q4_jordskjelvet.js';
import { face } from './felles.js';

// Kristian by his seismometer at the jetty, Tiril and Kaja next to him
function atJetty(G) {
  const k = G.jorda.spots.kristianJetty, s = G.jorda.spots.seismo;
  G.cast.get('kristian').place(k.x, k.z, face(k, { x: 2, z: 26 }));
  const t = { x: k.x + 1.6, z: k.z - 1.4 }, j = { x: k.x - 0.6, z: k.z - 2.2 };
  G.cast.get('tiril').place(t.x, t.z, face(t, s));
  G.cast.get('kaja').place(j.x, j.z, face(j, k));
}
const target = (G, s) => ({ kristian: 'kristian', lag: 'tiril' })[s.step] ?? null;

export default {
  async start(G, s) {
    if (s.step === 'start') {
      G.jorda.shake(2.6);
      await G.ui.lines(C.quake);
      s.step = 'kristian';
    }
    atJetty(G);
  },

  wants: () => false,
  label: (G, id, s) => (s.step === 'kristian' && id === 'kristian' ? 'Les seismogrammene' : s.step === 'lag' && id === 'tiril' ? 'Hvordan ser jorda ut inni?' : undefined),

  async interact(G, id, s) {
    const { ui, state } = G;
    if (s.step === 'kristian' && id === 'ingvild') { await ui.say(C.waitKristian); return true; }
    if (s.step === 'kristian' && id === 'kristian') {
      await ui.lines(C.kristian1);
      const { runSeismo } = await import('../../../ui/nat/seismo.js');
      const r = await ui.custom(C.seismo.by, 'seismo', ctx => runSeismo({ ...ctx, task: C.seismo }));
      G.bonus(r.first ? 10 : 5, 'Episenteret');
      ui.unlock('jordskjelv', 'episenter');
      await ui.ask(C.q_episenter, 'skjelv');
      s.step = 'lag';
      return true;
    }
    if (s.step === 'lag' && (id === 'tiril' || id === 'kristian')) {
      await ui.lines(C.tiril1);
      const { runLag } = await import('../../../ui/nat/seismo.js');
      const r = await ui.custom(C.lag.by, 'lag', ctx => runLag({ ...ctx, task: C.lag }));
      G.bonus(r.first ? 10 : 5, 'Jordas lag');
      ui.unlock('skorpe', 'mantel', 'ytterkjerne', 'innerkjerne');
      await ui.ask(C.q_ytterkjerne, 'skjelv');
      await ui.ask(C.q_innerkjerne, 'skjelv');
      await ui.lines(C.outro);
      state.choices.skjelv = C.choiceText;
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
