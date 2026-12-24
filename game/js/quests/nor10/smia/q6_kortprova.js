// Norsk 10. trinn, akt 2, Q6 – Kortprøva. Three stations in Smia the day before the test: Olav (nouns), Tiril
// (adjectives) and Even (verbs), two questions each, in any order (bokmål stations if the pupil has nynorsk as
// hovedmål). Then the «Bøyingskort» in Skrivemappa (what went right first time, and the rules), the tip about
// «Øv til prøven», and the offer to download Skrivemappa. Last quest of the act; ends outside on the square.
import C from '../../../../content/nor10/smia/q6_kortprova.js';
import { inSmia, inside, door, doorWants, doorLabel, viaDoor, restore, goOut, POS } from './rom.js';

const IN = ['inn', 'stasjonar'];
const ORDER = ['olav', 'tiril', 'even'];
const setup = G => inside(G, { olav: POS.olavEsse, tiril: POS.tirilHylle, even: POS.evenBenk });
const opts = { inSteps: IN, setup, enter: { inn: 'stasjonar' } };
const next = s => ORDER.find(id => !(s.done ?? []).includes(id));

export default {
  async start(G, s) {
    if (s.step === 'start') { s.step = 'inn'; s.done = []; }
    restore(G, s, opts);
  },
  wants: (G, id, s) => doorWants(G, id, s, IN),
  label: doorLabel,
  async interact(G, id, s) {
    const { ui, state } = G;
    if (await door(G, id, s, opts)) return true;
    if (s.step !== 'stasjonar' || !inSmia(G) || !ORDER.includes(id)) return false;
    s.done ??= []; s.first ??= {};
    if (!s.intro) { s.intro = true; await ui.lines(C.intro); }
    if (s.done.includes(id)) { await ui.say(C.waitStation); return true; }
    const { getHovedmal } = await import('../../../ui/nor/hovedmal.js');
    const st = (getHovedmal() === 'nn' ? C.stationsNb : C.stations)[id];
    await ui.lines(st.lines);
    let ok = true;
    for (const q of st.asks) if (!(await ui.ask(q, 'kortprova'))) ok = false;
    s.first[id] = ok; s.done.push(id);
    G.save();
    if (s.done.length < ORDER.length) return true;
    // all three stations done
    await ui.lines(C.allDone);
    const stations = getHovedmal() === 'nn' ? C.stationsNb : C.stations;
    const lines = ORDER.map(k => (s.first[k] ? C.cardOk : C.cardWork).replace('{area}', stations[k].area));
    const { addCard, exportMappa } = await import('../../../ui/nor/skrivemappa.js');
    addCard(G, 'boyingskort', { title: C.cardTitle, lines: [...lines, ...C.cardRules] });
    state.choices.boyingskort = `Bøyingskortet ditt: ${lines.join(' · ')}`;
    G.bonus(5 + 5 * ORDER.filter(k => s.first[k]).length, 'Stasjonane');
    await ui.lines(C.outro);
    await ui.fade('Du går ut på torget …', async () => goOut(G, ['tiril', 'even', 'olav']));
    const pick = await ui.choose(C.mappa.speaker, C.mappa.text, C.mappa.options);
    if (pick === 0) exportMappa(G);
    state.choices.kortprova = C.choiceText;
    s.step = 'done';
    G.complete();
    return true;
  },
  objective: (G, s) => (!inSmia(G) && IN.includes(s.step) ? C.obj.step_inn : C.obj['step_' + s.step] ?? ''),
  target: (G, s) => viaDoor(G, s, IN, s.step === 'stasjonar' ? next(s) ?? null : null),
  markers(G, s) { const t = this.target(G, s); return t ? [t] : []; },
};
