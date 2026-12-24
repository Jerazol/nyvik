// Naturfag 10. trinn, akt 3, Q4 – Isolert. Mari shows two chars from the two Storfjellet lakes. Through
// the law stone to Storfjellet about 10 000 years ago (world/evo_world.js: bare rock, the last of the
// glacier, a meltwater river between the lakes). The lake model (ui/nat/evo_innsjo.js): one population
// while the river runs, two once it dries up. Back today at the shallow lake: a planned dam. One
// question on speciation, one on diversity, and the pupil's stance (no right or wrong).
import C from '../../../../content/nat10/evolusjon/q4_isolert.js';
import { npcFace, stand } from './felles.js';

const AWAY = ['innsjo', 'dam'];
const HARBOUR = [4.3, 39.5];         // Mari waits on the quay (hidden in town before this quest)          // steps on the mountain
function inPast(G) {
  const E = G.evo; E.setLook('past');
  const p = E.spots.shore, m = { x: p.x + 1.6, z: p.z + 1.2 };
  G.cast.get('mari').place(m.x, m.z, npcFace(m, E.DEEP));
  return p;
}
function atDam(G) {
  const E = G.evo; E.setLook('early'); E.showDam(true);
  const p = E.spots.dam, m = { x: p.x + 1.8, z: p.z - 0.6 };
  G.cast.get('mari').place(m.x, m.z, npcFace(m, E.damSpot));
  return p;
}
function home(G) {
  G.evo.setLook('today'); G.evo.showDam(false);
  const h = HARBOUR; G.cast.get('mari').place(h[0], h[1]);
}
const target = (G, s) => ({ mari: 'mari', stein: 'lawstone', innsjo: 'mari', dam: 'evo_dam' })[s.step] ?? null;

export default {
  async start(G, s) {
    if (s.step === 'start' || s.step === 'mari') G.cast.get('mari').place(...HARBOUR);
    if (s.step === 'stein') { const st = G.village.spots.lawstone; G.cast.get('mari').place(st.x + 1.6, st.z + 1.4, npcFace({ x: st.x + 1.6, z: st.z + 1.4 }, st)); }
    if (s.step === 'start') { await G.ui.lines(C.call); s.step = 'mari'; }
    if (s.step === 'innsjo') inPast(G);
    if (s.step === 'dam') atDam(G);
    // the sign by the dam is a spot only while the quest needs it
    const d = G.evo.damSpot;
    G.village.spots.evo_dam = { id: 'evo_dam', x: d.x, z: d.z, r: 2.6, label: 'Skiltet ved Grunnvatnet' };
  },

  wants: (G, id, s) => (s.step === 'stein' && id === 'lawstone') || (s.step === 'dam' && id === 'evo_dam'),
  label: (G, id, s) => (id === 'lawstone' && s.step === 'stein' ? 'Legg hånda på lovsteinen' : id === 'evo_dam' ? 'Les skiltet' : undefined),

  async interact(G, id, s) {
    const { ui, state } = G;
    if (s.step === 'mari' && id === 'mari') {
      await ui.lines(C.mari1);
      const st = G.village.spots.lawstone, m = { x: st.x + 1.6, z: st.z + 1.4 };
      await ui.fade('', async () => { G.cast.get('mari').place(m.x, m.z, npcFace(m, st)); });
      s.step = 'stein';
      return true;
    }
    if (s.step === 'stein' && (id === 'lawstone' || id === 'mari')) {
      await ui.lines(C.atStone);
      await ui.portal(...C.portal);
      const p = inPast(G); stand(G, p, G.evo.DEEP);
      await ui.lines(C.arrive);
      s.step = 'innsjo';
      return true;
    }
    if (s.step === 'innsjo' && id === 'mari') {
      const { runInnsjo } = await import('../../../ui/nat/evo_innsjo.js');
      const r = await ui.custom(C.innsjo.by, 'innsjo', ctx => runInnsjo({ ...ctx, task: C.innsjo }));
      G.bonus(r.first ? 10 : 5, 'Innsjømodellen');
      await ui.lines(C.afterInnsjo);
      ui.unlock('isolasjon', 'artsdannelse', 'art');
      await ui.ask(C.q_art, 'isolert');
      await ui.portal(...C.portalBack);
      const p = atDam(G); stand(G, p, G.evo.damSpot);
      await ui.lines(C.back);
      s.step = 'dam';
      return true;
    }
    if (s.step === 'dam' && (id === 'evo_dam' || id === 'mari')) {
      await ui.lines(C.dam);
      await ui.ask(C.q_mangfald, 'isolert');
      ui.unlock('biologisk_mangfold');
      const k = await ui.choose(C.stanceQ[0], C.stanceQ[1], C.stanceOptions.du);
      await ui.lines(C.stanceReply[k]);
      s.stance = k;
      state.choices.isolert = `${C.choiceText} ${C.stanceText[k]}`;
      await ui.fade(C.travelHome, async () => {
        home(G);
        const h = HARBOUR; G.player.place(h[0] - 2, h[1] - 3, Math.atan2(-(h[0] - (h[0] - 2)), -(h[1] - (h[1] - 3))));
      });
      delete G.village.spots.evo_dam;
      s.step = 'done';
      G.complete();
      return true;
    }
    return false;
  },

  objective: (G, s) => C.obj['step_' + s.step] ?? '',
  target,
  markers: (G, s) => { const t = target(G, s); return t ? [t] : []; },
  update(G, dt, s) { if (AWAY.includes(s.step)) G.evo.update(dt); },
};
