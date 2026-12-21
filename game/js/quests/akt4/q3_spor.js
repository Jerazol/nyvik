// Act IV Q3 – Sporene dine. The anonymous profile posts where the pupil has been today –
// taken from the phone's own location log. The pupil fixes the privacy settings, then finds
// out who is behind the profile – and, back with Guro, how to get things about yourself removed.
import C from '../../../content/akt4/q3_spor.js';

const allOff = G => Object.values(G.phone.settings).every(v => !v);

export default {
  async start(G, s) {
    const guro = G.cast.get('guro');
    if (['start', 'look', 'guro', 'guro3'].includes(s.step)) guro.place(G.village.spots.door_avis.x + 1.2, G.village.spots.door_avis.z + 0.4);
    if (s.step === 'start') {
      // the creepy post: built from the pupil's own location log
      const trail = G.phone.trail.slice(-4).map(t => `${t.place} kl. ${t.time}`).join(', ') || `Brønntorget kl. ${G.phone.now()}`;
      G.phone.post({ ...C.post, text: C.post.text.replace('{trail}', trail + '.'), map: true, trailSnap: G.phone.trail.slice(-4) });
      s.step = 'look';
    }
    if (['sander', 'sander2'].includes(s.step)) G.cast.get('sander').place(4.2, 50.2, 4, 40);
  },

  update(G, dt, s) {
    if (s.step === 'settings' && allOff(G) && !G.phone.isOpen && !G.busy()) {
      G.run(async () => {
        await G.ui.say(C.settingsDone);
        G.ui.unlock('personvern');
        await G.ui.lines(C.guro2);
        G.cast.get('sander').place(4.2, 50.2, 4, 40);
        s.step = 'sander';
      });
    }
  },

  async interact(G, id, s) {
    const { ui, state } = G;
    if ((s.step === 'look' || s.step === 'guro') && id === 'guro') {
      await ui.lines(C.shock);
      await ui.lines(C.guro);
      s.step = 'settings'; return true;
    }
    if (s.step === 'sander' && id === 'mari') { await ui.lines(C.mari); s.step = 'sander2'; return true; }
    if ((s.step === 'sander' || s.step === 'sander2') && id === 'sander') {
      await ui.lines(C.sander);
      const pick = await ui.choose('forteller', C.sanderPrompt, C.sanderOptions);
      await ui.lines(C.sanderReact[pick]);
      state.choices.spor = `${C.choiceText} «${C.sanderOptions[pick]}»`;
      await ui.sort(C.sort_spor, 'spor');
      ui.unlock('digitale_spor');
      await ui.ask(C.q_spor, 'spor');
      s.step = 'guro3'; G.save(); return true;
    }
    if (s.step === 'guro3' && id === 'guro') {
      await ui.lines(C.guro3);
      await ui.ask(C.q_slette, 'spor');
      ui.unlock('slette_spor');
      const E = C.egneSpor;
      await ui.write(E.by, E.prompt, E.min, E.key, { optional: true });
      await ui.say(C.outro);
      s.step = 'done'; G.complete(); return true;
    }
    return false;
  },

  objective: (G, s) => C.obj[s.step] ?? '',
  markers(G, s) {
    switch (s.step) {
      case 'look': case 'guro': return ['guro'];
      case 'sander': return ['mari', 'sander'];
      case 'sander2': return ['sander'];
      case 'guro3': return ['guro'];
    }
    return [];
  },
  target(G, s) { return this.markers(G, s)[0] ?? null; },
};
