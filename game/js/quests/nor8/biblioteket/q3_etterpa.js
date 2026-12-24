// Norsk 8. trinn, akt 1, Q3 – Etterpå. A summary of Viken's article in Skriveverkstedet (own words, three
// of the pupil's own keywords from Q2), two stars and a wish from Tiril and Kaja, the main point; then a
// mind map of the keywords with Kaja by the stage and the better of two summaries.
import C from '../../../../content/nor8/biblioteket/q3_etterpa.js';
import TEXT from '../../../../content/nor/tekster/nor8_glemmer.js';
import { inLib, outside, inside, door, doorWants, doorLabel, viaDoor, run } from './rom.js';

const IN = ['tiril', 'kaja'];
const setup = (G, room) => inside(G, { tiril: [...room.at.lesekrok, 0, 4], kaja: [-1.6, -3.4, -0.6, 0], ragna: [...room.at.ragna, 0, 0] });
const FALLBACK = ['hjernen', 'glemmer', 'gjenkalle', 'repetere', 'søvn'];

export default {
  async start(G, s) {
    if (s.step === 'start') s.step = 'tiril';
    if (inLib(G)) setup(G, G.rooms.bibliotek); else outside(G, []);
  },
  wants: (G, id, s) => doorWants(G, id, s, IN),
  label: doorLabel,
  async interact(G, id, s) {
    const { ui, state } = G;
    if (await door(G, id, s, { inSteps: IN, setup })) return true;
    const kw = state.q.midt?.keywords?.length >= 3 ? state.q.midt.keywords : FALLBACK;
    if (s.step === 'tiril' && id === 'kaja') { await ui.say(['kaja', 'Tiril ventar på deg i lesekroken.']); return true; }
    if (s.step === 'tiril' && id === 'tiril') {
      await ui.lines(C.tiril);
      const { plainText } = await import('../../../ui/nor/leser.js');
      const { getHovedmal } = await import('../../../ui/nor/hovedmal.js');
      const task = { ...C.verksted, standard: getHovedmal(), source: plainText(TEXT), keywords: { need: 3, list: kw } };
      const r = await run(G, 'tiril', 'verksted', task);
      const { addToMappa } = await import('../../../ui/nor/skrivemappa.js');
      addToMappa(G, 'sammendrag', { title: 'Sammendrag: Hvorfor glemmer vi det vi leser?', prompt: C.verksted.prompt, text: r.text, checks: r.checks, ticks: r.ticks });
      G.bonus(r.allOk ? 15 : 8, 'Sammendraget');
      ui.unlock('sammendrag', 'etterlesefase');
      await ui.ask(C.q_hovud, 'etterpa');
      await ui.lines(C.tirilDone);
      s.step = 'kaja';
      return true;
    }
    if (s.step === 'kaja' && id === 'tiril') { await ui.say(C.tirilWaiting); return true; }
    if (s.step === 'kaja' && id === 'kaja') {
      await ui.lines(C.kaja);
      const r = await run(G, 'kaja', 'tankekart', { ...C.tankekart, words: kw.slice(0, 6) });
      const { addCard } = await import('../../../ui/nor/skrivemappa.js');
      addCard(G, 'tankekart', { title: `Tankekart: ${C.tankekart.centre}`, lines: Object.entries(r.map).map(([b, ws]) => `${b}: ${ws.join(', ')}`) });
      ui.unlock('tankekart');
      await ui.ask(C.q_beste, 'etterpa');
      await ui.lines(C.outro);
      state.choices.etterpa = C.choiceText;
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
