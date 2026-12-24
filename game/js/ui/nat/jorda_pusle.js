// Wegener's puzzle (naturfag 10, akt 1, q5 – Puslespillet).
//
// runWegener: 1. drag South America across the ocean until its coast fits Africa's (the two coasts are
// drawn from one shared line, so they fit exactly); 2. for each kind of evidence shown on Africa
// (fossils of Mesosaurus and Glossopteris, the same rock types, glacial scratches) click the spot on
// South America where the same thing is found – with the continents together, the finds line up.
// task = { fit: prompt, fitted, evidence: [{ icon, name, fact }], match: prompt ('{name}'), wrong, done }
//
// runTidslinje: put events in time order by clicking them from the oldest to the newest.
// task = { prompt, items: [text…] (in the right order), wrong, done }
// Both resolve { first } (first = no wrong clicks).
const CSS = `
.pusle svg { width: 100%; max-width: 520px; display: block; margin: 0 auto; border-radius: 10px; touch-action: none; }
.pusle .fact { font-size: 13px; min-height: 34px; margin-top: 4px; }
.tidslinje { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.tidslinje .pool, .tidslinje .line { display: grid; gap: 6px; align-content: start; }
.tidslinje .pool button { text-align: left; font: inherit; font-size: 13px; padding: 7px 10px; background: #f4efe2; color: #2a2a22; border: 1px solid #d8d0b8; border-radius: 8px; cursor: pointer; }
.tidslinje .pool button.wrong { background: #f4c8c0; }
.tidslinje .line div { font-size: 13px; padding: 6px 10px; background: #c8ecc0; color: #1d2433; border-radius: 8px; border-left: 4px solid #2a7a2a; }
.tidslinje .line div.empty { background: transparent; border: 1px dashed #8a8a7a; color: #8a8a7a; }
@media (max-width: 700px) { .tidslinje { grid-template-columns: 1fr; } }
`;
const style = () => { if (!document.getElementById('pusle-css')) { const s = document.createElement('style'); s.id = 'pusle-css'; s.textContent = CSS; document.head.append(s); } };
const NS = 'http://www.w3.org/2000/svg';
const svgEl = (tag, attrs = {}, text) => { const e = document.createElementNS(NS, tag); for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v); if (text != null) e.textContent = text; return e; };

// the shared coast (Africa's west coast = South America's east coast when they fit), north to south
const SEAM = [[112, 30], [104, 44], [106, 58], [122, 66], [134, 70], [138, 84], [140, 104], [146, 128], [152, 150], [160, 170]];
const AFRICA = [...SEAM, [180, 152], [198, 122], [210, 94], [228, 70], [212, 62], [200, 40], [176, 24], [140, 20]];
const SOUTH_AMERICA = [...SEAM.slice(2), [150, 192], [138, 196], [124, 168], [102, 136], [84, 104], [76, 82], [82, 64], [94, 56]];
// where the evidence is found: points on the shared coast, north to south (same place on both sides)
const SPOTS = [[137, 80], [142, 112], [149, 138], [156, 160]];
const START = { x: -62, y: 6 };

