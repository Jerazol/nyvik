// Arveskjema – a pedigree over three generations (naturfag 10, akt 2 «Arven», q3 and the revision in q6).
// Square = male, circle = female; the fill shows the phenotype. Some genotypes are given; the pupil
// clicks each of the others to cycle through the options (e.g. BB, Bb, bb, «BB eller Bb») and checks.
// The point: a phenotype can hide the genotype – and sometimes the pedigree cannot tell.
// task = { prompt, people: [{ id, name, sex: 'm'|'f', gen, x, pheno, geno, given }], couples: [[a, b, [kids]]],
//   pheno: { key: [label, colour] }, options: [genotypes], optionText?: { 'B?': 'BB eller Bb' },
//   wrong, right, legend }  Resolves { first, text } (text = the finished pedigree as one line).
import { svgEl } from './krysning.js';
const CSS = `
.skjema svg { width: 100%; display: block; background: #fbf8ef; border-radius: 10px; }
.skjema .row { display: flex; gap: 8px; margin: 6px 0; align-items: center; flex-wrap: wrap; }
.skjema button.do { font: inherit; font-size: 14px; padding: 6px 14px; background: #e9e1c8; color: #2a2a22; border: 0; border-radius: 8px; cursor: pointer; }
.skjema button.do:disabled { opacity: .4; cursor: default; }
.skjema .legend { font-size: 12.5px; color: #6a6355; }
`;
const style = () => { if (!document.getElementById('skjema-css')) { const s = document.createElement('style'); s.id = 'skjema-css'; s.textContent = CSS; document.head.append(s); } };
const Y = [36, 130, 224];

export function runArveskjema({ task, el, $, action }) {
  style();
  return new Promise(res => {
    $('text').textContent = task.prompt;
    const fb = $('feedback'), wrap = el('div', 'skjema');
    const svg = svgEl('svg', { viewBox: '0 0 600 290' });
    const by = Object.fromEntries(task.people.map(p => [p.id, p]));
    const line = d => svg.append(svgEl('path', { d, stroke: '#3a3428', 'stroke-width': 2, fill: 'none' }));
    const T = (x, y, text, o = {}) => svgEl('text', { x, y, 'text-anchor': 'middle', 'font-size': 12.5, fill: '#1d2433', ...o }, text);
    // generation labels
    ['I', 'II', 'III'].forEach((g, i) => svg.append(T(22, Y[i] + 5, g, { 'font-weight': 800, fill: '#9a907a', 'font-size': 15 })));
    // couples and their children
    for (const [a, b, kids] of task.couples) {
      const A = by[a], B = by[b], y = Y[A.gen];
      line(`M${A.x} ${y} L${B.x} ${y}`);
      if (kids?.length) {
        const mx = (A.x + B.x) / 2, yb = y + 70, xs = kids.map(k => by[k].x);
        line(`M${mx} ${y} L${mx} ${yb}`);
        line(`M${Math.min(mx, ...xs)} ${yb} L${Math.max(mx, ...xs)} ${yb}`);
        for (const k of kids) line(`M${by[k].x} ${yb} L${by[k].x} ${Y[by[k].gen] - 17}`);
      }
    }
    const nodes = [];
    for (const p of task.people) {
      const y = Y[p.gen], [label, col] = task.pheno[p.pheno];
      const shape = p.sex === 'm'
        ? svgEl('rect', { x: p.x - 16, y: y - 16, width: 32, height: 32, rx: 3, fill: col, stroke: '#3a3428', 'stroke-width': 2 })
        : svgEl('circle', { cx: p.x, cy: y, r: 17, fill: col, stroke: '#3a3428', 'stroke-width': 2 });
      const name = T(p.x, y + 56, p.name, { 'font-size': 11.5, 'font-weight': 700 });
      const tag = svgEl('rect', { x: p.x - 34, y: y + 21, width: 68, height: 20, rx: 6, fill: p.given ? '#ece6d8' : '#fff', stroke: p.given ? '#ece6d8' : '#2a6ab0', 'stroke-width': 1.6, style: p.given ? '' : 'cursor:pointer' });
      const gt = T(p.x, y + 35.5, p.given ? txt(p.geno) : '?', { 'font-size': 12.5, 'font-weight': 800, fill: p.given ? '#3a3428' : '#2a6ab0', style: 'pointer-events:none' });
      svg.append(shape, name, tag, gt);
      if (!p.given) {
        const n = { p, tag, gt, val: null };
        const cycle = () => { if (locked) return; n.val = task.options[(task.options.indexOf(n.val) + 1) % task.options.length]; gt.textContent = txt(n.val); tag.setAttribute('stroke', '#2a6ab0'); fb.textContent = ''; check.disabled = nodes.some(x => !x.val); };
        tag.onclick = cycle; shape.onclick = cycle; shape.style.cursor = 'pointer';
        nodes.push(n);
      }
    }
    function txt(g) { return task.optionText?.[g] ?? g; }
    // legend
    const lg = el('div', 'legend', task.legend);
    let locked = false, mistakes = 0;
    const row = el('div', 'row'), check = el('button', 'do', 'Sjekk arveskjemaet');
    check.disabled = true;
    check.onclick = () => {
      const wrong = nodes.filter(n => n.val !== n.p.geno);
      if (wrong.length) {
        mistakes++; wrong.forEach(n => n.tag.setAttribute('stroke', '#c0392b'));
        fb.className = 'bad'; fb.textContent = task.wrong.replace('{n}', wrong.length);
        return;
      }
      locked = true; check.disabled = true;
      nodes.forEach(n => { n.tag.setAttribute('stroke', '#2a7a3a'); n.tag.setAttribute('fill', '#e3f3e8'); n.tag.style.cursor = 'default'; });
      fb.className = 'good'; fb.textContent = task.right;
      const text = task.people.map(p => `${p.name} ${txt(p.geno)}`).join(', ');
      action('Fortsett ▸', () => { window.__solve = null; res({ first: mistakes === 0, text }); });
    };
    row.append(check, lg);
    wrap.append(svg, row);
    $('options').append(wrap);
    window.__solve = async () => {
      for (const n of nodes) { n.val = task.options[(task.options.indexOf(n.p.geno) - 1 + task.options.length) % task.options.length]; n.tag.onclick(); }
      check.click(); await new Promise(r => setTimeout(r, 40));
      $('actions').querySelector('button')?.click();
    };
  });
}
