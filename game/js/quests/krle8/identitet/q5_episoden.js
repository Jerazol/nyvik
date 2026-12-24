// KRLE 8. trinn, akt II, Q5 – Episoden (revision before the test). Four stations in the school library in
// any order (classmates host them: Kaja, Sander, Tiril, Even); then the closing text «Hvem er jeg, og hva gjør
// meg til den jeg er?» with a concept check (never fails). The text is personal: it is kept private unless
// the pupil chooses to show it to the teacher (felles.js keepPrivate). The episode is saved in «Opptak».
import C from '../../../../content/krle8/identitet/q5_episoden.js';
import { inLibrary, goLibrary, leaveLibrary, episode } from '../../krle/felles.js';
import { writeWithHint } from '../../nat/fritekst.js';
import { inTown, keepPrivate } from './felles.js';

const ST = Object.keys(C.stations);
const INSIDE = ['hedda', 'stasjoner', 'skriv'];
const BOARD = ['Repetisjon: Hvem er jeg?', 'Fire stasjoner · valgfri rekkefølge'];
const left = s => ST.filter(k => !s.done[k]);

async function enter(G, s, fade) {
  const place = { hedda: 'hedda' };
  for (const k of left(s)) place[C.stations[k].who] = C.stations[k].place;
  const room = await goLibrary(G, { fade: fade && C.enterFade, board: BOARD, place });
  for (const k of ST) {
    const st = C.stations[k], p = room.at[st.place];
    room.spot('st_' + k, p[0], p[1] + 1.0, 1.3, st.label);
  }
}
function markers(G, s) {
  if (s.step === 'skole' || (INSIDE.includes(s.step) && !inLibrary(G))) return ['skole'];
  if (s.step === 'hedda' || s.step === 'skriv') return ['hedda'];
  if (s.step === 'stasjoner') return left(s).map(k => C.stations[k].who);
  return [];
}

export default {
  async start(G, s) {
    s.done ??= {};
    if (s.step === 'start') { inTown(G); await G.ui.lines(C.call); s.step = 'skole'; }
    if (inLibrary(G)) await enter(G, s, false);
  },

  wants: (G, id, s) => (id === 'skole' && !inLibrary(G) && (s.step === 'skole' || INSIDE.includes(s.step)))
    || (id === 'kb_utgang' && inLibrary(G)) || (id === 'kb_hedda' && (s.step === 'hedda' || s.step === 'skriv'))
    || (s.step === 'stasjoner' && id.startsWith('st_') && !s.done[id.slice(3)]),
  label(G, id, s) {
    if (id === 'skole' && !inLibrary(G)) return 'Gå inn på skolebiblioteket';
    if (s.step === 'stasjoner') {
      const k = ST.find(x => C.stations[x].who === id || 'st_' + x === id);
      if (k && !s.done[k]) return `Stasjon: ${C.stations[k].label}`;
    }
    if (s.step === 'skriv' && id === 'hedda') return 'Skriv slutten på episoden';
    return undefined;
  },

  async interact(G, id, s) {
    const { ui, state } = G;
    if (id === 'skole' && !inLibrary(G) && (s.step === 'skole' || INSIDE.includes(s.step))) {
      await enter(G, s, true);
      if (s.step === 'skole') s.step = 'hedda';
      return true;
    }
    if (id === 'kb_utgang' && inLibrary(G)) { leaveLibrary(G); return true; }
    if (s.step === 'hedda' && (id === 'hedda' || id === 'kb_hedda')) {
      await ui.lines(C.hedda);
      ui.close();
      s.step = 'stasjoner';
      return true;
    }
    if (s.step === 'stasjoner') {
      const k = ST.find(x => C.stations[x].who === id || 'st_' + x === id);
      if (!k || s.done[k]) return false;
      const st = C.stations[k];
      await ui.lines(st.intro);
      if (st.sort) { const first = await ui.sort(st.sort, 'episoden'); G.bonus(first ? 10 : 5, st.label); }
      for (const a of st.asks ?? []) await ui.ask(a, 'episoden');
      s.done[k] = true;
      ui.close();
      ui.toast(C.stationDone.replace('{label}', st.label).replace('{n}', Object.keys(s.done).length));
      G.cast.get(st.who).show(false);
      if (!left(s).length) s.step = 'skriv';
      return true;
    }
    if (s.step === 'skriv' && (id === 'hedda' || id === 'kb_hedda')) {
      await ui.lines(C.heddaWrite);
      const r = await writeWithHint(G, { ...C.write, key: undefined });
      const share = await ui.choose(C.share.by, C.share.text, C.share.options);
      keepPrivate(G, C.writeKey, r.text, share === 1);
      await ui.lines(C.shareReply[share]);
      episode(G, C.episodeTitle, C.episodeText);
      await ui.lines(C.heddaEnd);
      state.choices.episoden = C.choiceText;
      await ui.fade('Du går ut av skolebiblioteket.', async () => leaveLibrary(G));
      s.step = 'done';
      G.complete();
      return true;
    }
    return false;
  },

  objective(G, s) {
    if (INSIDE.includes(s.step) && !inLibrary(G)) return C.obj.step_ute;
    if (s.step === 'stasjoner') return C.obj.step_stasjoner.replace('{left}', left(s).map(k => C.stations[k].label).join(', '));
    return C.obj['step_' + s.step] ?? '';
  },
  target: (G, s) => markers(G, s)[0] ?? null,
  markers,
};
