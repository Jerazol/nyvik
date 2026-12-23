// Two potato fields and the late blight (naturfag 8, akt 1, q6). Field A: one variety everywhere
// (clones, all with the same genes). Field B: four varieties mixed, and only some of them are
// susceptible. Press the button and the blight spreads from plant to plant; in A it takes the whole
// field, in B it stops at the resistant plants.
// task = { prompt, fieldA, fieldB, start, varieties: [names], result ('{a}', '{b}', '{n}'), done }.
// Resolves { first: true }.
const CSS = `
.potet svg { width: 100%; display: block; background: #b89a6a; border-radius: 10px; }
.potet .btns { margin: 8px 0; }
.potet .btns button { font: inherit; font-size: 15px; padding: 7px 14px; background: #e9e1c8; color: #2a2a22; border: 0; border-radius: 8px; cursor: pointer; }
.potet .btns button:disabled { opacity: .4; cursor: default; }
.potet .key { display: flex; gap: 12px; flex-wrap: wrap; font-size: 12px; margin-top: 4px; }
.potet .key span::before { content: ''; display: inline-block; width: 10px; height: 10px; border-radius: 50%; margin-right: 4px; background: var(--c); border: 1px solid #2a3a1a; vertical-align: -1px; }
`;
const style = () => { if (!document.getElementById('potet-css')) { const s = document.createElement('style'); s.id = 'potet-css'; s.textContent = CSS; document.head.append(s); } };
const NS = 'http://www.w3.org/2000/svg';
const svgEl = (tag, attrs = {}, text) => { const e = document.createElementNS(NS, tag); for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v); if (text != null) e.textContent = text; return e; };

// the varieties look alike, but their flowers differ: white, purple, pink and blue
const COLS = 7, ROWS = 5, LEAF = '#3e7a2a', VAR = ['#f4f4ee', '#8a5ad0', '#e07ab0', '#6a9ae0'];
const SICK = [true, false, false, true];      // which of the four varieties the blight can take (B)

export function runPotet({ task, el, $, action }) {
  style();
  return new Promise(res => {
    $('text').textContent = task.prompt;
    const fb = $('feedback'), wrap = el('div', 'potet');
    const svg = svgEl('svg', { viewBox: '0 0 600 240' });
    let seed = 11;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
    const fields = [0, 1].map(f => {
      const x0 = 20 + f * 300, plants = [];
      svg.append(svgEl('text', { x: x0 + 130, y: 22, 'text-anchor': 'middle', 'font-size': 14, 'font-weight': 800, fill: '#2a2018' }, f ? task.fieldB : task.fieldA));
      for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
        const v = f ? Math.floor(rnd() * 4) : 0;
        const x = x0 + 18 + c * 37, y = 50 + r * 38;
        const g = svgEl('g', { transform: `translate(${x} ${y})` });
        const leaves = [-8, 0, 8].map((dx, k) => svgEl('circle', { cx: dx, cy: k === 1 ? -5 : 0, r: 9, fill: LEAF }));
        const flower = svgEl('circle', { cx: 0, cy: -7, r: 4.5, fill: VAR[v], stroke: '#2a3a1a', 'stroke-width': 0.8 });
        g.append(...leaves, flower); svg.append(g);
        plants.push({ r, c, v, leaves, flower, sick: false, can: f ? SICK[v] : true });
      }
      return plants;
    });
    const btns = el('div', 'btns'), go = el('button', null, task.start);
    const key = el('div', 'key');
    task.varieties.forEach((n, i) => { const s = el('span', null, n); s.style.setProperty('--c', VAR[i]); key.append(s); });
    go.onclick = () => {
      go.disabled = true;
      // the blight lands on the same three spots in both fields (a resistant plant does not get it),
      // then spreads to susceptible neighbours each round
      const starts = [[1, 1], [3, 4], [0, 5]];
      const infect = p => { p.sick = true; p.leaves.forEach(l => l.setAttribute('fill', '#5a4228')); p.flower.setAttribute('visibility', 'hidden'); };
      for (const plants of fields) for (const [r, c] of starts) { const p = plants.find(q => q.r === r && q.c === c); if (p.can) infect(p); }
      let round = 0;
      const step = () => {
        let spread = false;
        for (const plants of fields) {
          const now = plants.filter(p => p.sick);
          for (const p of now) for (const q of plants) {
            if (!q.sick && q.can && Math.abs(q.r - p.r) + Math.abs(q.c - p.c) === 1) { infect(q); spread = true; }
          }
        }
        if (spread && ++round < 20) return setTimeout(step, 260);
        const a = fields[0].filter(p => p.sick).length, b = fields[1].filter(p => p.sick).length;
        fb.className = 'good'; fb.textContent = task.result.replace('{a}', a).replace('{b}', b).replace(/\{n\}/g, COLS * ROWS);
        action('Fortsett ▸', () => { window.__solve = null; res({ first: true, a, b }); });
      };
      setTimeout(step, 400);
    };
    btns.append(go);
    wrap.append(svg, key, btns);
    $('options').append(wrap);
    window.__solve = async () => { go.click(); while (!$('actions').querySelector('button')) await new Promise(r => setTimeout(r, 100)); $('actions').querySelector('button').click(); };
  });
}
