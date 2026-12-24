// Naturfag 10. trinn, akt 2 «Arven», Q2 – Erteforsøket. In oldemor Gudrun's greenhouse
// (world/arven_rooms.js): yellow × green peas (all yellow), then the offspring with each other – fill the
// Punnett square, predict, and count the peas from the pods (about 3 : 1). Kaja asks about genotype and
// phenotype. Outside, Tiril's rabbits: predict the litter of Mokka (Bb) and Pepper (Bb?) before it
// arrives; a week later the litter shows one white kit. All crosses: ui/nat/krysning.js.
import C from '../../../../content/nat10/arven/q2_erter.js';
import { inRoom, goInGreenhouse, goOutOfGreenhouse, placeByGreenhouse, placeNear } from './rom.js';

const isIn = G => inRoom(G, 'drivhus');
const goIn = (G, fade) => goInGreenhouse(G, { fade: fade && C.enterFade, who: ['gudrun', 'kaja'] });
const cross = async (G, task, kind = 'krysning') => {
  const { runKrysning } = await import('../../../ui/nat/krysning.js');
  const r = await G.ui.custom(task.by, kind, ctx => runKrysning({ ...ctx, task }));
  G.bonus(r.first ? 8 : 4, 'Krysningsskjema');
  return r;
};
function target(G, s) {
  if (s.step === 'drivhus' || (s.step === 'bord' && !isIn(G))) return 'drivhus';
  if (s.step === 'bord') return 'ertebenk';
  if (s.step === 'tiril') return 'tiril';
  return null;
}
const placeTiril = G => placeNear(G, 'tiril', 'kaninbur', 1.2, 0.9);

export default {
  async start(G, s) {
    if (s.step === 'start') { await G.ui.lines(C.call); s.step = 'drivhus'; }
    G.cast.get('kaja').show(false);
    if (s.step === 'drivhus') placeByGreenhouse(G);
    if (s.step === 'bord') await goIn(G, false);
    if (s.step === 'tiril') { placeByGreenhouse(G); placeTiril(G); }
  },

  wants: (G, id, s) => (id === 'drivhus' && !isIn(G) && (s.step === 'drivhus' || s.step === 'bord'))
    || (isIn(G) && (id === 'dh_utgang' || (id === 'ertebenk' && s.step === 'bord'))),
  label: (G, id, s) => (id === 'drivhus' && !isIn(G) ? 'Gå inn i drivhuset' : id === 'ertebenk' ? 'Plantebordet' : undefined),

  async interact(G, id, s) {
    const { ui, state } = G;
    if (s.step === 'drivhus' && (id === 'drivhus' || id === 'gudrun') && !isIn(G)) {
      await ui.lines(C.greet);
      await goIn(G, true);
      await ui.lines(C.intro);
      s.step = 'bord';
      return true;
    }
    if (id === 'drivhus' && s.step === 'bord' && !isIn(G)) { await goIn(G, true); return true; }
    if (id === 'dh_utgang' && isIn(G)) { goOutOfGreenhouse(G); G.cast.get('kaja').show(false); return true; }
    if (s.step === 'bord' && isIn(G) && (id === 'ertebenk' || id === 'gudrun' || id === 'kaja')) {
      await cross(G, C.kryss1);
      ui.unlock('dominant', 'recessiv', 'krysningsskjema');
      await ui.lines(C.between);
      const r = await cross(G, C.kryss2, 'erter');
      ui.unlock('homozygot', 'heterozygot');
      await ui.ask(C.q_genotype, 'erter');
      ui.unlock('genotype', 'fenotype');
      await ui.lines(C.outro);
      s.peas = r.tally;
      await ui.fade(C.exitFade, async () => { goOutOfGreenhouse(G); G.cast.get('kaja').show(false); placeTiril(G); });
      s.step = 'tiril';
      return true;
    }
    if (s.step === 'tiril' && (id === 'tiril' || id === 'kaninbur')) {
      await ui.lines(C.tiril1);
      await cross(G, C.kryss3);
      await ui.fade(C.waitFade, async () => {});
      await ui.lines(C.kullIntro);
      await cross(G, C.kull, 'kull');
      await ui.ask(C.q_brune, 'erter');
      await ui.lines(C.tirilBye);
      const p = s.peas ?? {};
      state.choices.erter = C.choiceText.replace('{peas}', p.Gul ? ` (du talte ${p.Gul} gule og ${p['Grøn'] ?? 0} grønne)` : '');
      s.step = 'done';
      G.complete();
      return true;
    }
    return false;
  },

  objective: (G, s) => (s.step === 'bord' && !isIn(G) ? C.obj.step_ute : C.obj['step_' + s.step] ?? ''),
  target,
  markers(G, s) { const t = target(G, s); return t ? [t] : []; },
};
