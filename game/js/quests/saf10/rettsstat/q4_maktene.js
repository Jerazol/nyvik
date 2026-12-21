// 10. trinn, akt 2, Q4 – Maktene passer på hverandre. The mayor wishes she could fast-track the wind
// farm. Who decides, and who can stop the powers when they break the rules: the Storting, the
// courts, the press and the Sameting – «stop signs» on a diagram. Then: what will you do?
import C from '../../../../content/saf10/rettsstat/q4_maktene.js';

export default {
  async start(G, s) {
    const k = G.village.buildings.kommune, by = k.loc(1.2, 4.2);
    if (s.step === 'start') {
      G.cast.get('sander').place(9.6, -23.0, Math.atan2(-1, 1));
      await G.ui.lines(C.intro);
      s.step = 'solveig';
    }
    if (s.step === 'solveig') {
      G.cast.get('solveig').place(by.x, by.z, k.rot);
      G.cast.get('sander').place(by.x + 1.4, by.z + 0.6, k.rot);
    }
    if (s.step === 'viken' || s.step === 'sander') {
      G.cast.get('sander').place(8.4, -23.6, Math.atan2(1, -1));
      G.cast.get('ande').place(7.2, -24.6, Math.atan2(1, 0));
    }
  },

  async interact(G, id, s) {
    const { ui, state } = G;
    if (s.step === 'solveig' && (id === 'solveig' || id === 'sander')) {
      await ui.lines(C.solveig);
      await ui.ask(C.q_ordforer, 'maktene');
      ui.unlock('konsesjon', 'horing');
      await ui.say(C.solveigSvar);
      G.cast.get('sander').place(8.4, -23.6, Math.atan2(1, -1));
      G.cast.get('ande').place(7.2, -24.6, Math.atan2(1, 0));
      s.step = 'viken'; return true;
    }
    if (s.step === 'viken' && id === 'viken') {
      await ui.lines(C.viken);
      await ui.sort(C.sort_kontroll, 'maktene');
      ui.unlock('kontroll');
      await ui.ask(C.q_fjerde, 'maktene');
      ui.unlock('fjerde_statsmakt');
      s.step = 'sander'; return true;
    }
    if (s.step === 'sander' && (id === 'sander' || id === 'ande')) {
      await ui.lines(C.sander);
      const E = C.engasjement, pick = await ui.choose('forteller', E.text, E.options);
      await ui.say(E.react[pick]);
      state.choices.engasjement = `${C.choiceText} ${E.options[pick].toLowerCase()}.`;
      await ui.lines(C.outro);
      s.step = 'done';
      G.complete();
      return true;
    }
    return false;
  },

  objective: (G, s) => C.obj[s.step] ?? '',
  target: (G, s) => ({ solveig: 'solveig', viken: 'viken', sander: 'sander' })[s.step] ?? null,
  markers: (G, s) => (['solveig', 'viken', 'sander'].includes(s.step) ? [s.step] : []),
};
