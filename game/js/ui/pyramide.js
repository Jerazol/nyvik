// «Eldrebølgen»: Nyvik's population by age group, animated from one year to another.
// Plain DOM bars (no chart library), lazy-loaded only by the quest that uses it.
// g = { title, from, to, groups: [{ name, a, b }], note, ratio: { label } }
import { enterPresses } from './enter.js';

export function run(G, g) {
  const { el } = G.ui;
  return new Promise(res => {
    const box = el('div', 'tally panel pyramid');
    box.append(el('div', 'forge-title', g.title));
    const year = el('div', 'pyr-year', String(g.from));
    const rows = el('div', 'pyr-rows');
    const max = Math.max(...g.groups.flatMap(x => [x.a, x.b]));
    const bars = g.groups.map(x => {
      const row = el('div', 'pyr-row'), bar = el('div', 'pyr-bar'), n = el('b');
      row.append(el('span', null, x.name), el('div', 'pyr-track'), n);
      row.children[1].append(bar); rows.append(row);
      return { x, bar, n };
    });
    // workers (20–66) per person aged 80+
    const ratio = el('div', 'pyr-ratio');
    const work = g.groups.find(x => x.work), old = g.groups.find(x => x.old);
    const show = t => {
      const y = Math.round(g.from + (g.to - g.from) * t);
      year.textContent = String(y);
      for (const { x, bar, n } of bars) { const v = Math.round(x.a + (x.b - x.a) * t); bar.style.width = (v / max * 100) + '%'; n.textContent = v; }
      if (work && old) {
        const w = work.a + (work.b - work.a) * t, o = old.a + (old.b - old.a) * t;
        ratio.textContent = `${g.ratio.label}: ${(w / o).toFixed(1).replace('.', ',')}`;
      }
    };
    const info = el('div', 'tally-info', g.note);
    const btn = el('button', null, 'Spill av ▸');
    let played = false, raf = 0;
    const finish = () => { cancelAnimationFrame(raf); show(1); played = true; btn.textContent = 'Fortsett ▸'; btn.disabled = false; };
    btn.onclick = () => {
      if (played) { box.remove(); res(); return; }
      btn.disabled = true;
      const t0 = performance.now(), dur = matchMedia('(prefers-reduced-motion: reduce)').matches ? 400 : 6000;
      const tick = now => { const t = Math.min(1, (now - t0) / dur); show(t); if (t < 1) raf = requestAnimationFrame(tick); else finish(); };
      raf = requestAnimationFrame(tick);
    };
    box.append(year, rows, ratio, info, btn); enterPresses(btn);
    document.body.append(box);
    show(0);
    window.__pyramid = { solve: () => { finish(); btn.click(); } };
  });
}
