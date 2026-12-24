// Naturfag 10. trinn, akt 1, Q7 – Steinen fortel. Through the law stone with Kristian to Nyvik 400 million
// years ago and 20 000 years ago (the plateau in world/jorda_nyvik.js with the looks 'kollisjon' and 'is'
// – palettes and props, not a second terrain), one question each. Back today: the striations on the rock
// slab by the law stone, then the folded shore cliff and a sort. In the library's exhibition room: three
// revision stations (Ingvild, Kaja, Even), then the labels for the three objects in the «Jorda» case
// (free text with concept hints; world/jorda_montre.js fills the case). The first room opens.
import C from '../../../../content/nat10/jorda/q7_steinen.js';
import { writeWithHint } from '../../nat/fritekst.js';
import { inTown, face, stand } from './felles.js';
import { HOMES } from '../../../../content/nat10/jorda/folk.js';
import { isIn, goIn as enter, goOut, put } from './bibliotek.js';

const HOST = { univers: 'ingvild', indre: 'kaja', plater: 'even' };
const STATIONS = Object.keys(HOST);
const INSIDE = ['stasjonar', 'montre'];
const TITLE = 'Kvar kjem Nyvik frå?';

// Kristian by the law stone (and the slab with the scratches)
function atStone(G) {
  const l = G.village.spots.lawstone, p = { x: l.x + 1.8, z: l.z + 2.2 };
  G.cast.get('kristian').place(p.x, p.z, face(p, l));
}
function atCliff(G) {
  const f = G.jorda.spots.cliff.face, c = G.jorda.spots.cliff;
  const k = { x: f.x + 1.6, z: f.z + 0.6 }, t = { x: f.x - 1.5, z: f.z + 0.4 };
  G.cast.get('kristian').place(k.x, k.z, face(k, c));
  G.cast.get('tiril').place(t.x, t.z, face(t, c));
}
// back to their homes in town, which leaves them out of the room (each person costs 25–50 draw calls)
const home = (G, id) => { const h = HOMES[id]; if (h) G.cast.get(id).place(h[0], h[1]); };
// in the exhibition room: the three hosts at their stations, the case on the west wall. Once the stations
// are done only Ingvild stays by the case.
function placeInRoom(G, s) {
  const at = G.rooms.utstilling.at;
  put(G, 'ingvild', ...at.jorda, 0, 2);
  if (s?.step === 'montre') { home(G, 'kaja'); home(G, 'even'); return; }
  put(G, 'kaja', ...at.arven, 0, 2);
  put(G, 'even', ...at.slekt, 0, 2);
}
const goIn = (G, fade, s) => enter(G, fade && C.enterFade, () => placeInRoom(G, s));

// the hop: the plateau far away dressed as the past; Kristian comes along
function hop(G, look) {
  const J = G.jorda;
  J.look(look);
  for (const id of ['ingvild', 'gudrun', 'even', 'tiril', 'kaja']) G.cast.get(id).show(false);
  const k = J.spots.hopKristian, p = J.spots.hop;
  G.cast.get('kristian').place(k.x, k.z, face(k, p));
  stand(G, p, { x: p.x - 40, z: p.z - 4 });
}
function markers(G, s) {
  if (s.step === 'stein') return ['kristian'];
  if (s.step === 'berg') return ['strandberget'];
  if (s.step === 'bibliotek' || (INSIDE.includes(s.step) && !isIn(G))) return ['bibliotek'];
  if (s.step === 'stasjonar') return STATIONS.filter(k => !s.done[k]).map(k => HOST[k]);
  if (s.step === 'montre') return ['case_jorda'];
  return [];
}

