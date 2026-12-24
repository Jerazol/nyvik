// Naturfag 10. trinn, akt 2 «Arven», Q3 – Tre generasjonar. In the naturfag room: a pedigree of Tiril's
// rabbits over three generations (ui/nat/arven_skjema.js) – some genotypes are certain, some are hidden by
// the phenotype. Then red-green colour blindness as X-linked inheritance, with an unnamed family
// (ui/nat/krysning.js, X mode). Then to Gudrun's greenhouse: pink × pink snapdragons (intermediate).
import C from '../../../../content/nat10/arven/q3_generasjonar.js';
import { inRoom, placeAtSchool, goInClass, goOutOfClass, goInGreenhouse, goOutOfGreenhouse, placeByGreenhouse } from './rom.js';

const inClass = G => inRoom(G, 'naturfagrom'), inGreen = G => inRoom(G, 'drivhus');
const goIn = (G, fade) => goInClass(G, { fade: fade && C.enterFade, board: C.board, who: ['tiril'] });
const goGreen = (G, fade) => goInGreenhouse(G, { fade: fade && C.greenFade, who: ['gudrun', 'tiril'] });
function target(G, s) {
  if (s.step === 'skole' || (s.step === 'skjema' && !inClass(G))) return 'skole';
  if (s.step === 'skjema') return 'benk';
  if (s.step === 'drivhus') return inGreen(G) ? 'lovemunn' : 'drivhus';
  return null;
}
const cross = async (G, task, kind) => {
  const { runKrysning } = await import('../../../ui/nat/krysning.js');
  const r = await G.ui.custom(task.by, kind, ctx => runKrysning({ ...ctx, task }));
  G.bonus(r.first ? 8 : 4, 'Krysningsskjema');
};

export default {
  async start(G, s) {
    if (s.step === 'start') { await G.ui.lines(C.call); s.step = 'skole'; }
    if (s.step === 'skole') placeAtSchool(G, ['ingvild', 'tiril']);
    if (s.step === 'skjema') await goIn(G, false);
    if (s.step === 'drivhus') {
      if (inGreen(G)) await goGreen(G, false);         // a saved game continues in the greenhouse
      else { placeByGreenhouse(G); G.cast.get('tiril').place(G.village.spots.drivhus.x + 0.6, G.village.spots.drivhus.z + 1.5, Math.PI / 2); }
    }
  },

  wants: (G, id, s) => (id === 'skole' && !inClass(G) && (s.step === 'skole' || s.step === 'skjema'))
    || (inClass(G) && (id === 'nr_utgang' || (id === 'benk' && s.step === 'skjema')))
    || (id === 'drivhus' && s.step === 'drivhus' && !inGreen(G))
    || (inGreen(G) && (id === 'dh_utgang' || (id === 'lovemunn' && s.step === 'drivhus'))),
  label: (G, id, s) => (id === 'skole' && !inClass(G) ? 'Gå inn på naturfagrommet' : id === 'drivhus' && !inGreen(G) ? 'Gå inn i drivhuset' : id === 'benk' ? 'Arveskjemaet' : undefined),

  async interact(G, id, s) {
    const { ui, state } = G;
    if (id === 'skole' && !inClass(G) && (s.step === 'skole' || s.step === 'skjema')) {
      await goIn(G, true);
      if (s.step === 'skole') { await ui.lines(C.intro); s.step = 'skjema'; }
      return true;
    }
    if (id === 'nr_utgang' && inClass(G)) { goOutOfClass(G, ['ingvild', 'tiril']); return true; }
    if (s.step === 'skjema' && inClass(G) && (id === 'benk' || id === 'ingvild' || id === 'tiril')) {
      const { runArveskjema } = await import('../../../ui/nat/arven_skjema.js');
      const r = await ui.custom(C.skjema.by, 'arveskjema', ctx => runArveskjema({ ...ctx, task: C.skjema }));
      G.bonus(r.first ? 10 : 5, 'Arveskjemaet');
      s.skjema = r.text;
      ui.unlock('arveskjema');
      await ui.lines(C.afterSkjema);
      await cross(G, C.fargeblind, 'fargeblind');
      await ui.ask(C.q_fargeblind, 'generasjonar');
      ui.unlock('kjonnsbunden');
      await ui.lines(C.outro);
      await ui.fade(C.exitFade, async () => {
        goOutOfClass(G, ['ingvild']);
        G.cast.get('ingvild').show(false);
        placeByGreenhouse(G);
        const d = G.village.spots.drivhus;
        G.cast.get('tiril').place(d.x + 0.6, d.z + 1.5, Math.PI / 2);
        G.player.place(d.x + 2.4, d.z + 0.2, Math.PI / 2);     // facing the greenhouse door (west)
      });
      s.step = 'drivhus';
      return true;
    }
    if (s.step === 'drivhus' && !inGreen(G) && (id === 'drivhus' || id === 'gudrun' || id === 'tiril')) {
      await goGreen(G, true);
      await ui.lines(C.lovemunnIntro);
      return true;
    }
    if (id === 'dh_utgang' && inGreen(G)) { goOutOfGreenhouse(G); if (s.step === 'drivhus') G.cast.get('tiril').place(G.village.spots.drivhus.x + 0.6, G.village.spots.drivhus.z + 1.5, Math.PI / 2); return true; }
    if (s.step === 'drivhus' && inGreen(G) && (id === 'lovemunn' || id === 'gudrun' || id === 'tiril')) {
      await cross(G, C.lovemunn, 'lovemunn');
      await ui.ask(C.q_intermediar, 'generasjonar');
      ui.unlock('intermediar');
      await ui.lines(C.bye);
      state.choices.generasjonar = `${C.choiceText} Arveskjemaet ditt: ${s.skjema ?? ''}.`;
      s.step = 'done';
      G.complete();
      return true;
    }
    return false;
  },

  objective(G, s) {
    if (s.step === 'skjema' && !inClass(G)) return C.obj.step_ute;
    if (s.step === 'drivhus' && !inGreen(G)) return C.obj.step_drivhus_ute;
    return C.obj['step_' + s.step] ?? '';
  },
  target,
  markers(G, s) { const t = target(G, s); return t ? [t] : []; },
};
