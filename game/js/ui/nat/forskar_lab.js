// The safety round in the naturfag room (naturfag 8, akt 2, q2):
//  runPiktogram – four bottles have lost their hazard pictograms; read the hazard text on each label and
//                 pick the right pictogram (one is left over). The pictograms are simplified drawings of
//                 the CLP/GHS symbols: a red diamond with a black symbol on white.
//  runUtstyr    – pick the protective equipment for working with something corrosive.
// Both resolve { first }.
import { style, svgEl, autoSwitch, choice, next, say } from './forskar_ui.js';

const CSS = `
.pikto .pics { display: flex; gap: 6px; flex-wrap: wrap; }
.pikto .pic { display: grid; justify-items: center; gap: 2px; padding: 4px 6px 3px; background: #fff; border: 1px solid #d8d0b8; border-radius: 8px; cursor: pointer; font: inherit; font-size: 11.5px; color: #2a2a22; width: 92px; }
.pikto .pic:hover:not(:disabled) { border-color: #2a2a22; }
.pikto .pic:disabled { opacity: .35; cursor: default; }
.pikto .pic svg { width: 48px; height: 48px; }
.pikto .bottles { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; }
.pikto .bottle { display: grid; grid-template-columns: 44px 1fr; gap: 8px; align-items: center; padding: 5px 8px; background: #fbf8ef; border: 2px solid #d8d0b8; border-radius: 10px; cursor: pointer; text-align: left; font: inherit; color: #2a2a22; }
.pikto .bottle.cur { border-color: #3a6ab0; background: #eef4fb; }
.pikto .bottle.ok { border-color: #6ab060; background: #eef8ea; cursor: default; }
.pikto .bottle b { display: block; font-size: 13.5px; }
.pikto .bottle span { font-size: 12.5px; }
.pikto .bottle svg { width: 44px; height: 44px; }
`;

// ---- the pictograms (100 × 100, the diamond is drawn by pictogram())
const SYMBOLS = {
  flamme: g => g.append(
    svgEl('path', { d: 'M50 22 C60 34 68 44 62 60 C70 54 70 46 67 40 C78 52 76 72 50 76 C28 75 24 56 37 43 C37 52 41 57 46 57 C39 44 44 32 50 22 Z', fill: '#111' }),
    svgEl('rect', { x: 30, y: 79, width: 40, height: 5, fill: '#111' })),
  etsande: g => {
    g.append(svgEl('rect', { x: 26, y: 24, width: 9, height: 24, rx: 2, fill: '#111', transform: 'rotate(-35 30 36)' }),
      svgEl('rect', { x: 62, y: 24, width: 9, height: 24, rx: 2, fill: '#111', transform: 'rotate(-35 66 36)' }));
    for (const [x, y] of [[40, 50], [41, 57], [76, 50], [77, 57]]) g.append(svgEl('circle', { cx: x, cy: y, r: 2.4, fill: '#111' }));
    g.append(svgEl('path', { d: 'M24 68 L46 68 L46 74 L40 72 L36 76 L30 72 L24 74 Z', fill: '#111' }),
      svgEl('path', { d: 'M58 64 L80 64 L80 74 L72 74 L70 70 L66 76 L62 70 L58 74 Z', fill: '#111' }));
  },
  utrop: g => g.append(svgEl('path', { d: 'M45 26 L55 26 L53 60 L47 60 Z', fill: '#111' }), svgEl('circle', { cx: 50, cy: 69, r: 5, fill: '#111' })),
  miljo: g => g.append(
    svgEl('path', { d: 'M34 72 L34 34 M34 46 L24 36 M34 52 L44 40 M34 40 L28 30', stroke: '#111', 'stroke-width': 3.5, fill: 'none', 'stroke-linecap': 'round' }),
    svgEl('ellipse', { cx: 62, cy: 66, rx: 11, ry: 5, fill: '#111' }), svgEl('path', { d: 'M72 66 L80 60 L80 72 Z', fill: '#111' }),
    svgEl('line', { x1: 22, y1: 74, x2: 82, y2: 74, stroke: '#111', 'stroke-width': 3 })),
  giftig: g => {
    g.append(svgEl('path', { d: 'M28 70 L72 50 M28 50 L72 70', stroke: '#111', 'stroke-width': 6, 'stroke-linecap': 'round' }),
      svgEl('circle', { cx: 50, cy: 38, r: 13, fill: '#111' }), svgEl('rect', { x: 43, y: 45, width: 14, height: 9, rx: 2, fill: '#111' }));
    for (const x of [45, 55]) g.append(svgEl('circle', { cx: x, cy: 37, r: 3.4, fill: '#fff' }));
  },
};
export function pictogram(id) {
  const svg = svgEl('svg', { viewBox: '0 0 100 100' });
  svg.append(svgEl('polygon', { points: '50,6 94,50 50,94 6,50', fill: '#fff', stroke: '#d0201a', 'stroke-width': 7, 'stroke-linejoin': 'round' }));
  if (id) { const g = svgEl('g'); SYMBOLS[id](g); svg.append(g); }
  else svg.append(svgEl('text', { x: 50, y: 60, 'text-anchor': 'middle', 'font-size': 28, fill: '#c8c0b0' }, '?'));
  return svg;
}

