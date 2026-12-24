// KRLE 8, akt II: a two-circle sorter (arv / miljø / begge). Tap a card, then the region it belongs in:
// the left circle, the right circle, or the overlap. A wrong region gives the card's explanation as a
// hint and the card stays in the pile; a right one places it on the board with its explanation.
//
// runVenn2({ task, el, $, action }) with
//   task = { prompt, labels: { arv, miljo }, cards: [{ id, text, at: 'arv' | 'miljo' | 'begge', why }], done }
// Resolves { first, mistakes }. Test hook: window.__solve places every card correctly.
const CSS = `
.kvenn { display: grid; gap: 8px; }
.kvenn .pool { display: flex; flex-wrap: wrap; gap: 6px; min-height: 34px; padding: 6px; border: 2px dashed #b8ab8c; border-radius: 10px; }
.kvenn .vcard { font: inherit; font-size: 13px; padding: 5px 8px; border: 2px solid #c9bc9e; border-radius: 8px; background: #fff; color: #1d2433; cursor: pointer; }
.kvenn .vcard.sel { border-color: #4a7fb5; box-shadow: 0 0 0 3px #bcd6f2; }
.kvenn .vcard.bad { border-color: #c0392b; background: #fbe7e7; }
.kvenn svg { width: 100%; max-width: 520px; margin: 0 auto; display: block; cursor: pointer; }
.kvenn .why { min-height: 1.4em; font-size: 13.5px; color: #3a3428; }
`;
const style = () => { if (!document.getElementById('kvenn-css')) { const s = document.createElement('style'); s.id = 'kvenn-css'; s.textContent = CSS; document.head.append(s); } };
const NS = 'http://www.w3.org/2000/svg';
const svgEl = (tag, attrs = {}, text) => { const e = document.createElementNS(NS, tag); for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v); if (text != null) e.textContent = text; return e; };
const A = { x: 190, y: 120 }, B = { x: 330, y: 120 }, R = 105;
const regionAt = (x, y) => {
  const a = Math.hypot(x - A.x, y - A.y) <= R, b = Math.hypot(x - B.x, y - B.y) <= R;
  return a && b ? 'begge' : a ? 'arv' : b ? 'miljo' : null;
};
// slots for placed chips per region
const SLOTS = {
  arv: [[135, 82], [130, 118], [135, 154], [150, 190], [118, 136]],
  miljo: [[385, 82], [390, 118], [385, 154], [370, 190], [402, 136]],
  begge: [[260, 70], [260, 102], [260, 134], [260, 166], [260, 198]],
};

export function runVenn2({ task, el, $, action }) {
  style();
  return new Promise(res => {
    $('text').textContent = task.prompt;
    const fb = $('feedback'); fb.textContent = ''; fb.className = '';
    const wrap = el('div', 'kvenn'), pool = el('div', 'pool'), why = el('div', 'why');
    const svg = svgEl('svg', { viewBox: '0 0 520 240' });
    svg.append(svgEl('circle', { cx: A.x, cy: A.y, r: R, fill: '#e0a030', 'fill-opacity': 0.22, stroke: '#8a5a00', 'stroke-width': 2 }));
    svg.append(svgEl('circle', { cx: B.x, cy: B.y, r: R, fill: '#4a7fb5', 'fill-opacity': 0.22, stroke: '#24527f', 'stroke-width': 2 }));
    svg.append(svgEl('text', { x: 120, y: 30, 'font-size': 17, 'font-weight': 'bold', fill: '#8a5a00', 'text-anchor': 'middle' }, task.labels.arv));
    svg.append(svgEl('text', { x: 400, y: 30, 'font-size': 17, 'font-weight': 'bold', fill: '#24527f', 'text-anchor': 'middle' }, task.labels.miljo));
    svg.append(svgEl('text', { x: 260, y: 234, 'font-size': 13, fill: '#3a3428', 'text-anchor': 'middle' }, 'begge'));
    const used = { arv: 0, miljo: 0, begge: 0 };
    let sel = null, mistakes = 0, placed = 0;
    const cards = task.cards.map(c => {
      const b = el('button', 'vcard', c.text);
      b.onclick = () => { for (const x of pool.children) x.classList.remove('sel'); sel = c; b.classList.add('sel'); };
      c.btn = b; pool.append(b); return c;
    });
    function place(c, region) {
      if (region !== c.at) {
        mistakes++; c.btn.classList.add('bad'); why.textContent = 'Sjekk igjen: ' + c.why; fb.textContent = ''; return;
      }
      c.btn.remove(); sel = null; placed++;
      const [x, y] = SLOTS[region][used[region]++ % 5];
      const t = svgEl('text', { x, y, 'font-size': 11.5, fill: '#1d2433', 'text-anchor': 'middle' }, c.text.length > 22 ? c.text.slice(0, 21) + '…' : c.text);
      svg.append(t);
      why.textContent = c.why;
      if (placed === cards.length) { fb.textContent = task.done; fb.className = 'good'; action('Videre ▸', () => res({ first: mistakes === 0, mistakes })); }
    }
    svg.addEventListener('click', e => {
      if (!sel) { why.textContent = 'Velg en egenskap først.'; return; }
      const r = svg.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * 520, y = (e.clientY - r.top) / r.height * 240;
      const region = regionAt(x, y);
      if (region) place(sel, region);
    });
    wrap.append(pool, svg, why);
    $('options').append(wrap);
    window.__solve = async () => { for (const c of cards) if (c.btn.isConnected) place(c, c.at); await new Promise(r => setTimeout(r, 50)); document.querySelector('#actions button:not([disabled])')?.click(); };
  });
}
