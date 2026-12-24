// Norsk 8. trinn, akt 1, Q4 – Riktig verktøy. Out at the bokbuss: four texts from the returns box (a
// timetable, a recipe, a story, a textbook page) – pick a way of reading for each given why you read it;
// then three sentences for Petter on how you read different texts, and why a story is read differently.
import C from '../../../../content/nor8/biblioteket/q4_verktoy.js';
import KASSA from '../../../../content/nor/tekster/nor8_kassa.js';
import { inLib, only, run } from './rom.js';
import { BUS } from '../../../world/nor_by.js';

function atBus(G) {
  only(G, ['sander', 'petter']);
  const b = G.village.spots.bokbuss; if (!b) return;
  const fx = Math.sin(BUS.ry), fz = Math.cos(BUS.ry);
  const face = (x, z) => Math.atan2(b.x - x, b.z - z) + Math.PI;
  const p1 = [b.x + fx * 1.0, b.z + fz * 1.0], p2 = [b.x - fx * 0.6 + 0.4, b.z - fz * 0.6 - 0.4];
  G.cast.get('sander').place(p1[0], p1[1], face(...p1) + Math.PI);
  G.cast.get('petter').place(p2[0], p2[1], face(...p2) + Math.PI);
}

export default {
  async start(G, s) {
    if (s.step === 'start') s.step = inLib(G) ? 'ut' : 'sander';
    if (s.step === 'ut' && !inLib(G)) s.step = 'sander';
    if (s.step === 'ut') await G.ui.lines(C.goOut);
    atBus(G);
  },
  wants: (G, id, s) => (id === 'ut_bibliotek' && inLib(G)) || (id === 'bokbuss' && ['sander', 'petter'].includes(s.step) && !inLib(G)),
  label: (G, id) => (id === 'bokbuss' ? 'Bokbussen' : undefined),
  async interact(G, id, s) {
    const { ui, state } = G;
    if (id === 'ut_bibliotek' && inLib(G)) {
      await ui.fade('Du går ut av biblioteket …', async () => {
        const d = G.village.spots.bibliotek;
        G.exitInterior({ x: d.x, z: d.z, yaw: Math.atan2(-(d.x + 5), -(d.z - 22)) + Math.PI }); atBus(G);
      });
      if (s.step === 'ut') s.step = 'sander';
      return true;
    }
    if (id === 'bibliotek') return false;
    if (s.step === 'sander' && (id === 'sander' || id === 'petter' || id === 'bokbuss')) {
      await ui.lines(C.sander);
      const r = await run(G, C.maate.by, 'lesemaate', C.maate, { texts: KASSA });
      G.bonus(r.first ? 15 : 8, 'Riktig lesemåte');
      ui.unlock('skumlesing', 'leteslesing', 'naerlesing');
      await ui.lines(C.sanderDone);
      s.step = 'petter';
      return true;
    }
    if (s.step === 'petter' && id === 'sander') { await ui.say(['sander', 'Petter venter på de tre setningene dine.']); return true; }
    if (s.step === 'petter' && (id === 'petter' || id === 'bokbuss')) {
      await ui.lines(C.petter);
      const { getHovedmal } = await import('../../../ui/nor/hovedmal.js');
      const r = await run(G, 'petter', 'verksted', { ...C.verksted, standard: getHovedmal() });
      const { addToMappa } = await import('../../../ui/nor/skrivemappa.js');
      addToMappa(G, 'lesemaater', { title: 'Slik leser jeg ulike tekster', prompt: C.verksted.prompt, text: r.text, checks: r.checks, ticks: r.ticks });
      G.bonus(r.allOk ? 15 : 8, 'Tre setninger om lesing');
      await ui.ask(C.q_hvorfor, 'verktoy');
      await ui.lines(C.outro);
      state.choices.verktoy = C.choiceText;
      s.step = 'done';
      G.complete();
      return true;
    }
    return false;
  },
  objective: (G, s) => C.obj['step_' + s.step] ?? '',
  target: (G, s) => (s.step === 'ut' || inLib(G) ? 'ut_bibliotek' : s.step === 'sander' ? 'sander' : s.step === 'petter' ? 'petter' : null),
  markers(G, s) { const t = this.target(G, s); return t ? [t] : []; },
};
