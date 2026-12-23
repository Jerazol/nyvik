// Naturfag 8. trinn, akt 1, Q5 – Kampen om plassen. In the naturfag room Kaja has two cress trays:
// sow densely and sparsely, a week in fast motion (ui/nat/karse.js), and one question. Then at the
// pond Vilde shows the waterweed mat: a foreign species that shades out the native plants – one
// question, and a sort of how organisms affect each other.
import C from '../../../../content/nat8/tjernet/q5_kampen.js';
import { isIn, placeAtSchool, goIn as enterRoom, goOut } from './rom.js';

const INSIDE = ['kaja'];
const BOARD = ['Kven vinn kampen om lyset?', 'Konkurranse · lys · vatn · næring · plass'];
const goIn = (G, withFade) => enterRoom(G, { fade: withFade && C.enterFade, board: BOARD });
// Vilde waits on the shore by the waterweed mat
const placeVilde = G => { const p = G.village.spots.vasspest; G.cast.get('vilde').place(p.x - 0.8, p.z + 0.4, Math.atan2(0.8, -0.4)); };
const target = (G, s) => {
  if (s.step === 'skole' || (INSIDE.includes(s.step) && !isIn(G))) return 'skole';
  return ({ kaja: 'kaja', vasspest: 'vilde' })[s.step] ?? null;
};

export default {
  async start(G, s) {
    if (s.step === 'start') { await G.ui.lines(C.call); s.step = 'skole'; }
    if (s.step === 'skole') placeAtSchool(G);
    if (INSIDE.includes(s.step)) await goIn(G, false);
    if (s.step === 'vasspest') placeVilde(G);
  },

  wants: (G, id, s) => (id === 'skole' && !isIn(G) && (s.step === 'skole' || INSIDE.includes(s.step)))
    || (isIn(G) && id === 'nr_utgang')
    || (id === 'vasspest' && s.step === 'vasspest'),
  label: (G, id) => (id === 'skole' && !isIn(G) ? 'Gå inn på naturfagrommet' : id === 'vasspest' ? 'Se på vasspesten' : undefined),

  async interact(G, id, s) {
    const { ui, state } = G;
    if (id === 'skole' && !isIn(G) && (s.step === 'skole' || INSIDE.includes(s.step))) {
      await goIn(G, true);
      if (s.step === 'skole') { await ui.lines(C.labIntro); s.step = 'kaja'; }
      return true;
    }
    if (id === 'nr_utgang' && isIn(G)) { goOut(G); return true; }
    if (s.step === 'kaja' && id === 'ingvild') { await ui.say(C.labIntro[C.labIntro.length - 1]); return true; }
    if (s.step === 'kaja' && id === 'kaja') {
      await ui.lines(C.kaja1);
      const { runKarse } = await import('../../../ui/nat/karse.js');
      const r = await ui.custom(C.karse.by, 'karse', ctx => runKarse({ ...ctx, task: C.karse }));
      G.bonus(r.first ? 10 : 5, 'Karseforsøket');
      await ui.ask(C.q_konkurrerer, 'kampen');
      ui.unlock('konkurranse');
      await ui.lines(C.outroRoom);
      await ui.fade(C.exitFade, async () => {
        goOut(G);
        placeVilde(G);
        const p = G.village.spots.vasspest;
        for (const [n, dx, dz] of [['ingvild', 1.2, 0.8], ['sander', 1.6, -0.6], ['even', 0.4, -1.4]]) G.cast.get(n).place(p.x + dx, p.z + dz, Math.atan2(-dx, -dz));
        G.player.place(p.x - 0.4, p.z - 2.0, Math.atan2(0.4, -2.4));
      });
      s.step = 'vasspest';
      return true;
    }
    if (s.step === 'vasspest' && id === 'ingvild') { await ui.say(C.vildeWaitingRoom); return true; }
    if (s.step === 'vasspest' && (id === 'vilde' || id === 'vasspest')) {
      await ui.lines(C.vilde1);
      await ui.ask(C.q_spreiing, 'kampen');
      ui.unlock('fremmed_art');
      await ui.sort(C.sort_samspel, 'kampen');
      state.choices.kampen = C.choiceText;
      await ui.lines(C.outro);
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
