// Naturfag 8. trinn, akt 2, Q6 – Forskarmessa. In the school hall (world/forskar_rooms.js): build the
// poster from the pupil's own experiment in q5 (ui/nat/forskar_plakat.js) – it is then drawn on the stand –
// answer two questions from the audience, give «two stars and a wish» on Tiril's poster, and hear why
// researchers check and repeat each other's work. The poster and the feedback go to the summary.
import C from '../../../../content/nat8/forskar/q6_messa.js';
import Q5 from '../../../../content/nat8/forskar/q5_forsok.js';
import { inRoom, atSchool, hide, placeIn, goIn as enter, goOut } from './rom.js';

const ROOM = 'aula';
const INSIDE = ['plakat', 'tiril', 'ingvild'];
const PEOPLE = ['ingvild', 'tiril', 'kaja', 'even', 'petter'];
const isIn = G => inRoom(G, ROOM);

// the poster's content, from the pupil's own experiment (q5)
function posterTask(G) {
  const q5 = G.state.q.forsok ?? {}, res = q5.result ?? { exp: 'papir', hypo: 0, avgs: [['Papir A (tynt)', 38], ['Papir B (tykt)', 52], ['Papir C (middels)', 45]] };
  const E = Q5.experiments[res.exp];
  return {
    ...C.plakat, question: E.question, hypo: E.plan.hypos[res.hypo], avgs: res.avgs, unit: E.run.y,
    conclusion: q5.conclusion || Q5.judge.options[res.judge ?? 0],
    method: `${E.run.conds.map(c => c[0]).join(', ')}: ${E.run.trials} forsøk i hver gruppe, gjennomsnittet i diagrammet.`,
    errors: 'Målingene varierer litt fra gang til gang, og vi gjorde bare tre forsøk i hver gruppe.',
  };
}
async function drawMine(G, poster) {
  const { drawPoster } = await import('../../../ui/nat/forskar_plakat.js');
  G.rooms[ROOM].poster('min', (ctx, w, h) => drawPoster(ctx, w, h, poster));
}
function setup(G, s, room) {
  const at = room.at, spots = {};
  for (const id of PEOPLE) spots[id] = [...at[id], id === 'tiril' ? 5.2 : 0, id === 'tiril' ? 2.4 : -3.2];
  placeIn(G, ROOM, spots);
  if (s.poster) drawMine(G, s.poster);
}
const goIn = (G, s, fade) => enter(G, ROOM, { fade: fade && C.enterFade, then: room => setup(G, s, room) });
const target = (G, s) => {
  if (s.step === 'skole' || (INSIDE.includes(s.step) && !isIn(G))) return 'skole';
  return ({ plakat: 'min_plakat', tiril: 'tiril', ingvild: 'ingvild' })[s.step] ?? null;
};

export default {
  async start(G, s) {
    if (s.step === 'start') {
      hide(G, ['even', 'petter']);
      atSchool(G, ['ingvild']);
      await G.ui.lines(C.call);
      s.step = 'skole';
    }
    if (s.step === 'skole') atSchool(G, ['ingvild']);
    if (INSIDE.includes(s.step)) await goIn(G, s, false);
  },

  wants: (G, id, s) => (id === 'skole' && s.step !== 'done' && !isIn(G))
    || (isIn(G) && (id === 'aula_utgang' || (id === 'min_plakat' && s.step === 'plakat') || (id === 'tiril_plakat' && s.step === 'tiril'))),
  label: (G, id, s) => (id === 'skole' && !isIn(G) ? 'Gå til forskermessa i aulaen' : id === 'min_plakat' ? 'Lag plakaten din' : id === 'tiril_plakat' ? 'Se på plakaten til Tiril' : undefined),

  async interact(G, id, s) {
    const { ui, state } = G;
    if (id === 'skole' && !isIn(G) && (s.step === 'skole' || INSIDE.includes(s.step))) {
      await goIn(G, s, true);
      if (s.step === 'skole') { await ui.lines(C.intro); s.step = 'plakat'; }
      return true;
    }
    if (id === 'aula_utgang' && isIn(G)) { goOut(G, ['ingvild']); return true; }
    if (s.step === 'plakat') {
      if (id === 'ingvild') { await ui.say(C.posterWaiting); return true; }
      if (id !== 'min_plakat') return false;
      const { runPlakat } = await import('../../../ui/nat/forskar_plakat.js');
      const task = posterTask(G);
      const r = await ui.custom(task.by, 'plakat', ctx => runPlakat({ ...ctx, task }));
      G.bonus(r.first ? 10 : 5, 'Plakaten');
      s.poster = r.poster;
      await drawMine(G, r.poster);
      const p = r.poster;
      state.texts[C.posterKey] = `${p.title}\nProblemstilling: ${p.question}\nHypotese: ${p.hypo}\nResultater (gjennomsnitt): ${p.avgs.map(([l, v]) => `${l} ${String(v).replace('.', ',')}`).join(', ')}\nKonklusjon: ${p.conclusion}`;
      await ui.lines(C.visitors);
      await ui.ask(C.q_tre, 'messa');
      await ui.ask(C.q_likt, 'messa');
      await ui.lines(C.kaja);
      await ui.lines(C.toTiril);
      s.step = 'tiril';
      return true;
    }
    if (s.step === 'tiril') {
      if (id === 'ingvild') { await ui.say(C.tirilWaiting); return true; }
      if (id !== 'tiril' && id !== 'tiril_plakat') return false;
      await ui.lines(C.tiril);
      const { runTilbakemelding } = await import('../../../ui/nat/forskar_plakat.js');
      const r = await ui.custom(C.feedback.by, 'tilbakemelding', ctx => runTilbakemelding({ ...ctx, task: C.feedback }));
      G.bonus(r.first ? 10 : 5, 'Tilbakemeldingen');
      state.texts[C.feedbackKey] = r.text;
      await ui.lines(C.tirilAfter);
      s.step = 'ingvild';
      return true;
    }
    if (s.step === 'ingvild' && id === 'ingvild') {
      await ui.lines(C.ending);
      ui.unlock('fagfellevurdering');
      await ui.ask(C.q_gjenta, 'messa');
      await ui.lines(C.outro);
      await ui.fade(C.exitFade, async () => { goOut(G); hide(G, PEOPLE); });
      s.step = 'done';
      G.complete();
      return true;
    }
    return false;
  },

  objective: (G, s) => (INSIDE.includes(s.step) && !isIn(G) ? C.obj.step_ute : C.obj['step_' + s.step] ?? ''),
  target,
  markers(G, s) { const t = target(G, s); return t ? [t] : []; },
};
