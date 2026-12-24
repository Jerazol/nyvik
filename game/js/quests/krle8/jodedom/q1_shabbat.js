// KRLE 8. trinn, akt III, Q1 – Shabbat hos Noa. Noa waits outside the Stern house (world/krle_jodedom.js).
// Inside (room «heim» with the Stern props): Rakel lights the candles and Ruth says kiddush – the pupil only
// looks, asks or waits (observe). Over dinner the pupil asks questions for the podcast (askAround: «Spør,
// ikke gjett»), then two questions; the first clip is saved in the phone.
import C from '../../../../content/krle8/jodedom/q1_shabbat.js';
import { observe, record } from '../../krle/felles.js';
import { inTown, inHome, goStern, leaveStern, askAround, hideAll } from './felles.js';

const HOME = { rakel: 'host', erik: 'host2', ruth: 'sofa1', noa: 'guest' };
const INSIDE = ['lys', 'middag'];
const enter = (G, fade) => goStern(G, HOME, fade && C.enterFade);
function target(G, s) {
  if (s.step === 'noa') return 'noa';
  if (s.step === 'inn' || (INSIDE.includes(s.step) && !inHome(G))) return 'stern_dor';
  return ({ lys: 'hj_hylle', middag: 'hj_bord' })[s.step] ?? null;
}

export default {
  async start(G, s) {
    if (s.step === 'start') { inTown(G); await G.ui.lines(C.call); s.step = 'noa'; }
    if (INSIDE.includes(s.step) && inHome(G)) await enter(G, false);
    else if (s.step !== 'noa') G.cast.get('noa').show(false);
  },

  wants: (G, id, s) => (id === 'stern_dor' && !inHome(G) && (s.step === 'inn' || INSIDE.includes(s.step)))
    || (id === 'hj_utgang' && inHome(G)) || (id === 'hj_hylle' && s.step === 'lys') || (id === 'hj_bord' && s.step === 'middag'),
  label(G, id, s) {
    if (id === 'noa' && s.step === 'noa') return 'Snakk med Noa';
    if (id === 'stern_dor' && !inHome(G)) return 'Gå inn hos familien Stern';
    if (id === 'hj_hylle' || (id === 'rakel' && s.step === 'lys')) return 'Se på mens Rakel tenner lysene';
    if (id === 'hj_bord' || (s.step === 'middag' && ['ruth', 'noa', 'erik', 'rakel'].includes(id))) return 'Sett deg til bords';
    if (id === 'hj_utgang') return 'Gå ut';
    return undefined;
  },

  async interact(G, id, s) {
    const { ui, state } = G;
    if (s.step === 'noa' && id === 'noa') {
      await ui.lines(C.noa1);
      ui.unlock('jodedom', 'shabbat');
      s.step = 'inn';
      return true;
    }
    if (id === 'stern_dor' && !inHome(G) && (s.step === 'inn' || INSIDE.includes(s.step))) {
      await enter(G, true);
      if (s.step === 'inn') { await ui.lines(C.inside); s.step = 'lys'; }
      return true;
    }
    if (id === 'hj_utgang' && inHome(G)) { leaveStern(G); return true; }
    if (s.step === 'lys' && (id === 'hj_hylle' || id === 'rakel')) {
      await observe(G, C.lys);
      await observe(G, C.kiddush);
      ui.unlock('innenfra');
      s.step = 'middag';
      return true;
    }
    if (s.step === 'middag' && ['hj_bord', 'ruth', 'noa', 'erik', 'rakel'].includes(id)) {
      await ui.lines(C.sporIntro);
      await askAround(G, C.spor);
      await ui.ask(C.q_shabbat, 'shabbat');
      await ui.ask(C.q_ulikt, 'shabbat');
      record(G, ...C.clip);
      await ui.lines(C.outro);
      await ui.fade(C.exitFade, async () => { leaveStern(G); hideAll(G, Object.keys(HOME)); });
      state.choices.shabbat = C.choiceText;
      s.step = 'done';
      G.complete();
      return true;
    }
    return false;
  },

  objective(G, s) {
    if (INSIDE.includes(s.step) && !inHome(G)) return C.obj.step_ute;
    return C.obj['step_' + s.step] ?? '';
  },
  target,
  markers(G, s) { const t = target(G, s); return t ? [t] : []; },
};
