// Naturfag 8. trinn, akt 1, Q4 – Pusten. In the naturfag room: the breath test with bromothymol
// blue (ui/nat/blase.js, room air as the control) and one question, then yeast balloons at different
// temperatures on the experiment bench (ui/nat/forsok.js, model 'gjaer'). Kaja: the word equation for
// cellular respiration, a sort (photosynthesis / respiration / both) and one question. Then out to the
// rotting log at the pond, where Vilde has the pupil draw the carbon cycle (ui/nat/kretslop.js).
import C from '../../../../content/nat8/tjernet/q4_pusten.js';
import { isIn, placeAtSchool, goIn as enterRoom, goOut } from './rom.js';

const INSIDE = ['benk', 'kaja'];
const BOARD = ['Kva skjer når vi andar?', 'Celleånding · karbondioksid · energi'];
const goIn = (G, withFade) => enterRoom(G, { fade: withFade && C.enterFade, board: BOARD });
// Vilde waits by the rotting log
const placeVilde = G => { const p = G.village.spots.stokk; G.cast.get('vilde').place(p.x + 0.9, p.z + 0.6, Math.atan2(-0.9, -0.6)); };
const target = (G, s) => {
  if (s.step === 'skole' || (INSIDE.includes(s.step) && !isIn(G))) return 'skole';
  return ({ benk: 'benk', kaja: 'kaja', stokk: 'vilde' })[s.step] ?? null;
};

export default {
  async start(G, s) {
    if (s.step === 'start') { await G.ui.lines(C.call); s.step = 'skole'; }
    if (s.step === 'skole') placeAtSchool(G);
    if (INSIDE.includes(s.step)) await goIn(G, false);
    if (s.step === 'stokk') placeVilde(G);
  },

  wants: (G, id, s) => (id === 'skole' && !isIn(G) && (s.step === 'skole' || INSIDE.includes(s.step)))
    || (isIn(G) && (id === 'nr_utgang' || (id === 'benk' && s.step === 'benk')))
    || (id === 'stokk' && s.step === 'stokk'),
  label: (G, id) => (id === 'skole' && !isIn(G) ? 'Gå inn på naturfagrommet' : id === 'stokk' ? 'Se på den råtne stokken' : undefined),

  async interact(G, id, s) {
    const { ui, state } = G;
    if (id === 'skole' && !isIn(G) && (s.step === 'skole' || INSIDE.includes(s.step))) {
      await goIn(G, true);
      if (s.step === 'skole') { await ui.lines(C.labIntro); s.step = 'benk'; }
      return true;
    }
    if (id === 'nr_utgang' && isIn(G)) { goOut(G); return true; }
    if (s.step === 'benk' && (id === 'benk' || id === 'ingvild')) {
      await ui.lines(C.bench);
      const { runBlase } = await import('../../../ui/nat/blase.js');
      await ui.custom(C.blase.by, 'blase', ctx => runBlase({ ...ctx, task: C.blase }));
      await ui.ask(C.q_blase, 'pusten');
      await ui.lines(C.yeastIntro);
      const { runForsok } = await import('../../../ui/nat/forsok.js');
      const r = await ui.custom(C.forsok.by, 'forsok', ctx => runForsok({ ...ctx, task: C.forsok }));
      G.bonus(r.first ? 10 : 5, 'Gjærforsøket');
      s.step = 'kaja';
      return true;
    }
    if (s.step === 'kaja' && id === 'ingvild') { await ui.say(C.ingvildWaiting); return true; }
    if (s.step === 'kaja' && id === 'kaja') {
      await ui.lines(C.kaja1);
      const { runLikning } = await import('../../../ui/nat/likning.js');
      const r = await ui.custom(C.likning.by, 'likning', ctx => runLikning({ ...ctx, task: C.likning }));
      G.bonus(r.first ? 10 : 5, 'Ordlikninga');
      ui.unlock('celleanding');
      await ui.sort(C.sort_prosessar, 'pusten');
      await ui.ask(C.q_begge, 'pusten');
      await ui.lines(C.outroRoom);
      await ui.fade(C.exitFade, async () => {
        goOut(G);
        for (const n of ['sander', 'even']) G.cast.get(n).show(false);
        placeVilde(G);
        const p = G.village.spots.stokk;
        G.cast.get('ingvild').place(p.x - 1.0, p.z + 0.8, Math.atan2(1.0, -0.8));
        G.player.place(p.x + 0.4, p.z - 2.2, Math.atan2(-0.5, -2.8));
      });
      s.step = 'stokk';
      return true;
    }
    if (s.step === 'stokk' && id === 'ingvild') { await ui.say(C.stokkWaiting); return true; }
    if (s.step === 'stokk' && (id === 'vilde' || id === 'stokk')) {
      await ui.lines(C.vilde1);
      const { runKretslop } = await import('../../../ui/nat/kretslop.js');
      const r = await ui.custom(C.kretslop.by, 'kretslop', ctx => runKretslop({ ...ctx, task: C.kretslop }));
      G.bonus(r.first ? 10 : 5, 'Karbonkretsløpet');
      ui.unlock('karbonkretslop');
      await ui.ask(C.q_energi, 'pusten');
      state.choices.pusten = C.choiceText;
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
