// KRLE 8. trinn, akt II, Q2 – Theseus' skip. In the boat shed west of the jetty Mari restores her grandfather's
// rowing boat. The pupil replaces all the planks (ui/krle/identitet_skip.js; the 3D boat follows through
// G.ident.setPlanks), takes a stance with a reason (no right answer), hears the paradox of the second boat,
// answers one question, then looks at three photos of themselves and picks what has stayed the same.
import C from '../../../../content/krle8/identitet/q2_skip.js';
import { record } from '../../krle/felles.js';
import { inTown, placeAt } from './felles.js';

function placeMari(G) { const a = G.ident.at; placeAt(G, 'mari', a.mari, a.naust); }
const target = (G, s) => (s.step === 'naust' ? 'naust' : s.step === 'bilder' ? 'mari' : null);

export default {
  async start(G, s) {
    if (s.step === 'start') { inTown(G); await G.ui.lines(C.call); s.step = 'naust'; }
    G.ident.setPlanks(s.planks ?? 0);
    if (s.step !== 'done') placeMari(G);
  },

  wants: (G, id, s) => id === 'naust' && s.step === 'naust',
  label(G, id, s) {
    if (s.step === 'naust' && (id === 'naust' || id === 'mari')) return 'Hjelp Mari med båten';
    if (s.step === 'bilder' && id === 'mari') return 'Snakk med Mari';
    return undefined;
  },

  async interact(G, id, s) {
    const { ui, state, cast } = G;
    if (s.step === 'naust' && (id === 'naust' || id === 'mari')) {
      await ui.lines(C.mari1);
      const { runSkip } = await import('../../../ui/krle/identitet_skip.js');
      const names = { mari: cast.get('mari').name };
      await ui.custom('mari', 'skip', ctx => runSkip({ ...ctx, task: C.skip, names, onPlank: n => { s.planks = n; G.ident.setPlanks(n); } }));
      G.bonus(10, 'Alle plankene skiftet');
      const k = await ui.choose('du', C.stance.text, C.stance.options);
      s.stance = k;
      await ui.lines(C.stance.replies[k]);
      await ui.lines(C.twist);
      ui.unlock('theseus', 'identitet_tid');
      await ui.ask(C.q_theseus, 'skip');
      ui.close();
      s.step = 'bilder';
      return true;
    }
    if (s.step === 'bilder' && id === 'mari') {
      await ui.lines(C.photos);
      ui.picture('img/k8i_bilder.svg');
      const p = C.pick;
      s.same = await ui.pickSome(p.by, p.text, p.options, 1);
      ui.picture(null);
      await ui.lines(C.pickReply);
      record(G, ...C.clip);
      state.choices.skip = C.choiceText[s.stance ?? 0];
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
