// Norsk 8. trinn, akt 4, Q2 – Den siste siden. Ragna shows the last sheet of «Lykta», which stops mid-sentence.
// Choose an open or closed ending and who is in the boat, write the last page (Skriveverkstedet) and justify
// the choice («fordi»). Through the law stone into the story world: the boat comes in (closed) or stops in
// the fog (open), and the narrator reads the pupil's own sentences. Back in the hall, Gudrun reveals that
// the author was her grandmother Astrid (fiction); read a page from Astrid's diary (riksmål 1920), one question.
import C from '../../../../content/nor8/sistesiden/q2_sistesiden.js';
import ASTRID from '../../../../content/nor/tekster/nor8_sistesiden_astrid.js';
import { inSal, inside, atStone, door, doorWants, doorLabel, viaDoor, story, run } from './rom.js';
import { sentences } from '../../../ui/nor/nor_ui.js';

const IN = ['inn', 'ragna', 'gudrun'];
function setup(G, room, s) {
  const a = room.at;
  room.party(false); room.lykta(true);
  if (s.step === 'inn') s.step = 'ragna';
  if (s.step === 'gudrun') inside(G, { gudrun: [...a.gudrun, -4.4, 5], ragna: [...a.ragna, -4.4, 5] });
  else inside(G, { ragna: [...a.ragna, -4.4, 5], tiril: [...a.tiril, -4.4, 5], petter: [...a.petter, -4.4, 4] });
}
const arrive = G => {
  const a = G.manus.spots.arrive, h = G.manus.spots.hanna;
  G.player.place(a.x, a.z, Math.atan2(-(h.x - a.x), -(h.z - a.z)));
};

export default {
  async start(G, s) {
    if (s.step === 'start') s.step = inSal(G) ? 'ragna' : 'inn';
    if (inSal(G)) setup(G, G.rooms.festsal, s);
    if (s.step === 'steinen' && !inSal(G)) atStone(G, ['ragna']);
    if (s.step === 'scene') story(G, true, s.mode ?? 'lukket');
  },
  wants: (G, id, s) => doorWants(G, id, s, IN) || (inSal(G) && ((s.step === 'ragna' && (id === 'ragna' || id === 'bord')) || (s.step === 'gudrun' && id === 'gudrun')))
    || (!inSal(G) && s.step === 'steinen' && (id === 'lawstone' || id === 'ragna')) || (s.step === 'scene' && id === 'hanna'),
  label: (G, id, s) => (id === 'bord' ? 'Se på det siste arket' : id === 'lawstone' && s.step === 'steinen' ? 'Legg hånda på lovsteinen' : doorLabel(G, id, s)),
  async interact(G, id, s) {
    const { ui, state } = G;
    if (await door(G, id, s, { inSteps: IN, fade: s.step === 'gudrun' ? C.gudrunInn : undefined, setup: (G, room) => setup(G, room, s) })) {
      if (s.step === 'steinen' && !inSal(G)) atStone(G, ['ragna']);
      return true;
    }
    if (s.step === 'ragna' && (id === 'ragna' || id === 'bord')) {
      await ui.lines(C.ragna);
      const t = await run(G, 'ragna', 'valg', { ...C.type, keepOrder: true });
      const w = await run(G, 'ragna', 'valg', { ...C.hvem, keepOrder: true });
      s.mode = t.pick === 0 ? 'lukket' : 'apen'; s.hvem = w.pick;
      const { getHovedmal } = await import('../../../ui/nor/hovedmal.js');
      const brief = `Din slutt: ${C.type.options[t.pick].split(' – ')[0].toLowerCase()} · I båten: ${C.hvem.options[w.pick].toLowerCase()}`;
      const r = await run(G, 'ragna', 'verksted', { ...C.verksted, brief, standard: getHovedmal() });
      const b = await run(G, 'ragna', 'verksted', { ...C.begrunn, brief: `${brief}. Bruk gjerne «fordi» eller «derfor».`, standard: getHovedmal() });
      const { addToMappa } = await import('../../../ui/nor/skrivemappa.js');
      addToMappa(G, 'sisteside', { title: 'Den siste siden av «Lykta»', prompt: `${C.verksted.prompt} (${brief})`, text: r.text, checks: r.checks, ticks: r.ticks });
      addToMappa(G, 'begrunnelse', { title: 'Hvorfor jeg valgte denne slutten', prompt: C.begrunn.prompt, text: b.text, checks: b.checks, ticks: b.ticks });
      state.choices.sisteside_tekst = r.text;
      state.choices.slutttype = s.mode === 'lukket' ? 'Du skrev en lukket slutt på «Lykta».' : 'Du skrev en åpen slutt på «Lykta».';
      G.bonus(r.allOk && b.allOk ? 15 : 8, 'Den siste siden');
      await ui.lines(C.steinen);
      s.step = 'steinen'; G.save();
      return true;
    }
    if (s.step === 'steinen' && !inSal(G) && (id === 'lawstone' || id === 'ragna')) {
      await ui.portal(...C.portal);
      story(G, true, s.mode);
      arrive(G);
      s.step = 'scene'; G.save();
      await ui.lines(C.arrive);
      return true;
    }
    if (s.step === 'scene' && id === 'hanna') {
      await ui.lines(s.mode === 'lukket' ? C.hannaLukket : C.hannaApen);
      const own = sentences(state.choices.sisteside_tekst ?? C.verksted.model).slice(0, 6);
      await ui.lines([['forteller', '«… Da hun så hvem det var,»'], ...own.map(t => ['forteller', t])]);
      await ui.fade(C.tilbake, async () => {
        story(G, false);
        const st = G.village.spots.lawstone;
        G.player.place(st.x + 0.4, st.z + 2.6, 0);
        atStone(G, []);
      });
      s.step = 'gudrun'; G.save();
      return true;
    }
    if (s.step === 'gudrun' && id === 'gudrun') {
      await ui.lines(C.gudrun);
      await run(G, 'gudrun', 'leser', { text: ASTRID, mode: 'les', ...C.lesDagbok });
      await ui.ask(C.q_hvorfor, 'sistesiden');
      await ui.lines(C.gudrunEtter);
      state.choices.sistesiden = C.choiceText;
      s.step = 'done';
      G.complete();
      return true;
    }
    return false;
  },
  objective: (G, s) => (s.step === 'steinen' && inSal(G) ? 'Gå ut og videre til lovsteinen.' : C.obj['step_' + s.step] ?? ''),
  target: (G, s) => (s.step === 'steinen' ? (inSal(G) ? 'ut_festsal' : 'lawstone') : s.step === 'scene' ? 'hanna' : viaDoor(G, s, IN, s.step === 'ragna' ? 'ragna' : s.step === 'gudrun' ? 'gudrun' : null)),
  markers(G, s) { const t = this.target(G, s); return t ? [t] : []; },
};
