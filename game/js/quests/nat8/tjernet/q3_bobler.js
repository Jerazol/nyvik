// Naturfag 8. trinn, akt 1, Q3 – Bobler i lyset. At the school (the naturfag room): waterweed under a
// lamp on the experiment bench (ui/nat/forsok.js) – change only the distance, count bubbles, see the
// table and graph, conclude – then two questions. Kaja: the word equation from cards, and a short
// explanation in the pupil's own words with a concept hint (saved for the teacher).
import C from '../../../../content/nat8/tjernet/q3_bobler.js';
import { writeWithHint } from '../../nat/fritekst.js';

// Ingvild and Kaja wait by the school door
function placeAtSchool(G) {
  const d = G.village.spots.skole; if (!d) return;
  const a = Math.atan2(-d.x, -d.z), side = [Math.cos(a), -Math.sin(a)];
  G.cast.get('ingvild').place(d.x + side[0] * 1.6, d.z + side[1] * 1.6, a);
  G.cast.get('kaja').place(d.x - side[0] * 1.8, d.z - side[1] * 1.8, a);
}
const target = (G, s) => ({ skole: 'skole', kaja: 'kaja' })[s.step] ?? null;

export default {
  async start(G, s) {
    if (s.step === 'start') { await G.ui.lines(C.call); s.step = 'skole'; }
    if (s.step === 'skole' || s.step === 'kaja') placeAtSchool(G);
  },

  wants: (G, id, s) => s.step === 'skole' && id === 'skole',

  async interact(G, id, s) {
    const { ui, state } = G;
    if (s.step === 'skole' && (id === 'skole' || id === 'ingvild')) {
      await ui.lines(C.lab);
      const { runForsok } = await import('../../../ui/nat/forsok.js');
      const r = await ui.custom(C.forsok.by, 'forsok', ctx => runForsok({ ...ctx, task: C.forsok }));
      G.bonus(r.first ? 10 : 5, 'Forsøket');
      state.choices.forsok = `Målingene dine: ${r.rows.sort((a, b) => a[0] - b[0]).map(([x, y]) => `${x} cm → ${y} bobler`).join(', ')}.`;
      ui.unlock('variabel');
      await ui.ask(C.q_uavhengig, 'bobler');
      await ui.ask(C.q_berre_lampa, 'bobler');
      s.step = 'kaja';
      return true;
    }
    if (s.step === 'kaja' && id === 'ingvild') { await ui.say(C.ingvildWaiting); return true; }
    if (s.step === 'kaja' && id === 'kaja') {
      await ui.lines(C.kaja1);
      const { runLikning } = await import('../../../ui/nat/likning.js');
      const r = await ui.custom(C.likning.by, 'likning', ctx => runLikning({ ...ctx, task: C.likning }));
      G.bonus(r.first ? 10 : 5, 'Ordlikninga');
      ui.unlock('fotosyntese');
      await writeWithHint(G, C.skriv);
      state.choices.bobler = C.choiceText;
      await ui.lines(C.outro);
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
