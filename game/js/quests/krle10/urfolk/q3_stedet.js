// KRLE 10. trinn, akt 1, Q3 – Stedet. At the viewpoint at the end of the path Elle tells about a place her family
// has always passed quietly. Nothing is shown: the stone row and a ring of colliders keep the player on the path
// (world/krle_urfolk.js). The pupil may look, ask or wait – never take part (observe()). Then Ánde: compare a
// church, a holy place in nature and a national park (sorter) and two questions. Back to town.
import C from '../../../../content/krle10/urfolk/q3_stedet.js';
import { observe, record } from '../../krle/felles.js';
import { put, stand, inTown, onMountain, mountainOnly, arriveMountain, outside } from './felles.js';

function place(G, s) {
  mountainOnly(G);
  const U = G.urfolk, v = U.view, q = U.place;
  const dx = q.x - v.x, dz = q.z - v.z, d = Math.hypot(dx, dz), ux = dx / d, uz = dz / d;
  put(G, 'elle', { x: v.x + ux * 0.4 - uz * 1.9, z: v.z + uz * 0.4 + ux * 1.9 }, q);
  put(G, 'ande', { x: v.x - ux * 0.6 + uz * 1.6, z: v.z - uz * 0.6 - ux * 1.6 }, s.step === 'sammenlign' ? v : q);
}
const target = (G, s) => (s.step === 'utsikt' ? 'utsikt' : s.step === 'sammenlign' ? 'ande' : null);

export default {
  async start(G, s) {
    if (s.step === 'start') s.step = 'utsikt';
    if (!onMountain(G)) arriveMountain(G);
    place(G, s);
    s.warned = false;
  },
  update(G, dt, s) {
    if (!onMountain(G)) return;
    G.storfjellet.update?.(dt);
    const q = G.urfolk.place, p = G.player.pos;
    if (!s.warned && Math.hypot(p.x - q.x, p.z - q.z) < 10.5) { s.warned = true; G.ui.toast(C.blocked); }
  },

  wants: (G, id, s) => s.step === 'utsikt' && id === 'utsikt',
  label(G, id, s) {
    if (s.step === 'utsikt' && (id === 'utsikt' || id === 'elle')) return 'Stå sammen med Elle ved utsiktspunktet';
    if (s.step === 'sammenlign' && id === 'ande') return 'Snakk med Ánde om det dere så';
    return undefined;
  },

  async interact(G, id, s) {
    const { ui, state } = G;
    if (s.step === 'utsikt' && (id === 'utsikt' || id === 'elle')) {
      const U = G.urfolk; stand(G, U.view, U.place);
      await ui.lines(C.intro);
      const made = await observe(G, C.observe);
      s.valg = made;
      ui.unlock('hellig_sted', 'sieidi');
      ui.close();
      s.step = 'sammenlign'; place(G, s);
      return true;
    }
    if (s.step === 'sammenlign' && id === 'ande') {
      const first = await ui.sort(C.sort, 'stedet');
      G.bonus(first ? 10 : 5, 'Tre slags steder sammenlignet');
      await ui.ask(C.q_hellig, 'stedet');
      await ui.ask(C.q_respekt, 'stedet');
      await ui.lines(C.outro);
      record(G, ...C.clip);
      state.choices.stedet = C.choiceText;
      await ui.fade(C.travelHome, async () => { inTown(G); outside(G, 'museum', 4); });
      s.step = 'done';
      G.complete();
      return true;
    }
    return false;
  },

  objective: (G, s) => C.obj['step_' + s.step] ?? '',
  target,
  markers(G, s) { const t = target(G, s); return t ? [t] : []; },
};
