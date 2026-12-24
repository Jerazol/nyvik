// Naturfag 10. trinn, akt 3, Q1 – Like bein. Ingvild meets the class at the library: the exhibition
// «Nyvik gjennom 4,6 milliardar år» needs its last case, «Alt levande er i slekt». In the exhibition
// room (world/nat10_rooms.js) a table holds four forelimb skeletons; the pupil colours the matching
// bones (ui/nat/evo_bein.js) and answers two questions about homologous organs and relatedness.
import C from '../../../../content/nat10/evolusjon/q1_like_bein.js';
import { isIn, goIn, goOut, atLibrary, dress, ready, AT } from './felles.js';

const INSIDE = ['bord'];
const place = room => {
  const t = AT.bord;
  room.place('ingvild', t[0] - 1.6, t[1] + 1.2, t[0], t[1]);
  room.place('even', t[0] + 1.5, t[1] + 1.3, t[0], t[1]);
};
const target = (G, s) => {
  if (s.step === 'bibliotek' || (INSIDE.includes(s.step) && !isIn(G))) return 'bibliotek';
  return s.step === 'bord' ? 'evo_bord' : null;
};

export default {
  async start(G, s) {
    if (s.step === 'start') { atLibrary(G); await G.ui.lines(C.call); s.step = 'bibliotek'; }
    if (s.step === 'bibliotek') atLibrary(G);
    if (INSIDE.includes(s.step)) { if (isIn(G)) await ready(G, place); else await goIn(G, { place }); }
  },

  wants: (G, id, s) => (id === 'bibliotek' && !isIn(G) && s.step !== 'done') || (isIn(G) && (id === 'ut_utgang' || (id === 'evo_bord' && s.step === 'bord'))),
  label: (G, id, s) => (id === 'bibliotek' && !isIn(G) ? 'Gå inn i biblioteket' : id === 'evo_bord' ? 'Se på forbeina' : undefined),

  async interact(G, id, s) {
    const { ui, state } = G;
    if (id === 'bibliotek' && !isIn(G)) {
      await goIn(G, { fade: C.enterFade, place });
      if (s.step === 'bibliotek') { await ui.lines(C.roomIntro); s.step = 'bord'; }
      return true;
    }
    if (id === 'ut_utgang' && isIn(G)) { goOut(G); atLibrary(G); return true; }
    if (s.step === 'bord' && (id === 'evo_bord' || id === 'ingvild')) {
      await ui.lines(C.table);
      const { runBein } = await import('../../../ui/nat/evo_bein.js');
      const r = await ui.custom(C.bein.by, 'bein', ctx => runBein({ ...ctx, task: C.bein }));
      G.bonus(r.first ? 10 : 5, 'Forbeina');
      await ui.lines(C.afterBein);
      ui.unlock('homologe_organer', 'felles_stamform');
      await ui.ask(C.q_flaggermus, 'bein');
      await ui.ask(C.q_slektskap, 'bein');
      await ui.lines(C.outro);
      state.choices.bein = C.choiceText;
      s.step = 'done';
      dress(G);
      G.complete();
      return true;
    }
    return false;
  },

  objective: (G, s) => (INSIDE.includes(s.step) && !isIn(G) ? C.obj.step_ute : C.obj['step_' + s.step] ?? ''),
  target,
  markers(G, s) { const t = target(G, s); return t ? [t] : []; },
};
