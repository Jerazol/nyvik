// Norsk 10. trinn, akt 3, Q5 – Folkemøtet. A fictional public meeting in the council hall (world/sapmi_rooms.js,
// room «kommunestyre», reused read-only – the same pattern as samfunnsfag 10, akt 4 «Høringa»). The pupil picks a
// side, three of six arguments and a reply to one counter-argument. The outcome (a–d) follows from the strength of
// the case (S = sum of the weights), never from the side: every side can win, and every side can lose.
import C from '../../../../content/nor10/malstriden/q5_folkemote.js';
import { inRoom, only, near, exitTo } from './rom.js';

// a: your side wins · b: a compromise close to your view · c: postponed · d: the other side wins
export const outcome = S => (S >= 6 ? 'a' : S >= 4 ? 'b' : S >= 2 ? 'c' : 'd');

// four at the front; Gudrun, Even and Ánde on the back row by the door, behind the pupil at the lectern (and so
// out of view – the hall stays under 150 draw calls on Lav)
const HALL = { solveig: 'solveig', kaja: 'terje', sander: 'elle', aasen: 'vilde', gudrun: [-4.6, 5.7], even: [4.6, 5.7], ande: [3.4, 5.9] };
function placeHall(G) {
  const room = G.rooms.kommunestyre;
  only(G, Object.keys(HALL));
  for (const [id, at] of Object.entries(HALL)) room.place(id, ...(Array.isArray(at) ? at : room.at[at]), 0, Array.isArray(at) ? -5 : 0.8);
}

export default {
  async start(G, s) {
    if (s.step === 'start') {
      if (G.inside()) exitTo(G, 'skole');
      only(G, ['solveig']); near(G, 'solveig', 'door_kommune', 1.6, 1.2);
    }
    if (s.step === 'mote') {
      if (inRoom(G, 'kommunestyre')) placeHall(G);
      else { s.step = 'start'; only(G, ['solveig']); near(G, 'solveig', 'door_kommune', 1.6, 1.2); }
    }
  },
  wants: (G, id, s) => s.step === 'start' && id === 'door_kommune',
  label: (G, id, s) => (id === 'door_kommune' && s.step === 'start' ? 'Gå inn til folkemøtet' : undefined),
  async interact(G, id, s) {
    const { ui, state } = G;
    if (s.step === 'start' && (id === 'solveig' || id === 'door_kommune')) {
      await ui.lines(C.outside);
      await ui.fade(C.fadeIn, async () => { await G.enterInterior('kommunestyre'); placeHall(G); });
      await ui.lines(C.inside);
      s.step = 'mote';
      return true;
    }
    if (s.step === 'mote' && id === 'solveig') {
      await ui.lines(C.opening);
      const side = C.sides[await ui.choose('solveig', C.sidePrompt, C.sides.map(x => x.name))];
      const picked = await ui.pick('du', C.argPrompt, side.args.map(a => a.t), 3);
      await ui.lines(picked.map(i => ['du', side.args[i].t]));
      await ui.say(side.counter.by, side.counter.text);
      await ui.ask(C.q_motsvar, 'folkemote');
      const rep = side.replies[await ui.choose('du', C.replyPrompt, side.replies.map(x => x.t))];
      await ui.say('du', rep.t);
      const S = picked.reduce((n, i) => n + side.args[i].w, 0) + rep.w;
      const o = outcome(S);
      G.bonus(S * 3, 'Innlegget på folkemøtet');
      await ui.lines(C.verdict);
      await ui.say(C.outcomes[side.id][o]);
      ui.toast({ a: 'Siden din vant fram', b: 'Et kompromiss', c: 'Saken ble utsatt', d: 'Den andre siden vant' }[o]);
      await ui.lines(C.reactions[o]);
      await ui.lines(C.gudrun);
      await ui.ask(C.q_respekt, 'folkemote');
      state.choices.folkemote = `På folkemøtet talte du for ${side.name.toLowerCase()} med argumentene: ${picked.map(i => `«${side.args[i].t}»`).join(' ')} Utfall: ${C.outcomes[side.id][o][1]}`;
      s.side = side.id; s.S = S; s.outcome = o;
      await ui.fade('Folkemøtet er over. Du går ut i kveldsmørket …', async () => { exitTo(G, 'door_kommune'); only(G, []); });
      await ui.lines(C.outro);
      s.step = 'done';
      G.complete();
      return true;
    }
    return false;
  },
  objective: (G, s) => C.obj[s.step] ?? '',
  target: (G, s) => ({ start: 'door_kommune', mote: 'solveig' }[s.step] ?? null),
  markers(G, s) { const t = this.target(G, s); return t ? [t] : []; },
};
