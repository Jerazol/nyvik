// Norsk 8. trinn, akt 3, Q3 – Tre måter å begynne på. Even has found three loose openings of «Lykta» in the
// manuscript box (content/nor/tekster/nor8_verkstedet_apninger.js); the pupil sorts them by kind, answers what a
// retrospective opening tells the reader, picks a kind and writes an opening for their own story (checked in
// Skriveverkstedet, with peer response from Petter and Tiril). The club then votes over three openings.
import C from '../../../../content/nor8/verkstedet/q3_apning.js';
import TEXT from '../../../../content/nor/tekster/nor8_verkstedet_apninger.js';
import { capitalsCheck } from '../../../ui/nor/verkstedet_ui.js';
import { inV, outside, workshopPeople, door, doorWants, doorLabel, viaDoor, run, mappa, hovedmal } from './rom.js';

const IN = ['even'];
const setup = (G, room) => workshopPeople(G, room, 'apning');
const KINDS = ['kronologisk', 'in_medias_res', 'retrospektiv'];

export default {
  async start(G, s) {
    if (s.step === 'start') s.step = 'even';
    if (inV(G)) setup(G, G.rooms.verksted); else outside(G, []);
  },
  wants: (G, id, s) => doorWants(G, id, s, IN) || (inV(G) && id === 'v_tavle' && s.step === 'even'),
  label: (G, id, s) => (id === 'v_tavle' ? 'Se på de tre begynnelsene' : doorLabel(G, id, s)),
  async interact(G, id, s) {
    const { ui, state } = G;
    if (await door(G, id, s, { inSteps: IN, setup })) return true;
    if (s.step === 'even' && ['ragna', 'tiril', 'petter'].includes(id)) { await ui.say(['petter', 'Even har funnet noe i manuskassa. Han står ved tavla.']); return true; }
    if (s.step === 'even' && (id === 'even' || id === 'v_tavle')) {
      await ui.lines(C.even);
      const O = TEXT.openings;
      const first = await ui.sort({ ...C.sort, items: [[O.kronologisk, 0, C.sort.why?.[0]], [O.medias, 1, C.sort.why?.[1]], [O.retro, 2, C.sort.why?.[2]]] }, 'apning');
      G.bonus(first ? 10 : 4, 'Tre åpninger');
      await ui.ask(C.q_retro, 'apning');
      ui.unlock(...KINDS);
      await ui.lines(C.evenDone);
      const t = await run(G, 'forteller', 'valg', C.type);
      const kind = C.type.options[t.pick ?? 0] ?? C.type.options[0];
      const std = await hovedmal();
      const r = await run(G, 'forteller', 'verksted', { ...C.verksted, standard: std, brief: `${C.verksted.brief} Du valgte: ${kind.split(' –')[0]}.` });
      // capital letters checked here, dialogue-aware (the shared check flags «– Kom! ropte hun.»)
      r.checks.capitals = capitalsCheck(r.text).ok; r.allOk = r.allOk && r.checks.capitals;
      if (!r.checks.capitals) await ui.say(C.capsNote);
      await mappa(G, 'apning', { title: 'Åpningen av fortellingen min', prompt: `${C.verksted.prompt} (${kind.split(' –')[0]})`, text: r.text, checks: r.checks, ticks: r.ticks });
      s.opening = r.text; s.kind = kind.split(' –')[0];
      G.bonus(r.allOk ? 10 : 5, 'Din åpning');
      await ui.lines(C.vote);
      await run(G, 'forteller', 'stemmer', C.tally);
      await ui.lines(C.afterVote);
      state.choices.apning = `${C.choiceText} Du valgte: ${s.kind}.`;
      s.step = 'done';
      G.complete();
      return true;
    }
    return false;
  },
  objective: (G, s) => C.obj['step_' + s.step] ?? '',
  target: (G, s) => viaDoor(G, s, IN, s.step === 'even' ? 'even' : null),
  markers(G, s) { const t = this.target(G, s); return t ? [t] : []; },
};
