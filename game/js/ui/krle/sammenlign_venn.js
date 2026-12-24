// KRLE 10, akt 3: likheter og ulikheter mellom to lysfester. A thin wrapper round the two-circle sorter of
// akt II in 8th grade (ui/krle/identitet_venn.js, read-only): cards go in the left circle, the right circle or
// the overlap («begge»).
//   runLysVenn({ task, el, $, action }) with task = { prompt, labels: { left, right }, cards: [{ id, text,
//   at: 'left' | 'right' | 'begge', why }], done }. Resolves { first, mistakes }; window.__solve comes from the
//   wrapped sorter.
import { runVenn2 } from './identitet_venn.js';
const MAP = { left: 'arv', right: 'miljo', begge: 'begge' };
export function runLysVenn({ task, ...ctx }) {
  return runVenn2({ ...ctx, task: { ...task, labels: { arv: task.labels.left, miljo: task.labels.right }, cards: task.cards.map(c => ({ ...c, at: MAP[c.at] })) } });
}
