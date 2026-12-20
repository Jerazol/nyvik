// Act III Q6 – Rettssaken. The player is a lay judge (meddommer) in the district court:
// weighs the evidence, decides with the judge, and follows the appeal. Then home to Nyvik.
import C from '../../../content/akt3/q6_domstolene.js';

const WITNESSES = ['moe', 'kaja', 'berg'];

function stageCourt(G) {
  const r = G.rooms.retten;
  r.place('rod', 0, -6.9, 0, 10);
  r.place('petter', -2.2, -6.9, -2.2, 10);
  r.place('moe', -4.5, 1.4, -4.5, -6);
  r.place('berg', 4.5, 1.4, 4.5, -6);
  r.place('sander', 5.9, 1.4, 5.9, -6);
  r.place('kaja', -0.9, 3.2, 0, -6);
  r.place('elias', 1.2, 4.8, 0, -6);
}

export default {
  async start(G, s) {
    s.heard ??= {};
    if (G.inside() === 'retten') stageCourt(G);
  },

  async interact(G, id, s) {
    const { ui, state, cast } = G;
    if (s.step === 'start' && id === 'rg_retten') {
      ui.close();
      const room = await G.enterInterior('retten');
      stageCourt(G);
      G.player.place(room.bench.x, room.bench.z, Math.PI);
      await ui.lines(C.intro);
      await ui.say(C.evidenceIntro);
      s.step = 'evidence'; return true;
    }
    if (s.step === 'evidence' && WITNESSES.includes(id) && !s.heard[id]) {
      await ui.lines(C.evidence[id]); s.heard[id] = true;
      if (WITNESSES.every(w => s.heard[w])) s.step = 'judge';
      return true;
    }
    if (s.step === 'judge' && id === 'rod') {
      await ui.sort(C.sort_bevis, 'retten');
      ui.unlock('uskyldig');
      const pick = await ui.choose('forteller', C.verdictPrompt, C.verdictOptions);
      await ui.lines(pick === 0 ? C.verdictGuilty : C.verdictFree);
      state.choices.retten = pick === 0 ? C.choiceGuilty : C.choiceFree;
      await ui.lines(C.judgement);
      ui.unlock('anke');
      await ui.sort(C.sort_domstoler, 'retten');
      ui.unlock('domstolene');
      await ui.ask(C.q_anke, 'retten');
      await ui.say(C.outro);
      s.step = 'home'; return true;
    }
    if (s.step === 'home' && id === 'rt_utgang') {
      G.exitInterior({ x: -3, z: -6.4, yaw: Math.PI });
      for (const p of ['rod', 'petter', 'moe', 'berg', 'sander', 'kaja', 'elias', 'ragnhild', 'signe', 'ola', 'lien', 'hovde']) cast.get(p).show(false);
      cast.get('sigrid').place(-1.4, -8.0);
      await ui.lines(C.home);
      await ui.lines(C.cliff);
      s.step = 'done'; G.complete(); return true;
    }
    return false;
  },

  wants: (G, id, s) => (s.step === 'start' && id === 'rg_retten') || (s.step === 'home' && id === 'rt_utgang'),
  objective(G, s) {
    if (s.step === 'evidence') return `${C.obj.evidence} (${Object.keys(s.heard).length}/3)`;
    return C.obj[{ start: 'rod', judge: 'judge', home: 'home' }[s.step]] ?? '';
  },
  markers(G, s) {
    switch (s.step) {
      case 'start': return ['rg_retten'];
      case 'evidence': return WITNESSES.filter(w => !s.heard[w]);
      case 'judge': return ['rod'];
      case 'home': return ['rt_utgang'];
    }
    return [];
  },
  target(G, s) { return this.markers(G, s)[0] ?? null; },
};
