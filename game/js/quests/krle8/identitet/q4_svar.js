// KRLE 8. trinn, akt II, Q4 – Fire svar. The podcast: the same two questions to four people, in any order –
// Torunn (Christian, in her living room: the shared home room with the «torunn» props), Karin (humanist, in
// her garden), Yasmin (Muslim, at the pharmacy) and Sander (unsure, at the football pitch). Each speaks for
// themselves. The pupil picks one follow-up question per interview: open questions get fuller answers, leading
// ones a polite correction (never a penalty; the count of open ones is in the summary). Then, in the school
// library, the pupil sorts statements into inside and outside perspectives and answers two questions.
import C from '../../../../content/krle8/identitet/q4_svar.js';
import { inLibrary, goLibrary, leaveLibrary, goHome, leaveHome, record } from '../../krle/felles.js';
import { inTown, near, placeAt } from './felles.js';

const WHO = ['torunn', 'karin', 'yasmin', 'sander'];
const INSIDE = ['hedda'];
const BOARD = ['Innenfra eller utenfra?', 'Undringspodden · episode 2'];
const inHome = G => G.inside() === 'heim';
const open = s => WHO.filter(k => !s.done[k]);
const strip = t => t.replace(/[⟨⟩]/g, '');

function placeAll(G, s) {
  const a = G.ident.at;
  if (!s.done.karin) placeAt(G, 'karin', a.karin, a.hage);
  if (!s.done.yasmin) placeAt(G, 'yasmin', a.yasmin, a.apotek);
  if (!s.done.sander) near(G, 'sander', 'pitch', 1.6, 0.8);
}
const enterHome = (G, fade) => goHome(G, 'torunn', { fade: fade && C.enterTorunn, place: { torunn: 'host' } });
function outside(G) { const d = G.ident.at.hus_torunn; return { x: d.x, z: d.z, yaw: Math.atan2(-(d.x - 30), -(d.z + 1)) }; }
const enterLib = (G, fade) => goLibrary(G, { fade: fade && C.enterFade, board: BOARD, place: { hedda: 'mic2' } });

function markers(G, s) {
  if (s.step === 'intervju') {
    if (inHome(G)) return s.done.torunn ? ['hj_utgang'] : ['torunn'];
    return open(s).map(k => (k === 'torunn' ? 'hus_torunn' : k));
  }
  if (s.step === 'skole' || (INSIDE.includes(s.step) && !inLibrary(G))) return ['skole'];
  if (s.step === 'hedda') return ['hedda'];
  return [];
}

async function interview(G, id, s) {
  const { ui } = G, P = C.people[id];
  await ui.lines(P.intro);
  await ui.say('du', C.q1);
  await ui.lines(P.meaning);
  const k = await ui.choose('du', C.followPrompt, P.follow.map(f => f.q));
  const f = P.follow[k];
  await ui.say('du', f.q);
  await ui.lines(f.a);
  if (f.open) { s.open = (s.open ?? 0) + 1; G.bonus(5, C.goodFollow); }
  await ui.say('du', C.q2);
  await ui.lines(P.death);
  await ui.lines(P.diverse);
  record(G, ...P.clip);
  s.done[id] = true;
  ui.unlock(...{ torunn: ['religion'], karin: ['livssyn', 'humanisme'], yasmin: [], sander: [] }[id]);
  if (!open(s).length) { await ui.lines(C.allDone); s.step = 'skole'; }
}

export default {
  async start(G, s) {
    s.done ??= {};
    if (s.step === 'start') { inTown(G); await G.ui.lines(C.call); s.step = 'intervju'; }
    if (s.step === 'intervju') placeAll(G, s);
    if (inHome(G)) await enterHome(G, false);
    if (inLibrary(G)) await enterLib(G, false);
  },

  wants: (G, id, s) => (s.step === 'intervju' && ((id === 'hus_torunn' && !s.done.torunn && !inHome(G)) || (id === 'hj_utgang' && inHome(G))))
    || (id === 'skole' && !inLibrary(G) && (s.step === 'skole' || INSIDE.includes(s.step)))
    || (id === 'kb_utgang' && inLibrary(G)) || (id === 'kb_mikrofon' && s.step === 'hedda'),
  label(G, id, s) {
    if (id === 'hus_torunn' && s.step === 'intervju') return 'Bank på hos Torunn';
    if (id === 'skole' && !inLibrary(G)) return 'Gå inn på skolebiblioteket';
    if (s.step === 'intervju' && WHO.includes(id) && !s.done[id]) return `Intervju ${G.cast.get(id).name}`;
    return undefined;
  },

  async interact(G, id, s) {
    const { ui, state } = G;
    if (s.step === 'intervju') {
      if (id === 'hus_torunn' && !inHome(G) && !s.done.torunn) { await enterHome(G, true); return true; }
      if (id === 'hj_utgang' && inHome(G)) { await ui.fade(C.leaveTorunn, async () => leaveHome(G, outside(G))); return true; }
      if (WHO.includes(id) && !s.done[id]) {
        await interview(G, id, s);
        ui.close();
        if (id === 'torunn') await ui.fade(C.leaveTorunn, async () => leaveHome(G, outside(G)));
        else G.cast.get(id).show(id === 'sander' ? false : true);
        return true;
      }
    }
    if (id === 'skole' && !inLibrary(G) && (s.step === 'skole' || INSIDE.includes(s.step))) {
      await enterLib(G, true);
      if (s.step === 'skole') s.step = 'hedda';
      return true;
    }
    if (id === 'kb_utgang' && inLibrary(G)) { leaveLibrary(G); return true; }
    if (s.step === 'hedda' && (id === 'hedda' || id === 'kb_mikrofon')) {
      await ui.lines(C.hedda);
      const sort = { ...C.sort, items: C.sort.items.map(([t, c]) => [strip(t), c]) };
      const first = await ui.sort(sort, 'svar');
      G.bonus(first ? 10 : 5, 'Innenfra og utenfra');
      ui.unlock('innenfra', 'utenfra');
      await ui.ask(C.q_perspektiv, 'svar');
      await ui.ask(C.q_ulike, 'svar');
      await ui.lines(C.heddaEnd);
      state.choices.svar = C.choiceText.replace('{n}', s.open ?? 0);
      for (const k of WHO) G.cast.get(k).show(false);
      await ui.fade(C.exitFade, async () => leaveLibrary(G));
      s.step = 'done';
      G.complete();
      return true;
    }
    return false;
  },

  objective(G, s) {
    if (s.step === 'intervju') return C.obj.step_intervju.replace('{left}', open(s).map(k => C.names[k]).join(', '));
    if (INSIDE.includes(s.step) && !inLibrary(G)) return C.obj.step_ute;
    return C.obj['step_' + s.step] ?? '';
  },
  target: (G, s) => markers(G, s)[0] ?? null,
  markers,
};
