// KRLE 8, Akt III: put story cards in the order they come in a narrative (no years: the stories of
// Abraham and Moses are told in the tradition; the game does not date them). The pupil clicks the cards in
// order; each lands in a numbered row with a small picture (places, objects and footprints – never God).
// runRekke({ task, el, $, action }) with task = { prompt, cards: [{ icon, short, text }] (in the right order),
// wrong, done }. Resolves { first, mistakes }. Test hook: window.__solve.
const CSS = `
.krekke .rows { display: grid; gap: 4px; margin-bottom: 8px; }
.krekke .row { display: grid; grid-template-columns: 26px 30px 1fr; align-items: center; gap: 6px; min-height: 30px; padding: 3px 8px; border-radius: 8px; background: #f3efe4; border: 1px dashed #d8d0b8; font-size: 13.5px; }
.krekke .row.on { border-style: solid; background: #eef2e4; }
.krekke .row b { color: #6a3a8a; }
.krekke .row .ic { font-size: 20px; text-align: center; }
.krekke .pile { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; }
.krekke .pile button { text-align: left; font: inherit; font-size: 13.5px; line-height: 1.3; padding: 6px 9px; background: #f4efe2; color: #2a2a22; border: 1px solid #d8d0b8; border-radius: 8px; cursor: pointer; }
.krekke .pile button.wrong { background: #f4c8c0; }
`;
const style = () => { if (!document.getElementById('krekke-css')) { const s = document.createElement('style'); s.id = 'krekke-css'; s.textContent = CSS; document.head.append(s); } };

export function runRekke({ task, el, $, action }) {
  style();
  return new Promise(res => {
    $('text').textContent = task.prompt;
    const fb = $('feedback'), wrap = el('div', 'krekke'), rows = el('div', 'rows'), pile = el('div', 'pile');
    const slots = task.cards.map((_, i) => { const r = el('div', 'row'); r.append(el('b', null, `${i + 1}.`), el('span', 'ic', ''), el('span', null, '')); rows.append(r); return r; });
    const order = task.cards.map((c, i) => i).sort((a, b) => ((a * 5 + 2) % 7) - ((b * 5 + 2) % 7));
    let next = 0, mistakes = 0;
    const btns = {};
    for (const i of order) { const c = task.cards[i]; const b = el('button', null, c.text); b.onclick = () => pick(i, b); pile.append(b); btns[i] = b; }
    function pick(i, b) {
      if (i !== next) { mistakes++; b.classList.add('wrong'); setTimeout(() => b.classList.remove('wrong'), 600); fb.className = 'bad'; fb.textContent = task.wrong; return; }
      const c = task.cards[i], r = slots[i]; r.classList.add('on'); r.children[1].textContent = c.icon; r.children[2].textContent = c.short;
      b.remove(); next++; fb.className = 'good'; fb.textContent = c.text;
      if (next === task.cards.length) { fb.textContent = task.done; action('Fortsett ▸', () => { window.__solve = null; res({ first: mistakes === 0, mistakes }); }); }
    }
    wrap.append(rows, pile); $('options').append(wrap);
    window.__solve = async () => { for (let i = 0; i < task.cards.length; i++) btns[i].click(); await new Promise(r => setTimeout(r, 30)); $('actions').querySelector('button')?.click(); };
  });
}
