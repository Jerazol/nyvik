// KRLE 8. trinn, akt III, Q3 – Synagogen. From the school door the class goes on a trip (fade) to the synagogue
// (world/krle_jodedom_rooms.js). An optional kippah (no right answer), then an open list: find five features
// (the ark, the eternal light, the menorah, the star of David, the bimah) – Noa explains each. The rabbi
// carries a Torah scroll to the bimah (the sixth feature; it is only ever in the rabbi's hands), answers
// questions («Spør, ikke gjett») and asks the pupil to sort the books of Tanakh. Back to the school by fade.
import C from '../../../../content/krle8/jodedom/q3_synagogen.js';
import { record } from '../../krle/felles.js';
import { inTown, near, inSynagogue, goSynagogue, askAround, hideAll } from './felles.js';

const PLACE = { rabbiner: 'rabbi', noa: 'noa', hedda: 'hedda', sander: 'a', kaja: 'b', tiril: 'c' };
const FEATURES = Object.keys(C.features);
const INSIDE = ['kippa', 'finn', 'rabbi'];
let scroll = null;
async function holdScroll(G, on) {
  const n = G.cast.get('rabbiner');
  if (on && !scroll) { const { torahScroll } = await import('../../../world/krle_jodedom_rooms.js'); scroll = torahScroll(); }
  if (!scroll) return;
  if (on) { scroll.position.set(0, 0.12, 0.26); scroll.rotation.set(0.25, 0, 0); n.c.torso.add(scroll); } else scroll.removeFromParent();
}
async function enter(G, s, fade) {
  const room = await goSynagogue(G, PLACE, fade && C.tripFade);
  if (s.step === 'rabbi') { const p = room.at.rabbi; room.place('rabbiner', p[0], p[1], 0, 6); await holdScroll(G, true); }
  return room;
}
function target(G, s) {
  if (s.step === 'skole' || (INSIDE.includes(s.step) && !inSynagogue(G))) return 'skole';
  if (s.step === 'kippa') return 'rabbiner';
  if (s.step === 'rabbi') return 'syn_bimah';
  if (s.step === 'finn') return FEATURES.find(f => !s.found?.includes(f)) ?? null;
  return null;
}

export default {
  async start(G, s) {
    if (s.step === 'start') {
      inTown(G);
      near(G, 'hedda', 'skole', 1.6, 1.8); near(G, 'noa', 'skole', -1.4, 1.9);
      await G.ui.lines(C.call); s.step = 'skole';
    } else if (s.step === 'skole') { near(G, 'hedda', 'skole', 1.6, 1.8); near(G, 'noa', 'skole', -1.4, 1.9); }
    if (INSIDE.includes(s.step) && inSynagogue(G)) await enter(G, s, false);
  },
  wants: (G, id, s) => (id === 'skole' && (s.step === 'skole' || (INSIDE.includes(s.step) && !inSynagogue(G))))
    || (id === 'syn_utgang' && inSynagogue(G)) || (s.step === 'finn' && FEATURES.includes(id) && !s.found?.includes(id))
    || (s.step === 'rabbi' && id === 'syn_bimah'),
  label(G, id, s) {
    if (id === 'skole' && (s.step === 'skole' || INSIDE.includes(s.step))) return 'Bli med på turen til synagogen';
    if (id === 'syn_utgang') return s.step === 'done' ? 'Gå ut' : 'Klassen er ikke ferdig ennå';
    if (s.step === 'kippa' && id === 'rabbiner') return 'Snakk med rabbineren';
    if (s.step === 'finn' && FEATURES.includes(id)) return 'Se nærmere på ' + C.features[id].name.toLowerCase();
    if (s.step === 'rabbi' && (id === 'syn_bimah' || id === 'rabbiner')) return 'Se hva rabbineren viser fram';
    return undefined;
  },
  async interact(G, id, s) {
    const { ui, state } = G;
    if (id === 'skole' && (s.step === 'skole' || (INSIDE.includes(s.step) && !inSynagogue(G)))) {
      if (s.step === 'skole') { await ui.lines(C.skole); s.step = 'kippa'; }
      await enter(G, s, true);
      return true;
    }
    if (id === 'syn_utgang' && inSynagogue(G)) { ui.toast(C.obj['step_' + s.step]?.replace('{left}', '') ?? ''); return true; }
    if (s.step === 'kippa' && id === 'rabbiner') {
      await ui.lines(C.inne);
      const k = await ui.choose(C.kippa.by, C.kippa.text, C.kippa.options);
      await ui.lines(C.kippaReply[k]);
      ui.unlock('synagoge', 'rabbiner');
      await ui.lines(C.finnIntro);
      s.found = []; s.step = 'finn';
      return true;
    }
    if (s.step === 'finn' && FEATURES.includes(id) && !s.found.includes(id)) {
      await ui.lines(C.features[id].lines);
      s.found.push(id);
      ui.toast(`✔ ${C.features[id].name} (${s.found.length} av ${FEATURES.length})`);
      if (s.found.length === FEATURES.length) {
        await ui.lines(C.finnDone);
        s.step = 'rabbi';
        const room = G.rooms.synagoge, p = room.at.rabbi; room.place('rabbiner', p[0], p[1], 0, 6);
        await holdScroll(G, true);
      }
      return true;
    }
    if (s.step === 'rabbi' && (id === 'syn_bimah' || id === 'rabbiner')) {
      await ui.lines(C.torah);
      ui.unlock('torah', 'talmud');
      await askAround(G, C.spor);
      const first = await ui.sort(C.sort, 'synagogen');
      G.bonus(first ? 10 : 5, 'Bøkene i Tanakh sortert');
      await ui.ask(C.q_rabbiner, 'synagogen');
      record(G, ...C.clip);
      await ui.lines(C.outro);
      await ui.fade(C.exitFade, async () => {
        await holdScroll(G, false);
        const d = G.village.spots.skole; G.exitInterior({ x: d.x, z: d.z, yaw: Math.atan2(d.x, d.z) });
        hideAll(G, Object.keys(PLACE)); inTown(G);
      });
      state.choices.synagogen = C.choiceText;
      s.step = 'done';
      G.complete();
      return true;
    }
    return false;
  },
  objective(G, s) {
    if (INSIDE.includes(s.step) && !inSynagogue(G)) return C.obj.step_ute;
    const o = C.obj['step_' + s.step] ?? '';
    return s.step === 'finn' ? o.replace('{left}', FEATURES.filter(f => !s.found?.includes(f)).map(f => C.features[f].name.toLowerCase()).join(', ')) : o;
  },
  target,
  markers(G, s) { return s.step === 'finn' && inSynagogue(G) ? FEATURES.filter(f => !s.found?.includes(f)) : (t => t ? [t] : [])(target(G, s)); },
};
