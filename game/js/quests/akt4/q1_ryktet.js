// Act IV Q1 – Ryktet. A rumour about poison in the fountain. The pupil checks five sources
// with the source magnifier and decides what the newspaper should print.
import C from '../../../content/akt4/q1_ryktet.js';

const SOURCES = C.sources.map(x => x.id);     // tiril, mari, eirik, tavle, hallgeir
const SPOT = { tavle: 'door_kommune' };        // sources that are places, not people
const idOf = k => SPOT[k] ?? k;

export default {
  async start(G, s) {
    s.checked ??= {};
    G.village.setFountain?.(0x3aa05a);
    G.addRole('journalist', true);
    if (s.step === 'start') {
      G.phone.post(C.sunsetPost);
      await G.ui.lines(C.intro);
      G.phone.post(C.firstPost);
      s.step = 'guro';
    }
  },

  async interact(G, id, s) {
    const { ui, state } = G;
    if (s.step === 'guro' && id === 'guro') { await ui.lines(C.guro); s.step = 'sources'; return true; }
    if (s.step === 'sources') {
      const k = SOURCES.find(k => idOf(k) === id);
      if (!k || s.checked[k]) return false;
      const S = C.sources.find(x => x.id === k);
      await ui.lines(S.intro);
      ui.close();
      const { inspect } = await import('../../ui/kildelupen.js');
      const r = await inspect(ui, S.src);
      state.results.push({ quest: 'ryktet', q: 'Kildelupen: ' + C.sourceNames[k], firstTry: r.correct });
      if (r.correct) G.bonus(5, 'riktig vurdert');
      await ui.say(S.after);
      s.checked[k] = r.correct ? 'ok' : 'feil';
      if (k === 'tavle' || k === 'hallgeir') ui.unlock('kilde');
      if (SOURCES.every(x => s.checked[x])) s.step = 'back';
      return true;
    }
    if (s.step === 'back' && id === 'guro') {
      await ui.lines(C.back);
      ui.unlock('kildekritikk', 'rykte', 'forstehand');
      for (;;) {
        const pick = await ui.choose('forteller', C.publishPrompt, C.publishOptions);
        await ui.lines(C.publishReact[pick]);
        if (pick === 1) break;
        s.wrong = true;
      }
      await ui.ask(C.q_kildekritikk, 'ryktet');
      await ui.ask(C.q_mange, 'ryktet');
      G.phone.post(C.article);
      await ui.say(C.outro);
      state.choices.ryktet = C.choice;
      s.step = 'done'; G.complete(); return true;
    }
    return false;
  },

  wants: (G, id, s) => s.step === 'sources' && id === 'door_kommune' && !s.checked.tavle,
  label: (G, id, s) => (id === 'door_kommune' && s.step === 'sources' ? 'Les plakaten ved kommunehuset' : null),
  objective(G, s) {
    if (s.step === 'sources') return `${C.obj.sources} (${Object.keys(s.checked).length}/5)`;
    return C.obj[s.step] ?? '';
  },
  markers: (G, s) => (s.step === 'sources' ? SOURCES.filter(k => !s.checked[k]).map(idOf) : s.step === 'done' ? [] : ['guro']),
  target(G, s) { return this.markers(G, s)[0] ?? null; },
};
