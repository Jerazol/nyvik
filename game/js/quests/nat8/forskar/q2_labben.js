// Naturfag 8. trinn, akt 2, Q2 – Labben. A safety round in the naturfag room (world/nat_rooms.js, with
// this act's props added at runtime, see rom.js): find six hazards Ingvild has set up (she gives a hint
// and markers if asked), match hazard pictograms to bottles at the shelf, choose protective equipment
// by the goggles, and fill in the risk form at the teacher's bench (ui/nat/risiko.js). Then out again.
import C from '../../../../content/nat8/forskar/q2_labben.js';
import { inRoom, atSchool, hide, placeIn, goIn as enter, goOut, hazardProps, fixHazard, removeHazards, HAZARDS } from './rom.js';

const ROOM = 'naturfagrom';
const INSIDE = ['farer', 'hylla', 'utstyr', 'risiko'];
const IDS = Object.keys(HAZARDS);
const isIn = G => inRoom(G, ROOM);
const nFound = s => IDS.filter(id => s.found?.[id]).length;

function setup(G, s, room) {
  hazardProps(G);
  for (const id of IDS) if (s.found[id]) fixHazard(G, id);
  const at = room.at;
  placeIn(G, ROOM, { ingvild: [...at.ingvild, 0, 2], kaja: [...at.kaja, -3.4, -0.6], tiril: [-2.6, 2.9, -2.6, 1.85], sander: [2.9, 2.9, 2.9, 1.8] });
  room.board?.('Tryggleik på labben', 'Seks farar · farepiktogram · verneutstyr · risiko');
}
const goIn = (G, s, fade) => enter(G, ROOM, { fade: fade && C.enterFade, then: room => setup(G, s, room) });
const leave = G => { goOut(G); hide(G, ['tiril', 'sander', 'kaja', 'ingvild']); removeHazards(G); };

const target = (G, s) => {
  if (s.step === 'skole' || (INSIDE.includes(s.step) && !isIn(G))) return 'skole';
  if (s.step === 'farer') return s.hint ? IDS.find(id => !s.found?.[id]) : 'ingvild';
  return ({ hylla: 'hylla', utstyr: 'briller', risiko: 'benk' })[s.step] ?? null;
};

export default {
  async start(G, s) {
    s.found ??= {};
    if (s.step === 'start') { atSchool(G, ['ingvild', 'kaja']); await G.ui.lines(C.call); s.step = 'skole'; }
    if (s.step === 'skole') atSchool(G, ['ingvild', 'kaja']);
    if (INSIDE.includes(s.step)) await goIn(G, s, false);      // a saved game continues in the room
  },

  wants: (G, id, s) => (id === 'skole' && s.step !== 'done' && !isIn(G))
    || (isIn(G) && (id === 'nr_utgang' || (s.step === 'farer' && IDS.includes(id) && !s.found[id])
      || (id === 'hylla' && s.step === 'hylla') || (id === 'briller' && s.step === 'utstyr') || (id === 'benk' && s.step === 'risiko'))),
  label: (G, id, s) => (id === 'skole' && !isIn(G) ? 'Gå inn på naturfagrommet'
    : IDS.includes(id) ? C.hazards[id].label : id === 'briller' && s.step === 'utstyr' ? 'Velg verneutstyr' : id === 'benk' && s.step === 'risiko' ? 'Fyll ut risikoskjemaet' : undefined),

  async interact(G, id, s) {
    const { ui, state } = G;
    if (id === 'skole' && !isIn(G) && (s.step === 'skole' || INSIDE.includes(s.step))) {
      await goIn(G, s, true);
      if (s.step === 'skole') { await ui.lines(C.labIntro); s.step = 'farer'; }
      return true;
    }
    if (id === 'nr_utgang' && isIn(G)) { goOut(G, ['ingvild', 'kaja']); return true; }
    if (s.step === 'farer') {
      if (id === 'ingvild') {
        if (!s.hint) { await ui.lines(C.hint); s.hint = true; }
        else await ui.say(C.hunting[0], C.hunting[1].replace('{n}', nFound(s)));
        return true;
      }
      if (!IDS.includes(id) || s.found[id]) return false;
      await ui.lines(C.hazards[id].lines);
      fixHazard(G, id); s.found[id] = 1;
      ui.toast('⚠️ ' + C.found.replace('{n}', nFound(s)));
      if (nFound(s) === IDS.length) { G.bonus(s.hint ? 5 : 15, s.hint ? 'Alle farene' : 'Alle farene – uten hint'); await ui.lines(C.allFound); s.step = 'hylla'; }
      return true;
    }
    if (s.step === 'hylla') {
      if (id === 'ingvild') { await ui.say(C.shelfWaiting); return true; }
      if (id !== 'hylla') return false;
      await ui.lines(C.shelf);
      const { runPiktogram } = await import('../../../ui/nat/forskar_lab.js');
      const r = await ui.custom(C.piktogram.by, 'piktogram', ctx => runPiktogram({ ...ctx, task: C.piktogram }));
      G.bonus(r.first ? 10 : 5, 'Farepiktogrammene');
      ui.unlock('farepiktogram');
      await ui.ask(C.q_symbol, 'labben');
      await ui.lines(C.toGear);
      s.step = 'utstyr';
      return true;
    }
    if (s.step === 'utstyr') {
      if (id === 'ingvild') { await ui.say(C.gearWaiting); return true; }
      if (id !== 'briller') return false;
      const { runUtstyr } = await import('../../../ui/nat/forskar_lab.js');
      const r = await ui.custom(C.utstyr.by, 'utstyr', ctx => runUtstyr({ ...ctx, task: C.utstyr }));
      G.bonus(r.first ? 10 : 5, 'Verneutstyret');
      ui.toast('🥽 Vernebriller, labfrakk og hansker på');
      ui.unlock('verneutstyr');
      await ui.lines(C.toForm);
      s.step = 'risiko';
      return true;
    }
    if (s.step === 'risiko' && (id === 'benk' || id === 'ingvild')) {
      const { runRisiko } = await import('../../../ui/nat/risiko.js');
      const r = await ui.custom(C.risiko.by, 'risiko', ctx => runRisiko({ ...ctx, task: C.risiko }));
      G.bonus(r.first ? 10 : 5, 'Risikoskjemaet');
      state.choices.risiko = r.summary;
      ui.unlock('risikovurdering');
      await ui.ask(C.q_auge, 'labben');
      await ui.lines(C.outro);
      state.choices.labben = C.choiceText;
      await ui.fade(C.exitFade, async () => leave(G));
      s.step = 'done';
      G.complete();
      return true;
    }
    return false;
  },

  objective: (G, s) => (INSIDE.includes(s.step) && !isIn(G) ? C.obj.step_ute : (C.obj['step_' + s.step] ?? '').replace('{n}', nFound(s))),
  target,
  markers(G, s) {
    if (s.step === 'farer') return s.hint ? IDS.filter(id => !s.found[id]) : [];
    const t = target(G, s); return t ? [t] : [];
  },
};
