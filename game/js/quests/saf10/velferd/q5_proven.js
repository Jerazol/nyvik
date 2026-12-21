// 10. trinn, akt 1, Q5 – Velferdsquizen. Revision before the week-41 test: four stations on the
// square in any order (history, challenges, money, the schemes), then a short text at the law
// stone: «Hva gjør velferdsstaten for deg – og hva gjør du for den?» (the period's goal).
import C from '../../../../content/saf10/velferd/q5_proven.js';

const HOSTS = { gudrun: [-1.4, -6.8], guro: [5.0, -2.6], solveig: [-5.2, 3.6], tiril: [4.6, 4.8] };
const STATIONS = Object.keys(HOSTS);
// concepts the text is checked for (Unicode-aware word starts)
const CONCEPTS = ['velferd', 'skatt', 'universell', 'behovsprøv', 'omfordel', 'folketrygd', 'eldrebølg', 'fellesgod', 'pensjon', 'trygd', 'spleiselag', 'samfunnskontrakt', 'prioriter'];
const countConcepts = text => CONCEPTS.filter(c => new RegExp(`(?<!\\p{L})${c}`, 'iu').test(text)).length;

export default {
  async start(G, s) {
    s.done ??= {};
    if (s.step === 'start' || s.step === 'stations' || s.step === 'stone') {
      for (const [id, [x, z]] of Object.entries(HOSTS)) G.cast.get(id).place(x, z, Math.atan2(-x, -z));
    }
    if (s.step === 'start') {
      await G.ui.lines(C.intro);
      s.step = 'stations';
    }
  },

  async interact(G, id, s) {
    const { ui, state } = G;
    if (s.step !== 'stations' && s.step !== 'stone') return false;
    if (id === 'gudrun' && !s.done.gudrun) {
      await ui.say(C.histIntro);
      await ui.ask(C.q_folketrygd, 'proven');
      await ui.sort(C.sort_for_etter, 'proven');
      return this.station(G, s, 'gudrun');
    }
    if (id === 'guro' && !s.done.guro) {
      await ui.say(C.guroIntro);
      await ui.ask(C.q_utfordringer, 'proven');
      return this.station(G, s, 'guro');
    }
    if (id === 'solveig' && !s.done.solveig) {
      await ui.say(C.solveigIntro);
      await ui.ask(C.q_finansiering, 'proven');
      await ui.ask(C.q_omfordeling2, 'proven');
      return this.station(G, s, 'solveig');
    }
    if (id === 'tiril' && !s.done.tiril) {
      await ui.say(C.tirilIntro);
      await ui.sort(C.sort_ordninger2, 'proven');
      return this.station(G, s, 'tiril');
    }
    if ((id === 'gudrun' || id === 'lawstone') && s.done.gudrun) {
      if (s.step !== 'stone') { await ui.say(C.locked); return true; }
      await ui.lines(C.stoneIntro);
      let n = 0;
      for (;;) {
        const w = C.write;
        n = countConcepts(await ui.write(w.by, w.prompt, w.min, w.key));
        if (n >= 2) break;
        await ui.say(C.more[0], C.more[1].replace('{n}', n));
      }
      await ui.say(C.done);
      state.choices.proven = C.choice.replace('{n}', n);
      G.bonus(10, 'Teksten er skrevet');
      ui.unlock('velferdsmodell');
      await ui.lines(C.finale);
      s.step = 'done';
      G.complete();
      return true;
    }
    return false;
  },

  station(G, s, id) {
    s.done[id] = true;
    G.bonus(5, 'Stasjon fullført');
    if (STATIONS.every(k => s.done[k])) s.step = 'stone';
    return true;
  },

  wants: (G, id, s) => s.step === 'stone' && id === 'lawstone',
  label: (G, id, s) => (id === 'lawstone' && s.step === 'stone' ? 'Skriv ved lovsteinen' : undefined),
  objective(G, s) {
    if (s.step === 'stations') return C.obj.stations.replace('{n}', STATIONS.filter(k => s.done[k]).length);
    return C.obj[s.step] ?? '';
  },
  target(G, s) {
    if (s.step === 'stations') return STATIONS.find(k => !s.done[k]) ?? null;
    if (s.step === 'stone') return 'gudrun';
    return null;
  },
  markers(G, s) {
    if (s.step === 'stations') return STATIONS.filter(k => !s.done[k]);
    if (s.step === 'stone') return ['gudrun'];
    return [];
  },
};
