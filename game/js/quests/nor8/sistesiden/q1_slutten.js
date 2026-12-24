// Norsk 8. trinn, akt 4, Q1 – Åpen eller lukket. The library is almost ready to reopen; the writing club meets
// in the new hall. Read Tiril's short story «Den siste bussen» and its two endings (Leseren), sort open and
// closed endings, hear Petter and Tiril disagree, two questions.
import C from '../../../../content/nor8/sistesiden/q1_slutten.js';
import BUSSEN, { SLUTT_A, SLUTT_B } from '../../../../content/nor/tekster/nor8_sistesiden_bussen.js';
import { inSal, inside, door, doorWants, doorLabel, viaDoor, run } from './rom.js';

const IN = ['inn', 'ragna', 'reaksjon'];
function setup(G, room, s) {
  const a = room.at;
  room.party(false); room.lykta(true);
  inside(G, { ragna: [...a.ragna, -4.4, 5], tiril: [...a.tiril, -4.4, 5], petter: [...a.petter, -4.4, 4], kaja: [...a.kaja, -4.4, 4] });
  if (s.step === 'inn') s.step = 'ragna';
}

export default {
  async start(G, s) {
    if (s.step === 'start') { s.step = 'inn'; await G.ui.lines(C.intro); }
    if (inSal(G)) setup(G, G.rooms.festsal, s);
  },
  wants: (G, id, s) => doorWants(G, id, s, IN) || (inSal(G) && ((s.step === 'ragna' && (id === 'ragna' || id === 'bord')) || (s.step === 'reaksjon' && (id === 'petter' || id === 'tiril')))),
  label: (G, id, s) => (id === 'bord' ? 'Se på arkene' : doorLabel(G, id, s)),
  async interact(G, id, s) {
    const { ui, state } = G;
    if (await door(G, id, s, { inSteps: IN, fade: C.fadeIn, setup: (G, room) => setup(G, room, s) })) return true;
    if (s.step === 'ragna' && (id === 'ragna' || id === 'bord')) {
      await ui.lines(C.ragna);
      await run(G, 'tiril', 'leser', { text: BUSSEN, mode: 'les', ...C.les });
      await run(G, 'tiril', 'leser', { text: SLUTT_A, mode: 'les', ...C.lesA });
      await run(G, 'tiril', 'leser', { text: SLUTT_B, mode: 'les', ...C.lesB });
      await ui.sort(C.sort_slutter, 'slutten');
      ui.unlock('apen_slutt', 'lukket_slutt');
      s.step = 'reaksjon'; G.save();
      return true;
    }
    if (s.step === 'reaksjon' && (id === 'petter' || id === 'tiril')) {
      await ui.lines(C.reaksjon);
      await ui.ask(C.q_apen, 'slutten');
      await ui.ask(C.q_leseren, 'slutten');
      await ui.lines(C.outro);
      state.choices.slutten = C.choiceText;
      s.step = 'done';
      G.complete();
      return true;
    }
    return false;
  },
  objective: (G, s) => C.obj['step_' + s.step] ?? '',
  target: (G, s) => viaDoor(G, s, IN, s.step === 'ragna' ? 'ragna' : s.step === 'reaksjon' ? 'petter' : null),
  markers(G, s) { const t = this.target(G, s); return t ? [t] : []; },
};
