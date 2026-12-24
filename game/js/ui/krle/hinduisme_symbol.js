// KRLE 10, akt 2: match the symbols on paati's shrine pictures to the gods and goddesses. The pupil clicks
// a symbol card, then a name. A right pair locks and tells a little more about the god; a wrong one gets a
// hint. The pictures show symbols only (no gods are drawn).
// runSymbol({ task, el, $, action }) with task = { prompt, pairs: [{ sym, text, god, more }], wrong, done }
//   sym is one of: trefork, konkylie, bue, floyte, lotus, modak, spyd.
// Resolves { first, mistakes }. Test hook: window.__solve.
const CSS = `
.ksym { display: grid; grid-template-columns: 1.25fr 1fr; gap: 10px; }
.ksym .col { display: flex; flex-direction: column; gap: 5px; }
.ksym button { display: flex; align-items: center; gap: 8px; text-align: left; font: inherit; font-size: 13.5px; line-height: 1.25; padding: 4px 8px; background: #f4efe2; color: #2a2a22; border: 1px solid #d8d0b8; border-radius: 8px; cursor: pointer; min-height: 38px; }
.ksym button svg { width: 30px; height: 30px; flex: none; }
.ksym button.sel { outline: 3px solid #c89020; }
.ksym button.done { background: #dcebd2; border-color: #9ac08a; cursor: default; }
.ksym button.wrong { background: #f4c8c0; }
`;
const style = () => { if (!document.getElementById('ksym-css')) { const s = document.createElement('style'); s.id = 'ksym-css'; s.textContent = CSS; document.head.append(s); } };
const ICON = {
  trefork: '<path d="M16 29V10M8 5q0 8 8 8t8-8M16 13V3" stroke-width="2.4" fill="none"/><path d="M11 22h10" stroke-width="2"/>',
  konkylie: '<path d="M6 20q0-12 11-13 9 0 9 8 0 6-6 6-5 0-5-4 0-3 3-3" stroke-width="2.2" fill="none"/><circle cx="23" cy="25" r="4" stroke-width="2" fill="none"/>',
  bue: '<path d="M8 3q16 13 0 26" stroke-width="2.4" fill="none"/><path d="M8 3v26M4 16h22M22 12l4 4-4 4" stroke-width="2" fill="none"/>',
  floyte: '<path d="M3 24 26 6" stroke-width="3.2"/><circle cx="12" cy="17" r="1.2"/><circle cx="16" cy="14" r="1.2"/><path d="M24 26q-6-6 0-14 6 8 0 14z" fill="#2a7a8a" stroke="none"/><circle cx="24" cy="20" r="2" fill="#e8b020" stroke="none"/>',
  lotus: '<path d="M16 26q-6-8 0-18 6 10 0 18zM16 26q-12-2-12-12 10 2 12 12zM16 26q12-2 12-12-10 2-12 12z" fill="#e87a9a" stroke="none"/><path d="M4 28h24" stroke-width="2"/>',
  modak: '<path d="M7 25q0-10 9-18 9 8 9 18z" fill="#f0d8a0" stroke-width="1.6"/><path d="M11 25q2-8 5-14M21 25q-2-8-5-14" stroke-width="1.2" fill="none"/><circle cx="26" cy="27" r="2.4" fill="#8a8a8a" stroke="none"/>',
  spyd: '<path d="M16 30V12" stroke-width="2.4"/><path d="M16 2q7 6 0 12-7-6 0-12z" fill="#c89020" stroke-width="1.4"/>',
};
const icon = k => `<svg viewBox="0 0 32 32" stroke="#7a2a10" fill="#7a2a10">${ICON[k] ?? ''}</svg>`;

export function runSymbol({ task, el, $, action }) {
  style();
  return new Promise(res => {
    $('text').textContent = task.prompt;
    const fb = $('feedback'), wrap = el('div', 'ksym');
    const left = el('div', 'col'), right = el('div', 'col');
    let sel = null, left_n = task.pairs.length, mistakes = 0;
    const symBtn = new Map(), godBtn = new Map();
    for (const p of task.pairs) {
      const b = el('button'); b.innerHTML = icon(p.sym); b.append(document.createTextNode(p.text));
      b.onclick = () => { if (b.classList.contains('done')) return; symBtn.forEach(x => x.classList.remove('sel')); b.classList.add('sel'); sel = p; };
      left.append(b); symBtn.set(p, b);
    }
    const order = [...task.pairs].sort((a, b) => ((a.god.length * 7) % 5) - ((b.god.length * 7) % 5) || a.god.localeCompare(b.god));
    for (const p of order) {
      const b = el('button', null, p.god);
      b.onclick = () => {
        if (b.classList.contains('done') || !sel) { if (!sel) { fb.className = ''; fb.textContent = 'Klikk et symbol først.'; } return; }
        if (sel !== p) { mistakes++; b.classList.add('wrong'); setTimeout(() => b.classList.remove('wrong'), 600); fb.className = 'bad'; fb.textContent = task.wrong; return; }
        b.classList.add('done'); symBtn.get(p).classList.remove('sel'); symBtn.get(p).classList.add('done'); sel = null;
        fb.className = 'good'; fb.textContent = p.more;
        if (--left_n === 0) {
          fb.textContent = p.more + ' ' + task.done;
          action('Fortsett ▸', () => { window.__solve = null; res({ first: mistakes === 0, mistakes }); });
        }
      };
      right.append(b); godBtn.set(p, b);
    }
    wrap.append(left, right);
    $('options').append(wrap);
    window.__solve = async () => {
      for (const p of task.pairs) { symBtn.get(p).click(); godBtn.get(p).click(); }
      await new Promise(r => setTimeout(r, 30));
      $('actions').querySelector('button')?.click();
    };
  });
}
