// Counting salmon lice (10. trinn, akt 3): five fish from the sample, each with some adult female
// lice (large, two egg strings) and some small lice that must not be counted. Click every adult
// female; then the average per fish is compared with the limit. Resolves { first, avg, over }.
const CSS = `
.lus { display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 8px; }
.lus .fish { position: relative; background: #e8f0f2; border-radius: 10px; padding: 4px; }
.lus .fish svg { width: 100%; display: block; }
.lus .fish .n { position: absolute; top: 4px; left: 8px; font-size: 12px; font-weight: 800; color: #1d2433; }
.lus .louse { cursor: pointer; }
.lus .louse.counted ellipse { fill: #3d8b5a; }
.lus-sum { margin-top: 8px; font-weight: 700; }
`;
const style = () => { if (!document.getElementById('lus-css')) { const s = document.createElement('style'); s.id = 'lus-css'; s.textContent = CSS; document.head.append(s); } };
const NS = 'http://www.w3.org/2000/svg';
const svgEl = (tag, attrs) => { const e = document.createElementNS(NS, tag); for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v); return e; };

export function runLusetelling({ task, el, $, action }) {
  style();
  return new Promise(res => {
    $('text').textContent = task.prompt;
    const grid = el('div', 'lus'), sum = el('div', 'lus-sum'), fb = $('feedback');
    let counted = 0, mistakes = 0, total = 0;
    const adults = [];
    task.fish.forEach((f, i) => {
      const box = el('div', 'fish'); box.append(el('div', 'n', `Fisk ${i + 1}`));
      const svg = svgEl('svg', { viewBox: '10 8 110 44' });
      svg.append(svgEl('ellipse', { cx: 56, cy: 30, rx: 44, ry: 15, fill: '#b8c4cc', stroke: '#7a8a94', 'stroke-width': 1 }));
      svg.append(svgEl('path', { d: 'M98 30 L116 18 L116 42 Z', fill: '#a8b4bc' }));
      svg.append(svgEl('circle', { cx: 22, cy: 27, r: 2.4, fill: '#1d2433' }));
      const spots = [[40, 26], [58, 36], [74, 25], [50, 22], [82, 34], [34, 35], [66, 30]].sort(() => Math.random() - 0.5);
      for (let k = 0; k < f.adult; k++) {
        const [x, y] = spots.pop(), g = svgEl('g', { class: 'louse' });
        g.append(svgEl('rect', { x: x - 6, y: y - 6, width: 22, height: 12, fill: 'transparent' }));
        g.append(svgEl('ellipse', { cx: x, cy: y, rx: 4, ry: 2.8, fill: '#6a4a2a' }));
        g.append(svgEl('line', { x1: x + 3, y1: y - 1, x2: x + 11, y2: y - 2, stroke: '#a07a4a', 'stroke-width': 1.4 }));
        g.append(svgEl('line', { x1: x + 3, y1: y + 1, x2: x + 11, y2: y + 3, stroke: '#a07a4a', 'stroke-width': 1.4 }));
        g.onclick = () => { if (g.classList.contains('counted')) return; g.classList.add('counted'); counted++; update(); };
        svg.append(g); adults.push(g); total++;
      }
      for (let k = 0; k < f.small; k++) {
        const [x, y] = spots.pop(), d = svgEl('circle', { cx: x, cy: y, r: 1.5, fill: '#8a6a4a', class: 'louse' });
        d.onclick = () => { mistakes++; fb.className = 'bad'; fb.textContent = task.wrongSmall; };
        svg.append(d);
      }
      box.append(svg); grid.append(box);
    });
    const update = () => {
      sum.textContent = `Talt: ${counted} voksne hunnlus`;
      if (counted < total) return;
      const avg = counted / task.fish.length, over = avg > task.limit, fmt = v => String(Math.round(v * 100) / 100).replace('.', ',');
      fb.className = over ? 'bad' : 'good';
      fb.textContent = task.result.replace('{n}', counted).replace('{avg}', fmt(avg)).replace('{limit}', fmt(task.limit)) + ' ' + (over ? task.over : task.under);
      $('actions').replaceChildren();
      action('Fortsett ▸', () => { window.__solve = null; res({ first: mistakes === 0, avg, over }); });
    };
    update();
    $('options').append(grid, sum);
    window.__solve = () => { adults.forEach(g => g.onclick()); setTimeout(() => $('actions').querySelector('button')?.click(), 50); };
  });
}
