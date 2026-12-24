// Norsk 10. trinn, akt 4, Q1 – Modellteksten. A recap of the autumn, then Viken meets the pupil at the school
// door and shows a model analysis of Sander's «Straffen» in the exam classroom: mark the parts in Leseren,
// put a cut-up analysis in order (Rekke), and two questions.
import C from '../../../../content/nor10/tentamen/q1_modell.js';
import TEXT from '../../../../content/nor/tekster/nor10_tentamen_modell.js';
import { outside, inside, door, doorWants, doorLabel, viaDoor, restore, run } from './rom.js';

const PLAN = { viken: 'eksamen' };
const SETUP = {
  eksamen: (G, room) => {
    inside(G, 'eksamen', { viken: [...room.at.viken, 0, 2], kaja: [...room.at.aisle1, -1.9, -4], sander: [...room.at.aisle2, 0.7, -4] });
    room.board('Modelltekst: analyse', 'Innledning · påstand · belegg · forklaring · avslutning');
  },
};

export default {
  async start(G, s) {
    if (s.step === 'start') {
      outside(G, ['viken']);
      const { ensureHovedmal } = await import('../../../ui/nor/hovedmal.js');
      await ensureHovedmal(G);
      await G.ui.lines(C.intro);
      s.step = 'meet';
    }
    if (s.step === 'meet') { if (!G.inside()) outside(G, ['viken']); return; }
    restore(G, s, PLAN, SETUP);
  },
  wants: (G, id, s) => doorWants(G, id, s, PLAN),
  label: doorLabel(PLAN),
  async interact(G, id, s) {
    const { ui, state } = G;
    if (s.step === 'meet' && (id === 'viken' || id === 'skole')) {
      s.step = 'viken';
      await ui.fade(C.fadeIn, async () => { const room = await G.enterInterior('eksamen'); SETUP.eksamen(G, room); });
      return this.interact(G, 'viken', s);
    }
    if (await door(G, id, s, PLAN, SETUP)) return true;
    if (s.step === 'viken' && G.inside() === 'eksamen' && (id === 'viken' || id === 'eks_kateter')) {
      await ui.lines(C.viken);
      const r = await run(G, 'viken', 'leser', { text: TEXT, mode: 'les', ...C.les });
      state.results.push({ quest: 'modell', q: 'Delene i analysen', firstTry: !!r.first });
      ui.unlock('modelltekst', 'analyse');
      await ui.ask(C.q_pastand, 'modell');
      await ui.lines(C.rekkeIntro);
      const k = await run(G, 'viken', 'rekke', C.rekke);
      G.bonus(k.first ? 10 : 5, 'Analysen i riktig rekkefølge');
      await ui.ask(C.q_avslutning, 'modell');
      ui.unlock('avslutning');
      await ui.lines(C.outro);
      state.choices.modell = C.choiceText;
      s.step = 'done';
      G.complete();
      return true;
    }
    if (G.inside() === 'eksamen' && (id === 'kaja' || id === 'sander')) { await ui.say([id, (await import('../../../../content/nor10/tentamen/folk.js')).IDLE[id][0]]); return true; }
    return false;
  },
  objective: (G, s) => (s.step === 'meet' ? 'Snakk med Viken ved skoledøra.' : C.obj['step_' + s.step] ?? ''),
  target: (G, s) => (s.step === 'meet' ? 'viken' : viaDoor(G, s, PLAN, s.step === 'viken' ? 'viken' : null)),
  markers(G, s) { const t = this.target(G, s); return t ? [t] : []; },
};
