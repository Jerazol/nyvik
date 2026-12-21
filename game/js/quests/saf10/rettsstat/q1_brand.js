// 10. trinn, akt 2, Q1 – Om Brand hadde vært politi. Graffiti on the town hall, and the class
// has already found its culprit. At the law stone the town turns grey: «what if Brand were the
// police?» Five places, five broken principles – each one a key to rettssikkerhet.
import C from '../../../../content/saf10/rettsstat/q1_brand.js';

const KEYS = Object.keys(C.keys);
const PRESENT = ['viken', 'ande', 'petter', 'sander', 'tiril', 'kaja', 'even', 'hallgeir', 'solveig'];
const left = s => KEYS.filter(k => !s.found.includes(k));

function vision(G, on) {
  document.body.classList.toggle('whatif', on);
  for (const id of PRESENT) G.cast.get(id)?.show(!on);
  if (!on) G.cast.get('brand').show(false);
}
// Brand turns up wherever the next broken principle is
function brandAt(G, id) {
  const sp = G.village.spots[id], p = G.player.pos;
  const dx = p.x - sp.x, dz = p.z - sp.z, d = Math.hypot(dx, dz) || 1;
  const bx = sp.x + (-dz / d) * 1.4, bz = sp.z + (dx / d) * 1.4;
  G.cast.get('brand').place(bx, bz, Math.atan2(p.x - bx, p.z - bz));
}

export default {
  async start(G, s) {
    s.found ??= [];
    if (s.step === 'start' || s.step === 'crowd') {   // the mayor stands beside the graffiti, not in front of it
      const k = G.village.buildings.kommune, p = k.loc(2.6, 4.6);
      G.cast.get('solveig').place(p.x, p.z, k.rot);
    }
    if (s.step === 'start') {
      await G.ui.lines(C.intro);
      s.step = 'crowd';
    }
    if (s.step === 'keys') vision(G, true);
  },

  wants: (G, id, s) => (s.step === 'stone' && id === 'lawstone') || (s.step === 'keys' && KEYS.includes(id) && !s.found.includes(id)),
  label(G, id, s) {
    if (id === 'lawstone' && s.step === 'stone') return 'Legg hånda på lovsteinen';
    if (s.step === 'keys' && C.keys[id]) return `Se hva Brand gjør: ${C.keys[id].label}`;
  },

  async interact(G, id, s) {
    const { ui, state } = G;
    if (s.step === 'crowd' && ['petter', 'ande', 'solveig'].includes(id)) {
      await ui.lines(C.crowd);
      s.step = 'viken'; return true;
    }
    if (s.step === 'viken' && id === 'viken') {
      await ui.lines(C.viken1);
      s.step = 'stone'; return true;
    }
    if (s.step === 'stone' && id === 'lawstone') {
      vision(G, true);
      brandAt(G, 'lawstone');
      await ui.lines(C.stone);
      s.step = 'keys'; return true;
    }
    if (s.step === 'keys' && C.keys[id] && !s.found.includes(id)) {
      const K = C.keys[id];
      brandAt(G, id);
      await ui.lines(K.scene);
      await ui.ask(K.q, 'brand');
      ui.unlock(K.term);
      s.found.push(id);
      ui.toast(C.keyToast.replace('{n}', s.found.length).replace('{name}', K.q.options[K.q.correct]));
      if (s.found.length === KEYS.length) {
        await ui.lines(C.visionEnd);
        vision(G, false);
        ui.unlock('rettssikkerhet');
        s.step = 'back';
      }
      return true;
    }
    if (s.step === 'back' && id === 'viken') {
      await ui.lines(C.viken2);
      await ui.ask(C.q_rettsstat, 'brand');
      ui.unlock('rettsstat');
      await ui.sort(C.sort_rettsstat, 'brand');
      await ui.say(C.outro);
      s.step = 'done';
      G.complete();
      return true;
    }
    return false;
  },

  objective: (G, s) => (C.obj[s.step] ?? '').replace('{n}', s.found?.length ?? 0),
  target(G, s) {
    if (s.step === 'crowd') return 'ande';
    if (s.step === 'viken' || s.step === 'back') return 'viken';
    if (s.step === 'stone') return 'lawstone';
    if (s.step !== 'keys') return null;
    const p = G.player.pos, sp = G.village.spots;
    return left(s).sort((a, b) => Math.hypot(sp[a].x - p.x, sp[a].z - p.z) - Math.hypot(sp[b].x - p.x, sp[b].z - p.z))[0] ?? null;
  },
  markers(G, s) {
    switch (s.step) {
      case 'crowd': return ['petter', 'ande'];
      case 'viken': case 'back': return ['viken'];
      case 'keys': return left(s);
    }
    return [];
  },
};
