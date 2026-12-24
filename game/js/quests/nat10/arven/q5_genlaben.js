// Naturfag 10. trinn, akt 2 «Arven», Q5 – Genlaben. A video call in the naturfag room: a laptop on the
// teacher's bench shows the researcher Nadia Rahimi in her lab (a 2D picture, ui/nat/arven_video.js –
// there is no 3D lab). The pupil fills a dilemma grid of benefits and risks (ui/nat/arven_dilemma.js),
// checks Sander's gene-test advert in Kildelupen (ui/kildelupen.js), and answers two questions.
import C from '../../../../content/nat10/arven/q5_genlaben.js';
import { inRoom, placeAtSchool, goInClass, goOutOfClass } from './rom.js';

const isIn = G => inRoom(G, 'naturfagrom');
const goIn = (G, fade) => goInClass(G, { fade: fade && C.enterFade, board: C.board, who: ['kaja', 'sander'] });
const target = (G, s) => (s.step === 'skole' || (s.step === 'laptop' && !isIn(G)) ? 'skole' : s.step === 'laptop' ? 'benk' : null);

export default {
  async start(G, s) {
    if (G.inside() && !isIn(G)) G.exitInterior();
    if (s.step === 'start') { await G.ui.lines(C.call); s.step = 'skole'; }
    if (s.step === 'skole') { placeAtSchool(G, ['ingvild', 'kaja', 'sander']); }
    if (s.step === 'laptop') await goIn(G, false);
  },

  wants: (G, id, s) => (id === 'skole' && !isIn(G) && (s.step === 'skole' || s.step === 'laptop')) || (isIn(G) && (id === 'nr_utgang' || (id === 'benk' && s.step === 'laptop'))),
  label: (G, id, s) => (id === 'skole' && !isIn(G) ? 'Gå inn på naturfagrommet' : id === 'benk' ? 'Laptopen' : undefined),

  async interact(G, id, s) {
    const { ui, state } = G;
    if (id === 'skole' && !isIn(G) && (s.step === 'skole' || s.step === 'laptop')) {
      await goIn(G, true);
      if (s.step === 'skole') { await ui.lines(C.roomIntro); s.step = 'laptop'; }
      return true;
    }
    if (id === 'nr_utgang' && isIn(G)) { goOutOfClass(G, ['ingvild', 'kaja', 'sander']); return true; }
    if (s.step === 'laptop' && isIn(G) && ['kaja', 'sander'].includes(id)) { await ui.say(C.benchWaiting); return true; }
    if (s.step === 'laptop' && isIn(G) && (id === 'benk' || id === 'ingvild')) {
      const { laptopPicture } = await import('../../../ui/nat/arven_video.js');
      const pic = laptopPicture(C.call2);
      ui.picture(pic, { cls: 'photo', alt: 'Videosamtale med genforskeren' });
      await ui.lines(C.nadia1);
      const { runDilemma } = await import('../../../ui/nat/arven_dilemma.js');
      ui.picture(null);
      const r = await ui.custom(C.dilemma.by, 'dilemma', ctx => runDilemma({ ...ctx, task: C.dilemma }));
      G.bonus(r.first ? 10 : 5, 'Dilemmarutenettet');
      ui.unlock('genteknologi', 'genmodifisering');
      ui.picture(pic, { cls: 'photo', alt: 'Videosamtale med genforskeren' });
      await ui.lines(C.nadia2);
      ui.picture(null); ui.close();
      const { inspect } = await import('../../../ui/kildelupen.js');
      const lupe = await inspect(ui, C.ad);
      state.results.push({ quest: 'genlaben', q: 'Kildelupen: gentest-reklamen', firstTry: lupe.correct });
      if (lupe.correct) G.bonus(5, 'Riktig vurdert');
      ui.picture(pic, { cls: 'photo', alt: 'Videosamtale med genforskeren' });
      await ui.lines(C.nadia3);
      ui.picture(null);
      await ui.ask(C.q_kloning, 'genlaben');
      await ui.ask(C.q_gmo, 'genlaben');
      await ui.lines(C.bye);
      state.choices.genlaben = C.choiceText;
      await ui.fade(C.exitFade, async () => {
        goOutOfClass(G, ['ingvild']);
        for (const p of ['kaja', 'sander']) G.cast.get(p).show(false);
      });
      s.step = 'done';
      G.complete();
      return true;
    }
    return false;
  },

  objective: (G, s) => (s.step === 'laptop' && !isIn(G) ? C.obj.step_ute : C.obj['step_' + s.step] ?? ''),
  target,
  markers(G, s) { const t = target(G, s); return t ? [t] : []; },
};
