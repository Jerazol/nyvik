// Norsk 8. trinn, akt 4, Q5 – Åpningsfesten. The library reopens: Ragna hands over Nyvik-boka («Lykta» first,
// with the pupil's last page), four revision stations with two questions each (modes of telling, openings,
// endings, fiction and non-fiction), Ragna's speech on the stage, the Skrivemappa download, and the act ends.
import C from '../../../../content/nor8/sistesiden/q5_festen.js';
import { inSal, inside, door, doorWants, doorLabel, viaDoor } from './rom.js';
import { STATIONS } from '../../../world/nor_sistesiden_rom.js';

const IN = ['inn', 'boka', 'stasjoner', 'tale'];
const IDS = Object.keys(STATIONS);
const BY = { st_modus: 'tiril', st_apning: 'kaja', st_slutt: 'petter', st_sjanger: 'even' };
function setup(G, room, s) {
  const a = room.at;
  room.party(true); room.lykta(false);
  if (s.step === 'inn') s.step = 'boka';
  const st = id => { const S = STATIONS[id]; return [S.x + Math.sin(S.ry) * 0.9 + Math.cos(S.ry) * 0.9, S.z + Math.cos(S.ry) * 0.9 - Math.sin(S.ry) * 0.9, S.x + Math.sin(S.ry) * 3, S.z + Math.cos(S.ry) * 3]; };
  const spots = { gudrun: [...a.kake, 0, 0], guro: [3.0, 1.2, 0, 0], sander: [...a.sander, 0, 0] };
  spots.ragna = s.step === 'tale' ? [...a.ragnaScene, 0, 4] : [...a.boka, 4.6, 4.6];
  for (const id of IDS) spots[BY[id]] = st(id);
  inside(G, spots);
}

export default {
  async start(G, s) {
    s.seen ??= [];
    if (s.step === 'start') { s.step = inSal(G) ? 'boka' : 'inn'; if (!inSal(G)) await G.ui.say('forteller', C.fadeIn); }
    if (inSal(G)) setup(G, G.rooms.festsal, s);
  },
  wants: (G, id, s) => doorWants(G, id, s, IN) || (inSal(G) && ((s.step === 'boka' && (id === 'ragna' || id === 'boka')) || (s.step === 'stasjoner' && IDS.includes(id) && !s.seen.includes(id))
    || (s.step === 'stasjoner' && Object.entries(BY).some(([st, p]) => p === id && !s.seen.includes(st))) || (s.step === 'tale' && (id === 'ragna' || id === 'scene')))),
  label: (G, id, s) => (IDS.includes(id) ? `Prøv stasjonen: ${STATIONS[id].title}` : id === 'boka' ? 'Se på Nyvik-boka' : id === 'scene' ? 'Hør talen' : doorLabel(G, id, s)),
  async interact(G, id, s) {
    const { ui, state } = G;
    if (await door(G, id, s, { inSteps: IN, fade: C.fadeIn, setup: (G, room) => setup(G, room, s) })) return true;
    if (s.step === 'boka' && (id === 'ragna' || id === 'boka')) {
      await ui.lines(C.ragna);
      s.step = 'stasjoner'; G.save();
      return true;
    }
    if (s.step === 'stasjoner') {
      const st = IDS.includes(id) ? id : Object.entries(BY).find(([k, p]) => p === id && !s.seen.includes(k))?.[0];
      if (!st || s.seen.includes(st)) return false;
      const T = C.stasjoner[st];
      await ui.lines(T.intro);
      for (const q of T.qs) await ui.ask(q, 'festen');
      s.seen.push(st); G.save();
      if (s.seen.length === IDS.length) { await ui.lines(C.ferdigStasjoner); s.step = 'tale'; setup(G, G.rooms.festsal, s); G.save(); }
      return true;
    }
    if (s.step === 'tale' && (id === 'ragna' || id === 'scene')) {
      await ui.lines(C.tale);
      state.choices.festen = C.choiceText;
      const m = await ui.choose(C.mappa.speaker, C.mappa.text, C.mappa.options);
      if (m === 0) { const { exportMappa } = await import('../../../ui/nor/skrivemappa.js'); exportMappa(G); }
      await ui.lines(C.slutt);
      s.step = 'done';
      G.complete();
      return true;
    }
    return false;
  },
  objective: (G, s) => (C.obj['step_' + s.step] ?? '').replace('{n}', s.seen?.length ?? 0),
  target: (G, s) => viaDoor(G, s, IN, s.step === 'boka' ? 'ragna' : s.step === 'stasjoner' ? IDS.find(i => !s.seen.includes(i)) : s.step === 'tale' ? 'ragna' : null),
  markers(G, s) { if (s.step === 'stasjoner' && inSal(G)) return IDS.filter(i => !s.seen.includes(i)); const t = this.target(G, s); return t ? [t] : []; },
};
