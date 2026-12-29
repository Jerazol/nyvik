// Act III Q5 – Tidshoppet. Through the law stone to today's Storting: hear two representatives,
// vote on a bill, then follow it to the government that carries it out.
import C from '../../../content/akt3/q5_storting.js';

function stageStorting(G) {
  const r = G.rooms.storting;
  r.place('ragnhild', 0, -7.4, 0, 10);
  r.place('signe', -2.2, -5.6, 0, 10);              // on the carpet in front of the desks
  r.place('ola', 2.2, -5.6, 0, 10);
}
function stageGov(G) {
  const r = G.rooms.regjering;
  r.sit('lien', ...r.seats.pm, 0, 0, 0.46);   // in the prime minister's chair at the far end of the table
  r.place('hovde', 2.3, 4.6, 0, 7);
}

export default {
  async start(G, s) {
    s.reps ??= {};
    if (G.inside() === 'storting') stageStorting(G);
    if (G.inside() === 'regjering') stageGov(G);
  },

  async interact(G, id, s) {
    const { ui, state } = G;
    if (s.step === 'start' && id === 'lawstone') {
      await ui.lines(C.stone);
      ui.close();
      await G.enterInterior('storting');
      stageStorting(G);
      s.step = 'ragnhild'; return true;
    }
    if (s.step === 'ragnhild' && id === 'ragnhild') { await ui.lines(C.ragnhild); s.step = 'reps'; return true; }
    if (s.step === 'reps' && (id === 'signe' || id === 'ola') && !s.reps[id]) {
      await ui.lines(C[id]); s.reps[id] = true;
      if (s.reps.signe && s.reps.ola) s.step = 'vote';
      return true;
    }
    if (s.step === 'vote' && id === 'ragnhild') {
      const pick = await ui.choose('forteller', C.votePrompt, C.voteOptions);
      state.choices.storting = `${C.choiceText} ${C.voteOptions[pick].toLowerCase()}.`;
      await ui.lines(C.result);
      await ui.ask(C.q_stortinget, 'storting');
      ui.unlock('stortinget');
      s.voted = true;
      await ui.say(C.toGov);
      s.step = 'gov'; return true;
    }
    if (s.step === 'gov' && id === 'st_regjering') {
      ui.close();
      await G.enterInterior('regjering');
      stageGov(G);
      s.step = 'lien'; return true;
    }
    if (s.step === 'lien' && id === 'lien') { await ui.lines(C.lien); s.step = 'hovde'; return true; }
    if (s.step === 'hovde' && id === 'hovde') { await ui.lines(C.hovde); s.step = 'lien2'; return true; }
    if (s.step === 'lien2' && id === 'lien') {
      await ui.lines(C.lien2);
      await ui.sort(C.sort_makt, 'storting');
      ui.unlock('regjeringen');
      await ui.ask(C.q_parlamentarisme, 'storting');
      ui.unlock('parlamentarisme');
      await ui.say(C.outro);
      s.step = 'done'; G.complete(); return true;
    }
    return false;
  },

  wants: (G, id, s) => (s.step === 'start' && id === 'lawstone') || (s.step === 'gov' && id === 'st_regjering'),
  label: (G, id, s) => (id === 'lawstone' ? 'Legg hånda på lovsteinen' : null),
  objective(G, s) {
    if (s.step === 'reps') return `${C.obj.reps} (${Object.keys(s.reps).length}/2)`;
    return C.obj[{ start: 'stone', ragnhild: 'ragnhild', vote: 'vote', gov: 'gov', lien: 'lien', hovde: 'hovde', lien2: 'lien2' }[s.step]] ?? '';
  },
  markers(G, s) {
    switch (s.step) {
      case 'start': return ['lawstone'];
      case 'ragnhild': case 'vote': return ['ragnhild'];
      case 'reps': return ['signe', 'ola'].filter(r => !s.reps[r]);
      case 'gov': return ['st_regjering'];
      case 'lien': case 'lien2': return ['lien'];
      case 'hovde': return ['hovde'];
    }
    return [];
  },
  target(G, s) { return this.markers(G, s)[0] ?? null; },
};
