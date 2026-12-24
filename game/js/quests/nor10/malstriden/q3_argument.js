// Norsk 10. trinn, akt 3, Q3 – Argumentene. In the Skuleavisa office the pupil reads Kaja's letter (nynorsk) and
// Bjørn Aasen's (bokmål) in Leseren, marks claim, arguments and counter-argument, and sorts sentences into
// etos, patos and logos.
import C from '../../../../content/nor10/malstriden/q3_argument.js';
import KAJA from '../../../../content/nor/tekster/nor10_malstriden_kaja.js';
import AASEN from '../../../../content/nor/tekster/nor10_malstriden_aasen.js';
import { inRoom, only, outside, inside, door, doorWants, doorLabel, viaDoor, run } from './rom.js';

const IN = ['kaja', 'sander2'];
const setup = (G, room) => {
  inside(G, 'skuleavisa', { kaja: [...room.at.sofa, -3.8, 2.6], sander: [...room.at.tavle, -6.0, -0.6], ande: [...room.at.pult4, 1.0, 0.7] });
  room.board('Målstriden', 'Påstand · argument · motargument');
  room.front('Temanummer: Målstriden', ['Dialektkartet over Nyvik', 'Lovsteinen husker', 'To leserinnlegg – to sider'], 'SKULEAVISA · TEMANUMMER');
};

export default {
  async start(G, s) {
    if (s.step === 'start') s.step = 'sander';
    if (inRoom(G)) setup(G, G.rooms.skuleavisa);
    else { only(G, ['sander']); outside(G, ['sander']); if (IN.includes(s.step)) only(G, []); }
  },
  wants: (G, id, s) => doorWants(G, id, s, IN) || (id === 'skole' && s.step === 'sander'),
  label: doorLabel,
  async interact(G, id, s) {
    const { ui, state } = G;
    if (s.step === 'sander' && (id === 'sander' || id === 'skole')) {
      await ui.lines(C.sanderOut);
      s.step = 'kaja';
      await ui.fade(C.fadeIn, async () => { await G.enterInterior('skuleavisa'); setup(G, G.rooms.skuleavisa); });
      return true;
    }
    if (await door(G, id, s, { inSteps: IN, setup })) return true;
    if (s.step === 'kaja' && id === 'sander') { await ui.say(['sander', 'Les Kajas innlegg først. Hun sitter i sofakroken.']); return true; }
    if (s.step === 'kaja' && (id === 'kaja' || id === 'red_sofa')) {
      await ui.lines(C.kaja);
      const r = await run(G, 'kaja', 'leser', { text: KAJA, mode: 'les', ...C.lesKaja });
      state.results.push({ quest: 'argument', q: 'Påstand og argumenter hos Kaja', firstTry: r.first });
      ui.unlock('pastand', 'argument', 'motargument');
      await ui.lines(C.kajaAfter);
      s.step = 'sander2';
      return true;
    }
    if (s.step === 'sander2' && id === 'kaja') { await ui.say(['kaja', 'Sander har innlegget til Aasen. Ved tavla.']); return true; }
    if (s.step === 'sander2' && (id === 'sander' || id === 'red_tavle')) {
      const r = await run(G, 'sander', 'leser', { text: AASEN, mode: 'les', ...C.lesAasen });
      state.results.push({ quest: 'argument', q: 'Påstand og argumenter hos Aasen', firstTry: r.first });
      await ui.lines(C.appell);
      await ui.sort(C.sort, 'argument');
      ui.unlock('etos', 'patos', 'logos');
      await ui.ask(C.q_motargument, 'argument');
      await ui.ask(C.q_saklig, 'argument');
      await ui.lines(C.outro);
      state.choices.argument = C.choiceText;
      s.step = 'done';
      G.complete();
      return true;
    }
    return false;
  },
  objective: (G, s) => C.obj[s.step] ?? '',
  target: (G, s) => (s.step === 'sander' ? 'sander' : viaDoor(G, s, IN, { kaja: 'kaja', sander2: 'sander' }[s.step] ?? null)),
  markers(G, s) { const t = this.target(G, s); return t ? [t] : []; },
};
