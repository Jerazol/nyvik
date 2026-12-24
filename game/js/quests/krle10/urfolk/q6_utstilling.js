// KRLE 10. trinn, akt 1, Q6 – Utstillingen. Culture week in the school library: the pupil picks four exhibits
// (sacred objects and the place Elle asked to leave alone are rejected) and links each to a concept in a mind map
// (ui/krle/urfolk_utstilling.js). Four revision stations with Kaja, Tiril, Sander and Even (two questions each),
// then the podcast episode «Hvorfor er naturen hellig for noen?» (free text with a hint) and the end of the act.
import C from '../../../../content/krle10/urfolk/q6_utstilling.js';
import { writeWithHint } from '../../nat/fritekst.js';
import { inLibrary, goLibrary, leaveLibrary, episode } from '../../krle/felles.js';
import { inTown } from './felles.js';

const PLACE = { hedda: 'hedda', kaja: 'ring0', tiril: 'ring2', sander: 'ring4', even: 'ring6', ande: 'b' };
const STATIONS = ['kaja', 'tiril', 'sander', 'even'];
const INSIDE = ['vegg', 'stasjoner', 'episode'];
const enter = (G, fade) => goLibrary(G, { fade: fade && C.enterFade, board: C.board, place: PLACE });
function target(G, s) {
  if ((s.step === 'skole' || INSIDE.includes(s.step)) && !inLibrary(G)) return 'skole';
  if (s.step === 'vegg') return 'hedda';
  if (s.step === 'stasjoner') return STATIONS.find(k => !(s.done ?? []).includes(k)) ?? null;
  if (s.step === 'episode') return 'kb_mikrofon';
  return null;
}

export default {
  async start(G, s) {
    if (s.step === 'start') { inTown(G); await G.ui.lines(C.call); s.step = 'skole'; }
    if (INSIDE.includes(s.step) && inLibrary(G)) await enter(G, false);
  },

  wants: (G, id, s) => (id === 'skole' && !inLibrary(G) && (s.step === 'skole' || INSIDE.includes(s.step)))
    || (id === 'kb_utgang' && inLibrary(G)) || (id === 'kb_hedda' && s.step === 'vegg') || (id === 'kb_mikrofon' && s.step === 'episode'),
  label(G, id, s) {
    if (id === 'skole' && !inLibrary(G)) return 'Gå inn på skolebiblioteket';
    if (s.step === 'vegg' && (id === 'hedda' || id === 'kb_hedda')) return 'Lag utstillingen med Hedda';
    if (s.step === 'stasjoner' && STATIONS.includes(id) && !(s.done ?? []).includes(id)) return C.stations[id].label;
    if (s.step === 'episode' && (id === 'kb_mikrofon' || id === 'hedda')) return 'Lag episoden ved mikrofonen';
    return undefined;
  },

  async interact(G, id, s) {
    const { ui, state } = G;
    if (id === 'skole' && !inLibrary(G)) { await enter(G, true); if (s.step === 'skole') s.step = 'vegg'; return true; }
    if (id === 'kb_utgang' && inLibrary(G)) { leaveLibrary(G); return true; }
    if (!inLibrary(G)) return false;
    if (s.step === 'vegg' && (id === 'hedda' || id === 'kb_hedda')) {
      await ui.lines(C.hedda);
      const { runUtstilling } = await import('../../../ui/krle/urfolk_utstilling.js');
      const r = await ui.custom(C.utstilling.by, 'utstilling', ctx => runUtstilling({ ...ctx, task: C.utstilling }));
      G.bonus(r.first ? 12 : 6, 'Utstillingen');
      state.choices.utstilling_valg = r.chosen.map(c => `${c.title} – ${c.concept}`).join('; ');
      ui.close();
      s.step = 'stasjoner'; s.done = [];
      return true;
    }
    if (s.step === 'stasjoner' && STATIONS.includes(id) && !s.done.includes(id)) {
      const st = C.stations[id];
      await ui.lines(st.lines);
      for (const q of st.qs) await ui.ask(q, 'utstilling');
      s.done.push(id);
      if (s.done.length === STATIONS.length) { await ui.lines(C.stationsDone); s.step = 'episode'; }
      ui.close();
      return true;
    }
    if (s.step === 'episode' && (id === 'kb_mikrofon' || id === 'hedda')) {
      await writeWithHint(G, C.episode);
      const room = G.rooms.skolebibliotek;
      room.onAir?.(true);
      await ui.lines(C.outro);
      episode(G, C.episodeTitle, state.texts[C.episode.key] ?? '');
      room.onAir?.(false);
      state.choices.utstilling = C.choiceText;
      ui.close();
      for (const k of Object.keys(PLACE)) G.cast.get(k).show(false);
      leaveLibrary(G);
      s.step = 'done';
      G.complete();
      return true;
    }
    return false;
  },

  objective(G, s) {
    if (INSIDE.includes(s.step) && !inLibrary(G)) return C.obj.step_ute;
    return (C.obj['step_' + s.step] ?? '').replace('{n}', (s.done?.length ?? 0) + 1);
  },
  target,
  markers(G, s) { const t = target(G, s); return t ? [t] : []; },
};
