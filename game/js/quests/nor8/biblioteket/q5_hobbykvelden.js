// Norsk 8. trinn, akt 1, Q5 – Hobbykvelden. Back in the library: plan a two-minute talk about a hobby in
// Scena by the stage (audience, opening, three points, ending, two devices) and take the cue card along;
// then carry a box to the archive and find the unfinished manuscript «Lykta». The act ends with the offer
// to download Skrivemappa.
import C from '../../../../content/nor8/biblioteket/q5_hobbykvelden.js';
import LYKTA from '../../../../content/nor/tekster/nor8_lykta.js';
import { inLib, outside, inside, goOut, door, doorWants, doorLabel, viaDoor, run } from './rom.js';

const IN = ['ragna', 'scene', 'arkiv'];
function setup(G, room, s) {
  const at = room.at, step = s?.step;
  const people = { ragna: step === 'arkiv' ? [...at.arkiv, 5.6, -5] : [...at.ragna, 0, 0] };
  if (step === 'scene' || step === 'arkiv') {
    ['even', 'kaja', 'tiril', 'petter'].forEach((id, i) => { people[id] = [...at.publikum[i], -0.6, -4.8]; });
  }
  inside(G, people);
  room.lykta(false);
}

export default {
  async start(G, s) {
    if (s.step === 'start') { s.step = 'inn'; if (!inLib(G)) await G.ui.lines(C.goIn); }
    if (s.step === 'inn' && inLib(G)) s.step = 'ragna';
    if (inLib(G)) setup(G, G.rooms.bibliotek, s); else outside(G, []);
    if (s.step === 'arkiv') G.carryItem('Kasse med gamle papir', 'box');
  },
  wants: (G, id, s) => doorWants(G, id, s, ['inn', ...IN]) || (inLib(G) && ((id === 'scene' && s.step === 'scene') || (id === 'arkiv' && s.step === 'arkiv'))),
  label: (G, id, s) => (id === 'arkiv' ? 'Bær kassa inn i arkivet' : id === 'scene' ? 'Gå opp på scenen' : doorLabel(G, id, s)),
  async interact(G, id, s) {
    const { ui, state } = G;
    if (await door(G, id, s, { inSteps: ['inn', ...IN], setup: (G, room) => { if (s.step === 'inn') s.step = 'ragna'; setup(G, room, s); } })) return true;
    if (s.step === 'ragna' && id === 'ragna') {
      await ui.lines(C.ragna);
      s.step = 'scene'; setup(G, G.rooms.bibliotek, s);
      return true;
    }
    if (s.step === 'scene' && id === 'ragna') { await ui.say(C.ragnaWaiting); return true; }
    if (s.step === 'scene' && (id === 'scene' || ['even', 'kaja', 'tiril', 'petter'].includes(id))) {
      await ui.lines(C.scene);
      const r = await run(G, 'ragna', 'scena', C.scena);
      const { addCard } = await import('../../../ui/nor/skrivemappa.js');
      addCard(G, 'huskekort', r.card);
      state.choices.hobbykvelden = C.choiceText;
      state.choices.huskekort = `Huskekortet ditt: ${r.card.lines.join(' · ')}`;
      G.bonus(r.first ? 15 : 8, 'Planen for talen');
      ui.unlock('mottaker', 'virkemiddel');
      await ui.lines(C.afterTalk);
      s.step = 'arkiv'; setup(G, G.rooms.bibliotek, s);
      G.carryItem('Kasse med gamle papir', 'box');
      return true;
    }
    if (s.step === 'arkiv' && id === 'ragna') { await ui.say(C.ragnaArkiv); return true; }
    if (s.step === 'arkiv' && id === 'arkiv') {
      await ui.fade(C.arkivFade, async () => { G.carryItem(null); G.rooms.bibliotek.lykta(true); });
      await ui.lines(C.arkiv);
      await run(G, 'forteller', 'leser', { text: LYKTA, mode: 'les', ...C.lykta });
      await ui.lines(C.reveal);
      state.choices.lykta = C.lyktaText;
      await ui.fade(C.endFade, async () => goOut(G, ['ragna', 'tiril', 'kaja']));
      const pick = await ui.choose(C.mappa.speaker, C.mappa.text, C.mappa.options);
      if (pick === 0) { const { exportMappa } = await import('../../../ui/nor/skrivemappa.js'); exportMappa(G); }
      s.step = 'done';
      G.complete();
      return true;
    }
    return false;
  },
  objective: (G, s) => (s.step === 'inn' ? C.obj.step_inn : C.obj['step_' + s.step] ?? ''),
  target: (G, s) => viaDoor(G, s, ['inn', ...IN], ({ ragna: 'ragna', scene: 'scene', arkiv: 'arkiv' })[s.step] ?? null),
  markers(G, s) { const t = this.target(G, s); return t ? [t] : []; },
};
