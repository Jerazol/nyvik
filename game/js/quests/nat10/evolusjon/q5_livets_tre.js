// Naturfag 10. trinn, akt 3, Q5 – Livets tre. In the exhibition room: build the tree of life from shared
// traits and DNA similarity (ui/nat/evo_tre.js) and answer the human–chimpanzee question. Then four
// revision stations in any order (Even, Petter, Vilde, Mari), the label for the case (a title and three
// lines, written on the label board), and the opening night with everyone. If the other 10th-grade acts
// (Jorda, Arven) have finished saves on this computer, their cases light up too – nothing needs them.
import C from '../../../../content/nat10/evolusjon/q5_livets_tre.js';
import { isIn, goIn, goOut, atLibrary, ready, dress, AT } from './felles.js';
import { loadState } from '../../../core/save.js';

const HOST = { utvalg: 'even', mutasjon: 'petter', art: 'vilde', isolasjon: 'mari' };
const STATIONS = Object.keys(HOST);
const INSIDE = ['tre', 'stasjonar', 'etikett'];
const OTHERS = { jorda: 'nat10_jorda', arven: 'nat10_arven' };

const place = room => {
  const at = room.at;
  room.place('ingvild', at.slekt[0], at.slekt[1] + 0.8, 6.2, 0);
  for (const [, id] of Object.entries(HOST)) room.place(id, AT[id][0], AT[id][1], 0, 0);
};
function markers(G, s) {
  if (INSIDE.includes(s.step) && !isIn(G)) return ['bibliotek'];
  if (s.step === 'bibliotek') return ['bibliotek'];
  if (s.step === 'tre' || s.step === 'etikett') return ['case_slekt'];
  if (s.step === 'stasjonar') return STATIONS.filter(k => !s.done[k]).map(k => HOST[k]);
  return [];
}

async function station(G, st) {
  const { ui } = G;
  if (st === 'utvalg') { await ui.say(C.utvalgIntro); await ui.sort(C.sort_utvalg, 'livetstre'); }
  else if (st === 'mutasjon') { await ui.say(C.mutasjonIntro); await ui.ask(C.q_mutasjon, 'livetstre'); }
  else if (st === 'art') { await ui.say(C.artIntro); await ui.ask(C.q_art, 'livetstre'); }
  else { await ui.say(C.isolasjonIntro); await ui.ask(C.q_isolasjon, 'livetstre'); }
}

// the opening night: everyone in the room, the other cases lit if those acts are finished
function opening(G) {
  const room = G.rooms.utstilling, at = room.at;
  // the pupil faces our case with Ingvild beside it; the rest of the class stands around and behind
  // (every person in view costs ~40 draw calls, so not everyone is in front of the camera)
  room.place('ingvild', at.slekt[0], at.slekt[1], 0.6, 0.8);
  const spots = { even: [2.2, -1.6], petter: [2.0, 2.9], vilde: [-2.6, 2.4], mari: [-1.8, -0.8] };
  for (const [id, p] of Object.entries(spots)) room.place(id, p[0], p[1], 3.4, 0.4);
  const lit = [];
  for (const [sec, act] of Object.entries(OTHERS)) {
    const st = loadState(act);
    if (!st.finished) continue;
    room.showCase(sec, true); lit.push(C.otherNames[sec]);
    const label = st.choices?.utstilling;
    if (typeof label === 'string') room.label(sec, C.otherNames[sec], [label]);
  }
  return lit;
}

