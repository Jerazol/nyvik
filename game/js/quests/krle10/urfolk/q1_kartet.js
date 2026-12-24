// KRLE 10. trinn, akt 1, Q1 – Verdenskartet. The second season of Undringspodden starts in the school library:
// Hedda shows a world map with six Indigenous peoples (ui/krle/urfolk_kart.js). The pupil reads every card,
// hears the ILO 169 criteria, writes 3–5 points about one people (free text with a hint, never fails) and
// answers two questions. Ánde says he is not an expert on all Sami – the first podcast clip.
import C from '../../../../content/krle10/urfolk/q1_kartet.js';
import { writeWithHint } from '../../nat/fritekst.js';
import { inLibrary, goLibrary, leaveLibrary, record } from '../../krle/felles.js';
import { inTown } from './felles.js';

const PLACE = { hedda: 'hedda', ande: 'a' };
const enter = (G, fade) => goLibrary(G, { fade: fade && C.enterFade, board: C.board, place: PLACE });
const target = (G, s) => (!inLibrary(G) ? 'skole' : 'hedda');

export default {
  async start(G, s) {
    if (s.step === 'start') { inTown(G); await G.ui.lines(C.call); s.step = 'skole'; }
    if (s.step === 'hedda' && inLibrary(G)) await enter(G, false);
  },

  wants: (G, id, s) => (id === 'skole' && !inLibrary(G)) || (id === 'kb_utgang' && inLibrary(G)) || (id === 'kb_hedda' && s.step === 'hedda'),
  label(G, id, s) {
    if (id === 'skole' && !inLibrary(G)) return 'Gå inn på skolebiblioteket';
    if (s.step === 'hedda' && (id === 'hedda' || id === 'ande' || id === 'kb_hedda')) return 'Snakk med Hedda ved verdenskartet';
    return undefined;
  },

  async interact(G, id, s) {
    const { ui, state } = G;
    if (id === 'skole' && !inLibrary(G)) { await enter(G, true); s.step = 'hedda'; return true; }
    if (id === 'kb_utgang' && inLibrary(G)) { leaveLibrary(G); return true; }
    if (s.step === 'hedda' && (id === 'hedda' || id === 'ande' || id === 'kb_hedda') && inLibrary(G)) {
      await ui.lines(C.hedda);
      const { runKart } = await import('../../../ui/krle/urfolk_kart.js');
      await ui.custom(C.kart.by, 'kart', ctx => runKart({ ...ctx, task: C.kart }));
      G.bonus(8, 'Verdenskartet');
      await ui.lines(C.ilo);
      ui.unlock('urfolk');
      await writeWithHint(G, C.punkter);
      await ui.ask(C.q_urfolk, 'kart');
      await ui.ask(C.q_felles, 'kart');
      await ui.lines(C.outro);
      record(G, ...C.clip);
      state.choices.kart = C.choiceText;
      ui.close();
      for (const k of Object.keys(PLACE)) G.cast.get(k).show(false);
      leaveLibrary(G);
      s.step = 'done';
      G.complete();
      return true;
    }
    return false;
  },

  objective(G, s) {
    if (s.step === 'hedda' && !inLibrary(G)) return C.obj.step_ute;
    return C.obj['step_' + s.step] ?? '';
  },
  target,
  markers(G, s) { return s.step === 'done' ? [] : [target(G, s)]; },
};
