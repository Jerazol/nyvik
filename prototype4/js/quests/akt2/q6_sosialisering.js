// Q6 – Den nye gutten. You teach the newcomer Eilif the norms you learned yourself
// (using the cards in your notebook) – sosialisering from the other side.
import C from '../../../content/akt2/q6_sosialisering.js';
import Q2 from '../../../content/akt2/q2_normer.js';

export default {
  async start(G, s) {
    const arvid = G.cast.get('arvid'), eilif = G.cast.get('eilif');
    if (s.step === 'start') {
      await G.ui.say(C.intro);
      arvid.place(0.5, -42); eilif.place(-0.8, -41.5);
      G.player.place(0, -10, 0);
      G.ui.close();
      await Promise.all([arvid.walkTo(0.5, -15.5, 2.2), eilif.walkTo(-0.9, -15, 2.2)]);
      s.step = 'meet';
      return;
    }
    if (s.step === 'meet') { arvid.place(0.5, -15.5); eilif.place(-0.9, -15); }
    if (s.step === 'teach') { arvid.place(0.5, -15.5); eilif.place(G.player.pos.x + 1, G.player.pos.z + 1); eilif.follow(true); }
    if (s.step === 'gunhild') { arvid.place(-19.5, 15); eilif.place(-18.5, 14); }
  },

  async interact(G, id, s) {
    const { ui, state } = G;
    s.taught ??= [];
    if (s.step === 'meet' && (id === 'arvid' || id === 'eilif')) {
      await ui.lines(C.arvid1);
      await ui.say(C.eilif1);
      G.cast.get('eilif').follow(true);
      s.step = 'teach';
      return true;
    }
    if (s.step === 'teach' && C.teach[id] && !s.taught.includes(id)) {
      const t = C.teach[id];
      const ids = Object.keys(Q2.norms).filter(n => state.norms.includes(n));
      const pick = await ui.choose('forteller', t.prompt, ids.map(n => Q2.norms[n].card));
      if (ids[pick] !== t.norm) { await ui.say(C.wrongTeach); return true; }
      await ui.say(t.eilif);
      s.taught.push(id);
      if (s.taught.length >= C.needed) {
        const eilif = G.cast.get('eilif');
        eilif.follow(false);
        G.cast.get('arvid').place(-19.5, 15); eilif.place(-18.5, 14);
        state.choices.eilif = C.choice;
        s.step = 'gunhild';
      }
      return true;
    }
    if (s.step === 'gunhild' && id === 'gunhild') {
      await ui.lines(C.gunhild);
      await ui.ask(C.q_sos, 'sosial');
      ui.unlock('sosialisering');
      await ui.sort(C.sort_sos, 'sosial');
      await ui.say(C.outro);
      s.step = 'done';
      G.complete();
      return true;
    }
    return false;
  },

  wants: (G, id, s) => s.step === 'teach' && !!C.teach[id] && !(s.taught ?? []).includes(id),
  label: (G, id, s) => (s.step === 'teach' && C.teach[id] ? 'Lær Eilif normen her' : null),
  objective(G, s) {
    if (s.step === 'teach') return `${C.obj.teach} (${(s.taught ?? []).length}/${C.needed})`;
    return { start: '', meet: C.obj.meet, gunhild: C.obj.gunhild }[s.step];
  },
  target: (G, s) => ({ meet: 'arvid', gunhild: 'gunhild' }[s.step] ?? null),
  markers: (G, s) => (s.step === 'meet' ? ['arvid'] : s.step === 'gunhild' ? ['gunhild']
    : s.step === 'teach' ? Object.keys(C.teach).filter(i => !(s.taught ?? []).includes(i)) : []),
};
