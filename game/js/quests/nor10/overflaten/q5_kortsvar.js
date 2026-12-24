// Norsk 10. trinn, akt 1, Q5 – Kortsvar. Sander's «Straffen» with Petter: three exam-style short-answer
// tasks (pick the best of three answers; the weak ones explain what they lack), then the pupil's own short
// answer for Sander, and Viken's closing words with the Skrivemappa download. Last quest of the act.
import C from '../../../../content/nor10/overflaten/q5_kortsvar.js';
import TEXT from '../../../../content/nor/tekster/nor10_overflaten_straffen.js';
import { inside, door, doorWants, doorLabel, viaDoor, restore, run, write, plain } from './rom.js';

const IN = ['petter', 'sander', 'viken'];
const setup = (G, room) => {
  inside(G, { petter: [...room.at.skrivar, 6, 3.6], sander: [...room.at.oppslag, 2.2, -5], viken: [...room.at.viken, -5.5, -0.6], tiril: [...room.at.pult1, -1.0, -0.7] });
  room.board('Kortsvar', 'Svar på oppgaven · belegg · forklaring');
  room.front('Tirils noveller: Under overflaten', ['«Kassane» og «Laurdagskveld» – to noveller om det som ikke blir sagt.', 'Side 7: «Straffen» av Sander.']);
};

export default {
  async start(G, s) {
    if (s.step === 'start') s.step = 'petter';
    restore(G, s, IN, setup);
  },
  wants: (G, id, s) => doorWants(G, id, s, IN) || (id === 'red_oppslag' && s.step === 'sander'),
  label: doorLabel,
  async interact(G, id, s) {
    const { ui, state } = G;
    if (await door(G, id, s, { inSteps: IN, setup })) return true;
    if (s.step === 'petter' && (id === 'sander' || id === 'viken')) { await ui.say(['sander', 'Petter har novella mi. Han er ved skriveren.']); return true; }
    if (s.step === 'petter' && id === 'petter') {
      await ui.lines(C.petter);
      await run(G, 'petter', 'leser', { text: TEXT, mode: 'les', ...C.les });
      await ui.lines(C.petterMid);
      let all = 0;
      for (const [i, t] of C.tasks.entries()) {
        const r = await run(G, t.by, 'valg', t);
        state.results.push({ quest: 'kortsvar', q: `Kortsvar ${i + 1}`, firstTry: r.first });
        if (r.first) all++;
      }
      G.bonus(5 + all * 5, 'Kortsvarene');
      await ui.ask(C.q_mangler, 'kortsvar');
      await ui.lines(C.petterDone);
      s.step = 'sander';
      return true;
    }
    if (s.step === 'sander' && id === 'petter') { await ui.say(C.petterWaiting); return true; }
    if (s.step === 'sander' && (id === 'sander' || id === 'red_oppslag')) {
      await ui.lines(C.sander);
      const r = await write(G, 'sander', 'kortsvar', 'Kortsvar: Mats og pappa i «Straffen»', { ...C.verksted, quote: await plain(TEXT) });
      G.bonus(r.allOk ? 15 : 8, 'Kortsvaret ditt');
      s.step = 'viken';
      return true;
    }
    if (s.step === 'viken' && id === 'viken') {
      await ui.lines(C.viken);
      const pick = await ui.choose(C.mappa.speaker, C.mappa.text, C.mappa.options);
      if (pick === 0) { const { exportMappa } = await import('../../../ui/nor/skrivemappa.js'); exportMappa(G); }
      state.choices.kortsvar = C.choiceText;
      s.step = 'done';
      G.complete();
      return true;
    }
    return false;
  },
  objective: (G, s) => C.obj['step_' + s.step] ?? '',
  target: (G, s) => viaDoor(G, s, IN, IN.includes(s.step) ? s.step : null),
  markers(G, s) { const t = this.target(G, s); return t ? [t] : []; },
};
