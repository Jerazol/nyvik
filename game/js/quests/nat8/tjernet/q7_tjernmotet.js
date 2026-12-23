// Naturfag 8. trinn, akt 1, Q7 – Tjernmøtet. Revision before the test, like Høstfesten: the kommune
// holds a meeting by the pond. Four stations in any order (Ingvild: the food web, Vilde: biotic or
// abiotic, Kaja: the carbon cycle, Even: competition). Then the pupil reads the class's recommendation
// (from q6) to the mayor, answers one question, and Solveig decides – her decision follows the
// recommendation, and the summary shows both sides. The meeting's benches, banner and posters are built
// here, so they load only with this quest.
import * as THREE from 'three';
import C from '../../../../content/nat8/tjernet/q7_tjernmotet.js';
import { canvasTex } from '../../../world/terrain.js';

const HOST = { nett: 'ingvild', faktorar: 'vilde', krinslop: 'kaja', samspel: 'even' };
const STATIONS = Object.keys(HOST);
// the meeting, relative to the pond's centre: Solveig stands at M and faces the benches (east)
const M = { dx: 12, dz: 3 };
const AT = {
  solveig: [-1.4, 0], ingvild: [-1, -4.6], vilde: [3.2, -4.8], kaja: [3.2, 5.0], even: [-1, 5.0],
  sander: [2.4, 1.6], ande: [3.8, -1.4],
};
const POSTER = { nett: [-1, -5.8], faktorar: [3.2, -6.0], krinslop: [3.2, 6.2], samspel: [-1, 6.2] };
function markers(G, s) {
  if (s.step !== 'stations') return [];
  if (STATIONS.every(k => s.done[k])) return ['solveig'];
  return STATIONS.filter(k => !s.done[k]).map(k => HOST[k]);
}
const mid = G => { const P = G.world.ponds[0]; return { x: P.x + M.dx, z: P.z + M.dz }; };

let built = false;
function decorate(G) {
  if (built) return; built = true;
  const { scene, world } = G, m = mid(G), y = (x, z) => world.groundAt(x, z);
  const wood = new THREE.MeshStandardMaterial({ color: 0x8a6a48, roughness: 0.9 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x2e2218 });
  const label = (text, sub, bg) => new THREE.MeshStandardMaterial({ map: canvasTex(256, (ctx, w, h) => {
    ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h); ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    let n = 96; do ctx.font = `bold ${n--}px system-ui, sans-serif`; while (ctx.measureText(text).width > w - 60 && n > 12);
    ctx.fillText(text, w / 2, sub ? h * 0.4 : h / 2);
    if (sub) { ctx.font = '42px system-ui, sans-serif'; ctx.fillText(sub, w / 2, h * 0.75); }
  }, { w: 768 }) });
  // benches for the audience, in rows facing Solveig
  const seat = new THREE.BoxGeometry(2.0, 0.06, 0.4), leg = new THREE.BoxGeometry(0.06, 0.42, 0.36);
  for (const dx of [1.6, 3.0, 4.4]) for (const dz of [-1.3, 1.3]) {
    const x = m.x + dx, z = m.z + dz, g = new THREE.Group();
    g.position.set(x, y(x, z), z); g.rotation.y = Math.PI / 2;
    const s = new THREE.Mesh(seat, wood); s.position.y = 0.44; g.add(s);
    for (const lx of [-0.85, 0.85]) { const l = new THREE.Mesh(leg, dark); l.position.set(lx, 0.21, 0); g.add(l); }
    scene.add(g); world.addBoxCollider(x, z, 0.5, 2.0, 0);
  }
  // the banner behind Solveig, between two poles
  { const x = m.x - 2.6, z = m.z;
    for (const dz of [-2.0, 2.0]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 2.8, 6), dark); p.position.set(x, y(x, z + dz) + 1.4, z + dz); scene.add(p); world.addCollider(x, z + dz, 0.2); }
    const b = new THREE.Mesh(new THREE.PlaneGeometry(3.8, 0.7), label('TJERNMØTET', null, '#2a5a4a'));
    b.position.set(x, y(x, z) + 2.4, z); b.rotation.y = Math.PI / 2; scene.add(b);
    const back = new THREE.Mesh(new THREE.PlaneGeometry(3.8, 0.7), new THREE.MeshStandardMaterial({ color: 0x2a5a4a }));
    back.position.set(x - 0.01, y(x, z) + 2.4, z); back.rotation.y = -Math.PI / 2; scene.add(back); }
  // a poster board at each station, facing the meeting's centre
  for (const [k, [dx, dz]] of Object.entries(POSTER)) {
    const x = m.x + dx, z = m.z + dz, g = new THREE.Group();
    g.position.set(x, y(x, z), z); g.rotation.y = Math.atan2(m.x - x, m.z - z);
    for (const lx of [-0.55, 0.55]) { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.7, 5), dark); l.position.set(lx, 0.85, -0.03); g.add(l); }
    const board = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 0.65), label(C.stationNames[k], `Stasjon ${STATIONS.indexOf(k) + 1}`, '#1a3a6a'));
    board.position.y = 1.4; g.add(board);
    const back = new THREE.Mesh(new THREE.BoxGeometry(1.36, 0.7, 0.03), dark); back.position.set(0, 1.4, -0.03); g.add(back);
    scene.add(g); world.addCollider(x, z, 0.4);
  }
}
function gather(G) {
  const m = mid(G);
  for (const [id, [dx, dz]] of Object.entries(AT)) {
    const x = m.x + dx, z = m.z + dz;
    const face = id === 'solveig' ? Math.PI / 2 : Math.atan2(m.x - x, m.z - z);
    G.cast.get(id).place(x, z, face);
  }
}