export default {
  async start(G, s) {
    s.done ??= {};
    if (s.step === 'start') { atLibrary(G, ['ingvild']); await G.ui.lines(C.call); s.step = 'bibliotek'; }
    if (s.step === 'bibliotek' || (INSIDE.includes(s.step) && !isIn(G))) atLibrary(G, ['ingvild']);
    if (INSIDE.includes(s.step) && isIn(G)) await ready(G, place);
    if (s.step === 'etikett' && isIn(G) && s.title != null) G.rooms.utstilling.label('slekt', s.title, s.lines ?? []);
  },

  wants: (G, id, s) => (id === 'bibliotek' && !isIn(G) && s.step !== 'done')
    || (isIn(G) && (id === 'ut_utgang' || (id === 'case_slekt' && (s.step === 'tre' || s.step === 'etikett')))),
  label(G, id, s) {
    if (id === 'bibliotek' && !isIn(G)) return 'Gå inn i biblioteket';
    if (id === 'case_slekt') return s.step === 'tre' ? 'Bygg livets tre' : 'Skriv etiketten';
    if (s.step === 'stasjonar') {
      const st = STATIONS.find(k => HOST[k] === id);
      if (st && !s.done[st]) return `${C.stationNames[st]} (${G.cast.get(id).name})`;
    }
    return undefined;
  },

  async interact(G, id, s) {
    const { ui, state } = G;
    if (id === 'bibliotek' && !isIn(G)) {
      await goIn(G, { fade: C.enterFade, place });
      if (s.step === 'bibliotek') s.step = 'tre';
      return true;
    }
    if (id === 'ut_utgang' && isIn(G)) { goOut(G); atLibrary(G, ['ingvild']); return true; }
    if (s.step === 'tre' && (id === 'case_slekt' || id === 'ingvild')) {
      await ui.lines(C.treIntro);
      const { runTre } = await import('../../../ui/nat/evo_tre.js');
      const r = await ui.custom(C.tre.by, 'tre', ctx => runTre({ ...ctx, task: C.tre }));
      G.bonus(r.first ? 10 : 5, 'Livets tre');
      ui.unlock('slektstre');
      await ui.ask(C.q_sjimpanse, 'livetstre');
      s.tree = true; dress(G);
      await ui.lines(C.afterTre);
      s.step = 'stasjonar';
      return true;
    }
    if (s.step === 'stasjonar') {
      const st = STATIONS.find(k => HOST[k] === id);
      if (st && !s.done[st]) {
        await station(G, st);
        s.done[st] = true;
        ui.toast(C.stationDone.replace('{name}', C.stationNames[st]));
        if (STATIONS.every(k => s.done[k])) { await ui.lines(C.etikettIntro); s.step = 'etikett'; }
        return true;
      }
      if (id === 'ingvild') { await ui.say(C.lockedIngvild); return true; }
    }
    if (s.step === 'etikett' && (id === 'case_slekt' || id === 'ingvild')) {
      const room = G.rooms.utstilling;
      const t = await ui.choose(C.titleQ[0], C.titleQ[1], C.titles.du);
      const picked = await ui.pick('ingvild', C.linesQ, C.lines.du, 3);
      s.title = C.titles.du[t]; s.lines = picked.map(i => C.lines.du[i]);
      room.label('slekt', s.title, s.lines);
      room.showCase('slekt', true);
      state.choices.utstilling = C.choiceText.replace('{title}', s.title).replace('{lines}', s.lines.join(' '));
      let lit = [];
      await ui.fade(C.openingFade, async () => {
        G.sky.setTime('kveld', 0.2); state.day = 'kveld';
        lit = opening(G);
        const p = room.world(0.6, 0.8); G.player.place(p.x, p.z, Math.atan2(-(5.3 - 0.6), -(0 - 0.8)));
      });
      await ui.lines(C.opening);
      if (lit.length) { const text = C.otherCases.replace('{list}', lit.join(' og ')); await ui.say('forteller', text); state.choices.andreMontrer = text; }
      s.step = 'done';
      dress(G); room.showCase('slekt', true);
      G.complete();
      return true;
    }
    return false;
  },

  objective(G, s) {
    if (INSIDE.includes(s.step) && !isIn(G)) return C.obj.step_ute;
    if (s.step === 'stasjonar') return `${C.obj.step_stasjonar}: ${STATIONS.filter(k => !s.done[k]).map(k => C.stationNames[k]).join(', ')}`;
    return C.obj['step_' + s.step] ?? '';
  },
  markers,
  target: (G, s) => markers(G, s)[0] ?? null,
};
