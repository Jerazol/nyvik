// KRLE 8. trinn, akt II, Q1 – Undringsposten. In the school library Hedda has a question box for the podcast.
// The pupil reads the notes, sorts them into existential and other questions, answers two questions and
// puts an own existential question in the box (kept private: see felles.js keepPrivate).
import C from '../../../../content/krle8/identitet/q1_posten.js';
import { inLibrary, goLibrary, leaveLibrary, record } from '../../krle/felles.js';
import { inTown, keepPrivate, questionBox } from './felles.js';

const INSIDE = ['hedda', 'posten'];
const BOARD = ['Hvem er jeg?', 'Undringspodden · episode 2'];
async function enter(G, fade) {
  await goLibrary(G, { fade: fade && C.enterFade, board: BOARD, place: { hedda: 'hedda' } });
  questionBox(G);
}
function markers(G, s) {
  if (s.step === 'skole' || (INSIDE.includes(s.step) && !inLibrary(G))) return ['skole'];
  if (s.step === 'hedda') return ['hedda'];
  if (s.step === 'posten') return ['kb_post'];
  return [];
}

export default {
  async start(G, s) {
    if (s.step === 'start') { inTown(G); await G.ui.lines(C.call); s.step = 'skole'; }
    if (inLibrary(G)) await enter(G, false);
  },

  wants: (G, id, s) => (id === 'skole' && !inLibrary(G) && (s.step === 'skole' || INSIDE.includes(s.step)))
    || (id === 'kb_utgang' && inLibrary(G)) || (id === 'kb_hedda' && s.step === 'hedda') || (id === 'kb_post' && s.step === 'posten'),
  label(G, id, s) {
    if (id === 'skole' && !inLibrary(G)) return 'Gå inn på skolebiblioteket';
    if (id === 'kb_post' && s.step === 'posten') return 'Les lappene i Undringsposten';
    return undefined;
  },

  async interact(G, id, s) {
    const { ui, state } = G;
    if (id === 'skole' && !inLibrary(G) && (s.step === 'skole' || INSIDE.includes(s.step))) {
      await enter(G, true);
      if (s.step === 'skole') s.step = 'hedda';
      return true;
    }
    if (id === 'kb_utgang' && inLibrary(G)) { leaveLibrary(G); return true; }
    if (s.step === 'hedda' && (id === 'hedda' || id === 'kb_hedda')) {
      await ui.lines(C.hedda);
      ui.close();
      s.step = 'posten';
      return true;
    }
    if (s.step === 'posten' && id === 'kb_post') {
      await ui.lines(C.notes);
      const first = await ui.sort(C.sort, 'posten');
      G.bonus(first ? 10 : 5, 'Lappene sortert');
      ui.unlock('eksistensielt');
      await ui.ask(C.q_eksistensiell, 'posten');
      await ui.ask(C.q_kulturer, 'posten');
      const w = C.write;
      const text = await ui.write(w.by, w.prompt, w.min);
      keepPrivate(G, 'Mitt spørsmål til Undringsposten', text);
      await ui.lines(C.heddaEnd);
      record(G, ...C.clip);
      state.choices.posten = C.choiceText;
      await ui.fade(C.exitFade, async () => leaveLibrary(G));
      s.step = 'done';
      G.complete();
      return true;
    }
    return false;
  },

  objective(G, s) {
    if (INSIDE.includes(s.step) && !inLibrary(G)) return C.obj.step_ute;
    return C.obj['step_' + s.step] ?? '';
  },
  target: (G, s) => markers(G, s)[0] ?? null,
  markers,
};
