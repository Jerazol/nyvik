// The scientists' timeline (naturfag 10, akt 3, q2): evidence cards in a shuffled pile; click them
// oldest first, and each lands on the time axis with its year. A wrong click gets a hint, never a
// penalty beyond the score. task = { prompt, from, to, cards: [{ id, year, short, who, text }], wrong, done }.
// Resolves { first }.
const CSS = `
.tid svg { width: 100%; display: block; background: #f3efe4; border-radius: 10px; }
.tid .pile { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; margin-top: 8px; }
.tid .pile button { text-align: left; font: inherit; font-size: 13px; line-height: 1.3; padding: 5px 9px; background: #f4efe2; color: #2a2a22; border: 1px solid #d8d0b8; border-radius: 8px; cursor: pointer; }
.tid .pile button b { display: block; font-size: 13.5px; }
.tid .pile button.wrong { background: #f4c8c0; }
`;
const style = () => { if (!document.getElementById('tid-css')) { const s = document.createElement('style'); s.id = 'tid-css'; s.textContent = CSS; document.head.append(s); } };
const NS = 'http://www.w3.org/2000/svg';
const svgEl = (tag, attrs = {}, text) => { const e = document.createElementNS(NS, tag); for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v); if (text != null) e.textContent = text; return e; };
const ROWS = [18, 96, 36, 112];

export function runTidslinje({ task, el, $, action }) {
  style();
  return new Promise(res => {
    $('text').textContent = task.prompt;
    const fb = $('feedback'), wrap = el('div', 'tid');
    const svg = svgEl('svg', { viewBox: '0 0 600 118' });
    const X = y => 24 + (y - task.from) / (task.to - task.from) * 552;
    svg.append(svgEl('line', { x1: 18, y1: 60, x2: 584, y2: 60, stroke: '#3a3428', 'stroke-width': 2.5 }));
    for (let y = task.from; y <= task.to; y += 50) {
      svg.append(svgEl('line', { x1: X(y), y1: 55, x2: X(y), y2: 65, stroke: '#3a3428', 'stroke-width': 1.5 }),
        svgEl('text', { x: X(y), y: 70, 'text-anchor': 'middle', 'font-size': 9, fill: '#6a6250', 'dominant-baseline': 'hanging' }, y));
    }
    const sorted = [...task.cards].sort((a, b) => a.year - b.year);
    let next = 0, mistakes = 0;
    const pile = el('div', 'pile');
    const shuffled = [...task.cards].sort((a, b) => ((a.year * 7) % 11) - ((b.year * 7) % 11));
    const btns = shuffled.map(c => {
      const b = el('button'); b.append(el('b', null, c.who), c.text);
      b.onclick = () => place(c, b);
      pile.append(b); return b;
    });
    function place(c, b) {
      if (c !== sorted[next]) { mistakes++; b.classList.add('wrong'); setTimeout(() => b.classList.remove('wrong'), 600); fb.className = 'bad'; fb.textContent = task.wrong; return; }
      const row = ROWS[next % 4], x = X(c.year);
      svg.append(svgEl('line', { x1: x, y1: 60, x2: x, y2: row < 60 ? row + 4 : row - 11, stroke: '#8a7a5a', 'stroke-width': 1 }),
        svgEl('circle', { cx: x, cy: 60, r: 5, fill: '#3a7a3a' }),
        svgEl('text', { x, y: row, 'text-anchor': 'middle', 'font-size': 11.5, 'font-weight': 700, fill: '#1d2433' }, `${c.year} ${c.short}`));
      b.remove(); next++;
      fb.className = 'good'; fb.textContent = `${c.year}: ${c.who} ${c.text}`;
      if (next === sorted.length) {
        fb.textContent = task.done;
        action('Fortsett ▸', () => { window.__solve = null; res({ first: mistakes === 0 }); });
      }
    }
    wrap.append(svg, pile);
    $('options').append(wrap);
    window.__solve = async () => {
      for (const c of sorted) btns[shuffled.indexOf(c)].click();
      await new Promise(r => setTimeout(r, 30));
      $('actions').querySelector('button')?.click();
    };
  });
}
