// Naturfag 10. trinn, akt 1, Q2 – Stjernestøv. Still on Storfjellet at night: Kaja has found the Ring
// Nebula; Kristian lets the pupil build a star from a gas cloud, see it age and explode as a supernova
// and gather the dust into a new Earth (ui/nat/jorda_stov.js). Element cards (C, O, Fe), a sort (Big Bang
// or stars), one question from Kristian and one from Ingvild. Then the bus back to town (day again).
import C from '../../../../content/nat10/jorda/q2_stjernestov.js';
import { onMountain, inTown, face } from './felles.js';

// Kaja moves from the balloon table to the telescope
function placeKaja(G) {
  const t = G.jorda.spots.telescope, p = { x: t.x - 0.9, z: t.z + 1.1 };
  G.cast.get('kaja').place(p.x, p.z, face(p, t));
}

export default {
  async start(G, s) {
    if (s.step === 'start') s.step = 'kaja';
    onMountain(G);
    placeKaja(G);
  },

  wants: () => false,
  label: (G, id, s) => (s.step === 'kaja' && id === 'kaja' ? 'Se i teleskopet med Kaja' : undefined),

  async interact(G, id, s) {
    const { ui, state } = G;
    if (s.step !== 'kaja') return false;
    if (id === 'kristian') { await ui.say(C.waiting); return true; }
    if (id !== 'kaja') return false;
    await ui.lines(C.kaja1);
    const { runStov } = await import('../../../ui/nat/jorda_stov.js');
    const r = await ui.custom(C.stov.by, 'stov', ctx => runStov({ ...ctx, task: C.stov }));
    G.bonus(r.first ? 10 : 5, 'Stjernestøv');
    ui.unlock('stjerne', 'supernova', 'grunnstoff');
    await ui.lines(C.cards);
    ui.toast(C.cardToast);
    state.choices.grunnstoffkort = C.cardToast.replace('🃏 ', '');
    await ui.sort(C.sort_grunnstoff, 'stov');
    await ui.ask(C.q_jern, 'stov');
    await ui.lines(C.ingvild1);
    await ui.ask(C.q_spesiell, 'stov');
    await ui.lines(C.outro);
    await ui.fade(C.homeFade, async () => {
      inTown(G);
      G.player.place(0.5, 9.5, Math.atan2(0.5, 9.5));
    });
    state.choices.stov = C.choiceText;
    s.step = 'done';
    G.complete();
    return true;
  },

  objective: (G, s) => C.obj['step_' + s.step] ?? '',
  target: (G, s) => (s.step === 'kaja' ? 'kaja' : null),
  markers: (G, s) => (s.step === 'kaja' ? ['kaja'] : []),
};
