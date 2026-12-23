// Naturfag 8. trinn, akt 1, Q6 – Mangfoldet. Vilde: count species in the forest square and in the
// spruce plantation's square (ui/nat/arter.js), compare, one question. Ingvild at the crate: two potato
// fields and the late blight (ui/nat/potet.js), two questions. Then the class meets at the car-park sign:
// both sides are heard, the pupil picks the class's recommendation and writes it (concept hint, saved
// for the teacher). The recommendation decides the mayor's answer in q7.
import C from '../../../../content/nat8/tjernet/q6_mangfald.js';
import { writeWithHint } from '../../nat/fritekst.js';

const IDS = Object.keys(C.arter.squares);
const left = s => IDS.filter(id => !s.done.includes(id));
const near = (G, spot, dx, dz) => { const p = G.village.spots[spot]; return [p.x + dx, p.z + dz, Math.atan2(-dx, -dz)]; };
function placeField(G) {
  G.cast.get('vilde').place(...near(G, 'ruta_skog', 1.2, 1.0));
  G.cast.get('ingvild').place(...near(G, 'kasse', -1.0, 0.9));
}
function placeAtSign(G) {
  for (const [id, dx, dz] of [['ingvild', 1.6, 0.4], ['kaja', -1.4, 1.2], ['sander', 0.4, 2.0], ['even', -1.8, -0.4]]) G.cast.get(id).place(...near(G, 'skilt', dx, dz));
}
function target(G, s) {
  if (s.step === 'ruter') {
    const p = G.player.pos, sp = G.village.spots;
    return left(s).sort((a, b) => Math.hypot(sp[a].x - p.x, sp[a].z - p.z) - Math.hypot(sp[b].x - p.x, sp[b].z - p.z))[0] ?? null;
  }
  return ({ vilde: 'vilde', vilde2: 'vilde', ingvild: 'ingvild', skilt: 'skilt' })[s.step] ?? null;
}

export default {
  async start(G, s) {
    s.done ??= []; s.counts ??= {};
    if (s.step === 'start') { await G.ui.lines(C.call); s.step = 'vilde'; }
    if (s.step === 'skilt') placeAtSign(G); else placeField(G);
  },

  wants: (G, id, s) => (s.step === 'ruter' && IDS.includes(id) && !s.done.includes(id)) || (s.step === 'skilt' && id === 'skilt'),
  label(G, id, s) {
    if (s.step === 'ruter' && C.arter.squares[id]) return `Tell arter: ${C.arter.squares[id].name}`;
    if (s.step === 'skilt' && id === 'skilt') return 'Skriv anbefalingen';
    return undefined;
  },

  async interact(G, id, s) {
    const { ui, state } = G;
    if (id === 'vilde' && s.step === 'vilde') { await ui.lines(C.vilde1); s.step = 'ruter'; return true; }
    if (id === 'vilde' && s.step === 'ruter') { await ui.say(C.vildeWaiting[0], C.vildeWaiting[1].replace('{n}', s.done.length)); return true; }
    if (s.step === 'ruter' && IDS.includes(id) && !s.done.includes(id)) {
      const { runArter } = await import('../../../ui/nat/arter.js');
      const r = await ui.custom(C.arter.by, 'arter', ctx => runArter({ ...ctx, task: C.arter, square: id, filled: s.done }));
      G.bonus(5, C.arter.squares[id].name);
      s.done.push(id); s.counts[id] = r.species;
      ui.toast(C.ruteToast.replace('{name}', C.arter.squares[id].name.toLowerCase()).replace('{n}', s.done.length));
      if (!left(s).length) s.step = 'vilde2';
      return true;
    }
    if (id === 'vilde' && s.step === 'vilde2') {
      await ui.lines(C.vilde2);
      await ui.ask(C.q_biologisk, 'mangfald');
      ui.unlock('biologisk_mangfold');
      await ui.say(C.vildeDone);
      s.step = 'ingvild';
      return true;
    }
    if (id === 'vilde' && (s.step === 'ingvild' || s.step === 'skilt')) { await ui.say(s.step === 'ingvild' ? C.vildeDone : C.ingvildDone); return true; }
    if (id === 'ingvild' && s.step === 'ingvild') {
      await ui.lines(C.ingvild1);
      const { runPotet } = await import('../../../ui/nat/potet.js');
      await ui.custom(C.potet.by, 'potet', ctx => runPotet({ ...ctx, task: C.potet }));
      await ui.ask(C.q_variert, 'mangfald');
      ui.unlock('genetisk_mangfold');
      await ui.ask(C.q_skilnad, 'mangfald');
      await ui.say(C.ingvildDone);
      await ui.fade(C.signFade, async () => placeAtSign(G));
      s.step = 'skilt';
      return true;
    }
    if ((id === 'skilt' || id === 'ingvild') && s.step === 'skilt') {
      await ui.lines(C.skilt1);
      s.stance = await ui.choose('forteller', C.stance.prompt, C.stance.options);
      const { text } = await writeWithHint(G, C.skriv);
      s.text = text;
      state.choices.mangfald = C.countText.replace('{a}', s.counts.ruta_skog ?? 12).replace('{b}', s.counts.ruta_gran ?? 3);
      state.choices.tilraading = C.choiceText[s.stance];
      await ui.lines(C.outro);
      s.step = 'done';
      G.complete();
      return true;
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
