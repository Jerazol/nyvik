// Norsk 8. trinn, akt 2, Q3 – Person, sted og problem. Up from the cellar to the law stone, where Tiril
// and Petter wait; through the stone into the story world of «Lykta» (Nyvik around 1920, a stormy evening
// by the boathouse, world/nor_manuset.js). Find the place (the boathouse) and the problem (the boat out in
// the storm), then the person: Hanna by the lantern post. Two questions, then back to today.
import C from '../../../../content/nor8/manuset/q3_personsted.js';
import { inArkiv, atStone, goOut, story } from './rom.js';

const STORY = ['finn', 'hanna'];
const FIND = ['naust', 'fjorden'];

export default {
  async start(G, s) {
    s.seen ??= [];
    if (s.step === 'start') { s.step = inArkiv(G) ? 'ut' : 'stein'; if (s.step === 'ut') await G.ui.lines(C.goOut); }
    if (s.step === 'ut' && !inArkiv(G)) s.step = 'stein';
    if (s.step === 'stein') atStone(G, ['tiril', 'petter']);
    if (STORY.includes(s.step)) story(G, true);
  },
  wants: (G, id, s) => (s.step === 'ut' && id === 'ut_arkiv') || (s.step === 'stein' && id === 'lawstone') || (s.step === 'finn' && FIND.includes(id) && !s.seen.includes(id)) || (s.step === 'hanna' && id === 'hanna'),
  label: (G, id, s) => (id === 'lawstone' && s.step === 'stein' ? 'Legg hånda på lovsteinen' : id === 'ut_arkiv' ? 'Gå opp trappa og ut' : id === 'naust' ? 'Se på naustet' : id === 'fjorden' ? 'Se ut over fjorden' : undefined),
  async interact(G, id, s) {
    const { ui, state } = G;
    if (s.step === 'ut' && id === 'ut_arkiv') {
      await ui.fade('Du går opp trappa og ut …', async () => goOut(G, []));
      s.step = 'stein'; atStone(G, ['tiril', 'petter']);
      return true;
    }
    if (s.step === 'stein' && (id === 'lawstone' || id === 'tiril' || id === 'petter')) {
      await ui.lines(C.stone);
      await ui.portal(...C.portal);
      story(G, true);
      const a = G.manus.spots.arrive, h = G.manus.spots.hanna;
      G.player.place(a.x, a.z, Math.atan2(-(h.x - a.x), -(h.z - a.z)));
      s.step = 'finn';
      await ui.lines(C.arrive);
      return true;
    }
    if (s.step === 'finn' && FIND.includes(id) && !s.seen.includes(id)) {
      await ui.lines(C[id]);
      s.seen.push(id);
      if (s.seen.length === FIND.length) { s.step = 'hanna'; await ui.lines(C.needPerson); }
      G.save();
      return true;
    }
    if (s.step === 'finn' && id === 'hanna') { await ui.say('hanna', 'Far … ser du lyset?'); return true; }
    if (s.step === 'hanna' && id === 'hanna') {
      await ui.lines(C.hanna);
      ui.unlock('personstedproblem');
      await ui.ask(C.q_hovedperson, 'personsted');
      await ui.ask(C.q_problem, 'personsted');
      await ui.fade(C.back, async () => {
        story(G, false);
        const st = G.village.spots.lawstone;
        G.player.place(st.x + 0.4, st.z + 2.6, 0);
        atStone(G, ['tiril', 'petter']);
      });
      await ui.lines(C.backLines);
      state.choices.personsted = C.choiceText;
      s.step = 'done';
      G.complete();
      return true;
    }
    return false;
  },
  objective: (G, s) => (C.obj['step_' + s.step] ?? '').replace('{n}', s.seen?.length ?? 0),
  target: (G, s) => (s.step === 'ut' ? 'ut_arkiv' : s.step === 'stein' ? 'lawstone' : s.step === 'finn' ? FIND.find(f => !s.seen.includes(f)) : s.step === 'hanna' ? 'hanna' : null),
  markers(G, s) { const t = this.target(G, s); return t ? [t] : []; },
};
