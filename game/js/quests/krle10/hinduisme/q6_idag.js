// KRLE 10. trinn, akt 2, Q6 – Hinduisme i dag. Abi's phone feed (ui/krle/hinduisme_feed.js: religion, kultur,
// politikk, kommers – several can fit), Mats and paati at the yoga studio, and the episode «Mange veier –
// Hinduisme i Nyvik» in the school library's podcast corner.
import C from '../../../../content/krle10/hinduisme/q6_idag.js';
import { writeWithHint } from '../../nat/fritekst.js';
import { inLibrary, goLibrary, leaveLibrary, episode } from '../../krle/felles.js';
import { who, dressTown } from './felles.js';

const STUDIO = { hedda: 'hedda', abi: 'mic2' };
const library = (G, fade) => goLibrary(G, { fade: fade && C.libFade, board: C.board, place: STUDIO });
const town = (G, s) => who(G, s.step === 'feed' ? { abi: 'abiBench' } : s.step === 'yoga' ? { mats: 'matsDoor', paati: 'paatiYoga', abi: 'abiYoga' } : {});
function target(G, s) {
  if (s.step === 'skole' || (s.step === 'studio' && !inLibrary(G))) return 'skole';
  return ({ feed: 'abi', yoga: 'mats', studio: 'kb_mikrofon' })[s.step] ?? null;
}

export default {
  async start(G, s) {
    dressTown(G);
    if (s.step === 'start') { s.step = 'feed'; town(G, s); await G.ui.lines(C.call); return; }
    if (inLibrary(G)) await library(G, false); else town(G, s);
  },
  wants: (G, id, s) => (id === 'skole' && !inLibrary(G) && (s.step === 'skole' || s.step === 'studio'))
    || (id === 'kb_utgang' && inLibrary(G)) || (id === 'kb_mikrofon' && s.step === 'studio') || (id === 'yoga' && s.step === 'yoga'),
  label(G, id, s) {
    if (id === 'skole' && !inLibrary(G)) return 'Gå inn på skolebiblioteket';
    if (id === 'kb_mikrofon' && s.step === 'studio') return 'Gå til podkasthjørnet';
    if (id === 'yoga' && s.step === 'yoga') return 'Snakk med Mats';
    return undefined;
  },

  async interact(G, id, s) {
    const { ui, state } = G;
    if (s.step === 'feed' && id === 'abi') {
      await ui.lines(C.meet);
      const { runFeed } = await import('../../../ui/krle/hinduisme_feed.js');
      const r = await ui.custom(C.feed.by, 'feed', ctx => runFeed({ ...ctx, task: C.feed }));
      G.bonus(r.first ? 10 : 5, 'Feeden');
      state.results.push({ quest: 'idag', q: 'Hinduisme i feeden', firstTry: r.first });
      ui.unlock('hindunasj');
      await ui.ask(C.q_nasj, 'idag');
      await ui.lines(C.yogaCall);
      s.step = 'yoga'; town(G, s);
      return true;
    }
    if (s.step === 'yoga' && ['mats', 'paati', 'abi', 'yoga'].includes(id)) {
      await ui.lines(C.yoga);
      ui.unlock('yoga');
      await ui.ask(C.q_yoga, 'idag');
      s.step = 'skole'; town(G, s);
      return true;
    }
    if (id === 'skole' && !inLibrary(G) && (s.step === 'skole' || s.step === 'studio')) {
      await library(G, true);
      s.step = 'studio';
      return true;
    }
    if (id === 'kb_utgang' && inLibrary(G)) { for (const k of Object.keys(STUDIO)) G.cast.get(k).show(false); leaveLibrary(G); town(G, s); return true; }
    if (s.step === 'studio' && (id === 'kb_mikrofon' || id === 'hedda')) {
      await ui.lines(C.studio);
      await writeWithHint(G, C.episode);
      const room = G.rooms.skolebibliotek;
      room.onAir?.(true);
      await ui.lines(C.outro);
      episode(G, C.episodeTitle, state.texts[C.episode.key] ?? '');
      room.onAir?.(false);
      state.choices.idag = C.choiceText;
      for (const k of Object.keys(STUDIO)) G.cast.get(k).show(false);
      leaveLibrary(G);
      s.step = 'done';
      G.complete();
      return true;
    }
    return false;
  },
  objective(G, s) { if (s.step === 'studio' && !inLibrary(G)) return C.obj.step_ute; return C.obj['step_' + s.step] ?? ''; },
  target,
  markers(G, s) { const t = target(G, s); return t ? [t] : []; },
};
