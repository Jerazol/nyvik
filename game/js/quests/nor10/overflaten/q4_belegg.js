// Norsk 10. trinn, akt 1, Q4 – Belegg. «Hvorfor blir Jonas hjemme?» Mark two sentences that explain it, then
// write 5–8 sentences with 1–2 real quotes (claim – quote – explanation). The quote check uses the story text.
import C from '../../../../content/nor10/overflaten/q4_belegg.js';
import TEXT from '../../../../content/nor/tekster/nor10_overflaten_laurdag.js';
import { inside, door, doorWants, doorLabel, viaDoor, restore, run, write, plain } from './rom.js';

const IN = ['ande'];
const setup = (G, room) => {
  inside(G, { ande: [...room.at.pult4, 1.0, 0.7], sander: [...room.at.oppslag, 2.2, -5], kaja: [...room.at.pult3, -1.0, 0.7] });
  room.board('Belegg', 'Påstand – sitat – forklaring');
};

export default {
  async start(G, s) {
    if (s.step === 'start') s.step = 'ande';
    restore(G, s, IN, setup);
  },
  wants: (G, id, s) => doorWants(G, id, s, IN),
  label: doorLabel,
  async interact(G, id, s) {
    const { ui, state } = G;
    if (await door(G, id, s, { inSteps: IN, setup })) return true;
    if (s.step === 'ande' && id === 'sander') { await ui.say(['sander', 'Ánde har en plan. Snakk med ham.']); return true; }
    if (s.step === 'ande' && id === 'kaja') { await ui.say(['kaja', 'Ánde har rett. Det står der – du må berre finne det.']); return true; }
    if (s.step === 'ande' && id === 'ande') {
      await ui.lines(C.ande);
      const m = await run(G, 'ande', 'leser', { text: TEXT, mode: 'les', ...C.mark });
      state.results.push({ quest: 'belegg', q: 'To steder som forklarer hvorfor Jonas blir hjemme', firstTry: (m.right?.belegg ?? 0) >= 2 && m.first !== false });
      await ui.lines(C.write);
      const r = await write(G, 'ande', 'belegg', 'Hvorfor blir Jonas hjemme? (tekstbelegg)', { ...C.verksted, quote: await plain(TEXT) });
      // the målform check also reads the nynorsk quotes, so it is left out of the bonus here
      const ok = Object.entries(r.checks).every(([k, v]) => k === 'standard' || v);
      G.bonus(ok ? 20 : 10, 'Svaret med tekstbelegg');
      ui.unlock('belegg', 'sitat', 'pastand');
      await ui.lines(C.outro);
      state.choices.belegg = C.choiceText;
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
