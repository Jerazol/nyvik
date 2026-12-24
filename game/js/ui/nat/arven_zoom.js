// Zoom from organism to DNA (naturfag 10, akt 2 «Arven», q1). Three organisms – a pea plant, a rabbit
// and a bacterium. For each, zoom in to the cell and tick the parts you see (cell wall, chloroplasts,
// nucleus, membrane); a comparison table fills in. Then zoom on from the plant cell: chromosome → gene →
// DNA. Last, build the DNA ladder: pick the base that pairs with each base on the given strand.
// task = { prompt, orgs: [{ id, name }], parts: [{ id, name }], has: { orgId: [partIds] },
//   cellPrompt, cellWrong, cellRight, levels: [captions for organism, cell, chromosome, gene, DNA],
//   deeper, zoomBtn, ladderPrompt, strand: 'ATGCCGTA', ladderWrong, ladderRight }
// Resolves { first }.
import { svgEl, icon } from './krysning.js';
const CSS = `
.zoom svg { width: 100%; display: block; background: #eef3f2; border-radius: 10px; }
.zoom .tabs, .zoom .parts, .zoom .bases, .zoom .row { display: flex; gap: 6px; flex-wrap: wrap; margin: 7px 0; align-items: center; }
.zoom button.t, .zoom button.p, .zoom button.b, .zoom button.do { font: inherit; font-size: 14px; padding: 5px 12px; background: #fff; color: #1d2433; border: 2px solid #c9bc9e; border-radius: 8px; cursor: pointer; }
.zoom button.t.on { border-color: #2a6ab0; box-shadow: 0 0 0 3px #bcd6f2; }
.zoom button.t.ok::after { content: ' ✔'; color: #2a7a3a; }
.zoom button.p.on { background: #dcecc8; border-color: #4a7a3a; }
.zoom button.b { font-weight: 800; min-width: 44px; }
.zoom button.do { background: #e9e1c8; border: 0; }
.zoom button:disabled { opacity: .45; cursor: default; }
.zoom .cap { font-size: 13.5px; color: #3a3428; margin: 4px 2px; min-height: 18px; }
.zoom table { width: 100%; border-collapse: collapse; font-size: 12.5px; background: #fbf8ef; color: #2a2a22; margin: 4px 0; }
.zoom th, .zoom td { border: 1px solid #d8d0b8; padding: 2px 6px; text-align: center; }
.zoom th:first-child, .zoom td:first-child { text-align: left; }
`;
const style = () => { if (!document.getElementById('zoom-css')) { const s = document.createElement('style'); s.id = 'zoom-css'; s.textContent = CSS; document.head.append(s); } };
const PAIR = { A: 'T', T: 'A', C: 'G', G: 'C' };
const BASE_COL = { A: '#d0583a', T: '#e8b83a', C: '#3a7ac0', G: '#4a9a4a' };

