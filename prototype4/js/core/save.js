// Persistent game state in localStorage, one save per act.
// Everything a quest needs to resume lives here.
const VERSION = 1;
const key = act => `nyvik-${act}-lagring`;

export function freshState(act) {
  return {
    v: VERSION,
    act,
    quest: 0,              // index into the act's quest list
    q: {},                 // per-quest progress: { [questId]: { step, ... } }
    roles: [],             // unlocked roles, in order (keys 1–4)
    activeRole: null,
    norms: [],             // collected norm ids
    sanctions: [],         // experienced sanctions: { text, formal, positive }
    codex: {},             // { [term]: { own: '' } }
    results: [],           // { quest, q, firstTry }
    choices: {},           // notable choices for the teacher summary
    texts: {},             // free-text answers
    glimpses: [],          // finished time glimpses (deep dives)
    score: 0,
    player: null,          // { x, z, yaw }
    day: 'dag',
    interior: null,        // name of the interior the player is in (Act III)
    phone: null,           // the phone in Act IV: { feed, messages, trail, deleted }
    finished: false,
  };
}

export const hasSave = act => !!localStorage.getItem(key(act));
export function loadState(act) {
  try {
    const s = JSON.parse(localStorage.getItem(key(act)));
    if (s && s.v === VERSION) return { ...freshState(act), ...s };
  } catch { /* corrupt save: start over */ }
  return freshState(act);
}
export function saveState(state) {
  try { localStorage.setItem(key(state.act), JSON.stringify(state)); } catch { /* storage full or blocked */ }
}
export const clearSave = act => localStorage.removeItem(key(act));
// Read-only peek into another act's save (e.g. Act III remembers what you did in Act II).
export const peekSave = act => { try { return JSON.parse(localStorage.getItem(key(act))); } catch { return null; } };
