// Breath test with bromothymol blue (naturfag 8, akt 1, q4). Two test tubes with the blue indicator:
// blow your own breath through a straw into one, pump room air into the other with a hand pump (the
// control). Breath has much more carbon dioxide, so that tube turns green, then yellow; the control
// stays blue. Done when both tubes have had enough air.
// task = { prompt, breath, pump, need, almost, done }. Resolves { first: true }.
const CSS = `
.blase svg { width: 100%; max-width: 420px; display: block; margin: 0 auto; background: #2c3440; border-radius: 10px; }
.blase .btns { display: flex; gap: 8px; justify-content: center; margin-top: 8px; flex-wrap: wrap; }
.blase .btns button { font: inherit; font-size: 15px; padding: 8px 14px; background: #e9e1c8; color: #2a2a22; border: 0; border-radius: 8px; cursor: pointer; }
.blase .btns button:disabled { opacity: .45; cursor: default; }
`;
const style = () => { if (!document.getElementById('blase-css')) { const s = document.createElement('style'); s.id = 'blase-css'; s.textContent = CSS; document.head.append(s); } };
const NS = 'http://www.w3.org/2000/svg';
const svgEl = (tag, attrs = {}, text) => { const e = document.createElementNS(NS, tag); for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v); if (text != null) e.textContent = text; return e; };

// blue → green → yellow as the liquid turns more acidic (k = 0…1)
const STOPS = [[42, 106, 216], [58, 168, 74], [224, 200, 48]];
const colour = k => {
  const i = Math.min(1, Math.floor(k * 2)), t = k * 2 - i, [a, b] = [STOPS[i], STOPS[i + 1]];
  return `rgb(${a.map((v, j) => Math.round(v + (b[j] - v) * t)).join(',')})`;
};

export function runBlase({ task, el, $, action }) {
  style();
  return new Promise(res => {
    $('text').textContent = task.prompt;
    const fb = $('feedback'), wrap = el('div', 'blase');
    const svg = svgEl('svg', { viewBox: '0 0 300 190' });
    svg.append(svgEl('rect', { y: 166, width: 300, height: 24, fill: '#8a6a4a' }));
    const tubes = [80, 220].map((x, i) => {
      const g = svgEl('g');
      const liquid = svgEl('rect', { x: x - 16, y: 90, width: 32, height: 66, fill: colour(0) });
      g.append(svgEl('rect', { x: x - 18, y: 50, width: 36, height: 110, rx: 16, fill: '#d8ecf4', opacity: 0.25, stroke: '#e8f4f8', 'stroke-width': 2 }), liquid,
        svgEl('line', { x1: x + 6, y1: 20, x2: x + 4, y2: 150, stroke: i ? '#8a8a92' : '#f0f0f0', 'stroke-width': 4 }),
        svgEl('text', { x, y: 182, 'text-anchor': 'middle', fill: '#fff', 'font-size': 12, 'font-weight': 700 }, i ? task.pumpLabel : task.breathLabel));
      if (i) g.append(svgEl('ellipse', { cx: x + 6, cy: 18, rx: 14, ry: 9, fill: '#5a5a62' }));    // the hand pump's bulb
      const bubbles = svgEl('g'); g.append(bubbles);
      svg.append(g);
      return { x, liquid, bubbles, n: 0, k: 0 };
    });
    const puff = (tube, dk) => {
      tube.n++; tube.k = Math.min(1, tube.k + dk); tube.liquid.setAttribute('fill', colour(tube.k));
      for (let j = 0; j < 6; j++) {
        const c = svgEl('circle', { cx: tube.x + 4 + (Math.random() * 10 - 5), cy: 150, r: 2 + Math.random() * 2, fill: '#e8f8ff', opacity: 0.9 });
        tube.bubbles.append(c);
        const s0 = performance.now() + j * 60;
        const rise = now => { const k = Math.max(0, (now - s0) / 700); c.setAttribute('cy', 150 - k * 58); c.setAttribute('opacity', 0.9 * (1 - k)); if (k < 1) requestAnimationFrame(rise); else c.remove(); };
        requestAnimationFrame(rise);
      }
    };
    const need = task.need ?? 8;
    const btns = el('div', 'btns');
    const b1 = el('button', null, task.breath), b2 = el('button', null, task.pump);
    const check = () => {
      const [a, p] = tubes;
      if (a.n >= need) b1.disabled = true;
      if (p.n >= need) b2.disabled = true;
      if (a.n >= need && p.n >= need) {
        fb.className = 'good'; fb.textContent = task.done;
        action('Fortsett ▸', () => { window.__solve = null; res({ first: true }); });
      } else if (a.n >= need || p.n >= need) { fb.className = ''; fb.textContent = task.almost; }
    };
    b1.onclick = () => { puff(tubes[0], 1 / need); check(); };          // breath: about 4 % CO₂
    b2.onclick = () => { puff(tubes[1], 0.012); check(); };             // room air: about 0.04 % CO₂
    btns.append(b1, b2);
    wrap.append(svg, btns);
    $('options').append(wrap);
    window.__solve = () => { for (let i = 0; i < need; i++) { b1.click(); b2.click(); } setTimeout(() => $('actions').querySelector('button')?.click(), 50); };
  });
}
