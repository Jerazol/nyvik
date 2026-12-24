// Dilemma grid (naturfag 10, akt 2 «Arven», q5). Four techniques in rows (CRISPR, GM crops, cloning,
// gene tests), «Fordel» and «Risiko» in columns. Pick a card from the pool and click the square where it
// belongs. A card in the wrong square goes back to the pool with a hint. Finished when the grid is full.
// task = { prompt, cols: ['Fordel', 'Risiko'], techs: [{ id, name }], cards: [{ text, tech, side, hint? }], wrong, right }
// Resolves { first }.
const CSS = `
.dilemma .pool { display: flex; flex-wrap: wrap; gap: 5px; min-height: 34px; padding: 6px; border: 2px dashed #d8ccb0; border-radius: 10px; margin-bottom: 8px; }
.dilemma .card { font: inherit; font-size: 12.5px; text-align: left; padding: 4px 8px; background: #fff; color: #1d2433; border: 2px solid #c9bc9e; border-radius: 8px; cursor: pointer; max-width: 49%; }
.dilemma .card.sel { border-color: #2a6ab0; box-shadow: 0 0 0 3px #bcd6f2; }
.dilemma .grid { display: grid; grid-template-columns: 110px 1fr 1fr; gap: 5px; }
.dilemma .h { font-weight: 800; font-size: 13px; text-align: center; padding: 2px; }
.dilemma .h.fordel { color: #2a7a3a; } .dilemma .h.risiko { color: #a8392e; }
.dilemma .tech { font-weight: 700; font-size: 13px; display: flex; align-items: center; padding: 0 4px; }
.dilemma .cell { min-height: 38px; border: 2px solid #e4dcc8; border-radius: 8px; padding: 3px 6px; font-size: 12px; background: #fbf8ef; cursor: pointer; color: #1d2433; }
.dilemma .cell.full { cursor: default; background: #e3f3e8; border-color: #a8d0b0; }
.dilemma .cell.r.full { background: #f8e8e4; border-color: #e0b0a8; }
`;
const style = () => { if (!document.getElementById('dilemma-css')) { const s = document.createElement('style'); s.id = 'dilemma-css'; s.textContent = CSS; document.head.append(s); } };

export function runDilemma({ task, el, $, action }) {
  style();
  return new Promise(res => {
    $('text').textContent = task.prompt;
    const fb = $('feedback'), wrap = el('div', 'dilemma');
    const pool = el('div', 'pool'), grid = el('div', 'grid');
    grid.append(el('div'), el('div', 'h fordel', task.cols[0]), el('div', 'h risiko', task.cols[1]));
    const cells = {};
    for (const t of task.techs) {
      grid.append(el('div', 'tech', t.name));
      for (const side of [0, 1]) {
        const c = el('div', 'cell' + (side ? ' r' : ''));
        c.onclick = () => drop(t.id, side);
        cells[t.id + side] = c; grid.append(c);
      }
    }
    let sel = null, mistakes = 0, placed = 0;
    // shuffle the cards in a fixed order, so every pupil sees the same pool
    const order = task.cards.map((c, i) => [((i * 7 + 3) % 11), c]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
    const btns = new Map();
    for (const card of order) {
      const b = el('button', 'card', card.text);
      b.onclick = () => { sel = card; btns.forEach((x, k) => x.classList.toggle('sel', k === card)); };
      btns.set(card, b); pool.append(b);
    }
    function drop(tech, side) {
      if (!sel) { fb.className = ''; fb.textContent = task.pickFirst ?? 'Velg et kort først.'; return; }
      const c = cells[tech + side];
      if (c.classList.contains('full')) return;
      if (sel.tech !== tech || sel.side !== side) {
        mistakes++; fb.className = 'bad';
        fb.textContent = sel.tech !== tech ? (task.wrongTech ?? task.wrong) : (sel.hint ?? task.wrong);
        return;
      }
      c.textContent = sel.text; c.classList.add('full');
      btns.get(sel).remove(); btns.delete(sel); sel = null; placed++;
      fb.className = 'good'; fb.textContent = '✔';
      if (placed === task.cards.length) {
        pool.remove(); fb.textContent = task.right;
        action('Fortsett ▸', () => { window.__solve = null; res({ first: mistakes === 0 }); });
      }
    }
    wrap.append(pool, grid);
    $('options').append(wrap);
    window.__solve = async () => {
      for (const card of [...btns.keys()]) { btns.get(card).click(); drop(card.tech, card.side); }
      await new Promise(r => setTimeout(r, 40));
      $('actions').querySelector('button')?.click();
    };
  });
}
