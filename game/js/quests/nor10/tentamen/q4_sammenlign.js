// Norsk 10. trinn, akt 4, Q4 – To tekster om å stå utenfor. Ánde shows his translation of his grandmother
// Biret's memory in the Skuleavisa office: read it, compare it with «Benken» on a two-circle board, one
// question about the time it tells of, and one open choice about translating.
import C from '../../../../content/nor10/tentamen/q4_sammenlign.js';
import TEXT from '../../../../content/nor/tekster/nor10_tentamen_biret.js';
import { inside, door, doorWants, doorLabel, viaDoor, restore, run } from './rom.js';

const PLAN = { ande: 'skuleavisa' };
const SETUP = {
  skuleavisa: (G, room) => {
    inside(G, 'skuleavisa', { ande: [...room.at.pult2, 1.0, -0.7], even: [...room.at.pult1, -1.0, -0.7], sander: [...room.at.oppslag, 2.2, -5] });
    room.board('Sammenligning', 'Hva er felles? Hva skiller?');
    room.front('Det første ordet', ['Et minne av Biret Sara.', 'Oversatt fra nordsamisk av Ánde, 10. trinn.']);
  },
};

export default {
  async start(G, s) {
    if (s.step === 'start') s.step = 'ande';
    restore(G, s, PLAN, SETUP);
  },
  wants: (G, id, s) => doorWants(G, id, s, PLAN),
  label: doorLabel(PLAN),
  async interact(G, id, s) {
    const { ui, state } = G;
    if (await door(G, id, s, PLAN, SETUP)) return true;
    if (s.step === 'ande' && G.inside() === 'skuleavisa' && (id === 'ande' || id === 'red_pult')) {
      await ui.lines(C.ande);
      await run(G, 'ande', 'leser', { text: TEXT, mode: 'les', ...C.les });
      await ui.lines(C.andeMid);
      const v = await run(G, 'ande', 'venn', C.venn);
      state.results.push({ quest: 'sammenlign', q: 'Sammenligningstavla', firstTry: v.first });
      G.bonus(v.first ? 15 : 8, 'Sammenligningen');
      ui.unlock('sammenligning');
      await ui.ask(C.q_tid, 'sammenlign');
      const o = await run(G, 'ande', 'valg', C.oversett);
      state.choices.oversett = C.oversett.options[o.pick];
      ui.unlock('oversettelse');
      await ui.lines(C.andeDone);
      state.choices.sammenlign = C.choiceText;
      s.step = 'done';
      G.complete();
      return true;
    }
    return false;
  },
  objective: (G, s) => C.obj['step_' + s.step] ?? '',
  target: (G, s) => viaDoor(G, s, PLAN, s.step === 'ande' ? 'ande' : null),
  markers(G, s) { const t = this.target(G, s); return t ? [t] : []; },
};
