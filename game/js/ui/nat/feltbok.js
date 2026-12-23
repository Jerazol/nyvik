// The field notebook (naturfag 8, akt 1, q1): one row per square. Pick a tool to use it in the current
// square: a measurement fills its column, the dip net and the magnifier add finds, and a tool that is
// no use here gives a hint. When every useful tool has been used, the row is done.
// task = { prompt, done, tools: [{ id, name, icon, col }], columns, squares: { id: { name, tools } } },
// square = the current square's id, filled = ids of squares already done.
// Resolves { first } (true if no tool was tried in vain).
const CSS = `
.feltbok table { width: 100%; border-collapse: collapse; font-size: 13px; background: #fbf8ef; color: #2a2a22; border-radius: 6px; overflow: hidden; }
.feltbok th, .feltbok td { border: 1px solid #d8d0b8; padding: 4px 6px; text-align: left; vertical-align: top; }
.feltbok th { background: #e9e1c8; font-weight: 800; }
.feltbok tr.now td { background: #fff4c8; }
.feltbok td.filled { animation: fb-in .5s ease; }
@keyframes fb-in { from { background: #c8ecc0; } }
.feltbok .tools { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px; }
.feltbok .tools button { font: inherit; font-size: 14px; padding: 6px 10px; background: #e9e1c8; color: #2a2a22; border: 0; border-radius: 8px; cursor: pointer; }
.feltbok .tools button:hover { background: #f4ecd0; }
.feltbok .tools button.used { opacity: .45; }
`;
const style = () => { if (!document.getElementById('feltbok-css')) { const s = document.createElement('style'); s.id = 'feltbok-css'; s.textContent = CSS; document.head.append(s); } };

export function runFeltbok({ task, square, filled = [], el, $, action }) {
  style();
  return new Promise(res => {
    $('text').textContent = task.prompt;
    const fb = $('feedback'), wrap = el('div', 'feltbok');
    const table = el('table'), head = el('tr');
    head.append(el('th', null, 'Rute'), ...task.columns.map(c => el('th', null, c)));
    table.append(head);
    const cells = {};
    for (const [id, sq] of Object.entries(task.squares)) {
      const tr = el('tr', id === square ? 'now' : null);
      tr.append(el('td', null, sq.name));
      cells[id] = task.columns.map(() => { const td = el('td', null, '–'); tr.append(td); return td; });
      if (filled.includes(id)) fillAll(id);
      table.append(tr);
    }
    function cellText(id, col) {
      const sq = task.squares[id], parts = [];
      for (const t of task.tools) {
        const r = sq.tools[t.id];
        if (t.col !== col || !r || r.no) continue;
        parts.push(r.value ?? r.finds.join(', '));
      }
      return parts;
    }
    function fillAll(id) { task.columns.forEach((_, c) => { const p = cellText(id, c); if (p.length) cells[id][c].textContent = p.join(', '); }); }

    const sq = task.squares[square], used = new Set(), need = task.tools.filter(t => sq.tools[t.id] && !sq.tools[t.id].no).map(t => t.id);
    const found = task.columns.map(() => []);
    let wrong = 0;
    const tools = el('div', 'tools');
    const use = (t, b) => {
      const r = sq.tools[t.id];
      if (!r || r.no) { wrong++; fb.className = 'bad'; fb.textContent = r?.no ?? 'Det redskapet hjelper ikke her.'; return; }
      if (used.has(t.id)) return;
      used.add(t.id); b.classList.add('used');
      found[t.col].push(r.value ?? r.finds.join(', '));
      const td = cells[square][t.col]; td.textContent = found[t.col].join(', '); td.classList.remove('filled'); void td.offsetWidth; td.classList.add('filled');
      fb.className = 'good'; fb.textContent = r.say;
      if (need.every(id => used.has(id))) {
        fb.textContent = r.say + ' ' + task.done;
        $('actions').replaceChildren();
        action('Fortsett ▸', () => { window.__solve = null; res({ first: wrong === 0 }); });
      }
    };
    for (const t of task.tools) {
      const b = el('button', null, `${t.icon} ${t.name}`);
      b.onclick = () => use(t, b);
      tools.append(b);
    }
    wrap.append(table, tools);
    $('options').append(wrap);
    window.__solve = () => {
      [...tools.children].forEach((b, i) => { if (need.includes(task.tools[i].id)) b.click(); });
      setTimeout(() => $('actions').querySelector('button')?.click(), 50);
    };
  });
}