export function runWegener({ task, el, $, action }) {
  style();
  return new Promise(res => {
    const fb = $('feedback');
    const say = (cls, t) => { fb.className = cls; fb.textContent = t; };
    const wrap = el('div', 'pusle'), fact = el('div', 'fact');
    const svg = svgEl('svg', { viewBox: '0 0 300 210' });
    svg.append(svgEl('rect', { width: 300, height: 210, fill: '#4a7aa8' }));
    const pts = list => list.map(p => p.join(',')).join(' ');
    svg.append(svgEl('polygon', { points: pts(AFRICA), fill: '#c8a868', stroke: '#6a5a3a', 'stroke-width': 1 }),
      svgEl('text', { x: 176, y: 100, 'font-size': 12, 'font-weight': 700, fill: '#4a3a20', 'text-anchor': 'middle' }, task.names[1]));
    const sa = svgEl('g', { style: 'cursor: grab' });
    sa.append(svgEl('polygon', { points: pts(SOUTH_AMERICA), fill: '#a8c070', stroke: '#4a5a2a', 'stroke-width': 1 }),
      svgEl('text', { x: 108, y: 120, 'font-size': 11, 'font-weight': 700, fill: '#2a3a1a', 'text-anchor': 'middle' }, task.names[0]));
    svg.append(sa);
    const marks = svgEl('g'); svg.append(marks);
    let off = { ...START }, fitted = false, mistakes = 0, round = 0;
    const place = () => sa.setAttribute('transform', `translate(${off.x} ${off.y})`);
    place();

    // ---- 1. drag South America
    $('text').textContent = task.fit;
    let drag = null;
    const toSvg = e => { const b = svg.getBoundingClientRect(); return { x: (e.clientX - b.left) / b.width * 300, y: (e.clientY - b.top) / b.height * 210 }; };
    sa.addEventListener('pointerdown', e => { if (fitted) return; drag = { p: toSvg(e), o: { ...off } }; sa.setPointerCapture(e.pointerId); });
    sa.addEventListener('pointermove', e => { if (!drag) return; const p = toSvg(e); off = { x: drag.o.x + p.x - drag.p.x, y: drag.o.y + p.y - drag.p.y }; place(); });
    const drop = () => { if (!drag) return; drag = null; if (Math.hypot(off.x, off.y) < 12) snap(); };
    sa.addEventListener('pointerup', drop); sa.addEventListener('pointercancel', drop);
    function snap() {
      fitted = true; off = { x: 0, y: 0 }; place(); sa.style.cursor = 'default';
      say('good', task.fitted);
      action('Sjå på bevisa ▸', () => { $('actions').replaceChildren(); say('', ''); evidence(); });
    }

    // ---- 2. evidence: the find on Africa, four places on South America
    function evidence() {
      const ev = task.evidence[round];
      $('text').textContent = task.match.replace('{name}', ev.name);
      marks.querySelectorAll('.cand, .afr').forEach(n => n.remove());
      const [ax, ay] = SPOTS[round];
      const a = svgEl('g', { class: 'afr' });
      a.append(svgEl('circle', { cx: ax + 9, cy: ay, r: 7, fill: '#fff8e0', stroke: '#8a2a1a', 'stroke-width': 1.5 }), svgEl('text', { x: ax + 9, y: ay + 4, 'font-size': 10, 'text-anchor': 'middle' }, ev.icon));
      marks.append(a);
      SPOTS.forEach(([x, y], i) => {
        if (i < round) return;
        const c = svgEl('g', { class: 'cand', style: 'cursor: pointer' });
        c.append(svgEl('circle', { cx: x - 9, cy: y, r: 7, fill: '#e8e8e0', stroke: '#2a2a22', 'stroke-width': 1 }), svgEl('text', { x: x - 9, y: y + 4, 'font-size': 10, 'text-anchor': 'middle', fill: '#2a2a22' }, '?'));
        c.onclick = () => choose(i, c);
        c.dataset.i = i;
        marks.append(c);
      });
    }
    function choose(i, c) {
      const ev = task.evidence[round];
      if (i !== round) { mistakes++; c.querySelector('circle').setAttribute('fill', '#f4c8c0'); return say('bad', task.wrong); }
      const [x, y] = SPOTS[round];
      marks.querySelectorAll('.cand, .afr').forEach(n => n.remove());
      for (const sx of [x - 9, x + 9]) marks.append(svgEl('circle', { cx: sx, cy: y, r: 7, fill: '#fff8e0', stroke: '#2a7a2a', 'stroke-width': 1.5 }), svgEl('text', { x: sx, y: y + 4, 'font-size': 10, 'text-anchor': 'middle' }, ev.icon));
      fact.textContent = `${ev.icon} ${ev.name}: ${ev.fact}`;
      say('good', '');
      round++;
      if (round < task.evidence.length) action('Neste bevis ▸', () => { $('actions').replaceChildren(); evidence(); });
      else { say('good', task.done); action('Fortsett ▸', () => { window.__solve = null; res({ first: mistakes === 0 }); }); }
    }
    wrap.append(svg, fact);
    $('options').append(wrap);

    window.__solve = async () => {
      const wait = ms => new Promise(r => setTimeout(r, ms));
      if (!fitted) snap();
      await wait(30); $('actions').querySelector('button')?.click();
      while (round < task.evidence.length) {
        await wait(30);
        const c = marks.querySelector(`.cand[data-i="${round}"]`); choose(round, c);
        await wait(30); $('actions').querySelector('button')?.click();
      }
    };
  });
}

export function runTidslinje({ task, el, $, action }) {
  style();
  return new Promise(res => {
    const fb = $('feedback');
    const say = (cls, t) => { fb.className = cls; fb.textContent = t; };
    $('text').textContent = task.prompt;
    const wrap = el('div', 'tidslinje'), pool = el('div', 'pool'), line = el('div', 'line');
    let next = 0, mistakes = 0;
    const slots = task.items.map(() => el('div', 'empty', '…'));
    line.append(...slots);
    const order = task.items.map((t, i) => i).sort(() => Math.random() - 0.5);
    for (const i of order) {
      const b = el('button', null, task.items[i]);
      b.dataset.i = i;
      b.onclick = () => {
        if (i !== next) { mistakes++; b.classList.add('wrong'); setTimeout(() => b.classList.remove('wrong'), 600); return say('bad', task.wrong); }
        slots[next].className = ''; slots[next].textContent = task.items[i];
        b.remove(); next++; say('', '');
        if (next === task.items.length) { say('good', task.done); action('Fortsett ▸', () => { window.__solve = null; res({ first: mistakes === 0 }); }); }
      };
      pool.append(b);
    }
    wrap.append(pool, line);
    $('options').append(wrap);
    window.__solve = async () => {
      const wait = ms => new Promise(r => setTimeout(r, ms));
      for (let i = 0; i < task.items.length; i++) { pool.querySelector(`button[data-i="${i}"]`).click(); await wait(30); }
      await wait(30); $('actions').querySelector('button')?.click();
    };
  });
}
