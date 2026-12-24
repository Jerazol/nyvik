// Tankekart – drag (tap) words onto the branches of a mind map. No right answer; each branch needs at
// least `minPer` words, and every word must be placed.
//   const r = await ui.custom(by, 'tankekart', ctx => runTankekart({ ...ctx, task }));
// task = { prompt, centre, branches: [labels], words: [...], minPer = 1, suggest: { word: branchIndex } (optional hint) }
// Resolves { map: { [branch]: [words] } }. Test hook: window.__solve() places the words in turn and finishes.
import { style, autoSwitch, say, wait } from './nor_ui.js';

const CSS = `
.tank .map { position: relative; display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 10px; }
.tank .centre { grid-column: 1 / -1; justify-self: center; background: #2a3a5a; color: #fff; padding: 8px 18px; border-radius: 20px; font-weight: 700; }
.tank .branch { background: #fbf8ef; border: 2px dashed #c8b890; border-radius: 12px; padding: 8px; min-height: 90px; cursor: pointer; display: flex; flex-wrap: wrap; gap: 5px; align-content: flex-start; color: #2a2a22; }
.tank .branch.hot { border-color: #3a6ab0; background: #eef4fb; }
.tank .branch h4 { width: 100%; margin: 0 0 4px; font-size: 13px; color: #6a5a40; }
.tank .pool { display: flex; flex-wrap: wrap; gap: 6px; min-height: 30px; }
@media (max-width: 700px) { .tank .map { grid-template-columns: 1fr; } }
`;
export function runTankekart(ctx) {
  const { task, el, $ } = ctx;
  style(); style('tank-css', CSS);
  const A = autoSwitch(); window.__solve = A.solve;
  $('text').textContent = task.prompt;
  const minPer = task.minPer ?? 1, where = new Map();     // word → branch index
  let sel = null;
  return new Promise(res => {
    const wrap = el('div', 'nr tank'), pool = el('div', 'pool'), map = el('div', 'map');
    const go = el('button', 'b go', 'Ferdig ▸');
    wrap.append(el('div', 'lbl', 'Ordene dine – trykk på et ord, så på en gren'), pool, map, go);
    $('options').append(wrap);
    const branchEls = task.branches.map((b, i) => {
      const d = el('div', 'branch'); d.onclick = () => { if (sel !== null) { where.set(sel, i); sel = null; draw(); } };
      return d;
    });
    function chip(w) {
      const c = el('span', 'chip' + (sel === w ? ' sel' : ''), w);
      c.onclick = e => { e.stopPropagation(); sel = sel === w ? null : w; draw(); };
      return c;
    }
    function draw() {
      pool.replaceChildren(...task.words.filter(w => !where.has(w)).map(chip));
      map.replaceChildren(el('div', 'centre', task.centre));
      task.branches.forEach((b, i) => {
        const d = branchEls[i]; d.className = 'branch' + (sel !== null ? ' hot' : '');
        d.replaceChildren(el('h4', null, b), ...task.words.filter(w => where.get(w) === i).map(chip));
        map.append(d);
      });
      const per = task.branches.map((_, i) => [...where.values()].filter(v => v === i).length);
      go.disabled = where.size < task.words.length || per.some(n => n < minPer);
    }
    go.onclick = () => {
      if (go.disabled) return;
      say(ctx, 'good', task.done ?? 'Fint tankekart!');
      res({ map: Object.fromEntries(task.branches.map((b, i) => [b, task.words.filter(w => where.get(w) === i)])) });
    };
    draw();
    A.set(async () => { task.words.forEach((w, i) => where.set(w, task.suggest?.[w] ?? i % task.branches.length)); draw(); await wait(20); go.click(); });
  });
}
