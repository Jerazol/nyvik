// Act I Q4 – «Flokken». The storm night under the shelter (why do we live together?),
// the morning after: the flock carves its first rules into the big stone – the stone that
// is the law stone in every later act. Touching it carries the pupil on to Act II.
import C from '../../../content/akt1/q4_flokken.js';
import { stormScene, stoneScene } from './shared.js';

export default {
  async start(G, s) {
    const { ui, village } = G;
    village.buildShelter(true);
    if (s.step === 'start') {
      G.sky.setTime('storm', 0.5); G.state.day = 'storm'; village.setStorm(1, true);
      stormScene(G);
      await ui.lines(C.night);
      await ui.ask(C.q_samfunn, 'flokken');
      ui.unlock('samfunn');
      await ui.write('gyda', C.writePrompt, 40, C.writeKey);
      ui.close();
      await ui.fade(C.sleep, async () => {
        village.setStorm(0, true); G.sky.setTime('dag', 0.5); G.state.day = 'dag';
        stoneScene(G);
        G.player.place(-3.2, -5.6, Math.atan2(-(-3 + 3.2), -(-9 + 5.6)));
      });
      await ui.lines(C.morning);
      s.step = 'stone';
    } else {
      G.sky.setTime('dag', 0.01); G.state.day = 'dag'; village.setStorm(0, true);
      stoneScene(G);
      if (s.step === 'end') village.setCarved(true);
    }
  },

  async interact(G, id, s) {
    const { ui, village } = G;
    if (s.step === 'stone' && (id === 'stone' || id === 'gyda')) {
      const pick = await ui.pick('forteller', C.rulesPrompt, C.rules, 3);
      const bad = pick.filter(i => C.ruleReact[i]);
      for (const i of bad) await ui.say(C.ruleReact[i]);
      await ui.say(bad.length ? C.rulesMixed : C.rulesGood);
      G.state.choices.regler = `${C.choiceText} ${pick.map(i => '«' + C.rules[i] + '»').join(', ')}.`;
      ui.close();
      await ui.fade(C.carve, async () => village.setCarved(true));
      await ui.ask(C.q_regler, 'flokken');
      ui.unlock('regler');
      await ui.ask(C.q_flokk, 'flokken');
      await ui.lines(C.outro);
      s.step = 'end'; return true;
    }
    if (s.step === 'end' && id === 'stone') {
      await ui.portal('Bygda', 'Flere hundre år senere');
      s.step = 'done'; G.complete(); return true;
    }
    return false;
  },

  wants: (G, id, s) => id === 'stone' && (s.step === 'stone' || s.step === 'end'),
  label: (G, id, s) => (id === 'stone' ? (s.step === 'end' ? 'Legg hånda på steinen' : 'Hogg reglene inn i steinen') : null),
  objective: (G, s) => (s.step === 'stone' ? C.obj.stone : s.step === 'end' ? C.obj.end : ''),
  target: (G, s) => (s.step === 'stone' || s.step === 'end' ? 'stone' : null),
  markers: (G, s) => (s.step === 'stone' || s.step === 'end' ? ['stone'] : []),
};
