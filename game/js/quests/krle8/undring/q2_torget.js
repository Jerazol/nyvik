// KRLE 8. trinn, akt I, Q2 – Torget i Athen. In the school library Hedda opens the podcast workshop and
// the class places Socrates on a timeline (ui/krle/tidslinje.js). The questions on the back of the law
// stone take the pupil to the agora around 400 BCE (world/krle_athen.js): Socrates tests the pupil's
// definition of courage (ui/krle/sokrates.js), a woman brings an offering at the altar (se på / spør /
// vent – the pupil only looks or asks), and the pupil helps Socrates question Lysis about friendship.
// Home through the boundary stone.
import C from '../../../../content/krle8/undring/q2_torget.js';
import { inLibrary, goLibrary, leaveLibrary, observe, record } from '../../krle/felles.js';
import { inTown, inAthensWith, arriveAthens, arriveNyvik, inAthens, SCENES } from './felles.js';

const INSIDE = ['hedda'];
const ATHENS = ['sokrates', 'altar', 'lysis', 'horos'];
const enter = (G, fade) => goLibrary(G, { fade: fade && C.enterFade, board: C.board, place: { hedda: 'hedda' } });
function athens(G) { inAthensWith(G, SCENES.torget); if (!inAthens(G)) arriveAthens(G); }
function target(G, s) {
  if (s.step === 'skole' || (INSIDE.includes(s.step) && !inLibrary(G))) return 'skole';
  if (s.step === 'stein') return inLibrary(G) ? 'kb_utgang' : 'lawstone';
  return ({ hedda: 'hedda', sokrates: 'sokrates', altar: 'athen_altar', lysis: 'lysis', horos: 'athen_horos' })[s.step] ?? null;
}

export default {
  async start(G, s) {
    if (s.step === 'start') { inTown(G); await G.ui.lines(C.call); s.step = 'skole'; }
    if (ATHENS.includes(s.step)) athens(G);                    // a saved game continues on the agora
    else if (inLibrary(G)) await enter(G, false);
  },

  wants: (G, id, s) => (id === 'skole' && !inLibrary(G) && (s.step === 'skole' || INSIDE.includes(s.step)))
    || (id === 'kb_utgang' && inLibrary(G)) || (id === 'kb_hedda' && s.step === 'hedda')
    || (id === 'lawstone' && s.step === 'stein') || (id === 'athen_altar' && s.step === 'altar') || (id === 'athen_horos' && s.step === 'horos'),
  label(G, id, s) {
    if (id === 'skole' && !inLibrary(G)) return 'Gå inn på skolebiblioteket';
    if (id === 'lawstone' && s.step === 'stein') return 'Se på baksida av lovsteinen';
    if (id === 'athen_altar' && s.step === 'altar') return 'Gå bort til alteret';
    if (id === 'athen_horos' && s.step === 'horos') return 'Legg hånda på grensesteinen';
    if (s.step === 'lysis' && (id === 'sokrates' || id === 'lysis')) return 'Lytt til Sokrates og Lysis';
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
    if (s.step === 'hedda' && (id === 'hedda' || id === 'kb_hedda')) {
      await ui.lines(C.hedda1);
      const { runTidslinje } = await import('../../../ui/krle/tidslinje.js');
      const r = await ui.custom(C.tidslinje.by, 'tidslinje', ctx => runTidslinje({ ...ctx, task: C.tidslinje }));
      G.bonus(r.first ? 10 : 5, 'Tidslinja');
      await ui.lines(C.hedda2);
      s.step = 'stein';
      return true;
    }
    if (s.step === 'stein' && id === 'hedda') { await ui.say(C.hedda2[1]); return true; }
    if (s.step === 'stein' && id === 'lawstone') {
      await ui.lines(C.atStone);
      await ui.portal(...C.portal);
      arriveAthens(G); athens(G);
      await ui.lines(C.arrive);
      s.step = 'sokrates';
      return true;
    }
    if (s.step === 'sokrates' && id === 'sokrates') {
      await ui.lines(C.meet);
      const { runSokrates } = await import('../../../ui/krle/sokrates.js');
      const r = await ui.custom(C.mot.by, 'sokrates', ctx => runSokrates({ ...ctx, task: C.mot }));
      G.bonus(r.first ? 10 : 5, 'Hva er mot?');
      state.choices.mot = `Din definisjon av mot ble til slutt: «${r.claims[r.claims.length - 1]}»`;
      ui.unlock('definisjon');
      await ui.ask(C.q_spor, 'torget');
      await ui.lines(C.afterMot);
      s.step = 'altar';
      return true;
    }
    if (s.step === 'altar' && (id === 'athen_altar' || id === 'melitta')) {
      const made = await observe(G, C.altar);
      state.choices.altar = made.includes('spor') ? 'Ved alteret i Athen spurte du kvinnen hva hun gjorde, og hun fortalte hva offeret betydde for henne.'
        : 'Ved alteret i Athen så du på avstand mens en kvinne bar fram et offer.';
      s.step = 'lysis';
      return true;
    }
    if (s.step === 'lysis' && (id === 'sokrates' || id === 'lysis')) {
      const { runSokrates } = await import('../../../ui/krle/sokrates.js');
      const r = await ui.custom(C.venn.by, 'sokrates', ctx => runSokrates({ ...ctx, task: C.venn }));
      G.bonus(r.first ? 10 : 5, 'Hva er en venn?');
      await ui.lines(C.maieutikk);
      ui.unlock('sokratisk_metode', 'maieutikk');
      await ui.ask(C.q_vet, 'torget');
      await ui.lines(C.toHoros);
      record(G, ...C.clip);
      s.step = 'horos';
      return true;
    }
    if (s.step === 'horos' && (id === 'sokrates' || id === 'lysis')) { await ui.say(C.toHoros[0]); return true; }
    if (s.step === 'horos' && id === 'athen_horos') {
      await ui.portal(...C.portalBack);
      arriveNyvik(G);
      await ui.lines(C.home);
      state.choices.torget = C.choiceText;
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
