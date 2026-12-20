// Act I Q1 – «Hvem er jeg?». Wake up without memory, find Gyda by the fjord,
// learn what identity is, sort Embla's personal and social identity.
import C from '../../../content/akt1/q1_identitet.js';

export default {
  async start(G, s) {
    if (s.step === 'start') {
      await G.ui.lines(C.intro);
      s.step = 'aslak';
    }
  },

  async interact(G, id, s) {
    const { ui } = G;
    if (s.step === 'aslak' && id === 'aslak') {
      await ui.lines(C.aslak);
      s.step = 'gyda'; return true;
    }
    if ((s.step === 'aslak' || s.step === 'gyda') && id === 'gyda') {
      await ui.lines(C.gyda);
      await ui.ask(C.q_identitet, 'identitet');
      ui.unlock('identitet');
      await ui.lines(C.gyda2);
      await ui.sort(C.sort_identitet, 'identitet');
      ui.unlock('personlig_identitet', 'sosial_identitet');
      await ui.ask(C.q_utvikling, 'identitet');
      await ui.lines(C.outro);
      s.step = 'done'; G.complete(); return true;
    }
    return false;
  },

  objective: (G, s) => (s.step === 'aslak' ? C.obj.wake : C.obj.gyda),
  target: (G, s) => (s.step === 'aslak' ? 'aslak' : s.step === 'gyda' ? 'gyda' : null),
  markers: (G, s) => (s.step === 'aslak' ? ['aslak', 'gyda'] : s.step === 'gyda' ? ['gyda'] : []),
};
