// Krysningsskjema (naturfag 10, akt 2 «Arven»). Two parents with their genotypes; their gametes stand
// along the top (father) and the side (mother) of a 2 × 2 grid. The pupil fills each square with a
// genotype chip (pick a chip, click a square), checks, and the squares take the offspring's colour. Then
// a question about what the offspring will be like, and – if the task has `count` – the offspring
// «arrive» one by one, so the pupil can compare the prediction with what actually happened.
// Works for dominant/recessive inheritance (G/g), intermediate inheritance (R/H) and X-linked inheritance
// (alleles 'XR', 'Xr', 'Y' – the letter after X is drawn as a superscript).
//
// task = { prompt, kind: 'ert'|'kanin'|'blomst'|'person', alleles: ['G','g'] (order = how genotypes are written),
//   mother: { name, geno: ['G','g'] }, father: { name, geno: ['G','g'] },
//   pheno: { GG: [label, colour, plural?], Gg: [...], gg: [...] },
//   fill: 'Fyll ut …', wrongFill, chips?: [genotypes offered] (default: every combination),
//   predict: { prompt, options, correct, wrong, right },
//   count?: { button, n, seed, fixed?: [genotypes], label, hideGeno?, after } , note? }
// Resolves { first, tally: { label: n } }.
const CSS = `
.kryss svg { width: 100%; display: block; background: #f4efe2; border-radius: 10px; }
.kryss .chips { display: flex; gap: 6px; flex-wrap: wrap; margin: 8px 0 4px; align-items: center; }
.kryss .chips .lbl { font-size: 13px; color: #6a6355; margin-right: 4px; }
.kryss .chip { font: 700 15px system-ui, sans-serif; padding: 5px 12px; min-width: 52px; background: #fff; color: #1d2433; border: 2px solid #c9bc9e; border-radius: 8px; cursor: pointer; }
.kryss .chip.sel { border-color: #2a6ab0; box-shadow: 0 0 0 3px #bcd6f2; }
.kryss .row { display: flex; gap: 8px; flex-wrap: wrap; margin: 6px 0; align-items: center; }
.kryss .row button.do { font: inherit; font-size: 14px; padding: 6px 14px; background: #e9e1c8; color: #2a2a22; border: 0; border-radius: 8px; cursor: pointer; }
.kryss .row button.do:disabled { opacity: .4; cursor: default; }
.kryss .opts { display: grid; gap: 6px; margin-top: 6px; }
.kryss .opts button { text-align: left; font: inherit; font-size: 14px; padding: 5px 10px; background: #fff; color: #2a2a22; border: 1px solid #d8d0b8; border-radius: 8px; cursor: pointer; }
.kryss .opts button.right { background: #c8ecc0; } .kryss .opts button.wrong { background: #f4c8c0; }
.kryss .note { font-size: 12.5px; color: #6a6355; margin-top: 4px; font-style: italic; }
.kryss .krtally { font-size: 14px; font-weight: 700; color: #1d2433; margin-left: 6px; }
`;
const style = () => { if (!document.getElementById('kryss-css')) { const s = document.createElement('style'); s.id = 'kryss-css'; s.textContent = CSS; document.head.append(s); } };
const NS = 'http://www.w3.org/2000/svg';
export const svgEl = (tag, attrs = {}, text) => { const e = document.createElementNS(NS, tag); for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v); if (text != null) e.textContent = text; return e; };

// 'XR' → X with a superscript R (SVG): appends tspans to a <text>
export function alleleText(t, a) {
  const m = a.match(/^X(.)$/);
  if (!m) { t.append(document.createTextNode(a)); return; }
  t.append(document.createTextNode('X'), svgEl('tspan', { 'baseline-shift': 'super', 'font-size': '70%' }, m[1]));
}
const alleleHTML = a => a.replace(/X(.)/g, 'X<sup>$1</sup>');
// genotype key in the task's allele order: ['g','G'] → 'Gg'
export const genoKey = (alleles, pair) => [...pair].sort((a, b) => alleles.indexOf(a) - alleles.indexOf(b)).join('');
const splitKey = (alleles, key) => { const out = []; let k = key; while (k) { const a = [...alleles].sort((x, y) => y.length - x.length).find(x => k.startsWith(x)); out.push(a); k = k.slice(a.length); } return out; };

