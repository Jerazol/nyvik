// KRLE 10. trinn, akt 2, Q1 – Deepavali. At the Sivakumar house (world/krle_hinduisme.js) the pupil sets out
// three clay oil lamps, draws the kolam at the door (ui/krle/hinduisme_kolam.js) and carries sweets to two
// neighbours. Abi and paati tell two different stories behind the festival.
import C from '../../../../content/krle10/hinduisme/q1_deepavali.js';
import { record } from '../../krle/felles.js';
import { who, dressTown } from './felles.js';

const LAMPS = ['lampe_1', 'lampe_2', 'lampe_3'];
function people(G, s) {
  const st = s.step;
  who(G, {
    abi: st === 'tilbake' || st === 'kaja' || st === 'petter' ? 'abiDoor' : 'abiDoor',
    paati: ['paati', 'kaja', 'petter', 'tilbake'].includes(st) ? 'paatiDoor' : null,
    kaja: st === 'kaja' ? 'kajaDoor' : null,
    petter: st === 'petter' ? 'petterDoor' : null,
  });
  G.carryItem(st === 'kaja' || st === 'petter' ? 'Søtsaker' : null, 'box');
  dressTown(G);
}
function target(G, s) {
  if (s.step === 'lamper') return LAMPS.find(l => !(s.lamps ?? []).includes(l));
  return ({ abi: 'abi', kolam: 'kolam', paati: 'paati', kaja: 'kaja', petter: 'petter', tilbake: 'abi' })[s.step] ?? null;
}

export default {
  async start(G, s) {
    if (s.step === 'start') { s.step = 'abi'; people(G, s); await G.ui.lines(C.call); }
    else people(G, s);
  },
  wants: (G, id, s) => (s.step === 'lamper' && LAMPS.includes(id) && !(s.lamps ?? []).includes(id)) || (s.step === 'kolam' && id === 'kolam'),
  label(G, id, s) {
    if (s.step === 'lamper' && LAMPS.includes(id)) return 'Sett fram en oljelampe';
    if (s.step === 'kolam' && id === 'kolam') return 'Tegn kolamen';
    if ((s.step === 'kaja' && id === 'kaja') || (s.step === 'petter' && id === 'petter')) return 'Gi søtsakene';
    return undefined;
  },

  async interact(G, id, s) {
    const { ui, state } = G;
    if (s.step === 'abi' && id === 'abi') {
      await ui.lines(C.abi1);
      s.step = 'lamper'; s.lamps = [];
      return true;
    }
    if (s.step === 'lamper' && LAMPS.includes(id) && !s.lamps.includes(id)) {
      s.lamps.push(id); dressTown(G);
      await ui.say(C.lamp[s.lamps.length - 1]);
      if (s.lamps.length === 3) { await ui.lines(C.abi2); s.step = 'kolam'; }
      return true;
    }
    if (s.step === 'lamper' && id === 'abi') { await ui.say(C.abi1[4]); return true; }
    if (s.step === 'kolam' && (id === 'kolam' || id === 'abi')) {
      const { runKolam } = await import('../../../ui/krle/hinduisme_kolam.js');
      const r = await ui.custom(C.kolam.by, 'kolam', ctx => runKolam({ ...ctx, task: C.kolam }));
      G.bonus(r.first ? 10 : 5, 'Kolamen');
      state.results.push({ quest: 'deepavali', q: 'Kolam', firstTry: r.first });
      ui.unlock('kolam');
      s.step = 'paati'; people(G, s);
      return true;
    }
    if (s.step === 'paati' && (id === 'paati' || id === 'abi')) {
      await ui.lines(C.paati1);
      ui.unlock('deepavali', 'hinduisme');
      await ui.ask(C.q_fest, 'deepavali');
      await ui.lines(C.sweets);
      s.step = 'kaja'; people(G, s);
      return true;
    }
    if (s.step === 'kaja' && id === 'kaja') {
      await ui.lines(C.kaja);
      await ui.ask(C.q_historier, 'deepavali');
      s.step = 'petter'; people(G, s);
      return true;
    }
    if (s.step === 'petter' && id === 'petter') {
      await ui.lines(C.petter);
      s.step = 'tilbake'; people(G, s);
      return true;
    }
    if (s.step === 'tilbake' && id === 'abi') {
      await ui.lines(C.back);
      record(G, ...C.clip);
      state.choices.deepavali = C.choiceText;
      s.step = 'done';
      G.complete();
      return true;
    }
    return false;
  },
  objective: (G, s) => (s.step === 'lamper' ? `${C.obj.step_lamper} (${s.lamps?.length ?? 0} av 3).` : C.obj['step_' + s.step] ?? ''),
  target,
  markers(G, s) { const t = target(G, s); return t ? [t] : []; },
};
