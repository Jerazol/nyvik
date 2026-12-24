// Dialektkartet (norsk 10, akt 3 «Målstriden», q1). Two steps in one mini-game:
//   1) place six speakers on a simple map of Norway's four main dialect areas (click a card, then an area);
//   2) for each speaker, pick the two features you heard (two of four chips).
// The map is a schematic: the outline of Norway clipped into four areas by simple lines of latitude and
// longitude. It is a model and says so on the map.
//   const r = await ui.custom(by, 'kart', ctx => runKart({ ...ctx, task }));
// task = { prompt, featurePrompt, regions: [{ id, label, color }], speakers: [{ id, name, quote, region, hint,
//          features: [[text, true|false], …] }], wrong, done }
// Resolves { first, placed: { id: region }, mistakes, features: { id: [texts] } }. Test hook: window.__solve.
import { style, autoSwitch, say, esc } from './nor_ui.js';

const CSS = `
.kart { display: grid; grid-template-columns: 260px minmax(0, 1fr); gap: 12px; align-items: start; }
@media (max-width: 820px) { .kart { grid-template-columns: 1fr; } }
.kart svg { width: 100%; max-height: calc(100vh - 300px); min-height: 240px; background: #dfeaf2; border-radius: 10px; }
.kart .area { cursor: pointer; transition: opacity .15s; }
.kart .area:hover { opacity: .85; }
.kart .cards { display: grid; gap: 6px; }
.kart .who { font: inherit; text-align: left; font-size: 13.5px; padding: 6px 8px; border-radius: 8px; border: 1px solid #d8d0b8; background: #fbf8ef; cursor: pointer; color: #2a2a22; }
.kart .who b { display: block; }
.kart .who small { display: block; color: #5a4a30; font-style: italic; }
.kart .who.sel { border-color: #3a6ab0; background: #e1ecf8; }
.kart .who.done { opacity: .55; }
.kart .who.wrong { background: #f8dcd4; }
.kart .feat { display: grid; gap: 8px; grid-template-columns: 1fr 1fr; }
@media (max-width: 820px) { .kart .feat { grid-template-columns: 1fr; } }
.kart .feat .card { padding: 7px 10px; font-size: 13.5px; }
.kart .feat .card .row { margin-top: 4px; }
`;
// lon/lat → map coordinates (viewBox 0 0 600 600; a degree of longitude is about half a degree of latitude up here)
const P = (lon, lat) => [((lon - 4) * 22).toFixed(1), ((71.4 - lat) * 44).toFixed(1)];
const OUTLINE = [
  [11.4, 59.0], [10.6, 59.3], [10.5, 59.9], [10.2, 59.1], [9.6, 59.0], [8.6, 58.3], [7.0, 58.0], [5.6, 58.7], [5.2, 59.4],
  [5.1, 60.4], [4.9, 61.0], [5.0, 61.9], [5.6, 62.3], [6.2, 62.5], [7.0, 62.8], [8.0, 63.2], [9.0, 63.6], [10.0, 64.0],
  [10.8, 64.8], [12.0, 65.5], [12.6, 66.2], [13.6, 67.3], [14.5, 68.2], [15.5, 68.8], [16.5, 69.2], [18.0, 69.7],
  [19.5, 70.0], [21.0, 70.2], [23.0, 70.7], [25.0, 71.1], [27.0, 70.9], [29.0, 70.6], [31.0, 70.3], [30.0, 69.8],
  [29.0, 69.6], [28.6, 69.0], [25.7, 69.0], [23.0, 68.7], [21.0, 69.1], [20.0, 68.4], [18.0, 68.4], [16.5, 67.7],
  [15.4, 66.2], [14.4, 65.1], [13.9, 64.4], [12.6, 63.8], [12.1, 63.0], [12.2, 61.6], [12.6, 61.0], [12.3, 60.3], [11.8, 59.8],
];
// each area as a rectangle in lon/lat, clipped by the outline
const BOXES = { nord: [0, 65.2, 40, 75], trond: [0, 62.85, 40, 65.2], vest: [0, 50, 8.3, 62.85], ost: [8.3, 50, 40, 62.85] };
const LABEL_AT = { nord: [20.5, 69.5], trond: [11.0, 64.0], vest: [6.6, 60.6], ost: [10.6, 61.2] };

