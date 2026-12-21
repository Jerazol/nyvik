// 10. trinn, akt 1, Q4 – Eldrebølgen. At the helsehus Guro plays Nyvik's population from
// 2025 to 2060 (js/ui/pyramide.js) and has to prioritise one home visit. At the school the
// class sorts the welfare state's challenges – and the wind farm turns up as «the answer».
import C from '../../../../content/saf10/velferd/q4_eldrebolgen.js';

// stand beside a spot, a little to the side of its door
const beside = (sp, dx, dz) => [sp.x + dx, sp.z + dz];

export default {
  async start(G, s) {
    const sp = G.village.spots;
    if (s.step === 'start' || s.step === 'guro') G.cast.get('guro').place(...beside(sp.helsehus, 1.0, 0.6));
    if (s.step === 'start' || s.step === 'guro' || s.step === 'klassen') {
      const [ax, az] = beside(sp.skole, 1.2, 1.2), [kx, kz] = beside(sp.skole, -0.4, 2.2);
      G.cast.get('ande').place(ax, az, Math.atan2(kx - ax, kz - az));
      G.cast.get('kaja').place(kx, kz, Math.atan2(ax - kx, az - kz));
    }
    if (s.step === 'start') {
      await G.ui.lines(C.intro);
      s.step = 'guro';
    }
  },

  async interact(G, id, s) {
    const { ui, state } = G;
    if (s.step === 'guro' && id === 'guro') {
      await ui.lines(C.guro1);
      ui.close();
      G.input.block(true);
      const { run } = await import('../../../ui/pyramide.js');
      await run(G, C.pyramid);
      G.input.block(false);
      await ui.lines(C.guro2);
      ui.unlock('eldrebolgen');
      const B = C.besok;
      const pick = await ui.choose('forteller', B.text, B.options);
      await ui.lines(B.react[pick]);
      state.choices.besok = `Da Guro bare hadde tid til ett besøk, valgte du: ${B.options[pick].split(',')[0]}.`;
      await ui.ask(C.q_eldre, 'eldre');
      ui.unlock('arbeidskraft');
      await ui.say(C.guroEnd);
      s.step = 'klassen';
      return true;
    }
    if (s.step === 'klassen' && (id === 'ande' || id === 'kaja')) {
      await ui.lines(C.klassen1);
      await ui.sort(C.sort_utfordringer, 'eldre');
      await ui.ask(C.q_kontrakt, 'eldre');
      ui.unlock('samfunnskontrakt');
      await ui.lines(C.hook);
      s.step = 'done';
      G.complete();
      return true;
    }
    return false;
  },

  objective: (G, s) => C.obj[s.step] ?? '',
  target: (G, s) => ({ guro: 'guro', klassen: 'ande' })[s.step] ?? null,
  markers: (G, s) => ({ guro: ['guro'], klassen: ['ande', 'kaja'] })[s.step] ?? [],
};
