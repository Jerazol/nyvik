// Teacher lock («lærerlås») for acts the teacher should read before the class plays them.
// It is a soft lock, not security: it stops pupils from starting such an act by accident.
//
// An act opts in with `locked: true` in its registry entry (optionally `readFirst: true`, which shows
// «Les før bruk» on its card). The teacher opens it for a browser with a link:
//   index.html?apne=<act id>   (or game.html?akt=<act id>&apne=<act id>)   – opens the act in this browser
//   index.html?las=<act id>                                                  – locks it again
// The teacher can post the «apne» link on the learning platform when the class is ready. The choice is
// stored per browser in localStorage (nyvik-opplast). Used by js/start.js (the card) and js/game.js (boot).
const KEY = 'nyvik-opplast';
const load = () => { try { return new Set(JSON.parse(localStorage.getItem(KEY)) || []); } catch { return new Set(); } };
const store = s => { try { localStorage.setItem(KEY, JSON.stringify([...s])); } catch { /* storage blocked */ } };

export const isUnlocked = id => load().has(id);
export const isLocked = act => !!act?.locked && !isUnlocked(act.id);
export function unlock(id) { const s = load(); s.add(id); store(s); }
export function lock(id) { const s = load(); s.delete(id); store(s); }
// Apply ?apne=… / ?las=… from the address (comma-separated ids allowed). Returns true if anything changed.
export function applyUrl(search = location.search) {
  const p = new URLSearchParams(search); let changed = false;
  for (const id of (p.get('apne') || '').split(',').filter(Boolean)) { unlock(id); changed = true; }
  for (const id of (p.get('las') || '').split(',').filter(Boolean)) { lock(id); changed = true; }
  return changed;
}
export const LOCKED_TEXT = 'Denne akten er låst. Læreren leser den først og åpner den for klassen med en egen lenke (se lærerveiledningen).';
