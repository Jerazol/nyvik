// Norsk 10. trinn, akt 2, Q5 – Omsetjaren. Mayor Solveig Lie brings the kommune's notice about the Christmas
// market; the pupil translates it in Skriveverkstedet – to nynorsk (sidemål), or to bokmål if the pupil has
// nynorsk as hovedmål – with Tiril and Olav as readers. After delivery the extended word list
// (ui/nor/smia_sjekk.js: ordpar.js + ordpar_smia.js) points at any forms left («Sjekk også», never «Feil»).
// The translation goes into Skrivemappa.
import C from '../../../../content/nor10/smia/q5_omsetjar.js';
import TEXT from '../../../../content/nor/tekster/nor10_smia_kunngjering.js';
import { inSmia, inside, door, doorWants, doorLabel, viaDoor, restore, run, POS } from './rom.js';

const IN = ['solveig'];
const setup = G => inside(G, { olav: POS.olavEsse, tiril: POS.tirilHylle, solveig: POS.solveigDisk });
const opts = { inSteps: IN, setup };

export default {
  async start(G, s) {
    if (s.step === 'start') s.step = 'solveig';
    restore(G, s, opts);
  },
  wants: (G, id, s) => doorWants(G, id, s, IN) || (id === 'disk' && s.step === 'solveig' && inSmia(G)),
  label: (G, id, s) => (id === 'disk' ? 'Snakk med ordføreren' : doorLabel(G, id, s)),
  async interact(G, id, s) {
    const { ui, state } = G;
    if (await door(G, id, s, opts)) return true;
    if (s.step === 'solveig' && inSmia(G) && (id === 'solveig' || id === 'disk')) {
      const { getHovedmal } = await import('../../../ui/nor/hovedmal.js');
      const toNb = getHovedmal() === 'nn';
      await ui.lines(toNb ? C.solveigNn : C.solveig);
      const model = (toNb ? TEXT.tekst : TEXT.modell.tekst).join(' ');
      const task = toNb ? { ...C.verkstedNb, model } : { ...C.verksted, model };
      const r = await run(G, 'tiril', 'verksted', task);
      const { addToMappa } = await import('../../../ui/nor/skrivemappa.js');
      addToMappa(G, 'omsetjing', { title: toNb ? 'Oversettelse: Julemarked på torget' : 'Omsetjing: Julemarknad på torget', prompt: task.prompt, text: r.text, checks: r.checks, ticks: r.ticks });
      const { checkSmia } = await import('../../../ui/nor/smia_sjekk.js');
      const left = checkSmia(r.text, toNb ? 'nb' : 'nn');
      state.results.push({ quest: 'omsetjar', q: 'Omsetjinga av kunngjeringa', firstTry: !!r.checks?.standard && !left.length });
      await ui.say(['forteller', left.length ? (toNb ? C.extraHintNb : C.extraHint).replace('{list}', left.map(h => `«${h.word}»`).join(', ')) : C.extraOk]);
      G.bonus(r.allOk && !left.length ? 20 : 10, 'Omsetjinga');
      if (!toNb) await ui.say(C.modelIntro);
      await ui.ask(C.q_flertal, 'omsetjar');
      await ui.lines(C.outro);
      state.choices.omsetjar = C.choiceText;
      s.step = 'done';
      G.complete();
      return true;
    }
    if (s.step === 'solveig' && (id === 'olav' || id === 'tiril')) { await ui.say(['tiril', 'Ordføraren står ved disken. Ho vil snakke med deg.']); return true; }
    return false;
  },
  objective: (G, s) => (!inSmia(G) && IN.includes(s.step) ? 'Gå inn i Smia.' : C.obj['step_' + s.step] ?? ''),
  target: (G, s) => viaDoor(G, s, IN, s.step === 'solveig' ? 'solveig' : null),
  markers(G, s) { const t = this.target(G, s); return t ? [t] : []; },
};
