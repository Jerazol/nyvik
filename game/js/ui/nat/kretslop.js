// The carbon cycle (naturfag 8, akt 1, q4 and the revision in q7). Four places: the air, a plant, a
// person (and other animals), and a rotting log with decomposers. One token at a time appears at a
// place («CO₂», «O₂», «Sukker» …) with a question; click the place it goes to. A right answer draws a
// labelled arrow, a wrong one gives the move's hint. When every move is done the loop is closed.
// task = { prompt, nodes: { id: { name, icon } }, moves: [{ token, badge?, from, to, via, q, hint }], done }
// Resolves { first } (true if no wrong place was clicked).
const CSS = `
.kretslop svg { width: 100%; display: block; background: linear-gradient(#dcecf8, #e8f0dc 60%, #d8ccb0); border-radius: 10px; }
.kretslop .nd { cursor: pointer; }
.kretslop .nd rect { fill: #fbf8ef; stroke: #5a6a5a; stroke-width: 1.5; }
.kretslop .nd.from rect { fill: #fff0b8; stroke: #d8742a; stroke-width: 3; }
.kretslop .nd text { font: 700 13px system-ui, sans-serif; fill: #1d2433; }
.kretslop .nd .ic { font-size: 24px; }
.kretslop .tok circle { fill: #2a5a8a; } .kretslop .tok text { font: 800 11px system-ui, sans-serif; fill: #fff; }
.kretslop path.a { fill: none; stroke-width: 2.4; }
.kretslop .lab { font: 700 11px system-ui, sans-serif; fill: #1d2433; paint-order: stroke; stroke: #fbf8ef; stroke-width: 4px; }
`;
const style = () => { if (!document.getElementById('kretslop-css')) { const s = document.createElement('style'); s.id = 'kretslop-css'; s.textContent = CSS; document.head.append(s); } };
const NS = 'http://www.w3.org/2000/svg';
const svgEl = (tag, attrs = {}, text) => { const e = document.createElementNS(NS, tag); for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v); if (text != null) e.textContent = text; return e; };
const POS = { luft: [300, 46], plante: [100, 176], dyr: [500, 176], stokk: [300, 302] };
const W = 176, H = 54;
// where the token sits next to each place, away from the arrows
const TOK = { luft: [W / 2 + 26, 0], plante: [-W / 2 + 18, -H / 2 - 16], dyr: [W / 2 - 18, -H / 2 - 16], stokk: [-W / 2 - 26, 0] };
const COLOUR = { 'CO₂': '#6a6a72', 'O₂': '#2a7ad8' };

export function runKretslop({ task, el, $, action }) {
  style();
  return new Promise(res => {
    const fb = $('feedback'), wrap = el('div', 'kretslop');
    const svg = svgEl('svg', { viewBox: '0 0 600 340' });
    const defs = svgEl('defs');
    for (const [id, c] of [['k-co2', COLOUR['CO₂']], ['k-o2', COLOUR['O₂']], ['k-mat', '#8a5a2a']]) {
      const m = svgEl('marker', { id, viewBox: '0 0 10 10', refX: 9, refY: 5, markerWidth: 7, markerHeight: 7, orient: 'auto-start-reverse' });
      m.append(svgEl('path', { d: 'M0 0 L10 5 L0 10 z', fill: c })); defs.append(m);
    }
    const arrows = svgEl('g'), nodesG = svgEl('g'), tok = svgEl('g', { class: 'tok' });
    svg.append(defs, arrows, nodesG, tok);
    const nodes = {};
    for (const [id, n] of Object.entries(task.nodes)) {
      const [x, y] = POS[id], g = svgEl('g', { class: 'nd', transform: `translate(${x - W / 2} ${y - H / 2})` });
      const name = svgEl('text', { x: 44, y: 32 }, n.name);
      g.append(svgEl('rect', { width: W, height: H, rx: 12 }), svgEl('text', { class: 'ic', x: 10, y: 35 }, n.icon), name);
      g.onclick = () => pick(id);
      nodesG.append(g); nodes[id] = g;
    }
    const tc = svgEl('circle', { r: 20 }), tt = svgEl('text', { 'text-anchor': 'middle', y: 4 });
    tok.append(tc, tt);
    // an arrow between two places, bent a little so arrows both ways do not overlap
    function arrow(m) {
      const [x1, y1] = POS[m.from], [x2, y2] = POS[m.to];
      const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L;
      const pad = Math.min(W / 2 / Math.max(Math.abs(ux), 0.01), H / 2 / Math.max(Math.abs(uy), 0.01)) + 6;
      const ax = x1 + ux * pad, ay = y1 + uy * pad, bx = x2 - ux * pad, by = y2 - uy * pad;
      const nx = -uy * 44, ny = ux * 44, cx = (ax + bx) / 2 + nx, cy = (ay + by) / 2 + ny;
      const kind = m.token === 'CO₂' ? 'co2' : m.token === 'O₂' ? 'o2' : 'mat';
      const colour = COLOUR[m.token] ?? '#8a5a2a';
      arrows.append(svgEl('path', { class: 'a', d: `M${ax} ${ay} Q${cx} ${cy} ${bx} ${by}`, stroke: colour, 'marker-end': `url(#k-${kind})` }),
        svgEl('text', { class: 'lab', x: (ax + bx) / 2 + nx * 0.75, y: (ay + by) / 2 + ny * 0.75 + 4, 'text-anchor': 'middle' }, `${m.token} · ${m.via}`));
    }
    let i = 0, mistakes = 0;
    function show() {
      const m = task.moves[i];
      Object.values(nodes).forEach(n => n.classList.remove('from'));
      nodes[m.from].classList.add('from');
      const [x, y] = POS[m.from];
      tok.setAttribute('transform', `translate(${x + TOK[m.from][0]} ${y + TOK[m.from][1]})`);
      tc.style.fill = COLOUR[m.token] ?? '#8a5a2a';
      tt.textContent = m.badge ?? m.token;
      $('text').textContent = m.q;
    }
    function pick(id) {
      if (i >= task.moves.length) return;
      const m = task.moves[i];
      if (id === m.from) return;
      if (id !== m.to) { mistakes++; fb.className = 'bad'; fb.textContent = m.hint; return; }
      arrow(m); fb.className = 'good'; fb.textContent = `${m.token}: ${task.nodes[m.from].name} → ${task.nodes[m.to].name} (${m.via})`;
      if (++i < task.moves.length) return show();
      Object.values(nodes).forEach(n => n.classList.remove('from'));
      tok.setAttribute('visibility', 'hidden');
      $('text').textContent = task.prompt; fb.textContent = task.done;
      action('Fortsett ▸', () => { window.__solve = null; res({ first: mistakes === 0 }); });
    }
    wrap.append(svg);
    $('options').append(wrap);
    // squeeze a long name into its box
    for (const t of svg.querySelectorAll('.nd text:not(.ic)')) if (t.getComputedTextLength() > W - 52) { t.setAttribute('textLength', W - 52); t.setAttribute('lengthAdjust', 'spacingAndGlyphs'); }
    show();
    window.__solve = () => { while (i < task.moves.length) pick(task.moves[i].to); setTimeout(() => $('actions').querySelector('button')?.click(), 50); };
  });
}
