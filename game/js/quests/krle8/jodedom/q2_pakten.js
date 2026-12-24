// KRLE 8. trinn, akt III, Q2 – Abraham og pakten. In the school library Ruth tells the stories for the podcast;
// the pupil puts the story cards in order (ui/krle/jodedom_rekke.js – no years). Two questions. Torunn (nn)
// knows the same stories from the Old Testament: Tanakh, and the Abrahamic religions.
import C from '../../../../content/krle8/jodedom/q2_pakten.js';
import { inLibrary, goLibrary, leaveLibrary, record } from '../../krle/felles.js';
import { inTown, hideAll } from './felles.js';

const PLACE = { hedda: 'mic2', ruth: 'mic1', torunn: 'c', tiril: 'b' };
const INSIDE = ['mikrofon', 'torunn'];
const enter = (G, fade) => goLibrary(G, { fade: fade && C.enterFade, board: C.board, place: PLACE });
function target(G, s) {
  if (s.step === 'skole' || (INSIDE.includes(s.step) && !inLibrary(G))) return 'skole';
  return ({ mikrofon: 'kb_mikrofon', torunn: 'torunn' })[s.step] ?? null;
}

export default {
  async start(G, s) {
    if (s.step === 'start') { inTown(G); await G.ui.lines(C.call); s.step = 'skole'; }
    if (INSIDE.includes(s.step) && inLibrary(G)) await enter(G, false);
  },
  wants: (G, id, s) => (id === 'skole' && !inLibrary(G) && (s.step === 'skole' || INSIDE.includes(s.step)))
    || (id === 'kb_utgang' && inLibrary(G)) || (id === 'kb_mikrofon' && s.step === 'mikrofon'),
  label(G, id, s) {
    if (id === 'skole' && !inLibrary(G)) return 'Gå inn på skolebiblioteket';
    if (s.step === 'mikrofon' && (id === 'kb_mikrofon' || id === 'ruth' || id === 'hedda')) return 'Hør Ruth fortelle';
    if (s.step === 'torunn' && id === 'torunn') return 'Snakk med Torunn';
    return undefined;
  },
  async interact(G, id, s) {
    const { ui, state } = G;
    if (id === 'skole' && !inLibrary(G) && (s.step === 'skole' || INSIDE.includes(s.step))) {
      await enter(G, true);
      if (s.step === 'skole') s.step = 'mikrofon';
      return true;
    }
    if (id === 'kb_utgang' && inLibrary(G)) { leaveLibrary(G); return true; }
    if (s.step === 'mikrofon' && ['kb_mikrofon', 'ruth', 'hedda'].includes(id)) {
      const room = G.rooms.skolebibliotek;
      room.onAir?.(true);
      await ui.lines(C.mic);
      const { runRekke } = await import('../../../ui/krle/jodedom_rekke.js');
      const r = await ui.custom('ruth', 'rekke', ctx => runRekke({ ...ctx, task: C.rekke }));
      G.bonus(r?.first ? 10 : 5, 'Fortellingene i rekkefølge');
      await ui.lines(C.afterRekke);
      ui.unlock('abraham', 'pakt', 'moses', 'monoteisme');
      await ui.ask(C.q_monoteisme, 'pakten');
      await ui.ask(C.q_pakt, 'pakten');
      record(G, ...C.clip);
      room.onAir?.(false);
      s.step = 'torunn';
      return true;
    }
    if (s.step === 'torunn' && id === 'torunn') {
      await ui.lines(C.torunn);
      ui.unlock('tanakh', 'torah', 'abrahamittisk');
      await ui.ask(C.q_tanakh, 'pakten');
      await ui.ask(C.q_abrahamittisk, 'pakten');
      await ui.lines(C.outro);
      await ui.fade(C.exitFade, async () => { leaveLibrary(G); hideAll(G, Object.keys(PLACE)); });
      state.choices.pakten = C.choiceText;
      s.step = 'done';
      G.complete();
      return true;
    }
    return false;
  },
  objective(G, s) { if (INSIDE.includes(s.step) && !inLibrary(G)) return C.obj.step_ute; return C.obj['step_' + s.step] ?? ''; },
  target,
  markers(G, s) { const t = target(G, s); return t ? [t] : []; },
};
