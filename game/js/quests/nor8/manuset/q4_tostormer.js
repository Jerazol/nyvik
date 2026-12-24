// Norsk 8. trinn, akt 2, Q4 – To tekster om samme storm. Down in the cellar, Gudrun has brought a 1920
// newspaper clipping about the same storm. Read the storm page from «Lykta» and the news item (Leseren),
// sort what fits the story, the news item or both, and one question. Then plan your own story for
// Nyvik-boka with Ragna: person, place and problem (three picks) and a few sentences in Skriveverkstedet.
// The plan is kept for Act 3 (state.choices.historieplan and localStorage «nyvik-nor8-historieplan»).
import C from '../../../../content/nor8/manuset/q4_tostormer.js';
import { STORMSIDE } from '../../../../content/nor/tekster/nor8_lykta.js';
import AVIS from '../../../../content/nor/tekster/nor8_manuset_avis.js';
import { inArkiv, outside, inside, goOut, door, doorWants, doorLabel, viaDoor, run } from './rom.js';

const IN = ['inn', 'gudrun', 'plan'];
function setup(G, room, s) {
  const at = room.at;
  inside(G, { ragna: [...at.bord2, 3.0, 2.0], gudrun: [...at.gudrun, 3.0, 2.0], tiril: [...at.tiril, 3.0, 2.0], petter: [...at.petter, 3.0, 2.0] });
  room.pages([1, 2, 3, 4, 5, 6, 7, 8]);
}

export default {
  async start(G, s) {
    if (s.step === 'start') { s.step = 'inn'; if (!inArkiv(G)) await G.ui.lines(C.goIn); }
    if (s.step === 'inn' && inArkiv(G)) s.step = 'gudrun';
    if (inArkiv(G)) setup(G, G.rooms.arkiv, s); else outside(G, []);
  },
  wants: (G, id, s) => doorWants(G, id, s, IN) || (inArkiv(G) && ((s.step === 'gudrun' && (id === 'gudrun' || id === 'arbeidsbord')) || (s.step === 'plan' && id === 'ragna'))),
  label: (G, id, s) => (id === 'arbeidsbord' ? 'Se på avisutklippet' : doorLabel(G, id, s)),
  async interact(G, id, s) {
    const { ui, state } = G;
    if (await door(G, id, s, { inSteps: IN, fade: C.fadeIn, setup: (G, room) => { if (s.step === 'inn') s.step = 'gudrun'; setup(G, room, s); } })) return true;
    if (s.step === 'gudrun' && (id === 'gudrun' || id === 'arbeidsbord')) {
      await ui.lines(C.gudrun);
      await run(G, 'forteller', 'leser', { text: STORMSIDE, mode: 'les', ...C.lesStorm });
      await run(G, 'forteller', 'leser', { text: AVIS, mode: 'les', ...C.lesAvis });
      await ui.sort(C.sort_tekster, 'tostormer');
      await ui.ask(C.q_forskjell, 'tostormer');
      await ui.lines(C.gudrunHint);
      s.step = 'plan';
      return true;
    }
    if (s.step === 'plan' && id === 'ragna') {
      await ui.lines(C.plan);
      const pick = async t => { const r = await run(G, 'ragna', 'valg', { ...t, keepOrder: true }); return t.options[r.pick]; };
      const plan = { person: await pick(C.person), sted: await pick(C.sted), problem: await pick(C.problem) };
      const { getHovedmal } = await import('../../../ui/nor/hovedmal.js');
      const brief = `Planen din: ${plan.person} · ${plan.sted} · ${plan.problem}`;
      const r = await run(G, 'ragna', 'verksted', { ...C.verksted, brief, standard: getHovedmal() });
      plan.text = r.text;
      const { addToMappa, exportMappa } = await import('../../../ui/nor/skrivemappa.js');
      addToMappa(G, 'historieplan', { title: 'Planen for min fortelling', prompt: `${C.verksted.prompt} (${brief})`, text: r.text, checks: r.checks, ticks: r.ticks });
      try { localStorage.setItem('nyvik-nor8-historieplan', JSON.stringify(plan)); } catch (e) { /* private mode */ }
      state.choices.tostormer = C.choiceText;
      const lc = t => t[0].toLowerCase() + t.slice(1);
      state.choices.historieplan = `Planen for fortellingen din: ${plan.person}, ${lc(plan.sted)}, og problemet: ${lc(plan.problem)}.`;
      G.bonus(r.allOk ? 15 : 8, 'Planen for fortellingen');
      await ui.lines(C.outro);
      await ui.fade(C.endFade, async () => goOut(G, ['ragna', 'tiril', 'petter']));
      const m = await ui.choose(C.mappa.speaker, C.mappa.text, C.mappa.options);
      if (m === 0) exportMappa(G);
      s.step = 'done';
      G.complete();
      return true;
    }
    return false;
  },
  objective: (G, s) => C.obj['step_' + s.step] ?? '',
  target: (G, s) => viaDoor(G, s, IN, s.step === 'gudrun' ? 'gudrun' : s.step === 'plan' ? 'ragna' : null),
  markers(G, s) { const t = this.target(G, s); return t ? [t] : []; },
};
