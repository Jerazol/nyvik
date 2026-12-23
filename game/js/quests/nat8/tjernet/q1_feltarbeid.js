// Naturfag 8. trinn, akt 1, Q1 – Feltarbeid. Ingvild introduces the car-park case and Vilde; the
// pupil fetches the tools from the crate and does a square analysis in three 1×1 m squares (shore,
// water, forest edge), filling in the field notebook. Then Vilde: biotic/abiotic sort and two questions.
import C from '../../../../content/nat8/tjernet/q1_feltarbeid.js';

const IDS = Object.keys(C.squares);
const left = s => IDS.filter(id => !s.done.includes(id));
// the compass: the person to talk to, or the nearest square not yet done
function target(G, s) {
  if (s.step === 'ingvild' || s.step === 'kasse' || s.step === 'vilde') return s.step;
  if (s.step !== 'ruter') return null;
  const p = G.player.pos, sp = G.village.spots;
  return left(s).sort((a, b) => Math.hypot(sp[a].x - p.x, sp[a].z - p.z) - Math.hypot(sp[b].x - p.x, sp[b].z - p.z))[0] ?? null;
}
const task = () => ({ ...C.feltbok, tools: C.tools, columns: C.columns, squares: C.squares });

export default {
  async start(G, s) {
    s.done ??= [];
    if (s.step === 'start') {
      await G.ui.lines(C.intro);
      s.step = 'ingvild';
    }
  },

  wants: (G, id, s) => (s.step === 'kasse' && id === 'kasse') || (s.step === 'ruter' && IDS.includes(id) && !s.done.includes(id)),
  label: (G, id) => (C.squares[id] ? `Undersøk: ${G.village.spots[id].label}` : id === 'kasse' ? 'Hent feltutstyret' : undefined),

  async interact(G, id, s) {
    const { ui, state } = G;
    if (id === 'ingvild') {
      if (s.step === 'ingvild') { await ui.lines(C.ingvild1); s.step = 'kasse'; return true; }
      if (s.step === 'kasse') { await ui.say(C.ingvildWaiting); return true; }
    }
    if (id === 'kasse' && s.step === 'kasse') {
      await ui.lines(C.kasse);
      ui.unlock('ruteanalyse');
      s.step = 'ruter';
      return true;
    }
    if (s.step === 'ruter' && C.squares[id] && !s.done.includes(id)) {
      const { runFeltbok } = await import('../../../ui/nat/feltbok.js');
      const r = await ui.custom(C.feltbok.by, 'feltbok', ctx => runFeltbok({ ...ctx, task: task(), square: id, filled: s.done }));
      G.bonus(r.first ? 6 : 3, C.squares[id].name);
      s.done.push(id);
      ui.toast(C.foundToast.replace('{name}', C.squares[id].name).replace('{n}', s.done.length));
      if (s.done.length === IDS.length) s.step = 'vilde';
      return true;
    }
    if (id === 'vilde') {
      if (s.step === 'ruter') { await ui.say(C.vildeWaiting[0], C.vildeWaiting[1].replace('{n}', s.done.length)); return true; }
      if (s.step === 'vilde') {
        await ui.lines(C.vilde2);
        ui.unlock('biotisk', 'abiotisk');
        await ui.sort(C.sort_faktorar, 'feltarbeid');
        await ui.ask(C.q_blad, 'feltarbeid');
        await ui.ask(C.q_okosystem, 'feltarbeid');
        ui.unlock('okosystem');
        state.choices.feltarbeid = C.choiceText;
        await ui.lines(C.outro);
        s.step = 'done';
        G.complete();
        return true;
      }
    }
    return false;
  },

  objective(G, s) {
    if (s.step === 'ruter') return C.obj.step_ruter.replace('{n}', s.done.length);
    return C.obj['step_' + s.step] ?? '';
  },
  target,
  markers(G, s) {
    if (s.step === 'ruter') return left(s);
    const t = target(G, s);
    return t ? [t] : [];
  },
};
