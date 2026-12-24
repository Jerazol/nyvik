// Two lakes after the ice (naturfag 10, akt 3, q4): a model of how one population can become two.
// Left: a map of the deep lake and the shallow lake, joined by a meltwater river, with fish swimming.
// Right: the adult length of the fish in each lake, as two bar charts. The pupil lets the chars swim
// in from the sea, runs 1000 generations while the river still joins the lakes (gene flow keeps them
// alike), lets the river dry up, and runs again: the two populations drift apart, each towards what
// suits its lake (small in the cold, deep lake; large in the shallow one). It says that it is a model.
// task = { prompt, colonise, run, dry, afterColonise, afterRun1, afterDry, done, deep, shallow, axis, model }.
// Resolves { first }.
const CSS = `
.innsjo svg { width: 100%; display: block; background: #e8ece8; border-radius: 10px; }
.innsjo .btns { display: flex; gap: 8px; flex-wrap: wrap; margin: 8px 0 0; }
.innsjo .btns button { font: inherit; font-size: 14px; padding: 6px 12px; background: #e9e1c8; color: #2a2a22; border: 0; border-radius: 8px; cursor: pointer; }
.innsjo .btns button:disabled { opacity: .4; cursor: default; }
.innsjo .btns button.next { background: #3a7aa0; color: #fff; }
`;
const style = () => { if (!document.getElementById('innsjo-css')) { const s = document.createElement('style'); s.id = 'innsjo-css'; s.textContent = CSS; document.head.append(s); } };
const NS = 'http://www.w3.org/2000/svg';
const svgEl = (tag, attrs = {}, text) => { const e = document.createElementNS(NS, tag); for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v); if (text != null) e.textContent = text; return e; };

const LAKES = [{ cx: 82, cy: 92, rx: 62, ry: 44, opt: 12, col: '#2a4a6a' }, { cx: 236, cy: 84, rx: 48, ry: 34, opt: 30, col: '#4a8aaa' }];
const N = 40, LO = 8, HI = 40, BIN = 2;

