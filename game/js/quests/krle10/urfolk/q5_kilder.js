// KRLE 10. trinn, akt 1, Q5 – Hvem fortalte? In the school library the pupil examines three sources in
// Kildelupen: a missionary report (written for the game, like real 18th-century reports), an article by a
// Sami historian of religion, and a tourist brochure selling «shaman drums» that Sander brought. Plus the old
// and new museum labels for a Māori carving. Concept: definisjonsmakt.
import C from '../../../../content/krle10/urfolk/q5_kilder.js';
import { inspect } from '../../../ui/kildelupen.js';
import { inLibrary, goLibrary, leaveLibrary, record } from '../../krle/felles.js';
import { inTown } from './felles.js';

const PLACE = { hedda: 'hedda', kaja: 'a', sander: 'c' };
const INSIDE = ['hedda', 'sander'];
const enter = (G, fade) => goLibrary(G, { fade: fade && C.enterFade, board: C.board, place: PLACE });
function target(G, s) {
  if ((s.step === 'skole' || INSIDE.includes(s.step)) && !inLibrary(G)) return 'skole';
  return s.step === 'hedda' ? 'hedda' : s.step === 'sander' ? 'sander' : null;
}

export default {
  async start(G, s) {
    if (s.step === 'start') { inTown(G); await G.ui.lines(C.call); s.step = 'skole'; }
    if (INSIDE.includes(s.step) && inLibrary(G)) await enter(G, false);
  },

  wants: (G, id, s) => (id === 'skole' && !inLibrary(G) && (s.step === 'skole' || INSIDE.includes(s.step)))
    || (id === 'kb_utgang' && inLibrary(G)) || (id === 'kb_hedda' && s.step === 'hedda'),
  label(G, id, s) {
    if (id === 'skole' && !inLibrary(G)) return 'Gå inn på skolebiblioteket';
    if (s.step === 'hedda' && (id === 'hedda' || id === 'kb_hedda' || id === 'kaja')) return 'Snakk med Hedda om kildene';
    if (s.step === 'sander' && id === 'sander') return 'Se på brosjyren Sander fant';
    return undefined;
  },

  async interact(G, id, s) {
    const { ui, state } = G;
    if (id === 'skole' && !inLibrary(G)) { await enter(G, true); if (s.step === 'skole') s.step = 'hedda'; return true; }
    if (id === 'kb_utgang' && inLibrary(G)) { leaveLibrary(G); return true; }
    if (s.step === 'hedda' && (id === 'hedda' || id === 'kb_hedda' || id === 'kaja') && inLibrary(G)) {
      await ui.lines(C.hedda);
      await inspect(ui, C.misjon);
      await inspect(ui, C.forsker);
      ui.unlock('definisjonsmakt');
      await ui.ask(C.q_kilder, 'kilder');
      ui.close();
      s.step = 'sander';
      return true;
    }
    if (s.step === 'sander' && id === 'sander' && inLibrary(G)) {
      await ui.lines(C.sander);
      await inspect(ui, C.brosjyre);
      await ui.ask(C.q_brosjyre, 'kilder');
      await ui.ask(C.skilt, 'kilder');
      await ui.lines(C.outro);
      record(G, ...C.clip);
      state.choices.kilder = C.choiceText;
      ui.close();
      for (const k of Object.keys(PLACE)) G.cast.get(k).show(false);
      leaveLibrary(G);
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
  target,
  markers(G, s) { const t = target(G, s); return t ? [t] : []; },
};
