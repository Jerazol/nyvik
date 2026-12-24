// Naturfag 10. trinn, akt 3, Q2 – Notatboka. Still in the exhibition room: Even has found a copy of
// Darwin's notebook on the lectern. The pupil puts the scientists on a timeline (ui/nat/evo_tidslinje.js),
// sorts Lamarck's and Darwin's giraffe, answers two questions, and the class leaves for the day.
import C from '../../../../content/nat10/evolusjon/q2_notatboka.js';
import { isIn, goIn, goOut, atLibrary, ready, AT } from './felles.js';

const place = room => {
  const b = AT.bok;
  room.place('even', AT.even[0], AT.even[1], b[0], b[1]);
  room.place('ingvild', b[0] - 2.2, b[1] - 1.4, b[0], b[1]);
  room.place('petter', AT.petter[0], AT.petter[1], b[0], b[1]);
};
const STEPS = ['bok', 'giraff'];
const target = (G, s) => (!STEPS.includes(s.step) ? null : !isIn(G) ? 'bibliotek' : s.step === 'bok' ? 'evo_bok' : 'petter');

export default {
  async start(G, s) {
    if (!isIn(G)) { atLibrary(G, ['ingvild']); G.cast.get('even').show(false); }
    else await ready(G, place);
    if (s.step === 'start') { await G.ui.lines(C.call); s.step = 'bok'; }
  },

  wants: (G, id, s) => STEPS.includes(s.step) && ((id === 'bibliotek' && !isIn(G)) || (isIn(G) && (id === 'evo_bok' || id === 'ut_utgang'))),
  label: (G, id, s) => (id === 'bibliotek' && !isIn(G) ? 'Gå inn i biblioteket' : id === 'evo_bok' && s.step === 'bok' ? 'Les i notatboka' : id === 'petter' && s.step === 'giraff' ? 'Snakk med Petter om giraffen' : undefined),

  async interact(G, id, s) {
    const { ui, state } = G;
    if (!STEPS.includes(s.step)) return false;
    if (id === 'bibliotek' && !isIn(G)) { await goIn(G, { place }); return true; }
    if (id === 'ut_utgang' && isIn(G)) { goOut(G); atLibrary(G, ['ingvild']); return true; }
    if (s.step === 'bok' && (id === 'evo_bok' || id === 'even')) {
      await ui.lines(C.book);
      const { runTidslinje } = await import('../../../ui/nat/evo_tidslinje.js');
      const r = await ui.custom(C.tidslinje.by, 'tidslinje', ctx => runTidslinje({ ...ctx, task: C.tidslinje }));
      G.bonus(r.first ? 10 : 5, 'Tidslinja');
      ui.unlock('evolusjon', 'naturlig_utvalg', 'variasjon');
      await ui.say(C.toPetter);
      s.step = 'giraff';
      return true;
    }
    if (s.step === 'giraff' && (id === 'petter' || id === 'ingvild')) {
      await ui.lines(C.giraffIntro);
      await ui.sort(C.sort_giraff, 'notatbok');
      await ui.lines(C.afterSort);
      await ui.ask(C.q_lamarck, 'notatbok');
      await ui.ask(C.q_gammal, 'notatbok');
      ui.unlock('tilpasning');
      await ui.lines(C.outro);
      state.choices.notatbok = C.choiceText;
      await ui.fade(C.exitFade, async () => {
        goOut(G);
        for (const p of ['ingvild', 'even', 'petter']) G.cast.get(p).show(false);
      });
      s.step = 'done';
      G.complete();
      return true;
    }
    return false;
  },

  objective: (G, s) => (STEPS.includes(s.step) && !isIn(G) ? C.obj.step_ute : C.obj['step_' + s.step] ?? ''),
  target,
  markers(G, s) { const t = target(G, s); return t ? [t] : []; },
};
