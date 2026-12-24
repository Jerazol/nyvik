// Naturfag 10. trinn, akt 3, Q3 – Seleksjonsspelet (programming, aim 7). The class takes the bus to
// Storfjellet in early winter (world/evo_world.js: snow on the ridges, brown heath, white hares).
// Vilde shows the hares and her wildlife camera; the pupil completes and runs a block program that
// simulates natural selection (ui/nat/kode.js), changing one setting at a time; then one question,
// one thing the model leaves out (free text with a hint), and what real research has found.
import C from '../../../../content/nat10/evolusjon/q3_seleksjonsspillet.js';
import { writeWithHint } from '../../nat/fritekst.js';
import { npcFace, stand } from './felles.js';
import { HOMES } from '../../../../content/nat10/evolusjon/folk.js';

// only Vilde and Even on the mountain: every person close to the camera costs ~40 draw calls
const PEOPLE = ['vilde', 'ingvild', 'even', 'petter'];
function onMountain(G) {
  const E = G.evo; E.setLook('early');
  const cam = E.cameraSpot, a = E.spots.arrive;
  G.cast.get('vilde').place(cam.x + 1.2, cam.z + 0.8, npcFace({ x: cam.x + 1.2, z: cam.z + 0.8 }, a));
  const ev = { x: cam.x - 0.6, z: cam.z + 1.8 }; G.cast.get('even').place(ev.x, ev.z, npcFace(ev, a));
  for (const id of ['ingvild', 'petter']) G.cast.get(id).show(false);
}
function home(G) {
  G.evo.setLook('today');
  for (const id of PEOPLE) { const h = HOMES[id]; if (h) G.cast.get(id).place(h[0], h[1]); else G.cast.get(id).show(false); }
}

export default {
  async start(G, s) {
    if (s.step === 'start') {
      await G.ui.fade(C.travel, async () => { onMountain(G); stand(G, G.evo.spots.arrive, G.evo.cameraSpot); });
      await G.ui.lines(C.arrive);
      s.step = 'vilde';
    } else if (s.step === 'vilde') onMountain(G);
  },

  update(G, dt, s) { if (s.step === 'vilde') { G.evo.update(dt); G.storfjellet.update?.(dt); } },

  wants: () => false,
  label: (G, id, s) => (s.step === 'vilde' && id === 'vilde' ? 'Snakk med Vilde om harene' : undefined),

  async interact(G, id, s) {
    const { ui, state } = G;
    if (s.step !== 'vilde' || id !== 'vilde') return false;
    await ui.lines(C.vilde1);
    ui.unlock('variasjon', 'tilpasning');
    const { runKode } = await import('../../../ui/nat/kode.js');
    const r = await ui.custom(C.kode.by, 'kode', ctx => runKode({ ...ctx, task: C.kode }));
    G.bonus(r.first ? 12 : 6, 'Programmet');
    ui.unlock('mutasjon', 'simulering', 'modell');
    await ui.ask(C.q_mutasjon, 'seleksjon');
    await writeWithHint(G, C.skriv);
    await ui.lines(C.research);
    const runs = r.runs.map(x => `mutasjonsrate ${Math.round(x.mu * 100)} %, rovdyrsyn ${({ 0.2: 'dårlig', 0.5: 'middels', 0.8: 'skarpt' })[x.vision]}, ${x.gens} generasjoner → ${x.lag} dager for tidlig`).join('; ');
    state.choices.seleksjon = C.choiceText.replace('{runs}', runs);
    await ui.fade(C.travelHome, async () => {
      home(G);
      const d = G.village.spots.bibliotek; G.player.place(d.x + 1.5, d.z - 4, Math.atan2(-(4.3 - d.x), -(39.5 - d.z)));
    });
    s.step = 'done';
    G.complete();
    return true;
  },

  objective: (G, s) => C.obj['step_' + s.step] ?? '',
  target: (G, s) => (s.step === 'vilde' ? 'vilde' : null),
  markers: (G, s) => (s.step === 'vilde' ? ['vilde'] : []),
};
