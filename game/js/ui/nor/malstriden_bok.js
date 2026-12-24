// Lesebok med rettelser (norsk 10, akt 3 «Målstriden», q2): a page from young Gudrun's reader in the early
// 1950s, where a parent has crossed out some word forms and written others above them. The pupil finds and
// taps every correction; each one explains itself in the margin.
//   const r = await ui.custom(by, 'bok', ctx => runBok({ ...ctx, task }));
// task = { prompt, title, sub, lines: [[ 'text', { was, now, note }, 'text', … ], …], done }
// Resolves { found, first }. Test hook: window.__solve.
import { style, autoSwitch, say, esc } from './nor_ui.js';

const CSS = `
.bok { display: grid; grid-template-columns: minmax(0, 1fr) 260px; gap: 12px; align-items: start; }
@media (max-width: 820px) { .bok { grid-template-columns: 1fr; } }
.bok .page { background: #f4ecd6; border: 1px solid #c8b88a; border-radius: 4px; padding: 16px 22px; font-family: Georgia, serif; font-size: 17px; line-height: 2.1; color: #2a2418; box-shadow: inset 0 0 24px rgba(120, 90, 40, .18); }
.bok .page h4 { margin: 0 0 2px; font-size: 19px; text-align: center; }
.bok .page .sub { text-align: center; font-size: 13px; font-style: italic; margin-bottom: 8px; }
.bok .fix { position: relative; cursor: pointer; white-space: nowrap; }
.bok .fix s { text-decoration-color: #2a3a8a; text-decoration-thickness: 2px; }
.bok .fix sup { position: absolute; left: 0; top: -1.05em; font-family: 'Comic Sans MS', 'Segoe Print', cursive; color: #2a3a8a; font-size: 13px; white-space: nowrap; }
.bok .fix.found { background: #fff0a8; border-radius: 3px; }
.bok .notes { display: grid; gap: 6px; font-size: 13.5px; }
.bok .notes .card b { display: block; }
`;

export function runBok(ctx) {
  const { el, $, task } = ctx;
  style(); style('bok-css', CSS);
  const A = autoSwitch(); window.__solve = A.solve;
  $('text').textContent = task.prompt;
  const box = el('div', 'nr'); $('options').append(box);
  const wrap = el('div', 'bok'); box.append(wrap);
  const page = el('div', 'page'); wrap.append(page);
  const notes = el('div', 'notes'); wrap.append(notes);
  const count = el('div', 'lbl'); notes.append(count);
  page.innerHTML = `<h4>${esc(task.title)}</h4><div class="sub">${esc(task.sub ?? '')}</div>`;
  const fixes = [];
  for (const line of task.lines) {
    const p = el('div');
    for (const seg of line) {
      if (typeof seg === 'string') { p.append(document.createTextNode(seg)); continue; }
      const f = el('span', 'fix'); f.innerHTML = `<s>${esc(seg.was)}</s><sup>${esc(seg.now)}</sup>`;
      f.onclick = () => found(f, seg);
      fixes.push([f, seg]); p.append(f);
    }
    page.append(p);
  }
  let n = 0, resolve;
  const out = new Promise(r => { resolve = r; });
  const total = fixes.length;
  const upd = () => { count.textContent = `Rettelser funnet: ${n} av ${total}`; };
  upd();
  function found(f, seg) {
    if (f.classList.contains('found')) return;
    f.classList.add('found'); n++; upd();
    const c = el('div', 'card'); c.innerHTML = `<b>«${esc(seg.was)}» → «${esc(seg.now)}»</b>${esc(seg.note)}`; notes.append(c);
    say(ctx, 'good', n < total ? 'Der var én. Finn resten.' : (task.done ?? 'Du fant alle rettelsene.'));
    if (n === total) {
      const b = el('button', 'b go', 'Fortsett ▸'); box.append(b);
      b.onclick = () => resolve({ found: n, first: true });
      A.set(() => b.click());
    } else A.set(next);
  }
  const next = () => { const f = fixes.find(([x]) => !x.classList.contains('found')); if (f) f[0].click(); };
  A.set(next);
  return out;
}
