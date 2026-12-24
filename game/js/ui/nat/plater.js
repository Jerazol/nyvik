// Plate boundaries (naturfag 10, akt 1, q6 – Platene).
//  1. Simulator: four buttons push two plates apart, together (ocean against continent, or continent
//     against continent) or past each other; a cross-section (top view for the last) shows what happens:
//     a ridge with new sea floor and volcanoes; a trench, a sinking plate and volcanic mountains; a high
//     mountain range; earthquakes along a fault. All four must be tried.
//  2. Map: for each real place, pick the kind of boundary; the place is marked on a simple world map.
// task = { prompt, modes: [{ id: 'fra'|'hav'|'kont'|'forbi', button, result }], map: prompt ('{place}'),
//          places: [{ name, lon, lat, mode }], wrong, done, topView }
// Resolves { first } (first = no wrong answers on the map).
const CSS = `
.plater { display: grid; gap: 6px; }
.plater svg { width: 100%; max-width: 520px; display: block; margin: 0 auto; border-radius: 10px; }
.plater .modes { display: flex; flex-wrap: wrap; gap: 6px; justify-content: center; }
.plater .modes button { font: inherit; font-size: 13px; padding: 6px 10px; background: #e9e1c8; color: #2a2a22; border: 0; border-radius: 8px; cursor: pointer; }
.plater .modes button.tried { background: #c8ecc0; }
.plater .modes button.wrong { background: #f4c8c0; }
.plater .modes button:disabled { opacity: .5; cursor: default; }
`;
const style = () => { if (!document.getElementById('plater-css')) { const s = document.createElement('style'); s.id = 'plater-css'; s.textContent = CSS; document.head.append(s); } };
const NS = 'http://www.w3.org/2000/svg';
const svgEl = (tag, attrs = {}, text) => { const e = document.createElementNS(NS, tag); for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v); if (text != null) e.textContent = text; return e; };
const anim = (ms, fn) => new Promise(res => { const t0 = performance.now(); const f = now => { const t = Math.min(1, (now - t0) / ms); fn(t); if (t < 1) requestAnimationFrame(f); else res(); }; requestAnimationFrame(f); });
const poly = (pts, fill, extra = {}) => svgEl('polygon', { points: pts.map(p => p.map(v => v.toFixed(1)).join(',')).join(' '), fill, ...extra });
const star = (x, y) => svgEl('text', { x, y, 'font-size': 13, 'text-anchor': 'middle', fill: '#ffe04a', stroke: '#8a2a1a', 'stroke-width': 0.6 }, '✸');
const volcano = (x, y, h = 12) => { const g = svgEl('g'); g.append(poly([[x - h * 0.8, y], [x + h * 0.8, y], [x + 2, y - h], [x - 2, y - h]], '#6a4a3a'), svgEl('circle', { cx: x, cy: y - h - 2, r: 2.6, fill: '#ff5a2a' }), svgEl('circle', { cx: x + 3, cy: y - h - 9, r: 4, fill: '#9a9a9a', opacity: 0.7 })); return g; };
const C = { sky: '#cfe4f4', sea: '#5a8ab0', ocean: '#3a4a5a', cont: '#b89a6a', mantle: '#d8703a', magma: '#ff5a2a', mount: '#8a7a5a' };

