// KRLE 10. trinn, akt 3, Q2 – Intervjuet. The pupil visits the insiders of the chosen tradition: Torunn and Marit
// Aune in Nyvik kyrkje, Rakel and Noa Stern at home, Karin in her kitchen, or Ánde in the school library.
// Three rounds of «Spør, ikke gjett»: one open question per round is good; a guess or a leading question gets a
// friendly correction and the pupil tries again (first try is recorded). Then a short free text on what was
// surprising. At the notes spot the answers become cards in the second column of the grid
// (ui/krle/sammenlign.js), the pupil rewrites an unfair textbook sentence and answers what made a question good.
import C from '../../../../content/krle10/sammenligning/q2_intervju.js';
import Q1, { ROWS, PARTNERS } from '../../../../content/krle10/sammenligning/q1_velg.js';
import { writeWithHint } from '../../nat/fritekst.js';
import { inLibrary, goLibrary, leaveLibrary, goHome, record } from '../../krle/felles.js';
import { inTown, partnerOf, goRoom, leaveTo } from './felles.js';

const P = G => C.partners[partnerOf(G)];
// where each interview happens: the outdoor door spot, the room, the people and where they stand, the notes spot
const SETUP = {
  kristendom: { door: 'kyrkje', room: 'kyrkje', place: { marit: 'marit', torunn: 'torunn' }, talk: ['marit', 'torunn'], notes: 'ky_benk', exit: 'ky_utgang' },
  jodedom:    { door: 'hus_stern', room: 'heim', props: 'stern', place: { rakel: 'host', noa: 'host2' }, talk: ['rakel', 'noa'], notes: 'hj_bord', exit: 'hj_utgang' },
  humanisme:  { door: 'hus_karin', room: 'heim', props: null, place: { karin: 'host', kaja: 'sofa1' }, talk: ['karin'], notes: 'hj_bord', exit: 'hj_utgang' },
  samisk:     { door: 'skole', room: 'skolebibliotek', place: { ande: 'mic1', hedda: 'hedda' }, talk: ['ande'], notes: 'kb_ring', exit: 'kb_utgang' },
};
const S = G => SETUP[partnerOf(G)];
const INSIDE = ['intervju', 'rutenett'];
const isIn = G => G.inside() === S(G).room;

async function enter(G, fade) {
  const st = S(G), p = P(G), f = fade ? p.enterFade : null;
  if (st.room === 'skolebibliotek') return goLibrary(G, { fade: f, board: Q1.board, place: st.place });
  if (st.room === 'heim') return goHome(G, st.props, { fade: f, place: st.place });
  return goRoom(G, 'kyrkje', { fade: f, place: st.place, setup: room => { room.service(false); room.ladder(true); room.advent(1); } });
}
function leave(G) {
  const st = S(G);
  for (const k of Object.keys(st.place)) G.cast.get(k).show(false);
  if (st.room === 'skolebibliotek') return leaveLibrary(G);
  if (st.room === 'kyrkje') return leaveTo(G, 'kyrkje', { x: -36, z: 10 });
  return leaveTo(G, st.door, { x: 0, z: 0 });
}
function target(G, s) {
  const st = S(G);
  if (s.step === 'besok' || (INSIDE.includes(s.step) && !isIn(G))) return st.door;
  if (s.step === 'intervju') return st.talk[0];
  if (s.step === 'rutenett') return st.notes;
  return null;
}

