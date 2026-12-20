// Act IV Q5 – Forsida. The pupil writes a comment for the front page using the week's
// concepts; then a last walk past the law stone ties the four acts together.
import C from '../../../content/akt4/q5_avisa.js';

const CONCEPTS = ['kilde', 'rykte', 'fakta', 'mening', 'digital', 'spor', 'personvern', 'samtykke', 'ytringsfrihet', 'filterboble', 'troverdig', 'demokrati'];
export const countConcepts = text => CONCEPTS.filter(c => new RegExp(`(?<!\\p{L})${c}`, 'iu').test(text)).length;

export default {
  async start(G, s) {
    const d = G.village.spots.door_avis;
    if (s.step === 'start' || s.step === 'guro') { G.cast.get('guro').place(d.x + 1.2, d.z + 0.4); G.cast.get('viken').place(d.x - 1.4, d.z + 1.0); s.step = 'guro'; }
  },

  async interact(G, id, s) {
    const { ui, state } = G;
    if (s.step === 'guro' && (id === 'guro' || id === 'door_avis')) {
      await ui.lines(C.intro);
      for (;;) {
        const w = C.write;
        const text = await ui.write(w.by, w.prompt, w.min, w.key);
        const n = countConcepts(text);
        if (n >= 3) break;
        await ui.say(C.more[0], C.more[1].replace('{n}', n));
      }
      await ui.lines(C.done);
      const first = (state.texts.Forsida ?? '').split(/[.!?\n]/)[0].slice(0, 60);
      G.phone.post({ ...C.frontpage, text: C.frontpage.text.replace('{title}', first), paper: { title: first, text: state.texts.Forsida ?? '' } });
      G.sky.setTime('kveld', 4); state.day = 'kveld';
      s.step = 'stone'; return true;
    }
    if (s.step === 'stone' && id === 'lawstone') {
      await ui.lines(C.stone);
      s.step = 'done'; G.complete(); return true;
    }
    return false;
  },

  wants: (G, id, s) => (s.step === 'guro' && id === 'door_avis') || (s.step === 'stone' && id === 'lawstone'),
  label: (G, id, s) => (id === 'lawstone' && s.step === 'stone' ? 'Se på lovsteinen' : null),
  objective: (G, s) => C.obj[s.step] ?? '',
  markers: (G, s) => (s.step === 'guro' ? ['guro'] : s.step === 'stone' ? ['lawstone'] : []),
  target(G, s) { return this.markers(G, s)[0] ?? null; },
};
