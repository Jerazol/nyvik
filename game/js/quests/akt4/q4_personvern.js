// Act IV Q4 – Bildet. A funny photo of Petter, who says no; then Even (12) wants to lie about
// his age on social media. Consent and privacy.
import C from '../../../content/akt4/q4_personvern.js';

export default {
  async start(G, s) {
    if (s.step === 'start') s.step = 'kaja';
    G.cast.get('sander').show(false);
  },

  async interact(G, id, s) {
    const { ui, state } = G;
    if (s.step === 'kaja' && (id === 'kaja' || id === 'petter' || id === 'kafe')) {
      ui.picture('img/p_petter.svg', { cls: 'photo consent', alt: 'Bildet av Petter, skjult' });
      await ui.lines(C.kaja);
      await ui.lines(C.petter);
      let first = null;
      for (;;) {
        const pick = await ui.choose('forteller', C.prompt, C.options);
        first ??= pick;
        await ui.lines(C.react[pick]);
        if (pick === 0) break;
      }
      ui.picture(null);
      await ui.say(C.kajaDelete);
      state.choices.bildet = `${C.choiceText} «${C.options[first]}».`;
      ui.unlock('samtykke');
      s.step = 'even'; return true;
    }
    if (s.step === 'even' && id === 'even') {
      await ui.lines(C.even);
      for (;;) {
        const pick = await ui.choose('forteller', C.evenPrompt, C.evenOptions);
        await ui.lines(C.evenReact[pick]);
        if (pick === 0) break;
      }
      await ui.ask(C.q_samtykke, 'bildet');
      await ui.ask(C.q_personvern, 'bildet');
      ui.unlock('personvern');
      await ui.say(C.outro);
      s.step = 'done'; G.complete(); return true;
    }
    return false;
  },

  wants: (G, id, s) => s.step === 'kaja' && id === 'kafe',
  objective: (G, s) => (s.step === 'kaja' ? C.obj.kaja : s.step === 'even' ? C.obj.even : ''),
  markers: (G, s) => (s.step === 'kaja' ? ['kaja'] : s.step === 'even' ? ['even'] : []),
  target(G, s) { return this.markers(G, s)[0] ?? null; },
};