// --- the pictures, one per level (drawn into a <g>, viewBox 600 × 200)
function organism(g, id) {
  if (id === 'ert') {
    g.append(svgEl('path', { d: 'M300 190 C296 140 306 100 300 30', stroke: '#4a7a3a', 'stroke-width': 4, fill: 'none' }));
    for (const [y, s] of [[150, -1], [120, 1], [90, -1], [60, 1]]) g.append(svgEl('ellipse', { cx: 300 + s * 26, cy: y, rx: 24, ry: 11, fill: '#6aa04a', stroke: '#3a5a2a', transform: `rotate(${s * -18} ${300 + s * 26} ${y})` }));
    g.append(svgEl('path', { d: 'M304 100 q34 6 46 34 q-30 2 -46 -34z', fill: '#8ac05a', stroke: '#3a5a2a' }));
    for (let i = 0; i < 4; i++) g.append(svgEl('circle', { cx: 318 + i * 7, cy: 110 + i * 5, r: 3.4, fill: '#c8d860' }));
    g.append(svgEl('circle', { cx: 300, cy: 26, r: 9, fill: '#f4f0f8', stroke: '#9a8aa8' }));
  } else if (id === 'kanin') g.append(icon('kanin', '#8a6040', 300, 110, 4.2));
  else {
    g.append(svgEl('circle', { cx: 300, cy: 100, r: 92, fill: '#f8f8f0', stroke: '#5a5a5a', 'stroke-width': 6 }));
    for (const [x, y, r] of [[262, 80, 20], [330, 70, -30], [300, 130, 10], [350, 130, 60]]) {
      const b = svgEl('g', { transform: `translate(${x} ${y}) rotate(${r})` });
      b.append(svgEl('rect', { x: -16, y: -6, width: 32, height: 12, rx: 6, fill: '#9ac07a', stroke: '#4a6a3a' }), svgEl('path', { d: 'M16 0 q8 -6 14 0 t12 0', stroke: '#4a6a3a', fill: 'none' }));
      g.append(b);
    }
  }
}
function cell(g, id) {
  if (id === 'ert') {
    g.append(svgEl('rect', { x: 170, y: 18, width: 260, height: 168, rx: 6, fill: '#c8b070', stroke: '#6a5a2a', 'stroke-width': 3 }));
    g.append(svgEl('rect', { x: 180, y: 28, width: 240, height: 148, rx: 4, fill: '#eef4dc', stroke: '#7a9a5a', 'stroke-width': 1.6 }));
    g.append(svgEl('rect', { x: 236, y: 52, width: 150, height: 100, rx: 30, fill: '#dcecf4', stroke: '#9ab8c8' }));
    for (const [x, y] of [[198, 50], [205, 150], [400, 60], [396, 160], [300, 40], [330, 166], [200, 100]]) g.append(svgEl('ellipse', { cx: x, cy: y, rx: 11, ry: 6, fill: '#4a9a3a', stroke: '#2a5a2a' }));
    g.append(svgEl('circle', { cx: 214, cy: 128, r: 15, fill: '#b8a0c8', stroke: '#6a4a8a' }));
  } else if (id === 'kanin') {
    g.append(svgEl('path', { d: 'M190 100 C190 30 290 20 340 34 C420 50 430 120 400 160 C360 196 250 190 210 160 C196 148 190 124 190 100Z', fill: '#f8e4dc', stroke: '#b07a6a', 'stroke-width': 1.8 }));
    g.append(svgEl('circle', { cx: 300, cy: 104, r: 28, fill: '#b8a0c8', stroke: '#6a4a8a' }));
    for (const [x, y] of [[240, 70], [360, 80], [250, 150], [350, 150]]) g.append(svgEl('ellipse', { cx: x, cy: y, rx: 9, ry: 5, fill: '#e0a890' }));
  } else {
    g.append(svgEl('rect', { x: 150, y: 62, width: 300, height: 80, rx: 40, fill: '#b8d098', stroke: '#4a6a3a', 'stroke-width': 4 }));
    g.append(svgEl('rect', { x: 158, y: 70, width: 284, height: 64, rx: 32, fill: '#e4eed4', stroke: '#7a9a5a', 'stroke-width': 1.4 }));
    g.append(svgEl('path', { d: 'M250 102 c10 -22 40 -22 50 0 s40 22 50 0 s-30 -26 -50 -10 s-40 18 -50 10z', fill: 'none', stroke: '#6a4a8a', 'stroke-width': 2.4 }));
    g.append(svgEl('path', { d: 'M450 102 q16 -12 30 0 t30 0 t30 0', fill: 'none', stroke: '#4a6a3a', 'stroke-width': 2 }));
  }
}
function chromosomes(g) {
  g.append(svgEl('circle', { cx: 300, cy: 100, r: 92, fill: '#e4dcec', stroke: '#6a4a8a', 'stroke-width': 3 }));
  const cols = ['#8a5ab0', '#5a7ac0', '#c05a7a', '#5aa08a'];
  [[240, 70, 20], [320, 60, -15], [360, 120, 40], [260, 130, -30], [300, 100, 5], [340, 160, 70], [220, 105, 80]].forEach(([x, y, r], i) => {
    const k = svgEl('g', { transform: `translate(${x} ${y}) rotate(${r})` });
    for (const s of [-1, 1]) k.append(svgEl('rect', { x: s * 4 - 3, y: -22, width: 6, height: 44, rx: 3, fill: cols[i % 4], transform: `rotate(${s * 14})` }));
    g.append(k);
  });
}
function gene(g) {
  // one chromosome lying down (two sister threads), with bands; the gene is the band in the gold frame
  for (const s of [-1, 1]) {
    g.append(svgEl('rect', { x: 70, y: 100 + s * 14 - 9, width: 460, height: 18, rx: 9, fill: '#8a5ab0' }));
    for (let i = 0; i < 12; i++) g.append(svgEl('rect', { x: 90 + i * 36, y: 100 + s * 14 - 9, width: 8 + (i % 3) * 5, height: 18, fill: '#5a3a80' }));
  }
  g.append(svgEl('rect', { x: 352, y: 74, width: 34, height: 52, rx: 4, fill: 'none', stroke: '#e8b020', 'stroke-width': 4 }));
}
function helix(g, strand, partners, active) {
  const n = strand.length, x0 = 70, w = 460, dx = w / (n - 1);
  g.append(svgEl('path', { d: `M${x0 - 24} 32 L${x0 + w + 24} 32`, stroke: '#5a5a6a', 'stroke-width': 6, 'stroke-linecap': 'round' }));
  g.append(svgEl('path', { d: `M${x0 - 24} 168 L${x0 + w + 24} 168`, stroke: '#5a5a6a', 'stroke-width': 6, 'stroke-linecap': 'round' }));
  for (let i = 0; i < n; i++) {
    const x = x0 + i * dx, b = strand[i], p = partners[i];
    g.append(svgEl('rect', { x: x - 13, y: 35, width: 26, height: 62, rx: 4, fill: BASE_COL[b] }));
    g.append(svgEl('rect', { x: x - 13, y: 103, width: 26, height: 62, rx: 4, fill: p ? BASE_COL[p] : '#fff', stroke: i === active ? '#1d2433' : '#b9ac8e', 'stroke-width': i === active ? 3 : 1.4, 'stroke-dasharray': p ? '' : '4 3' }));
    g.append(svgEl('text', { x, y: 72, 'text-anchor': 'middle', 'font-size': 18, 'font-weight': 800, fill: '#fff' }, b));
    g.append(svgEl('text', { x, y: 140, 'text-anchor': 'middle', 'font-size': 18, 'font-weight': 800, fill: p ? '#fff' : '#9a907a' }, p ?? '?'));
  }
}