// one frame of a mode at time t (0–1)
function scene(g, mode, t, topView) {
  g.replaceChildren(svgEl('rect', { width: 300, height: 200, fill: C.sky }));
  if (mode === 'forbi') {                         // seen from above: two blocks slide past each other
    const s = 30 * t;
    g.append(svgEl('rect', { y: 0, width: 300, height: 100, fill: '#b8b08a' }), svgEl('rect', { y: 100, width: 300, height: 100, fill: '#a8a07a' }));
    g.append(svgEl('rect', { x: 140 + s, y: 0, width: 14, height: 100, fill: '#4a4a4a' }), svgEl('rect', { x: 140 - s, y: 100, width: 14, height: 100, fill: '#4a4a4a' }));
    g.append(svgEl('line', { x1: 0, y1: 100, x2: 300, y2: 100, stroke: '#c82a1a', 'stroke-width': 2.5, 'stroke-dasharray': '6 4' }));
    g.append(svgEl('text', { x: 40, y: 60, 'font-size': 20, fill: '#2a2a22' }, '→'), svgEl('text', { x: 240, y: 150, 'font-size': 20, fill: '#2a2a22' }, '←'));
    g.append(svgEl('text', { x: 8, y: 194, 'font-size': 10, fill: '#2a2a22' }, topView));
    if (t > 0.3) for (const x of [70, 150, 230]) g.append(star(x + Math.sin(t * 40 + x) * 3, 104));
    return;
  }
  g.append(svgEl('rect', { y: 100, width: 300, height: 100, fill: C.mantle }));
  if (mode === 'fra') {                           // two ocean plates move apart: a ridge
    const gap = 6 + 36 * t;
    g.append(svgEl('rect', { y: 52, width: 300, height: 26, fill: C.sea }));
    g.append(poly([[0, 78], [150 - gap / 2, 78 - 6 * t], [150 - gap / 2, 100], [0, 100]], C.ocean), poly([[300, 78], [150 + gap / 2, 78 - 6 * t], [150 + gap / 2, 100], [300, 100]], C.ocean));
    g.append(poly([[150 - gap / 2, 100], [150 - gap / 2, 78 - 6 * t], [150, 70 - 10 * t], [150 + gap / 2, 78 - 6 * t], [150 + gap / 2, 100]], C.magma));
    for (const s of [-1, 1]) g.append(svgEl('path', { d: `M${150 + s * 20} 190 Q${150 + s * 10} 120 ${150 + s * 60} 110`, fill: 'none', stroke: '#8a2a0a', 'stroke-width': 1.5, 'marker-end': '' }));
    g.append(svgEl('text', { x: 60, y: 46, 'font-size': 20, fill: '#1d2433' }, '←'), svgEl('text', { x: 222, y: 46, 'font-size': 20, fill: '#1d2433' }, '→'));
    if (t > 0.5) g.append(volcano(150, 70 - 10 * t, 8));
  } else if (mode === 'hav') {                    // ocean plate dives under a continent: trench, volcanic mountains
    const x0 = 150, L = 30 + 70 * t, a = 0.6;
    g.append(svgEl('rect', { y: 52, width: x0 + 4, height: 28, fill: C.sea }));
    g.append(poly([[0, 80], [x0, 82], [x0 + Math.cos(a) * L, 82 + Math.sin(a) * L], [x0 + Math.cos(a) * L - 8, 94 + Math.sin(a) * L], [x0 - 8, 94], [0, 94]], C.ocean));
    g.append(poly([[x0 + 4, 66], [300, 66], [300, 104], [x0 + 26, 104]], C.cont));
    const h = 8 + 28 * t;
    g.append(poly([[x0 + 30, 66], [x0 + 62, 66 - h], [x0 + 96, 66]], C.mount));
    g.append(svgEl('rect', { x: x0 - 4, y: 78, width: 8, height: 8, fill: '#1a2a3a' }));
    g.append(svgEl('text', { x: 70, y: 46, 'font-size': 20, fill: '#1d2433' }, '→'), svgEl('text', { x: 240, y: 46, 'font-size': 20, fill: '#1d2433' }, '←'));
    if (t > 0.5) g.append(volcano(x0 + 62, 66 - h + 2, 7));
    if (t > 0.35) for (let i = 1; i <= 3; i++) g.append(star(x0 + Math.cos(a) * L * i / 3.5, 90 + Math.sin(a) * L * i / 3.5));
  } else {                                        // two continents collide: a high mountain range
    const h = 6 + 70 * t, w = 30 + 30 * t;
    g.append(poly([[0, 66], [150 - w, 66], [150, 66 - h], [150 + w, 66], [300, 66], [300, 104], [150 + w * 0.6, 104], [150, 104 + 26 * t], [150 - w * 0.6, 104], [0, 104]], C.cont));
    g.append(poly([[150 - w * 0.7, 66 - h * 0.3], [150, 66 - h], [150 + w * 0.7, 66 - h * 0.3]], C.mount));
    g.append(poly([[150 - 8, 66 - h + 8], [150, 66 - h], [150 + 8, 66 - h + 8]], '#f4f8fc'));
    g.append(svgEl('text', { x: 40, y: 46, 'font-size': 20, fill: '#1d2433' }, '→'), svgEl('text', { x: 244, y: 46, 'font-size': 20, fill: '#1d2433' }, '←'));
    if (t > 0.35) for (const [x, y] of [[130, 92], [168, 86], [150, 110]]) g.append(star(x, y));
  }
}

// a very simple world map (longitude/latitude → px)
const W = (lon, lat) => [(lon + 180) / 360 * 300, (90 - lat) / 180 * 150];
const LAND = [
  [[-165, 65], [-140, 70], [-100, 72], [-70, 62], [-55, 50], [-80, 30], [-97, 18], [-105, 22], [-124, 40], [-125, 50], [-150, 60]],
  [[-80, 10], [-60, 8], [-35, -6], [-40, -22], [-55, -35], [-68, -55], [-74, -40], [-72, -18], [-81, -4]],
  [[-17, 21], [-6, 35], [10, 37], [32, 31], [43, 12], [51, 11], [40, -15], [32, -30], [20, -35], [12, -10], [8, 4], [-8, 5]],
  [[-10, 37], [-9, 44], [-2, 49], [8, 58], [25, 70], [60, 72], [100, 76], [140, 72], [175, 66], [160, 58], [140, 45], [122, 30], [108, 18], [100, 8], [80, 8], [72, 20], [57, 24], [45, 30], [36, 36], [27, 40], [12, 44]],
  [[114, -22], [130, -12], [145, -14], [153, -26], [147, -38], [135, -34], [115, -34]],
  [[-55, 60], [-22, 70], [-20, 80], [-60, 82], [-72, 76]],
  [[-24, 64], [-14, 63], [-13, 66], [-22, 66.5]],
];

