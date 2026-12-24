// Seismograms and the Earth's inside (naturfag 10, akt 1, q4 – Jordskjelvet).
//
// runSeismo: three seismometers recorded the same small earthquake. For each station the pupil clicks
// where the P-wave starts and where the S-wave starts on the seismogram; the time between them gives the
// distance (about 8 km per second). Then a circle is drawn round each station on the map, and the pupil
// clicks where the three circles meet: the epicentre.
// task = { prompt, stations: [{ name, x, y }] (km), epi: { x, y } (km), land: [[[x, y]…]…], labels: {…},
//          tips: { p, s, early, late }, map: prompt, miss, found }
//
// runLag: build the Earth's layers from the outside in (click them in order), then send earthquake
// waves through: P-waves pass the liquid outer core, S-waves stop there – so there is a shadow without
// S-waves on the far side. task = { prompt, layers: [{ name, depth, note }] (outside in), wrong, wave: {…} }
// Both resolve { first } (first = no wrong clicks).
const CSS = `
.seismo { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; align-items: start; }
.seismo svg { width: 100%; display: block; border-radius: 10px; }
.seismo .trace { cursor: crosshair; }
.seismo .info { font-size: 13px; grid-column: 1 / -1; min-height: 18px; }
.lag { display: grid; grid-template-columns: 1.3fr 1fr; gap: 10px; align-items: start; }
.lag svg { width: 100%; display: block; border-radius: 10px; background: #0e1626; }
.lag .cards { display: grid; gap: 6px; }
.lag .cards button, .lag .go { font: inherit; font-size: 14px; padding: 7px 10px; background: #e9e1c8; color: #2a2a22; border: 0; border-radius: 8px; cursor: pointer; text-align: left; }
.lag .cards button.right { background: #c8ecc0; } .lag .cards button.wrong { background: #f4c8c0; }
.lag .go { background: #f4d26a; text-align: center; }
@media (max-width: 700px) { .seismo, .lag { grid-template-columns: 1fr; } }
`;
const style = () => { if (!document.getElementById('seismo-css')) { const s = document.createElement('style'); s.id = 'seismo-css'; s.textContent = CSS; document.head.append(s); } };
const NS = 'http://www.w3.org/2000/svg';
const svgEl = (tag, attrs = {}, text) => { const e = document.createElementNS(NS, tag); for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v); if (text != null) e.textContent = text; return e; };
const anim = (ms, fn) => new Promise(res => { const t0 = performance.now(); const f = now => { const t = Math.min(1, (now - t0) / ms); fn(t); if (t < 1) requestAnimationFrame(f); else res(); }; requestAnimationFrame(f); });
const fmt = n => String(Math.round(n * 10) / 10).replace('.', ',');

const VP = 6.5, KM_PER_S = 8;                           // P-wave speed; distance ≈ 8 km per second of S – P
const T = 30, TX = t => 14 + t / T * 268;                 // seismogram: 0–30 s across the trace
// a seeded random wiggle so each station's seismogram looks the same every time
const rnd = seed => () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647 - 0.5; };

