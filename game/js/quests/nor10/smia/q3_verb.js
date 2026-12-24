// Norsk 10. trinn, akt 2, Q3 – Svake verb. At the workbench Olav shows the four «moulds» (a-, e-, j- and
// kortverb) and the pupil sorts sixteen verbs; at the forge, Even and the pupil forge present, past and perfect
// in Ordsmia, then Olav adds a word on strong verbs.
import C from '../../../../content/nor10/smia/q3_verb.js';
import { inSmia, inside, door, doorWants, doorLabel, viaDoor, restore, run, POS } from './rom.js';

const IN = ['olav', 'even'];
const setup = G => inside(G, { olav: POS.olavBenk, tiril: POS.tirilHylle, even: POS.evenEsse });
const opts = { inSteps: IN, setup };

export default {
  async start(G, s) {
    if (s.step === 'start') s.step = 'olav';
    restore(G, s, opts);
  },
  wants: (G, id, s) => doorWants(G, id, s, IN) || (inSmia(G) && ((id === 'benk' && s.step === 'olav') || (id === 'esse' && s.step === 'even'))),
  label: (G, id, s) => (id === 'benk' ? 'Se på støpeformene' : id === 'esse' ? 'Smi verb ved essa' : doorLabel(G, id, s)),
  async interact(G, id, s) {
    const { ui, state } = G;
    if (await door(G, id, s, opts)) return true;
    if (s.step === 'olav' && inSmia(G) && (id === 'olav' || id === 'benk')) {
      await ui.lines(C.olav);
      await ui.sort(C.sort_verb, 'verb');
      await ui.ask(C.q_klasse, 'verb');
      ui.unlock('svake_verb', 'a_verb', 'e_verb', 'j_verb', 'kortverb');
      s.step = 'even';
      return true;
    }
    if (s.step === 'even' && inSmia(G) && (id === 'even' || id === 'esse')) {
      await ui.lines(C.even);
      const r = await run(G, 'even', 'ordsmia', C.ordsmia);
      state.results.push({ quest: 'verb', q: 'Ordsmia: fire svake verb', firstTry: r.first });
      G.bonus(r.first ? 15 : 8, 'Verba i Ordsmia');
      if (r.hits) G.bonus(r.hits * 2, 'Smidde støypeformer');
      await ui.lines(C.sterke);
      ui.unlock('sterke_verb');
      await ui.ask(C.q_kaste, 'verb');
      await ui.lines(C.outro);
      state.choices.verb = C.choiceText;
      s.step = 'done';
      G.complete();
      return true;
    }
    if (s.step === 'even' && id === 'olav') { await ui.say(['olav', 'Even står ved essa. Gå og smi saman med han.']); return true; }
    if (s.step === 'olav' && (id === 'even' || id === 'tiril')) { await ui.say(['tiril', 'Bestefar ventar ved arbeidsbenken.']); return true; }
    return false;
  },
  objective: (G, s) => (!inSmia(G) && IN.includes(s.step) ? 'Gå inn i Smia.' : C.obj['step_' + s.step] ?? ''),
  target: (G, s) => viaDoor(G, s, IN, ({ olav: 'olav', even: 'even' })[s.step] ?? null),
  markers(G, s) { const t = this.target(G, s); return t ? [t] : []; },
};