// a small picture of one individual, centred at (x, y), size s
export function icon(kind, colour, x, y, s = 1) {
  const g = svgEl('g', { transform: `translate(${x} ${y}) scale(${s})` });
  const line = { stroke: '#3a3428', 'stroke-width': 1.4 };
  if (kind === 'ert') {
    g.append(svgEl('circle', { r: 13, fill: colour, ...line }), svgEl('circle', { cx: -4, cy: -4, r: 3.5, fill: '#fff', opacity: 0.45 }));
  } else if (kind === 'kanin') {
    g.append(svgEl('ellipse', { cx: 3, cy: 6, rx: 15, ry: 10, fill: colour, ...line }),
      svgEl('ellipse', { cx: -8, cy: -16, rx: 3.5, ry: 10, fill: colour, ...line, transform: 'rotate(-12 -8 -16)' }),
      svgEl('ellipse', { cx: -2, cy: -17, rx: 3.5, ry: 10, fill: colour, ...line, transform: 'rotate(10 -2 -17)' }),
      svgEl('circle', { cx: -7, cy: -3, r: 8, fill: colour, ...line }), svgEl('circle', { cx: -10, cy: -5, r: 1.4, fill: '#1d2433' }),
      svgEl('circle', { cx: 17, cy: 4, r: 3.5, fill: '#fff', ...line }));
  } else if (kind === 'blomst') {
    g.append(svgEl('path', { d: 'M0 4 L0 22', stroke: '#4a7a3a', 'stroke-width': 2.5 }));
    for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2; g.append(svgEl('ellipse', { cx: Math.sin(a) * 7, cy: -Math.cos(a) * 7 - 2, rx: 6, ry: 8, fill: colour, ...line, transform: `rotate(${a * 180 / Math.PI} ${Math.sin(a) * 7} ${-Math.cos(a) * 7 - 2})` })); }
    g.append(svgEl('circle', { cy: -2, r: 4, fill: '#e8c040' }));
  } else {   // person: a plain figure, the colour is a ring (no faces, no names)
    g.append(svgEl('circle', { cy: -9, r: 7, fill: '#d8c8b0', ...line }), svgEl('path', { d: 'M-11 14 Q-11 -1 0 -1 Q11 -1 11 14 Z', fill: '#d8c8b0', ...line }),
      svgEl('circle', { r: 17, fill: 'none', stroke: colour, 'stroke-width': 3.5 }));
  }
  return g;
}

