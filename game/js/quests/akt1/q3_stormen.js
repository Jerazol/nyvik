// Act I Q3 – «Stormen». The log is too heavy for one person: recruit Mira, Amir and Siri
// (one question each), lift it together, build the shelter while the storm comes in.
import C from '../../../content/akt1/q3_stormen.js';
import { HELPERS, yawTo } from './shared.js';
import { LOG, SHELTER } from '../../world/camp.js';

const R = Object.fromEntries(C.recruits.map(r => [r.id, r]));

// The three helpers take their places round the log (two on the far side, one on the near side),
// facing it, so it is clear that everyone lifts together.
// The log lies along (cos .4, -sin .4); places are [along, across], across > 0 towards the player.
async function gatherAtLog(G) {
  const ax = [Math.cos(0.4), -Math.sin(0.4)], sd = [Math.sin(0.4), Math.cos(0.4)];
  const at = (a, b) => [LOG.x + ax[0] * a + sd[0] * b, LOG.z + ax[1] * a + sd[1] * b];
  const places = { mira: [-1.7, -0.95], amir: [1.7, -0.95], siri: [1.7, 0.95] };   // [along, across]
  // the player steps back a little on the near side, so all three are in view
  const [px, pz] = at(-0.6, 3.6);
  G.player.place(px, pz, yawTo(px, pz, ...at(0, 0)));
  G.player.pitch = -0.2;
  const walks = Object.entries(places).map(([n, [a, b]]) => { const p = G.cast.get(n); p.follow(false); return p.walkTo(...at(a, b), 2.2); });
  await Promise.race([Promise.all(walks), new Promise(r => setTimeout(r, 2500))]);
  for (const [n, [a, b]] of Object.entries(places)) {   // in case someone got stuck on the way
    const [x, z] = at(a, b), [tx, tz] = at(a, 0);
    G.cast.get(n).place(x, z, Math.atan2(tx - x, tz - z));   // facing the log
  }
}

export default {
  async start(G, s) {
    s.joined ??= [];
    if (s.step === 'start') s.step = 'aslak';
    s.joined.forEach((id, i) => G.cast.get(id).follow(true, i));
    if (s.step === 'aslak' || s.step === 'log' || s.step === 'recruit') G.sky.setTime('kveld', 6), G.state.day = 'kveld';
  },

  async interact(G, id, s) {
    const { ui, cast, village } = G;
    if (s.step === 'aslak' && id === 'aslak') {
      await ui.lines(C.aslak);
      G.sky.setTime('kveld', 8); G.state.day = 'kveld';
      village.setStorm(0.15);
      s.step = 'log'; return true;
    }
    if (s.step === 'log' && id === 'log') {
      await ui.lines(C.logAlone);
      s.step = 'recruit'; return true;
    }
    if (s.step === 'recruit' && id === 'log') { await ui.say(C.logNotAll); return true; }
    if (s.step === 'recruit' && HELPERS.includes(id) && !s.joined.includes(id)) {
      const r = R[id];
      await ui.lines(r.talk);
      await ui.ask(r.q, 'stormen');
      ui.unlock(r.term);
      await ui.say(r.join);
      s.joined.push(id); cast.get(id).follow(true, s.joined.length - 1);
      if (s.joined.length === HELPERS.length) s.step = 'lift';
      return true;
    }
    if (s.step === 'lift' && id === 'log') {
      await gatherAtLog(G);
      await ui.say(C.liftReady);
      await ui.lines(C.lift);
      ui.close();
      await ui.fade(C.carry, async () => {
        G.sky.setTime('storm', 2); G.state.day = 'storm';
        village.setStorm(0.45);
        // the helpers stand round the building site; the player watches from beside the fire
        const spots = { mira: [-2.2, -3.6], amir: [2.2, -3.6], siri: [-3.6, -6.2], aslak: [3.6, -6.2] };
        for (const [n, [x, z]] of Object.entries(spots)) { const p = cast.get(n); p.follow(false); p.place(x, z); p.face(SHELTER.x, SHELTER.z); }
        G.player.place(2.4, 1.2, yawTo(2.4, 1.2, SHELTER.x, SHELTER.z));
        G.player.pitch = 0.05;
      });
      await ui.lines(C.build);
      ui.close();
      await village.buildShelter();
      village.setStorm(1);
      await ui.lines(C.storm);
      s.step = 'done'; G.complete(); return true;
    }
    return false;
  },

  wants: (G, id, s) => id === 'log' && ['log', 'recruit', 'lift'].includes(s.step),
  label: (G, id, s) => (id === 'log' ? (s.step === 'lift' ? 'Løft stokken sammen' : 'Prøv å løfte stokken') : null),
  objective: (G, s) => ({ aslak: C.obj.aslak, log: C.obj.log, recruit: `${C.obj.recruit} (${s.joined.length}/3)`, lift: C.obj.lift }[s.step] ?? ''),
  target: (G, s) => {
    if (s.step === 'aslak') return 'aslak';
    if (s.step === 'log' || s.step === 'lift') return 'log';
    if (s.step === 'recruit') return HELPERS.find(h => !s.joined.includes(h)) ?? null;
    return null;
  },
  markers: (G, s) => (s.step === 'aslak' ? ['aslak'] : s.step === 'log' || s.step === 'lift' ? ['log'] : s.step === 'recruit' ? HELPERS.filter(h => !s.joined.includes(h)) : []),
};
