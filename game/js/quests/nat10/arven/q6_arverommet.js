// Naturfag 10. trinn, akt 2 «Arven», Q6 – Arverommet. Revision before the test in the library's
// exhibition room (world/nat10_rooms.js, section «arven»): three stations in any order – Kaja: a test
// cross, Tiril: the pedigree, Sander: genotype or phenotype. Then the pupil picks a title and writes the
// label for the case (at least three concepts); the label goes on the board, the act's exhibits go into
// the case and it lights up – the second room of the exhibition is open. The summary shows the pedigree
// (from q3, in its choice) and the label (in state.texts).
import * as THREE from 'three';
import C from '../../../../content/nat10/arven/q6_arverommet.js';
import { writeWithHint } from '../../nat/fritekst.js';
import { inRoom, goInLibrary, goOutOfLibrary } from './rom.js';
import { Batcher, Kit, cyl } from '../../../world/kit.js';

const HOST = { kryss: 'kaja', skjema: 'tiril', ord: 'sander' };
const STATIONS = Object.keys(HOST);
const PLACE = { kaja: 'a', tiril: 'b', sander: 'c' };
const isIn = G => inRoom(G, 'utstilling');
const allDone = s => STATIONS.every(k => s.done[k]);
function markers(G, s) {
  if (s.step === 'bibliotek' || !isIn(G)) return s.step === 'done' ? [] : ['bibliotek'];
  if (s.step !== 'stations') return [];
  if (allDone(s)) return ['case_arven'];
  return STATIONS.filter(k => !s.done[k]).map(k => HOST[k]);
}
const goIn = (G, fade) => goInLibrary(G, { fade: fade && C.enterFade, who: Object.entries(PLACE) });

// the act's exhibits in the case: a bowl of yellow and green peas, a DNA model, a rabbit and a pink
// snapdragon (local to the case's group: x along the case, y up from the plinth's top, z towards the room)
function fillCase(room) {
  const g = room.caseGroup.arven;
  if (g.userData.filled) return; g.userData.filled = true;
  const std = c => new THREE.MeshStandardMaterial({ color: c, roughness: 0.6 });
  const M = { bowl: std(0xf4f0e8), yellow: std(0xe8cc40), green: std(0x5a9a30), a: std(0xd0583a), t: std(0xe8b83a), c: std(0x3a7ac0), gg: std(0x4a9a4a), rail: std(0x5a5a6a), brown: std(0x8a6040), pink: std(0xf090b0), pot: std(0xb0603e), stem: std(0x5a9a3a), white: std(0xf6f4ee) };
  const batch = new Batcher(), kit = new Kit(batch);
  const ball = r => new THREE.SphereGeometry(r, 7, 5);
  // the bowl of peas, about 3 : 1
  kit.put(cyl(0.16, 0.1, 0.08, 12), M.bowl, -0.6, 0.04, 0.05);
  for (let i = 0; i < 16; i++) kit.put(ball(0.025), i % 4 === 3 ? M.green : M.yellow, -0.6 + Math.cos(i * 2.3) * 0.11 * ((i % 3) + 1) / 3, 0.1, 0.05 + Math.sin(i * 2.3) * 0.11 * ((i % 3) + 1) / 3);
  // a DNA model: two twisting rails of beads with coloured rungs
  const pair = [[M.a, M.t], [M.c, M.gg], [M.t, M.a], [M.gg, M.c]];
  for (let i = 0; i < 14; i++) {
    const y = 0.06 + i * 0.04, a = i * 0.55, r = 0.08;
    const x1 = Math.cos(a) * r, z1 = Math.sin(a) * r;
    kit.put(ball(0.016), M.rail, -0.12 + x1, y, z1); kit.put(ball(0.016), M.rail, -0.12 - x1, y, -z1);
    const [m1, m2] = pair[i % 4];
    kit.put(cyl(0.007, 0.007, r, 4), m1, -0.12 + x1 / 2, y, z1 / 2, -a, 0, Math.PI / 2);
    kit.put(cyl(0.007, 0.007, r, 4), m2, -0.12 - x1 / 2, y, -z1 / 2, -a, 0, Math.PI / 2);
  }
  kit.put(cyl(0.1, 0.1, 0.02, 12), M.rail, -0.12, 0.01, 0);
  // a brown rabbit
  kit.put(ball(0.09), M.brown, 0.25, 0.08, 0.08, 0.6, 0, 0, 1.4, 0.85, 1);
  kit.put(ball(0.055), M.brown, 0.16, 0.14, 0.12);
  for (const dz of [-0.02, 0.02]) kit.put(ball(0.018), M.brown, 0.15, 0.22, 0.12 + dz, 0, 0, 0, 1, 3.4, 1);
  kit.put(ball(0.025), M.white, 0.37, 0.1, 0.04);
  // a pink snapdragon in a pot
  kit.put(cyl(0.07, 0.05, 0.1, 8), M.pot, 0.6, 0.05, -0.05);
  kit.put(cyl(0.008, 0.01, 0.32, 4), M.stem, 0.6, 0.26, -0.05);
  for (let k = 0; k < 5; k++) kit.put(ball(0.03), M.pink, 0.6 + (k % 2 ? 0.02 : -0.02), 0.3 + k * 0.04, -0.03);
  batch.flush(g, false);
}

