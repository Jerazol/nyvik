// Q5 – Tre steder på én gang. Evening: three roles call at once and a timer runs.
// Whatever you choose, someone is disappointed – that is the role conflict.
import C from '../../../content/akt2/q5_rollekonflikt.js';

const PLACES = {
  smia:   { x: 13.5, z: -2.5, r: 4.5 },
  baalet: { x: 0, z: 0, r: 5.5 },
  brygga: { x: 4, z: 38, r: 4.5 },
};
const WHO = { smia: 'ivar', baalet: 'ylva', brygga: 'sindre' };

export default {
  async start(G, s) {
    if (s.step === 'start') {
      await G.ui.say(C.intro);
      await G.sky.setTime('kveld', 5);
      G.state.day = 'kveld';
      G.cast.get('ylva').place(2.2, 2.2);
      await G.ui.lines(C.calls);
      await G.ui.say(C.choosePrompt);
      s.step = 'timer';
    }
    if (s.step === 'timer') { s.t = C.seconds; G.cast.get('ylva').place(2.2, 2.2); }
  },

  update(G, dt, s) {
    if (s.step !== 'timer' || G.busy()) return;
    s.t -= dt;
    G.ui.timer(Math.max(0, s.t));
    const p = G.player.pos;
    for (const [k, pl] of Object.entries(PLACES)) {
      if (Math.hypot(p.x - pl.x, p.z - pl.z) < pl.r) return void G.run(() => this.arrive(G, s, k));
    }
    if (s.t <= 0) G.run(() => this.arrive(G, s, null));
  },

  async arrive(G, s, place) {
    const { ui, state } = G;
    ui.timer(null);
    s.step = 'gunhild';
    if (place) {
      await ui.lines(C.places[place].happy);
      await ui.say(C.later);
      for (const [k, who] of Object.entries(WHO)) if (k !== place) await ui.say(C.disappointed[who]);
      state.choices.kveld = `${C.choiceText} ${C.places[place].label.toLowerCase()}.`;
    } else {
      await ui.say(C.none);
      for (const who of Object.values(WHO)) await ui.say(C.disappointed[who]);
      state.choices.kveld = C.choiceNone;
    }
    G.cast.get('ylva').place(-8.6, 11.2);
  },

  async interact(G, id, s) {
    const { ui } = G;
    if (s.step === 'timer' && Object.values(WHO).includes(id)) {
      await ui.say(id, C.calls.find(c => c[0] === id)[1]);
      return true;
    }
    if (s.step === 'gunhild' && id === 'gunhild') {
      await ui.lines(C.gunhild);
      await ui.ask(C.q_konflikt, 'konflikt');
      ui.unlock('rollekonflikt');
      const own = G.state.ownRoles ?? [];
      const list = own.map(r => r.toLowerCase()).join(', ').replace(/, ([^,]*)$/, ' og $1');
      await ui.write(C.write.by, own.length >= 2 ? C.write.promptOwn.replace('{roller}', list) : C.write.prompt, C.write.min, C.write.key);
      await ui.lines(C.outro);
      await G.sky.setTime('dag', 4);
      G.state.day = 'dag';
      s.step = 'done';
      G.complete();
      return true;
    }
    return false;
  },

  objective: (G, s) => (s.step === 'timer' ? C.obj.timer : s.step === 'gunhild' ? C.obj.gunhild : ''),
  target: (G, s) => (s.step === 'gunhild' ? 'gunhild' : null),
  markers: (G, s) => (s.step === 'timer' ? Object.values(WHO) : s.step === 'gunhild' ? ['gunhild'] : []),
};
