// KRLE 10. trinn, akt 2, Q5 – Tekstene og templet. With the Sivakumar family to a Tamil temple (kovil) in the
// city (world/krle_hinduisme_rom.js): shoes off, through the gopuram, into the hall, stop at the line before
// the sanctum (only the priests go in), then sort the texts into shruti and smriti on the bench.
import C from '../../../../content/krle10/hinduisme/q5_templet.js';
import { record } from '../../krle/felles.js';
import { who, dressTown, inKovil, goKovil, leaveKovil } from './felles.js';

const INSIDE = ['sko', 'gopuram', 'hall', 'linje', 'benk', 'ut'];
function place(s) {
  const late = ['linje', 'benk', 'ut'].includes(s.step);
  return {
    prest: s.step === 'benk' ? [5.6, -2.4, 4.6, -0.6] : 'prest',
    kumaran: late ? [-0.6, -4.0, 0, -8] : s.step === 'sko' || s.step === 'gopuram' ? [-1.6, 8.6, 0, 6] : 'kumaran',
    abi: late ? [1.0, -4.2, 0, -8] : 'abi',
    paati: 'paati',
  };
}
const enter = (G, s, fade) => goKovil(G, { fade: fade && C.tripFade, place: place(s) });
function target(G, s) {
  if (s.step === 'tur' || (INSIDE.includes(s.step) && !inKovil(G))) return 'hus_siva';
  return ({ sko: 'kv_sko', gopuram: 'kv_gopuram', hall: 'kv_hall', linje: 'kv_linje', benk: 'kv_benk', ut: 'kv_ut' })[s.step] ?? null;
}
const town = G => who(G, { kumaran: 'kumaranDoor', abi: 'abiDoor', paati: 'paatiDoor' });

export default {
  async start(G, s) {
    dressTown(G);
    if (s.step === 'start') { s.step = 'tur'; town(G); await G.ui.lines(C.call); return; }
    if (inKovil(G)) await enter(G, s, false); else town(G);
  },
  wants: (G, id, s) => (id === 'hus_siva' && !inKovil(G) && (s.step === 'tur' || INSIDE.includes(s.step)))
    || (inKovil(G) && id === 'kv_' + s.step) || (inKovil(G) && id === 'kv_ut'),
  label(G, id, s) {
    if (id === 'hus_siva') return 'Bli med til templet';
    if (id === 'kv_sko' && s.step === 'sko') return 'Ta av deg skoene';
    if (id === 'kv_linje' && s.step === 'linje') return 'Stopp ved streken';
    if (id === 'kv_benk' && s.step === 'benk') return 'Sett deg på benken';
    return undefined;
  },

  async interact(G, id, s) {
    const { ui, state } = G;
    if (id === 'hus_siva' && !inKovil(G) && (s.step === 'tur' || INSIDE.includes(s.step))) {
      if (s.step === 'tur') s.step = 'sko';
      await enter(G, s, true);
      if (s.step === 'sko') await ui.lines(C.arrive);
      return true;
    }
    if (!inKovil(G)) return false;
    if (id === 'kv_ut' && s.step !== 'ut') { await leaveKovil(G, C.backFade); town(G); return true; }
    if (s.step === 'sko' && id === 'kv_sko') {
      await ui.lines(C.shoes);
      s.step = 'gopuram'; return true;
    }
    if (s.step === 'gopuram' && id === 'kv_gopuram') {
      await ui.lines(C.gopuram);
      ui.unlock('kovil');
      s.step = 'hall'; await enter(G, s, false); return true;
    }
    if (s.step === 'hall' && (id === 'kv_hall' || id === 'prest')) {
      await ui.lines(C.hall);
      s.step = 'linje'; return true;
    }
    if (s.step === 'linje' && (id === 'kv_linje' || id === 'prest')) {
      await ui.lines(C.line);
      ui.unlock('murti', 'puja');
      await ui.ask(C.q_rom, 'templet');
      record(G, ...C.clip);
      s.step = 'benk'; await enter(G, s, false); return true;
    }
    if (s.step === 'benk' && (id === 'kv_benk' || id === 'prest')) {
      await ui.lines(C.texts);
      ui.unlock('veda', 'shruti', 'smriti', 'sanskrit', 'gita');
      await ui.sort(C.sort, 'templet');
      await ui.ask(C.q_shruti, 'templet');
      await ui.lines(C.out);
      s.step = 'ut'; return true;
    }
    if (s.step === 'ut' && id === 'kv_ut') {
      await leaveKovil(G, C.backFade);
      who(G, {});
      state.choices.templet = C.choiceText;
      s.step = 'done';
      G.complete();
      return true;
    }
    return false;
  },
  objective(G, s) { if (INSIDE.includes(s.step) && !inKovil(G)) return C.obj.step_tur; return C.obj['step_' + s.step] ?? ''; },
  target,
  markers(G, s) { const t = target(G, s); return t ? [t] : []; },
};
