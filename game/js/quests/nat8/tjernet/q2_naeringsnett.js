// Naturfag 8. trinn, akt 1, Q2 – Kven et kven? Ingvild: build a food chain, then a food web, then the
// frogs disappear (ui/nat/nett.js) and one question. Vilde: decomposers – sort producers / consumers /
// decomposers and one question. Ingvild again: the web is a model – what does it leave out?
import C from '../../../../content/nat8/tjernet/q2_naeringsnett.js';

const target = (G, s) => ({ ingvild: 'ingvild', vilde: 'vilde', ingvild2: 'ingvild' })[s.step] ?? null;

export default {
  start(G, s) { if (s.step === 'start') s.step = 'ingvild'; },

  async interact(G, id, s) {
    const { ui, state } = G;
    if (id === 'ingvild' && s.step === 'ingvild') {
      await ui.lines(C.ingvild1);
      const { runNett } = await import('../../../ui/nat/nett.js');
      const r = await ui.custom(C.web.by, 'nett', ctx => runNett({ ...ctx, task: C.web }));
      G.bonus(r.first ? 10 : 5, 'Næringsnettet');
      ui.unlock('naeringskjede', 'naeringsnett');
      await ui.ask(C.q_pil, 'nett');
      s.step = 'vilde';
      return true;
    }
    if (id === 'ingvild' && s.step === 'vilde') { await ui.say(C.ingvildWaiting); return true; }
    if (id === 'vilde' && s.step === 'vilde') {
      await ui.lines(C.vilde1);
      await ui.sort(C.sort_roller, 'nett');
      ui.unlock('produsent', 'konsument', 'nedbryter');
      await ui.ask(C.q_nedbrytar, 'nett');
      s.step = 'ingvild2';
      return true;
    }
    if (id === 'vilde' && s.step === 'ingvild2') { await ui.say(C.vildeWaiting); return true; }
    if (id === 'ingvild' && s.step === 'ingvild2') {
      await ui.lines(C.ingvild2);
      await ui.ask(C.q_modell, 'nett');
      ui.unlock('modell');
      state.choices.nett = C.choiceText;
      await ui.lines(C.outro);
      s.step = 'done';
      G.complete();
      return true;
    }
    return false;
  },
  objective: (G, s) => C.obj['step_' + s.step] ?? '',
  target,
  markers(G, s) { const t = target(G, s); return t ? [t] : []; },
};
