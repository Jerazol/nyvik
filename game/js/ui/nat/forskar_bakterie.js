// Testing the pond-water rumour (naturfag 8, akt 2, q5): take water samples from three places in
// Myrtjernet (tap water is the control), let the dishes stand in the incubator for a day, count the
// colonies of gut bacteria (E. coli) on each dish and compare with the limit for good bathing water.
// task = { prompt, spots: [[label, count, short label]], control: [label, count, short label], method, count, limit,
//          conclude: { prompt, options, correct, wrong, right } }. Resolves { first, counts }.
import { style, svgEl, autoSwitch, choice, next, say, wait } from './forskar_ui.js';

const CSS = `
.bakt .bottles { display: flex; gap: 8px; flex-wrap: wrap; }
.bakt .dishes svg { background: #2c3440; max-height: 118px; }
.bakt .note { font-size: 13px; color: #2a2a22; background: #fbf8ef; border: 1px solid #d8d0b8; border-radius: 8px; padding: 6px 10px; }
`;

export function runBakterie(ctx) {
  const { task, el, $ } = ctx;
  style(); style('bakt-css', CSS);
  const A = autoSwitch();
  window.__solve = A.solve;
  return new Promise(async res => {
    $('text').textContent = task.prompt;
    const wrap = el('div', 'fk bakt'), bottles = el('div', 'bottles'), stage = el('div', 'col');
    wrap.append(bottles, stage);
    $('options').append(wrap);
    const all = [...task.spots, task.control];
    // ---- 1. samples: three bottles to fill (the control is already there)
    let taken = 0, finish;
    const sampled = new Promise(r => { finish = r; });
    const btns = task.spots.map(([l]) => {
      const b = el('button', 'b', `🧪 Ta prøve: ${l}`);
      b.onclick = () => { if (b.disabled) return; b.disabled = true; b.classList.add('right'); b.textContent = `✔ ${l}`; if (++taken === task.spots.length) finish(); };
      bottles.append(b); return b;
    });
    const ctrl = el('button', 'b right', `✔ ${task.control[0]}`); ctrl.disabled = true; bottles.append(ctrl);
    A.set(() => btns.forEach(b => b.click()));
    await sampled;
    await next(ctx, A, 'Til skolen ▸');
    // ---- 2. the method, and a day in the incubator
    $('text').textContent = task.method;
    const svg = svgEl('svg', { viewBox: '0 0 300 96' });
    svg.append(svgEl('rect', { width: 300, height: 96, fill: '#2c3440' }));
    const clock = svgEl('text', { x: 292, y: 14, 'text-anchor': 'end', fill: '#fff', 'font-size': 11, 'font-weight': 700 }, '0 timer');
    svg.append(clock);
    const dishes = all.map(([l, n, short], i) => {
      const cx = 40 + i * 73, g = svgEl('g');
      g.append(svgEl('circle', { cx, cy: 48, r: 30, fill: '#f0e4b0', stroke: '#e8f4f8', 'stroke-width': 2, opacity: 0.9 }),
        svgEl('text', { x: cx, y: 91, 'text-anchor': 'middle', fill: '#fff', 'font-size': 8.5 }, short ?? l));
      const dots = [];
      let s = i * 97 + 13;
      const rnd = () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
      for (let k = 0; k < n; k++) { const a = rnd() * Math.PI * 2, d = Math.sqrt(rnd()) * 25; const c = svgEl('circle', { cx: cx + Math.cos(a) * d, cy: 48 + Math.sin(a) * d, r: 0, fill: '#c83a6a' }); g.append(c); dots.push(c); }
      svg.append(g);
      return { dots, n, l };
    });
    const pics = el('div', 'dishes'); pics.append(svg); stage.append(pics);
    for (let h = 0; h <= 24; h += 2) {
      clock.textContent = `${h} timer i varmeskapet`;
      for (const d of dishes) d.dots.forEach(c => c.setAttribute('r', (h / 24) * 2.2));
      await wait(A.on ? 5 : 110);
    }
    // ---- 3. counting: the colonies light up one by one
    $('text').textContent = task.count;
    await next(ctx, A, 'Tell koloniene ▸');
    const table = el('table'), hd = el('tr');
    hd.append(el('th', null, 'Prøve'), el('th', null, 'E. coli per 100 ml'));
    table.append(hd);
    bottles.remove();
    stage.append(table);
    const counts = [];
    for (const d of dishes) {
      const tr = el('tr'), td = el('td', null, '0'); tr.append(el('td', null, d.l), td); table.append(tr);
      for (let k = 0; k < d.dots.length; k++) { d.dots[k].setAttribute('fill', '#ffd23f'); td.textContent = k + 1; if (!A.on) await wait(45); }
      counts.push([d.l, d.n]);
    }
    stage.append(el('div', 'note', `📏 ${task.limit}`));
    const c = task.conclude;
    const holder = el('div', 'col'); stage.append(holder);
    const j = await choice(ctx, A, holder, { prompt: c.prompt, options: c.options, right: c.correct, wrong: c.wrong, done: c.right });
    await next(ctx, A);
    window.__solve = null;
    res({ first: j.first, counts });
  });
}
