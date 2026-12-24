// Norsk 8. trinn, akt 1, Q2 – Midt i teksten. In the reading corner: a VØL chart before reading, Viken's
// article in Leseren with five keywords marked and a question in the margin, the meaning of «gjenkalle»
// from the context, the L column after reading, and which strategy helped (no right answer).
import C from '../../../../content/nor8/biblioteket/q2_midt.js';
import TEXT from '../../../../content/nor/tekster/nor8_glemmer.js';
import { inLib, outside, inside, door, doorWants, doorLabel, viaDoor, run } from './rom.js';

const IN = ['viken'];
const setup = (G, room) => inside(G, { viken: [...room.at.lesekrok, -4.6, 3.0], ragna: [...room.at.ragna, 0, 0] });

export default {
  async start(G, s) {
    if (s.step === 'start') s.step = 'viken';
    if (inLib(G)) setup(G, G.rooms.bibliotek); else outside(G, []);
  },
  wants: (G, id, s) => doorWants(G, id, s, IN),
  label: doorLabel,
  async interact(G, id, s) {
    const { ui, state } = G;
    if (await door(G, id, s, { inSteps: IN, setup })) return true;
    if (s.step === 'viken' && id === 'ragna') { await ui.say(['ragna', 'Viken ventar på deg i lesekroken.']); return true; }
    if (s.step === 'viken' && id === 'viken') {
      await ui.lines(C.meet);
      const v = await run(G, 'viken', 'vol', C.volFor);
      ui.unlock('vol');
      await ui.lines(C.beforeRead);
      const r = await run(G, 'viken', 'leser', { text: TEXT, mode: 'les', ...C.les });
      s.keywords = r.marks.nokkel ?? [];
      s.note = r.note;
      G.bonus(r.first ? 10 : 5, 'Nøkkelordene');
      ui.unlock('nokkelord');
      await ui.ask(C.q_ord, 'midt');
      const e = await run(G, 'viken', 'vol', { ...C.volEtter, v: v.v, o: v.o });
      const { addCard } = await import('../../../ui/nor/skrivemappa.js');
      addCard(G, 'vol', { title: 'VØL-skjema: Hvorfor glemmer vi?', lines: [`Vet: ${v.v}`, `Ønsker å vite: ${v.o}`, `Lært: ${e.l.join(' · ')}`, `Spørsmål i margen: ${r.note}`] });
      const pick = await ui.choose(C.q_strategi.speaker, C.q_strategi.text, C.q_strategi.options);
      state.choices.strategi = `Strategien som hjalp deg mest: ${C.q_strategi.options[pick].toLowerCase()}.`;
      await ui.lines(C.strategiReply);
      ui.unlock('lesestrategi');
      state.choices.midt = C.choiceText(s.keywords.map(k => `«${k}»`).join(', '));
      s.step = 'done';
      G.complete();
      return true;
    }
    return false;
  },
  objective: (G, s) => C.obj['step_' + s.step] ?? '',
  target: (G, s) => viaDoor(G, s, IN, s.step === 'viken' ? 'viken' : null),
  markers(G, s) { const t = this.target(G, s); return t ? [t] : []; },
};
