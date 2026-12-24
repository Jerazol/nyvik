// Målform check for Smia (norsk 10. trinn, akt 2): the same rule as core/malform.js, but with the extra word
// pairs in content/nor/ordpar_smia.js as well. When ordpar_smia.js is merged into ordpar.js, this file can go
// and Smia can use checkStandard from core/malform.js directly.
//   checkSmia(text, 'nb' | 'nn') → [{ word, hint }]   (unique; empty = nothing to check)
// «Sjekk dette», never «Feil»: a form that is in both columns anywhere is never flagged.
import { PAIRS as BASE } from '../../../content/nor/ordpar.js';
import { PAIRS as EXTRA } from '../../../content/nor/ordpar_smia.js';

const split = s => (s ? s.split('|') : []);
const NB = new Map(), NN = new Map();
for (const [nb, nn] of [...BASE, ...EXTRA]) {
  const a = split(nb), b = split(nn);
  for (const w of a) NB.set(w, b[0] ?? '');
  for (const w of b) NN.set(w, a[0] ?? '');
}
for (const w of [...NB.keys()]) if (NN.has(w)) { NB.delete(w); NN.delete(w); }

export function checkSmia(text, std = 'nn') {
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
