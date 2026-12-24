// Naturfag 10. trinn, akt 1, Q5 – Puslespillet. In the library's exhibition room (world/nat10_rooms.js)
// Tiril has spread an old world map on the reading bench (built here, once): fit South America to
// Africa and match the evidence (ui/nat/jorda_pusle.js, runWegener), one question. Kaja: why nobody
// believed Wegener, a timeline of the discoveries (runTidslinje) and one question. Then out again.
import * as THREE from 'three';
import C from '../../../../content/nat10/jorda/q5_puslespillet.js';
import { canvasTex } from '../../../world/terrain.js';
import { isIn, goIn as enter, goOut, put } from './bibliotek.js';

const INSIDE = ['tiril', 'kaja'];
// the map on the reading bench (local 0, 1.6 in the room)
function dress(room) {
  if (room.group.userData.map) return;
  const tex = canvasTex(256, (ctx, w, h) => {
    ctx.fillStyle = '#e8dcb8'; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#8ab0c8'; ctx.fillRect(10, 10, w - 20, h - 20);
    ctx.fillStyle = '#c8a868';
    const blob = pts => { ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x * w, y * h) : ctx.moveTo(x * w, y * h))); ctx.fill(); };
    blob([[0.12, 0.2], [0.28, 0.15], [0.3, 0.35], [0.22, 0.45], [0.16, 0.4]]);                       // North America
    blob([[0.24, 0.5], [0.34, 0.52], [0.32, 0.72], [0.27, 0.88], [0.23, 0.64]]);                       // South America
    blob([[0.44, 0.38], [0.56, 0.36], [0.6, 0.55], [0.54, 0.8], [0.48, 0.62], [0.42, 0.48]]);         // Africa
    blob([[0.44, 0.14], [0.8, 0.12], [0.88, 0.3], [0.7, 0.4], [0.58, 0.34], [0.46, 0.3]]);            // Eurasia
    blob([[0.78, 0.62], [0.88, 0.6], [0.9, 0.74], [0.8, 0.74]]);                                       // Australia
  }, { w: 448 });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 0.86), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9 }));
  m.rotation.x = -Math.PI / 2; m.position.set(0, 0.46, 1.6); room.group.add(m);
  room.group.userData.map = m;
}
function placeInRoom(G) {
  put(G, 'tiril', -1.7, 1.2, 0, 1.6);
  put(G, 'kaja', 1.7, 1.2, 0, 1.6);
}
const goIn = (G, fade) => enter(G, fade && C.enterFade, room => { dress(room); placeInRoom(G); });
const target = (G, s) => {
  if (s.step === 'bibliotek' || (INSIDE.includes(s.step) && !isIn(G))) return 'bibliotek';
  return ({ tiril: 'tiril', kaja: 'kaja' })[s.step] ?? null;
};

export default {
  async start(G, s) {
    if (s.step === 'start') { await G.ui.lines(C.call); s.step = 'bibliotek'; }
    if (INSIDE.includes(s.step) && isIn(G)) await goIn(G, false);
  },

  wants: (G, id, s) => (id === 'bibliotek' && !isIn(G) && (s.step === 'bibliotek' || INSIDE.includes(s.step))) || (isIn(G) && id === 'ut_utgang'),
  label: (G, id, s) => (id === 'bibliotek' && !isIn(G) ? 'Gå inn i utstillingsrommet' : s.step === 'tiril' && id === 'tiril' ? 'Puslespillet' : s.step === 'kaja' && id === 'kaja' ? 'Hvorfor trodde ingen på Wegener?' : undefined),

  async interact(G, id, s) {
    const { ui, state } = G;
    if (id === 'bibliotek' && !isIn(G) && (s.step === 'bibliotek' || INSIDE.includes(s.step))) {
      await goIn(G, true);
      if (s.step === 'bibliotek') s.step = 'tiril';
      return true;
    }
    if (id === 'ut_utgang' && isIn(G)) { goOut(G); return true; }
    if (s.step === 'tiril' && id === 'kaja') { await ui.say(C.waitTiril); return true; }
    if (s.step === 'tiril' && id === 'tiril') {
      await ui.lines(C.tiril1);
      const { runWegener } = await import('../../../ui/nat/jorda_pusle.js');
      const r = await ui.custom(C.wegener.by, 'wegener', ctx => runWegener({ ...ctx, task: C.wegener }));
      G.bonus(r.first ? 10 : 5, 'Wegeners puslespill');
      ui.unlock('kontinentaldrift', 'pangea');
      await ui.ask(C.q_wegener, 'pusle');
      s.step = 'kaja';
      return true;
    }
    if (s.step === 'kaja' && id === 'kaja') {
      await ui.lines(C.kaja1);
      const { runTidslinje } = await import('../../../ui/nat/jorda_pusle.js');
      const r = await ui.custom(C.tidslinje.by, 'tidslinje', ctx => runTidslinje({ ...ctx, task: C.tidslinje }));
      G.bonus(r.first ? 10 : 5, 'Tidslinja');
      ui.unlock('midthavsrygg');
      await ui.ask(C.q_1960, 'pusle');
      await ui.lines(C.outro);
      await ui.fade(C.exitFade, async () => {
        goOut(G);
        for (const n of ['tiril', 'kaja']) G.cast.get(n).show(false);
      });
      state.choices.pusle = C.choiceText;
      s.step = 'done';
      G.complete();
      return true;
    }
    return false;
  },

  objective: (G, s) => (INSIDE.includes(s.step) && !isIn(G) ? C.obj.step_ute : C.obj['step_' + s.step] ?? ''),
  target,
  markers(G, s) { const t = target(G, s); return t ? [t] : []; },
};
