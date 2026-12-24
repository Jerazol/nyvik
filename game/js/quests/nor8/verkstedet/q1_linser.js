// Norsk 8. trinn, akt 3, Q1 – Fire linser. Outside the library Tiril and Even; in the workshop Ragna explains
// the four narrative modes as lenses; the manuscript «Lykta» opens into a story world (room «fortelling»)
// where the pupil uses each lens on the same scene, sorts twelve sentences and meets the girl with the lantern.
import C from '../../../../content/nor8/verkstedet/q1_linser.js';
import { inV, inF, outside, inside, workshopPeople, goIn, door, doorWants, doorLabel, viaDoor } from './rom.js';

const IN = ['inn', 'ragna', 'manus'];
const LENS = ['handling', 'tanke', 'replikk', 'skildring'];
const setup = (G, room) => workshopPeople(G, room, 'linser');
function world(G, s) {
  const room = G.rooms.fortelling;
  inside(G, { jenta: [...room.at.jenta, 1.5, -6] }, 'fortelling');
  s.lenses ??= [];
  for (const id of LENS) room.lens(id, !s.lenses.includes(id));
}
async function intoWorld(G, s) {
  await G.ui.fade(C.manusFade, async () => { await G.enterInterior('fortelling'); world(G, s); });
}

export default {
  async start(G, s) {
    if (s.step === 'start') {
      const { ensureHovedmal } = await import('../../../ui/nor/hovedmal.js');
      outside(G, ['tiril', 'even']);
      await G.ui.lines(C.intro);
      await ensureHovedmal(G);
      s.step = 'inn';
    }
    if (inV(G)) { if (s.step === 'inn') s.step = 'ragna'; setup(G, G.rooms.verksted); }
    else if (inF(G)) world(G, s);
    else outside(G, s.step === 'inn' ? ['tiril', 'even'] : []);
  },
  wants: (G, id, s) => doorWants(G, id, s, IN)
    || (inV(G) && id === 'v_manus' && s.step === 'manus')
    || (inF(G) && ((id.startsWith('linse_') && s.step === 'linser') || id === 'ut_fortelling')),
  label: (G, id, s) => (id === 'v_manus' ? 'Åpne manuset «Lykta»' : doorLabel(G, id, s)),

  async interact(G, id, s) {
    const { ui, state } = G;
    if (s.step === 'inn' && (id === 'tiril' || id === 'even')) { await ui.say(['tiril', 'Kom, vi går inn bakdøra!']); return true; }
    if (await door(G, id, s, { inSteps: IN, setup: (G, room) => { if (s.step === 'inn') s.step = 'ragna'; setup(G, room); }, canLeave: !['manus'].includes(s.step) })) return true;
    if (s.step === 'ragna' && id === 'ragna') { await ui.lines(C.ragna); s.step = 'manus'; return true; }
    if (s.step === 'manus' && id === 'ragna') { await ui.say(C.ragnaWaiting); return true; }
    if (s.step === 'manus' && id === 'v_manus') {
      s.step = 'linser'; s.lenses = [];
      await intoWorld(G, s);
      await ui.lines(C.inWorld);
      return true;
    }
    if (s.step === 'linser' && id.startsWith('linse_')) {
      const lens = id.slice(6);
      if (s.lenses.includes(lens)) { await ui.say(['forteller', C.lensDone]); return true; }
      await ui.lines(C.lenses[lens].lines);
      s.lenses.push(lens); G.rooms.fortelling.lens(lens, false);
      if (s.lenses.length === LENS.length) {
        await ui.lines(C.allLenses);
        const first = await ui.sort(C.sort, 'linser');
        G.bonus(first ? 10 : 4, 'Fire fortellermåter');
        await ui.ask(C.q_tanke, 'linser');
        ui.unlock('fortellermate', 'handlingsreferat', 'tankereferat', 'replikk', 'skildring');
        s.step = 'jenta';
      }
      G.save();
      return true;
    }
    if (s.step === 'jenta' && id === 'jenta') {
      await ui.lines(C.jenta);
      await ui.ask(C.q_skildring, 'linser');
      ui.unlock('sanseinntrykk');
      s.step = 'ut';
      return true;
    }
    if (inF(G) && id === 'ut_fortelling') {
      if (s.step !== 'ut') { await ui.say(['forteller', s.step === 'jenta' ? 'Snakk med jenta før du legger fra deg manuset.' : 'Prøv alle fire linsene først.']); return true; }
      await ui.fade(C.outFade, async () => { setup(G, await G.enterInterior('verksted')); });
      await ui.lines(C.outro);
      state.choices.linser = C.choiceText;
      s.step = 'done';
      G.complete();
      return true;
    }
    return false;
  },
  objective: (G, s) => C.obj['step_' + s.step] ?? '',
  target(G, s) {
    if (s.step === 'inn') return 'bibliotek';
    if (s.step === 'linser') { const next = LENS.find(l => !s.lenses?.includes(l)); return next ? 'linse_' + next : null; }
    return viaDoor(G, s, IN, { ragna: 'ragna', manus: 'v_manus', jenta: 'jenta', ut: 'ut_fortelling' }[s.step] ?? null);
  },
  markers(G, s) { const t = this.target(G, s); return t ? [t] : []; },
};
