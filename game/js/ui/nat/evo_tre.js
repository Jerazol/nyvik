// The tree of life (naturfag 10, akt 3, q5): five species, a table of shared traits and how much of
// their DNA is like a human's. Build the tree from the root: click the species that split off first,
// then the next. Each branch point gets the new trait written on the trunk. Human and chimpanzee are
// sisters, so the last two can come in either order.
// task = { prompt, species: [{ id, name, traits: [0/1…], dna }], traits, dna, wrong, done }. Resolves { first }.
const CSS = `
.tre { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; align-items: start; }
.tre svg { width: 100%; display: block; background: #f3efe4; border-radius: 10px; }
.tre table { width: 100%; border-collapse: collapse; font-size: 11.5px; background: #fbf8ef; color: #2a2a22; }
.tre th, .tre td { border: 1px solid #d8d0b8; padding: 2px 4px; text-align: center; }
.tre th { background: #e9e1c8; font-weight: 600; font-size: 10.5px; line-height: 1.15; }
.tre td.n { text-align: left; padding: 1px; }
.tre td.n button { font: inherit; font-size: 12.5px; font-weight: 700; width: 100%; text-align: left; padding: 4px 6px; background: #e8f0e0; border: 1px solid #b8c8a8; border-radius: 6px; cursor: pointer; color: #1d2433; }
.tre td.n button:disabled { background: transparent; border-color: transparent; color: #8a8a7a; cursor: default; }
.tre td.n button.wrong { background: #f4c8c0; }
.tre .bar { height: 9px; background: #3a7a3a; border-radius: 3px; }
`;
const style = () => { if (!document.getElementById('tre-css')) { const s = document.createElement('style'); s.id = 'tre-css'; s.textContent = CSS; document.head.append(s); } };
const NS = 'http://www.w3.org/2000/svg';
const svgEl = (tag, attrs = {}, text) => { const e = document.createElementNS(NS, tag); for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v); if (text != null) e.textContent = text; return e; };

const TIPS = [46, 100, 154, 208, 262], TOP = 44, R0 = [16, 172], R1 = [268, 66];
const trunkY = x => R0[1] + (x - R0[0]) * (R1[1] - R0[1]) / (R1[0] - R0[0]);
const DNA = [0.32, 0.5, 0.7, 0.97, 1];

export function runTre({ task, el, $, action }) {
  style();
  return new Promise(res => {
    $('text').textContent = task.prompt;
    const fb = $('feedback'), wrap = el('div', 'tre');
    const svg = svgEl('svg', { viewBox: '0 0 300 196' });
    svg.append(svgEl('line', { x1: R0[0], y1: R0[1], x2: R1[0], y2: R1[1], stroke: '#3a7a3a', 'stroke-width': 5, 'stroke-linecap': 'round' }));
    const slots = TIPS.map((x, k) => {
      const y0 = k === 4 ? R1[1] : trunkY(x);
      const ln = svgEl('line', { x1: x, y1: y0, x2: x, y2: TOP, stroke: '#b8c8a8', 'stroke-width': 3, 'stroke-dasharray': '4 4', 'stroke-linecap': 'round' });
      const t = svgEl('text', { x, y: k % 2 ? TOP - 6 : TOP - 21, 'text-anchor': 'middle', 'font-size': 12, 'font-weight': 700, fill: '#8a8a7a' }, '?');
      svg.append(ln, t); return { ln, t, x, y0 };
    });
    // the traits on the trunk: the first at the root, then one after each branch point
    const traitAt = k => {
      const x = k === 0 ? R0[0] + 6 : (TIPS[k - 1] + TIPS[k]) / 2, y = trunkY(x);
      svg.append(svgEl('circle', { cx: x, cy: y, r: 3.5, fill: '#e0b020' }),
        svgEl('text', { x: x + 5, y: y + 13, 'font-size': 9.5, 'font-style': 'italic', fill: '#5a4a20' }, task.traits[k]));
    };
    traitAt(0);
    // the table
    const order = [4, 1, 3, 0, 2].map(i => task.species[i]);
    const table = el('table'), hr = el('tr');
    hr.append(el('th', null, ''), ...task.traits.map(t => el('th', null, t)), el('th', null, task.dna));
    table.append(hr);
    let next = 0, mistakes = 0;
    const btns = new Map();
    for (const sp of order) {
      const tr = el('tr'), tdn = el('td', 'n'), b = el('button', null, sp.name);
      b.onclick = () => place(sp, b);
      tdn.append(b); tr.append(tdn); btns.set(sp, b);
      sp.traits.forEach(v => tr.append(el('td', null, v ? '✓' : '–')));
      const td = el('td'), bar = el('div', 'bar'); bar.style.width = Math.round(DNA[sp.dna - 1] * 100) + '%';
      if (sp.id === 'menneske') { td.textContent = '–'; } else td.append(bar);
      tr.append(td); table.append(tr);
    }
    const idx = sp => task.species.indexOf(sp);
    function place(sp, b) {
      const i = idx(sp), ok = next >= 3 ? i >= 3 : i === next;
      if (!ok) { mistakes++; b.classList.add('wrong'); setTimeout(() => b.classList.remove('wrong'), 600); fb.className = 'bad'; fb.textContent = task.wrong; return; }
      const s = slots[next];
      s.ln.setAttribute('stroke', '#3a7a3a'); s.ln.removeAttribute('stroke-dasharray'); s.ln.setAttribute('stroke-width', 4);
      s.t.textContent = sp.name; s.t.setAttribute('fill', '#1d2433');
      if (next < 3) traitAt(next + 1);
      b.disabled = true; next++;
      fb.className = ''; fb.textContent = '';
      if (next === 5) {
        fb.className = 'good'; fb.textContent = task.done;
        action('Fortsett ▸', () => { window.__solve = null; res({ first: mistakes === 0 }); });
      }
    }
    wrap.append(svg, table);
    $('options').append(wrap);
    window.__solve = async () => {
      for (const sp of task.species) btns.get(sp).click();
      await new Promise(r => setTimeout(r, 30));
      $('actions').querySelector('button')?.click();
    };
  });
}