export function runSeismo({ task, el, $, action }) {
  style();
  return new Promise(res => {
    const fb = $('feedback'), L = task.labels;
    const say = (cls, t) => { fb.className = cls; fb.textContent = t; };
    const wrap = el('div', 'seismo');
    let mistakes = 0, si = 0, pick = 'p', done = false;
    const st = task.stations.map(s => {
      const d = Math.hypot(s.x - task.epi.x, s.y - task.epi.y), tp = d / VP, ts = tp + d / KM_PER_S;
      return { ...s, d, tp, ts, dt: d / KM_PER_S };
    });

    // ---- the map (km → px)
    const map = svgEl('svg', { viewBox: '0 0 300 200' });
    const P = (x, y) => [8 + x * 1.58, 8 + y * 1.58];
    map.append(svgEl('rect', { width: 300, height: 200, fill: '#5a8ab0' }));
    for (const poly of task.land) map.append(svgEl('polygon', { points: poly.map(([x, y]) => P(x, y).join(',')).join(' '), fill: '#c8c0a0', stroke: '#8a8064' }));
    const circles = svgEl('g'); map.append(circles);
    const stDots = st.map(s => {
      const [x, y] = P(s.x, s.y), g = svgEl('g');
      g.append(svgEl('rect', { x: x - 4, y: y - 4, width: 8, height: 8, fill: '#2a2a2e', stroke: '#fff' }), svgEl('text', { x: x > 200 ? x - 7 : x + 7, y: y + 4, 'text-anchor': x > 200 ? 'end' : 'start', 'font-size': 11, fill: '#1d2433', 'font-weight': 700 }, s.name));
      map.append(g); return g;
    });
    const scale = svgEl('g'); const [sx0, sy0] = P(4, 116), [sx1] = P(54, 116);
    scale.append(svgEl('line', { x1: sx0, y1: sy0, x2: sx1, y2: sy0, stroke: '#fff', 'stroke-width': 2 }), svgEl('text', { x: sx0, y: sy0 - 4, fill: '#fff', 'font-size': 10 }, '50 km'));
    map.append(scale);
    const mark = svgEl('g'); map.append(mark);

    // ---- the seismogram of the current station
    const trace = svgEl('svg', { viewBox: '0 0 300 130', class: 'trace' });
    const draw = () => {
      const s = st[si], r = rnd(17 + si * 31);
      trace.replaceChildren(svgEl('rect', { width: 300, height: 130, fill: '#fbf8ef' }));
      for (let t = 0; t <= T; t += 5) trace.append(svgEl('line', { x1: TX(t), y1: 14, x2: TX(t), y2: 106, stroke: '#e0d8c0' }), svgEl('text', { x: TX(t), y: 118, 'font-size': 9, 'text-anchor': 'middle', fill: '#5a5a4a' }, `${t} s`));
      trace.append(svgEl('text', { x: 8, y: 11, 'font-size': 10, fill: '#2a2a22', 'font-weight': 700 }, `${L.station}: ${s.name}`));
      const pts = [];
      for (let i = 0; i <= 560; i++) {
        const t = i / 560 * T;
        let a = r() * 1.2;
        if (t > s.tp) a += r() * 14 * Math.exp(-(t - s.tp) / 3) * Math.min(1, (t - s.tp) * 3);
        if (t > s.ts) a += r() * 70 * Math.exp(-(t - s.ts) / 4) * Math.min(1, (t - s.ts) * 2);
        pts.push(`${TX(t).toFixed(1)},${(60 + Math.max(-44, Math.min(44, a))).toFixed(1)}`);
      }
      trace.append(svgEl('polyline', { points: pts.join(' '), fill: 'none', stroke: '#1d2433', 'stroke-width': 0.9 }));
      if (pick === 's') trace.append(svgEl('line', { x1: TX(s.tp), y1: 14, x2: TX(s.tp), y2: 106, stroke: '#2a6ad8', 'stroke-width': 2 }), svgEl('text', { x: TX(s.tp) + 3, y: 24, fill: '#2a6ad8', 'font-size': 10, 'font-weight': 700 }, 'P'));
      $('text').textContent = pick === 'p' ? task.tips.p : task.tips.s;
    };
    trace.onclick = e => {
      if (done || pick === 'next' || pick === 'map') return;
      const b = trace.getBoundingClientRect(), x = (e.clientX - b.left) / b.width * 300, t = (x - 14) / 268 * T;
      clickAt(t);
    };
    function clickAt(t) {
      const s = st[si], want = pick === 'p' ? s.tp : s.ts;
      if (Math.abs(t - want) > 0.9) { mistakes++; return say('bad', t < want ? task.tips.early : task.tips.late); }
      if (pick === 'p') { pick = 's'; say('good', L.pFound); draw(); return; }
      pick = 'next';
      trace.append(svgEl('line', { x1: TX(s.ts), y1: 14, x2: TX(s.ts), y2: 106, stroke: '#d83a2a', 'stroke-width': 2 }), svgEl('text', { x: TX(s.ts) + 3, y: 24, fill: '#d83a2a', 'font-size': 10, 'font-weight': 700 }, 'S'));
      say('good', L.result.replace('{name}', s.name).replace('{dt}', fmt(s.dt)).replace('{km}', Math.round(s.d)));
      const [cx, cy] = P(s.x, s.y);
      const c = svgEl('circle', { cx, cy, r: 0, fill: 'none', stroke: '#d83a2a', 'stroke-width': 1.6, 'stroke-dasharray': '4 3' });
      circles.append(c);
      anim(900, k => c.setAttribute('r', s.d * 1.58 * k));
      stDots[si].querySelector('rect').setAttribute('fill', '#d83a2a');
      action(si < st.length - 1 ? L.next : L.toMap, () => {
        $('actions').replaceChildren(); say('', '');
        if (si < st.length - 1) { si++; pick = 'p'; draw(); }
        else { pick = 'map'; $('text').textContent = task.map; }
      });
    }
    map.onclick = e => {
      if (pick !== 'map' || done) return;
      const b = map.getBoundingClientRect(), x = ((e.clientX - b.left) / b.width * 300 - 8) / 1.58, y = ((e.clientY - b.top) / b.height * 200 - 8) / 1.58;
      guess(x, y);
    };
    function guess(x, y) {
      if (Math.hypot(x - task.epi.x, y - task.epi.y) > 9) { mistakes++; return say('bad', task.miss); }
      done = true;
      const [ex, ey] = P(task.epi.x, task.epi.y);
      mark.append(svgEl('text', { x: ex, y: ey + 7, 'text-anchor': 'middle', 'font-size': 22, fill: '#ffe04a', stroke: '#8a2a1a', 'stroke-width': 1 }, '★'),
        svgEl('text', { x: ex, y: ey + 22, 'text-anchor': 'middle', 'font-size': 11, 'font-weight': 700, fill: '#fff' }, L.epi));
      say('good', task.found);
      action('Fortsett ▸', () => { window.__solve = null; res({ first: mistakes === 0 }); });
    }
    wrap.append(map, trace);
    $('options').append(wrap);
    say('', task.prompt);
    draw();

    window.__solve = async () => {
      const wait = ms => new Promise(r => setTimeout(r, ms));
      for (let i = 0; i < st.length; i++) {
        clickAt(st[si].tp); await wait(30); clickAt(st[si].ts); await wait(30);
        $('actions').querySelector('button')?.click(); await wait(30);
      }
      guess(task.epi.x, task.epi.y); await wait(30);
      $('actions').querySelector('button')?.click();
    };
  });
}

