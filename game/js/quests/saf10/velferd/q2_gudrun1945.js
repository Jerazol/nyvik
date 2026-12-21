// 10. trinn, akt 1, Q2 – Gudruns 1945. Through the law stone into Gudrun's memory of Nyvik after
// the war (sepia, mist, a barrack on the square). Carry food to three people who show what life
// was like without a welfare state, then pick three reforms and see what they changed.
import C from '../../../../content/saf10/velferd/q2_gudrun1945.js';
import { PRESENT, PAST } from '../../../../content/saf10/velferd/folk.js';

const RECEIVERS = ['anton', 'marta', 'tormod'];
const IN_PAST = ['ingrid', 'deliver', 'reform'];

function enterPast(G) {
  const V = G.velferd;
  document.body.classList.add('past1945');
  V.past.visible = true;
  V.today.visible = false;                         // no bus stop, signs,
  if (G.village.modern) G.village.modern.visible = false;   // cars or street lamps in 1945
  G._fog ??= G.scene.fog.density;
  G.scene.fog.density = Math.max(G._fog, 0.07);   // a misty memory: today's town fades away
  for (const id of PRESENT) G.cast.get(id)?.show(false);
  for (const id of PAST) { const p = V.spots[id]; G.cast.get(id).place(p.x, p.z); }
  const ing = V.spots.ingrid;
  G.cast.get('ingrid').face(ing.x * 0.9, ing.z * 0.9);
}

function leavePast(G) {
  document.body.classList.remove('past1945');
  G.velferd.past.visible = false;
  G.velferd.today.visible = true;
  if (G.village.modern) G.village.modern.visible = true;
  if (G._fog != null) G.scene.fog.density = G._fog;
  for (const id of PAST) G.cast.get(id).show(false);
  for (const id of PRESENT) G.cast.get(id)?.show(true);
}

export default {
  async start(G, s) {
    s.given ??= [];
    G.cast.get('gudrun').place(-1.6, -7.4, Math.atan2(-1.4, -1.6));   // waiting by the law stone
    if (IN_PAST.includes(s.step)) enterPast(G);
    if (s.step === 'deliver' && s.given.length < RECEIVERS.length) G.carryItem(C.carry.replace('{n}', RECEIVERS.length - s.given.length), 'box');
    if (s.step === 'start') s.step = 'stone';
  },

  wants: (G, id, s) => s.step === 'stone' && id === 'lawstone',
  label: (G, id, s) => (id === 'lawstone' && s.step === 'stone' ? 'Legg hånda på lovsteinen' : undefined),

  async interact(G, id, s) {
    const { ui, state } = G;
    if (s.step === 'stone' && (id === 'lawstone' || id === 'gudrun')) {
      await ui.lines(C.atStone);
      await ui.portal(...C.portal);
      enterPast(G);
      const p = G.velferd.spots.gudrun_ung;
      G.player.place(p.x - 2.5, p.z - 1.5, Math.atan2(-(p.x - (p.x - 2.5)), -(p.z - (p.z - 1.5))));
      await ui.lines(C.arrive);
      s.step = 'ingrid';
      return true;
    }
    if (s.step === 'ingrid' && (id === 'ingrid' || id === 'gudrun_ung')) {
      await ui.lines(C.ingrid1);
      s.step = 'deliver';
      G.carryItem(C.carry.replace('{n}', RECEIVERS.length), 'box');
      return true;
    }
    if (s.step === 'deliver' && RECEIVERS.includes(id) && !s.given.includes(id)) {
      await ui.lines(C.give[id]);
      s.given.push(id);
      const n = RECEIVERS.length - s.given.length;
      G.carryItem(n ? C.carry.replace('{n}', n) : null, 'box');
      if (!n) { await ui.say(C.gaveDone); s.step = 'reform'; ui.unlock('rasjonering', 'fattigforsorg'); }
      return true;
    }
    if (s.step === 'reform' && (id === 'ingrid' || id === 'gudrun_ung')) {
      await ui.lines(C.ingrid2);
      const R = C.reforms;
      const picked = await ui.pick(R.by, R.text, R.options, 3);
      for (const i of picked) await ui.say(R.effects[i]);
      await ui.say(R.after);
      state.choices.reformer = `${C.choiceText} ${picked.map(i => R.options[i]).join(', ')}.`;
      ui.unlock('gjenreisning', 'folketrygden');
      await ui.portal(...C.portalBack);
      leavePast(G);
      const g = G.cast.get('gudrun').root.position;
      G.player.place(g.x + 0.6, g.z + 2.2, Math.atan2(0.6, 2.2));
      await ui.lines(C.home);
      await ui.ask(C.q_hvorfor, '1945');
      await ui.say(C.outro);
      s.step = 'done';
      G.complete();
      return true;
    }
    return false;
  },

  objective(G, s) {
    if (s.step === 'deliver') return C.obj.deliver.replace('{n}', RECEIVERS.length - s.given.length);
    return C.obj[s.step] ?? '';
  },
  target(G, s) {
    if (s.step === 'stone') return 'lawstone';
    if (s.step === 'ingrid' || s.step === 'reform') return 'ingrid';
    if (s.step === 'deliver') return RECEIVERS.find(r => !s.given.includes(r)) ?? null;
    return null;
  },
  markers(G, s) {
    if (s.step === 'stone') return ['gudrun', 'lawstone'];
    if (s.step === 'ingrid' || s.step === 'reform') return ['ingrid'];
    if (s.step === 'deliver') return RECEIVERS.filter(r => !s.given.includes(r));
    return [];
  },
};
