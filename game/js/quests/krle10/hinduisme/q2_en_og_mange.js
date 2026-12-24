// KRLE 10. trinn, akt 2, Q2 – Én og mange. Inside the Sivakumar home: paati at the home shrine (se på / spør /
// vent – the pupil never handles the murti), the symbols of the gods (ui/krle/hinduisme_symbol.js), and
// Kumaran, paati and Abi on one reality and many gods.
import C from '../../../../content/krle10/hinduisme/q2_en_og_mange.js';
import { observe, record } from '../../krle/felles.js';
import { who, dressTown, inSiva, goSiva, leaveSiva, PLACES } from './felles.js';

const INSIDE = ['alter', 'kumaran'];
const enter = (G, fade) => goSiva(G, { fade: fade && C.enterFade, place: { paati: PLACES.paatiShrine, kumaran: PLACES.kumaranTable, abi: PLACES.abiGuest } });
function target(G, s) {
  if (s.step === 'inn' || (INSIDE.includes(s.step) && !inSiva(G))) return 'hus_siva';
  return ({ alter: 'hj_hylle', kumaran: 'kumaran' })[s.step] ?? null;
}

export default {
  async start(G, s) {
    dressTown(G);
    if (s.step === 'start') s.step = 'inn';
    if (inSiva(G)) await enter(G, false);
    else who(G, { abi: 'abiDoor' });
  },
  wants: (G, id, s) => (id === 'hus_siva' && !inSiva(G) && (s.step === 'inn' || INSIDE.includes(s.step)))
    || (id === 'hj_utgang' && inSiva(G)) || (id === 'hj_hylle' && s.step === 'alter'),
  label(G, id, s) {
    if (id === 'hus_siva' && !inSiva(G)) return 'Gå inn hos familien Sivakumar';
    if (id === 'hj_hylle' && s.step === 'alter') return 'Gå bort til husalteret';
    return undefined;
  },

  async interact(G, id, s) {
    const { ui, state } = G;
    if (id === 'hus_siva' && !inSiva(G) && (s.step === 'inn' || INSIDE.includes(s.step))) {
      await enter(G, true);
      if (s.step === 'inn') { await ui.lines(C.inside); s.step = 'alter'; }
      return true;
    }
    if (id === 'hj_utgang' && inSiva(G)) { leaveSiva(G); who(G, { abi: 'abiDoor' }); return true; }
    if (s.step === 'alter' && (id === 'hj_hylle' || id === 'paati')) {
      const made = await observe(G, C.shrine);
      state.choices.alter = made.includes('spor') ? 'Ved husalteret spurte du paati, og hun fortalte at murtien ikke bare er metall for henne.' : 'Ved husalteret så du stille på mens paati ofret en blomst.';
      const { runSymbol } = await import('../../../ui/krle/hinduisme_symbol.js');
      const r = await ui.custom(C.match.by, 'symbol', ctx => runSymbol({ ...ctx, task: C.match }));
      G.bonus(r.first ? 10 : 5, 'Gudene og symbolene');
      state.results.push({ quest: 'eng', q: 'Symboler og guder', firstTry: r.first });
      ui.unlock('guder', 'avatar', 'murti', 'puja');
      s.step = 'kumaran';
      return true;
    }
    if (s.step === 'kumaran' && (id === 'kumaran' || id === 'abi')) {
      await ui.lines(C.kumaran);
      ui.unlock('brahman', 'atman');
      await ui.ask(C.q_en, 'eng');
      await ui.ask(C.q_murti, 'eng');
      record(G, ...C.clip);
      state.choices.eng = C.choiceText;
      s.step = 'done';
      G.complete();
      return true;
    }
    return false;
  },
  objective(G, s) { if (INSIDE.includes(s.step) && !inSiva(G)) return C.obj.step_ute; return C.obj['step_' + s.step] ?? ''; },
  target,
  markers(G, s) { const t = target(G, s); return t ? [t] : []; },
};
