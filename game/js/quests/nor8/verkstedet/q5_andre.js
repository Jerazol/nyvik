// Norsk 8. trinn, akt 3, Q5 – Les andres. Petter (bokmål) and Tiril (nynorsk) share their drafts; the pupil reads
// each in Leseren and gives «to stjerner og et ønske» from what the text really has and lacks, finds three errors
// in Petter's second paragraph, and says which change would help Tiril most. The act ends outside the library
// with the offer to download Skrivemappa.
import C from '../../../../content/nor8/verkstedet/q5_andre.js';
import PETTER from '../../../../content/nor/tekster/nor8_verkstedet_petter.js';
import TIRIL from '../../../../content/nor/tekster/nor8_verkstedet_tiril.js';
import { inV, outside, workshopPeople, goOut, door, doorWants, doorLabel, viaDoor, run } from './rom.js';

const IN = ['ragna', 'petter', 'tiril'];
const setup = (G, room) => workshopPeople(G, room, 'andre');

export default {
  async start(G, s) {
    if (s.step === 'start') s.step = 'ragna';
    if (inV(G)) setup(G, G.rooms.verksted); else outside(G, []);
  },
  wants: (G, id, s) => doorWants(G, id, s, IN),
  label: doorLabel,
  async interact(G, id, s) {
    const { ui, state } = G;
    if (await door(G, id, s, { inSteps: IN, setup })) return true;
    if (s.step === 'ragna' && id === 'ragna') { await ui.lines(C.ragna); s.step = 'petter'; return true; }
    if (s.step === 'ragna' && (id === 'petter' || id === 'tiril')) { await ui.say([id, id === 'tiril' ? 'Ragna vil seie noko først.' : 'Ragna skal si noe først.']); return true; }
    if (s.step === 'petter' && id === 'tiril') { await ui.say(['tiril', 'Les Petter sin først. Han har venta lenge.']); return true; }
    if (s.step === 'petter' && id === 'petter') {
      await ui.lines(C.petter);
      await run(G, 'petter', 'leser', { text: PETTER, mode: 'les', ...C.lesPetter });
      const r1 = await run(G, 'petter', 'respons', C.responsPetter);
      const f = await run(G, 'petter', 'leser', { text: PETTER, mode: 'les', prompt: C.feil.prompt,
        mark: { unit: 'sentence', explain: C.feil.explain, hint: C.feil.hint, cats: [{ id: 'feil', label: 'Feil', color: '#f4a8a8', need: 3, accept: PETTER.errors }] } });
      G.bonus((r1.first ? 8 : 4) + (f.first ? 8 : 4), 'Respons til Petter');
      state.choices.respons_petter = `Til Petter: ⭐ ${r1.stars.join(' ⭐ ')} · Ønske: ${r1.wish}`;
      await ui.lines(C.petterDone);
      s.step = 'tiril';
      return true;
    }
    if (s.step === 'tiril' && id === 'petter') { await ui.say(['petter', 'Nå er det Tiril sin tur.']); return true; }
    if (s.step === 'tiril' && id === 'tiril') {
      await ui.lines(C.tiril);
      await run(G, 'tiril', 'leser', { text: TIRIL, mode: 'les', ...C.lesTiril });
      const r2 = await run(G, 'tiril', 'respons', C.responsTiril);
      await ui.ask(C.q_hjelp, 'andre');
      G.bonus(r2.first ? 8 : 4, 'Respons til Tiril');
      state.choices.respons_tiril = `Til Tiril: ⭐ ${r2.stars.join(' ⭐ ')} · Ønske: ${r2.wish}`;
      await ui.lines(C.tirilDone);
      await ui.lines(C.outro);
      state.choices.andre = C.choiceText;
      await ui.fade(C.endFade, async () => goOut(G, ['ragna', 'tiril', 'petter']));
      const pick = await ui.choose(C.mappa.speaker, C.mappa.text, C.mappa.options);
      if (pick === 0) { const { exportMappa } = await import('../../../ui/nor/skrivemappa.js'); exportMappa(G); }
      s.step = 'done';
      G.complete();
      return true;
    }
    return false;
  },
  objective: (G, s) => C.obj['step_' + s.step] ?? (s.step === 'ragna' ? 'Snakk med Ragna i skriveverkstedet.' : ''),
  target: (G, s) => viaDoor(G, s, IN, { ragna: 'ragna', petter: 'petter', tiril: 'tiril' }[s.step] ?? null),
  markers(G, s) { const t = this.target(G, s); return t ? [t] : []; },
};
