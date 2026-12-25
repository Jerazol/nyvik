// Q2 – Uskrevne regler. Find four unwritten norms by following or breaking them;
// whichever you do, the reaction you get (a sanction) goes into your notebook.
import C from '../../../content/akt2/q2_normer.js';

const NORM_IDS = Object.keys(C.norms);

export default {
  async start(G, s) {},

  async interact(G, id, s) {
    const { ui, state } = G;
    if (s.step === 'start' && id === 'sigrid') {
      await ui.lines(C.sigrid1);
      G.addRole('innbygger', true);
      ui.unlock('norm');
      ui.toast(C.tips);
      s.step = 'hunt';
      return true;
    }
    if (s.step !== 'hunt') return false;
    if (id === 'lawstone') {
      await ui.lines(C.laws);
      // the rules the pupil carved in Act I are still there, at the top of the stone
      const old = G.peek('akt1')?.choices?.regler;
      if (old) await ui.say('forteller', `${C.oldRules} ${old.replace(/^[^:]*:\s*/, '')}`);
      if (!s.laws) { s.laws = true; state.choices.lover = `${C.lawsChoice} ${C.lawCards.join(' ')}`; ui.toast('📝 Tre lover skrevet inn i notatboka'); }
      return true;
    }
    if (NORM_IDS.includes(id) && !state.norms.includes(id)) {
      const n = C.norms[id];
      const pick = await ui.choose('forteller', n.prompt, n.options);
      const followed = pick === (n.good ?? 0);
      await ui.lines(followed ? n.follow : n.break);
      state.norms.push(id);
      G.sanction({ text: followed ? n.sanctionFollow : n.sanctionBreak, formal: false, positive: followed });
      state.choices['norm_' + id] = `${followed ? 'Du fulgte' : 'Du brøt'} normen «${n.card}»`;
      ui.toast(`📝 Ny norm i notatboka: ${n.card}`);
      return true;
    }
    if (id === 'sigrid' && this.ready(G, s)) {
      await ui.lines(C.sigrid2);
      await ui.sort({
        ...C.sort_normer,
        items: [...C.lawCards.map(t => [t, 0]), ...NORM_IDS.map(i => [C.norms[i].card, 1])],
      }, 'normer');
      ui.unlock('formell_norm', 'uformell_norm');
      await ui.ask(C.q_norm, 'normer');
      await ui.lines(C.outro);
      s.step = 'done';
      G.complete();
      return true;
    }
    return false;
  },
  ready: (G, s) => s.laws && NORM_IDS.every(i => G.state.norms.includes(i)),

  wants: (G, id, s) => s.step === 'hunt' && (id === 'lawstone' || (NORM_IDS.includes(id) && !G.state.norms.includes(id))),
  label(G, id, s) {
    if (s.step !== 'hunt') return null;
    if (id === 'lawstone') return 'Les lovsteinen';
    return { well: 'Hent vann i brønnen', door_vakt: 'Gå inn til Halvor', seat: 'Sett deg ved bålet', table: 'Spis kveldsmat hos Gunhild' }[id] ?? null;
  },
  objective(G, s) {
    if (s.step === 'start') return C.obj.start;
    if (this.ready(G, s)) return C.obj.back;
    const found = NORM_IDS.filter(i => G.state.norms.includes(i)).length;
    return `${C.obj.hunt} (${found}/4)` + (s.laws ? '' : ' · ' + C.obj.laws) + (found < 4 ? ' · ' + C.obj.tips : '');
  },
  target(G, s) {
    if (s.step === 'start' || this.ready(G, s)) return 'sigrid';
    if (!s.laws) return 'lawstone';
    return null;                      // exploring: the pupil looks for the norms without help
  },
  markers(G, s) {
    if (s.step === 'start' || this.ready(G, s)) return ['sigrid'];
    return s.laws ? [] : ['lawstone'];
  },
};
