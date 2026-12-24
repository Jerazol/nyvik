// KRLE 10. trinn, akt 1, Q4 – Trommene. The travelling exhibition «Sápmi i dag» in the culture house (room
// «museum»): the museum host Inga, the drum behind glass (only looked at, never touched or taken), and the
// timeline of the Christianisation of Sápmi (ui/krle/tidslinje.js). Then Biret's kitchen (room «kjokken»): what
// the prayer house meant to her, and what it means to Ánde now. Marked for the Sami consultant.
import C from '../../../../content/krle10/urfolk/q4_trommene.js';
import { record } from '../../krle/felles.js';
import { near, inTown, inRoom, goRoom, leaveRoom, outside } from './felles.js';

const MUSEUM = ['inga', 'tromme', 'vegg'];
const enterMuseum = (G, fade) => goRoom(G, 'museum', { fade: fade && C.enterFade, place: { inga: 'inga', ande: 'ande' } });
const enterKitchen = (G, fade) => goRoom(G, 'kjokken', { fade: fade && C.kitchenFade, place: { biret: 'biret', ande: 'ande' } });
function target(G, s) {
  if ((s.step === 'museum' || MUSEUM.includes(s.step)) && !inRoom(G, 'museum')) return 'museum';
  if (s.step === 'biret' || (s.step === 'kjokken' && !inRoom(G, 'kjokken'))) return inRoom(G, 'museum') ? 'mu_utgang' : 'biret_hus';
  return ({ inga: 'mu_inga', tromme: 'mu_tromme', vegg: 'mu_vegg', kjokken: 'kj_bord' })[s.step] ?? null;
}

export default {
  async start(G, s) {
    if (s.step === 'start') { inTown(G); await G.ui.lines(C.call); s.step = 'museum'; }
    if (MUSEUM.includes(s.step) && inRoom(G, 'museum')) await enterMuseum(G, false);
    else if (s.step === 'kjokken' && inRoom(G, 'kjokken')) await enterKitchen(G, false);
    else if (s.step === 'museum') near(G, 'ande', 'museum', 1.4, 0.4);
    else if (s.step === 'biret') near(G, 'ande', 'biret_hus', 1.4, 0.4);
  },

  wants: (G, id, s) => (id === 'museum' && (s.step === 'museum' || MUSEUM.includes(s.step)) && !inRoom(G, 'museum'))
    || (id === 'biret_hus' && (s.step === 'biret' || s.step === 'kjokken') && !G.inside())
    || id === 'mu_utgang' || id === 'kj_utgang'
    || ['mu_inga', 'mu_tromme', 'mu_vegg', 'kj_bord'].includes(id) && target(G, s) === id,
  label(G, id, s) {
    if (id === 'museum') return 'Gå inn i utstillingen «Sápmi i dag»';
    if (id === 'biret_hus') return 'Gå inn til Biret';
    if (s.step === 'inga' && (id === 'mu_inga' || id === 'inga')) return 'Snakk med museumsverten Inga';
    if (s.step === 'tromme' && id === 'mu_tromme') return 'Se på trommen (bare se)';
    if (s.step === 'vegg' && id === 'mu_vegg') return 'Legg tidslinjen i rekkefølge';
    if (s.step === 'kjokken' && (id === 'kj_bord' || id === 'biret')) return 'Sett deg ved bordet hos Biret';
    return undefined;
  },

  async interact(G, id, s) {
    const { ui, state } = G;
    if (id === 'museum' && !inRoom(G, 'museum') && (s.step === 'museum' || MUSEUM.includes(s.step))) {
      await enterMuseum(G, true); if (s.step === 'museum') s.step = 'inga'; return true;
    }
    if (id === 'mu_utgang' && inRoom(G, 'museum')) { leaveRoom(G, 'museum'); if (s.step === 'biret') near(G, 'ande', 'biret_hus', 1.4, 0.4); return true; }
    if (id === 'kj_utgang' && inRoom(G, 'kjokken')) { leaveRoom(G, 'biret_hus'); return true; }
    if (id === 'biret_hus' && !G.inside() && (s.step === 'biret' || s.step === 'kjokken')) { await enterKitchen(G, true); s.step = 'kjokken'; return true; }
    if (s.step === 'inga' && (id === 'mu_inga' || id === 'inga')) { await ui.lines(C.inga); ui.close(); s.step = 'tromme'; return true; }
    if (s.step === 'tromme' && id === 'mu_tromme') { await ui.lines(C.tromme); ui.unlock('goavddis'); ui.close(); s.step = 'vegg'; return true; }
    if (s.step === 'vegg' && id === 'mu_vegg') {
      const { runTidslinje } = await import('../../../ui/krle/tidslinje.js');
      const r = await ui.custom(C.tidslinje.by, 'tidslinje', ctx => runTidslinje({ ...ctx, task: C.tidslinje }));
      G.bonus(r.first ? 10 : 5, 'Tidslinjen');
      G.rooms.museum.timeline?.(true);
      ui.unlock('misjon', 'kristning');
      await ui.ask(C.q_trommer, 'trommene');
      await ui.lines(C.museumOut);
      ui.close();
      s.step = 'biret';
      leaveRoom(G, 'museum');
      G.cast.get('inga').show(false);
      near(G, 'ande', 'biret_hus', 1.4, 0.4);
      return true;
    }
    if (s.step === 'kjokken' && (id === 'kj_bord' || id === 'biret') && inRoom(G, 'kjokken')) {
      await ui.lines(C.biret);
      await ui.ask(C.q_laest, 'trommene');
      ui.unlock('laestadianisme', 'innenfra');
      await ui.lines(C.outro);
      record(G, ...C.clip);
      state.choices.trommene = C.choiceText;
      ui.close();
      leaveRoom(G, 'biret_hus');
      for (const k of ['biret', 'ande']) G.cast.get(k).show(false);
      outside(G, 'biret_hus', 2);
      s.step = 'done';
      G.complete();
      return true;
    }
    return false;
  },

  objective(G, s) {
    if (MUSEUM.includes(s.step) && !inRoom(G, 'museum')) return C.obj.step_ute_museum;
    return C.obj['step_' + s.step] ?? '';
  },
  target,
  markers(G, s) { const t = target(G, s); return t ? [t] : []; },
};
