// Norsk 10. trinn, akt 2, Q1 – Substantiv. Tiril and Even wait outside the new Smia sign; inside, Olav explains
// the three genders and the pupil forges six nouns in Ordsmia (gender, then four forms), hammers out the price
// sign (ui/forge.js), and the price board in the shop is written. Two questions from Olav and Tiril.
import C from '../../../../content/nor10/smia/q1_substantiv.js';
import { inSmia, inside, door, doorWants, doorLabel, viaDoor, restore, run, POS } from './rom.js';

const IN = ['inn', 'olav'];
const setup = (G, room) => inside(G, { olav: POS.olavEsse, tiril: POS.tirilHylle, even: POS.evenBenk });
const opts = { inSteps: IN, setup, enter: { inn: 'olav' }, outPeople: ['tiril', 'even'] };

export default {
  async start(G, s) {
    if (s.step === 'start') s.step = 'tiril';
    restore(G, s, opts);
  },
  wants: (G, id, s) => doorWants(G, id, s, IN) || (id === 'esse' && s.step === 'olav'),
  label: (G, id, s) => (id === 'esse' ? 'Gå bort til essa' : doorLabel(G, id, s)),
  async interact(G, id, s) {
    const { ui, state } = G;
    if (await door(G, id, s, opts)) return true;
    if (s.step === 'tiril' && (id === 'tiril' || id === 'even')) {
      await ui.lines(C.intro);
      s.step = 'inn';
      return true;
    }
    if (s.step === 'inn' && (id === 'tiril' || id === 'even')) { await ui.say(['tiril', 'Kom inn! Døra er open.']); return true; }
    if (s.step === 'olav' && inSmia(G) && (id === 'olav' || id === 'esse')) {
      await ui.lines(C.olav);
      const r = await run(G, 'olav', 'ordsmia', C.ordsmia);
      state.results.push({ quest: 'substantiv', q: 'Ordsmia: seks substantiv', firstTry: r.first });
      s.prices = true; G.rooms.smia.prices(C.prices);
      G.bonus(r.first ? 15 : 8, 'Substantiva i Ordsmia');
      if (r.hits) G.bonus(r.hits * 2, 'Smidd prisskilt');
      ui.unlock('hankjonn', 'hokjonn', 'inkjekjonn', 'boying', 'sidemal');
      await ui.ask(C.q_bok, 'substantiv');
      await ui.ask(C.q_sol, 'substantiv');
      await ui.lines(C.outro);
      state.choices.substantiv = C.choiceText;
      s.step = 'done';
      G.complete();
      return true;
    }
    if (s.step === 'olav' && (id === 'tiril' || id === 'even')) { await ui.say(['tiril', 'Bestefar ventar ved essa.']); return true; }
    return false;
  },
  objective: (G, s) => (s.step === 'inn' ? 'Gå inn i Smia.' : C.obj['step_' + s.step] ?? ''),
  target: (G, s) => viaDoor(G, s, IN, ({ tiril: 'tiril', olav: 'olav' })[s.step] ?? null),
  markers(G, s) { const t = this.target(G, s); return t ? [t] : []; },
};
