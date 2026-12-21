// Time glimpse «Statsbudsjettet»: share out 100 kroner between the big posts of the state budget,
// then compare with roughly how Norway actually does it.
import { enterPresses } from './enter.js';
export function run(G, g) {
  const { el } = G.ui;
  return new Promise(res => {
    const box = el('div', 'tally panel budget');
    box.append(el('div', 'forge-title', g.title));
    const info = el('div', 'tally-info');
    const rows = el('div', 'budget-rows');
    const vals = g.posts.map(() => Math.floor(100 / g.posts.length));
    vals[0] += 100 - vals.reduce((a, b) => a + b, 0);
    const inputs = g.posts.map((p, i) => {
      const row = el('div', 'budget-row');
      const r = el('input'); r.type = 'range'; r.min = 0; r.max = 60; r.value = vals[i];
      const out = el('b', null, vals[i] + ' kr');
      r.oninput = () => { vals[i] = +r.value; out.textContent = vals[i] + ' kr'; upd(); };
      row.append(el('span', null, p.name), r, out); rows.append(row);
      return r;
    });
    const done = el('button', null, 'Ferdig ▸');
    const upd = () => {
      const sum = vals.reduce((a, b) => a + b, 0);
      info.textContent = sum === 100 ? 'Du har fordelt alle 100 kronene.' : `Du har fordelt ${sum} av 100 kroner. ${sum > 100 ? 'Det er for mye!' : 'Fordel resten.'}`;
      done.disabled = sum !== 100;
    };
    done.onclick = () => {
      rows.replaceChildren();
      for (const [i, p] of g.posts.entries()) {
        const row = el('div', 'tally-row');
        const mine = el('div', 'tally-bar'); mine.style.width = vals[i] * 2 + '%';
        const real = el('div', 'tally-bar win'); real.style.width = p.real * 2 + '%';
        const bars = el('div', 'budget-bars'); bars.append(mine, real);
        row.append(el('span', null, p.name), bars, el('b', null, `${vals[i]} / ca. ${p.real}`)); rows.append(row);
      }
      info.textContent = g.compare;
      done.textContent = 'Fortsett ▸'; done.disabled = false;
      done.onclick = () => { box.remove(); res(vals); };
    };
    box.append(info, rows, done); enterPresses(done);
    document.body.append(box);
    upd();
    window.__budget = { solve: () => { g.posts.forEach((p, i) => { inputs[i].value = p.real; inputs[i].oninput(); }); done.click(); done.click(); } };
  });
}
