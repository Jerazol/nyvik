// Norsk 8. trinn, akt 3, Q4 – Skriveøkta. Viken joins the workshop: the pupil picks person, place and problem,
// writes their own story (250–500 words) in Skriveverkstedet with honest checks (length, paragraphs, dialogue
// punctuation, capitals, varied openings, the hovedmål) and self-assessment ticks, then marks one sentence of
// each narrative mode and the climax in their own text. The story goes into Skrivemappa.
import C from '../../../../content/nor8/verkstedet/q4_okta.js';
import { capitalsCheck } from '../../../ui/nor/verkstedet_ui.js';
import { inV, outside, workshopPeople, door, doorWants, doorLabel, viaDoor, run, mappa, hovedmal } from './rom.js';
import { MODES } from '../../../ui/nor/verkstedet_ui.js';

const IN = ['viken'];
const setup = (G, room) => workshopPeople(G, room, 'okta');

export default {
  async start(G, s) {
    if (s.step === 'start') s.step = 'viken';
    if (inV(G)) setup(G, G.rooms.verksted); else outside(G, []);
  },
  wants: (G, id, s) => doorWants(G, id, s, IN),
  label: doorLabel,
  async interact(G, id, s) {
    const { ui, state } = G;
    if (await door(G, id, s, { inSteps: IN, setup })) return true;
    if (s.step === 'viken' && id === 'ragna') { await ui.say(['ragna', 'Viken har teke over skriveøkta. Han står ved bordet borte ved vindauget.']); return true; }
    if (s.step === 'viken' && id === 'viken') {
      await ui.lines(C.viken);
      const plan = s.plan ?? await run(G, 'viken', 'ppp', C.ppp);
      s.plan = plan; G.save();
      await ui.lines(C.vikenPlan);
      const opening = state.q.apning?.opening;
      const std = await hovedmal();
      const brief = `${C.verksted.brief} Planen din: ${plan.person} – ${plan.plass} – ${plan.problem}.${opening ? ` Åpningen din: «${opening.slice(0, 140)}${opening.length > 140 ? ' …' : ''}»` : ''}`;
      const r = await run(G, 'viken', 'verksted', { ...C.verksted, standard: std, brief });
      // capital letters checked here, dialogue-aware (the shared check flags «– Kom! ropte hun.»)
      r.checks.capitals = capitalsCheck(r.text).ok; r.allOk = r.allOk && r.checks.capitals;
      try { localStorage.setItem('nyvik-nor8-fortelling', JSON.stringify({ text: r.text })); } catch {}   // Akt 4 revises it
      if (!r.checks.capitals) await ui.say(C.capsNote);
      const m = await run(G, 'viken', 'merk', { ...C.merk, text: r.text });
      if (m.missing.length) await ui.say(['forteller', C.missingNote]);
      const t = await run(G, 'forteller', 'valg', C.type);
      const kind = C.type.options[t.pick] ?? '';
      const marked = Object.entries(m.marks).map(([k, v]) => `${MODES[k].label}: «${v}»`).join('\n');
      await mappa(G, 'fortelling', {
        title: 'Fortellingen min til Nyvik-boka', prompt: `${C.verksted.prompt} Plan: ${plan.person}, ${plan.plass}, ${plan.problem}. Åpning: ${kind}.`,
        text: r.text, checks: { ...r.checks, fortellermater: !m.missing.length }, ticks: [...r.ticks, ...(marked ? [`Merket i teksten:\n${marked}`] : [])],
      });
      G.bonus(r.allOk ? 25 : 10, 'Fortellingen din');
      if (!m.missing.length && !m.hints) G.bonus(10, 'Alle fortellermåtene funnet');
      ui.unlock('avsnitt');
      await ui.lines(C.vikenDone);
      state.choices.okta = `${C.choiceText} Plan: ${plan.person}, ${plan.plass}, ${plan.problem}. ${r.words ?? ''} ord.`.replace(/ \. /, ' ');
      s.step = 'done';
      G.complete();
      return true;
    }
    return false;
  },
  objective: (G, s) => C.obj['step_' + s.step] ?? '',
  target: (G, s) => viaDoor(G, s, IN, s.step === 'viken' ? 'viken' : null),
  markers(G, s) { const t = this.target(G, s); return t ? [t] : []; },
};
