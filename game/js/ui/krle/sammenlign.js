// KRLE 10, akt 3: the comparison grid. Two columns (Hinduism and the tradition the pupil chose) and seven rows
// (the divine / a life stance without a god, view of humans, sacred texts, festivals, rites of passage,
// ethics, death). Tap a card, then the row it belongs in; every placed card shows its source. A column can
// arrive filled in (task.filled = ['hindu']). A wrong row shows task.wrong and the card stays in the pile.
//
// runSammenlign({ task, el, $, action }) with
//   task = { prompt, rows: [{ id, label }], cols: [{ id, label }], cards: [{ id, col, row, text, src }],
//            filled: [colId], wrong, done }
// Resolves { first, mistakes }. Test hook: window.__solve places every card correctly.
const CSS = `
.ksam { display: grid; gap: 8px; }
.ksam .pool { display: flex; flex-wrap: wrap; gap: 6px; min-height: 34px; padding: 6px; border: 2px dashed #b8ab8c; border-radius: 10px; }
.ksam .pool:empty { display: none; }
.ksam .scard { font: inherit; font-size: 12.5px; text-align: left; max-width: 260px; padding: 5px 8px; border: 2px solid #c9bc9e; border-radius: 8px; background: #fff; color: #1d2433; cursor: pointer; }
.ksam .scard.sel { border-color: #4a7fb5; box-shadow: 0 0 0 3px #bcd6f2; }
.ksam .scard.bad { border-color: #c0392b; background: #fbe7e7; }
.ksam table { width: 100%; border-collapse: separate; border-spacing: 3px; font-size: 12px; table-layout: fixed; }
.ksam th { background: #3a3428; color: #f4efe2; padding: 4px; border-radius: 6px; }
.ksam th.row { width: 22%; background: #e8dcc0; color: #3a3428; text-align: left; font-weight: 600; }
.ksam td { background: #f7f1e3; border: 2px solid #e0d4b8; border-radius: 6px; padding: 4px 6px; vertical-align: top; cursor: pointer; min-height: 22px; line-height: 1.25; }
.ksam td.on { border-color: #4a7fb5; }
.ksam td.full { background: #e3f3e8; border-color: #9ac8a8; cursor: default; }
.ksam td .src { display: block; font-size: 10.5px; color: #6a5a3a; margin-top: 2px; font-style: italic; }
.ksam .why { min-height: 1.3em; font-size: 13px; color: #3a3428; }
`;
const style = () => { if (!document.getElementById('ksam-css')) { const s = document.createElement('style'); s.id = 'ksam-css'; s.textContent = CSS; document.head.append(s); } };

export function runSammenlign({ task, el, $, action }) {
  style();
  return new Promise(res => {
    $('text').textContent = task.prompt;
    const fb = $('feedback'); fb.textContent = ''; fb.className = '';
    const wrap = el('div', 'ksam'), pool = el('div', 'pool'), why = el('div', 'why'), table = el('table');
    const head = el('tr'); head.append(el('th', 'row', ''));
    for (const c of task.cols) head.append(el('th', '', c.label));
    table.append(head);
    const cell = {};
    for (const r of task.rows) {
      const tr = el('tr'); tr.append(el('th', 'row', r.label));
      for (const c of task.cols) { const td = el('td'); cell[c.id + ':' + r.id] = td; td.onclick = () => drop(c.id, r.id); tr.append(td); }
      table.append(tr);
    }
    const fill = c => { const td = cell[c.col + ':' + c.row]; td.textContent = c.text; td.append(el('span', 'src', 'Kilde: ' + c.src)); td.classList.add('full'); };
    let sel = null, mistakes = 0;
    const filled = new Set(task.filled ?? []);
    const open = task.cards.filter(c => { if (filled.has(c.col)) { fill(c); return false; } return true; });
    const mark = () => { for (const td of Object.values(cell)) td.classList.remove('on'); if (sel) for (const r of task.rows) { const td = cell[sel.col + ':' + r.id]; if (!td.classList.contains('full')) td.classList.add('on'); } };
    for (const c of open) {
      const b = el('button', 'scard', c.text); c.btn = b;
      b.onclick = () => { for (const x of pool.children) x.classList.remove('sel'); sel = c; b.classList.add('sel'); why.textContent = 'Trykk på riktig rad i kolonnen ' + task.cols.find(k => k.id === c.col).label + '.'; mark(); };
      pool.append(b);
    }
    let left = open.length;
    const finish = () => { fb.textContent = task.done; fb.className = 'good'; action('Videre ▸', () => res({ first: mistakes === 0, mistakes })); };
    function place(c, row) {
      if (row !== c.row) { mistakes++; c.btn.classList.add('bad'); why.textContent = task.wrong; return; }
      c.btn.remove(); fill(c); sel = null; mark(); why.textContent = '';
      if (--left === 0) finish();
    }
    function drop(col, row) {
      if (!sel) { if (left) why.textContent = 'Velg et kort først.'; return; }
      if (col !== sel.col || cell[col + ':' + row].classList.contains('full')) return;
      place(sel, row);
    }
    wrap.append(pool, table, why);
    $('options').append(wrap);
    if (!left) finish();
    window.__solve = async () => { for (const c of open) if (c.btn.isConnected) place(c, c.row); await new Promise(r => setTimeout(r, 50)); document.querySelector('#actions button:not([disabled])')?.click(); };
  });
}
