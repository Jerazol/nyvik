// KRLE 10, akt 1 – the world map of Indigenous peoples. A simple equirectangular SVG world map with pins;
// clicking a pin opens the people's card (title + a few lines). When every card has been opened the pupil
// can go on. Nothing to get wrong: the point is to read and compare.
//
// runKart({ task, el, $, action }) with task = { prompt, pins: [{ id, name, lon, lat, card: { title, lines } }], done }
// Resolves { first: true, opened: [ids] }. Test hook: window.__solve opens every card and continues.
const CSS = `
.ukart svg { width: 100%; display: block; background: #cfe3ee; border-radius: 10px; }
.ukart .land { fill: #e8dfc4; stroke: #b8ab8c; stroke-width: 0.6; }
.ukart .pin { cursor: pointer; }
.ukart .pin circle { fill: #b8302a; stroke: #fff; stroke-width: 1.6; }
.ukart .pin.seen circle { fill: #3d8b5a; }
.ukart .pin text { font: 700 9.5px system-ui, sans-serif; fill: #1d2433; paint-order: stroke; stroke: #fffbe8; stroke-width: 3px; }
.ukart .card { margin-top: 8px; padding: 8px 11px; background: #fbf8ef; border: 2px solid #d8d0b8; border-radius: 10px; min-height: 92px; font-size: 13.5px; line-height: 1.35; }
.ukart .card h4 { margin: 0 0 4px; font-size: 14.5px; }
.ukart .card ul { margin: 0; padding-left: 18px; }
.ukart .count { font-size: 12.5px; color: #6a6250; margin-top: 4px; }
`;
const style = () => { if (!document.getElementById('ukart-css')) { const s = document.createElement('style'); s.id = 'ukart-css'; s.textContent = CSS; document.head.append(s); } };
const NS = 'http://www.w3.org/2000/svg';
const svgEl = (tag, attrs = {}, text) => { const e = document.createElementNS(NS, tag); for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v); if (text != null) e.textContent = text; return e; };
// lon/lat → x/y in a 600 × 300 box (lat 80 … −60)
const X = lon => (lon + 180) / 360 * 600, Y = lat => (80 - lat) / 140 * 300;
// Very rough continents (lon, lat), drawn as a stylised map
const LAND = [
  [[-165, 66], [-140, 70], [-95, 72], [-80, 63], [-64, 60], [-55, 50], [-70, 43], [-80, 31], [-81, 25], [-97, 27], [-97, 19], [-88, 16], [-83, 9], [-78, 8], [-92, 15], [-105, 20], [-112, 29], [-117, 32], [-124, 40], [-125, 49], [-135, 58], [-150, 60], [-165, 60]],
  [[-56, 80], [-20, 80], [-20, 72], [-42, 60], [-54, 66]],
  [[-80, 10], [-60, 10], [-50, 0], [-35, -6], [-40, -22], [-57, -36], [-68, -55], [-75, -45], [-71, -18], [-81, -4]],
  [[-10, 36], [-9, 44], [0, 49], [8, 54], [5, 59], [10, 63], [18, 70], [30, 71], [60, 70], [80, 73], [110, 76], [140, 72], [170, 68], [180, 66], [160, 58], [142, 52], [130, 42], [122, 31], [110, 20], [106, 10], [100, 2], [95, 16], [80, 7], [72, 20], [60, 25], [50, 29], [36, 36], [28, 41], [20, 39], [12, 44], [3, 42], [-5, 36]],
  [[-17, 21], [-10, 35], [10, 37], [32, 31], [43, 12], [51, 12], [40, -5], [40, -15], [33, -27], [20, -35], [12, -18], [9, 0], [-8, 5], [-17, 14]],
  [[114, -22], [130, -12], [142, -11], [153, -26], [150, -37], [140, -38], [115, -34]],
  [[129, 33], [135, 34], [140, 35], [142, 40], [145, 44], [142, 45.5], [140, 41.5], [135, 36], [130, 34.5]],
  [[172, -35], [178, -38], [174, -41.5], [168, -46.5], [166, -45], [172, -41]],
  [[-6, 50], [2, 51], [0, 54], [-3, 58.5], [-6, 56.5]],
];

export function runKart({ task, el, $, action }) {
  style();
  return new Promise(res => {
    $('text').textContent = task.prompt;
    const fb = $('feedback'), wrap = el('div', 'ukart');
    const svg = svgEl('svg', { viewBox: '0 0 600 300', role: 'img', 'aria-label': 'Verdenskart med urfolk' });
    for (const poly of LAND) svg.append(svgEl('polygon', { class: 'land', points: poly.map(([lo, la]) => `${X(lo).toFixed(1)},${Y(la).toFixed(1)}`).join(' ') }));
    const card = el('div', 'card'), count = el('div', 'count');
    card.append(el('h4', null, 'Klikk på en nål'), el('p', null, 'Nålene viser hvor seks urfolk bor.'));
    const seen = new Set(), pins = [];
    const open = p => {
      card.replaceChildren(el('h4', null, p.card.title));
      const ul = el('ul'); for (const l of p.card.lines) ul.append(el('li', null, l)); card.append(ul);
      seen.add(p.id); p.g.classList.add('seen');
      count.textContent = `${seen.size} av ${task.pins.length} kort lest`;
      if (seen.size === task.pins.length && !wrap.dataset.done) {
        wrap.dataset.done = '1'; fb.className = 'good'; fb.textContent = task.done;
        action('Fortsett ▸', () => { window.__solve = null; res({ first: true, opened: [...seen] }); });
      }
    };
    for (const p of task.pins) {
      const x = X(p.lon), y = Y(p.lat), g = svgEl('g', { class: 'pin', tabindex: 0 });
      const right = x < 470;
      g.append(svgEl('circle', { cx: x, cy: y, r: 5.5 }), svgEl('text', { x: right ? x + 8 : x - 8, y: y + 3.5, 'text-anchor': right ? 'start' : 'end' }, p.name));
      g.onclick = () => open({ ...p, g }); g.onkeydown = e => { if (e.key === 'Enter') open({ ...p, g }); };
      svg.append(g); pins.push({ ...p, g });
    }
    count.textContent = `0 av ${task.pins.length} kort lest`;
    wrap.append(svg, card, count);
    $('options').append(wrap);
    window.__solve = async () => {
      for (const p of pins) open(p);
      await new Promise(r => setTimeout(r, 30));
      $('actions').querySelector('button')?.click();
    };
  });
}