export function runPlater({ task, el, $, action }) {
  style();
  return new Promise(res => {
    const fb = $('feedback');
    const say = (cls, t) => { fb.className = cls; fb.textContent = t; };
    $('text').textContent = task.prompt;
    const wrap = el('div', 'plater');
    const svg = svgEl('svg', { viewBox: '0 0 300 200' }), g = svgEl('g');
    svg.append(g);
    const modes = el('div', 'modes');
    const tried = new Set();
    let busy = false, mistakes = 0;
    scene(g, 'fra', 0, task.topView);
    for (const m of task.modes) {
      const b = el('button', null, m.button);
      b.dataset.id = m.id;
      b.onclick = async () => {
        if (busy) return; busy = true; say('', '');
        [...modes.children].forEach(x => { x.disabled = true; });
        await anim(1800, t => scene(g, m.id, t, task.topView));
        tried.add(m.id); b.classList.add('tried');
        say('good', m.result);
        [...modes.children].forEach(x => { x.disabled = false; });
        busy = false;
        if (tried.size === task.modes.length && !mapOn) action('Til kartet ▸', () => { $('actions').replaceChildren(); say('', ''); toMap(); });
      };
      modes.append(b);
    }
    wrap.append(svg, modes);
    $('options').append(wrap);

    // ---- the map
    let mapOn = false, pi = 0;
    const map = svgEl('svg', { viewBox: '0 0 300 150' });
    const marks = svgEl('g');
    function toMap() {
      mapOn = true;
      map.append(svgEl('rect', { width: 300, height: 150, fill: '#5a8ab0' }));
      for (const L of LAND) map.append(poly(L.map(([lo, la]) => W(lo, la)), '#c8b888', { stroke: '#8a7a5a', 'stroke-width': 0.6 }));
      map.append(marks);
      svg.replaceWith(map);
      for (const b of modes.children) { b.classList.remove('tried'); b.onclick = () => pickMode(b.dataset.id, b); }
      ask();
    }
    function ask() {
      const p = task.places[pi], [x, y] = W(p.lon, p.lat);
      marks.querySelectorAll('.now').forEach(n => n.remove());
      const ring = svgEl('circle', { cx: x, cy: y, r: 6, fill: 'none', stroke: '#ffe04a', 'stroke-width': 2, class: 'now' });
      marks.append(ring);
      $('text').textContent = task.map.replace('{place}', p.name);
    }
    function pickMode(id, b) {
      if (pi >= task.places.length) return;
      const p = task.places[pi];
      if (id !== p.mode) { mistakes++; b.classList.add('wrong'); setTimeout(() => b.classList.remove('wrong'), 600); return say('bad', `${task.wrong} ${p.hint}`); }
      const [x, y] = W(p.lon, p.lat);
      marks.querySelectorAll('.now').forEach(n => n.remove());
      marks.append(svgEl('circle', { cx: x, cy: y, r: 3.5, fill: '#d83a2a', stroke: '#fff', 'stroke-width': 1 }),
        svgEl('text', { x: x + (x > 200 ? -6 : 6), y: y + (p.dy ?? 4), 'font-size': 9, 'font-weight': 700, fill: '#1d2433', 'text-anchor': x > 200 ? 'end' : 'start' }, p.name));
      say('good', p.right);
      pi++;
      if (pi < task.places.length) ask();
      else { $('text').textContent = task.done; [...modes.children].forEach(x => { x.disabled = true; }); action('Fortsett ▸', () => { window.__solve = null; res({ first: mistakes === 0 }); }); }
    }

    window.__solve = async () => {
      const wait = ms => new Promise(r => setTimeout(r, ms));
      for (const b of [...modes.children]) { if (!tried.has(b.dataset.id)) { b.click(); await wait(50); while (busy) await wait(100); } }
      await wait(50); $('actions').querySelector('button')?.click(); await wait(50);
      while (pi < task.places.length) { const id = task.places[pi].mode; pickMode(id, modes.querySelector(`button[data-id="${id}"]`)); await wait(30); }
      await wait(30); $('actions').querySelector('button')?.click();
    };
  });
}
