// KRLE 8. trinn, akt I, Q1 – Hvorfor? The pupil looks after Liv (5) while Guro works. Liv runs ahead from
// the jetty to the café and the fountain and asks «hvorfor?» about everything; the pupil notes the
// questions, then sorts them into philosophical, scientific and practical ones and answers two questions.
// Guro comes back and passes on the invitation to the podcast; the phone gets its first clip.
import C from '../../../../content/krle8/undring/q1_hvorfor.js';
import { near, inTown } from './felles.js';
import { record } from '../../krle/felles.js';

const STOPS = { brygge: 'jetty', kafe: 'kafe', fontene: 'fountain' };
const NEXT = { brygge: 'kafe', kafe: 'fontene', fontene: 'sorter' };
// Liv waits at the stop of the current step (she runs ahead)
function placeLiv(G, s) {
  const spot = STOPS[s.step] ?? (s.step === 'sorter' ? 'fountain' : null);
  if (spot) near(G, 'liv', spot, 1.4, 0.8);
}
const target = (G, s) => (s.step === 'guro' ? 'guro' : s.step === 'sorter' ? 'liv' : STOPS[s.step] ?? null);

export default {
  async start(G, s) {
    if (s.step === 'start') { inTown(G); await G.ui.lines(C.call); s.step = 'guro'; }
    if (s.step !== 'guro') { G.cast.get('guro').show(false); placeLiv(G, s); }
  },

  wants: (G, id, s) => STOPS[s.step] === id,
  label(G, id, s) {
    if (s.step === 'guro' && (id === 'guro' || id === 'liv')) return 'Snakk med Guro';
    if (STOPS[s.step] === id || (STOPS[s.step] && id === 'liv')) return 'Hør hva Liv lurer på';
    if (s.step === 'sorter' && id === 'liv') return 'Se over spørsmålene i notatboka';
    return undefined;
  },

  async interact(G, id, s) {
    const { ui, state } = G;
    if (s.step === 'guro' && (id === 'guro' || id === 'liv')) {
      await ui.lines(C.guro);
      ui.close();
      G.cast.get('guro').show(false);
      s.step = 'brygge'; placeLiv(G, s);
      ui.unlock('undring');
      return true;
    }
    if (STOPS[s.step] && (id === STOPS[s.step] || id === 'liv')) {
      const k = Object.keys(STOPS).indexOf(s.step);
      await ui.lines(C[s.step]);
      ui.toast('📓 ' + C.collected[k]);
      s.step = NEXT[s.step]; placeLiv(G, s);
      return true;
    }
    if (s.step === 'sorter' && id === 'liv') {
      const first = await ui.sort(C.sort, 'hvorfor');
      G.bonus(first ? 10 : 5, 'Spørsmålene sortert');
      ui.unlock('filosofi', 'filosofisk_sporsmal');
      await ui.ask(C.q_filosofisk, 'hvorfor');
      await ui.ask(C.q_male, 'hvorfor');
      near(G, 'guro', 'fountain', -1.4, 0.8);
      await ui.lines(C.guroBack);
      record(G, ...C.clip);
      state.choices.hvorfor = C.choiceText;
      G.cast.get('guro').show(false); G.cast.get('liv').show(false);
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
