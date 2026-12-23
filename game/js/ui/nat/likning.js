// A word equation from cards (naturfag): click a card, then the side of the arrow it belongs on.
// Order within a side does not matter; wrong cards bounce back with a hint. Reused for photosynthesis
// and, later, cellular respiration.
// task = { prompt, cards: [..], left: [..], right: [..], wrong, done }. Resolves { first }.
const CSS = `
.likning .eq { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; margin: 8px 0; }
.likning .side { flex: 1; min-width: 200px; min-height: 46px; border: 2px dashed #b8ae94; border-radius: 10px; padding: 6px; display: flex; flex-wrap: wrap; gap: 4px; align-items: center; cursor: pointer; background: #fbf8ef; }
.likning .side.sel { border-color: #d8742a; }
.likning .arrow { font-size: 26px; font-weight: 800; }
.likning .card { font: inherit; font-size: 14px; padding: 6px 10px; border-radius: 8px; border: 1px solid #c8bca0; background: #f4efe2; color: #2a2a22; cursor: pointer; }
.likning .card.sel { outline: 3px solid #d8742a; }
.likning .card.placed { background: #c8ecc0; cursor: default; }
.likning .plus { font-weight: 800; color: #6a6a5a; }
.likning .pool { display: flex; flex-wrap: wrap; gap: 6px; }
`;
const style = () => { if (!document.getElementById('likning-css')) { const s = document.createElement('style'); s.id = 'likning-css'; s.textContent = CSS; document.head.append(s); } };

export function runLikning({ task, el, $, action }) {
  style();
  return new Promise(res => {
    $('text').textContent = task.prompt;
    const fb = $('feedback'), wrap = el('div', 'likning'), eq = el('div', 'eq'), pool = el('div', 'pool');
    const L = el('div', 'side'), Rt = el('div', 'side');
    eq.append(L, el('span', 'arrow', '→'), Rt);
    const want = { L: task.left, R: task.right }, got = { L: [], R: [] };
    let sel = null, mistakes = 0;
    const shuffled = [...task.cards].sort(() => Math.random() - 0.5);
    const cards = shuffled.map(text => {
      const b = el('button', 'card', text);
      b.onclick = () => { if (b.classList.contains('placed')) return; cards.forEach(c => c.classList.remove('sel')); sel = b; b.classList.add('sel'); };
      pool.append(b); return b;
    });
    const drop = (side, box) => {
      if (!sel) return;
      const b = sel; sel = null; b.classList.remove('sel');
      if (!want[side].includes(b.textContent)) { mistakes++; fb.className = 'bad'; fb.textContent = task.wrong; return; }
      if (got[side].length) box.append(el('span', 'plus', '+'));
      got[side].push(b.textContent); b.classList.add('placed'); box.append(b);
      fb.className = ''; fb.textContent = '';
      if (got.L.length === want.L.length && got.R.length === want.R.length) {
        fb.className = 'good'; fb.textContent = task.done;
        action('Fortsett ▸', () => { window.__solve = null; res({ first: mistakes === 0 }); });
      }
    };
    L.onclick = () => drop('L', L); Rt.onclick = () => drop('R', Rt);
    wrap.append(eq, pool);
    $('options').append(wrap);
    window.__solve = () => {
      for (const [side, box] of [['L', L], ['R', Rt]]) for (const t of want[side]) { cards.find(c => c.textContent === t).click(); drop(side, box); }
      setTimeout(() => $('actions').querySelector('button')?.click(), 50);
    };
  });
}