export function runInnsjo({ task, el, $, action }) {
  style();
  return new Promise(res => {
    $('text').textContent = task.prompt;
    const fb = $('feedback'), wrap = el('div', 'innsjo');
    const svg = svgEl('svg', { viewBox: '0 0 600 182' });
    let seed = 5; const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
    const gauss = () => (rnd() + rnd() + rnd() + rnd() - 2) * 1.7;
    // the map
    svg.append(svgEl('text', { x: 160, y: 14, 'text-anchor': 'middle', 'font-size': 10, 'font-style': 'italic', fill: '#6a6250' }, task.model));
    const river = svgEl('path', { d: 'M140 96 C160 120 175 70 192 92', stroke: '#5a8aa0', 'stroke-width': 9, fill: 'none', 'stroke-linecap': 'round' });
    svg.append(river);
    LAKES.forEach((L, i) => svg.append(svgEl('ellipse', { cx: L.cx, cy: L.cy, rx: L.rx, ry: L.ry, fill: L.col }),
      svgEl('text', { x: L.cx, y: L.cy + L.ry + 13, 'text-anchor': 'middle', 'font-size': 11.5, 'font-weight': 700, fill: '#2a2a22' }, i ? task.shallow : task.deep)));
    const fishLayer = svgEl('g'); svg.append(fishLayer);
    // the charts
    svg.append(svgEl('line', { x1: 318, y1: 6, x2: 318, y2: 170, stroke: '#c8ccc8' }));
    const chart = svgEl('g'); svg.append(chart);
    const X = s => 340 + (s - LO) / (HI - LO) * 245;
    const drawCharts = () => {
      chart.replaceChildren();
      LAKES.forEach((L, i) => {
        const base = 76 + i * 84, bins = new Array((HI - LO) / BIN).fill(0);
        for (const f of fish) if (f.lake === i) bins[Math.max(0, Math.min(bins.length - 1, Math.floor((f.size - LO) / BIN)))]++;
        chart.append(svgEl('text', { x: 336, y: base - 58, 'font-size': 11, 'font-weight': 700, fill: L.col }, i ? task.shallow : task.deep),
          svgEl('line', { x1: 336, y1: base, x2: 590, y2: base, stroke: '#3a3428' }));
        bins.forEach((n, k) => { if (n) chart.append(svgEl('rect', { x: X(LO + k * BIN) + 1, y: base - Math.min(52, n * 2.4), width: 245 / bins.length - 2, height: Math.min(52, n * 2.4), fill: L.col })); });
        for (const s of [10, 20, 30, 40]) chart.append(svgEl('text', { x: X(s), y: base + 10, 'text-anchor': 'middle', 'font-size': 8.5, fill: '#6a6250' }, s));
      });
      chart.append(svgEl('text', { x: 590, y: 180, 'text-anchor': 'end', 'font-size': 9, fill: '#3a3428' }, task.axis));
    };
    // the fish
    let fish = [], connected = true;
    const inLake = (f, L) => ((f.x - L.cx) / (L.rx - 6)) ** 2 + ((f.y - L.cy) / (L.ry - 6)) ** 2 < 1;
    const spawn = (f, i) => { const L = LAKES[i], a = rnd() * 6.28, r = Math.sqrt(rnd()) * 0.8; f.x = L.cx + Math.cos(a) * r * L.rx; f.y = L.cy + Math.sin(a) * r * L.ry; f.lake = i; };
    let anim = 0, alive = true;
    const swim = () => {
      if (!alive) return;
      for (const f of fish) {
        f.a += (rnd() - 0.5) * 0.4; const nx = f.x + Math.cos(f.a) * 0.5, ny = f.y + Math.sin(f.a) * 0.5;
        if (inLake({ x: nx, y: ny }, LAKES[f.lake])) { f.x = nx; f.y = ny; } else f.a += Math.PI;
        const r = 1.2 + f.size / 10;
        f.el.setAttribute('cx', f.x); f.el.setAttribute('cy', f.y); f.el.setAttribute('r', r);
        f.el.setAttribute('fill', f.size > 22 ? '#e0703a' : f.size > 16 ? '#c8b89a' : '#9aa4a8');
      }
      anim = requestAnimationFrame(swim);
    };
    const btns = el('div', 'btns');
    const bCol = el('button', 'next', task.colonise), bRun = el('button', null, task.run), bDry = el('button', null, task.dry);
    bRun.disabled = bDry.disabled = true;
    btns.append(bCol, bRun, bDry);
    let runs = 0;
    const next = (b) => { [bCol, bRun, bDry].forEach(x => x.classList.toggle('next', x === b)); };
    bCol.onclick = () => {
      bCol.disabled = true;
      for (let k = 0; k < N * 2; k++) { const f = { size: 22 + gauss() * 2.2, a: rnd() * 6.28, el: svgEl('circle') }; spawn(f, k % 2); fish.push(f); fishLayer.append(f.el); }
      drawCharts(); swim();
      fb.className = ''; fb.textContent = task.afterColonise; bRun.disabled = false; next(bRun);
    };
    bRun.onclick = () => {
      bRun.disabled = true; bDry.disabled = true;
      let step = 0;
      const tick = () => {
        // selection towards what suits each lake, a little random variation, and – while the river runs – mixing
        for (const f of fish) f.size += (LAKES[f.lake].opt - f.size) * 0.035 + gauss() * 0.35;
        if (connected) for (const f of fish) if (rnd() < 0.3) { const i = 1 - f.lake; spawn(f, i); }
        drawCharts();
        if (++step < 60) return setTimeout(tick, 30);
        runs++;
        if (connected) { fb.className = ''; fb.textContent = task.afterRun1; bDry.disabled = false; next(bDry); }
        else {
          fb.className = 'good'; fb.textContent = task.done; next(null);
          action('Fortsett ▸', () => { alive = false; cancelAnimationFrame(anim); window.__solve = null; res({ first: true }); });
        }
      };
      // while connected, the river mixes the fish; first gather them as one population
      if (connected) for (const f of fish) f.size = 22 + gauss() * 2.2;
      tick();
    };
    bDry.onclick = () => {
      bDry.disabled = true; connected = false;
      river.setAttribute('stroke', '#a49c8a'); river.setAttribute('stroke-dasharray', '3 4'); river.setAttribute('stroke-width', 4);
      fb.className = ''; fb.textContent = task.afterDry; bRun.disabled = false; next(bRun);
    };
    drawCharts();
    wrap.append(svg, btns);
    $('options').append(wrap);
    window.__solve = async () => {
      const wait = ms => new Promise(r => setTimeout(r, ms));
      bCol.click(); await wait(100); bRun.click(); while (bDry.disabled) await wait(50);
      bDry.click(); bRun.click(); while (runs < 2) await wait(50);
      await wait(30); $('actions').querySelector('button')?.click();
    };
  });
}
