// Cress sown densely and sparsely (naturfag 8, akt 1, q5). Sow each tray, then let a week pass in
// fast motion: in the dense tray the seedlings stretch for the light and grow tall, thin and pale; in
// the sparse tray they stay shorter, sturdier and darker green. A table of the results appears, then
// pick what the trays show.
// task = { prompt, sowDense, sowSparse, wait, day, table: { rows: [[label, dense, sparse]], dense, sparse },
//          conclude: { prompt, options, correct, wrong, right } }. Resolves { first }.
const CSS = `
.karse svg { width: 100%; display: block; background: #e8eef0; border-radius: 10px; }
.karse .btns { display: flex; gap: 8px; flex-wrap: wrap; margin: 8px 0; }
.karse .btns button { font: inherit; font-size: 14px; padding: 6px 12px; background: #e9e1c8; color: #2a2a22; border: 0; border-radius: 8px; cursor: pointer; }
.karse .btns button:disabled { opacity: .4; cursor: default; }
.karse table { width: 100%; border-collapse: collapse; font-size: 12.5px; background: #fbf8ef; color: #2a2a22; margin: 6px 0; }
.karse th, .karse td { border: 1px solid #d8d0b8; padding: 3px 6px; text-align: left; }
.karse th { background: #e9e1c8; }
.karse .opts { display: grid; gap: 6px; }
.karse .opts button { text-align: left; font: inherit; font-size: 14px; padding: 5px 10px; background: #f4efe2; color: #2a2a22; border: 1px solid #d8d0b8; border-radius: 8px; cursor: pointer; }
.karse .opts button.right { background: #c8ecc0; } .karse .opts button.wrong { background: #f4c8c0; }
`;
const style = () => { if (!document.getElementById('karse-css')) { const s = document.createElement('style'); s.id = 'karse-css'; s.textContent = CSS; document.head.append(s); } };
const NS = 'http://www.w3.org/2000/svg';
const svgEl = (tag, attrs = {}, text) => { const e = document.createElementNS(NS, tag); for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v); if (text != null) e.textContent = text; return e; };

// the two trays: how many seeds, final stem height (px), stem width, leaf size, colour
const TRAYS = [
  { x: 20, n: 44, h: 92, w: 1.1, leaf: 3, col: '#a8c45a' },
  { x: 320, n: 11, h: 58, w: 2.6, leaf: 7, col: '#3e8a2a' },
];

export function runKarse({ task, el, $, action }) {
  style();
  return new Promise(res => {
    $('text').textContent = task.prompt;
    const fb = $('feedback'), wrap = el('div', 'karse');
    const svg = svgEl('svg', { viewBox: '0 64 600 160' });     // only the part where the cress grows
    const dayText = svgEl('text', { x: 590, y: 86, 'text-anchor': 'end', 'font-size': 16, 'font-weight': 800, fill: '#2a2a22' }, '');
    svg.append(dayText);
    let seed = 3;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
    const trays = TRAYS.map((t, i) => {
      const g = svgEl('g');
      g.append(svgEl('rect', { x: t.x, y: 180, width: 260, height: 26, rx: 4, fill: '#5a3a24' }),
        svgEl('text', { x: t.x + 130, y: 218, 'text-anchor': 'middle', 'font-size': 12, 'font-weight': 700, fill: '#2a2a22' }, i ? task.table.sparse : task.table.dense));
      const plants = svgEl('g'); g.append(plants); svg.append(g);
      return { ...t, plants, stems: [] };
    });
    function sow(tray) {
      for (let k = 0; k < tray.n; k++) {
        const x = tray.x + 12 + (k + rnd() * 0.8) / tray.n * 236, lean = (rnd() - 0.5) * 8;
        const stem = svgEl('path', { stroke: tray.col, 'stroke-width': tray.w, fill: 'none', 'stroke-linecap': 'round' });
        const l1 = svgEl('ellipse', { fill: tray.col }), l2 = svgEl('ellipse', { fill: tray.col });
        tray.plants.append(svgEl('circle', { cx: x, cy: 182, r: 1.6, fill: '#c8a060' }), stem, l1, l2);
        tray.stems.push({ x, lean, stem, l1, l2, k: 0.85 + rnd() * 0.3 });
      }
    }
    function grow(tray, t) {
      for (const p of tray.stems) {
        const h = tray.h * p.k * t, top = 181 - h, tx = p.x + p.lean * t;
        p.stem.setAttribute('d', `M${p.x} 181 Q${p.x} ${181 - h / 2} ${tx} ${top}`);
        const r = tray.leaf * Math.min(1, t * 1.6);
        for (const [l, s] of [[p.l1, -1], [p.l2, 1]]) { l.setAttribute('cx', tx + s * r); l.setAttribute('cy', top); l.setAttribute('rx', r); l.setAttribute('ry', r * 0.6); }
      }
    }
    const btns = el('div', 'btns'), opts = el('div', 'opts');
    const bD = el('button', null, task.sowDense), bS = el('button', null, task.sowSparse), bW = el('button', null, task.wait);
    bW.disabled = true;
    const sown = new Set();
    const sowOne = (b, i) => { b.disabled = true; sow(trays[i]); sown.add(i); if (sown.size === 2) bW.disabled = false; };
    bD.onclick = () => sowOne(bD, 0); bS.onclick = () => sowOne(bS, 1);
    let mistakes = 0;
    bW.onclick = () => {
      bW.disabled = true;
      const T = 3200, t0 = performance.now();
      const tick = now => {
        const t = Math.min(1, (now - t0) / T);
        dayText.textContent = `${task.day} ${Math.max(1, Math.ceil(t * 7))}`;
        trays.forEach(tr => grow(tr, t));
        if (t < 1) return requestAnimationFrame(tick);
        results();
      };
      requestAnimationFrame(tick);
    };
    function results() {
      const table = el('table'), hr = el('tr');
      hr.append(el('th', null, ''), el('th', null, task.table.dense), el('th', null, task.table.sparse));
      table.append(hr);
      for (const r of task.table.rows) { const tr = el('tr'); r.forEach(c => tr.append(el('td', null, c))); table.append(tr); }
      btns.replaceWith(table);
      const c = task.conclude;
      $('text').textContent = c.prompt;
      c.options.forEach((o, i) => {
        const b = el('button', null, o);
        b.onclick = () => {
          if (i !== c.correct) { mistakes++; b.classList.add('wrong'); fb.className = 'bad'; fb.textContent = c.wrong; return; }
          b.classList.add('right'); [...opts.children].forEach(x => { x.disabled = true; });
          fb.className = 'good'; fb.textContent = c.right;
          action('Fortsett ▸', () => { window.__solve = null; res({ first: mistakes === 0 }); });
        };
        opts.append(b);
      });
    }
    btns.append(bD, bS, bW);
    wrap.append(svg, btns, opts);
    $('options').append(wrap);
    window.__solve = async () => {
      const wait = ms => new Promise(r => setTimeout(r, ms));
      bD.click(); bS.click(); bW.click();
      while (!opts.children.length) await wait(100);
      opts.children[task.conclude.correct].click(); await wait(30);
      $('actions').querySelector('button')?.click();
    };
  });
}
