// 10. trinn, akt 4, Q5 – Aktuell sak (the presentation, weeks 49–01). With the editor of Nyvik
// Tidende: choose one of three cases (content/saf10/sapmi/saker.js), check its two sources in
// Kildelupen and write a front page / slide that uses at least three of the act's concepts.
// A last stop at the law stone with Ánde ends the act.
import C from '../../../../content/saf10/sapmi/q5_aktuellsak.js';
import SAKER from '../../../../content/saf10/sapmi/saker.js';

const CONCEPTS = ['urfolk', 'minoritet', 'fornorsk', 'internat', 'sametinget', 'sameloven', 'konsult', 'rettighet', 'rettsvern', 'grunnlov', 'ilo', 'interessekonflikt', 'reindrift', 'forsoning', 'kilde', 'språk', 'høring'];
export const countConcepts = text => CONCEPTS.filter(c => new RegExp(`(?<!\\p{L})${c}`, 'iu').test(text)).length;

export default {
  async start(G, s) {
    const d = G.village.spots.door_avis;
    if (s.step === 'start') s.step = 'redaktor';
    G.cast.get('redaktor').place(d.x + 1.2, d.z + 0.6, Math.atan2(-(d.x + 1.2), -(d.z + 0.6)));
    if (s.step === 'stone') { const st = G.village.spots.lawstone; G.cast.get('ande').place(st.x - 1.5, st.z + 2.2, 0); }
  },

  wants: (G, id, s) => (s.step === 'redaktor' && id === 'door_avis') || (s.step === 'stone' && id === 'lawstone'),
  label: (G, id, s) => (id === 'lawstone' && s.step === 'stone' ? 'Se på lovsteinen' : undefined),

  async interact(G, id, s) {
    const { ui, state } = G;
    if (s.step === 'redaktor' && (id === 'redaktor' || id === 'door_avis')) {
      await ui.lines(C.intro);
      const sak = SAKER[await ui.choose('redaktor', C.pickPrompt, SAKER.map(x => `${x.name}: ${x.pitch}`))];
      s.sak = sak.id;
      await ui.say(C.beforeLupe);
      const { inspect } = await import('../../../ui/kildelupen.js');
      for (const src of sak.sources) {
        ui.close();
        const r = await inspect(ui, src);
        state.results.push({ quest: 'sak', q: `Kildelupen: ${src.from}`, firstTry: r.correct });
        if (r.correct) G.bonus?.(5, 'riktig vurdert');
      }
      await ui.say(C.afterLupe);
      ui.unlock('kildekritikk');
      for (;;) {
        const w = C.write;
        const text = await ui.write(w.by, `${sak.name}. ${w.prompt}`, w.min, w.key);
        const n = countConcepts(text);
        if (n >= 3) break;
        await ui.say(C.more[0], C.more[1].replace('{n}', n));
      }
      await ui.lines(C.done);
      state.choices.sak = `Du presenterte saken «${sak.name}».`;
      const st = G.village.spots.lawstone;
      G.cast.get('ande').place(st.x - 1.5, st.z + 2.2, 0);
      s.step = 'stone'; return true;
    }
    if (s.step === 'stone' && (id === 'lawstone' || id === 'ande')) {
      await ui.lines(C.stone);
      s.step = 'done'; G.complete(); return true;
    }
    return false;
  },

  objective: (G, s) => C.obj[s.step] ?? '',
  target: (G, s) => ({ redaktor: 'redaktor', stone: 'lawstone' }[s.step] ?? null),
  markers: (G, s) => ({ redaktor: ['redaktor'], stone: ['lawstone'] }[s.step] ?? []),
};
