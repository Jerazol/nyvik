// Norsk 10. trinn, akt 3, Q4 – Leserinnlegget. The pupil picks a side and writes a letter to the editor by the
// five-paragraph model in Skriveverkstedet (kept in Skrivemappa); it goes on the front page on the pinboard.
import C from '../../../../content/nor10/malstriden/q4_innlegg.js';
import { inRoom, inside, door, doorWants, doorLabel, viaDoor, write } from './rom.js';

const IN = ['sander', 'oppslag'];
const firstSentence = t => (String(t ?? '').replace(/\s+/g, ' ').trim().match(/^.{0,90}?[.!?](\s|$)/)?.[0] ?? String(t ?? '').slice(0, 80)).trim();
function front(G, room, s) {
  const side = C.sides.find(x => x.id === s.side);
  if (side && s.lead) room.front(side.head, [s.lead, '– av en elev i 10. trinn', 'Folkemøte i kveld i kommunestyresalen'], 'SKULEAVISA · TEMANUMMER');
}
const setup = (G, room, s) => {
  inside(G, 'skuleavisa', { sander: [...room.at.pult2, 1.0, -0.7], kaja: [...room.at.pult1, -1.0, -0.7], even: [...room.at.pult3, -1.0, 0.7], ande: [...room.at.pult4, 1.0, 0.7] });
  room.board('Leserinnlegget', 'Påstand · argument · motargument · avslutning');
  front(G, room, s);
};

export default {
  async start(G, s) {
    if (s.step === 'start') s.step = 'sander';
    if (inRoom(G)) setup(G, G.rooms.skuleavisa, s);
  },
  wants: (G, id, s) => doorWants(G, id, s, IN) || (id === 'red_oppslag' && s.step === 'oppslag' && inRoom(G)),
  label: doorLabel,
  async interact(G, id, s) {
    const { ui, state } = G;
    if (await door(G, id, s, { inSteps: IN, setup: (g, room) => setup(g, room, s) })) return true;
    if (s.step === 'sander' && id === 'sander') {
      await ui.lines(C.sander);
      const k = await ui.choose('sander', C.sidePrompt, C.sides.map(x => x.name));
      const side = C.sides[k]; s.side = side.id;
      await ui.say(C.sideSaid[side.id]);
      await ui.lines(C.femavsnitt);
      ui.unlock('femavsnitt');
      const { models, ...task } = C.verksted;
      const r = await write(G, 'sander', 'leserinnlegg', `Leserinnlegg: ${side.head}`, { ...task, model: models[side.id] });
      state.results.push({ quest: 'innlegg', q: 'Leserinnlegget', firstTry: !!r.allOk });
      G.bonus(r.allOk ? 20 : 10, 'Leserinnlegget');
      s.lead = firstSentence(r.text);
      state.choices.side = side.name;
      front(G, G.rooms.skuleavisa, s);
      await ui.lines(C.after);
      s.step = 'oppslag';
      return true;
    }
    if (s.step === 'oppslag' && (id === 'red_oppslag' || id === 'sander')) {
      await ui.lines(C.front);
      ui.unlock('hovedmal', 'sidemal');
      state.choices.innlegg = C.choiceText;
      s.step = 'done';
      G.complete();
      return true;
    }
    return false;
  },
  objective: (G, s) => C.obj[s.step] ?? '',
  target: (G, s) => viaDoor(G, s, IN, { sander: 'sander', oppslag: 'red_oppslag' }[s.step] ?? null),
  markers(G, s) { const t = this.target(G, s); return t ? [t] : []; },
};
