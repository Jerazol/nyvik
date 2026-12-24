// KRLE 8. trinn, akt IV, Q1 – Jødeparagrafen. Ruth's timeline of Jewish history in Norway (real dated events,
// ui/krle/tidslinje.js). Through the law stone to the assembly at Eidsvoll in 1814 (world/krle_minnet_rooms.js,
// room «riksforsamling», setYear(1814)): § 2 is read out. On to the Storting in 1851 (same room, setYear(1851)):
// hear three typical arguments (open list), count a sample of the votes (ui/tally.js), the real result.
import C from '../../../../content/krle8/minnet/q1_paragrafen.js';
import { inTown, inRoom, goRoom, toLawstone, hideAll } from './felles.js';

const ARGS = Object.keys(C.args);
const REPS = ['rep_a', 'rep_b', 'rep_c'];
const IN = ['paragraf', 'args', 'urne'];
async function hall(G, s, fade, portal) {
  const enter = async () => {
    const room = await G.enterInterior('riksforsamling');
    room.setYear(s.step === 'paragraf' ? 1814 : 1851);
    const p = room.at.president;
    if (s.step === 'paragraf') { room.place('president', p[0], p[1], 0, 4); hideAll(G, REPS); }
    else {
      G.cast.get('president').show(false);
      const at = { rep_a: room.at.a, rep_b: room.at.b, rep_c: room.at.c };
      for (const id of REPS) room.place(id, at[id][0], at[id][1], 0, at[id][1] + 0.4);
    }
    return room;
  };
  if (portal) { await G.ui.portal(...portal); return enter(); }
  return fade ? G.ui.fade(fade, enter) : enter();
}
function objective(G, s) {
  if (IN.includes(s.step) && !inRoom(G, 'riksforsamling')) return C.obj.step_ute;
  const o = C.obj['step_' + s.step] ?? '';
  return s.step === 'args' ? o.replace('{left}', ARGS.filter(a => !s.heard?.includes(a)).map(a => C.args[a].label).join(', ')) : o;
}
function target(G, s) {
  if (s.step === 'ruth') return 'ruth';
  if (s.step === 'stein' || (IN.includes(s.step) && !inRoom(G, 'riksforsamling'))) return 'lawstone';
  if (s.step === 'paragraf') return 'rf_paragraf';
  if (s.step === 'args') return ARGS.find(a => !s.heard?.includes(a)) ?? null;
  if (s.step === 'urne') return 'rf_urne';
  return null;
}

export default {
  async start(G, s) {
    if (s.step === 'start') { inTown(G); await G.ui.lines(C.call); s.step = 'ruth'; }
    if (IN.includes(s.step) && inRoom(G, 'riksforsamling')) await hall(G, s, false);
    else if (s.step !== 'ruth') G.cast.get('ruth').show(false);
  },
  wants: (G, id, s) => (id === 'lawstone' && (s.step === 'stein' || (IN.includes(s.step) && !inRoom(G, 'riksforsamling'))))
    || (id === 'rf_utgang' && inRoom(G, 'riksforsamling'))
    || (s.step === 'paragraf' && id === 'rf_paragraf') || (s.step === 'args' && ARGS.includes(id) && !s.heard?.includes(id)) || (s.step === 'urne' && id === 'rf_urne'),
  label(G, id, s) {
    if (s.step === 'ruth' && id === 'ruth') return 'Snakk med Ruth';
    if (id === 'lawstone') return 'Legg hånda på lovsteinen';
    if (id === 'rf_utgang') return 'Lovsteinen drar deg ikke tilbake ennå';
    if (s.step === 'paragraf' && (id === 'rf_paragraf' || id === 'president')) return 'Hør presidenten lese';
    if (s.step === 'args' && (ARGS.includes(id) || REPS.includes(id))) { const a = ARGS.find(k => k === id || C.args[k].who === id); return a ? 'Hør hva ' + C.args[a].label + ' mener' : undefined; }
    if (s.step === 'urne' && id === 'rf_urne') return 'Tell stemmene';
    return undefined;
  },
  async interact(G, id, s) {
    const { ui, state } = G;
    if (s.step === 'ruth' && id === 'ruth') {
      await ui.lines(C.ruth);
      const { runTidslinje } = await import('../../../ui/krle/tidslinje.js');
      const r = await ui.custom('ruth', 'tidslinje', ctx => runTidslinje({ ...ctx, task: C.tidslinje }));
      G.bonus(r?.first ? 10 : 5, 'Tidslinjen');
      await ui.lines(C.afterLine);
      ui.unlock('diaspora');
      G.cast.get('ruth').show(false);
      s.step = 'stein';
      return true;
    }
    if (id === 'lawstone' && (s.step === 'stein' || IN.includes(s.step))) {
      await ui.lines(C.atStone);
      if (s.step === 'stein') s.step = 'paragraf';
      await hall(G, s, false, s.step === 'paragraf' ? C.portal1814 : C.portal1851);
      if (s.step === 'paragraf') await ui.lines(C.arrive1814);
      return true;
    }
    if (id === 'rf_utgang' && inRoom(G, 'riksforsamling')) { ui.toast(objective(G, s)); return true; }
    if (s.step === 'paragraf' && (id === 'rf_paragraf' || id === 'president')) {
      await ui.lines(C.paragraf);
      ui.unlock('jodeparagrafen', 'antijudaisme');
      await ui.ask(C.q_paragraf, 'paragrafen');
      await ui.lines(C.to1851);
      s.step = 'args'; s.heard = [];
      await hall(G, s, false, C.portal1851);
      await ui.lines(C.arrive1851);
      return true;
    }
    if (s.step === 'args') {
      const a = ARGS.find(k => k === id || C.args[k].who === id);
      if (!a || s.heard.includes(a)) return false;
      await ui.lines(C.args[a].lines);
      s.heard.push(a);
      ui.toast(`✔ ${C.args[a].label} (${s.heard.length} av ${ARGS.length})`);
      if (s.heard.length === ARGS.length) { await ui.lines(C.argsDone); s.step = 'urne'; }
      return true;
    }
    if (s.step === 'urne' && id === 'rf_urne') {
      ui.close();
      const { countVotes } = await import('../../../ui/tally.js');
      const t = C.tally;
      await countVotes({ el: ui.el, $: ui.$, title: t.title, candidates: t.candidates, ballots: t.ballots.map(([text, f]) => ({ text, for: f })) });
      await ui.lines(C.result);
      ui.unlock('antisemittisme');
      await ui.ask(C.q_1851, 'paragrafen');
      await ui.portal(...C.portalBack);
      toLawstone(G); hideAll(G, REPS);
      G.cast.get('ruth').place(G.village.spots.lawstone.x - 1.2, G.village.spots.lawstone.z + 1.6);
      await ui.lines(C.home);
      G.cast.get('ruth').show(false); inTown(G);
      state.choices.paragrafen = C.choiceText;
      s.step = 'done';
      G.complete();
      return true;
    }
    return false;
  },
  objective,
  target,
  markers(G, s) { return s.step === 'args' && inRoom(G, 'riksforsamling') ? ARGS.filter(a => !s.heard?.includes(a)) : (t => t ? [t] : [])(target(G, s)); },
};
