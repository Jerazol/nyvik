// Q4 – Eplene til Edvard. Group pressure in three escalating rounds; every path
// gives sanctions (formal or informal, positive or negative) that are sorted at the end.
import C from '../../../content/akt2/q4_gruppepress.js';

export default {
  async start(G, s) {},

  async interact(G, id, s) {
    const { ui, state } = G;
    const S = k => G.sanction(C.sanctions[k]);
    if (s.step === 'start' && (id === 'sindre' || id === 'maja')) {
      if (G.role() !== 'venn') { await ui.say(C.needVenn); return true; }
      await ui.lines(C.dare);
      for (let round = 0; round < C.pressure.length; round++) {
        const pick = await ui.choose('sindre', C.pressure[round], C.answers.map(a => a.du));
        const a = C.answers[pick];
        if (a.kind === 'ja') {
          await ui.say('du', a.du);
          s.step = 'steal';
          s.rounds = round + 1;
          return true;
        }
        await ui.say('du', a.du);
        if (round < C.pressure.length - 1) { await ui.say(C.replies[a.kind]); S('kjedelig'); }
      }
      await ui.lines(C.majaSupport);
      S('maja');
      state.choices.epler = C.choices.nei;
      s.step = 'gift';
      return true;
    }
    if (s.step === 'steal' && id === 'stand') {
      const pick = await ui.choose('forteller', C.standPrompt, C.standOptions);
      if (pick === 0) {
        const halvor = G.cast.get('halvor');
        halvor.place(14.5, 17.5);
        await ui.lines(C.caught);
        S('bot'); S('gjengen');
        state.choices.epler = C.choices.stjal;
        s.step = 'halvor';
      } else {
        await ui.lines(C.backedOut);
        S('feiging'); S('maja');
        state.choices.epler = C.choices.snudde;
        s.step = 'gift';
      }
      return true;
    }
    if (s.step === 'gift' && id === 'edvard') {
      await ui.say(C.edvardGift);
      S('gave');
      G.bonus(5, 'Ærlighet lønner seg');
      s.step = 'halvor';
      return true;
    }
    if (s.step === 'halvor' && id === 'halvor') {
      await ui.lines(C.halvorIntro);
      ui.unlock('sanksjon');
      const cat = x => x.formal ? (x.positive ? 0 : 1) : (x.positive ? 2 : 3);
      const own = state.sanctions.slice(-5).map(x => ['📝 ' + x.text, cat(x)]);
      await ui.sort({ ...C.sort_sanksjon, items: [...C.sort_sanksjon.items, ...own] }, 'press');
      await ui.ask(C.q_press, 'press');
      ui.unlock('gruppepress');
      await ui.say(C.outro);
      G.cast.get('halvor').place(-17.5, -1.5);
      s.step = 'done';
      G.complete();
      return true;
    }
    return false;
  },

  wants: (G, id, s) => s.step === 'steal' && id === 'stand',
  label: (G, id, s) => (id === 'stand' && s.step === 'steal' ? 'Ta et eple' : null),
  objective(G, s) {
    if (s.step === 'start') return G.role() === 'venn' ? C.obj.start : C.obj.startRole;
    return { steal: C.stealObjective, gift: C.obj.gift, halvor: C.obj.halvor }[s.step];
  },
  target: (G, s) => ({ start: 'sindre', steal: 'stand', gift: 'edvard', halvor: 'halvor' }[s.step]),
  markers: (G, s) => [{ start: 'sindre', steal: 'stand', gift: 'edvard', halvor: 'halvor' }[s.step]].filter(Boolean),
};
