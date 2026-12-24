// Norsk 10. trinn, akt 4, Q5 – Fagsamtalen. Viken helps the pupil pick a cue card (kept in Skrivemappa);
// sensor Brit Hauge (nynorsk) holds the fagsamtale in the small room behind the classroom: two answers built
// from claim, example and explanation, and a self-assessment. Back in the classroom Viken ends the act and
// offers the Skrivemappa download. Last quest of the act and of norsk 10. trinn.
import C from '../../../../content/nor10/tentamen/q5_fagsamtale.js';
import { inside, door, doorWants, doorLabel, viaDoor, restore, run } from './rom.js';

const PLAN = { viken: 'eksamen', hauge: 'samtale', slutt: 'eksamen' };
let S = null;            // the quest state, for the room setups
const SETUP = {
  eksamen: (G, room) => {
    const end = S?.step === 'slutt';
    inside(G, 'eksamen', end
      ? { viken: [...room.at.viken, 0, 2], ande: [...room.at.aisle2, 0, -2.7], even: [...room.at.aisle3, 0, -2.7] }
      : { viken: [...room.at.viken, 0, 2] });
    room.board('Muntlig: fagsamtale', 'Emne: Å høre til');
  },
  samtale: (G, room) => inside(G, 'samtale', { hauge: [...room.at.hauge, 0, 2] }),
};
const ask = t => ({ ...t, question: t.hauge });

export default {
  async start(G, s) {
    S = s;
    if (s.step === 'start') s.step = 'viken';
    restore(G, s, PLAN, SETUP);
  },
  wants: (G, id, s) => doorWants(G, id, s, PLAN) || (id === 'sam_bord' && s.step === 'hauge' && G.inside() === 'samtale'),
  label: doorLabel(PLAN),
  async interact(G, id, s) {
    S = s;
    const { ui, state } = G;
    if (await door(G, id, s, PLAN, SETUP)) return true;
    const room = G.inside();
    if (s.step === 'viken' && room === 'eksamen' && (id === 'viken' || id === 'eks_kateter')) {
      await ui.lines(C.viken);
      const r = await run(G, 'viken', 'valg', C.kort);
      state.results.push({ quest: 'fagsamtale', q: 'Stikkordskortet', firstTry: r.first });
      const { addCard } = await import('../../../ui/nor/skrivemappa.js');
      addCard(G, 'stikkord', { title: C.kortTitle, lines: C.kortLines });
      await ui.lines(C.vikenDone);
      s.step = 'hauge';
      return true;
    }
    if (s.step === 'hauge' && room === 'eksamen' && id === 'viken') { await ui.say(C.vikenWaiting); return true; }
    if (s.step === 'hauge' && room === 'samtale' && (id === 'hauge' || id === 'sam_bord')) {
      await ui.lines(C.hauge);
      const a = await run(G, 'hauge', 'samtale', ask(C.s1));
      state.results.push({ quest: 'fagsamtale', q: 'Fagsamtale: «Benken»', firstTry: a.first });
      ui.unlock('fagsamtale');
      await ui.say(C.s1Reply);
      const b = await run(G, 'hauge', 'samtale', ask(C.s2));
      state.results.push({ quest: 'fagsamtale', q: 'Fagsamtale: sammenligning', firstTry: b.first });
      G.bonus(5 + (a.first ? 5 : 0) + (b.first ? 5 : 0), 'Fagsamtalen');
      await ui.say(C.s2Reply);
      const pick = await ui.choose(C.selv.speaker, C.selv.text, C.selv.options);
      state.choices.selvvurdering = C.selv.options[pick];
      state.texts['Fagsamtale med sensor'] = `${a.answer}\n\n${b.answer}\n\nSelvvurdering: ${C.selv.options[pick]}`;
      await ui.lines(C.haugeDone);
      s.step = 'slutt';
      return true;
    }
    if (s.step === 'slutt' && room === 'samtale' && id === 'hauge') { await ui.say(C.haugeWaiting); return true; }
    if (s.step === 'slutt' && room === 'eksamen' && (id === 'viken' || id === 'eks_kateter')) {
      await ui.lines(C.slutt);
      const pick = await ui.choose(C.mappa.speaker, C.mappa.text, C.mappa.options);
      if (pick === 0) { const { exportMappa } = await import('../../../ui/nor/skrivemappa.js'); exportMappa(G); }
      state.choices.fagsamtale = C.choiceText;
      s.step = 'done';
      G.complete();
      return true;
    }
    return false;
  },
  objective: (G, s) => C.obj['step_' + s.step] ?? '',
  target: (G, s) => viaDoor(G, s, PLAN, s.step === 'hauge' ? 'hauge' : 'viken'),
  markers(G, s) { const t = this.target(G, s); return t ? [t] : []; },
};
