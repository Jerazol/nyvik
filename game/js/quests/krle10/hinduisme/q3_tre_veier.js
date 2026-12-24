// KRLE 10. trinn, akt 2, Q3 – Tre veier. Karma-marga at Kumaran's food handout by Kremmer'n, jnana-marga at a
// reading evening in the school library (se på / spør / vent) and bhakti-marga at paati's evening puja in
// the Sivakumar home (se på / spør / vent). Then nine practices are sorted into the three paths.
import C from '../../../../content/krle10/hinduisme/q3_tre_veier.js';
import { inLibrary, goLibrary, leaveLibrary, observe, record } from '../../krle/felles.js';
import { who, dressTown, inSiva, goSiva, leaveSiva, PLACES } from './felles.js';

const RING = { kumaran: 'ring0', abi: 'ring2', hedda: 'ring5' };
const library = (G, fade) => goLibrary(G, { fade: fade && C.libFade, board: C.board, place: RING });
const home = (G, fade) => goSiva(G, { fade: fade && C.homeFade, place: { paati: PLACES.paatiShrine, abi: PLACES.abiShrine } });
const town = (G, s) => who(G, s.step === 'bod' ? { kumaran: 'kumaranStand', mats: 'standHelper' } : { abi: 'abiDoor' });
function target(G, s) {
  if (s.step === 'skole' || (s.step === 'studie' && !inLibrary(G))) return 'skole';
  if (s.step === 'hjem' || (s.step === 'puja' && !inSiva(G))) return inLibrary(G) ? 'kb_utgang' : 'hus_siva';
  return ({ bod: 'kumaran', studie: 'kb_ring', puja: 'hj_hylle' })[s.step] ?? null;
}

export default {
  async start(G, s) {
    dressTown(G);
    if (s.step === 'start') { s.step = 'bod'; town(G, s); await G.ui.lines(C.call); return; }
    if (inLibrary(G)) await library(G, false);
    else if (inSiva(G)) await home(G, false);
    else town(G, s);
  },
  wants: (G, id, s) => (id === 'skole' && !inLibrary(G) && (s.step === 'skole' || s.step === 'studie'))
    || (id === 'kb_utgang' && inLibrary(G)) || (id === 'kb_ring' && s.step === 'studie')
    || (id === 'hus_siva' && !inSiva(G) && (s.step === 'hjem' || s.step === 'puja'))
    || (id === 'hj_utgang' && inSiva(G)) || (id === 'hj_hylle' && s.step === 'puja') || (id === 'matbod' && s.step === 'bod'),
  label(G, id, s) {
    if (id === 'skole' && !inLibrary(G)) return 'Gå inn på skolebiblioteket';
    if (id === 'kb_ring' && s.step === 'studie') return 'Sett deg i sirkelen';
    if (id === 'hus_siva' && !inSiva(G)) return 'Gå inn hos familien Sivakumar';
    if (id === 'hj_hylle' && s.step === 'puja') return 'Se på kveldspujaen';
    if (id === 'matbod' && s.step === 'bod') return 'Hjelp til på matutdelinga';
    return undefined;
  },

  async interact(G, id, s) {
    const { ui, state } = G;
    if (s.step === 'bod' && (id === 'kumaran' || id === 'matbod')) {
      G.carryItem('Matkasse', 'box');
      await ui.lines(C.stand);
      G.carryItem(null);
      ui.unlock('karma', 'karma_marga', 'gita');
      record(G, ...C.clip);
      s.step = 'skole'; town(G, s);
      return true;
    }
    if (id === 'skole' && !inLibrary(G) && (s.step === 'skole' || s.step === 'studie')) {
      await library(G, true);
      s.step = 'studie';
      return true;
    }
    if (id === 'kb_utgang' && inLibrary(G)) { for (const k of Object.keys(RING)) G.cast.get(k).show(false); leaveLibrary(G); town(G, s); return true; }
    if (s.step === 'studie' && (id === 'kb_ring' || id === 'kumaran' || id === 'abi')) {
      const made = await observe(G, C.study);
      state.choices.studie = made.includes('spor') ? 'På lesekvelden spurte du Abi hva de gjorde, og hun fortalte om kunnskapens vei.' : 'På lesekvelden satt du stille og så på.';
      ui.unlock('jnana_marga', 'atman');
      s.step = 'hjem';
      return true;
    }
    if (id === 'hus_siva' && !inSiva(G) && (s.step === 'hjem' || s.step === 'puja')) {
      await home(G, true);
      s.step = 'puja';
      return true;
    }
    if (id === 'hj_utgang' && inSiva(G)) { leaveSiva(G); town(G, s); return true; }
    if (s.step === 'puja' && (id === 'hj_hylle' || id === 'paati')) {
      await observe(G, C.puja);
      ui.unlock('bhakti_marga', 'puja');
      const r = await ui.sort(C.sort, 'veier');
      void r;
      await ui.ask(C.q_veier, 'veier');
      await ui.ask(C.q_paati, 'veier');
      state.choices.veier = C.choiceText;
      leaveSiva(G); town(G, s);
      s.step = 'done';
      G.complete();
      return true;
    }
    return false;
  },
  objective(G, s) {
    if (s.step === 'studie' && !inLibrary(G)) return C.obj.step_ute_studie;
    if (s.step === 'puja' && !inSiva(G)) return C.obj.step_ute_puja;
    if (s.step === 'hjem' && inLibrary(G)) return 'Gå ut av skolebiblioteket og hjem til familien Sivakumar.';
    return C.obj['step_' + s.step] ?? '';
  },
  target,
  markers(G, s) { const t = target(G, s); return t ? [t] : []; },
};
