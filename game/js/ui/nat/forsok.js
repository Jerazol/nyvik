// The experiment bench (naturfag): one variable, measured a few times, shown as a table and a graph.
//  1. change:   pick the one thing to change (the others are kept the same);
//  2. run:      pick a value, watch the measurement (with a little noise, so it looks real) – a table
//               row and a point on the graph appear; at least `minRuns` values;
//  3. conclude: pick what the graph shows.
// task = { change: { prompt, options, correct, wrong, right },
//          run: { prompt, label, unit, values, y, counting, minRuns }, model,
//          conclude: { prompt, options, correct, wrong, right } }
// Models are named here so content files stay plain data. Resolves { first, rows: [[x, y]] }.
const MODELS = {
  // oxygen bubbles per minute from Canadian waterweed at a lamp distance d (cm): light falls off with
  // distance, and the plant cannot go faster than a top speed
  vasspest: d => 56 / (1 + (d / 22) ** 2),
};
const CSS = `
.forsok { display: grid; grid-template-columns: 1.1fr 1fr; gap: 10px; align-items: start; }
.forsok svg { width: 100%; display: block; border-radius: 10px; }
.forsok table { width: 100%; border-collapse: collapse; font-size: 13px; background: #fbf8ef; color: #2a2a22; }
.forsok th, .forsok td { border: 1px solid #d8d0b8; padding: 3px 6px; text-align: right; }
.forsok th { background: #e9e1c8; }
.forsok .pick { display: flex; flex-wrap: wrap; gap: 6px; margin: 6px 0; grid-column: 1 / -1; }
.forsok .pick button { font: inherit; font-size: 14px; padding: 6px 10px; background: #e9e1c8; color: #2a2a22; border: 0; border-radius: 8px; cursor: pointer; }
.forsok .pick button:disabled { opacity: .4; cursor: default; }
.forsok .pick button.right { background: #c8ecc0; }
.forsok .opts { grid-column: 1 / -1; display: grid; gap: 6px; }
.forsok .opts button { text-align: left; font: inherit; font-size: 14px; padding: 7px 10px; background: #f4efe2; color: #2a2a22; border: 1px solid #d8d0b8; border-radius: 8px; cursor: pointer; }
.forsok .opts button.right { background: #c8ecc0; } .forsok .opts button.wrong { background: #f4c8c0; }
@media (max-width: 700px) { .forsok { grid-template-columns: 1fr; } }
`;
const style = () => { if (!document.getElementById('forsok-css')) { const s = document.createElement('style'); s.id = 'forsok-css'; s.textContent = CSS; document.head.append(s); } };
const NS = 'http://www.w3.org/2000/svg';
const svgEl = (tag, attrs = {}, text) => { const e = document.createElementNS(NS, tag); for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v); if (text != null) e.textContent = text; return e; };