export default {
  async start(G, s) {
    decorate(G);
    s.done ??= {};
    gather(G);
    if (s.step === 'start') {
      const m = mid(G);
      G.player.place(m.x + 2.6, m.z, Math.PI / 2);       // facing Solveig
      await G.ui.lines(C.intro);
      s.step = 'stations';
    }
  },

  wants: () => false,
  label(G, id, s) {
    if (s.step !== 'stations') return undefined;
    const st = Object.entries(HOST).find(([, who]) => who === id)?.[0];
    if (st && !s.done[st]) return `${C.stationNames[st]} (${G.cast.get(id).name})`;
    if (id === 'solveig' && STATIONS.every(k => s.done[k])) return 'Les opp anbefalingen';
    return undefined;
  },

  async interact(G, id, s) {
    const { ui, state } = G;
    if (s.step !== 'stations') return false;
    const st = Object.entries(HOST).find(([, who]) => who === id)?.[0];
    if (st && !s.done[st]) {
      if (st === 'nett') {
        await ui.say(C.nettIntro);
        await ui.sort(C.sort_roller, 'tjernmotet');
        await ui.ask(C.q_frosk, 'tjernmotet');
      } else if (st === 'faktorar') {
        await ui.say(C.faktorIntro);
        await ui.sort(C.sort_faktorar, 'tjernmotet');
        await ui.ask(C.q_okosystem, 'tjernmotet');
      } else if (st === 'krinslop') {
        await ui.say(C.krinsIntro);
        const { runKretslop } = await import('../../../ui/nat/kretslop.js');
        const r = await ui.custom(C.kretslop.by, 'kretslop', ctx => runKretslop({ ...ctx, task: C.kretslop }));
        G.bonus(r.first ? 6 : 3, C.stationNames.krinslop);
        await ui.ask(C.q_celleanding, 'tjernmotet');
      } else {
        await ui.lines(C.samspelIntro);
        await ui.sort(C.sort_samspel, 'tjernmotet');
        await ui.ask(C.q_fremmed, 'tjernmotet');
      }
      s.done[st] = true;
      ui.toast(C.stationDone.replace('{name}', C.stationNames[st]));
      return true;
    }
    if (id === 'solveig') {
      if (!STATIONS.every(k => s.done[k])) { await ui.say(C.lockedSolveig); return true; }
      const q6 = state.q.mangfald ?? {}, stance = q6.stance ?? 0;
      await ui.lines(C.present);
      if (q6.text) await ui.say('forteller', C.read.replace('{text}', q6.text));
      await ui.ask(C.q_solveig, 'tjernmotet');
      await ui.lines(C.bothSides);
      await ui.lines(C.decision[stance]);
      await ui.lines(C.outro);
      state.choices.tjernmotet = `${C.decisionText[stance]} ${C.sidesText}`;
      s.step = 'done';
      G.complete();
      return true;
    }
    return false;
  },

  objective(G, s) {
    if (s.step !== 'stations') return '';
    if (STATIONS.every(k => s.done[k])) return C.obj.step_solveig;
    return `${C.obj.step_stations}: ${STATIONS.filter(k => !s.done[k]).map(k => C.stationNames[k]).join(', ')}`;
  },
  markers,
  target: (G, s) => markers(G, s)[0] ?? null,
};
