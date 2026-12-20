// Act III Q4 – De tre nøklene. Deliver the law key, the governing key and the judging key
// to the right house; a wrong key gets an explanation instead of a punishment.
import C from '../../../content/akt3/q4_maktfordeling.js';

const HOUSES = Object.keys(C.houses);

function placeKeepers(G) {
  for (const h of HOUSES) {
    const d = G.village.spots['door_' + h];
    G.cast.get(C.houses[h].keeper).place(d.x + 1.2, d.z + 0.6);
  }
}

export default {
  async start(G, s) {
    s.delivered ??= {};
    if (s.step === 'deliver') { placeKeepers(G); G.carryItem(this.keyLabel(s), 'key'); }
  },
  keyLabel: s => `${3 - Object.keys(s.delivered).length} nøkler`,

  async interact(G, id, s) {
    const { ui } = G;
    if (s.step === 'start' && id === 'sigrid') {
      await ui.lines(C.intro);
      placeKeepers(G);
      G.carryItem(this.keyLabel(s), 'key');
      s.step = 'deliver'; return true;
    }
    if (s.step === 'deliver') {
      const house = HOUSES.find(h => id === 'door_' + h || id === C.houses[h].keeper);
      if (!house || s.delivered[house]) return false;
      const H = C.houses[house];
      await ui.say(H.hello);
      const left = C.keys.map((k, i) => i).filter(i => !Object.values(s.delivered).includes(i));
      let pick;
      while ((pick = left[await ui.choose('forteller', C.keyPrompt, left.map(i => C.keys[i]))]) !== H.key) {
        await ui.say(C.wrongKey[pick]); s.wrong = true;
      }
      await ui.say(C.rightKey);
      s.delivered[house] = pick;
      G.carryItem(Object.keys(s.delivered).length < 3 ? this.keyLabel(s) : null, 'key');
      if (HOUSES.every(h => h in s.delivered)) s.step = 'back';
      return true;
    }
    if (s.step === 'back' && id === 'sigrid') {
      await ui.lines(C.sigrid);
      ui.unlock('maktfordeling');
      await ui.sort(C.sort_oppgaver, 'nokler');
      ui.unlock('lovgivende', 'utovende', 'dommende');
      await ui.ask(C.q_hvorfor, 'nokler');
      await ui.ask(C.q_norge, 'nokler');
      await ui.lines(C.outro);
      G.state.choices.nokler = s.wrong ? 'Du prøvde deg fram med nøklene til du fant riktig hus for hver makt.' : 'Du leverte alle tre nøklene til riktig hus på første forsøk.';
      s.step = 'done'; G.complete(); return true;
    }
    return false;
  },

  wants: (G, id, s) => s.step === 'deliver' && HOUSES.some(h => id === 'door_' + h && !(h in s.delivered)),
  label: (G, id, s) => (s.step === 'deliver' && id.startsWith('door_') ? `Lever nøkkel: ${C.houseNames[id.slice(5)]}` : null),
  objective(G, s) {
    if (s.step === 'deliver') return `${C.obj.deliver} (${Object.keys(s.delivered).length}/3)`;
    return C.obj[s.step] ?? '';
  },
  markers: (G, s) => (s.step === 'deliver' ? HOUSES.filter(h => !(h in s.delivered)).map(h => 'door_' + h) : s.step === 'done' ? [] : ['sigrid']),
  target(G, s) { return this.markers(G, s)[0] ?? null; },
};