export function runForsok({ task, el, $, action }) {
  style();
  return new Promise(res => {
    const fb = $('feedback'), model = MODELS[task.model], R = task.run, xs = R.values;
    const say = (cls, t) => { fb.className = cls; fb.textContent = t; };
    const wrap = el('div', 'forsok'), pick = el('div', 'pick');
    let mistakes = 0, busy = false, concluding = false;
    const rows = [];

    // ---- the bench: lamp, beaker with the plant, bubbles
    const bench = svgEl('svg', { viewBox: '0 0 300 190' });
    bench.append(svgEl('rect', { width: 300, height: 190, fill: '#2c3440' }), svgEl('rect', { y: 160, width: 300, height: 30, fill: '#8a6a4a' }));
    const beam = svgEl('polygon', { fill: '#fff4b0', opacity: 0 });
    const lamp = svgEl('g');
    lamp.append(svgEl('rect', { x: -4, y: 40, width: 8, height: 120, fill: '#5a5a62' }), svgEl('path', { d: 'M-18 40 L18 40 L10 70 L-10 70 Z', fill: '#c8c8d0' }), svgEl('circle', { cx: 0, cy: 72, r: 7, fill: '#fff4b0' }));
    const bx = 230;
    const beaker = svgEl('g');
    beaker.append(svgEl('rect', { x: bx - 32, y: 62, width: 64, height: 98, rx: 4, fill: '#9cc8d8', opacity: 0.45, stroke: '#d8ecf4', 'stroke-width': 2 }));
    for (const [dx, h, r] of [[-6, 70, -8], [4, 62, 6], [0, 76, 0]]) beaker.append(svgEl('path', { d: `M${bx + dx} 158 q ${r} ${-h / 2} ${r / 2} ${-h}`, stroke: '#3e7a2a', 'stroke-width': 4, fill: 'none', 'stroke-linecap': 'round' }));
    const bubbles = svgEl('g');
    const counter = svgEl('text', { x: 150, y: 30, 'text-anchor': 'middle', fill: '#fff', 'font-size': 14, 'font-weight': 700 }, '');
    const distLabel = svgEl('text', { x: 10, y: 182, fill: '#fff', 'font-size': 12 }, '');
    bench.append(beam, lamp, beaker, bubbles, counter, distLabel);
    const lampAt = d => { const x = bx - 40 - d * 2.6; lamp.setAttribute('transform', `translate(${x} 0)`); beam.setAttribute('points', `${x + 7},66 ${x + 7},80 ${bx - 32},150 ${bx - 32},70`); distLabel.textContent = `${R.label}: ${d} ${R.unit}`; };
    lampAt(xs[Math.floor(xs.length / 2)]);

    // ---- table and graph
    const table = el('table'), hr = el('tr');
    hr.append(el('th', null, `${R.label} (${R.unit})`), el('th', null, R.y));
    table.append(hr);
    const graph = svgEl('svg', { viewBox: '0 0 300 170' });
    const gx = x => 36 + x / (xs[xs.length - 1] * 1.1) * 250, gy = y => 140 - y / 60 * 125;
    graph.append(svgEl('rect', { width: 300, height: 170, fill: '#fbf8ef' }));
    graph.append(svgEl('line', { x1: 36, y1: 140, x2: 290, y2: 140, stroke: '#2a2a22' }), svgEl('line', { x1: 36, y1: 10, x2: 36, y2: 140, stroke: '#2a2a22' }));
    for (const x of xs) graph.append(svgEl('text', { x: gx(x), y: 154, 'text-anchor': 'middle', 'font-size': 10 }, x));
    for (const y of [0, 20, 40, 60]) graph.append(svgEl('text', { x: 30, y: gy(y) + 3, 'text-anchor': 'end', 'font-size': 10 }, y));
    graph.append(svgEl('text', { x: 163, y: 167, 'text-anchor': 'middle', 'font-size': 10 }, `${R.label} (${R.unit})`), svgEl('text', { x: 10, y: 75, 'font-size': 10, transform: 'rotate(-90 10 75)', 'text-anchor': 'middle' }, R.y));
    const line = svgEl('polyline', { fill: 'none', stroke: '#2a5a8a', 'stroke-width': 2 }), pts = svgEl('g');
    graph.append(line, pts);
    const plot = () => {
      const sorted = [...rows].sort((a, b) => a[0] - b[0]);
      line.setAttribute('points', sorted.map(([x, y]) => `${gx(x)},${gy(y)}`).join(' '));
      pts.replaceChildren(...sorted.map(([x, y]) => svgEl('circle', { cx: gx(x), cy: gy(y), r: 4, fill: '#d8742a' })));
      table.replaceChildren(hr, ...sorted.map(([x, y]) => { const tr = el('tr'); tr.append(el('td', null, x), el('td', null, y)); return tr; }));
    };

    // ---- a measurement: bubbles rise for a couple of seconds while the counter runs to the result
    function measure(d, b) {
      if (busy) return;
      busy = true; b.disabled = true; lampAt(d);
      const n = Math.max(1, Math.round(model(d) + (Math.random() * 4 - 2)));
      beam.setAttribute('opacity', 0.15 + 0.5 * model(d) / model(xs[0]));
      const T = 2200, t0 = performance.now();
      let made = 0;
      const tick = now => {
        const t = Math.min(1, (now - t0) / T), want = Math.round(n * t);
        while (made < want) {
          made++;
          const c = svgEl('circle', { cx: bx + (Math.random() * 16 - 8), cy: 90, r: 2 + Math.random() * 1.5, fill: '#e8f8ff', opacity: 0.9 });
          bubbles.append(c);
          const start = performance.now();
          const rise = now2 => { const k = (now2 - start) / 900; c.setAttribute('cy', 90 - k * 28); c.setAttribute('opacity', 0.9 * (1 - k)); if (k < 1) requestAnimationFrame(rise); else c.remove(); };
          requestAnimationFrame(rise);
        }
        counter.textContent = `${R.counting} ${made}`;
        if (t < 1) return requestAnimationFrame(tick);
        rows.push([d, n]); plot(); busy = false;
        counter.textContent = `${n} ${R.y.toLowerCase()}`;
        if (rows.length >= (R.minRuns ?? 4) && !concluding) conclude();
        else say('', `${rows.length} av ${R.minRuns ?? 4} målinger.`);
      };
      requestAnimationFrame(tick);
    }

    // ---- the three phases
    const opts = el('div', 'opts');
    function choose(step, done) {
      $('text').textContent = step.prompt;
      opts.replaceChildren();
      step.options.forEach((o, i) => {
        const b = el('button', null, o);
        b.onclick = () => {
          if (i !== step.correct) { mistakes++; b.classList.add('wrong'); return say('bad', step.wrong); }
          b.classList.add('right'); [...opts.children].forEach(x => { x.disabled = true; });
          say('good', step.right); done();
        };
        opts.append(b);
      });
    }
    function startRuns() {
      $('text').textContent = R.prompt;
      opts.replaceChildren();
      pick.replaceChildren(...xs.map(d => { const b = el('button', null, `${d} ${R.unit}`); b.onclick = () => measure(d, b); return b; }));
    }
    function conclude() {
      concluding = true;
      [...pick.children].forEach(b => { b.disabled = true; });
      choose(task.conclude, () => action('Fortsett ▸', () => { window.__solve = null; res({ first: mistakes === 0, rows }); }));
    }

    wrap.append(bench, graph, pick, table, opts);
    $('options').append(wrap);
    choose(task.change, () => action('Start forsøket ▸', () => { $('actions').replaceChildren(); say('', ''); startRuns(); }));

    // test hook: pick the right answers and measure every value
    window.__solve = async () => {
      const wait = ms => new Promise(r => setTimeout(r, ms));
      opts.children[task.change.correct]?.click(); await wait(30);
      $('actions').querySelector('button')?.click(); await wait(30);
      for (const b of [...pick.children].slice(0, R.minRuns ?? 4)) { b.click(); while (busy) await wait(100); }
      await wait(50); opts.children[task.conclude.correct]?.click(); await wait(30);
      $('actions').querySelector('button')?.click();
    };
  });
}