export function runZoom({ task, el, $, action }) {
  style();
  return new Promise(res => {
    $('text').textContent = task.prompt;
    const fb = $('feedback'), wrap = el('div', 'zoom');
    const svg = svgEl('svg', { viewBox: '0 0 600 200' }), g = svgEl('g'); svg.append(g);
    const crumb = svgEl('text', { x: 590, y: 18, 'text-anchor': 'end', 'font-size': 13, 'font-weight': 700, fill: '#2a5a8a' });
    svg.append(crumb);
    const cap = el('div', 'cap'), tabs = el('div', 'tabs'), parts = el('div', 'parts'), row = el('div', 'row'), table = el('table');
    let org = task.orgs[0].id, level = 0, mistakes = 0;
    const checked = {};
    function draw() {
      g.replaceChildren();
      [organism, cell, chromosomes, gene][level]?.(g, org);
      crumb.textContent = task.levels[level][0];
      cap.textContent = level === 1 ? task.cellCaps[org] : task.levels[level][1];
    }
    // the table that fills in as each cell is checked
    const head = el('tr'); head.append(el('th', null, ''), ...task.parts.map(p => el('th', null, p.name))); table.append(head);
    const rows = Object.fromEntries(task.orgs.map(o => { const tr = el('tr'); tr.append(el('td', null, o.name), ...task.parts.map(() => el('td', null, ''))); table.append(tr); return [o.id, tr]; }));
    const tabBtns = task.orgs.map(o => {
      const b = el('button', 't', o.name);
      b.onclick = () => { org = o.id; level = 0; tabBtns.forEach(x => x.classList.toggle('on', x === b)); setParts(); draw(); zoomBtn.disabled = false; };
      tabs.append(b); return b;
    });
    tabBtns[0].classList.add('on');
    const zoomBtn = el('button', 'do', task.zoomBtn), checkBtn = el('button', 'do', task.checkBtn);
    const on = new Set();
    const partBtns = task.parts.map(p => { const b = el('button', 'p', p.name); b.onclick = () => { b.classList.toggle('on'); on.has(p.id) ? on.delete(p.id) : on.add(p.id); }; parts.append(b); return b; });
    function setParts() { on.clear(); partBtns.forEach(b => b.classList.remove('on')); parts.hidden = level !== 1 || !!checked[org]; checkBtn.hidden = parts.hidden; }
    zoomBtn.onclick = () => {
      if (phase === 'cells') { level = 1; zoomBtn.disabled = true; setParts(); draw(); $('text').textContent = task.cellPrompt; return; }
      level++; draw();
      if (level >= 3) { zoomBtn.disabled = true; setTimeout(ladder, 900); }
    };
    checkBtn.onclick = () => {
      const want = new Set(task.has[org]);
      const ok = want.size === on.size && [...want].every(x => on.has(x));
      if (!ok) { mistakes++; fb.className = 'bad'; fb.textContent = task.cellWrong; return; }
      checked[org] = true; fb.className = 'good'; fb.textContent = task.cellRight[org];
      task.parts.forEach((p, i) => { rows[org].children[i + 1].textContent = want.has(p.id) ? '✔' : '–'; });
      tabBtns[task.orgs.findIndex(o => o.id === org)].classList.add('ok');
      setParts();
      if (task.orgs.every(o => checked[o.id])) deeper();
      else $('text').textContent = task.prompt;
    };
    let phase = 'cells';
    function deeper() {
      phase = 'deeper'; tabs.remove();
      org = task.orgs[0].id; level = 1; draw();
      $('text').textContent = task.deeper;
      zoomBtn.disabled = false;
    }
    let partners = [], active = 0;
    function ladder() {
      phase = 'ladder'; level = 4; row.remove(); parts.remove();
      $('text').textContent = task.ladderPrompt; crumb.textContent = task.levels[4][0]; cap.textContent = task.levels[4][1];
      const bases = el('div', 'bases');
      for (const b of ['A', 'T', 'C', 'G']) { const btn = el('button', 'b', b); btn.style.borderColor = BASE_COL[b]; btn.onclick = () => pick(b); bases.append(btn); }
      cap.after(bases);
      redraw();
      function pick(b) {
        if (active >= task.strand.length) return;
        if (PAIR[task.strand[active]] !== b) { mistakes++; fb.className = 'bad'; fb.textContent = task.ladderWrong.replace('{b}', task.strand[active]); return; }
        partners[active++] = b; fb.textContent = ''; redraw();
        if (active >= task.strand.length) {
          bases.querySelectorAll('button').forEach(x => { x.disabled = true; });
          fb.className = 'good'; fb.textContent = task.ladderRight;
          action('Fortsett ▸', () => { window.__solve = null; res({ first: mistakes === 0 }); });
        }
      }
      window.__pick = pick;
    }
    function redraw() { g.replaceChildren(); helix(g, task.strand, partners, active); }
    row.append(zoomBtn, checkBtn);
    setParts(); draw();
    wrap.append(tabs, svg, cap, parts, row, table);
    $('options').append(wrap);
    window.__solve = async () => {
      const wait = ms => new Promise(r => setTimeout(r, ms));
      for (const [i, o] of task.orgs.entries()) {
        tabBtns[i].click(); zoomBtn.click();
        partBtns.forEach((b, k) => { if (task.has[o.id].includes(task.parts[k].id)) b.click(); });
        checkBtn.click(); await wait(40);
      }
      while (phase !== 'ladder') { zoomBtn.click(); await wait(300); }
      for (const b of task.strand) window.__pick(PAIR[b]);
      await wait(40); $('actions').querySelector('button')?.click();
    };
  });
}
