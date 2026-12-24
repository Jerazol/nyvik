// KRLE 8. trinn, akt I, Q4 – Rettssaken mot Sokrates. Through the law stone to the agora in 399 BCE: the
// charges and Socrates' defence in the court, a sample of the jury's ballots counted (ui/tally.js), the
// real totals told by the narrator. At the prison Kriton offers escape; both sides are heard, the pupil
// says what they think and gives a reason. The death is told, not shown. Back in the school library: a
// philosophical conversation in the circle, then the text of the first podcast episode (free text with a
// concept hint), saved in the phone's «Opptak» app.
import C from '../../../../content/krle8/undring/q4_rettssaken.js';
import { writeWithHint } from '../../nat/fritekst.js';
import { inLibrary, goLibrary, leaveLibrary, episode } from '../../krle/felles.js';
import { inTown, inAthensWith, arriveAthens, arriveNyvik, inAthens, SCENES } from './felles.js';

const INSIDE = ['ring'];
const RING = { hedda: 'ring0', sander: 'ring2', kaja: 'ring4', petter: 'ring6' };
const enter = (G, fade) => goLibrary(G, { fade: fade && C.enterFade, board: C.board, place: RING });
function athens(G, s) { inAthensWith(G, s.step === 'fengsel' ? SCENES.fengsel : SCENES.rettssak); if (!inAthens(G)) arriveAthens(G); }
function target(G, s) {
  if (s.step === 'skole' || (INSIDE.includes(s.step) && !inLibrary(G))) return 'skole';
  if (s.step === 'stein' && inLibrary(G)) return 'kb_utgang';
  return ({ stein: 'lawstone', domstol: 'athen_domstol', fengsel: 'athen_fengsel', ring: 'kb_ring' })[s.step] ?? null;
}

export default {
  async start(G, s) {
    if (s.step === 'start') { inTown(G); await G.ui.lines(C.call); s.step = 'stein'; }
    if (s.step === 'domstol' || s.step === 'fengsel') athens(G, s);
    else if (inLibrary(G)) await enter(G, false);
  },

  wants: (G, id, s) => (id === 'skole' && !inLibrary(G) && (s.step === 'skole' || INSIDE.includes(s.step)))
    || (id === 'kb_utgang' && inLibrary(G)) || (id === 'kb_ring' && s.step === 'ring')
    || (id === 'lawstone' && s.step === 'stein') || (id === 'athen_domstol' && s.step === 'domstol') || (id === 'athen_fengsel' && s.step === 'fengsel'),
  label(G, id, s) {
    if (id === 'skole' && !inLibrary(G)) return 'Gå inn på skolebiblioteket';
    if (id === 'lawstone' && s.step === 'stein') return 'Legg hånda på lovsteinen';
    if (id === 'athen_domstol' && s.step === 'domstol') return 'Gå inn i domstolen';
    if (id === 'athen_fengsel' && s.step === 'fengsel') return 'Gå til fengselet';
    if (id === 'kb_ring' && s.step === 'ring') return 'Sett deg i sirkelen';
    return undefined;
  },

  async interact(G, id, s) {
    const { ui, state } = G;
    if (id === 'skole' && !inLibrary(G) && (s.step === 'skole' || INSIDE.includes(s.step))) {
      await enter(G, true);
      if (s.step === 'skole') s.step = 'ring';
      return true;
    }
    if (id === 'kb_utgang' && inLibrary(G)) { leaveLibrary(G); return true; }
    if (s.step === 'stein' && id === 'lawstone') {
      await ui.lines(C.atStone);
      await ui.portal(...C.portal);
      arriveAthens(G); athens(G, s);
      await ui.lines(C.arrive);
      s.step = 'domstol';
      return true;
    }
    if (s.step === 'domstol' && (id === 'athen_domstol' || id === 'sokrates' || id === 'kriton')) {
      await ui.lines(C.court);
      ui.close();
      const { countVotes } = await import('../../../ui/tally.js');
      const t = C.tally;
      await countVotes({ el: ui.el, $: ui.$, title: t.title, candidates: t.candidates, ballots: t.ballots.map(([text, f]) => ({ text, for: f })) });
      await ui.lines(C.result);
      await ui.ask(C.q_anklage, 'rettssak');
      await ui.lines(C.toPrison);
      s.step = 'fengsel';
      athens(G, s);
      return true;
    }
    if (s.step === 'fengsel' && (id === 'athen_fengsel' || id === 'sokrates' || id === 'kriton')) {
      await ui.lines(C.prison);
      await ui.ask(C.q_flykte, 'rettssak');
      const k = await ui.choose(C.view.by, C.view.text, C.view.options);
      await ui.lines(C.viewReply[k]);
      const r = C.reason;
      await ui.write(r.by, r.prompt, r.min, r.key);
      state.choices.sokrates = C.viewText[k];
      await ui.lines(C.death);
      await ui.portal(...C.portalBack);
      arriveNyvik(G);
      await ui.lines(C.home);
      s.step = 'skole';
      return true;
    }
    if (s.step === 'ring' && (id === 'kb_ring' || id === 'hedda')) {
      await ui.lines(C.ring);
      await writeWithHint(G, C.episode);
      const room = G.rooms.skolebibliotek;
      room.onAir?.(true);
      await ui.lines(C.outro);
      episode(G, C.episodeTitle, state.texts[C.episode.key] ?? '');
      room.onAir?.(false);
      state.choices.rettssak = C.choiceText;
      for (const k of Object.keys(RING)) G.cast.get(k).show(false);
      leaveLibrary(G);
      s.step = 'done';
      G.complete();
      return true;
    }
    return false;
  },

  objective(G, s) {
    if (INSIDE.includes(s.step) && !inLibrary(G)) return C.obj.step_ute;
    if (s.step === 'stein' && inLibrary(G)) return C.obj.step_stein_inne;
    return C.obj['step_' + s.step] ?? '';
  },
  target,
  markers(G, s) { const t = target(G, s); return t ? [t] : []; },
};
