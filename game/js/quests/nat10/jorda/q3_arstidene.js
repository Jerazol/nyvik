// Naturfag 10. trinn, akt 1, Q3 – Årstidene. Even's misconception (summer = closest to the sun) sends
// the class to the naturfag room (world/nat_rooms.js, shared with 8th grade): a globe and a lamp on the
// teacher's bench (built here, once), the globe-and-lamp model (ui/nat/jorda_arstid.js), two questions.
// Then the homework: explain the seasons to great-grandmother Gudrun by the fountain (free text with a
// concept hint, js/quests/nat/fritekst.js).
import * as THREE from 'three';
import C from '../../../../content/nat10/jorda/q3_arstidene.js';
import { writeWithHint } from '../../nat/fritekst.js';
import { face, inTown } from './felles.js';

const ROOM = 'naturfagrom';
const isIn = G => G.inside() === ROOM;
const INSIDE = ['globus'];
const BOARD = ['Kvifor har vi årstider?', 'Jordakse · solhøgd · daglengd'];

// a globe on a tilted stand and a bare bulb on the teacher's bench
function dress(room) {
  if (room.group.userData.globe) return;
  const b = room.spots.benk, [ox, oz] = room.origin, lx = b.x - ox - 1.3, lz = b.z - oz - 1.2;
  const g = new THREE.Group(); g.position.set(lx, 0.96, lz); room.group.add(g);
  const std = o => new THREE.MeshStandardMaterial({ roughness: 0.6, ...o });
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.11, 0.03, 12), std({ color: 0x3a3a3a })); g.add(base);
  const stand = new THREE.Group(); stand.position.y = 0.2; stand.rotation.z = -0.41; g.add(stand);
  const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.42, 5), std({ color: 0xc8a040, metalness: 0.6 })); stand.add(rod);
  const sea = new THREE.Mesh(new THREE.SphereGeometry(0.15, 20, 14), std({ color: 0x2a6ab0 })); stand.add(sea);
  const land = new THREE.Mesh(new THREE.IcosahedronGeometry(0.152, 1), std({ color: 0x5a8a3a, flatShading: true, transparent: true, opacity: 0.85 }));
  land.scale.set(1, 1, 0.8); land.rotation.y = 0.7; stand.add(land);
  const post = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.2, 5), std({ color: 0x3a3a3a })); post.position.y = 0.1; g.add(post);
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.07, 12, 8), new THREE.MeshStandardMaterial({ color: 0xfff4c0, emissive: 0xffe08a, emissiveIntensity: 2 }));
  bulb.position.set(0.55, 0.28, 0); g.add(bulb);
  const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.012, 0.28, 5), std({ color: 0x3a3a3a })); leg.position.set(0.55, 0.14, 0); g.add(leg);
  room.group.userData.globe = g;
}
function placeInRoom(G) {
  const room = G.rooms[ROOM], at = room.at;
  room.place('ingvild', ...at.ingvild, 0, 2);
  room.place('kaja', ...at.kaja, at.kaja[0], -5);
  room.place('tiril', ...at.sander, at.sander[0], -5);
  room.place('even', ...at.even, at.even[0], -5);
}
async function goIn(G, fade) {
  const enter = async () => {
    await G.enterInterior(ROOM);
    const room = G.rooms[ROOM];
    dress(room); placeInRoom(G); room.board?.(...BOARD);
  };
  if (fade) await G.ui.fade(C.enterFade, enter); else await enter();
}
// Gudrun on her bench by the fountain
function placeGudrun(G) {
  const f = G.village.spots.fountain, p = { x: f.x + 3.2, z: f.z + 1.6 };
  G.cast.get('gudrun').place(p.x, p.z, face(p, f));
  return p;
}
const target = (G, s) => {
  if (s.step === 'skole' || (INSIDE.includes(s.step) && !isIn(G))) return 'skole';
  return ({ globus: 'benk', gudrun: 'gudrun' })[s.step] ?? null;
};

export default {
  async start(G, s) {
    if (s.step === 'start') { await G.ui.lines(C.call); s.step = 'skole'; }
    if (INSIDE.includes(s.step) && isIn(G)) await goIn(G, false);
    if (s.step === 'gudrun') placeGudrun(G);
  },

  wants: (G, id, s) => (id === 'skole' && !isIn(G) && (s.step === 'skole' || INSIDE.includes(s.step)))
    || (isIn(G) && (id === 'nr_utgang' || (id === 'benk' && s.step === 'globus'))),
  label: (G, id, s) => (id === 'skole' && !isIn(G) ? 'Gå inn på naturfagrommet' : id === 'benk' && s.step === 'globus' ? 'Globus og lampe' : id === 'gudrun' && s.step === 'gudrun' ? 'Forklar årstidene til oldemor Gudrun' : undefined),

  async interact(G, id, s) {
    const { ui, state } = G;
    if (id === 'skole' && !isIn(G) && (s.step === 'skole' || INSIDE.includes(s.step))) {
      await goIn(G, true);
      if (s.step === 'skole') { await ui.lines(C.labIntro); s.step = 'globus'; }
      return true;
    }
    if (id === 'nr_utgang' && isIn(G)) {
      const d = G.village.spots.skole;
      G.exitInterior({ x: d.x, z: d.z, yaw: Math.atan2(d.x, d.z) });
      return true;
    }
    if (s.step === 'globus' && id !== 'benk' && id !== 'ingvild' && isIn(G) && G.cast.get(id)) { await ui.say(C.benchWaiting); return true; }
    if (s.step === 'globus' && (id === 'benk' || id === 'ingvild')) {
      const { runArstid } = await import('../../../ui/nat/jorda_arstid.js');
      const r = await ui.custom(C.arstid.by, 'arstid', ctx => runArstid({ ...ctx, task: C.arstid }));
      G.bonus(r.first ? 10 : 5, 'Globus og lampe');
      ui.unlock('jordakse', 'arstid');
      await ui.lines(C.afterModel);
      await ui.ask(C.q_sommar, 'arstid');
      await ui.ask(C.q_morketid, 'arstid');
      await ui.lines(C.homework);
      await ui.fade(C.exitFade, async () => {
        const d = G.village.spots.skole;
        G.exitInterior({ x: d.x, z: d.z, yaw: Math.atan2(d.x, d.z) });
        for (const n of ['ingvild', 'kaja', 'tiril', 'even']) G.cast.get(n).show(false);
        const p = placeGudrun(G);
        G.player.place(p.x - 0.6, p.z + 2.6, Math.atan2(-0.6, 2.6));
      });
      s.step = 'gudrun';
      return true;
    }
    if (s.step === 'gudrun' && id === 'gudrun') {
      await ui.lines(C.gudrun1);
      await writeWithHint(G, C.skriv);
      await ui.lines(C.gudrun2);
      state.choices.arstid = C.choiceText;
      inTown(G);
      s.step = 'done';
      G.complete();
      return true;
    }
    return false;
  },

  objective: (G, s) => (INSIDE.includes(s.step) && !isIn(G) ? C.obj.step_ute : C.obj['step_' + s.step] ?? ''),
  target,
  markers(G, s) { const t = target(G, s); return t ? [t] : []; },
};
