// KRLE 8. trinn, akt IV, Q3 – Kildene. A class trip from the school door to a museum (world/krle_minnet_rooms.js,
// room «museum»). Four kinds of sources (ui/krle/minnet_kilder.js – no score), then Sander's denial post in
// Kildelupen and a talk about how to respond (every option discussed). Two optional wall panels can be read
// at any time while in the museum (26 November 1942, Holocaust in Europe): text only, no points.
// No ui.ask and no G.bonus in this quest.
import C from '../../../../content/krle8/minnet/q3_kildene.js';
import { inTown, near, inRoom, goRoom, toSchool, hideAll } from './felles.js';

const PLACE = { hedda: 'hedda', sander: 'noa', formidler: 'guide' };
const IN = ['kilder', 'innlegg'];
const PANELS = { mu_1942: 'plakat_1942', mu_europa: 'plakat_europa' };
const enter = (G, fade) => goRoom(G, 'museum', PLACE, fade && C.tripFade);
function target(G, s) {
  if (s.step === 'skole' || (IN.includes(s.step) && !inRoom(G, 'museum'))) return 'skole';
  return ({ kilder: 'mu_kilder', innlegg: 'sander' })[s.step] ?? null;
}

export default {
  async start(G, s) {
    if (s.step === 'start') { inTown(G); near(G, 'hedda', 'skole', 1.6, 1.8); await G.ui.lines(C.call); s.step = 'skole'; }
    else if (s.step === 'skole') near(G, 'hedda', 'skole', 1.6, 1.8);
    if (IN.includes(s.step) && inRoom(G, 'museum')) await enter(G, false);
  },
  wants: (G, id, s) => (id === 'skole' && (s.step === 'skole' || (IN.includes(s.step) && !inRoom(G, 'museum'))))
    || (inRoom(G, 'museum') && (id in PANELS || id === 'mu_utgang')) || (s.step === 'kilder' && id === 'mu_kilder'),
  label(G, id, s) {
    if (id === 'skole' && (s.step === 'skole' || IN.includes(s.step))) return 'Bli med klassen til museet';
    if (id in PANELS) return 'Les plakaten';
    if (id === 'mu_utgang') return 'Klassen er ikke ferdig ennå';
    if (s.step === 'kilder' && (id === 'mu_kilder' || id === 'formidler')) return 'Se på kildene';
    if (s.step === 'innlegg' && (id === 'sander' || id === 'hedda')) return 'Snakk med Sander';
    return undefined;
  },
  async interact(G, id, s) {
    const { ui, state } = G;
    if (id === 'skole' && (s.step === 'skole' || (IN.includes(s.step) && !inRoom(G, 'museum')))) {
      if (s.step === 'skole') { await ui.lines(C.skole); }
      await enter(G, true);
      if (s.step === 'skole') { await ui.lines(C.arrive); s.step = 'kilder'; }
      return true;
    }
    if (id in PANELS && inRoom(G, 'museum')) {
      await ui.lines(C[PANELS[id]]);
      ui.unlock(id === 'mu_1942' ? 'deportasjon' : 'holocaust');
      if (id === 'mu_europa') ui.unlock('shoah');
      (s.read ??= []).includes(id) || s.read.push(id);
      return true;
    }
    if (id === 'mu_utgang' && inRoom(G, 'museum')) { ui.toast(C.obj['step_' + s.step] ?? ''); return true; }
    if (s.step === 'kilder' && (id === 'mu_kilder' || id === 'formidler')) {
      const { runKilder } = await import('../../../ui/krle/minnet_kilder.js');
      await ui.custom('formidler', 'kilder', ctx => runKilder({ ...ctx, task: C.kilder }));
      ui.unlock('holocaust', 'shoah', 'deportasjon');
      s.step = 'innlegg';
      return true;
    }
    if (s.step === 'innlegg' && (id === 'sander' || id === 'hedda')) {
      await ui.lines(C.innleggIntro);
      ui.close();
      const { inspect } = await import('../../../ui/kildelupen.js');
      await inspect(ui, C.innlegg);
      const k = await ui.choose(C.svar.by, C.svar.text, C.svar.options);
      await ui.lines(C.svarReply[k]);
      await ui.lines(C.svarEnd);
      ui.unlock('antisemittisme');
      await ui.lines(C.home);
      await ui.fade(C.homeFade, async () => { toSchool(G); hideAll(G, Object.keys(PLACE)); inTown(G); });
      state.choices.kildene = C.choiceText + (s.read?.length ? ` Leste ${s.read.length} av 2 plakater i museet.` : '');
      s.step = 'done';
      G.complete();
      return true;
    }
    return false;
  },
  objective(G, s) { if (IN.includes(s.step) && !inRoom(G, 'museum')) return C.obj.step_ute; return C.obj['step_' + s.step] ?? ''; },
  target,
  markers(G, s) { const t = target(G, s); const m = t ? [t] : []; return inRoom(G, 'museum') ? [...m, ...Object.keys(PANELS).filter(p => !s.read?.includes(p))] : m; },
};
