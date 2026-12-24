// KRLE: the wheel of samsara (SVG). Concept chips under the drawing; places on and around the wheel, each
// with a short text. The pupil clicks a chip, then the place where it belongs. When all are placed, the
// arrows that tie them together are drawn: dharma → karma → the wheel turns (atman is born again) → moksha
// leads out of the wheel.
// runHjul({ task, el, $, action }) with
//   task = { prompt, concepts: [{ id, label, slot, why }], wrong, done }
//   ids must be samsara, atman, karma, dharma and moksha (their places are fixed in the drawing).
// Resolves { first, mistakes }. Test hook: window.__solve.
const CSS = `
.khjul svg { width: 100%; display: block; background: #f6f0e2; border-radius: 10px; }
.khjul .slot { cursor: pointer; }
.khjul .slot rect { fill: #fffaf0; stroke: #b8a888; stroke-width: 1.5; }
.khjul .slot.filled rect { fill: #e6f0dc; stroke: #6a9a5a; }
.khjul .slot.wrong rect { fill: #f4c8c0; }
.khjul .chips { display: flex; flex-wrap: wrap; gap: 6px; justify-content: center; margin-top: 8px; }
.khjul .chips button { font: inherit; font-weight: 700; font-size: 14px; padding: 5px 12px; border-radius: 16px; border: 1px solid #c8b890; background: #f4e6c4; color: #3a2a1a; cursor: pointer; }
.khjul .chips button.sel { outline: 3px solid #c89020; }
`;
const style = () => { if (!document.getElementById('khjul-css')) { const s = document.createElement('style'); s.id = 'khjul-css'; s.textContent = CSS; document.head.append(s); } };
const NS = 'http://www.w3.org/2000/svg';
const S = (tag, a = {}, text) => { const e = document.createElementNS(NS, tag); for (const [k, v] of Object.entries(a)) e.setAttribute(k, v); if (text != null) e.textContent = text; return e; };
// where each concept's place is in the 600 × 330 drawing (box centre) – the wheel is centred at 300, 190
const PLACE = { samsara: [300, 190], atman: [470, 250], karma: [130, 250], dharma: [120, 120], moksha: [300, 38] };

function wrapText(t, max = 24) {
  const out = []; let row = '';
  for (const w of t.split(' ')) { if ((row + ' ' + w).trim().length > max && row) { out.push(row); row = w; } else row = (row + ' ' + w).trim(); }
  if (row) out.push(row); return out;
}

export function runHjul({ task, el, $, action }) {
  style();
  return new Promise(res => {
    $('text').textContent = task.prompt;
    const fb = $('feedback'), wrap = el('div', 'khjul');
    const svg = S('svg', { viewBox: '0 0 600 330' });
    // the wheel: a ring with eight spokes and four stages
    const wheel = S('g', { transform: 'translate(300 190)' });
    wheel.append(S('circle', { r: 108, fill: 'none', stroke: '#8a6a3a', 'stroke-width': 10 }), S('circle', { r: 18, fill: '#8a6a3a' }));
    for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; wheel.append(S('line', { x1: Math.cos(a) * 18, y1: Math.sin(a) * 18, x2: Math.cos(a) * 104, y2: Math.sin(a) * 104, stroke: '#b89a6a', 'stroke-width': 3 })); }
    const turn = S('animateTransform', { attributeName: 'transform', type: 'rotate', from: '0', to: '0', dur: '20s', repeatCount: 'indefinite', additive: 'sum' });
    wheel.append(turn);
    svg.append(wheel);
    for (const [t, a] of [['fødsel', -90], ['liv', 0], ['død', 90], ['ny fødsel', 180]]) {
      const r = 128, x = 300 + Math.cos(a * Math.PI / 180) * r, y = 190 + Math.sin(a * Math.PI / 180) * r;
      if (a === -90) continue;                                  // the top is left free for the way out (moksha)
      const anchor = a === 0 ? 'start' : a === 180 ? 'end' : 'middle', dx = a === 0 ? -8 : a === 180 ? 8 : 0;
      svg.append(S('text', { x: x + dx, y: y + 4, 'text-anchor': anchor, 'font-size': 12, fill: '#6a5030', 'font-style': 'italic' }, t));
    }
    const arrows = S('g', { stroke: '#a83a2a', 'stroke-width': 2.5, fill: 'none', opacity: 0 });
    arrows.append(S('path', { d: 'M150 145 Q140 190 132 222', 'marker-end': 'url(#ah)' }), S('path', { d: 'M195 250 Q240 270 262 250', 'marker-end': 'url(#ah)' }),
      S('path', { d: 'M300 140 L300 70', 'marker-end': 'url(#ah)', 'stroke-dasharray': '6 5' }));
    const defs = S('defs'); const mk = S('marker', { id: 'ah', viewBox: '0 0 10 10', refX: 8, refY: 5, markerWidth: 6, markerHeight: 6, orient: 'auto' });
    mk.append(S('path', { d: 'M0 0 L10 5 L0 10 z', fill: '#a83a2a' })); defs.append(mk); svg.append(defs, arrows);
    let sel = null, mistakes = 0, left = task.concepts.length;
    const slots = new Map(), chips = new Map();
    for (const c of task.concepts) {
      const [x, y] = PLACE[c.id], lines = wrapText(c.slot), h = 16 + lines.length * 14, w = 170;
      const g = S('g', { class: 'slot', transform: `translate(${x - w / 2} ${y - h / 2})` });
      g.append(S('rect', { width: w, height: h, rx: 8 }));
      lines.forEach((l, i) => g.append(S('text', { x: w / 2, y: 14 + i * 14, 'text-anchor': 'middle', 'font-size': 11.5, fill: '#3a3428' }, l)));
      const lab = S('text', { x: w / 2, y: h + 14, 'text-anchor': 'middle', 'font-size': 14, 'font-weight': 700, fill: '#2a5a2a' }, '');
      g.append(lab);
      g.onclick = () => drop(c, g, lab);
      svg.append(g); slots.set(c, g);
    }
    const chipRow = el('div', 'chips');
    const order = [...task.concepts].sort((a, b) => a.label.localeCompare(b.label));
    for (const c of order) {
      const b = el('button', null, c.label);
      b.onclick = () => { chips.forEach(x => x.classList.remove('sel')); b.classList.add('sel'); sel = c; };
      chipRow.append(b); chips.set(c, b);
    }
    function drop(c, g, lab) {
      if (g.classList.contains('filled')) return;
      if (!sel) { fb.className = ''; fb.textContent = 'Klikk et begrep først.'; return; }
      if (sel !== c) { mistakes++; g.classList.add('wrong'); setTimeout(() => g.classList.remove('wrong'), 600); fb.className = 'bad'; fb.textContent = task.wrong; return; }
      g.classList.add('filled'); lab.textContent = c.label; chips.get(c).remove(); sel = null;
      fb.className = 'good'; fb.textContent = c.why;
      if (--left === 0) {
        arrows.setAttribute('opacity', 1); turn.setAttribute('to', '360');
        fb.textContent = task.done;
        action('Fortsett ▸', () => { window.__solve = null; res({ first: mistakes === 0, mistakes }); });
      }
    }
    wrap.append(svg, chipRow);
    $('options').append(wrap);
    window.__solve = async () => {
      for (const c of task.concepts) { chips.get(c)?.click(); slots.get(c).onclick(); }
      await new Promise(r => setTimeout(r, 30));
      $('actions').querySelector('button')?.click();
    };
  });
}
