// Naturfag 10. trinn, akt 2 «Arven», Q1 – Oppskrifta. The act opens outside the school: Ingvild
// introduces the exhibition and the question. In the naturfag room the pupil zooms from organism to cell
// for a pea plant, a rabbit and a bacterium (ticking the parts of each cell), on to chromosome, gene and
// DNA, and builds the other side of a DNA ladder (ui/nat/arven_zoom.js). Two questions, and out again.
import C from '../../../../content/nat10/arven/q1_oppskrifta.js';
import { inRoom, placeAtSchool, goInClass, goOutOfClass } from './rom.js';

const ROOM = 'naturfagrom', WHO = ['kaja', 'sander'];
const isIn = G => inRoom(G, ROOM);
const goIn = (G, fade) => goInClass(G, { fade: fade && C.enterFade, board: C.board, who: WHO });
const target = (G, s) => (s.step === 'skole' || (s.step === 'mikroskop' && !isIn(G)) ? 'skole' : s.step === 'mikroskop' ? 'benk' : null);

export default {
  async start(G, s) {
    if (s.step === 'start') { placeAtSchool(G, ['ingvild', 'kaja', 'sander']); await G.ui.lines(C.call); s.step = 'skole'; }
    if (s.step === 'skole') placeAtSchool(G, ['ingvild', 'kaja', 'sander']);
    if (s.step === 'mikroskop') await goIn(G, false);     // a saved game continues in the room
  },

  wants: (G, id, s) => (id === 'skole' && !isIn(G) && s.step !== 'done') || (isIn(G) && (id === 'nr_utgang' || (id === 'benk' && s.step === 'mikroskop'))),
  label: (G, id, s) => (id === 'skole' && !isIn(G) ? 'Gå inn på naturfagrommet' : id === 'benk' ? 'Mikroskopet' : undefined),

  async interact(G, id, s) {
    const { ui, state } = G;
    if (id === 'skole' && !isIn(G) && (s.step === 'skole' || s.step === 'mikroskop')) {
      await goIn(G, true);
      if (s.step === 'skole') { await ui.lines(C.labIntro); s.step = 'mikroskop'; }
      return true;
    }
    if (id === 'nr_utgang' && isIn(G)) { goOutOfClass(G, ['ingvild', 'kaja', 'sander']); return true; }
    if (s.step === 'mikroskop' && (id === 'benk' || id === 'ingvild')) {
      const { runZoom } = await import('../../../ui/nat/arven_zoom.js');
      const r = await ui.custom(C.zoom.by, 'zoom', ctx => runZoom({ ...ctx, task: C.zoom }));
      G.bonus(r.first ? 10 : 5, 'Zoom til DNA');
      ui.unlock('celle', 'cellekjerne', 'kromosom', 'gen', 'dna');
      await ui.ask(C.q_base, 'oppskrifta');
      await ui.ask(C.q_plantecelle, 'oppskrifta');
      await ui.lines(C.outro);
      state.choices.oppskrifta = C.choiceText;
      await ui.fade(C.exitFade, async () => {
        goOutOfClass(G, ['ingvild']);
        for (const p of ['kaja', 'sander']) G.cast.get(p).show(false);
      });
      s.step = 'done';
      G.complete();
      return true;
    }
    if (s.step === 'mikroskop' && ['kaja', 'sander'].includes(id) && isIn(G)) { await ui.say(C.benchWaiting); return true; }
    return false;
  },

  objective: (G, s) => (s.step === 'mikroskop' && !isIn(G) ? C.obj.step_ute : C.obj['step_' + s.step] ?? ''),
  target,
  markers(G, s) { const t = target(G, s); return t ? [t] : []; },
};