export default {
  async start(G, s) {
    if (s.step === 'start') { inTown(G); await G.ui.lines(C.call); s.step = 'besok'; }
    if (INSIDE.includes(s.step) && isIn(G)) await enter(G, false);
  },

  wants(G, id, s) {
    const st = S(G);
    if (id === st.door && !G.inside() && s.step !== 'done') return true;
    if (id === st.exit && isIn(G)) return true;
    if (s.step === 'rutenett' && id === st.notes && isIn(G)) return true;
    return false;
  },
  label(G, id, s) {
    const st = S(G);
    if (id === st.door && !G.inside()) return P(G).label;
    if (s.step === 'intervju' && st.talk.includes(id)) return 'Intervju ' + G.cast.get(id).name?.split(' ')[0];
    if (s.step === 'rutenett' && id === st.notes) return 'Fyll ut rutenettet';
    return undefined;
  },

  async interact(G, id, s) {
    const { ui, state } = G, st = S(G), p = P(G);
    if (id === st.door && !G.inside()) { await enter(G, true); if (s.step === 'besok') s.step = 'intervju'; return true; }
    if (id === st.exit && isIn(G)) { leave(G); return true; }
    if (!isIn(G)) return false;
    if (s.step === 'intervju' && st.talk.includes(id)) {
      if (!s.met) { await ui.lines(p.intro); s.met = true; }
      s.round ??= 0; s.good ??= 0;
      while (s.round < p.rounds.length) {
        const r = p.rounds[s.round], left = r.options.slice();
        let first = true;
        for (;;) {
          const k = await ui.choose(r.by, r.text, left.map(o => o.q));
          const o = left[k];
          await ui.lines(o.a);
          if (o.ok) break;
          first = false; left.splice(k, 1);
          await ui.lines(C.wrongTry);
        }
        state.results.push({ quest: 'intervju', q: 'Spør, ikke gjett ' + (s.round + 1), firstTry: first });
        if (first) { s.good++; G.bonus(4, 'Godt spørsmål'); }
        s.round++; G.save();
      }
      await ui.lines(C.thanks[p.host]);
      await writeWithHint(G, { ...C.overrasket, prompt: C.overrasket.prompt.replace('{who}', p.surprise) });
      ui.unlock('innenfra', 'utenfra');
      ui.close();
      s.step = 'rutenett';
      return true;
    }
    if (s.step === 'rutenett' && id === st.notes) {
      const { runSammenlign } = await import('../../../ui/krle/sammenlign.js');
      const g = C.grid;
      const r = await ui.custom(g.by, 'sammenlign', ctx => runSammenlign({ ...ctx, task: {
        prompt: g.prompt, rows: ROWS, cols: [{ id: 'hindu', label: 'Hinduisme' }, { id: 'partner', label: PARTNERS[partnerOf(G)].label }],
        cards: [...Q1.grid.hindu.map(c => ({ ...c, col: 'hindu' })), ...p.cards.map(c => ({ ...c, col: 'partner' }))],
        filled: ['hindu'], wrong: g.wrong, done: g.done,
      } }));
      state.results.push({ quest: 'intervju', q: g.title, firstTry: r.first });
      G.bonus(r.first ? 10 : 5, 'Rutenettet');
      ui.unlock('livsrite', 'ritual', partnerOf(G) === 'kristendom' ? 'inkarnasjon' : partnerOf(G) === 'humanisme' ? 'livssynshumanisme' : 'innenfra');
      await ui.ask(p.textbook, 'intervju');
      await ui.ask(C.q_god, 'intervju');
      await ui.lines(C.outro);
      record(G, ...C.clip);
      state.choices.intervju = C.choiceText.replace('{who}', p.surprise).replace('{good}', s.good ?? 0).replace('{fix}', p.textbook.options[p.textbook.correct]);
      ui.close();
      leave(G);
      s.step = 'done';
      G.complete();
      return true;
    }
    return false;
  },

  objective(G, s) {
    const st = S(G), p = P(G);
    if (INSIDE.includes(s.step) && !isIn(G)) return C.obj.step_besok.replace('{label}', p.label);
    const who = st.talk.map(k => G.cast.get(k).name?.split(' ')[0]).join(' og ');
    return (C.obj['step_' + s.step] ?? '').replace('{label}', p.label).replace('{who}', who);
  },
  target,
  markers(G, s) { const t = target(G, s); return t ? [t] : []; },
};
