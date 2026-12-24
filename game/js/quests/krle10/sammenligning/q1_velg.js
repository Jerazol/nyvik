// KRLE 10. trinn, akt 3, Q1 – Velg sammenligning. In the school library Hedda shows the comparison grid. The pupil
// chooses freely what to compare Hinduism with (Christianity listed first as a suggestion, plan default 4), and
// fills the Hinduism column (ui/krle/sammenlign.js). If akt 2 (krle10_hinduisme) has been played on this
// computer, the column arrives filled in. Two questions on why and how to compare.
import C, { ROWS, PARTNERS, PARTNER_ORDER } from '../../../../content/krle10/sammenligning/q1_velg.js';
import { inLibrary, goLibrary, leaveLibrary, record } from '../../krle/felles.js';
import { inTown } from './felles.js';

const PLACE = { hedda: 'hedda', sander: 'a' };
const enter = (G, fade) => goLibrary(G, { fade: fade && C.enterFade, board: C.board, place: PLACE });
const target = G => (!inLibrary(G) ? 'skole' : 'hedda');
// akt 2 played (or at least well under way) on this computer?
function hinduDone() {
  try { const s = JSON.parse(localStorage.getItem('nyvik-krle10_hinduisme-lagring')); return !!(s && (s.finished || s.quest >= 3)); } catch { return false; }
}

export default {
  async start(G, s) {
    if (s.step === 'start') { inTown(G); await G.ui.lines(C.call); s.step = 'skole'; }
    if (s.step === 'hedda' && inLibrary(G)) await enter(G, false);
  },

  wants: (G, id, s) => (id === 'skole' && !inLibrary(G)) || (id === 'kb_utgang' && inLibrary(G)) || (id === 'kb_hedda' && s.step === 'hedda'),
  label(G, id, s) {
    if (id === 'skole' && !inLibrary(G)) return 'Gå inn på skolebiblioteket';
    if (s.step === 'hedda' && (id === 'hedda' || id === 'sander' || id === 'kb_hedda')) return 'Snakk med Hedda ved tavla';
    return undefined;
  },

  async interact(G, id, s) {
    const { ui, state } = G;
    if (id === 'skole' && !inLibrary(G)) { await enter(G, true); s.step = 'hedda'; return true; }
    if (id === 'kb_utgang' && inLibrary(G)) { leaveLibrary(G); return true; }
    if (s.step === 'hedda' && (id === 'hedda' || id === 'sander' || id === 'kb_hedda') && inLibrary(G)) {
      await ui.lines(C.hedda);
      const k = await ui.choose(C.choose.by, C.choose.text, PARTNER_ORDER.map(p => PARTNERS[p].option));
      s.partner = PARTNER_ORDER[k];
      state.choices.sammenligning = C.choiceText.replace('{partner}', PARTNERS[s.partner].label.toLowerCase());
      G.save();
      await ui.lines(C.chosen[s.partner]);
      s.prefilled = hinduDone();
      await ui.lines(s.prefilled ? C.prefilled : C.notPrefilled);
      const { runSammenlign } = await import('../../../ui/krle/sammenlign.js');
      const g = C.grid;
      const r = await ui.custom(g.by, 'sammenlign', ctx => runSammenlign({ ...ctx, task: {
        prompt: s.prefilled ? 'Slik ser hinduismekolonnen ut. Den andre kolonnen fyller du etter intervjuet.' : g.prompt,
        rows: ROWS, cols: [{ id: 'hindu', label: 'Hinduisme' }, { id: 'partner', label: PARTNERS[s.partner].label }],
        cards: g.hindu.map(c => ({ ...c, col: 'hindu' })), filled: s.prefilled ? ['hindu'] : [], wrong: g.wrong, done: g.done,
      } }));
      if (!s.prefilled) state.results.push({ quest: 'velg', q: g.title, firstTry: r.first });
      G.bonus(r.first ? 10 : 5, 'Hinduismekolonnen');
      ui.unlock('sammenligning', 'likhet_ulikhet', 'deepavali', 'avatar');
      await ui.ask(C.q_nytte, 'velg');
      await ui.ask(C.q_rettferdig, 'velg');
      await ui.lines(C.outro);
      record(G, ...C.clip);
      ui.close();
      for (const n of Object.keys(PLACE)) G.cast.get(n).show(false);
      leaveLibrary(G);
      s.step = 'done';
      G.complete();
      return true;
    }
    return false;
  },

  objective(G, s) {
    if (s.step === 'hedda' && !inLibrary(G)) return C.obj.step_ute;
    return C.obj['step_' + s.step] ?? '';
  },
  target,
  markers(G, s) { return s.step === 'done' ? [] : [target(G, s)]; },
};
