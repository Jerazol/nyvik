// KRLE 8. trinn, akt III, Q5 – Mange måter. The conversation circle in the school library: sort statements into
// Orthodox / liberal / secular / all; Torunn (nn) compares Hillel's golden rule with Jesus' version; a map of
// where Jews live (rounded numbers); then the podcast episode (free text with a concept hint). At the end the
// summary lists the questions that could have been asked better («Spør, ikke gjett»).
import C from '../../../../content/krle8/jodedom/q5_mangemaater.js';
import { writeWithHint } from '../../nat/fritekst.js';
import { inLibrary, goLibrary, leaveLibrary, episode } from '../../krle/felles.js';
import { inTown, hideAll, betterList } from './felles.js';

const RING = { hedda: 'ring0', noa: 'ring2', sander: 'ring4', tiril: 'ring5', torunn: 'ring6' };
const INSIDE = ['ring', 'torunn'];
const enter = (G, fade) => goLibrary(G, { fade: fade && C.enterFade, board: C.board, place: RING });
function target(G, s) {
  if (s.step === 'skole' || (INSIDE.includes(s.step) && !inLibrary(G))) return 'skole';
  return ({ ring: 'kb_ring', torunn: 'torunn' })[s.step] ?? null;
}

export default {
  async start(G, s) {
    if (s.step === 'start') { inTown(G); await G.ui.lines(C.call); s.step = 'skole'; }
    if (INSIDE.includes(s.step) && inLibrary(G)) await enter(G, false);
  },
  wants: (G, id, s) => (id === 'skole' && !inLibrary(G) && (s.step === 'skole' || INSIDE.includes(s.step)))
    || (id === 'kb_utgang' && inLibrary(G)) || (id === 'kb_ring' && s.step === 'ring'),
  label(G, id, s) {
    if (id === 'skole' && !inLibrary(G)) return 'Gå inn på skolebiblioteket';
    if (s.step === 'ring' && (id === 'kb_ring' || id === 'hedda')) return 'Sett deg i sirkelen';
    if (s.step === 'torunn' && id === 'torunn') return 'Snakk med Torunn';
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
    if (s.step === 'ring' && (id === 'kb_ring' || id === 'hedda')) {
      await ui.lines(C.ring);
      const first = await ui.sort(C.sort, 'mangemaater');
      G.bonus(first ? 10 : 5, 'Utsagnene sortert');
      ui.unlock('ortodoks', 'liberal', 'sekular', 'utenfra');
      s.step = 'torunn';
      return true;
    }
    if (s.step === 'torunn' && id === 'torunn') {
      await ui.lines(C.regel);
      await ui.ask(C.q_regel, 'mangemaater');
      ui.picture('img/k8j_verden.svg');
      await ui.lines(C.kart);
      await ui.ask(C.q_kart, 'mangemaater');
      ui.picture(null);
      await ui.lines(C.episodeIntro);
      await writeWithHint(G, C.episode);
      const room = G.rooms.skolebibliotek;
      room.onAir?.(true);
      await ui.lines(C.outro);
      episode(G, C.episodeTitle, state.texts[C.episode.key] ?? '');
      room.onAir?.(false);
      state.choices.mangemaater = C.choiceText;
      betterList(G, C.betterNone, C.betterSome);
      await ui.fade(C.exitFade, async () => { leaveLibrary(G); hideAll(G, Object.keys(RING)); });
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
