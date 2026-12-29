// Act III Q1 – «Hvis Brand bestemte». A what-if: the player sees three consequences of
// dictatorship (censorship, punishment without trial, unfair sharing), then names it.
import C from '../../../content/akt3/q1_diktatur.js';

const ORDER = ['tavle', 'arrest', 'korn'];
const STAB = [8.6, -15.6];
// Brand sits in the high seat by the fire (world/village.js: seat centre (0, -3.7), seat top 0.61 m), facing the fire
const throne = G => G.cast.get('brand').sit(0, -3.62, 0, 0.61);

function stage(G, s) {
  // the noticeboard stands while the what-if lasts, unless the player tore it down
  G.noticeBoard?.(s.step === 'tavle' || (['arrest', 'korn'].includes(s.step) && G.state.choices.tavle === C.choices.leave));
  const g = G.cast.get('grim'), sindre = G.cast.get('sindre');
  if (['tavle', 'arrest', 'korn'].includes(s.step)) throne(G);
  if (s.step === 'tavle') g.place(4.8, -5.6);
  if (s.step === 'arrest') {
    g.place(8.4, 10.6); sindre.place(7.6, 11.2); sindre.mood = 'lei';
    // the neighbours who usually stand here step back and watch
    for (const [id, x, z] of [['kari', 10.2, 13.4], ['per', 11.0, 11.8]]) { const n = G.cast.get(id); n.place(x, z); n.face(7.9, 11); }
  }
  if (s.step === 'korn') { g.place(STAB[0] + 1, STAB[1]); G.cast.get('gunhild').place(STAB[0] - 1.2, STAB[1] + 1); G.cast.get('halvor').place(STAB[0] - 2.4, STAB[1] + 0.2); }
}

export default {
  async start(G, s) {
    if (s.step === 'start') {
      G.sky.setTime('kveld', 3); G.state.day = 'kveld';
      throne(G);
      await G.ui.lines(C.intro);
      s.step = 'tavle';
    }
    stage(G, s);
  },

  async interact(G, id, s) {
    const { ui, state } = G;
    if (s.step === 'tavle' && (id === 'tavle' || id === 'grim')) {
      await ui.lines(C.tavle.read);
      const pick = await ui.choose('forteller', C.tavle.prompt, C.tavle.options);
      await ui.lines(pick === 0 ? C.tavle.tear : C.tavle.leave);
      state.choices.tavle = pick === 0 ? C.choices.tear : C.choices.leave;
      s.step = 'arrest'; stage(G, s); return true;
    }
    if (s.step === 'arrest' && (id === 'sindre' || id === 'grim' || id === 'well')) {
      await ui.lines(C.arrest.see);
      const pick = await ui.choose('forteller', C.arrest.prompt, C.arrest.options);
      await ui.lines(pick === 0 ? C.arrest.protest : C.arrest.silent);
      const stole = G.peek('akt2')?.sanctions?.some(x => x.formal && !x.positive);
      if (stole) await ui.lines(C.arrest.apple);
      state.choices.arrest = pick === 0 ? C.choices.protest : C.choices.silent;
      G.cast.get('sindre').show(false);
      s.step = 'korn'; stage(G, s); return true;
    }
    if (s.step === 'korn' && ['stabbur', 'gunhild', 'halvor', 'grim'].includes(id)) {
      await ui.lines(C.korn.see);
      const pick = await ui.choose('forteller', C.korn.prompt, C.korn.options);
      await ui.lines(pick === 0 ? C.korn.ask : C.korn.walk);
      // wake up from the what-if
      G.sky.setTime('dag', 3); state.day = 'dag';
      G.noticeBoard?.(false);
      const c = G.cast;
      c.get('grim').show(false);
      c.get('sindre').mood = null; c.get('sindre').place(3.5, 38.6);
      c.get('gunhild').place(-12.2, 9.6); c.get('halvor').place(-17.5, -1.5);
      c.get('brand').place(0, -6.2, 0);
      c.get('sigrid').sit(0, -3.62, 0, 0.61);            // Brand is gone from the high seat; Sigrid sits there again
      G.player.place(-1.2, 3.6, Math.atan2(1.2, -5.4));
      await ui.lines(C.wake);
      await ui.sort(C.sort_styreform, 'brand');
      await ui.ask(C.q_diktatur, 'brand');
      ui.unlock('diktatur');
      await ui.say(C.outro);
      c.get('sigrid').place(-1.2, -10.8);
      s.step = 'done'; G.complete(); return true;
    }
    return false;
  },

  wants: (G, id, s) => (s.step === 'tavle' && id === 'tavle') || (s.step === 'arrest' && id === 'well') || (s.step === 'korn' && id === 'stabbur'),
  label: (G, id, s) => ({ tavle: 'Les oppslagstavla', well: 'Gå bort til brønnen', stabbur: 'Se på kornutdelingen' }[id] ?? null),
  objective: (G, s) => (ORDER.includes(s.step) ? `${C.obj.events} (${ORDER.indexOf(s.step) + 1}/3): ${C.eventNames[s.step]}` : ''),
  target: (G, s) => ({ tavle: 'tavle', arrest: 'sindre', korn: 'stabbur' }[s.step] ?? null),
  markers: (G, s) => [{ tavle: 'tavle', arrest: 'sindre', korn: 'stabbur' }[s.step]].filter(Boolean),
};