export function runPiktogram(ctx) {
  const { task, el, $ } = ctx;
  style(); style('pikto-css', CSS);
  const A = autoSwitch();
  window.__solve = A.solve;
  return new Promise(async res => {
    $('text').textContent = task.prompt;
    const wrap = el('div', 'fk pikto'), pics = el('div', 'pics'), bottles = el('div', 'bottles');
    wrap.append(bottles, pics);
    $('options').append(wrap);
    let cur = 0, first = true, left = task.bottles.length;
    const cards = task.bottles.map((b, i) => {
      const c = el('button', 'bottle'), slot = el('div');
      slot.append(pictogram(null));
      const t = el('div'); t.append(el('b', null, b.name), el('span', null, b.text));
      c.append(slot, t);
      c.onclick = () => { if (!c.classList.contains('ok')) select(i); };
      bottles.append(c);
      return { c, slot, b, done: false };
    });
    const select = i => { cur = i; cards.forEach((k, j) => k.c.classList.toggle('cur', j === i)); };
    select(0);
    const finished = new Promise(ok => {
      Object.entries(task.pics).forEach(([id, label]) => {
        const p = el('button', 'pic'); p.append(pictogram(id), el('span', null, label));
        p.dataset.id = id;
        p.onclick = () => {
          const k = cards[cur]; if (!k || k.done) return;
          if (k.b.pic !== id) { first = false; say(ctx, 'bad', task.wrong); return; }
          k.done = true; k.slot.replaceChildren(pictogram(id)); k.c.classList.remove('cur'); k.c.classList.add('ok');
          p.disabled = true; say(ctx, 'good', `✔ ${k.b.name}: ${label.toLowerCase()}.`);
          if (--left === 0) { say(ctx, 'good', task.done); return ok(); }
          select(cards.findIndex(c => !c.done));
        };
        pics.append(p);
      });
      A.set(() => { for (const k of cards) { select(cards.indexOf(k)); pics.querySelector(`[data-id="${k.b.pic}"]`).click(); } });
    });
    await finished;
    await next(ctx, A);
    window.__solve = null;
    res({ first });
  });
}

export function runUtstyr(ctx) {
  const { task, el, $ } = ctx;
  style();
  const A = autoSwitch();
  window.__solve = A.solve;
  return new Promise(async res => {
    const wrap = el('div', 'fk'), holder = el('div');
    wrap.append(holder);
    $('options').append(wrap);
    const step = { prompt: task.prompt, options: task.items.map(([t, e]) => `${e}  ${t}`), right: task.items.flatMap(([, , r], i) => (r ? [i] : [])), wrong: task.wrong, done: task.done };
    const pending = choice(ctx, A, holder, step);
    holder.querySelector('.col').style.gridTemplateColumns = '1fr 1fr';
    const r = await pending;
    await next(ctx, A);
    window.__solve = null;
    res({ first: r.first });
  });
}