export function runKrysning({ task, el, $, action }) {
  style();
  return new Promise(res => {
    const A = task.alleles, P = task.pheno;
    $('text').textContent = task.prompt;
    const fb = $('feedback'), wrap = el('div', 'kryss');
    const svg = svgEl('svg', { viewBox: '0 0 600 218' });
    const T = (x, y, text, o = {}) => svgEl('text', { x, y, 'font-size': 13, fill: '#1d2433', 'text-anchor': 'middle', ...o }, text);
    // the parents, left
    // the parents: one above the other beside the square, or side by side when only the litter is shown
    const parents = task.countOnly ? [['mother', 0, 62], ['father', 240, 62]] : [['mother', 0, 62], ['father', 0, 160]];
    for (const [who, ox, y] of parents) {
      const p = task[who], key = genoKey(A, p.geno), ph = P[key];
      svg.append(icon(task.kind, ph[1], ox + 34, y - 16, 1.1));
      const name = T(ox + 70, y - 26, p.name, { 'text-anchor': 'start', 'font-weight': 700 });
      const g = T(ox + 70, y - 8, p.show ?? '', { 'text-anchor': 'start', 'font-size': 15, 'font-weight': 800 }); if (!p.show) for (const a of p.geno) alleleText(g, a);
      const l = T(ox + 70, y + 9, ph[0], { 'text-anchor': 'start', 'font-size': 12, fill: '#6a6355' });
      svg.append(name, g, l);
    }
    svg.append(task.countOnly ? T(200, 52, '×', { 'font-size': 22, 'font-weight': 800 }) : T(110, 108, '×', { 'font-size': 22, 'font-weight': 800 }));
    // the grid, right: father's gametes on top, mother's on the side
    const GX = 330, GY = 44, CW = 124, CH = 78, grid = svgEl('g');
    svg.append(grid);
    grid.append(T(GX + CW, 14, `Kjønnsceller fra ${task.father.name}`, { 'font-size': 11.5, fill: '#6a6355' }));
    const side = T(GX - 44, GY + CH, `Fra ${task.mother.name}`, { 'font-size': 11.5, fill: '#6a6355', transform: `rotate(-90 ${GX - 44} ${GY + CH})` });
    grid.append(side);
    task.father.geno.forEach((a, i) => { const t = T(GX + CW * (i + 0.5), GY - 8, '', { 'font-size': 17, 'font-weight': 800, fill: '#2a5a8a' }); alleleText(t, a); grid.append(t); });
    task.mother.geno.forEach((a, j) => { const t = T(GX - 18, GY + CH * (j + 0.5) + 6, '', { 'font-size': 17, 'font-weight': 800, fill: '#8a3a5a' }); alleleText(t, a); grid.append(t); });
    const cells = [];
    for (let j = 0; j < 2; j++) for (let i = 0; i < 2; i++) {
      const x = GX + CW * i, y = GY + CH * j;
      const rect = svgEl('rect', { x: x + 2, y: y + 2, width: CW - 4, height: CH - 4, rx: 8, fill: '#fff', stroke: '#c9bc9e', 'stroke-width': 2, style: 'cursor:pointer' });
      const txt = T(x + CW / 2, y + CH / 2 + 2, '?', { 'font-size': 19, 'font-weight': 800, fill: '#9a907a', style: 'pointer-events:none' });
      const sub = T(x + CW / 2, y + CH / 2 + 22, '', { 'font-size': 11.5, fill: '#3a3428', style: 'pointer-events:none' });
      const want = genoKey(A, [task.mother.geno[j], task.father.geno[i]]);
      const c = { rect, txt, sub, want, val: null };
      rect.onclick = () => put(c);
      cells.push(c); grid.append(rect, txt, sub);
    }
    // the chips: every combination of the alleles in play (or the task's own list)
    const inPlay = [...new Set([...task.mother.geno, ...task.father.geno])];
    let chips = task.chips;
    if (!chips) { chips = []; for (const a of inPlay) for (const b of inPlay) { const k = genoKey(A, [a, b]); if (!chips.includes(k) && P[k]) chips.push(k); } }
    const chipRow = el('div', 'chips'); chipRow.append(el('span', 'lbl', 'Velg en genotype, og klikk i en rute:'));
    let sel = null;
    const chipBtns = chips.map(k => {
      const b = el('button', 'chip'); b.innerHTML = alleleHTML(k);
      b.onclick = () => { sel = k; chipBtns.forEach(x => x.classList.toggle('sel', x === b)); };
      chipRow.append(b); return b;
    });
    function show(c, k) {
      c.val = k; c.txt.replaceChildren(); for (const a of splitKey(A, k)) alleleText(c.txt, a);
      c.txt.setAttribute('fill', '#1d2433'); c.rect.setAttribute('stroke', '#c9bc9e');
    }
    function put(c) {
      if (locked) return;
      const k = sel ?? chips[(chips.indexOf(c.val) + 1) % chips.length];
      show(c, k); fb.textContent = '';
      check.disabled = cells.some(x => !x.val);
    }
    let locked = false, mistakes = 0;
    const row = el('div', 'row'), check = el('button', 'do', 'Sjekk skjemaet');
    check.disabled = true;
    check.onclick = () => {
      const wrong = cells.filter(c => c.val !== c.want);
      if (wrong.length) {
        mistakes++;
        for (const c of wrong) c.rect.setAttribute('stroke', '#c0392b');
        fb.className = 'bad'; fb.textContent = task.wrongFill ?? 'Noen ruter stemmer ikke. Ta én bokstav fra toppen og én fra siden.';
        return;
      }
      locked = true; check.disabled = true; chipRow.remove();
      for (const c of cells) { const ph = P[c.want]; c.rect.setAttribute('fill', ph[1]); c.rect.setAttribute('stroke', '#3a3428'); c.sub.textContent = ph[0]; c.rect.style.cursor = 'default'; }
      fb.className = 'good'; fb.textContent = task.filled ?? 'Riktig! Hver rute er én mulig unge – med like stor sjanse.';
      predict();
    };
    row.append(check);
    const opts = el('div', 'opts'), countBox = el('div');
    function predict() {
      const q = task.predict;
      $('text').textContent = q.prompt;
      q.options.forEach((o, i) => {
        const b = el('button', null, o);
        b.onclick = () => {
          if (i !== q.correct) { mistakes++; b.classList.add('wrong'); fb.className = 'bad'; fb.textContent = q.wrong; return; }
          b.classList.add('right'); [...opts.children].forEach(x => { x.disabled = true; if (x !== b) x.remove(); }); row.remove();
          fb.className = 'good'; fb.textContent = q.right;
          if (task.count) counting(); else finish();
        };
        opts.append(b);
      });
    }
    let tally = {};
    function counting() {
      const C = task.count;
      const b = el('button', 'do', C.button);
      const big = (C.fixed?.length ?? C.n) > 20, nRows = big ? Math.ceil(C.n / 30) : 1;
      const box = svgEl('svg', { viewBox: `0 0 600 ${big ? 12 + nRows * 22 : 96}` });
      const tl = el('span', 'krtally');
      const r = el('div', 'row'); r.append(b, tl);
      countBox.append(r, box);
      let seed = C.seed ?? 7;
      const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
      const list = C.fixed ?? Array.from({ length: C.n }, () => cells[Math.floor(rnd() * 4)].want);
      b.onclick = () => {
        b.disabled = true;
        const per = big ? 30 : list.length, size = big ? 0.6 : 1;
        const dx = big ? 19 : 560 / per;
        let i = 0;
        const step = () => {
          if (i >= list.length) { done(); return; }
          const k = list[i], ph = P[k];
          const x = (big ? 14 : 44) + (i % per) * dx, y = big ? 14 + Math.floor(i / per) * 22 : 40;
          box.append(icon(task.kind, ph[1], x, y, size));
          if (!C.hideGeno && !big) { const t = T(x, 86, '', { 'font-size': 11 }); for (const a of splitKey(A, k)) alleleText(t, a); box.append(t); }
          tally[ph[0]] = (tally[ph[0]] ?? 0) + 1;
          const plural = Object.fromEntries(Object.values(P).map(v => [v[0], v[2] ?? v[0]]));
          tl.textContent = `${C.label}: ` + Object.entries(tally).map(([l, n]) => `${n} ${(n === 1 ? l : plural[l]).toLowerCase()}`).join(' · ');
          i++; setTimeout(step, list.length > 20 ? 45 : 260);
        };
        step();
      };
      const done = () => { if (C.after) { fb.className = 'good'; fb.textContent = C.after; } finish(); };
    }
    function finish() {
      if (task.note) wrap.append(el('div', 'note', task.note));
      action('Fortsett ▸', () => { window.__solve = null; res({ first: mistakes === 0, tally }); });
    }
    wrap.append(svg, chipRow, row, opts, countBox);
    $('options').append(wrap);
    // only the parents and the litter (the square was done before)
    if (task.countOnly) { grid.remove(); chipRow.remove(); row.remove(); svg.setAttribute('viewBox', '0 0 600 84'); counting(); }
    window.__solve = async () => {
      const wait = ms => new Promise(r => setTimeout(r, ms));
      if (!task.countOnly) {
        for (const c of cells) { sel = c.want; put(c); }
        check.click(); await wait(30);
        opts.children[task.predict.correct].click(); await wait(30);
      }
      const cb = countBox.querySelector('button.do'); if (cb) { cb.click(); while (!$('actions').querySelector('button')) await wait(100); }
      await wait(30); $('actions').querySelector('button')?.click();
    };
  });
}
