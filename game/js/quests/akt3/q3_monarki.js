// Act III Q3 – Arv eller valg? Three proposals for who leads after Sigrid: the player picks one,
// sees a glimpse of the consequences, then sorts real countries.
import C from '../../../content/akt3/q3_monarki.js';

const WHO = ['solrun', 'edvard', 'halvor'];

export default {
  async start(G, s) { s.heard ??= {}; },

  async interact(G, id, s) {
    const { ui, state } = G;
    if (s.step === 'start' && id === 'sigrid') { await ui.lines(C.intro); s.step = 'hear'; return true; }
    if (s.step === 'hear' && WHO.includes(id) && !s.heard[id]) {
      await ui.lines(C[id]); s.heard[id] = true;
      if (WHO.every(w => s.heard[w])) s.step = 'back';
      return true;
    }
    if (s.step === 'back' && id === 'sigrid') {
      const pick = await ui.choose('forteller', C.choosePrompt, C.options);
      state.choices.arv = `${C.choiceText} ${C.options[pick]}.`;
      await ui.lines(C.consequences[pick]);
      await ui.lines(C.sigridExplain);
      ui.unlock('monarki', 'republikk', 'konstitusjonelt_monarki');
      await ui.sort(C.sort_land, 'arv');
      await ui.ask(C.q_nordkorea, 'arv');
      await ui.say(C.outro);
      s.step = 'done'; G.complete(); return true;
    }
    return false;
  },

  objective: (G, s) => (s.step === 'hear' ? `${C.obj.hear} (${WHO.filter(w => s.heard?.[w]).length}/3)` : C.obj[s.step] ?? ''),
  target: (G, s) => (s.step === 'hear' ? WHO.find(w => !s.heard[w]) : s.step === 'done' ? null : 'sigrid'),
  markers: (G, s) => (s.step === 'hear' ? WHO.filter(w => !s.heard[w]) : s.step === 'done' ? [] : ['sigrid']),
};
