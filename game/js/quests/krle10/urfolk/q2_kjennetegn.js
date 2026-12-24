// KRLE 10. trinn, akt 1, Q2 – Kjennetegn. Ánde and his mother Elle take the pupil up Storfjellet
// (world/storfjellet.js via world/krle_urfolk.js). At five stops they tell, in their own words and about their
// own family, how their grandparents spoke about the land. The fifth stop ends with a «trap» card (all
// Indigenous peoples believe the same) that the pupil rejects. Then Elle: match the stories to typical
// features of Indigenous religions (sorter) and two questions.
import C from '../../../../content/krle10/urfolk/q2_kjennetegn.js';
import { record } from '../../krle/felles.js';
import { near, put, stand, inTown, onMountain, mountainOnly, arriveMountain } from './felles.js';

const TERMS = ['muntlig_tradisjon', 'syklisk_tid', 'besjelet_natur', 'forfedre', 'noaidi'];
// Ánde and Elle wait at the current stop; the one who tells the story stands closest to the path
function placeWalk(G, s) {
  mountainOnly(G);
  const U = G.urfolk, k = Math.min(s.n ?? 0, 4), p = U.stops[k], prev = U.stops[Math.max(0, k - 1)];
  const by = s.step === 'slutt' ? 'elle' : C.stops[k].by, other = by === 'elle' ? 'ande' : 'elle';
  put(G, by, { x: p.x + 1.0, z: p.z + 0.4 }, prev);
  put(G, other, { x: p.x - 0.4, z: p.z + 1.4 }, prev);
}
const target = (G, s) => (s.step === 'ande' ? 'ande' : s.step === 'stopp' ? 'tur_' + s.n : s.step === 'slutt' ? 'elle' : null);

export default {
  async start(G, s) {
    if (s.step === 'start') {
      inTown(G); await G.ui.lines(C.call);
      s.step = 'ande';
    }
    if (s.step === 'ande') { near(G, 'ande', 'fountain', 1.6, 1.2); near(G, 'elle', 'fountain', 2.6, 0.2); }
    else if (s.step === 'stopp' || s.step === 'slutt') { if (!onMountain(G)) arriveMountain(G); placeWalk(G, s); }
  },
  update(G, dt) { if (onMountain(G)) G.storfjellet.update?.(dt); },

  wants: (G, id, s) => s.step === 'stopp' && id === 'tur_' + s.n,
  label(G, id, s) {
    if (s.step === 'ande' && (id === 'ande' || id === 'elle')) return 'Snakk med Ánde og Elle';
    if (s.step === 'stopp' && (id === 'tur_' + s.n || id === C.stops[s.n].by)) return C.stops[s.n].label;
    if (s.step === 'slutt' && id === 'elle') return 'Snakk med Elle om det dere har hørt';
    return undefined;
  },

  async interact(G, id, s) {
    const { ui, state } = G;
    if (s.step === 'ande' && (id === 'ande' || id === 'elle')) {
      await ui.lines(C.meet);
      s.step = 'stopp'; s.n = 0;
      await ui.fade(C.travel, async () => { arriveMountain(G); placeWalk(G, s); });
      await ui.lines(C.arrive);
      return true;
    }
    if (s.step === 'stopp' && (id === 'tur_' + s.n || id === C.stops[s.n].by)) {
      const st = C.stops[s.n];
      await ui.lines(st.lines);
      ui.unlock(TERMS[s.n]);
      ui.toast('📓 ' + st.note);
      if (s.n === 4) { await ui.lines(C.felle); await ui.ask(C.q_felle, 'kjennetegn'); }
      s.n++;
      if (s.n >= 5) s.step = 'slutt';
      ui.close();
      placeWalk(G, s);
      return true;
    }
    if (s.step === 'slutt' && id === 'elle') {
      const first = await ui.sort(C.sort, 'kjennetegn');
      G.bonus(first ? 10 : 5, 'Kjennetegnene koblet');
      ui.unlock('urfolksreligion', 'hellig_sted');
      await ui.ask(C.q_kjennetegn, 'kjennetegn');
      await ui.ask(C.q_ordet, 'kjennetegn');
      ui.unlock('animisme');
      await ui.lines(C.end);
      record(G, ...C.clip);
      state.choices.kjennetegn = C.choiceText;
      s.step = 'done';
      G.complete();
      return true;
    }
    return false;
  },

  objective: (G, s) => (C.obj['step_' + s.step] ?? '').replace('{n}', (s.n ?? 0) + 1),
  target,
  markers(G, s) { const t = target(G, s); return t ? [t] : []; },
};