export function runLag({ task, el, $, action }) {
  style();
  return new Promise(res => {
    const fb = $('feedback');
    const say = (cls, t) => { fb.className = cls; fb.textContent = t; };
    $('text').textContent = task.prompt;
    const wrap = el('div', 'lag'), side = el('div', 'cards');
    const svg = svgEl('svg', { viewBox: '0 0 300 234' });
    const C = { x: 104, y: 116 }, R = 86;            // left of centre: the layer labels need the right-hand side
    // outside in: crust (drawn a little thicker than it is), mantle, outer core, inner core
    const radii = [R, R - 3, R * 0.55, R * 0.19], fills = ['#8a6a4a', '#c85a2a', '#f0a030', '#f8e070'];
    svg.append(svgEl('circle', { cx: C.x, cy: C.y, r: R, fill: 'none', stroke: '#5a6a8a', 'stroke-dasharray': '3 3' }));
    const rings = svgEl('g'), labels = svgEl('g'), waves = svgEl('g');
    svg.append(rings, waves, labels);
    let next = 0, mistakes = 0;
    const order = task.layers.map((l, i) => i).sort(() => Math.random() - 0.5);
    for (const i of order) {
      const l = task.layers[i], b = el('button', null, l.name);
      b.dataset.i = i;
      b.onclick = () => {
        if (b.classList.contains('right')) return;
        if (i !== next) { mistakes++; b.classList.add('wrong'); setTimeout(() => b.classList.remove('wrong'), 600); return say('bad', task.wrong); }
        b.classList.add('right');
        rings.append(svgEl('circle', { cx: C.x, cy: C.y, r: radii[i], fill: fills[i] }));
        labels.append(svgEl('line', { x1: C.x, y1: C.y - radii[i] + 4, x2: 194, y2: 30 + i * 46, stroke: '#fff', 'stroke-width': 0.6 }),
          svgEl('text', { x: 196, y: 30 + i * 46, fill: '#fff', 'font-size': 10, 'font-weight': 700 }, l.name),
          svgEl('text', { x: 196, y: 42 + i * 46, fill: '#c8d0e0', 'font-size': 8.5 }, l.depth));
        say('good', l.note);
        next++;
        if (next === task.layers.length) setTimeout(wavesStep, 200);
      };
      side.append(b);
    }
    function wavesStep() {
      $('text').textContent = task.wave.prompt;
      const go = el('button', 'go', task.wave.button);
      side.append(go);
      go.onclick = async () => {
        go.disabled = true;
        const q = { x: C.x, y: C.y - R };                 // the earthquake, at the top
        const core = radii[2], rays = [];
        for (let k = -7; k <= 7; k++) {
          const a = Math.PI / 2 + k * 0.105;              // downward fan
          const dx = Math.cos(a), dy = Math.sin(a);
          // where the straight ray leaves the Earth again, and whether it meets the outer core
          const ox = q.x - C.x, oy = q.y - C.y, bq = ox * dx + oy * dy;
          const out = -2 * bq, miss = Math.abs(ox * dy - oy * dx);
          const hitCore = miss < core, tCore = hitCore ? -bq - Math.sqrt(core * core - miss * miss) : null;
          for (const [kind, col] of [['P', '#6ab0ff'], ['S', '#ff6a5a']]) {
            const end = kind === 'S' && hitCore ? tCore : out;
            const ln = svgEl('line', { x1: q.x, y1: q.y, x2: q.x, y2: q.y, stroke: col, 'stroke-width': kind === 'P' ? 1.2 : 1.6, opacity: 0.9 });
            if (kind === 'S') ln.setAttribute('stroke-dasharray', '3 2');
            waves.append(ln); rays.push({ ln, dx, dy, end });
          }
        }
        waves.append(svgEl('text', { x: q.x, y: q.y - 4, 'text-anchor': 'middle', 'font-size': 14, fill: '#ffe04a' }, '✸'));
        await anim(2200, t => rays.forEach(r => { const l = Math.min(r.end, t * 2 * R); r.ln.setAttribute('x2', q.x + r.dx * l); r.ln.setAttribute('y2', q.y + r.dy * l); }));
        // the S-wave shadow on the far side
        const a0 = Math.PI / 2 - 1.2, a1 = Math.PI / 2 + 1.2;
        waves.append(svgEl('path', { d: `M${C.x + Math.cos(a0) * (R + 6)} ${C.y + Math.sin(a0) * (R + 6)} A${R + 6} ${R + 6} 0 0 1 ${C.x + Math.cos(a1) * (R + 6)} ${C.y + Math.sin(a1) * (R + 6)}`, fill: 'none', stroke: '#ff6a5a', 'stroke-width': 4, opacity: 0.8 }),
          svgEl('text', { x: C.x, y: C.y + R + 20, 'text-anchor': 'middle', 'font-size': 10, fill: '#ffb0a0', 'font-weight': 700 }, task.wave.shadow));
        svg.append(svgEl('text', { x: 6, y: 14, 'font-size': 10, fill: '#6ab0ff', 'font-weight': 700 }, task.wave.pLabel), svgEl('text', { x: 6, y: 27, 'font-size': 10, fill: '#ff6a5a', 'font-weight': 700 }, task.wave.sLabel));
        say('good', task.wave.done);
        action('Fortsett ▸', () => { window.__solve = null; res({ first: mistakes === 0 }); });
      };
    }
    wrap.append(svg, side);
    $('options').append(wrap);
    window.__solve = async () => {
      const wait = ms => new Promise(r => setTimeout(r, ms));
      for (let i = 0; i < task.layers.length; i++) { side.querySelector(`button[data-i="${i}"]`).click(); await wait(30); }
      await wait(300); side.querySelector('.go')?.click();
      for (let i = 0; i < 60 && !$('actions').querySelector('button'); i++) await wait(100);
      $('actions').querySelector('button')?.click();
    };
  });
}
