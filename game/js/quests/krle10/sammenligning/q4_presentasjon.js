// KRLE 10. trinn, akt 3, Q4 – Presentasjonen. The last day before the Christmas holiday: in the school library the
// pupil builds four slides (ui/krle/sammenlign_slides.js: a likeness, a difference, a quote from the inside, the
// sources) and picks at least three concepts per tradition. The class sits in the circle; Kaja and Sander ask
// one question each. At the microphone the last episode of the year (free text with a hint). Then the class's
// own light-festival evening in the schoolyard, and Ánde asks Hedda who the Buddha really was (spring term).
import C from '../../../../content/krle10/sammenligning/q4_presentasjon.js';
import { PARTNERS } from '../../../../content/krle10/sammenligning/q1_velg.js';
import { writeWithHint } from '../../nat/fritekst.js';
import { inLibrary, goLibrary, leaveLibrary, episode } from '../../krle/felles.js';
import { inTown, partnerOf, evening, put, stand } from './felles.js';

const PLACE = { hedda: 'hedda', kaja: 'ring0', sander: 'ring2', abi: 'ring4', noa: 'ring5', tiril: 'ring6', ande: 'ring7' };
const INSIDE = ['lysbilder', 'legg_fram', 'episode'];
const enter = (G, fade) => goLibrary(G, { fade: fade && C.enterFade, board: C.board, place: PLACE });
function target(G, s) {
  if ((s.step === 'skole' || INSIDE.includes(s.step)) && !inLibrary(G)) return 'skole';
  if (s.step === 'lysbilder') return 'hedda';
  if (s.step === 'legg_fram') return 'kb_ring';
  if (s.step === 'episode') return 'kb_mikrofon';
  return null;
}

export default {
  async start(G, s) {
    if (s.step === 'start') { G.sky?.setTime?.('dag', 0.2); G.state.day = 'dag'; inTown(G); await G.ui.lines(C.call); s.step = 'skole'; }
    if (INSIDE.includes(s.step) && inLibrary(G)) await enter(G, false);
  },

  wants: (G, id, s) => (id === 'skole' && !inLibrary(G) && (s.step === 'skole' || INSIDE.includes(s.step)))
    || (id === 'kb_utgang' && inLibrary(G)) || (id === 'kb_hedda' && s.step === 'lysbilder')
    || (id === 'kb_ring' && s.step === 'legg_fram') || (id === 'kb_mikrofon' && s.step === 'episode'),
  label(G, id, s) {
    if (id === 'skole' && !inLibrary(G)) return 'Gå inn på skolebiblioteket';
    if (s.step === 'lysbilder' && (id === 'hedda' || id === 'kb_hedda')) return 'Lag lysbildene med Hedda';
    if (s.step === 'legg_fram' && (id === 'kb_ring' || id in PLACE)) return 'Legg fram for klassen';
    if (s.step === 'episode' && (id === 'kb_mikrofon' || id === 'hedda')) return 'Lag episoden ved mikrofonen';
    return undefined;
  },

  async interact(G, id, s) {
    const { ui, state } = G;
    if (id === 'skole' && !inLibrary(G)) { await enter(G, true); if (s.step === 'skole') s.step = 'lysbilder'; return true; }
    if (id === 'kb_utgang' && inLibrary(G)) { leaveLibrary(G); return true; }
    if (!inLibrary(G)) return false;
    if (s.step === 'lysbilder' && (id === 'hedda' || id === 'kb_hedda')) {
      await ui.lines(C.hedda);
      const partner = partnerOf(G), sl = C.slides, pp = sl.partners[partner];
      const concepts = [
        ...sl.hindu,
        { id: 'h_x', label: sl.hinduDistractor[partner], trad: 'partner', show: 'hindu', hint: `${sl.hinduDistractor[partner]} hører til ${pp.trad.toLowerCase()}, ikke hinduismen.` },
        ...pp.concepts,
      ];
      const { runSlides } = await import('../../../ui/krle/sammenlign_slides.js');
      const r = await ui.custom(sl.by, 'slides', ctx => runSlides({ ...ctx, task: {
        prompt: sl.prompt, slides: pp.deck, concepts, need: sl.need, done: sl.done,
        trads: [{ id: 'hindu', label: 'Hinduisme' }, { id: 'partner', label: PARTNERS[partner].label }],
      } }));
      state.results.push({ quest: 'presentasjon', q: 'Lysbildene', firstTry: r.first });
      G.bonus(r.first ? 14 : 7, 'Presentasjonen');
      s.slides = r.slides; s.concepts = r.concepts;
      state.choices.presentasjon = C.choiceText
        .replace('{slides}', r.slides.map(x => `${x.title}: ${x.text.replace(/^Kilder: /, '')}`).join(' | '))
        .replace('{concepts}', `Hinduisme: ${r.concepts.hindu.join(', ')}; ${PARTNERS[partner].label}: ${r.concepts.partner.join(', ')}`);
      ui.close();
      s.step = 'legg_fram';
      return true;
    }
    if (s.step === 'legg_fram' && (id === 'kb_ring' || id in PLACE)) {
      await ui.lines(C.present);
      await ui.ask(C.q_kaja, 'presentasjon');
      await ui.ask(C.q_sander, 'presentasjon');
      await ui.lines(C.applause);
      ui.close();
      s.step = 'episode';
      return true;
    }
    if (s.step === 'episode' && (id === 'kb_mikrofon' || id === 'hedda')) {
      const room = G.rooms.skolebibliotek;
      room.onAir?.(true);
      await writeWithHint(G, C.episode);
      episode(G, C.episodeTitle, state.texts[C.episode.key] ?? '');
      room.onAir?.(false);
      ui.close();
      for (const k of Object.keys(PLACE)) G.cast.get(k).show(false);
      leaveLibrary(G);
      // the class's own light festival in the schoolyard, in the dark
      await ui.fade(C.evening.fade, async () => {
        evening(G); inTown(G);
        const d = G.village.spots.skole, c = { x: d.x + 1.5, z: d.z + 4.5 };
        const ring = ['abi', 'noa', 'tiril', 'kaja', 'sander', 'hedda', 'ande'];
        ring.forEach((k, i) => { const a = i / ring.length * Math.PI * 2; put(G, k, { x: c.x + Math.cos(a) * 2.2, z: c.z + Math.sin(a) * 2.2 }, c); });
        stand(G, { x: c.x, z: c.z + 3.6 }, c);
      });
      await ui.lines(C.evening.lines);
      await ui.lines(C.teaser);
      ui.close();
      inTown(G);
      s.step = 'done';
      G.complete();
      return true;
    }
    return false;
  },

  objective(G, s) {
    if (INSIDE.includes(s.step) && !inLibrary(G)) return C.obj.step_skole;
    return C.obj['step_' + s.step] ?? '';
  },
  target,
  markers(G, s) { const t = target(G, s); return t ? [t] : []; },
};
