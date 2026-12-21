// 10. trinn, akt 1, Q3 – Spleiselaget. The class is Nyvik's municipal council for a day:
// where the money comes from and goes to, two of four needs (not everything fits),
// and a vote on property tax. Then Gudrun on redistribution and progressive tax.
import C from '../../../../content/saf10/velferd/q3_spleiselaget.js';

// outside the kommunehus: Solveig by the door, three classmates in a half circle in front of her
const CLASS = { petter: [-1.6, 2.2], kaja: [1.6, 2.2], tiril: [0, 2.9] };

export default {
  async start(G, s) {
    if (s.step === 'start' || s.step === 'solveig') {
      const d = G.village.spots.door_kommune, toward = Math.atan2(-d.x, -d.z);   // the door faces the square
      const c = Math.cos(toward), sn = Math.sin(toward), at = (lx, lz) => [d.x + lx * c + lz * sn, d.z - lx * sn + lz * c];
      const [sx, sz] = at(0, 0.6);
      G.cast.get('solveig').place(sx, sz, toward);
      for (const [id, [lx, lz]] of Object.entries(CLASS)) { const [x, z] = at(lx, lz); G.cast.get(id).place(x, z, Math.atan2(sx - x, sz - z)); }
    }
    if (s.step === 'start') {
      await G.ui.lines(C.intro);
      s.step = 'solveig';
    }
  },

  async interact(G, id, s) {
    const { ui, state } = G;
    if (s.step === 'solveig' && id === 'solveig') {
      await ui.lines(C.solveig1);
      await ui.sort(C.sort_kasse, 'spleis');
      ui.unlock('kommunen', 'rammetilskudd');
      const P = C.prioritering;
      const picked = await ui.pick(P.by, P.text, P.options, 2);
      for (let i = 0; i < P.options.length; i++) if (!picked.includes(i)) await ui.say(P.left[i]);
      await ui.say(C.afterPick);
      ui.unlock('prioritering');
      const S = C.skattValg;
      const vote = await ui.choose('forteller', S.text, S.options);
      await ui.lines(S.react[vote]);
      ui.unlock('eiendomsskatt');
      state.choices.spleis = `${C.choiceText} ${picked.map(i => P.short[i]).join(' og ')}. ${C.choiceSkatt[vote]}`;
      s.step = 'gudrun';
      return true;
    }
    if (s.step === 'gudrun' && id === 'gudrun') {
      await ui.lines(C.gudrun1);
      await ui.ask(C.q_omfordeling, 'spleis');
      ui.unlock('omfordeling');
      await ui.ask(C.q_trinnskatt, 'spleis');
      ui.unlock('trinnskatt');
      await ui.say(C.outro);
      s.step = 'done';
      G.complete();
      return true;
    }
    return false;
  },

  objective: (G, s) => C.obj[s.step] ?? '',
  target: (G, s) => ({ solveig: 'solveig', gudrun: 'gudrun' })[s.step] ?? null,
  markers: (G, s) => ({ solveig: ['solveig'], gudrun: ['gudrun'] })[s.step] ?? [],
};
