// Counting species in a 1 × 1 m square (naturfag 8, akt 1, q6). The square is seen from above with
// every individual drawn as an icon. Click an organism: a new species goes into the list, and all
// individuals of it light up; a species already found is not counted again (we count species, not
// individuals). When every species in the square is found, the result goes into a comparison table
// with the squares already done.
// task = { prompt, again, done, colSpecies, colIndividuals, squares: { id: { name, ground, items: [{ sp, icon, n }] } } },
// square = the current id, filled = ids already done. Resolves { first } (always true: nothing can go wrong).
const CSS = `
.arter { display: grid; grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr); gap: 10px; align-items: start; }
.arter svg { width: 100%; display: block; border-radius: 8px; border: 3px solid #f4f2ea; }
.arter .org { cursor: pointer; font-size: 22px; }
.arter .org.found { opacity: .55; }
.arter ul { margin: 0; padding-left: 18px; font-size: 14px; }
.arter table { width: 100%; border-collapse: collapse; font-size: 13px; background: #fbf8ef; color: #2a2a22; margin-top: 8px; }
.arter th, .arter td { border: 1px solid #d8d0b8; padding: 3px 6px; text-align: left; }
.arter th { background: #e9e1c8; } .arter tr.now td { background: #fff4c8; }
@media (max-width: 700px) { .arter { grid-template-columns: 1fr; } }
`;
const style = () => { if (!document.getElementById('arter-css')) { const s = document.createElement('style'); s.id = 'arter-css'; s.textContent = CSS; document.head.append(s); } };
const NS = 'http://www.w3.org/2000/svg';
const svgEl = (tag, attrs = {}, text) => { const e = document.createElementNS(NS, tag); for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v); if (text != null) e.textContent = text; return e; };

export function runArter({ task, square, filled = [], el, $, action }) {
  style();
  return new Promise(res => {
    const sq = task.squares[square];
    $('text').textContent = task.prompt;
    const fb = $('feedback'), wrap = el('div', 'arter');
    const svg = svgEl('svg', { viewBox: '0 0 300 300' });
    svg.append(svgEl('rect', { width: 300, height: 300, fill: sq.ground }));
    let seed = square.length * 977 + 13;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
    for (let i = 0; i < 60; i++) svg.append(svgEl('circle', { cx: rnd() * 300, cy: rnd() * 300, r: 2 + rnd() * 5, fill: '#000', opacity: 0.06 }));
    const found = new Set(), icons = {};
    const list = el('ul'), side = el('div');
    // place every individual without too much overlap
    const placed = [];
    for (const it of sq.items) {
      icons[it.sp] = [];
      for (let k = 0; k < it.n; k++) {
        let x, y, tries = 0;
        do { x = 20 + rnd() * 260; y = 30 + rnd() * 255; } while (tries++ < 40 && placed.some(([px, py]) => Math.hypot(px - x, py - y) < 30));
        placed.push([x, y]);
        const t = svgEl('text', { class: 'org', x, y, 'text-anchor': 'middle' }, it.icon);
        t.append(svgEl('title', {}, it.sp));
        t.onclick = () => pick(it);
        svg.append(t); icons[it.sp].push(t);
      }
    }
    const total = sq.items.reduce((a, it) => a + it.n, 0);
    function table() {
      const tb = el('table'), hr = el('tr');
      hr.append(el('th', null, ''), el('th', null, task.colSpecies), el('th', null, task.colIndividuals));
      tb.append(hr);
      for (const [id, s] of Object.entries(task.squares)) {
        if (id !== square && !filled.includes(id)) continue;
        const tr = el('tr', id === square ? 'now' : null);
        tr.append(el('td', null, s.name), el('td', null, id === square ? `${found.size}` : `${s.items.length}`), el('td', null, `${s.items.reduce((a, it) => a + it.n, 0)}`));
        tb.append(tr);
      }
      return tb;
    }
    let tb = table();
    function pick(it) {
      if (found.has(it.sp)) { fb.className = ''; fb.textContent = task.again.replace('{sp}', it.sp); return; }
      found.add(it.sp);
      icons[it.sp].forEach(t => t.classList.add('found'));
      list.append(el('li', null, `${it.icon} ${it.sp} (${it.n})`));
      const ntb = table(); tb.replaceWith(ntb); tb = ntb;
      fb.className = 'good'; fb.textContent = `${it.sp} – ${found.size} ${found.size === 1 ? 'art' : 'arter'}`;
      if (found.size === sq.items.length) {
        fb.textContent = task.done.replace('{n}', found.size).replace('{i}', total);
        action('Fortsett ▸', () => { window.__solve = null; res({ first: true, species: found.size }); });
      }
    }
    side.append(el('b', null, sq.name), list, tb);
    wrap.append(svg, side);
    $('options').append(wrap);
    window.__solve = () => { for (const it of sq.items) pick(it); setTimeout(() => $('actions').querySelector('button')?.click(), 50); };
  });
}
