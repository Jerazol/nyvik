// Act IV Q2 – Kommentarfeltet. In the newsroom: sort facts from opinions and decide what to
// do with a threatening comment.
import C from '../../../content/akt4/q2_fakta.js';

export default {
  async start(G, s) {
    if (s.step === 'start') { G.cast.get('guro').place(G.village.spots.door_avis.x + 1.2, G.village.spots.door_avis.z + 0.4); s.step = 'guro'; }
    else if (s.step === 'guro') G.cast.get('guro').place(G.village.spots.door_avis.x + 1.2, G.village.spots.door_avis.z + 0.4);
  },

  async interact(G, id, s) {
    const { ui, state } = G;
    if (s.step === 'guro' && (id === 'guro' || id === 'door_avis')) {
      await ui.lines(C.intro);
      await ui.sort(C.sort_kommentarer, 'meninger');
      ui.unlock('fakta', 'mening');
      await ui.lines(C.hateIntro);
      let first = null;
      for (;;) {
        const pick = await ui.choose('forteller', C.hatePrompt, C.hateOptions);
        first ??= pick;
        await ui.lines(C.hateReact[pick]);
        if (pick === 0) break;
      }
      state.choices.meninger = `${C.choiceText} ${C.choiceShort[first]}.`;
      ui.unlock('ytringsfrihet');
      await ui.ask(C.q_fakta, 'meninger');
      await ui.ask(C.q_ytring, 'meninger');
      await ui.say(C.outro);
      s.step = 'done'; G.complete(); return true;
    }
    return false;
  },

  wants: (G, id, s) => s.step === 'guro' && id === 'door_avis',
  objective: (G, s) => (s.step === 'guro' ? C.obj.guro : ''),
  target: (G, s) => (s.step === 'guro' ? 'guro' : null),
  markers: (G, s) => (s.step === 'guro' ? ['guro'] : []),
};
