// 10. trinn, akt 2, Q2 – På politistasjonen. Ánde is taken in for questioning. In the waiting room:
// the rights of a suspect and the limits of police power (Hallgeir), then the defence lawyer:
// the «evidence» is a rumour (kildelupen), what counts as evidence, and who decides to prosecute.
import C from '../../../../content/saf10/rettsstat/q2_arrestasjonen.js';

const INSIDE = ['hallgeir', 'berg'];

function stage(G, s) {
  const r = G.rooms.politi, at = r.at;
  r.place('hallgeir', ...at.hallgeir, 1.5, 0);
  r.sit('ande', ...at.ande, at.ande[0], -5, 0.47);          // waiting on the bench
  if (s.step === 'berg') r.place('berg', ...at.berg, ...at.ande);
}

export default {
  async start(G, s) {
    if (s.step === 'start') {
      G.cast.get('tiril').place(9.2, -22.6, Math.atan2(-1, 1));
      await G.ui.lines(C.intro);
      G.cast.get('ande').show(false);
      s.step = 'politi';
    }
    if (s.step === 'politi') G.cast.get('ande').show(false);
    if (INSIDE.includes(s.step)) {
      if (G.inside() !== 'politi') await G.enterInterior('politi');
      stage(G, s);
    }
  },

  wants: (G, id, s) => (s.step === 'politi' && id === 'door_politi'),
  label: (G, id, s) => (id === 'door_politi' && s.step === 'politi' ? 'Gå inn på politistasjonen' : undefined),

  async interact(G, id, s) {
    const { ui } = G;
    if (s.step === 'politi' && (id === 'door_politi' || id === 'hallgeir')) {
      await G.enterInterior('politi');
      s.step = 'hallgeir';
      stage(G, s);
      const p = G.rooms.politi.at.player, r = G.rooms.politi.world(...p);
      G.player.place(r.x, r.z, Math.atan2(-(1.5 - p[0]), -(-2.9 - p[1])));
      await ui.say(C.door);
      return true;
    }
    if (s.step === 'hallgeir' && id === 'hallgeir') {
      await ui.lines(C.hallgeir);
      await ui.ask(C.q_rettar, 'arrest');
      ui.unlock('mistenkt');
      await ui.ask(C.q_ransaking, 'arrest');
      ui.unlock('ransaking', 'varetekt');
      s.step = 'berg';
      stage(G, s);
      return true;
    }
    if (s.step === 'berg' && id === 'berg') {
      await ui.lines(C.berg);
      ui.close();
      const { inspect } = await import('../../../ui/kildelupen.js');
      const r = await inspect(ui, C.post);
      G.state.results.push({ quest: 'arrest', q: 'Kildelupen: innlegget om Ánde', firstTry: r.correct });
      if (r.correct) G.bonus(5, 'riktig vurdert');
      await ui.sort(C.sort_bevis, 'arrest');
      ui.unlock('bevis');
      await ui.ask(C.q_paatale, 'arrest');
      ui.unlock('paatalemyndighet');
      await ui.lines(C.release);
      G.cast.get('berg').show(false);
      G.exitInterior({ ...G.village.spots.door_politi, yaw: 0 });
      G.cast.get('hallgeir').place(-18.2, -0.8);
      G.cast.get('ande').place(-17.0, 0.6, Math.atan2(-1, 0));
      s.step = 'done';
      G.complete();
      return true;
    }
    return false;
  },

  objective: (G, s) => C.obj[s.step] ?? '',
  target(G, s) {
    if (s.step === 'politi') return 'door_politi';
    if (INSIDE.includes(s.step)) return s.step;
    return null;
  },
  markers: (G, s) => (INSIDE.includes(s.step) ? [s.step] : []),
};
