// 10. trinn, akt 2, Q3 – Konfliktrådet. The real culprit (Jonas, 15) meets the town (the mayor)
// in a mediation meeting. The player helps the mediator: what mediation is for, the right
// question to ask, what goes in the agreement – then conflict council vs youth sentence vs prison.
import C from '../../../../content/saf10/rettsstat/q3_konfliktradet.js';

const INSIDE = ['randi1', 'jonas', 'randi2'];

function stage(G) {
  const r = G.rooms.konfliktrad, at = r.at;
  for (const id of ['randi', 'jonas', 'solveig']) r.sit(id, ...at[id], 0, -0.6, 0.5);   // round the table
}

export default {
  async start(G, s) {
    if (s.step === 'start') {
      G.cast.get('viken').place(11.6, -22.8, Math.atan2(-1, 1));
      await G.ui.lines(C.intro);
      s.step = 'randi';
    }
    if (INSIDE.includes(s.step)) {
      if (G.inside() !== 'konfliktrad') await G.enterInterior('konfliktrad');
      stage(G);
    }
  },

  wants: (G, id, s) => (s.step === 'randi' && id === 'door_kommune'),
  label: (G, id, s) => (id === 'door_kommune' && s.step === 'randi' ? 'Gå inn til konfliktrådet' : undefined),

  async interact(G, id, s) {
    const { ui, state } = G;
    if (s.step === 'randi' && id === 'door_kommune') {
      await G.enterInterior('konfliktrad');
      stage(G);
      const r = G.rooms.konfliktrad, p = r.world(...r.at.player);
      G.player.place(p.x, p.z, 0);
      await ui.say(C.door);
      s.step = 'randi1'; return true;
    }
    if (s.step === 'randi1' && id === 'randi') {
      await ui.lines(C.randi1);
      await ui.ask(C.q_mekling, 'konfliktrad');
      ui.unlock('konfliktrad', 'gjenopprettende');
      s.step = 'jonas'; return true;
    }
    if (s.step === 'jonas' && (id === 'jonas' || id === 'solveig')) {
      await ui.lines(C.meeting);
      await ui.ask(C.q_sporsmal, 'konfliktrad');
      await ui.lines(C.jonas);
      const A = C.avtale, pick = await ui.pick(A.by, A.text, A.options, 2);
      state.choices.avtale = `${C.choiceText} ${pick.map(i => A.options[i]).join(' og ')}.`;
      await ui.lines(C.avtaleSvar);
      s.step = 'randi2'; return true;
    }
    if (s.step === 'randi2' && id === 'randi') {
      await ui.lines(C.randi2);
      await ui.sort(C.sort_reaksjoner, 'konfliktrad');
      ui.unlock('ungdomsstraff');
      await ui.ask(C.q_lavalder, 'konfliktrad');
      ui.unlock('lavalder');
      for (const id of ['randi', 'jonas']) G.cast.get(id).show(false);
      const door = G.village.spots.door_kommune;
      G.exitInterior({ x: door.x, z: door.z, yaw: G.village.buildings.kommune.rot + Math.PI });
      await ui.fade('Lørdag morgen', () => {
        G.graffiti.visible = false;
        G.cast.get('solveig').place(-8.4, -12.6);
        const k = G.village.buildings.kommune, j = k.loc(0.6, 4.2), a = k.loc(-1.6, 4.4);
        G.cast.get('jonas').place(j.x, j.z, Math.atan2(a.x - j.x, a.z - j.z));
        G.cast.get('ande').place(a.x, a.z, Math.atan2(j.x - a.x, j.z - a.z));
      });
      await ui.lines(C.outro);
      s.step = 'done';
      G.complete();
      return true;
    }
    return false;
  },

  objective: (G, s) => C.obj[s.step] ?? '',
  target(G, s) {
    if (s.step === 'randi') return 'door_kommune';
    if (s.step === 'randi1' || s.step === 'randi2') return 'randi';
    if (s.step === 'jonas') return 'jonas';
    return null;
  },
  markers(G, s) { const t = this.target(G, s); return t && t !== 'door_kommune' ? [t] : []; },
};
