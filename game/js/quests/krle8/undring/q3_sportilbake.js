// KRLE 8. trinn, akt I, Q3 – Spør tilbake. Three classmates in town make sweeping claims (Sander by the
// café, Kaja by the fountain, Petter by the pitch – in any order). For each the pupil picks the question
// that finds a counter-example and the better version of the claim (ui/krle/sokrates.js). In the school
// library Hedda sorts replies into argument, personal attack and power technique, asks one question, and
// the pupil writes when they last changed their mind (never fails; kept for the teacher).
import C from '../../../../content/krle8/undring/q3_sportilbake.js';
import { inLibrary, goLibrary, leaveLibrary, record } from '../../krle/felles.js';
import { near, inTown } from './felles.js';

const WHO = { sander: 'kafe', kaja: 'fountain', petter: 'pitch' };
const INSIDE = ['hedda'];
const BOARD = ['Argument eller angrep?', 'Undringspodden · spør tilbake'];
const enter = (G, fade) => goLibrary(G, { fade: fade && C.enterFade, board: BOARD, place: { hedda: 'hedda' } });
const open = s => Object.keys(WHO).filter(k => !s.done[k]);
function placeClass(G, s) { for (const id of open(s)) near(G, id, WHO[id], 1.6, 0.6); }
function markers(G, s) {
  if (s.step === 'tre') return open(s);
  if (s.step === 'skole' || (INSIDE.includes(s.step) && !inLibrary(G))) return ['skole'];
  if (s.step === 'hedda') return ['hedda'];
  return [];
}

export default {
  async start(G, s) {
    s.done ??= {};
    if (s.step === 'start') { inTown(G); await G.ui.lines(C.call); s.step = 'tre'; }
    if (s.step === 'tre') placeClass(G, s);
    if (inLibrary(G)) await enter(G, false);
  },

  wants: (G, id, s) => (id === 'skole' && !inLibrary(G) && (s.step === 'skole' || INSIDE.includes(s.step)))
    || (id === 'kb_utgang' && inLibrary(G)) || (id === 'kb_hedda' && s.step === 'hedda'),
  label(G, id, s) {
    if (id === 'skole' && !inLibrary(G)) return 'Gå inn på skolebiblioteket';
    if (s.step === 'tre' && WHO[id] && !s.done[id]) return `Spør tilbake (${G.cast.get(id).name})`;
    return undefined;
  },

  async interact(G, id, s) {
    const { ui, state } = G;
    if (id === 'skole' && !inLibrary(G) && (s.step === 'skole' || INSIDE.includes(s.step))) {
      await enter(G, true);
      if (s.step === 'skole') s.step = 'hedda';
      return true;
    }
    if (id === 'kb_utgang' && inLibrary(G)) { leaveLibrary(G); return true; }
    if (s.step === 'tre' && WHO[id] && !s.done[id]) {
      await ui.lines(C[id + '1']);
      const { runSokrates } = await import('../../../ui/krle/sokrates.js');
      const r = await ui.custom(C[id].by, 'sokrates', ctx => runSokrates({ ...ctx, task: C[id] }));
      G.bonus(r.first ? 10 : 5, `${G.cast.get(id).name}s påstand`);
      record(G, ...C.clips[id]);
      s.done[id] = true;
      if (Object.keys(s.done).length === 1) ui.unlock('motargument', 'argument');
      if (!open(s).length) { ui.unlock('kritisk_tenkning'); s.step = 'skole'; }
      return true;
    }
    if (s.step === 'hedda' && (id === 'hedda' || id === 'kb_hedda')) {
      await ui.lines(C.hedda);
      const first = await ui.sort(C.sort, 'spor');
      G.bonus(first ? 10 : 5, 'Argument eller angrep');
      ui.unlock('personangrep', 'hersketeknikk');
      await ui.ask(C.q_angrep, 'spor');
      const w = C.skriv;
      await ui.write(w.by, w.prompt, w.min, w.key);
      await ui.say(w.by, w.thanks);
      state.choices.spor = C.choiceText;
      for (const k of Object.keys(WHO)) G.cast.get(k).show(false);
      await ui.fade(C.exitFade, async () => leaveLibrary(G));
      s.step = 'done';
      G.complete();
      return true;
    }
    return false;
  },

  objective(G, s) {
    if (INSIDE.includes(s.step) && !inLibrary(G)) return C.obj.step_ute;
    if (s.step === 'tre') return open(s).map(k => C.obj['step_' + k]).join(' ');
    return C.obj['step_' + s.step] ?? '';
  },
  target: (G, s) => markers(G, s)[0] ?? null,
  markers,
};
