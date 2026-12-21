// Three-circle sorter (10. trinn, akt 3): place consequence cards in the economic, social and
// environmental circles – or where they overlap. A card is accepted in any of the regions listed
// in its `at` (o = økonomisk, s = sosial, m = miljø; 'os' = the overlap of the two, 'osm' = the middle).
// Resolves { first, placed: { cardId: region } }.
const CSS = `
.venn { display: grid; gap: 10px; }
.venn .pool { display: flex; flex-wrap: wrap; gap: 6px; min-height: 36px; padding: 8px; border: 2px dashed #b8ab8c; border-radius: 10px; }
.venn .vcard { font-size: 12.5px; padding: 4px 7px; border: 2px solid #c9bc9e; border-radius: 8px; background: #fff; color: #1d2433; padding: 5px 8px; font-size: 13px; text-align: left; cursor: pointer; }
.venn .vcard.sel { border-color: #4a7fb5; box-shadow: 0 0 0 3px #bcd6f2; }
.venn .vcard.ok { border-color: #3d8b5a; background: #e3f3e8; cursor: default; }
.venn .vcard.bad { border-color: #c0392b; background: #fbe7e7; }
.venn .board { position: relative; width: min(460px, 100%); margin: 0 auto; aspect-ratio: 1 / 0.92; background: #f3ead6; border-radius: 12px; }
.venn svg { position: absolute; inset: 0; width: 100%; height: 100%; cursor: crosshair; }
.venn .chip { position: absolute; transform: translate(-50%, -50%); max-width: 104px; font-size: 10.5px; padding: 3px 6px; border-radius: 6px; background: #fff; color: #1d2433; border: 2px solid #c9bc9e; pointer-events: none; text-align: center; line-height: 1.2; }
.venn .chip.ok { border-color: #3d8b5a; background: #e3f3e8; }
`;
const style = () => { if (!document.getElementById('venn-css')) { const s = document.createElement('style'); s.id = 'venn-css'; s.textContent = CSS; document.head.append(s); } };

// circle centres in a 100 × 92 box
const C = { o: { x: 36, y: 35, c: '#e0a030', dark: '#8a5a00' }, s: { x: 64, y: 35, c: '#4a7fb5', dark: '#24527f' }, m: { x: 50, y: 59, c: '#3d8b5a', dark: '#22603a' } }, R = 27;
const regionAt = (x, y) => ['o', 's', 'm'].filter(k => Math.hypot(x - C[k].x, y - C[k].y) <= R).join('');
// a nice spot inside each region, for the chips
const CENTRE = { o: [23, 30], s: [77, 30], m: [50, 76], os: [50, 23], om: [33, 55], sm: [67, 55], osm: [50, 44] };

export function runVenn({ task, cards, el, $, action }) {
  style();
  return new Promise(res => {
    $('text').textContent = task.prompt;
    const wrap = el('div', 'venn'), pool = el('div', 'pool'), board = el('div', 'board');
    const NS = 'http://www.w3.org/2000/svg', svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '0 0 100 92');
    for (const [k, c] of Object.entries(C)) {
      const circle = document.createElementNS(NS, 'circle');
      Object.entries({ cx: c.x, cy: c.y, r: R, fill: c.c, 'fill-opacity': 0.28, stroke: c.c, 'stroke-width': 0.8 }).forEach(([a, v]) => circle.setAttribute(a, v));
      svg.append(circle);
      const t = document.createElementNS(NS, 'text');
      const lx = k === 'o' ? 4 : k === 's' ? 96 : 50, ly = k === 'm' ? 90 : 6, anchor = k === 'o' ? 'start' : k === 's' ? 'end' : 'middle';
      Object.entries({ x: lx, y: ly, 'text-anchor': anchor, 'font-size': 4.6, 'font-weight': 800, fill: c.dark }).forEach(([a, v]) => t.setAttribute(a, v));
      t.textContent = task.dims[k]; svg.append(t);
    }
    board.append(svg);
    const fb = $('feedback');
    let selected = null, first = true;
    const placed = {}, chips = {}, used = {};
    const items = Object.entries(cards).sort(() => Math.random() - 0.5).map(([id, c]) => {
      const b = el('button', 'vcard', c.text); b.dataset.id = id;
      b.onclick = e => { e.stopPropagation(); if (b.classList.contains('ok')) return; selected?.classList.remove('sel'); selected = selected === b ? null : b; selected?.classList.add('sel'); };
      pool.append(b); return b;
    });
    const put = (id, region) => {
      if (!region) return;
      placed[id] = region;
      chips[id]?.remove();
      const n = used[region] = (used[region] ?? 0) + 1, [cx, cy] = CENTRE[region];
      const chip = el('div', 'chip', cards[id].text);
      chip.style.left = `${cx}%`; chip.style.top = `${(cy + (n - 1) * 7 - 4) / 92 * 100}%`;
      board.append(chip); chips[id] = chip;
      const b = items.find(x => x.dataset.id === id); b.classList.remove('sel', 'bad'); b.style.opacity = 0.45; selected = null;
      check.disabled = Object.keys(placed).length < items.length;
    };
    svg.addEventListener('click', e => {
      if (!selected) { fb.className = ''; fb.textContent = 'Velg et kort først, og klikk så i sirklene.'; return; }
      const r = svg.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * 100, y = (e.clientY - r.top) / r.height * 92;
      const region = regionAt(x, y);
      if (!region) { fb.className = ''; fb.textContent = 'Klikk inne i en av sirklene.'; return; }
      put(selected.dataset.id, region);
    });
    wrap.append(pool, board);
    $('options').append(wrap);
    const check = action('Sjekk svar', () => {
      let wrong = 0;
      for (const b of items) {
        const id = b.dataset.id;
        if (b.classList.contains('ok')) continue;
        if (cards[id].at.includes(placed[id])) { b.classList.add('ok'); chips[id].classList.add('ok'); }
        else { wrong++; b.classList.add('bad'); b.style.opacity = 1; chips[id].remove(); delete chips[id]; delete placed[id]; }
      }
      Object.keys(used).forEach(k => { used[k] = 0; });
      Object.entries(placed).forEach(([, r]) => { used[r] = (used[r] ?? 0) + 1; });
      if (wrong) {
        first = false; fb.className = 'bad';
        fb.textContent = `${wrong} kort passet ikke der. ${task.hint}`;
        check.disabled = true;
      } else {
        fb.className = 'good'; fb.textContent = (first ? 'Godt sortert! ' : 'Nå stemmer det! ') + task.explain;
        $('actions').replaceChildren();
        action('Fortsett ▸', () => { window.__solve = null; res({ first, placed: { ...placed } }); });
      }
    }, { disabled: true });
    window.__solve = () => { items.forEach(b => { const id = b.dataset.id; if (!b.classList.contains('ok')) put(id, cards[id].at[0]); }); check.click(); setTimeout(() => $('actions').querySelector('button')?.click(), 50); };
  });
}
