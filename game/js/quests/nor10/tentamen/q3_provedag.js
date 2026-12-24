// Norsk 10. trinn, akt 4, Q3 – Prøvedagen. The mock exam in the classroom: an optional clock (never a
// deadline), the story «Benken» in Leseren, a five-paragraph analysis on hovedmål and a short nynorsk text on
// sidemål in Skriveverkstedet, and one question about what to do with time left over.
import C from '../../../../content/nor10/tentamen/q3_provedag.js';
import TEXT from '../../../../content/nor/tekster/nor10_tentamen_benken.js';
import { inside, door, doorWants, doorLabel, viaDoor, restore, run, write, plain } from './rom.js';

const STEPS = ['viken', 'pult', 'analyse', 'sidemal', 'ferdig'];
const PLAN = Object.fromEntries(STEPS.map(k => [k, 'eksamen']));
const SETUP = {
  eksamen: (G, room) => {
    inside(G, 'eksamen', { viken: [...room.at.viken, 0, 2], kaja: [...room.at.aisle1, -1.9, -4], sander: [...room.at.aisle2, 0.7, -4], even: [...room.at.aisle3, -1.9, -4] });
    room.board('Tentamen i norsk', 'Oppgave 1: les · 2: analyse · 3: sidemål');
  },
};
const clock = async (s, on) => {
  const m = await import('../../../ui/nor/tentamen_klokke.js');
  if (on && s.clock) m.showClock(s.clock); else m.hideClock();
};

export default {
  async start(G, s) {
    if (s.step === 'start') s.step = 'viken';
    restore(G, s, PLAN, SETUP);
    if (['pult', 'analyse', 'sidemal'].includes(s.step)) clock(s, true);
  },
  wants: (G, id, s) => doorWants(G, id, s, PLAN) || (G.inside() === 'eksamen' && ((id === 'eks_pult' && ['pult', 'analyse', 'sidemal'].includes(s.step)) || (id === 'eks_kateter' && ['viken', 'ferdig'].includes(s.step)))),
  label: (G, id, s) => (id === 'eks_pult' ? 'Sett deg ved pulten' : doorLabel(PLAN)(G, id, s)),
  async interact(G, id, s) {
    const { ui, state } = G;
    if (await door(G, id, s, PLAN, SETUP)) return true;
    if (G.inside() !== 'eksamen') return false;
    const atDesk = id === 'eks_pult', atViken = id === 'viken' || id === 'eks_kateter';
    if (s.step === 'viken' && atViken) {
      await ui.lines(C.viken);
      const pick = await ui.choose(C.klokke.speaker, C.klokke.text, C.klokke.options);
      s.clock = pick === 0 ? Date.now() : null;
      await ui.lines(C.vikenDone);
      s.step = 'pult';
      clock(s, true);
      return true;
    }
    if (['pult', 'analyse', 'sidemal'].includes(s.step) && atViken) { await ui.say(C.vikenWaiting); return true; }
    if (s.step === 'pult' && atDesk) {
      await run(G, 'forteller', 'leser', { text: TEXT, mode: 'les', ...C.les });
      ui.unlock('forteller', 'synsvinkel');
      s.step = 'analyse';
      return this.interact(G, id, s);
    }
    if (s.step === 'analyse' && atDesk) {
      const r = await write(G, 'forteller', 'analyse', 'Tentamen: analyse av «Benken»', { ...C.analyse, quote: await plain(TEXT) });
      G.bonus(r.allOk ? 20 : 10, 'Analysen');
      s.step = 'sidemal';
      await ui.lines(C.sidemalIntro);
      return this.interact(G, id, s);
    }
    if (s.step === 'sidemal' && atDesk) {
      const r = await write(G, 'forteller', 'sidemal', 'Tentamen: innlegg på sidemål', { ...C.sidemal, model: C.sidemalModel.text });
      G.bonus(r.allOk ? 15 : 8, 'Sidemålsteksten');
      s.step = 'ferdig';
      clock(s, false);
      return true;
    }
    if (s.step === 'ferdig' && atViken) {
      await ui.ask(C.q_ferdig, 'provedag');
      await ui.lines(C.outro);
      state.choices.provedag = C.choiceText;
      s.step = 'done';
      G.complete();
      return true;
    }
    return false;
  },
  objective: (G, s) => C.obj['step_' + s.step] ?? '',
  target: (G, s) => viaDoor(G, s, PLAN, ['pult', 'analyse', 'sidemal'].includes(s.step) ? 'eks_pult' : 'viken'),
  markers(G, s) { const t = this.target(G, s); return t ? [t] : []; },
};
