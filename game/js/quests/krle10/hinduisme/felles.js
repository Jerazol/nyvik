// Shared by the quests in KRLE 10, akt 2 (Mange veier): placing people in Nyvik (world/krle_hinduisme.js
// gives the places), the Sivakumar home (the shared home room with the dressed shrine) and the temple.
//   who(G, { id: 'spotName' | {x, z}, … }, look) – show these people (facing `look` or the player), hide the rest
//   goSiva(G, { fade, place }) / leaveSiva(G) – into the home and out through its door
//   goKovil(G, { fade, place }) / leaveKovil(G, fade) – the temple and back to the house in Nyvik
//   dressTown(G) – lamps and kolam at the house, from the progress in the save
import { HOMES } from '../../../../content/krle10/hinduisme/folk.js';
import { goHome, leaveHome, facing } from '../../krle/felles.js';
import { dressHome } from '../../../world/krle_hinduisme_rom.js';

const spot = (G, w) => (typeof w === 'string' ? G.krleH.spots[w] ?? G.village.spots[w] : w);
export function stand(G, p, look) { G.player.place(p.x, p.z, Math.atan2(-(look.x - p.x), -(look.z - p.z))); G.player.pitch = -0.05; }

// Outdoors: the named people at their places, everyone else hidden.
export function who(G, place = {}, look) {
  for (const id of Object.keys(HOMES)) {
    const n = G.cast.get(id), w = place[id];
    if (!w) { n.show(false); continue; }
    const p = spot(G, w), l = look ? spot(G, look) : G.player.pos;
    n.place(p.x, p.z, facing(p, l));
  }
}

export function dressTown(G) {
  const d = G.state.q.deepavali, done = G.state.quest > 0 || d?.step === 'done';
  G.krleH.setLamps(done ? 3 : (d?.lamps?.length ?? 0));
  G.krleH.showKolam(done || ['paati', 'kaja', 'petter', 'tilbake'].includes(d?.step));
}

export const inSiva = G => G.inside() === 'heim';
export async function goSiva(G, { fade, place = {} } = {}) {
  for (const id of Object.keys(HOMES)) G.cast.get(id).show(false);
  const enter = async () => {
    const room = await goHome(G, 'sivakumar');
    dressHome(room); room.setProps('sivakumar');
    for (const [id, w] of Object.entries(place)) { const p = typeof w === 'string' ? room.at[w] : w; room.place(id, p[0], p[1], p[2] ?? 0.6, p[3] ?? -3.6); }
  };
  if (fade) await G.ui.fade(fade, enter); else await enter();
  return G.rooms.heim;
}
export function leaveSiva(G) {
  const d = G.village.spots.hus_siva, f = G.krleH.spots.houseFront;
  for (const id of Object.keys(HOMES)) G.cast.get(id).show(false);
  leaveHome(G, { x: d.x, z: d.z, yaw: Math.atan2(-(f.x - d.x), -(f.z - d.z)) });
}

export const inKovil = G => G.inside() === 'kovil';
export async function goKovil(G, { fade, place = {} } = {}) {
  for (const id of Object.keys(HOMES)) G.cast.get(id).show(false);
  const enter = async () => {
    await G.enterInterior('kovil');
    const room = G.rooms.kovil;
    for (const [id, w] of Object.entries(place)) { const p = typeof w === 'string' ? room.at[w] : w; room.place(id, p[0], p[1], p[2] ?? 0, p[3] ?? -8); }
  };
  if (fade) await G.ui.fade(fade, enter); else await enter();
  return G.rooms.kovil;
}
export async function leaveKovil(G, fade) {
  const go = () => leaveSiva(G);
  if (fade) await G.ui.fade(fade, go); else go();
}
// a person stands at a place in the home room, facing a local point
export const PLACES = {
  paatiShrine: [1.5, -2.7, 0.6, -3.6], kumaranTable: [2.2, -0.4, 0.6, 1.4], abiGuest: [0.2, 0.9, 1.0, -2.0], abiShrine: [-0.4, -2.5, 0.6, -3.6],
};
