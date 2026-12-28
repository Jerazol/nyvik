// 10. trinn, akt 4, Q4 – Høringa. A role-play hearing in Nyvik's council hall about the wind farm on
// Storfjellet. The pupil picks a party, builds the case from 3 of 6 arguments and answers one
// counter-argument. The outcome (a–d) follows from the strength of the case (S) and whether the
// legal shields from Q3 were used – there is no single «right» ending. Every party reacts afterwards.
import C from '../../../../content/saf10/sapmi/q4_hoyring.js';

// a: granted as planned · b: granted with conditions · c: rejected · d: granted, then taken to court
export function outcome(side, S, shield) {
  if (side === 'mot') return S >= 6 && shield ? 'c' : S >= 4 ? 'b' : shield ? 'd' : 'a';
  return S >= 6 && shield ? 'a' : S >= 6 ? 'd' : S >= 4 ? 'b' : 'c';
}

const PEOPLE = ['solveig', 'terje', 'vilde', 'elle', 'even', 'ande'];

function placeRoom(G) {
  const room = G.rooms.kommunestyre;
  // the council members sit on their stools along the U, the public (Ande) stands by the benches
  for (const id of PEOPLE) (id === 'ande' ? room.place : room.sit)(id, ...room.at[id], 0, 0.8);
}

function door(G) {
  const d = G.village.spots.door_kommune;
  return { x: d.x, z: d.z };
}

export default {
  async start(G, s) {
    const d = door(G);
    if (s.step === 'start') {
      G.cast.get('solveig').place(d.x + 1.3, d.z + 0.8, Math.atan2(-1.3, -0.8) + Math.PI);
      for (const id of ['ande', 'biret', 'ristin']) G.cast.get(id).show(false);
    }
    if (['inne', 'ute'].includes(s.step)) {
      if (!G.rooms.kommunestyre) { await G.enterInterior('kommunestyre'); }
      placeRoom(G);
    }
    if (s.step === 'snakk') G.cast.get('ande').place(d.x - 1.4, d.z + 1.2, 0);
  },

  wants: (G, id, s) => (s.step === 'start' && id === 'door_kommune') || (s.step === 'ute' && id === 'ks_utgang'),
  label: (G, id, s) => (id === 'door_kommune' && s.step === 'start' ? 'Gå inn i kommunestyresalen' : undefined),

  async interact(G, id, s) {
    const { ui, state } = G;
    if (s.step === 'start' && (id === 'solveig' || id === 'door_kommune')) {
      await ui.lines(C.solveigOut);
      await G.enterInterior('kommunestyre');
      placeRoom(G);
      await ui.lines(C.inside);
      s.step = 'inne'; return true;
    }
    if (s.step === 'inne' && id === 'solveig') {
      // 1) role, 2) three arguments, 3) the reply to a counter-argument – three questions, no more
      const r = await ui.choose('solveig', C.rolePrompt, C.roles.map(x => x.name));
      const role = C.roles[r];
      const picked = await ui.pick('du', C.argPrompt, role.args.map(a => a.t), 3);
      await ui.lines(picked.map(i => ['du', role.args[i].t]));
      await ui.say(role.counter.by, role.counter.text);
      const rep = role.replies[await ui.choose('du', C.replyPrompt, role.replies.map(x => x.t))];
      const strong = picked.filter(i => role.args[i].w === 2).length;
      const shield = picked.some(i => role.args[i].shield);
      const S = picked.reduce((n, i) => n + role.args[i].w, 0) + rep.w;
      const V = C.verdict;
      await ui.say('forteller', [V.strong.replace('{n}', strong), shield ? V.shieldYes : V.shieldNo, rep.w === 2 ? V.replyGood : V.replyWeak].join(' '));
      await ui.say(C.vote);
      const o = outcome(role.side, S, shield);
      ui.toast(`🗳️ ${C.outcomes[o].title}`);
      await ui.lines(C.outcomes[o].lines);
      await ui.say(C.realNote);
      ui.unlock('interessekonflikt', 'horing');
      Object.assign(s, { role: role.id, outcome: o, S, shield });
      state.choices.hoyring = C.choiceText.replace('{role}', role.name[0].toLowerCase() + role.name.slice(1)).replace('{outcome}', C.outcomes[o].title.toLowerCase());
      G.save();
      s.step = 'ute'; return true;
    }
    if (s.step === 'ute' && (id === 'ks_utgang' || PEOPLE.includes(id))) {
      for (const p of PEOPLE) G.cast.get(p).show(false);
      const d = door(G);
      G.exitInterior({ x: d.x, z: d.z + 2.6, yaw: Math.PI });
      G.cast.get('ande').place(d.x - 1.4, d.z + 1.2, Math.atan2(1.4, 1.4));
      s.step = 'snakk'; return true;
    }
    if (s.step === 'snakk' && id === 'ande') {
      await ui.lines(C.ande);
      await ui.ask(C.q_interessekonflikt, 'hoyring');
      const w = C.write;
      await ui.write(w.by, w.prompt, w.min, w.key);
      ui.unlock('drofting');
      await ui.say(C.outro);
      s.step = 'done'; G.complete(); return true;
    }
    return false;
  },

  objective: (G, s) => C.obj[s.step] ?? '',
  target: (G, s) => ({ start: 'door_kommune', inne: 'solveig', ute: 'ks_utgang', snakk: 'ande' }[s.step] ?? null),
  markers: (G, s) => ({ start: ['door_kommune'], inne: ['solveig'], ute: ['ks_utgang'], snakk: ['ande'] }[s.step] ?? []),
};
