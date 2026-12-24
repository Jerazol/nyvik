// Norsk 10. trinn, akt 2, Q4 – Nynorskdetektiven. Even's notice for the opening on the board by the counter is
// «nynorsk» full of bokmål forms; the pupil finds and fixes the nine (ui/nor/smia_detektiv.js), and the corrected
// notice goes up with a «retta» stamp. Text: content/nor/tekster/nor10_smia_oppslag.js (nolint on purpose).
import C from '../../../../content/nor10/smia/q4_detektiv.js';
import OPPSLAG from '../../../../content/nor/tekster/nor10_smia_oppslag.js';
import { inSmia, inside, door, doorWants, doorLabel, viaDoor, restore, run, POS } from './rom.js';

const IN = ['even'];
const setup = G => inside(G, { olav: POS.olavEsse, tiril: POS.tirilHylle, even: POS.evenTavle });
const opts = { inSteps: IN, setup };

export default {
  async start(G, s) {
    if (s.step === 'start') s.step = 'even';
    restore(G, s, opts);
  },
  wants: (G, id, s) => doorWants(G, id, s, IN) || (id === 'oppslag' && s.step === 'even' && inSmia(G)),
  label: (G, id, s) => (id === 'oppslag' ? 'Les oppslaget' : doorLabel(G, id, s)),
  async interact(G, id, s) {
    const { ui, state } = G;
    if (await door(G, id, s, opts)) return true;
    if (s.step === 'even' && inSmia(G) && (id === 'even' || id === 'oppslag')) {
      await ui.lines(C.even);
      const r = await run(G, 'even', 'detektiv', { ...C.detektiv, title: OPPSLAG.title, byline: OPPSLAG.byline, tekst: OPPSLAG.tekst, feil: OPPSLAG.feil });
      state.results.push({ quest: 'detektiv', q: 'Nynorskdetektiven: ni bokmålsformer', firstTry: r.first });
      G.rooms.smia.notice(OPPSLAG.title, OPPSLAG.rett, true);
      G.bonus(Math.max(5, 20 - r.mistakes * 2 - r.hints * 3), 'Detektivarbeidet');
      await ui.ask(C.q_kvifor, 'detektiv');
      await ui.ask(C.q_vanleg, 'detektiv');
      await ui.lines(C.outro);
      state.choices.detektiv = C.choiceText;
      s.step = 'done';
      G.complete();
      return true;
    }
    if (s.step === 'even' && (id === 'olav' || id === 'tiril')) { await ui.say(['olav', 'Even står ved tavla. Sjå over oppslaget hans.']); return true; }
    return false;
  },
  objective: (G, s) => (!inSmia(G) && IN.includes(s.step) ? 'Gå inn i Smia.' : C.obj['step_' + s.step] ?? ''),
  target: (G, s) => viaDoor(G, s, IN, s.step === 'even' ? 'even' : null),
  markers(G, s) { const t = this.target(G, s); return t ? [t] : []; },
};
