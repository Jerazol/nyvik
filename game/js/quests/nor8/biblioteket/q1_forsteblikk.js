// Norsk 8. trinn, akt 1, Q1 – Første blikk. Outside the library Viken and Ragna start the writing club;
// in the reading corner the pupil previews Ragna's text in Leseren (førlesing: title, headings, pictures
// and the introduction), picks two predictions, reads the whole text and says which part gave the best clue.
import C from '../../../../content/nor8/biblioteket/q1_forsteblikk.js';
import TEXT from '../../../../content/nor/tekster/nor8_hundrear.js';
import { inLib, outside, inside, door, doorWants, doorLabel, viaDoor, run } from './rom.js';

const IN = ['lesekrok'];
const setup = (G, room) => inside(G, { ragna: [...room.at.lesekrok, -4.6, 3.0], viken: [...room.at.ragna, 0, 0] });

export default {
  async start(G, s) {
    if (s.step === 'start') {
      const { ensureHovedmal } = await import('../../../ui/nor/hovedmal.js');
      outside(G, ['viken', 'ragna']);
      await G.ui.lines(C.intro);
      await ensureHovedmal(G);
      s.step = 'viken';
    }
    if (s.step === 'viken') outside(G, ['viken', 'ragna']);
    if (IN.includes(s.step)) { if (inLib(G)) setup(G, G.rooms.bibliotek); else outside(G, []); }
  },
  wants: (G, id, s) => doorWants(G, id, s, IN) || (id === 'lesekrok' && s.step === 'lesekrok' && inLib(G)),
  label: doorLabel,

  async interact(G, id, s) {
    const { ui, state } = G;
    if (s.step === 'viken' && (id === 'viken' || id === 'ragna')) {
      await ui.lines(C.meet);
      s.step = 'lesekrok';
      await G.ui.fade(C.fadeIn, async () => { await G.enterInterior('bibliotek'); setup(G, G.rooms.bibliotek); });
      return true;
    }
    if (await door(G, id, s, { inSteps: IN, setup })) return true;
    if (s.step === 'lesekrok' && id === 'viken') { await ui.say(C.ragnaWaiting); return true; }
    if (s.step === 'lesekrok' && (id === 'ragna' || id === 'lesekrok')) {
      await ui.lines(C.lesekrok);
      await run(G, 'ragna', 'leser', { text: TEXT, mode: 'forlesing', ...C.forlesing });
      const p = await run(G, C.predict.by, 'valg', C.predict);
      G.bonus(p.first ? 10 : 5, 'Gode gjetninger');
      ui.unlock('forlesefase');
      await ui.lines(C.readAll);
      await run(G, 'ragna', 'leser', { text: TEXT, mode: 'les', ...C.les });
      await ui.ask(C.q_hint, 'forsteblikk');
      await ui.lines(C.outro);
      ui.unlock('lesefase');
      state.choices.forsteblikk = C.choiceText;
      s.step = 'done';
      G.complete();
      return true;
    }
    return false;
  },
  objective: (G, s) => C.obj['step_' + s.step] ?? '',
  target: (G, s) => viaDoor(G, s, IN, s.step === 'viken' ? 'viken' : s.step === 'lesekrok' ? 'ragna' : null),
  markers(G, s) { const t = this.target(G, s); return t ? [t] : []; },
};
