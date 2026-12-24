// Norsk 8. trinn, akt 4, Q4 – Bokpraten. Guro helps plan a book talk for the reopening and design one slide
// (ui/nor/sistesiden_bokprat.js); the slide is shown live on the big screen in the hall. Then classmates try
// the audience's seats: two questions (why that picture, why the genre). Cue card into Skrivemappa.
import C from '../../../../content/nor8/sistesiden/q4_bokprat.js';
import { inSal, inside, door, doorWants, doorLabel, viaDoor, run } from './rom.js';

const IN = ['inn', 'guro'];
function setup(G, room, s) {
  const a = room.at;
  room.party(false); room.lykta(false);
  if (s.step === 'inn') s.step = 'guro';
  const seats = a.publikum;
  inside(G, { guro: [...a.guro, 0, 4], even: [...seats[1], 0, -6], sander: [...seats[2], 0, -6], tiril: [...seats[5], 0, -6] });
}

export default {
  async start(G, s) {
    if (s.step === 'start') s.step = inSal(G) ? 'guro' : 'inn';
    if (inSal(G)) setup(G, G.rooms.festsal, s);
  },
  wants: (G, id, s) => doorWants(G, id, s, IN) || (inSal(G) && s.step === 'guro' && (id === 'guro' || id === 'scene')),
  label: (G, id, s) => (id === 'scene' ? 'Gå opp på scenen' : doorLabel(G, id, s)),
  async interact(G, id, s) {
    const { ui, state } = G;
    if (await door(G, id, s, { inSteps: IN, setup: (G, room) => setup(G, room, s) })) return true;
    if (s.step === 'guro' && (id === 'guro' || id === 'scene')) {
      await ui.lines(C.guro);
      const room = G.rooms.festsal;
      const r = await run(G, 'guro', 'bokprat', C.plan, { screen: room?.screen });
      ui.unlock('sammensatt_tekst', 'uttrykksform', 'formal');
      const { addCard } = await import('../../../ui/nor/skrivemappa.js');
      addCard(G, 'bokprat', { title: 'Huskekort til bokpraten', lines: r.lines });
      state.texts['Huskekort til bokpraten'] = r.lines.join('\n');
      state.results.push({ quest: 'bokprat', q: 'Planlegg bokpraten', firstTry: r.first });
      G.bonus(r.first ? 15 : 8, 'Bokpraten og lysbildet');
      await ui.lines(C.guroEtter);
      await ui.lines(C.publikum);
      await ui.ask(C.q_bilde, 'bokprat');
      await ui.ask(C.q_sjanger, 'bokprat');
      await ui.lines(C.outro);
      state.choices.bokprat = `${C.choiceText} Boka: «${r.tittel}» av ${r.forfatter}.`;
      s.step = 'done';
      G.complete();
      return true;
    }
    return false;
  },
  objective: (G, s) => C.obj['step_' + s.step] ?? '',
  target: (G, s) => viaDoor(G, s, IN, s.step === 'guro' ? 'guro' : null),
  markers(G, s) { const t = this.target(G, s); return t ? [t] : []; },
};
