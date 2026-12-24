// Norsk 8. trinn, akt 4, Q3 – Revider. Ragna shows two versions of Petter's opening and of an ending (pick the
// better and say why). At the desk, rewrite your own draft (ui/nor/sistesiden_revider.js): the story from
// Skriveverkstedet if Akt 3 saved it (localStorage «nyvik-nor8-fortelling»), otherwise the last page from Q2,
// otherwise a draft from the writing club. Before and after side by side, one question.
import C from '../../../../content/nor8/sistesiden/q3_revider.js';
import { inSal, inside, door, doorWants, doorLabel, viaDoor, run, lastPage } from './rom.js';

const IN = ['inn', 'ragna', 'pc'];
function setup(G, room, s) {
  const a = room.at;
  room.party(false); room.lykta(false);
  if (s.step === 'inn') s.step = 'ragna';
  inside(G, { ragna: s.step === 'pc' ? [-5.0, -0.2, -6.2, -1.4] : [...a.ragna, -4.4, 5], petter: [...a.petter, -4.4, 4], kaja: [...a.kaja, -4.4, 4] });
}
function draft(G) {
  try { const f = JSON.parse(localStorage.getItem('nyvik-nor8-fortelling') ?? 'null'); if (f?.text?.trim()) return { text: f.text.trim() }; } catch (e) { /* none */ }
  const p = lastPage(G); if (p?.trim()) return { text: p.trim() };
  return { text: C.reserve, note: C.reserveNote };
}

export default {
  async start(G, s) {
    if (s.step === 'start') s.step = inSal(G) ? 'ragna' : 'inn';
    if (inSal(G)) setup(G, G.rooms.festsal, s);
  },
  wants: (G, id, s) => doorWants(G, id, s, IN) || (inSal(G) && ((s.step === 'ragna' && (id === 'ragna' || id === 'petter')) || (s.step === 'pc' && id === 'pc'))),
  label: (G, id, s) => (id === 'pc' ? 'Sett deg ved skrivepulten' : doorLabel(G, id, s)),
  async interact(G, id, s) {
    const { ui, state } = G;
    if (await door(G, id, s, { inSteps: IN, setup: (G, room) => setup(G, room, s) })) return true;
    if (s.step === 'ragna' && (id === 'ragna' || id === 'petter')) {
      await ui.lines(C.ragna);
      let first = true;
      for (const t of [C.apning, C.apningHvorfor, C.slutt]) { const r = await run(G, 'ragna', 'valg', t); first &&= r.first; }
      state.results.push({ quest: 'revider', q: 'To versjoner', firstTry: first });
      G.bonus(first ? 10 : 4, 'To versjoner');
      await ui.lines(C.tilPc);
      s.step = 'pc'; G.save();
      setup(G, G.rooms.festsal, s);
      return true;
    }
    if (s.step === 'pc' && id === 'pc') {
      const d = draft(G);
      await ui.say('forteller', C.pcIntro);
      const { getHovedmal } = await import('../../../ui/nor/hovedmal.js');
      const r = await run(G, 'forteller', 'revider', { ...C.revider, draft: d.text, note: d.note, standard: getHovedmal() });
      const { addToMappa } = await import('../../../ui/nor/skrivemappa.js');
      addToMappa(G, 'revidert', { title: 'Revidert tekst', prompt: C.revider.prompt, text: r.text, checks: r.checks, ticks: r.ticks });
      ui.unlock('revisjon');
      G.bonus(r.allOk ? 15 : 8, 'Revidert tekst');
      await ui.lines(C.outro);
      await ui.ask(C.q_revisjon, 'revider');
      state.choices.revider = C.choiceText;
      s.step = 'done';
      G.complete();
      return true;
    }
    return false;
  },
  objective: (G, s) => C.obj['step_' + s.step] ?? '',
  target: (G, s) => viaDoor(G, s, IN, s.step === 'ragna' ? 'ragna' : s.step === 'pc' ? 'pc' : null),
  markers(G, s) { const t = this.target(G, s); return t ? [t] : []; },
};
