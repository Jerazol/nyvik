// Norsk 10. trinn, akt 1, Q3 – Konflikten. Tiril's «Laurdagskveld» with Sander: events on the tension curve
// with the turning point at the top, inner/outer conflict; then direct and indirect characterisation with Tiril.
import C from '../../../../content/nor10/overflaten/q3_konflikt.js';
import TEXT from '../../../../content/nor/tekster/nor10_overflaten_laurdag.js';
import { inRoom, inside, door, doorWants, doorLabel, viaDoor, restore, run } from './rom.js';

const IN = ['sander', 'tiril'];
const setup = (G, room) => {
  inside(G, { sander: [...room.at.pult2, 1.0, -0.7], tiril: [...room.at.tavle, -6.0, -0.6], ande: [...room.at.pult4, 1.0, 0.7] });
  room.board('Konflikt og vendepunkt', 'Indre · ytre · hvor snur det?');
};

export default {
  async start(G, s) {
    if (s.step === 'start') s.step = 'sander';
    restore(G, s, IN, setup);
  },
  wants: (G, id, s) => doorWants(G, id, s, IN),
  label: doorLabel,
  async interact(G, id, s) {
    const { ui, state } = G;
    if (await door(G, id, s, { inSteps: IN, setup })) return true;
    if (s.step === 'sander' && id === 'tiril') { await ui.say(['tiril', 'Sander har den andre novella mi. Snakk med han først!']); return true; }
    if (s.step === 'sander' && id === 'sander') {
      await ui.lines(C.sander);
      await run(G, 'sander', 'leser', { text: TEXT, mode: 'les', ...C.les });
      await ui.lines(C.sanderMid);
      const r = await run(G, 'sander', 'rekke', C.rekke);
      state.results.push({ quest: 'konflikt', q: 'Spenningskurven i «Laurdagskveld»', firstTry: r.first });
      G.bonus(r.first ? 10 : 5, 'Spenningskurven');
      ui.unlock('vendepunkt');
      await ui.ask(C.q_konflikt, 'konflikt');
      ui.unlock('ytre', 'indre');
      await ui.lines(C.sanderDone);
      s.step = 'tiril';
      return true;
    }
    if (s.step === 'tiril' && id === 'sander') { await ui.say(C.sanderWaiting); return true; }
    if (s.step === 'tiril' && id === 'tiril') {
      await ui.lines(C.tiril);
      await ui.sort(C.sort, 'konflikt');
      ui.unlock('personskildring', 'direkte', 'indirekte');
      await ui.ask(C.q_vendepunkt, 'konflikt');
      await ui.lines(C.outro);
      state.choices.konflikt = C.choiceText;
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