export default {
  async start(G, s) {
    s.done ??= {};
    if (s.step === 'start') { inTown(G); await G.ui.lines(C.call); s.step = 'stein'; }
    if (s.step === 'stein') atStone(G);
    if (s.step === 'berg') atCliff(G);
    if (INSIDE.includes(s.step) && isIn(G)) await goIn(G, false, s);
  },

  wants: (G, id, s) => (s.step === 'stein' && id === 'lawstone') || (s.step === 'berg' && id === 'strandberget')
    || (id === 'bibliotek' && !isIn(G) && (s.step === 'bibliotek' || INSIDE.includes(s.step)))
    || (isIn(G) && (id === 'ut_utgang' || (id === 'case_jorda' && s.step === 'montre'))),
  label(G, id, s) {
    if (s.step === 'stein' && (id === 'lawstone' || id === 'kristian')) return 'Legg hånda på lovsteinen';
    if (s.step === 'berg' && id === 'strandberget') return 'Se på foldene i strandberget';
    if (id === 'bibliotek' && !isIn(G)) return 'Gå inn i utstillingsrommet';
    if (s.step === 'stasjonar') {
      const st = Object.entries(HOST).find(([, who]) => who === id)?.[0];
      if (st && !s.done[st]) return `${C.stationNames[st]} (${G.cast.get(id).name})`;
    }
    if (s.step === 'montre' && (id === 'case_jorda' || id === 'ingvild')) return 'Skriv montretekstene';
    return undefined;
  },

  async interact(G, id, s) {
    const { ui, state } = G;
    if (s.step === 'stein' && (id === 'lawstone' || id === 'kristian')) {
      await ui.lines(C.atStone);
      await ui.portal(...C.portal1);
      hop(G, 'kollisjon');
      await ui.lines(C.past1);
      await ui.ask(C.q_kaledon, 'steinen');
      await ui.portal(...C.portal2);
      hop(G, 'is');
      await ui.lines(C.past2);
      await ui.ask(C.q_fjord, 'steinen');
      await ui.portal(...C.portal3);
      inTown(G);
      atStone(G);
      const sv = G.village.spots.svaberg;
      stand(G, { x: sv.x + 0.4, z: sv.z + 0.8 }, { x: 0.4, z: -9.6 });
      G.player.pitch = -0.35;
      ui.unlock('fjellkjede');
      await ui.lines(C.back);
      atCliff(G);
      s.step = 'berg';
      return true;
    }
    if (s.step === 'stein') return false;
    if (s.step === 'berg' && (id === 'kristian' || id === 'tiril') ) { await ui.say(C.waitCliff); return true; }
    if (s.step === 'berg' && id === 'strandberget') {
      await ui.lines(C.cliff);
      await ui.sort(C.sort_spor, 'steinen');
      await ui.lines(C.toLibrary);
      s.step = 'bibliotek';
      return true;
    }
    if (id === 'bibliotek' && !isIn(G) && (s.step === 'bibliotek' || INSIDE.includes(s.step))) {
      await goIn(G, true, s);
      if (s.step === 'bibliotek') { await ui.lines(C.roomIntro); s.step = 'stasjonar'; }
      return true;
    }
    if (id === 'ut_utgang' && isIn(G)) { goOut(G); return true; }
    if (s.step === 'stasjonar') {
      const st = Object.entries(HOST).find(([, who]) => who === id)?.[0];
      if (!st || s.done[st]) return false;
      if (st === 'univers') {
        await ui.lines(C.univers);
        await ui.ask(C.q_r_bigbang, 'steinen');
        await ui.ask(C.q_r_arstid, 'steinen');
      } else if (st === 'indre') {
        await ui.lines(C.indre);
        await ui.sort(C.sort_r_lag, 'steinen');
        await ui.ask(C.q_r_episenter, 'steinen');
      } else {
        await ui.lines(C.plater);
        await ui.sort(C.sort_r_grenser, 'steinen');
        await ui.ask(C.q_r_wegener, 'steinen');
      }
      s.done[st] = true;
      ui.toast(C.stationDone.replace('{name}', C.stationNames[st]));
      if (STATIONS.every(k => s.done[k])) s.step = 'montre';
      return true;
    }
    if (s.step === 'montre' && (id === 'case_jorda' || id === 'ingvild')) {
      home(G, 'kaja'); home(G, 'even');             // the others go to set up their own rooms
      await ui.lines(C.caseIntro);
      const labels = [];
      for (const l of C.labels) {
        const { text } = await writeWithHint(G, l.skriv);
        labels.push({ name: l.name, text });
      }
      s.labels = labels;
      (await import('../../../world/jorda_montre.js')).fill(G.rooms.utstilling, labels, TITLE);
      await ui.lines(C.opening);
      await ui.fade(C.openFade, async () => {
        const at = G.rooms.utstilling.at;
        put(G, 'gudrun', ...at.a, -6, 0);
        put(G, 'kristian', ...at.c, -6, 0);
        put(G, 'even', ...at.d, -6, 0);
        const p = G.rooms.utstilling.world(-1.6, -0.2);
        G.player.place(p.x, p.z, Math.PI / 2);
      });
      await ui.lines(C.ending);
      state.choices.steinen = C.choiceText;
      s.step = 'done';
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
