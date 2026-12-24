// KRLE timeline (shared by several KRLE acts). Cards lie in a shuffled pile; the pupil clicks them oldest
// first, and each lands on the time axis with its year. A wrong click gets a hint, never a penalty beyond
// the score. Years before our era are negative numbers and are shown as «400 fvt».
//
// runTidslinje({ task, el, $, action }) with
//   task = { prompt, from, to, step,                   – the axis (years) and the distance between ticks
//            cards: [{ year, short, text, when? }],     – short: the label on the axis; text: the card;
//                                                        when: how the year is said (default from year)
//            wrong, done }                              – feedback for a wrong click, and when all are placed
// Resolves { first, mistakes }. Test hook: window.__solve places every card in order.
const CSS = `
.ktid svg { width: 100%; display: block; background: #f3efe4; border-radius: 10px; }
.ktid .pile { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; margin-top: 8px; }
.ktid .pile button { text-align: left; font: inherit; font-size: 13.5px; line-height: 1.3; padding: 6px 9px; background: #f4efe2; color: #2a2a22; border: 1px solid #d8d0b8; border-radius: 8px; cursor: pointer; }
.ktid .pile button.wrong { background: #f4c8c0; }
`;
const style = () => { if (!document.getElementById('ktid-css')) { const s = document.createElement('style'); s.id = 'ktid-css'; s.textContent = CSS; document.head.append(s); } };
const NS = 'http://www.w3.org/2000/svg';
const svgEl = (tag, attrs = {}, text) => { const e = document.createElementNS(NS, tag); for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v); if (text != null) e.textContent = text; return e; };
export const yearText = y => (y < 0 ? `${-y} fvt` : String(y));
const ROWS = [18, 100, 36, 116];

export function runTidslinje({ task, el, $, action }) {
  style();
  return new Promise(res => {
    $('text').textContent = task.prompt;
    const fb = $('feedback'), wrap = el('div', 'ktid');
    const svg = svgEl('svg', { viewBox: '0 0 600 124' });
    const X = y => 30 + (y - task.from) / (task.to - task.from) * 540;
    svg.append(svgEl('line', { x1: 20, y1: 62, x2: 584, y2: 62, stroke: '#3a3428', 'stroke-width': 2.5 }));
    const step = task.step ?? 500;
    for (let y = Math.ceil(task.from / step) * step; y <= task.to; y += step) {
      svg.append(svgEl('line', { x1: X(y), y1: 57, x2: X(y), y2: 67, stroke: '#3a3428', 'stroke-width': 1.5 }),
        svgEl('text', { x: X(y), y: 72, 'text-anchor': 'middle', 'font-size': 9, fill: '#6a6250', 'dominant-baseline': 'hanging' }, y === 0 ? 'år 1' : yearText(y)));
    }
    const sorted = [...task.cards].sort((a, b) => a.year - b.year);
    let next = 0, mistakes = 0;
    const pile = el('div', 'pile');
    const shuffled = [...task.cards].sort((a, b) => ((Math.abs(a.year) * 7 + 3) % 11) - ((Math.abs(b.year) * 7 + 3) % 11));
    const btns = shuffled.map(c => { const b = el('button', null, c.text); b.onclick = () => place(c, b); pile.append(b); return b; });
    function place(c, b) {
      if (c !== sorted[next]) { mistakes++; b.classList.add('wrong'); setTimeout(() => b.classList.remove('wrong'), 600); fb.className = 'bad'; fb.textContent = task.wrong; return; }
      const row = ROWS[next % 4], x = X(c.year);
      svg.append(svgEl('line', { x1: x, y1: 62, x2: x, y2: row < 62 ? row + 4 : row - 11, stroke: '#8a7a5a', 'stroke-width': 1 }),
        svgEl('circle', { cx: x, cy: 62, r: 5, fill: '#6a3a8a' }),
        svgEl('text', { x: Math.min(560, Math.max(40, x)), y: row, 'text-anchor': 'middle', 'font-size': 11.5, 'font-weight': 700, fill: '#1d2433' }, `${c.when ?? yearText(c.year)}: ${c.short}`));
      b.remove(); next++;
      fb.className = 'good'; fb.textContent = c.text;
      if (next === sorted.length) {
        fb.textContent = task.done;
        action('Fortsett ▸', () => { window.__solve = null; res({ first: mistakes === 0, mistakes }); });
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
