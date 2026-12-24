// KRLE 8, akt II (Theseus' ship): an old rowing boat seen from the side, its hull made of planks (four
// strakes, each in two lengths = 8 planks, the same number as the 3D boat in world/krle_identitet.js).
// The pupil taps the old, dark planks one at a time to replace them with new wood; at some counts a
// comment from the owner appears under the drawing. There is no wrong move.
//
// runSkip({ task, el, $, action, onPlank }) with
//   task = { prompt, comments: { n: [who, text] }, done }   – comments shown after n planks
//   onPlank(n) – called after each replacement (e.g. to recolour the 3D boat)
//   names – optional { who: 'Name' } for the comment line
// Resolves { first: true, planks }. Test hook: window.__solve replaces every plank.
const CSS = `
.kskip svg { width: 100%; display: block; background: linear-gradient(#dfe9ee, #f3efe4 70%); border-radius: 10px; }
.kskip .plank { cursor: pointer; transition: fill .3s; }
.kskip .plank.old:hover { filter: brightness(1.25); }
.kskip .note { min-height: 2.6em; margin-top: 6px; font-size: 14.5px; font-style: italic; color: #3a3428; }
.kskip .count { font-size: 13px; color: #5a5040; text-align: right; }
`;
const style = () => { if (!document.getElementById('kskip-css')) { const s = document.createElement('style'); s.id = 'kskip-css'; s.textContent = CSS; document.head.append(s); } };
const NS = 'http://www.w3.org/2000/svg';
const svgEl = (tag, attrs = {}) => { const e = document.createElementNS(NS, tag); for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v); return e; };
const OLD = '#5a4a38', NEW = '#d8b078';

export function runSkip({ task, el, $, action, onPlank, names = {} }) {
  style();
  return new Promise(res => {
    $('text').textContent = task.prompt;
    const fb = $('feedback'); fb.textContent = ''; fb.className = '';
    const wrap = el('div', 'kskip');
    const svg = svgEl('svg', { viewBox: '0 0 600 230' });
    // water and the trestles
    svg.append(svgEl('rect', { x: 0, y: 196, width: 600, height: 34, fill: '#b8a888' }));
    for (const x of [200, 400]) svg.append(svgEl('rect', { x: x - 30, y: 176, width: 60, height: 20, fill: '#7a5a3a' }));
    // the hull: four strakes between a sheer line (top) and the keel (bottom), each split at x = 300
    const top = x => 52 + 0.0009 * (x - 300) ** 2, keel = x => 172 - 0.0016 * (x - 300) ** 2;
    const strakeY = (x, k) => top(x) + (keel(x) - top(x)) * k / 4;
    const planks = [];
    let n = 0;
    const note = el('div', 'note'), count = el('div', 'count');
    const update = () => { count.textContent = `Nye planker: ${n} av 8`; };
    for (let row = 0; row < 4; row++) for (let half = 0; half < 2; half++) {
      const x0 = half ? 300 : 60, x1 = half ? 540 : 300, pts = [];
      for (let x = x0; x <= x1; x += 12) pts.push([x, strakeY(x, row)]);
      for (let x = x1; x >= x0; x -= 12) pts.push([x, strakeY(x, row + 1)]);
      const p = svgEl('polygon', { points: pts.map(q => q.join(',')).join(' '), fill: OLD, stroke: '#2a2018', 'stroke-width': 1.5, class: 'plank old' });
      p.addEventListener('click', () => replace(p));
      planks.push(p); svg.append(p);
    }
    // stems at both ends
    svg.append(svgEl('path', { d: `M60 ${top(60)} Q40 110 66 ${keel(66)}`, stroke: '#2a2018', 'stroke-width': 5, fill: 'none' }));
    svg.append(svgEl('path', { d: `M540 ${top(540)} Q560 110 534 ${keel(534)}`, stroke: '#2a2018', 'stroke-width': 5, fill: 'none' }));
    function replace(p) {
      if (!p.classList.contains('old')) return;
      p.classList.remove('old'); p.setAttribute('fill', NEW); n++;
      update(); onPlank?.(n);
      const c = task.comments?.[n];
      if (c) note.textContent = `${names[c[0]] ?? c[0]}: «${c[1]}»`;
      if (n === planks.length) finish();
    }
    function finish() {
      fb.textContent = task.done; fb.className = 'good';
      action('Videre ▸', () => res({ first: true, planks: n }));
    }
    update();
    wrap.append(svg, count, note);
    $('options').append(wrap);
    window.__solve = async () => { for (const p of planks) replace(p); await new Promise(r => setTimeout(r, 50)); document.querySelector('#actions button:not([disabled])')?.click(); };
  });
}
