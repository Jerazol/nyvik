// KRLE 8. trinn, akt IV, Q2 – Snublesteinene. Ruth takes the pupil by bus to a quiet street in the city
// (world/krle_minnet.js). Three generic stumbling stones (no names – the teacher's page links to the real
// register), a small stone laid on the ledge (or a quiet moment), and a talk with Ruth on the bench.
// No score, no timer, no question with a right answer: only ui.choose with replies for every choice.
import C from '../../../../content/krle8/minnet/q2_snublesteinene.js';
import { inTown, stand, onStreet, STERN } from './felles.js';
import { facing } from '../../krle/felles.js';

const STONES = Object.keys(C.stones);
const ON = ['steiner', 'minne', 'benk'];
function placeRuth(G, s) {
  const g = G.gate, n = G.cast.get('ruth');
  if (s.step === 'benk') { const p = g.spots.ruth; n.place(p.x, p.z, facing(p, g.at(-6, 9))); }
  else { const p = g.at(-1.6, 3.2); n.place(p.x, p.z, facing(p, g.at(-4.6, 5))); }
}
function arrive(G, s) {
  const g = G.gate; stand(G, g.spots.arrive, g.at(0, 0));
  placeRuth(G, s); g.laid(s.laid ?? 3);
}
function target(G, s) {
  if (s.step === 'ruth' || (ON.includes(s.step) && !onStreet(G))) return 'ruth';
  if (s.step === 'steiner') return STONES.find(k => !s.seen?.includes(k)) ?? null;
  return ({ minne: 'gate_minne', benk: 'gate_benk' })[s.step] ?? null;
}

export default {
  async start(G, s) {
    if (s.step === 'start') { inTown(G); await G.ui.lines(C.call); s.step = 'ruth'; }
    if (ON.includes(s.step)) { if (onStreet(G)) { placeRuth(G, s); G.gate.laid(s.laid ?? 3); } else inTown(G); }
  },
  wants: (G, id, s) => (s.step === 'steiner' && STONES.includes(id) && !s.seen?.includes(id))
    || (s.step === 'minne' && id === 'gate_minne') || (s.step === 'benk' && id === 'gate_benk') || (id === 'gate_tog' && onStreet(G)),
  label(G, id, s) {
    if (id === 'ruth' && (s.step === 'ruth' || !onStreet(G))) return 'Bli med Ruth inn til byen';
    if (s.step === 'steiner' && STONES.includes(id)) return 'Se ned på steinen';
    if (s.step === 'minne' && id === 'gate_minne') return 'Gå bort til muren';
    if (s.step === 'benk' && (id === 'gate_benk' || id === 'ruth')) return 'Sett deg ved siden av Ruth';
    if (id === 'gate_tog') return s.step === 'done' ? 'Ta bussen hjem' : 'Ruth er ikke ferdig ennå';
    return undefined;
  },
  async interact(G, id, s) {
    const { ui, state } = G;
    if (id === 'ruth' && (s.step === 'ruth' || (ON.includes(s.step) && !onStreet(G)))) {
      if (s.step === 'ruth') { await ui.lines(C.ruth); s.step = 'steiner'; s.seen = []; s.laid = 3; }
      await ui.fade(C.tripFade, async () => arrive(G, s));
      if (!s.seen.length) await ui.lines(C.arrive);
      return true;
    }
    if (id === 'gate_tog' && onStreet(G)) { ui.toast(C.obj['step_' + s.step]?.replace('{n}', s.seen?.length ?? 0) ?? ''); return true; }
    if (s.step === 'steiner' && STONES.includes(id) && !s.seen.includes(id)) {
      ui.picture('img/k8m_snublestein.svg');
      await ui.lines(C.stones[id]);
      ui.picture(null);
      s.seen.push(id);
      if (s.seen.length === STONES.length) { ui.unlock('snublestein', 'deportasjon'); await ui.lines(C.stonesDone); s.step = 'minne'; }
      return true;
    }
    if (s.step === 'minne' && id === 'gate_minne') {
      const k = await ui.choose(C.minne.by, C.minne.text, C.minne.options);
      s.laid = 4; G.gate.laid(4);
      await ui.lines(C.minneReply[k]);
      state.choices.minne = ['La en liten stein på muren ved snublesteinene.', 'Sto stille en stund ved snublesteinene.', 'Spurte Ruth om steinene og la en liten stein på muren.'][k];
      s.step = 'benk'; placeRuth(G, s);
      return true;
    }
    if (s.step === 'benk' && (id === 'gate_benk' || id === 'ruth')) {
      await ui.lines(C.benk);
      const k = await ui.choose(C.sporsmal.by, C.sporsmal.text, C.sporsmal.options);
      await ui.lines(C.sporsmalReply[k]);
      await ui.lines(C.home);
      await ui.fade(C.homeFade, async () => { G.player.place(STERN.x, STERN.z, STERN.yaw); inTown(G); G.cast.get('ruth').show(false); });
      state.choices.snublestein = C.choiceText;
      s.step = 'done';
      G.complete();
      return true;
    }
    return false;
  },
  objective: (G, s) => (C.obj['step_' + s.step] ?? '').replace('{n}', s.seen?.length ?? 0),
  target,
  markers(G, s) { return s.step === 'steiner' && onStreet(G) ? STONES.filter(k => !s.seen?.includes(k)) : (t => t ? [t] : [])(target(G, s)); },
};
