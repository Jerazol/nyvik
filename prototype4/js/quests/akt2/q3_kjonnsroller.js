// Q3 – Tuva vil bli smed. Forge with Tuva, help Jon cook, then argue with Ivar.
import C from '../../../content/akt2/q3_kjonnsroller.js';

export default {
  async start(G, s) {
    if (s.fish && !s.soup) G.carryItem('Fisk', 'fish');
  },

  async interact(G, id, s) {
    const { ui } = G;
    if (s.step === 'start' && (id === 'tuva' || id === 'jon')) {
      await ui.lines(C.tuva1);
      s.step = 'tasks';
      return true;
    }
    if (s.step !== 'tasks') return false;
    if ((id === 'anvil' || id === 'tuva') && !s.forge) {
      await ui.say(C.forgeIntro);
      ui.close();
      const { forgeGame } = await import('../../ui/forge.js');
      const hits = await forgeGame({ el: ui.el, $: ui.$, title: 'Smi en spiker med Tuva', who: 'Tuva' });
      if (hits >= 3) {
        await ui.say(C.forgeDone);
        G.bonus(hits * 2, 'Godt smidd');
        s.forge = true;
      } else {
        await ui.say('tuva', C.forgeRetry);
      }
      return true;
    }
    if (id === 'jon' && !s.soup) {
      if (s.fish) {
        G.carryItem(null);
        await ui.lines(C.jonSoup);
        s.soup = true;
      } else { await ui.say(C.jonNeedFish); s.asked = true; }
      return true;
    }
    if (id === 'maja' && s.asked && !s.fish) {
      await ui.say(C.majaFish);
      G.carryItem('Fisk', 'fish');
      s.fish = true;
      return true;
    }
    if (id === 'ivar' && s.forge && s.soup) {
      const ivar = G.cast.get('ivar');
      ivar.mood = 'sint';
      await ui.lines(C.ivarIntro);
      let good = 0;
      for (const r of C.rounds) {
        const pick = await ui.choose(r.by, r.text, r.answers.map(a => a.du));
        const a = r.answers[pick];
        await ui.say('du', a.du);
        await ui.say('ivar', a.ivar);
        if (a.good) good++;
      }
      ivar.mood = null;
      if (good < 2) { await ui.say(C.ivarFail); return true; }
      await ui.lines(C.ivarWin);
      G.state.choices.smia = C.choice;
      G.cast.get('tuva').mood = 'glad';
      await ui.ask(C.q_kjonn, 'kjonn');
      ui.unlock('kjonnsroller');
      await ui.ask(C.q_problem, 'kjonn');
      await ui.say(C.outro);
      G.cast.get('tuva').mood = null;
      s.step = 'done';
      G.complete();
      return true;
    }
    return false;
  },

  wants: (G, id, s) => s.step === 'tasks' && id === 'anvil' && !s.forge,
  label: (G, id, s) => (id === 'anvil' ? 'Smi sammen med Tuva' : id === 'jon' && s.fish && !s.soup ? 'Gi fisken til Jon' : null),
  objective(G, s) {
    if (s.step === 'start') return C.obj.start;
    if (s.forge && s.soup) return C.obj.ivar;
    const t = [];
    if (!s.forge) t.push(C.obj.forge);
    if (!s.soup) t.push(s.fish ? C.obj.giveFish : s.asked ? C.obj.fish : C.obj.jon);
    return t.join(' · ');
  },
  target(G, s) {
    if (s.step === 'start') return 'tuva';
    if (!s.forge) return 'anvil';
    if (!s.soup) return s.fish || !s.asked ? 'jon' : 'maja';
    return 'ivar';
  },
  markers(G, s) {
    if (s.step === 'start') return ['tuva'];
    if (s.forge && s.soup) return ['ivar'];
    return [...(!s.forge ? ['anvil'] : []), ...(!s.soup ? [s.asked && !s.fish ? 'maja' : 'jon'] : [])];
  },
};
