// Shared by the quests of Smia (norsk 10. trinn, akt 2): people outside the Smia door on the square, going in
// and out of the shop (world/nor_smia_rom.js, room «smia»; the door spot «verksted» from world/nor_smia_by.js)
// and where people stand inside.
export const inSmia = G => G.inside() === 'smia';
const ALL = ['olav', 'tiril', 'even', 'solveig'];

export function only(G, ids) { for (const id of ALL) if (!ids.includes(id)) G.cast.get(id).show(false); }

// people in a half-circle outside the Smia door, facing out to the square
export function outside(G, ids) {
  only(G, ids);
  const d = G.village.spots.verksted; if (!d) return;
  const a = Math.atan2(-d.x, -d.z), fx = Math.sin(a), fz = Math.cos(a), sx = Math.cos(a), sz = -Math.sin(a);
  ids.forEach((id, i) => {
    const k = i - (ids.length - 1) / 2, out = 1.6 + Math.abs(k) * 0.4;
    const n = G.cast.get(id);
    n.place(d.x + fx * out + sx * k * 1.4, d.z + fz * out + sz * k * 1.4, a + Math.PI + k * 0.2);
    n.root.visible = true; n.show(true);
  });
}
// people inside: spots = { id: [lx, lz, faceX, faceZ] } (local coordinates), others hidden
export function inside(G, spots) {
  only(G, Object.keys(spots));
  const room = G.rooms.smia; if (!room) return;
  for (const [id, [x, z, fx = 0, fz = 0]] of Object.entries(spots)) room.place(id, x, z, fx, fz);
}
export function goOut(G, people = []) {
  const d = G.village.spots.verksted;
  G.exitInterior({ x: d.x, z: d.z, yaw: Math.atan2(-d.x, -d.z) + Math.PI });
  outside(G, people);
}

// The door: into Smia when the quest step needs the room, out again through «ut_smia».
// After entering, a step listed in `enter` ({ fromStep: toStep }) moves on, then setup(G, room) places people.
export async function door(G, id, s, { inSteps, setup, enter = {}, outPeople = [], fade = 'Du går inn i Smia …' }) {
  if (id === 'verksted' && !inSmia(G) && inSteps.includes(s.step)) {
    await G.ui.fade(fade, async () => { await G.enterInterior('smia'); if (enter[s.step]) s.step = enter[s.step]; setup(G, G.rooms.smia, s); });
    return true;
  }
  if (id === 'ut_smia' && inSmia(G)) { await G.ui.fade('Du går ut på torget …', async () => goOut(G, outPeople)); return true; }
  return false;
}
export const doorWants = (G, id, s, inSteps) => (id === 'verksted' && !inSmia(G) && inSteps.includes(s.step)) || (id === 'ut_smia' && inSmia(G));
export const doorLabel = (G, id) => (id === 'verksted' && !inSmia(G) ? 'Gå inn i Smia' : undefined);
export const viaDoor = (G, s, inSteps, inner) => (inSteps.includes(s.step) && !inSmia(G) ? 'verksted' : inner);
// on start/resume: set the room up if the player is in it, otherwise people outside (or nobody)
export function restore(G, s, { inSteps, setup, enter = {}, outPeople = [] }) {
  if (inSmia(G)) { if (enter[s.step]) s.step = enter[s.step]; if (inSteps.includes(s.step)) setup(G, G.rooms.smia, s); }
  else outside(G, outPeople);
}

// Run a UI module by name: run(G, by, 'ordsmia', task)
const MODS = {
  ordsmia: () => import('../../../ui/nor/smia_ordsmia.js').then(m => m.runOrdsmia),
  samsvar: () => import('../../../ui/nor/smia_samsvar.js').then(m => m.runSamsvar),
  detektiv: () => import('../../../ui/nor/smia_detektiv.js').then(m => m.runDetektiv),
  verksted: () => import('../../../ui/nor/verksted.js').then(m => m.runVerksted),
};
export async function run(G, by, kind, task, extra = {}) {
  const fn = await MODS[kind]();
  return G.ui.custom(by, kind, ctx => fn({ ...ctx, task, ...extra }));
}
// Where people stand when they are not busy (local x, z, then the point they face)
export const POS = {
  olavEsse:   [-4.6, -2.0, -6.0, -2.4],
  olavBenk:   [-2.6, 3.3, -3.6, 4.3],
  tirilHylle: [1.2, -3.6, 1.6, -5.0],
  evenBenk:   [-1.4, 3.2, -3.6, 4.3],
  evenEsse:   [-4.2, -0.2, -4.4, -1.0],
  evenTavle:  [4.9, 1.6, 6.8, 2.6],
  solveigDisk:[3.7, 0.0, 5.2, -0.2],
};
