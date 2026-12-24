// Norsk 8. trinn, akt 2, Q2 – Sidene i arkivet. Find the eight loose pages of «Lykta» around the cellar
// (spots side1–side8), then at the work table put them in order on the tension curve (Rekkefølge) and
// discover that the last page is missing. Two questions.
import C from '../../../../content/nor8/manuset/q2_sidene.js';
import { SIDER } from '../../../../content/nor/tekster/nor8_lykta.js';
import { inArkiv, outside, inside, door, doorWants, doorLabel, viaDoor, run } from './rom.js';

const IN = ['sider', 'bord'];
const next = s => [1, 2, 3, 4, 5, 6, 7, 8].find(n => !s.found.includes(n));
function setup(G, room, s) {
  const at = room.at;
  inside(G, { ragna: [...at.bord, 3.0, 2.0], tiril: [...at.bord2, 3.0, 2.0], petter: [...at.petter, 3.0, 2.0] });
  room.pages(s.found);
}

export default {
  async start(G, s) {
    s.found ??= [];
    if (s.step === 'start') s.step = 'sider';
    if (inArkiv(G)) { setup(G, G.rooms.arkiv, s); if (s.step === 'sider' && !s.found.length) await G.ui.lines(C.start); }
    else outside(G, []);
  },
  wants: (G, id, s) => doorWants(G, id, s, IN) || (inArkiv(G) && ((s.step === 'sider' && /^side[1-8]$/.test(id) && !s.found.includes(+id.slice(4))) || (s.step === 'bord' && id === 'arbeidsbord'))),
  label: (G, id, s) => (/^side/.test(id) ? 'Plukk opp arket' : id === 'arbeidsbord' ? 'Legg arkene i rekkefølge' : doorLabel(G, id, s)),
  async interact(G, id, s) {
    const { ui, state } = G;
    if (await door(G, id, s, { inSteps: IN, setup: (G, room) => setup(G, room, s) })) return true;
    if (s.step === 'sider' && /^side[1-8]$/.test(id)) {
      const n = +id.slice(4); if (s.found.includes(n)) return false;
      s.found.push(n); G.rooms.arkiv.pages(s.found);
      ui.toast(C.found.replace('{n}', s.found.length));
      if (s.found.length === 8) { s.step = 'bord'; await ui.lines(C.allFound); }
      G.save();
      return true;
    }
    if (s.step === 'bord' && (id === 'arbeidsbord' || id === 'ragna' || id === 'tiril')) {
      await ui.lines(C.bord);
      const items = SIDER.map(p => p.kort);
      const r = await run(G, 'tiril', 'rekke', { ...C.rekke, items, curve: { climax: 5 } });
      G.bonus(r.first ? 15 : 8, 'Rekkefølge og spenningskurve');
      ui.unlock('innledning', 'hoveddel', 'hoydepunkt', 'avslutning', 'spenningskurve');
      await ui.lines(C.missing);
      await ui.ask(C.q_hoydepunkt, 'sidene');
      await ui.ask(C.q_innledning, 'sidene');
      await ui.lines(C.outro);
      state.choices.sidene = C.choiceText;
      s.step = 'done';
      G.complete();
      return true;
    }
    return false;
  },
  objective: (G, s) => (C.obj['step_' + s.step] ?? '').replace('{n}', s.found?.length ?? 0),
  target: (G, s) => viaDoor(G, s, IN, s.step === 'sider' ? 'side' + next(s) : s.step === 'bord' ? 'arbeidsbord' : null),
  markers(G, s) { const t = this.target(G, s); return t ? [t] : []; },
};
