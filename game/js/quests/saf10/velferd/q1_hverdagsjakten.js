// 10. trinn, akt 1, Q1 – Hverdagsjakten. The homework from the weekly plan as a hunt:
// find at least five welfare services in Nyvik. Each one: a short scene, one question,
// and «what if it didn't exist?» (the screen turns grey for a moment). Then back to Gudrun.
import C from '../../../../content/saf10/velferd/q1_hverdagsjakten.js';

const IDS = Object.keys(C.spots);
const left = s => IDS.filter(id => !s.found.includes(id));

async function whatIf(G, text) {
  document.body.classList.add('whatif');
  await G.ui.say('forteller', '🔍 Hva om det ikke fantes? ' + text);
  document.body.classList.remove('whatif');
}

export default {
  async start(G, s) {
    s.found ??= [];
    if (s.step === 'start') {
      await G.ui.lines(C.intro);
      s.step = 'gudrun';
    }
  },

  wants: (G, id, s) => (s.step === 'hunt' || s.step === 'back') && IDS.includes(id) && !s.found.includes(id),
  label: (G, id) => (C.spots[id] ? `Undersøk: ${C.spots[id].label}` : undefined),

  async interact(G, id, s) {
    const { ui } = G;
    if (id === 'gudrun') {
      if (s.step === 'gudrun') { await ui.lines(C.gudrun1); s.step = 'hunt'; return true; }
      if (s.step === 'hunt') { await ui.say(C.gudrunWaiting[0], C.gudrunWaiting[1].replace('{n}', s.found.length)); return true; }
      if (s.step === 'back') {
        await ui.lines(C.gudrun2);
        await ui.ask(C.q_velferdsstat, 'jakten');
        ui.unlock('velferdsstat');
        await ui.sort(C.sort_ordninger, 'jakten');
        ui.unlock('universell', 'behovsprovd');
        G.state.choices.jakten = `I hverdagsjakten fant du: ${s.found.map(f => C.spots[f].title.toLowerCase()).join(', ')}.`;
        await ui.lines(C.outro);
        s.step = 'done';
        G.complete();
        return true;
      }
    }
    if ((s.step === 'hunt' || s.step === 'back') && C.spots[id] && !s.found.includes(id)) {
      const sp = C.spots[id];
      await ui.say(sp.say);
      await ui.ask(sp.q, 'jakten');
      await whatIf(G, sp.whatif);
      s.found.push(id);
      if (s.found.length === 1) ui.unlock('skatt', 'fellesgode');
      ui.toast(C.foundToast.replace('{title}', sp.title).replace('{n}', Math.min(s.found.length, C.need)));
      if (s.step === 'hunt' && s.found.length >= C.need) { s.step = 'back'; ui.toast(C.readyToast); }
      return true;
    }
    return false;
  },

  objective(G, s) {
    if (s.step === 'gudrun') return C.obj.gudrun;
    if (s.step === 'hunt') return C.obj.hunt.replace('{n}', s.found.length);
    if (s.step === 'back') return C.obj.back.replace('{n}', s.found.length);
    return '';
  },
  // the compass points to the nearest service not yet found
  target(G, s) {
    if (s.step === 'gudrun' || s.step === 'back') return 'gudrun';
    if (s.step !== 'hunt') return null;
    const p = G.player.pos, sp = G.village.spots;
    return left(s).sort((a, b) => Math.hypot(sp[a].x - p.x, sp[a].z - p.z) - Math.hypot(sp[b].x - p.x, sp[b].z - p.z))[0] ?? null;
  },
  markers(G, s) {
    if (s.step === 'gudrun') return ['gudrun'];
    if (s.step === 'hunt') return left(s);
    if (s.step === 'back') return ['gudrun'];
    return [];
  },
};
