// Norsk 8. trinn, akt 2, Q1 – Skjønn eller sak? Ragna meets the writing club at the library's back door
// and takes them down to the archive cellar. At the long table: sort ten donated books into fiction and
// non-fiction (sorter) and one question; with Tiril and Petter: sort genre traits and one question.
import C from '../../../../content/nor8/manuset/q1_skjonn.js';
import { inArkiv, outside, inside, door, doorWants, doorLabel, viaDoor } from './rom.js';

const IN = ['bokbord', 'petter'];
function setup(G, room, s) {
  const at = room.at;
  inside(G, { ragna: [...at.ragna, -1.0, 0.4], tiril: [...at.tiril, -1.0, 0.4], petter: [...at.petter, -1.0, 0.4] });
}

export default {
  async start(G, s) {
    if (s.step === 'start') {
      const { ensureHovedmal } = await import('../../../ui/nor/hovedmal.js');
      outside(G, ['ragna']);
      await G.ui.lines(C.intro);
      await ensureHovedmal(G);
      s.step = 'dor';
    }
    if (s.step === 'dor') outside(G, ['ragna']);
    if (IN.includes(s.step)) { if (inArkiv(G)) setup(G, G.rooms.arkiv, s); else outside(G, []); }
  },
  wants: (G, id, s) => doorWants(G, id, s, IN) || (inArkiv(G) && ((id === 'bokbord' && s.step === 'bokbord') || (id === 'petter' && s.step === 'petter'))),
  label: (G, id, s) => (id === 'bokbord' ? 'Se på bøkene' : doorLabel(G, id, s)),
  async interact(G, id, s) {
    const { ui, state } = G;
    if (s.step === 'dor' && (id === 'ragna' || id === 'bibliotek')) {
      await ui.lines(C.meet);
      s.step = 'bokbord';
      await ui.fade(C.fadeIn, async () => { await G.enterInterior('arkiv'); setup(G, G.rooms.arkiv, s); });
      return true;
    }
    if (await door(G, id, s, { inSteps: IN, setup: (G, room) => setup(G, room, s) })) return true;
    if (s.step === 'bokbord' && (id === 'bokbord' || id === 'ragna')) {
      await ui.lines(C.bokbord);
      await ui.sort(C.sort_boker, 'skjonn');
      ui.unlock('skjonnlitteratur', 'sakprosa');
      await ui.ask(C.q_dagbok, 'skjonn');
      await ui.lines(C.ragnaDone);
      s.step = 'petter';
      return true;
    }
    if (s.step === 'petter' && (id === 'petter' || id === 'tiril')) {
      await ui.lines(C.petter);
      await ui.sort(C.sort_trekk, 'skjonn');
      ui.unlock('sjanger', 'sjangertrekk');
      await ui.ask(C.q_oppdiktet, 'skjonn');
      await ui.lines(C.outro);
      state.choices.skjonn = C.choiceText;
      s.step = 'done';
      G.complete();
      return true;
    }
    return false;
  },
  objective: (G, s) => C.obj['step_' + s.step] ?? '',
  target: (G, s) => (s.step === 'dor' ? 'ragna' : viaDoor(G, s, IN, ({ bokbord: 'bokbord', petter: 'petter' })[s.step] ?? null)),
  markers(G, s) { const t = this.target(G, s); return t ? [t] : []; },
};
