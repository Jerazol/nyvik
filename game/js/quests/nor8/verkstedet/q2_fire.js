// Norsk 8. trinn, akt 3, Q2 – Samme scene, fire måter. At her work table Tiril has one flat sentence; the pupil
// rewrites it four times (one per narrative mode) in an honest checker, says which version builds most tension
// (any answer – it is a reflection) and why each new speaker gets a new line.
import C from '../../../../content/nor8/verkstedet/q2_fire.js';
import { inV, outside, workshopPeople, door, doorWants, doorLabel, viaDoor, run, mappa } from './rom.js';

const IN = ['tiril'];
const setup = (G, room) => workshopPeople(G, room, 'fire');

export default {
  async start(G, s) {
    if (s.step === 'start') s.step = 'tiril';
    if (inV(G)) setup(G, G.rooms.verksted); else outside(G, []);
  },
  wants: (G, id, s) => doorWants(G, id, s, IN),
  label: doorLabel,
  async interact(G, id, s) {
    const { ui, state } = G;
    if (await door(G, id, s, { inSteps: IN, setup })) return true;
    if (s.step === 'tiril' && id === 'ragna') { await ui.say(['ragna', 'Tiril har ei setning som treng hjelp. Ho sit ved bordet sitt.']); return true; }
    if (s.step === 'tiril' && id === 'tiril') {
      await ui.lines(C.tiril);
      const r = await run(G, 'tiril', 'fire', C.fire);
      await mappa(G, 'fire', { title: 'Samme scene, fire måter', prompt: `${C.fire.prompt} («${C.fire.flat}»)`,
        text: ['handling', 'tanke', 'replikk', 'skildring'].map(k => r.texts[k]).join('\n\n'), checks: r.checks, ticks: r.ticks });
      G.bonus(r.allOk ? 15 : 6, 'Fire versjoner');
      await ui.lines(C.tirilDone);
      await run(G, 'tiril', 'valg', C.spenning);
      await ui.ask(C.q_linje, 'fire');
      state.choices.fire = C.choiceText;
      await ui.lines(C.outro);
      s.step = 'done';
      G.complete();
      return true;
    }
    return false;
  },
  objective: (G, s) => C.obj['step_' + s.step] ?? '',
  target: (G, s) => viaDoor(G, s, IN, s.step === 'tiril' ? 'tiril' : null),
  markers(G, s) { const t = this.target(G, s); return t ? [t] : []; },
};
