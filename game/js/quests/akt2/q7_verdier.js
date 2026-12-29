// Q7 – Kornet. The harvest council: three proposals built on different values,
// a vote – and no agreement. The dispute is left open until after Høstfesten.
// Afterwards Sigrid talks about what a society is, and how Nyvik's has changed.
import C from '../../../content/akt2/q7_verdier.js';

const RING = ['edvard', 'halvor', 'gunhild', 'ylva', 'ivar', 'tuva', 'jon', 'sindre', 'maja', 'kari', 'per', 'arvid', 'eilif'];
// the high seat by the fire (world/village.js: seat centre (0, -3.7), seat top 0.61 m), facing the fire
const highSeat = (G, id) => G.cast.get(id).sit(0, -3.62, 0, 0.61);

function gather(G) {
  highSeat(G, 'sigrid');
  RING.forEach((id, i) => {
    const a = -Math.PI * 0.75 + (i / (RING.length - 1)) * Math.PI * 1.5 + Math.PI;
    const r = 5.2 + (i % 2) * 0.8, x = Math.sin(a) * r, z = Math.cos(a) * r;
    G.cast.get(id).place(x, z, Math.atan2(-x, -z));
  });
}

export default {
  async start(G, s) {
    if (s.step === 'start') {
      await G.ui.lines(C.intro);
      s.step = 'meeting';
    }
    gather(G);
    G.player.place(0, 4.5, 0);
  },

  async interact(G, id, s) {
    const { ui, state, cast } = G;
    if (id !== 'sigrid') return false;
    if (s.step === 'sigrid') return this.sigrid(G, s);
    if (s.step !== 'meeting') return false;
    await ui.say(C.meeting);
    for (const l of C.proposals) { cast.get(l[0]).mood = 'prat'; await ui.say(l); cast.get(l[0]).mood = null; }
    await ui.sort(C.sort_verdier, 'verdier');
    ui.unlock('verdier');
    const vote = await ui.choose('forteller', C.vote.text, C.vote.options);
    state.choices.korn = `${C.choiceText} ${C.vote.options[vote]}.`;
    cast.get('edvard').mood = cast.get('halvor').mood = 'sint';
    await ui.lines(C.argue);
    cast.get('edvard').mood = cast.get('halvor').mood = null;
    await ui.lines(C.postpone);
    s.step = 'sigrid';
    G.save();
    return true;
  },

  // After the meeting: Sigrid on what a society is, and how Nyvik's society has changed
  async sigrid(G, s) {
    const { ui } = G;
    await ui.lines(C.sigridAfter);
    await ui.ask(C.q_samfunn, 'verdier');
    ui.unlock('samfunn');
    await ui.sort(C.sort_samfunn, 'verdier');
    ui.unlock('samfunnstyper');
    await ui.say(C.sigridEnd);
    s.step = 'done';
    G.complete();
    return true;
  },

  objective: (G, s) => C.obj[s.step] ?? '',
  target: (G, s) => (['meeting', 'sigrid'].includes(s.step) ? 'sigrid' : null),
  markers: (G, s) => (['meeting', 'sigrid'].includes(s.step) ? ['sigrid'] : []),
};
