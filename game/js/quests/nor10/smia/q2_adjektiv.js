// Norsk 10. trinn, akt 2, Q2 – Adjektiv. At the shelf, Tiril explains agreement (stor – stort – store) and the
// definite form (den store kniven); the pupil writes eight shelf labels in Samsvar, which go up on the shelf edge.
import C from '../../../../content/nor10/smia/q2_adjektiv.js';
import { inSmia, inside, door, doorWants, doorLabel, viaDoor, restore, run, POS } from './rom.js';

const IN = ['tiril'];
const setup = G => inside(G, { olav: POS.olavEsse, tiril: POS.tirilHylle, even: POS.evenBenk });
const opts = { inSteps: IN, setup };

export default {
  async start(G, s) {
    if (s.step === 'start') s.step = 'tiril';
    restore(G, s, opts);
  },
  wants: (G, id, s) => doorWants(G, id, s, IN) || (id === 'hylle' && s.step === 'tiril' && inSmia(G)),
  label: (G, id, s) => (id === 'hylle' ? 'Skriv merkelapper' : doorLabel(G, id, s)),
  async interact(G, id, s) {
    const { ui, state } = G;
    if (await door(G, id, s, opts)) return true;
    if (s.step === 'tiril' && inSmia(G) && (id === 'tiril' || id === 'hylle')) {
      await ui.lines(C.tiril);
      const r = await run(G, 'tiril', 'samsvar', C.samsvar);
      state.results.push({ quest: 'adjektiv', q: 'Merkelappar med samsvarsbøying', firstTry: r.first });
      s.labels = r.labels; G.rooms.smia.labels(r.labels);
      G.bonus(r.first ? 15 : 8, 'Merkelappane');
      ui.unlock('samsvarsboying');
      await ui.ask(C.q_form1, 'adjektiv');
      await ui.ask(C.q_form2, 'adjektiv');
      await ui.lines(C.outro);
      state.choices.adjektiv = C.choiceText;
      s.step = 'done';
      G.complete();
      return true;
    }
    if (s.step === 'tiril' && (id === 'olav' || id === 'even')) { await ui.say(['olav', 'Tiril ventar ved hylla.']); return true; }
    return false;
  },
  objective: (G, s) => (!inSmia(G) && IN.includes(s.step) ? 'Gå inn i Smia.' : C.obj['step_' + s.step] ?? ''),
  target: (G, s) => viaDoor(G, s, IN, s.step === 'tiril' ? 'tiril' : null),
  markers(G, s) { const t = this.target(G, s); return t ? [t] : []; },
};
