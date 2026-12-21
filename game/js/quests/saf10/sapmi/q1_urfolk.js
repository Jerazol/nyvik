// 10. trinn, akt 4, Q1 – Hva er et urfolk? Ánde shows the herd (GPS collars, a modern business),
// Elle explains the herding year and the siida, and the pupil sorts what makes an Indigenous
// people – and which groups in Norway are national minorities.
import C from '../../../../content/saf10/sapmi/q1_urfolk.js';

export default {
  async start(G, s) {
    const A = G.sapmi.at;
    if (s.step === 'start') { await G.ui.lines(C.intro); s.step = 'ande'; }
    if (s.step !== 'ande') G.cast.get('ande').place(A.ande_camp.x, A.ande_camp.z, Math.atan2(G.sapmi.corral.x - A.ande_camp.x, G.sapmi.corral.z - A.ande_camp.z));
    G.cast.get('elle').place(A.elle.x, A.elle.z, Math.atan2(G.sapmi.camp.x - A.elle.x, G.sapmi.camp.z - A.elle.z));
  },

  wants: (G, id, s) => s.step === 'flokken' && id === 'flokken',

  async interact(G, id, s) {
    const { ui, state } = G;
    if (id === 'ande' && s.step === 'ande') {
      await ui.lines(C.ande1);
      ui.unlock('bures', 'sapmi');
      const A = G.sapmi.at;
      G.cast.get('ande').place(A.ande_camp.x, A.ande_camp.z, 0);
      s.step = 'camp'; return true;
    }
    if (id === 'ande' && s.step === 'camp') { s.step = 'flokken'; return this.interact(G, 'flokken', s); }
    if ((id === 'flokken' || id === 'ande') && s.step === 'flokken') {
      await ui.lines(C.flokken);
      ui.unlock('reindrift');
      s.step = 'elle'; return true;
    }
    if (id === 'elle' && s.step === 'elle') {
      await ui.lines(C.elle1);
      ui.unlock('siida', 'boazu', 'giitu', 'lavvu');
      s.step = 'quiz'; return true;
    }
    if (id === 'ande' && s.step === 'quiz') {
      await ui.lines(C.quizIntro);
      await ui.ask(C.q_urfolk, 'urfolk');
      ui.unlock('urfolk');
      await ui.sort(C.sort_grupper, 'urfolk');
      ui.unlock('nasjonal_minoritet');
      state.choices.urfolk = C.choiceText;
      await ui.say(C.outro);
      s.step = 'done'; G.complete(); return true;
    }
    return false;
  },

  objective: (G, s) => C.obj[s.step] ?? '',
  target: (G, s) => ({ ande: 'ande', camp: 'ande', flokken: 'flokken', elle: 'elle', quiz: 'ande' }[s.step] ?? null),
  markers: (G, s) => ({ ande: ['ande'], camp: ['ande'], flokken: ['flokken'], elle: ['elle'], quiz: ['ande'] }[s.step] ?? []),
};
