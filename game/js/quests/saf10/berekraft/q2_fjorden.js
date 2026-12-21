// 10. trinn, akt 3, Q2 – Fjorden. Count salmon lice with Mari at the fish farm, decide whether the
// farm should grow and argue for it, then talk to Even about interest conflicts and natural resources.
import C from '../../../../content/saf10/berekraft/q2_fjorden.js';

export default {
  async start(G, s) {
    const S = G.storfjellet, mari = G.cast.get('mari');
    mari.place(S.mariSpot.x, S.mariSpot.z, Math.atan2(0, -1));
    if (s.step === 'start') { await G.ui.lines(C.intro); s.step = 'mari'; }
    if (s.step === 'even') this.placeEven(G);
  },
  placeEven(G) { const j = G.village.spots.jetty; G.cast.get('even').place(j.x - 2.2, j.z - 3.5, Math.atan2(2.2, 3.5)); },

  wants: (G, id, s) => s.step === 'count' && id === 'merd',
  label: (G, id, s) => (id === 'merd' && s.step === 'count' ? 'Tell lakselus i fiskeprøven' : undefined),

  async interact(G, id, s) {
    const { ui, state } = G;
    if (s.step === 'mari' && id === 'mari') { await ui.lines(C.mari1); s.step = 'count'; return true; }
    if (s.step === 'count' && (id === 'merd' || id === 'mari')) {
      const { runLusetelling } = await import('../../../ui/saf10/lusetelling.js');
      const r = await ui.custom(C.count.by, 'lusetelling', ctx => runLusetelling({ ...ctx, task: C.count }));
      G.bonus(r.first ? 10 : 4, 'Lusetellinga');
      ui.unlock('havbruk', 'lakselus');
      s.step = 'mari2';
      return true;
    }
    if (s.step === 'mari2' && id === 'mari') {
      await ui.lines(C.mari2);
      const pick = await ui.choose('forteller', C.decide.text, C.decide.options);
      state.choices.fjorden = `${C.choiceText} «${C.decide.options[pick]}»`;
      await ui.write(C.write.by, C.write.prompt, C.write.min, C.write.key);
      await ui.say(C.mari3);
      this.placeEven(G);
      s.step = 'even';
      return true;
    }
    if (s.step === 'even' && id === 'even') {
      await ui.lines(C.even);
      await ui.ask(C.q_konflikt, 'fjorden');
      ui.unlock('interessekonflikt');
      await ui.sort(C.sort_ressurser, 'fjorden');
      ui.unlock('naturressurser');
      s.step = 'done';
      G.complete();
      return true;
    }
    return false;
  },

  objective: (G, s) => C.obj[s.step] ?? '',
  target: (G, s) => ({ mari: 'mari', count: 'merd', mari2: 'mari', even: 'even' })[s.step] ?? null,
  markers: (G, s) => ({ mari: ['mari'], count: ['merd'], mari2: ['mari'], even: ['even'] })[s.step] ?? [],
};
