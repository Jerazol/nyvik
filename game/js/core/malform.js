// Målform check for the pupil's own texts in norsk (docs/norsk-plan.md 4.1): flags forms from the other
// written standard, using the reviewed word-pair list content/nor/ordpar.js.
//   checkStandard(text, 'nb' | 'nn') → [{ word, hint }]  (unique; empty = nothing to check)
// The game says «Sjekk dette», never «Feil»: many alternative forms are allowed, and the list only
// holds forms that are not allowed in the other standard.
import { PAIRS as BASE } from '../../content/nor/ordpar.js';
import { PAIRS as SMIA } from '../../content/nor/ordpar_smia.js';   // the pairs added by 10. trinn «Smia»
const PAIRS = [...BASE, ...SMIA];

const split = s => (s ? s.split('|') : []);
const NB = new Map(), NN = new Map();
for (const [nb, nn] of PAIRS) {
  const a = split(nb), b = split(nn);
  for (const w of a) NB.set(w, b[0] ?? '');
  for (const w of b) NN.set(w, a[0] ?? '');
}
for (const w of [...NB.keys()]) if (NN.has(w)) { NB.delete(w); NN.delete(w); }     // in both: never flagged

export function checkStandard(text, std = 'nb') {
  const other = std === 'nb' ? NN : NB, hits = new Map();
  for (const raw of String(text).match(/[\p{L}òô]+/gu) ?? []) {
    const w = raw.toLowerCase();
    if (other.has(w) && !hits.has(w)) {
      const alt = other.get(w);
      hits.set(w, { word: raw, hint: alt ? `på ${std === 'nb' ? 'bokmål' : 'nynorsk'} skriver vi vanligvis «${alt}»` : `dette er en ${std === 'nb' ? 'nynorsk' : 'bokmåls'}form` });
    }
  }
  return [...hits.values()];
}
