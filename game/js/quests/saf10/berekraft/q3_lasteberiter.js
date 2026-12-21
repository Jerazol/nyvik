// 10. trinn, akt 3, Q3 – Låste beiter. Winter holiday on the Sara family's winter pasture inland:
// rain on snow has frozen to ice. Dig in three places, find open grazing on the ridge, lead the herd
// there (the herd follows the player), then see Storfjellet with the planned wind farm in Ánde's app.
import C from '../../../../content/saf10/berekraft/q3_lasteberiter.js';
import { onMountain, homeAgain, travel, stand } from './common.js';

const DIGS = Object.keys(C.digs);
const PEOPLE = ['elle', 'ande'];
const near = (a, b, r) => Math.hypot(a.x - b.x, a.z - b.z) < r;

function winter(G) {
  const S = G.storfjellet;
  onMountain(G, 'vinter', PEOPLE);
  S.herdAt(-14, 14);
}

export default {
  async start(G, s) {
    s.dug ??= [];
    const S = G.storfjellet;
    if (s.step === 'start') {
      await G.ui.lines(C.intro);
      await travel(G, C.travel, () => { winter(G); stand(G, S.spots.arrive, S.spots.elle); });
      await G.ui.lines(C.arrive);
      s.step = 'dig';
    } else if (['dig', 'lead', 'elle2'].includes(s.step)) {
      winter(G);
      if (s.step === 'lead') S.herdFollow(G.player.pos);
      if (s.step === 'elle2') { const p = S.spots.pasture; S.gather(p.x, p.z); this.elleAtPasture(G); }
    }
  },
  elleAtPasture(G) { const p = G.storfjellet.spots.pasture; G.cast.get('elle').place(p.x + 3, p.z - 4, Math.atan2(-3, 4)); G.cast.get('ande').place(p.x + 5, p.z - 2.5, Math.atan2(-5, 2.5)); },

  wants: (G, id, s) => s.step === 'dig' && DIGS.includes(id) && !s.dug.includes(id),
  label: (G, id, s) => (DIGS.includes(id) && s.step === 'dig' ? 'Grav i snøen' : undefined),

  update(G, dt, s) {
    const S = G.storfjellet;
    S.update(dt);
    if (s.step === 'lead' && !G.busy() && near(G.player.pos, S.spots.pasture, 6)) G.run(() => this.arrive(G, s));
  },

  async arrive(G, s) {
    const S = G.storfjellet, p = S.spots.pasture;
    for (let t = 0; t < 60 && !near(S.herdCentre(), p, 9); t++) await G.wait(100);   // let the herd catch up (max 6 s)
    S.herdFollow(null); S.gather(p.x, p.z);
    this.elleAtPasture(G);
    await G.ui.say(C.arrived);
    G.bonus(10, 'Flokken er på beite');
    G.state.choices.beiter = C.choiceText;
    s.step = 'elle2';
  },

  async interact(G, id, s) {
    const { ui } = G, S = G.storfjellet;
    if (s.step === 'dig' && C.digs[id] && !s.dug.includes(id)) {
      await ui.say('forteller', C.digs[id].text);
      s.dug.push(id);
      if (s.dug.length === DIGS.length) {
        await ui.say(C.digDone);
        await ui.lines(C.lead);
        S.herdFollow(G.player.pos);
        s.step = 'lead';
      }
      return true;
    }
    if (s.step === 'lead') return id === 'grav_c' || PEOPLE.includes(id);   // the herd is on its way – nothing to say
    if (s.step === 'elle2' && PEOPLE.includes(id)) {
      await ui.lines(C.elle2);
      await ui.ask(C.q_klima, 'beiter');
      ui.unlock('klimaendringer', 'laste_beiter', 'reindrift', 'siida');
      await ui.lines(C.elle3);
      await travel(G, C.farmView, () => {
        S.setSeason('sommar'); S.showFarm(true); S.herdAt(-22, 28);
        const v = S.at(...S.view.from);
        stand(G, v, S.at(...S.view.to)); G.player.pitch = 0.12;
        G.cast.get('ande').place(v.x + 1.4, v.z + 0.6, Math.atan2(-1.4, -0.6)); G.cast.get('elle').show(false);
      });
      await ui.lines(C.farm);
      await ui.ask(C.q_ressurser, 'beiter');
      await travel(G, C.home, () => {
        homeAgain(G, PEOPLE);
        G.player.place(4, -18, Math.atan2(-5, 7));
      });
      s.step = 'done';
      G.complete();
      return true;
    }
    return false;
  },

  objective(G, s) {
    if (s.step === 'dig') return C.obj.dig.replace('{n}', s.dug.length);
    return C.obj[s.step] ?? '';
  },
  target(G, s) {
    if (s.step === 'dig') return DIGS.find(d => !s.dug.includes(d)) ?? null;
    if (s.step === 'lead') return 'grav_c';
    if (s.step === 'elle2') return 'elle';
    return null;
  },
  markers(G, s) {
    if (s.step === 'dig') return DIGS.filter(d => !s.dug.includes(d));
    if (s.step === 'elle2') return ['elle'];
    return [];
  },
};