export default {
  async start(G, s) {
    s.done ??= {};
    if (G.inside() && !isIn(G)) G.exitInterior();
    if (s.step === 'start') { await G.ui.lines(C.call); s.step = 'bibliotek'; }
    for (const id of ['tiril', 'kaja', 'sander', 'gudrun']) if (!isIn(G)) G.cast.get(id).show(false);
    if (s.step === 'stations') await goIn(G, false);
  },

  wants: (G, id, s) => (id === 'bibliotek' && !isIn(G) && s.step !== 'done')
    || (isIn(G) && (id === 'ut_utgang' || (id === 'case_arven' && s.step === 'stations' && allDone(s)))),
  label(G, id, s) {
    if (id === 'bibliotek' && !isIn(G)) return 'Gå inn i utstillingen';
    if (id === 'case_arven') return 'Montren om arv';
    if (s.step !== 'stations' || !isIn(G)) return undefined;
    const st = Object.entries(HOST).find(([, who]) => who === id)?.[0];
    return st && !s.done[st] ? `${C.stationNames[st]} (${G.cast.get(id).name})` : undefined;
  },

  async interact(G, id, s) {
    const { ui, state } = G;
    if (id === 'bibliotek' && !isIn(G) && s.step !== 'done') {
      await goIn(G, true);
      if (s.step === 'bibliotek') { await ui.lines(C.intro); s.step = 'stations'; }
      return true;
    }
    if (id === 'ut_utgang' && isIn(G)) {
      goOutOfLibrary(G);
      for (const p of ['tiril', 'kaja', 'sander']) G.cast.get(p).show(false);
      return true;
    }
    if (s.step !== 'stations' || !isIn(G)) return false;
    const st = Object.entries(HOST).find(([, who]) => who === id)?.[0];
    if (st && !s.done[st]) {
      if (st === 'kryss') {
        await ui.say(C.kryssIntro);
        const { runKrysning } = await import('../../../ui/nat/krysning.js');
        const r = await ui.custom(C.kryss.by, 'krysning', ctx => runKrysning({ ...ctx, task: C.kryss }));
        G.bonus(r.first ? 6 : 3, C.stationNames.kryss);
      } else if (st === 'skjema') {
        await ui.say(C.skjemaIntro);
        await ui.ask(C.q_skjema, 'arverommet');
        await ui.ask(C.q_skjult, 'arverommet');
      } else {
        await ui.say(C.ordIntro);
        await ui.sort(C.sort_ord, 'arverommet');
        await ui.ask(C.q_ord, 'arverommet');
      }
      s.done[st] = true;
      ui.toast(C.stationDone.replace('{name}', C.stationNames[st]));
      return true;
    }
    if (id === 'case_arven' || (id === 'ingvild' && allDone(s))) {
      if (!allDone(s)) { await ui.say(C.lockedCase); return true; }
      await ui.lines(C.caseIntro);
      const t = C.titles[await ui.choose('ingvild', C.titlePrompt, C.titles)];
      const { text } = await writeWithHint(G, C.skriv);
      const lines = (text.match(/[^.!?]+[.!?]*/g) ?? [text]).map(x => x.trim()).filter(Boolean).slice(0, 4);
      const room = G.rooms.utstilling;
      await ui.fade(C.exhibitsFade, async () => {
        room.label('arven', t, lines);
        fillCase(room);
        room.showCase('arven', true);
      });
      await ui.lines(C.opened);
      ui.unlock('arveskjema');
      state.choices.arverommet = C.choiceText.replace('{title}', t);     // the label text itself is in state.texts
      s.title = t; s.label = lines;
      s.step = 'done';
      G.complete();
      return true;
    }
    return false;
  },

  objective(G, s) {
    if (s.step === 'bibliotek') return C.obj.step_bibliotek;
    if (s.step === 'stations' && !isIn(G)) return C.obj.step_ute;
    if (s.step !== 'stations') return '';
    if (allDone(s)) return C.obj.step_montre;
    return `${C.obj.step_stations}: ${STATIONS.filter(k => !s.done[k]).map(k => C.stationNames[k]).join(', ')}`;
  },
  markers,
  target: (G, s) => markers(G, s)[0] ?? null,
};
