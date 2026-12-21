// 10. trinn, akt 3, Q1 – Tre sirkler. The class meets at school and takes the bus up to Storfjellet
// with Terje (energy company), Vilde (environment) and Ánde. The pupil collects seven consequence
// cards, sorts them into the three circles of sustainability, explains one overlap and answers
// what sustainable development means.
import C from '../../../../content/saf10/berekraft/q1_tresirkler.js';
import { onMountain, homeAgain, travel, stand, school } from './common.js';

const CARDS = Object.keys(C.cards);
const PEOPLE = ['ande', 'terje', 'vilde'];
const left = s => CARDS.filter(id => !s.found.includes(id));

export default {
  async start(G, s) {
    s.found ??= [];
    if (s.step === 'start') { await G.ui.lines(C.intro); s.step = 'meet'; }
    if (['cards', 'vilde', 'terje'].includes(s.step)) onMountain(G, 'sommar', PEOPLE);
  },

  update(G, dt) { G.storfjellet.update(dt); },

  wants: (G, id, s) => s.step === 'cards' && CARDS.includes(id) && !s.found.includes(id),
  label: (G, id) => (C.cards[id] ? 'Les konsekvenskortet' : undefined),

  async interact(G, id, s) {
    const { ui, state } = G;
    if (s.step === 'meet' && PEOPLE.includes(id)) {
      await ui.lines(C.meet);
      await travel(G, C.travel, () => {
        onMountain(G, 'sommar', PEOPLE);
        stand(G, G.storfjellet.spots.arrive, G.storfjellet.spots.terje);
      });
      await ui.lines(C.arrive);
      s.step = 'cards';
      return true;
    }
    if (s.step === 'cards' && C.cards[id] && !s.found.includes(id)) {
      const c = C.cards[id];
      await ui.say(c.line);
      s.found.push(id);
      ui.toast(C.foundToast.replace('{text}', c.text).replace('{n}', s.found.length));
      if (s.found.length === 1) ui.unlock('naturinngrep');
      if (s.found.length === CARDS.length) { s.step = 'vilde'; ui.toast(C.readyToast); }
      return true;
    }
    if (s.step === 'vilde' && id === 'vilde') {
      await ui.say(C.vildeBefore);
      const { runVenn } = await import('../../../ui/saf10/venn.js');
      const r = await ui.custom(C.venn.by, 'venn', ctx => runVenn({ ...ctx, task: C.venn, cards: C.cards }));
      G.bonus(r.first ? 10 : 4, 'Tre sirkler');
      ui.unlock('tre_dimensjoner', 'fornybar');
      await ui.write(C.write.by, C.write.prompt, C.write.min, C.write.key);
      await ui.say(C.vildeAfter);
      state.choices.sirkler = C.choiceText;
      s.step = 'terje';
      return true;
    }
    if (s.step === 'terje' && id === 'terje') {
      await ui.lines(C.terje);
      await ui.ask(C.q_baerekraft, 'sirkler');
      ui.unlock('baerekraft');
      await ui.lines(C.outro);
      await travel(G, '', () => {
        homeAgain(G, PEOPLE);
        const sc = school(G); stand(G, { x: sc.x + 2, z: sc.z + 3 }, sc);
      });
      s.step = 'done';
      G.complete();
      return true;
    }
    return false;
  },

  objective(G, s) {
    if (s.step === 'cards') return C.obj.cards.replace('{n}', s.found.length);
    return C.obj[s.step] ?? '';
  },
  target(G, s) {
    if (s.step === 'meet') return 'ande';
    if (s.step === 'vilde') return 'vilde';
    if (s.step === 'terje') return 'terje';
    if (s.step !== 'cards') return null;
    const p = G.player.pos, sp = G.village.spots;
    return left(s).sort((a, b) => Math.hypot(sp[a].x - p.x, sp[a].z - p.z) - Math.hypot(sp[b].x - p.x, sp[b].z - p.z))[0] ?? null;
  },
  markers(G, s) {
    if (s.step === 'meet') return ['ande'];
    if (s.step === 'cards') return left(s);
    if (s.step === 'vilde') return ['vilde'];
    if (s.step === 'terje') return ['terje'];
    return [];
  },
};
