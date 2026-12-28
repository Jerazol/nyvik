// Shared helpers for the KRLE quests (all acts).
//
// The school library (world/krle_rooms.js, room «skolebibliotek»), entered through the school door
// (village spot «skole»):
//   inLibrary(G)                        – is the player in the school library?
//   goLibrary(G, { fade, board, place }) – enter (with a fade text if given), set the whiteboard
//                                         ([question, subtitle]) and place people: place = { id: 'atName' | [lx, lz] };
//                                         'ring0'…'ring7' seats the person on that chair in the circle
//   leaveLibrary(G)                      – out through the school door
// The home (room «heim»): goHome(G, props, { fade, place }) / leaveHome(G, at) – the props are
//   'stern' | 'sivakumar' | 'torunn' (see world/krle_rooms.js); `at` is {x, z, yaw} outside.
// Looking without taking part:
//   observe(G, { by, text, look, ask, wait, options }) – the «se på / spør / vent» pattern for practices
//     and rituals. The pupil is never asked to take part: the options are only to look, to ask, or to wait.
//     look / ask: lines shown for each choice; wait: lines for «vent» (ends it). Each option can be chosen
//     once; «vent» is always last. Resolves with the list of choices made, e.g. ['se', 'spor', 'vent'].
// The podcast: record(G, from, text, title) saves a clip in the phone's «Opptak» app (if the act has
//   podcast: true); episode(G, title, text) saves the act's finished episode.
// facing(from, to) → the yaw that turns a person at `from` towards `to`.
export const facing = (from, to) => Math.atan2(to.x - from.x, to.z - from.z);

export const inLibrary = G => G.inside() === 'skolebibliotek';
export async function goLibrary(G, { fade, board, place = {} } = {}) {
  const enter = async () => {
    await G.enterInterior('skolebibliotek');
    const room = G.rooms.skolebibliotek;
    if (board) room.board(...board);
    for (const [id, where] of Object.entries(place)) {
      // 'ringN' seats the person on chair N in the circle, facing the middle
      const ring = room.ringCentre && /^ring\d$/.test(String(where)) ? room.ringCentre : null;
      if (ring) { const p = room.at['seat' + where.slice(4)]; room.sit(id, p[0], p[1], ring.x, ring.z); continue; }
      const p = typeof where === 'string' ? room.at[where] : where;
      room.place(id, p[0], p[1], 0, 2);
    }
  };
  if (fade) await G.ui.fade(fade, enter); else await enter();
  return G.rooms.skolebibliotek;
}
export function leaveLibrary(G) {
  const d = G.village.spots.skole;
  G.exitInterior({ x: d.x, z: d.z, yaw: Math.atan2(d.x, d.z) });
}

export async function goHome(G, props, { fade, place = {} } = {}) {
  const enter = async () => {
    await G.enterInterior('heim');
    const room = G.rooms.heim; room.setProps(props);
    for (const [id, where] of Object.entries(place)) { const p = typeof where === 'string' ? room.at[where] : where; room.place(id, p[0], p[1], 0, 2); }
  };
  if (fade) await G.ui.fade(fade, enter); else await enter();
  return G.rooms.heim;
}
export const leaveHome = (G, at) => G.exitInterior(at);

const OPTS = { se: '👀 Se på', spor: '❓ Spør', vent: '⏳ Vent' };
export async function observe(G, { by, text, look = [], ask = [], wait = [], options = OPTS }) {
  const { ui } = G, left = ['se', 'spor', 'vent'], made = [];
  for (;;) {
    const k = await ui.choose(by, text, left.map(o => options[o]));
    const pick = left[k]; made.push(pick);
    await ui.lines(pick === 'se' ? look : pick === 'spor' ? ask : wait);
    if (pick === 'vent') return made;
    left.splice(k, 1);
  }
}

export const record = (G, from, text, title) => G.phone?.record?.(from, text, title);
export const episode = (G, title, text) => G.phone?.episode?.(title, text);
