// Norsk 10. trinn, akt 1, Q1 – Tema og motiv. Sander and Tiril meet the pupil at the school door; in the
// Skuleavisa office the pupil reads Tiril's «Kassane» in Leseren, sorts Viken's cards into motif and
// theme, and writes the theme as one sentence in Skriveverkstedet.
import C from '../../../../content/nor10/overflaten/q1_tema.js';
import TEXT from '../../../../content/nor/tekster/nor10_overflaten_kassane.js';
import { inRoom, outside, inside, door, doorWants, doorLabel, viaDoor, restore, run, write } from './rom.js';

const IN = ['tiril', 'viken'];
const setup = (G, room) => {
  inside(G, { tiril: [...room.at.sofa, -3.8, 2.6], viken: [...room.at.viken, -5.5, -0.6], sander: [...room.at.pult2, 1.0, -0.7] });
  room.board('Tema og motiv', 'Hva skjer? Hva handler det egentlig om?');
};

export default {
  async start(G, s) {
    if (s.step === 'start') {
      outside(G, ['sander', 'tiril']);
      await G.ui.lines(C.intro);
      const { ensureHovedmal } = await import('../../../ui/nor/hovedmal.js');
      await ensureHovedmal(G);
      s.step = 'sander';
    }
    if (s.step === 'sander') outside(G, ['sander', 'tiril']);
    restore(G, s, IN, setup);
  },
  wants: (G, id, s) => doorWants(G, id, s, IN) || (id === 'red_sofa' && s.step === 'tiril' && inRoom(G)),
  label: doorLabel,
  async interact(G, id, s) {
    const { ui, state } = G;
    if (s.step === 'sander' && (id === 'sander' || id === 'tiril')) {
      await ui.lines(C.meet);
      s.step = 'tiril';
      await ui.fade(C.fadeIn, async () => { await G.enterInterior('skuleavisa'); setup(G, G.rooms.skuleavisa); });
      return true;
    }
    if (await door(G, id, s, { inSteps: IN, setup })) return true;
    if (s.step === 'tiril' && id === 'viken') { await ui.say(C.vikenWaiting); return true; }
    if (s.step === 'tiril' && (id === 'tiril' || id === 'red_sofa')) {
      await ui.lines(C.tiril);
      await run(G, 'tiril', 'leser', { text: TEXT, mode: 'les', ...C.les });
      await ui.lines(C.tirilAfter);
      s.step = 'viken';
      return true;
    }
    if (s.step === 'viken' && id === 'tiril') { await ui.say(C.tirilWaiting); return true; }
    if (s.step === 'viken' && id === 'viken') {
      await ui.lines(C.viken);
      await ui.sort(C.sort, 'tema');
      ui.unlock('motiv', 'tema');
      await ui.ask(C.q_motiv, 'tema');
      await ui.lines(C.write);
      const r = await write(G, 'viken', 'tema', 'Temaet i «Kassane»', C.verksted);
      G.bonus(r.allOk ? 15 : 8, 'Temasetningen');
      await ui.ask(C.q_tema, 'tema');
      await ui.lines(C.outro);
      ui.unlock('budskap');
      state.choices.tema = C.choiceText;
      s.step = 'done';
      G.complete();
      return true;
    }
    return false;
  },
  objective: (G, s) => C.obj['step_' + s.step] ?? '',
  target: (G, s) => viaDoor(G, s, IN, s.step === 'sander' ? 'sander' : IN.includes(s.step) ? s.step : null),
  markers(G, s) { const t = this.target(G, s); return t ? [t] : []; },
};
