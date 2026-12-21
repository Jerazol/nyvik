// The pupil's own footprint (10. trinn, akt 3): one choice per row, and a meter that shows
// «lite / middels / mye». No right answers and no exact numbers. Resolves { level, picks }.
const CSS = `
.fot { display: grid; gap: 8px; }
.fot .row { display: grid; grid-template-columns: 110px 1fr; gap: 8px; align-items: center; }
.fot .row b { font-size: 13px; }
.fot .opts { display: flex; flex-wrap: wrap; gap: 5px; }
.fot .opts button { border: 2px solid #c9bc9e; border-radius: 8px; background: #fff; color: #1d2433; padding: 5px 8px; font-size: 12.5px; cursor: pointer; }
.fot .opts button.on { border-color: #4a7fb5; background: #e4eef9; }
.fot .meter { height: 16px; border-radius: 8px; background: linear-gradient(90deg, #3d8b5a, #e0b020, #c0392b); position: relative; margin-top: 6px; }
.fot .needle { position: absolute; top: -4px; width: 6px; height: 24px; border-radius: 3px; background: #1d2433; transform: translateX(-50%); transition: left .4s; }
.fot .lvl { font-weight: 800; text-align: center; }
@media (max-width: 560px) { .fot .row { grid-template-columns: 1fr; } }
`;
const style = () => { if (!document.getElementById('fot-css')) { const s = document.createElement('style'); s.id = 'fot-css'; s.textContent = CSS; document.head.append(s); } };

export function runFotavtrykk({ task, el, $, action }) {
  style();
  return new Promise(res => {
    $('text').textContent = task.prompt;
    const wrap = el('div', 'fot'), picks = task.rows.map(() => null);
    const meter = el('div', 'meter'), needle = el('div', 'needle'), lvl = el('div', 'lvl', ' ');
    meter.append(needle);
    task.rows.forEach((r, i) => {
      const row = el('div', 'row'), opts = el('div', 'opts');
      r.options.forEach(([text, w], j) => {
        const b = el('button', null, text);
        b.onclick = () => { picks[i] = j; [...opts.children].forEach(x => x.classList.toggle('on', x === b)); update(); };
        opts.append(b);
      });
      row.append(el('b', null, r.label), opts); wrap.append(row);
    });
    wrap.append(meter, lvl);
    $('options').append(wrap);
    let level = 0;
    const done = action(task.done + ' ▸', () => { window.__solve = null; res({ level, picks: picks.map((j, i) => task.rows[i].options[j][0]) }); }, { disabled: true });
    function update() {
      const chosen = picks.filter(p => p != null);
      const score = picks.reduce((a, j, i) => a + (j == null ? 0 : task.rows[i].options[j][1]), 0);
      const frac = chosen.length ? score / (chosen.length * 2) : 0;
      needle.style.left = `${4 + frac * 92}%`;
      level = frac < 0.34 ? 0 : frac < 0.67 ? 1 : 2;
      lvl.textContent = chosen.length ? `Fotavtrykk: ${task.levels[level]}` : ' ';
      done.disabled = chosen.length < task.rows.length;
    }
    update();
    window.__solve = () => { wrap.querySelectorAll('.opts').forEach(o => o.children[1].click()); setTimeout(() => done.click(), 30); };
  });
}