export function runKart(ctx) {
  const { el, $, task } = ctx;
  style(); style('kart-css', CSS);
  const A = autoSwitch(); window.__solve = A.solve;
  $('text').textContent = task.prompt;
  const box = el('div', 'nr'); $('options').append(box);
  const wrap = el('div', 'kart'); box.append(wrap);
  const cards = el('div', 'cards'); wrap.append(cards);
  const right = el('div', 'col'); wrap.append(right);
  const NS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(NS, 'svg'); svg.setAttribute('viewBox', '0 0 600 600'); right.append(svg);
  const outline = OUTLINE.map(([a, b]) => P(a, b).join(',')).join(' ');
  svg.innerHTML = `<defs><clipPath id="kart-clip"><polygon points="${outline}"/></clipPath></defs>`
    + task.regions.map(r => { const [x0, y0, x1, y1] = BOXES[r.id], [ax, ay] = P(x0, y1), [bx, by] = P(x1, y0);
      return `<rect class="area" data-r="${r.id}" x="${ax}" y="${ay}" width="${bx - ax}" height="${by - ay}" fill="${r.color}" clip-path="url(#kart-clip)"/>`; }).join('')
    + `<polygon points="${outline}" fill="none" stroke="#3a4a5a" stroke-width="1.5"/>`
    + task.regions.map(r => { const [x, y] = P(...LABEL_AT[r.id]); return `<text x="${x}" y="${y}" text-anchor="middle" font-size="24" font-weight="700" fill="#1d2433" pointer-events="none">${esc(r.label)}</text>`; }).join('')
    + `<text x="590" y="590" text-anchor="end" font-size="16" fill="#3a4a5a">Forenklet modell – grensene er ikke skarpe</text>`
    + `<g id="kart-pins"></g>`;
  const pins = svg.querySelector('#kart-pins');
  const placed = {}, btn = {};
  let sel = null, first = true, mistakes = 0;
  const pin = (sp, rid, k) => {
    const [x, y] = P(...LABEL_AT[rid]);
    const t = document.createElementNS(NS, 'text');
    t.setAttribute('x', x); t.setAttribute('y', +y + 26 + k * 22); t.setAttribute('text-anchor', 'middle'); t.setAttribute('font-size', '19'); t.setAttribute('fill', '#1d2433');
    t.textContent = '● ' + sp.name; t.dataset.who = sp.id; pins.append(t);
  };
  const redraw = () => { pins.replaceChildren(); const n = {}; for (const sp of task.speakers) if (placed[sp.id]) { const r = placed[sp.id]; pin(sp, r, n[r] = (n[r] ?? -1) + 1); } };
  for (const sp of task.speakers) {
    const b = el('button', 'who'); b.innerHTML = `<b>${esc(sp.name)}</b><small>«${esc(sp.quote)}»</small>`;
    b.onclick = () => { if (b.classList.contains('done')) return; sel = sp; for (const x of Object.values(btn)) x.classList.remove('sel'); b.classList.add('sel'); say(ctx, '', `Hvor kommer ${sp.name} fra? Trykk på et område på kartet.`); };
    btn[sp.id] = b; cards.append(b);
  }
  let resolve; const out = new Promise(r => { resolve = r; });
  const place = rid => {
    if (!sel) { say(ctx, 'bad', 'Velg en person først.'); return; }
    const sp = sel; sel = null; btn[sp.id].classList.remove('sel');
    if (rid !== sp.region) {
      first = false; mistakes++; btn[sp.id].classList.add('wrong');
      say(ctx, 'bad', sp.hint ?? task.wrong ?? 'Ikke helt. Hør på hvordan personen sier «jeg» og «ikke».'); return;
    }
    btn[sp.id].classList.remove('wrong'); btn[sp.id].classList.add('done'); placed[sp.id] = rid;
    redraw();
    say(ctx, 'good', `Riktig: ${sp.name} snakker ${task.regions.find(r => r.id === rid).label.toLowerCase()}.`);
    if (task.speakers.every(s => placed[s.id])) setTimeout(features, 500);
    else A.set(solveStep);
  };
  svg.querySelectorAll('.area').forEach(a => { a.onclick = () => place(a.dataset.r); });
  const solveStep = () => { const sp = task.speakers.find(s => !placed[s.id]); if (sp) { btn[sp.id].click(); place(sp.region); } };
  A.set(solveStep);

  // step 2: two features per speaker
  function features() {
    wrap.remove();
    $('text').textContent = task.featurePrompt;
    say(ctx, '', '');
    const f = el('div', 'feat'); box.append(f);
    const chosen = {}, okAll = {}, chips = {};
    for (const sp of task.speakers) {
      const card = el('div', 'card'); card.innerHTML = `<b>${esc(sp.name)}</b> <small>(${esc(task.regions.find(r => r.id === sp.region).label)})</small><br><i>«${esc(sp.quote)}»</i>`;
      const row = el('div', 'row'); card.append(row); f.append(card);
      chosen[sp.id] = new Set();
      chips[sp.id] = sp.features.map(([t], i) => {
        const c = el('span', 'chip', t);
        c.onclick = () => { const s = chosen[sp.id]; s.has(i) ? s.delete(i) : s.add(i); c.classList.toggle('sel', s.has(i)); say(ctx, '', ''); };
        return c;
      });
      const order = chips[sp.id].map((_, i) => i);
      for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
      for (const i of order) row.append(chips[sp.id][i]);
      okAll[sp.id] = sp.features.map((x, i) => x[1] ? i : -1).filter(i => i >= 0);
    }
    const go = el('button', 'b go', 'Sjekk ▸'); box.append(go);
    go.onclick = () => {
      const bad = task.speakers.filter(sp => { const s = chosen[sp.id], ok = okAll[sp.id]; return s.size !== ok.length || ok.some(i => !s.has(i)); });
      if (bad.length) { first = false; mistakes++; say(ctx, 'bad', `Sjekk ${bad.map(b => b.name).join(', ')}: Velg de to trekkene du faktisk hører i replikken.`); return; }
      go.remove(); say(ctx, 'good', task.done ?? 'Bra! Du hørte forskjellene.');
      const next = el('button', 'b go', 'Fortsett ▸'); box.append(next);
      next.onclick = () => resolve({ first, placed, mistakes, features: Object.fromEntries(task.speakers.map(sp => [sp.id, [...chosen[sp.id]].map(i => sp.features[i][0])])) });
      A.set(() => next.click());
    };
    A.set(() => {
      for (const sp of task.speakers) okAll[sp.id].forEach(i => { if (!chosen[sp.id].has(i)) chips[sp.id][i].click(); });
      go.click();
    });
  }
  return out;
}
