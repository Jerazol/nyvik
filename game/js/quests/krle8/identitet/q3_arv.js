// KRLE 8. trinn, akt II, Q3 – Arv og miljø. At the bicycle workshop (the old smithy) Tiril shows the portrait
// wall of the smed family. The pupil sorts ten traits into heredity, environment or both
// (ui/krle/identitet_venn.js), answers one question, names some of their roles, and picks one thing that
// shaped them that they did not choose (not graded).
import C from '../../../../content/krle8/identitet/q3_arv.js';
import { record } from '../../krle/felles.js';
import { inTown, placeAt } from './felles.js';

function placeTiril(G) { const a = G.ident.at; placeAt(G, 'tiril', a.tiril, a.portretter); }

export default {
  async start(G, s) {
    if (s.step === 'start') { inTown(G); await G.ui.lines(C.call); s.step = 'tiril'; }
    if (s.step === 'tiril') placeTiril(G);
  },

  wants: (G, id, s) => id === 'portretter' && s.step === 'tiril',
  label(G, id, s) {
    if (s.step === 'tiril' && (id === 'portretter' || id === 'tiril')) return 'Se på portrettveggen med Tiril';
    return undefined;
  },

  async interact(G, id, s) {
    const { ui, state } = G;
    if (s.step === 'tiril' && (id === 'portretter' || id === 'tiril')) {
      await ui.lines(C.tiril1);
      const { runVenn2 } = await import('../../../ui/krle/identitet_venn.js');
      const r = await ui.custom('tiril', 'venn2', ctx => runVenn2({ ...ctx, task: C.venn }));
      state.results.push({ quest: 'arv', q: C.venn.title, firstTry: r.first });
      G.bonus(r.first ? 10 : 5, 'Arv og miljø sortert');
      ui.unlock('arv', 'miljo');
      await ui.lines(C.tiril2);
      ui.unlock('tvillinger');
      await ui.ask(C.q_begge, 'arv');
      await ui.lines(C.rolesAsk);
      s.roles = await ui.pickSome(C.roles.by, C.roles.text, C.roles.options, 3);
      ui.unlock('rolle');
      await ui.lines(C.rolesReply);
      s.shaped = await ui.choose(C.shaped.by, C.shaped.text, C.shaped.options);
      await ui.lines(C.shapedReply);
      record(G, ...C.clip);
      state.choices.arv = C.choiceText;
      s.step = 'done';
      G.complete();
      return true;
    }
    return false;
  },

  objective: (G, s) => C.obj['step_' + s.step] ?? '',
  target: (G, s) => (s.step === 'tiril' ? 'portretter' : null),
  markers: (G, s) => (s.step === 'tiril' ? ['portretter'] : []),
};
