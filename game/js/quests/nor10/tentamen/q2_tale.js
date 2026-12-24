// Norsk 10. trinn, akt 4, Q2 – Talen og artikkelen. Mayor Solveig Lie's 17 May speech (nynorsk) by the
// town hall: mark a rhetorical question and a repetition, find the message. Then Even's personal article
// (bokmål) in the Skuleavisa office: mark a personal example and a comparison, the appeal forms, and what the
// two texts share.
import C from '../../../../content/nor10/tentamen/q2_tale.js';
import TALE from '../../../../content/nor/tekster/nor10_tentamen_tale.js';
import ART from '../../../../content/nor/tekster/nor10_tentamen_artikkel.js';
import { only, inside, door, doorWants, doorLabel, viaDoor, restore, run } from './rom.js';

const PLAN = { even: 'skuleavisa' };
const SETUP = {
  skuleavisa: (G, room) => {
    inside(G, 'skuleavisa', { even: [...room.at.pult1, -1.0, -0.7], sander: [...room.at.oppslag, 2.2, -5], kaja: [...room.at.sofa, -3.8, 2.6] });
    room.board('Sakprosa: tale og artikkel', 'Tema · budskap · virkemidler · appellformer');
    room.front('Jeg snakker ikke som dere – og det er greit', ['En personlig artikkel av Even, 10. trinn.', 'Side 3: Ordføreren om 17. mai.']);
  },
};
// Solveig stands outside the town hall, facing the square
function placeSolveig(G) {
  only(G, ['solveig']);
  const d = G.village.spots.door_kommune; if (!d) return;
  const len = Math.hypot(d.x, d.z) || 1, ux = -d.x / len, uz = -d.z / len;
  G.cast.get('solveig').place(d.x + ux * 2.0, d.z + uz * 2.0, Math.atan2(ux, uz));
}

export default {
  async start(G, s) {
    if (s.step === 'start') s.step = 'solveig';
    if (s.step === 'solveig') { if (!G.inside()) placeSolveig(G); else restore(G, s, PLAN, SETUP); return; }
    restore(G, s, PLAN, SETUP);
  },
  wants: (G, id, s) => doorWants(G, id, s, PLAN) || (s.step === 'solveig' && id === 'door_kommune' && !G.inside()),
  label: (G, id, s) => (id === 'door_kommune' && s.step === 'solveig' ? 'Snakk med Solveig' : doorLabel(PLAN)(G, id, s)),
  async interact(G, id, s) {
    const { ui, state } = G;
    if (await door(G, id, s, PLAN, SETUP, { onOut: G => { if (s.step === 'solveig') placeSolveig(G); } })) return true;
    if (s.step === 'solveig' && (id === 'solveig' || id === 'door_kommune')) {
      await ui.lines(C.solveig);
      const r = await run(G, 'solveig', 'leser', { text: TALE, mode: 'les', ...C.lesTale });
      state.results.push({ quest: 'talen', q: 'Virkemidler i talen', firstTry: !!r.first });
      ui.unlock('retorisk', 'gjentakelse');
      const b = await run(G, 'solveig', 'valg', C.budskap);
      state.results.push({ quest: 'talen', q: 'Budskapet i talen', firstTry: b.first });
      await ui.lines(C.solveigDone);
      s.step = 'even';
      return true;
    }
    if (s.step === 'even' && G.inside() === 'skuleavisa' && (id === 'even' || id === 'red_pult')) {
      await ui.lines(C.even);
      const r = await run(G, 'even', 'leser', { text: ART, mode: 'les', ...C.lesArtikkel });
      state.results.push({ quest: 'talen', q: 'Virkemidler i artikkelen', firstTry: !!r.first });
      await ui.ask(C.q_appell, 'talen');
      await ui.ask(C.q_felles, 'talen');
      await ui.lines(C.outro);
      state.choices.talen = C.choiceText;
      s.step = 'done';
      G.complete();
      return true;
    }
    if (s.step === 'even' && id === 'solveig') { await ui.say(['solveig', 'Even sit i redaksjonen til Skuleavisa. Gå inn skuledøra.']); return true; }
    return false;
  },
  objective: (G, s) => C.obj['step_' + s.step] ?? '',
  target: (G, s) => (s.step === 'solveig' ? (G.inside() ? viaDoor(G, s, PLAN, null) : 'solveig') : viaDoor(G, s, PLAN, s.step === 'even' ? 'even' : null)),
  markers(G, s) { const t = this.target(G, s); return t ? [t] : []; },
};
