// KRLE 8, Akt III: the Jewish year as a wheel. Six holidays sit around a circle in the order they come in the
// year (autumn at the top, going clockwise); the pupil takes a card (what the holiday remembers and how it is
// kept) and puts it on the right holiday. Wrong placements get the hint, never a penalty beyond the score.
// runKalender({ task, el, $, action }) with task = { prompt, months: [8 labels round the wheel],
// holidays: [{ name, icon, card, a }] – a: the angle on the wheel in degrees (0 = top, clockwise) –, wrong, done }.
// Resolves { first, mistakes }. Test hook: window.__solve.
const CSS = `
.kkal svg { width: 100%; max-height: 300px; display: block; }
.kkal .cards { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; margin-top: 6px; }
.kkal .cards button { text-align: left; font: inherit; font-size: 13px; line-height: 1.3; padding: 6px 9px; background: #f4efe2; color: #2a2a22; border: 1px solid #d8d0b8; border-radius: 8px; cursor: pointer; }
.kkal .cards button.sel { outline: 3px solid #6a3a8a; }
.kkal .hol { cursor: pointer; }
`;
const style = () => { if (!document.getElementById('kkal-css')) { const s = document.createElement('style'); s.id = 'kkal-css'; s.textContent = CSS; document.head.append(s); } };
const NS = 'http://www.w3.org/2000/svg';
const S = (tag, attrs = {}, text) => { const e = document.createElementNS(NS, tag); for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v); if (text != null) e.textContent = text; return e; };

export function runKalender({ task, el, $, action }) {
  style();
  return new Promise(res => {
    $('text').textContent = task.prompt;
    const fb = $('feedback'), wrap = el('div', 'kkal');
    const svg = S('svg', { viewBox: '0 0 600 300' }), cx = 300, cy = 150, R = 118;
    svg.append(S('circle', { cx, cy, r: R + 22, fill: '#f3efe4', stroke: '#d8d0b8' }), S('circle', { cx, cy, r: R - 34, fill: '#fbf8ef', stroke: '#e0d8c4' }));
    task.months.forEach((m, i) => { const a = i / task.months.length * 2 * Math.PI; svg.append(S('text', { x: cx + Math.sin(a) * (R - 52), y: cy - Math.cos(a) * (R - 52) + 4, 'text-anchor': 'middle', 'font-size': 10, fill: '#8a826e' }, m)); });
    const pos = h => { const a = h.a * Math.PI / 180; return { x: cx + Math.sin(a) * R, y: cy - Math.cos(a) * R }; };
    const placed = new Set(); let sel = null, mistakes = 0;
    const labels = task.holidays.map((h, i) => {
      const p = pos(h), g = S('g', { class: 'hol' });
      g.append(S('circle', { cx: p.x, cy: p.y, r: 19, fill: '#fff', stroke: '#6a3a8a', 'stroke-width': 2 }), S('text', { x: p.x, y: p.y + 6, 'text-anchor': 'middle', 'font-size': 17 }, '?'));
      const side = Math.sin(h.a * Math.PI / 180) >= 0 ? 1 : -1;
      g.append(S('text', { x: p.x + side * 26, y: p.y + 4, 'text-anchor': side > 0 ? 'start' : 'end', 'font-size': 12.5, 'font-weight': 700, fill: '#1d2433' }, h.name));
      g.onclick = () => drop(i, g);
      svg.append(g); return g;
    });
    const cards = el('div', 'cards');
    const order = task.holidays.map((_, i) => i).sort((a, b) => ((a * 4 + 1) % 7) - ((b * 4 + 1) % 7));
    const btns = {};
    for (const i of order) { const b = el('button', null, task.holidays[i].card); b.onclick = () => { for (const x of Object.values(btns)) x.classList.remove('sel'); sel = i; b.classList.add('sel'); fb.textContent = ''; fb.className = ''; }; cards.append(b); btns[i] = b; }
    function drop(i, g) {
      if (sel == null || placed.has(i)) return;
      if (sel !== i) { mistakes++; fb.className = 'bad'; fb.textContent = task.wrong; return; }
      placed.add(i); g.children[1].textContent = task.holidays[i].icon; g.children[0].setAttribute('fill', '#eef2e4');
      btns[i].remove(); sel = null; fb.className = 'good'; fb.textContent = `${task.holidays[i].name}: ${task.holidays[i].card}`;
      if (placed.size === task.holidays.length) { fb.textContent = task.done; action('Fortsett ▸', () => { window.__solve = null; res({ first: mistakes === 0, mistakes }); }); }
    }
    wrap.append(svg, cards); $('options').append(wrap);
    window.__solve = async () => { for (let i = 0; i < task.holidays.length; i++) { btns[i].click(); labels[i].onclick(); } await new Promise(r => setTimeout(r, 30)); $('actions').querySelector('button')?.click(); };
  });
}
