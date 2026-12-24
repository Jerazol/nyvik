// The pupil's hovedmål in the norsk track, stored once for the whole subject (docs/norsk-plan.md 4.3).
// Until the teacher decides otherwise (GitHub issue «Har noen elever nynorsk som hovedmål?»), only bokmål
// is offered; sidemål tasks then target nynorsk.
//   getHovedmal() → 'nb' | 'nn';  sidemal() → the other one;  ensureHovedmal(G) – tells the pupil once
const KEY = 'nyvik-nor-hovedmal';
const stored = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
export const getHovedmal = () => (stored() === 'nn' ? 'nn' : 'nb');
export const sidemal = () => (getHovedmal() === 'nb' ? 'nn' : 'nb');
export async function ensureHovedmal(G) {
  if (stored()) return getHovedmal();
  try { localStorage.setItem(KEY, 'nb'); } catch { /* storage blocked: the message comes again next time */ }
  await G.ui.say('forteller', 'Tekstene du skriver i norsk, skriver du på hovedmålet ditt: bokmål. Sidemålet ditt er nynorsk. (Nynorsk som hovedmål kommer senere.)');
  return 'nb';
}
