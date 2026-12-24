// KRLE 8. trinn, akt IV, Q4 – Lysene. Noa at the fountain on being a small minority (a reflective choice). In
// the school library at Hanukkah (world/krle_minnet.js dressHanukkah): hang the posters, watch Noa light the
// hanukkiah (observe – the pupil only looks, asks or waits), Ruth and Torunn, two questions, and the closing
// text of the podcast series (free text with a concept hint).
import C from '../../../../content/krle8/minnet/q4_lysene.js';
import { writeWithHint } from '../../nat/fritekst.js';
import { inLibrary, goLibrary, leaveLibrary, observe, episode } from '../../krle/felles.js';
import { inTown, near, hideAll } from './felles.js';
import { dressHanukkah } from '../../../world/krle_minnet.js';

const RING = { hedda: 'ring0', noa: 'ring3', ruth: 'ring5', torunn: 'ring6', tiril: 'ring1', sander: 'ring7' };
const IN = ['plakat', 'ring'];
async function enter(G, s, fade) {
  const room = await goLibrary(G, { fade: fade && C.enterFade, board: C.board, place: RING });
  const h = dressHanukkah(room);
  h.posters(s.step === 'plakat' ? 0 : 3); h.lit(s.lit ? 5 : 0);
  return room;
}
function target(G, s) {
  if (s.step === 'noa') return 'noa';
  if (s.step === 'skole' || (IN.includes(s.step) && !inLibrary(G))) return 'skole';
  return ({ plakat: 'kb_plakat', ring: 'kb_ring' })[s.step] ?? null;
}

export default {
  async start(G, s) {
    if (s.step === 'start') { inTown(G); await G.ui.lines(C.call); s.step = 'noa'; }
    if (s.step === 'noa') near(G, 'noa', 'fountain', 1.4, 0.8);
    if (IN.includes(s.step) && inLibrary(G)) await enter(G, s, false);
  },
  wants: (G, id, s) => (id === 'skole' && !inLibrary(G) && (s.step === 'skole' || IN.includes(s.step)))
    || (id === 'kb_utgang' && inLibrary(G)) || (id === 'kb_plakat' && s.step === 'plakat') || (id === 'kb_ring' && s.step === 'ring'),
  label(G, id, s) {
    if (s.step === 'noa' && id === 'noa') return 'Snakk med Noa';
    if (id === 'skole' && !inLibrary(G)) return 'Gå inn på skolebiblioteket';
    if (s.step === 'plakat' && (id === 'kb_plakat' || id === 'hedda')) return 'Heng opp plakatene';
    if (s.step === 'ring' && (id === 'kb_ring' || id === 'noa')) return 'Se på mens Noa tenner lysene';
    return undefined;
  },
  async interact(G, id, s) {
    const { ui, state } = G;
    if (s.step === 'noa' && id === 'noa') {
      await ui.lines(C.noa);
      const k = await ui.choose(C.minoritet.by, C.minoritet.text, C.minoritet.options);
      await ui.lines(C.minoritetReply[k]);
      ui.unlock('minoritet');
      await ui.lines(C.noaEnd);
      G.cast.get('noa').show(false);
      s.step = 'skole';
      return true;
    }
    if (id === 'skole' && !inLibrary(G) && (s.step === 'skole' || IN.includes(s.step))) {
      if (s.step === 'skole') s.step = 'plakat';
      await enter(G, s, true);
      return true;
    }
    if (id === 'kb_utgang' && inLibrary(G)) { leaveLibrary(G); return true; }
    if (s.step === 'plakat' && (id === 'kb_plakat' || id === 'hedda')) {
      await ui.lines(C.plakat);
      dressHanukkah(G.rooms.skolebibliotek).posters(3);
      s.step = 'ring';
      return true;
    }
    if (s.step === 'ring' && (id === 'kb_ring' || id === 'noa')) {
      const h = dressHanukkah(G.rooms.skolebibliotek);
      h.lit(5); s.lit = true;
      await observe(G, C.lys);
      ui.unlock('hanukka');
      await ui.lines(C.ruth);
      await ui.ask(C.q_hanukka, 'lysene');
      await ui.ask(C.q_minoritet, 'lysene');
      ui.unlock('nasjonal_minoritet');
      await ui.lines(C.episodeIntro);
      await writeWithHint(G, C.episode);
      const room = G.rooms.skolebibliotek;
      room.onAir?.(true);
      await ui.lines(C.outro);
      episode(G, C.episodeTitle, state.texts[C.episode.key] ?? '');
      room.onAir?.(false);
      state.choices.lysene = C.choiceText;
      await ui.fade(C.exitFade, async () => { leaveLibrary(G); hideAll(G, Object.keys(RING)); });
      s.step = 'done';
      G.complete();
      return true;
    }
    return false;
  },
  objective(G, s) { if (IN.includes(s.step) && !inLibrary(G)) return C.obj.step_ute; return C.obj['step_' + s.step] ?? ''; },
  target,
  markers(G, s) { const t = target(G, s); return t ? [t] : []; },
};
