// Rekkefølge – put pages, paragraphs or events in order (docs/norsk-plan.md 4.0), with an optional
// tension curve: the pupil sets how exciting each event is, and the curve is drawn as an SVG.
//   const r = await ui.custom(by, 'rekke', ctx => runRekke({ ...ctx, task }));
// task = { prompt, items: [labels in the right order], check = true (false: any order is fine),
//          curve: { climax: index of the event that should be the highest point } (optional),
//          wrong, done }
// Resolves { order: [original indices in the pupil's order], first, levels: [0–4 per original index] }.
// Test hook: window.__solve() puts the items in the right order (and the climax highest) and checks.
import { style, autoSwitch, say, wait } from './nor_ui.js';

const CSS = `
.rekke .item { display: grid; grid-template-columns: 26px 1fr auto auto; gap: 6px; align-items: center; background: #fbf8ef; border: 1px solid #d8d0b8; border-radius: 8px; padding: 5px 8px; font-size: 14.5px; color: #2a2a22; }
.rekke .item.pick { border-color: #3a6ab0; background: #e1ecf8; }
.rekke .item .n { font-weight: 700; color: #6a5a40; }
.rekke .item button { font: inherit; font-size: 13px; padding: 2px 7px; border-radius: 6px; border: 1px solid #c8c0a8; background: #f4efe2; cursor: pointer; }
.rekke .item input[type=range] { width: 90px; }
.rekke svg { width: 100%; height: 120px; background: #fffdf6; border: 1px solid #e0d8c0; border-radius: 8px; }
`;
const NS = 'http://www.w3.org/2000/svg';
export function runRekke(ctx) {
  const { task, el, $ } = ctx;
  style(); style('rekke-css', CSS);
  const A = autoSwitch(); window.__solve = A.solve;
  $('text').textContent = task.prompt;
  const n = task.items.length, check = task.check !== false;
  let order = [...Array(n).keys()];
  if (check) do { for (let i = n - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; } } while (n > 1 && order.every((v, i) => v === i));
  const levels = Array(n).fill(2);
  let pick = null, first = true;
  return new Promise(res => {
    const wrap = el('div', 'nr rekke'), list = el('div', 'col'), svg = document.createElementNS(NS, 'svg');
    wrap.append(list); if (task.curve) wrap.append(svg);
    const go = el('button', 'b go', check ? 'Sjekk ▸' : 'Ferdig ▸'); wrap.append(go);
    $('options').append(wrap);
    function draw() {
      list.replaceChildren();
      order.forEach((orig, pos) => {
        const row = el('div', 'item' + (pick === pos ? ' pick' : ''));
        const up = el('button', null, '↑'), down = el('button', null, '↓');
        up.disabled = pos === 0; down.disabled = pos === n - 1; up.title = 'Flytt opp'; down.title = 'Flytt ned';
        up.onclick = e => { e.stopPropagation(); [order[pos - 1], order[pos]] = [order[pos], order[pos - 1]]; pick = null; draw(); };
        down.onclick = e => { e.stopPropagation(); [order[pos + 1], order[pos]] = [order[pos], order[pos + 1]]; pick = null; draw(); };
        row.append(el('span', 'n', String(pos + 1)), el('span', null, task.items[orig]));
        if (task.curve) {
          const r = el('input'); r.type = 'range'; r.min = 0; r.max = 4; r.value = levels[orig]; r.title = 'Hvor spennende?';
          r.onclick = e => e.stopPropagation(); r.oninput = () => { levels[orig] = +r.value; curve(); };
          row.append(r);
        } else row.append(el('span'));
        const btns = el('span'); btns.append(up, down); row.append(btns);
        row.onclick = () => { if (pick === null) pick = pos; else { [order[pick], order[pos]] = [order[pos], order[pick]]; pick = null; } draw(); say(ctx, '', ''); };
        list.append(row);
      });
      curve();
    }
    function curve() {
      if (!task.curve) return;
      svg.setAttribute('viewBox', '0 0 600 120'); svg.replaceChildren();
      const pts = order.map((orig, i) => [30 + i * (540 / Math.max(1, n - 1)), 105 - levels[orig] * 22]);
      const pl = document.createElementNS(NS, 'polyline'); pl.setAttribute('points', pts.map(p => p.join(',')).join(' '));
      pl.setAttribute('fill', 'none'); pl.setAttribute('stroke', '#c8553d'); pl.setAttribute('stroke-width', '3'); svg.append(pl);
      pts.forEach(([x, y], i) => { const c = document.createElementNS(NS, 'circle'); c.setAttribute('cx', x); c.setAttribute('cy', y); c.setAttribute('r', 6); c.setAttribute('fill', '#2a3a5a'); svg.append(c);
        const t = document.createElementNS(NS, 'text'); t.setAttribute('x', x); t.setAttribute('y', 116); t.setAttribute('text-anchor', 'middle'); t.setAttribute('font-size', '11'); t.textContent = i + 1; svg.append(t); });
    }
    go.onclick = () => {
      if (check) {
        const wrongAt = order.findIndex((v, i) => v !== i);
        if (wrongAt >= 0) { first = false; say(ctx, 'bad', task.wrong ?? `Sjekk rekkefølgen fra nummer ${wrongAt + 1}.`); return; }
        if (task.curve) {
          const top = Math.max(...levels);
          if (levels[task.curve.climax] !== top) { first = false; say(ctx, 'bad', task.curve.wrong ?? 'Rekkefølgen stemmer. Men hvor er spenningen størst? Gjør høydepunktet til det høyeste punktet på kurven.'); return; }
        }
      }
      say(ctx, 'good', task.done ?? 'Bra!');
      res({ order: [...order], first, levels: [...levels] });
    };
    draw();
    A.set(async () => {
      order = [...Array(n).keys()];
      if (task.curve) levels.forEach((_, i) => { levels[i] = i === task.curve.climax ? 4 : Math.min(3, 1 + (i > task.curve.climax ? n - i : i) % 3); });
      draw(); await wait(20); go.click();
    });
  });
}
