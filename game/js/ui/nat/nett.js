// Food chain and food web (naturfag 8, akt 1, q2). Three phases in one SVG:
//  1. chain:  click a producer, then who eats it, and so on – four links in a row;
//  2. web:    draw more arrows (click the one eaten, then the eater) until `webNeed` more are found;
//  3. remove: click the species that disappears; its arrows go grey and the others show what changes.
// task = { prompt texts, species: { id: { name, icon, x, y, role } }, edges: [[eaten, eater]], removed: { id: text } }
// Resolves { first } (true if no wrong arrow was tried).
const CSS = `
.nett svg { width: 100%; display: block; background: linear-gradient(#dfeef0, #c9ddd2 70%, #b9a98a); border-radius: 10px; }
.nett .sp { cursor: pointer; }
.nett .sp rect { fill: #fbf8ef; stroke: #5a6a5a; stroke-width: 1.5; }
.nett .sp.p rect { fill: #e2f2d4; }
.nett .sp.sel rect { stroke: #d8742a; stroke-width: 3; }
.nett .sp.chain rect { fill: #fff0b8; }
.nett .sp.gone { opacity: .35; }
.nett .sp text { font: 600 12px system-ui, sans-serif; fill: #1d2433; }
.nett .sp .ic { font-size: 16px; }
.nett .sp .nm.two { font-size: 11px; }
.nett .note { font: 700 12px system-ui, sans-serif; fill: #a8392e; }
.nett line.e { stroke: #2a5a8a; stroke-width: 2.2; }
.nett line.e.chain { stroke: #d8742a; stroke-width: 3; }
.nett line.e.gone { stroke: #9a9a9a; stroke-dasharray: 4 4; }
.nett .dec { font: 600 12px system-ui, sans-serif; fill: #3a2a18; }
.nett-info { margin-top: 6px; font-weight: 700; }
`;
const style = () => { if (!document.getElementById('nett-css')) { const s = document.createElement('style'); s.id = 'nett-css'; s.textContent = CSS; document.head.append(s); } };
const NS = 'http://www.w3.org/2000/svg';
const svgEl = (tag, attrs = {}, text) => { const e = document.createElementNS(NS, tag); for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v); if (text != null) e.textContent = text; return e; };
const W = 132, H = 36;   // node size

export function runNett({ task, el, $, action, webNeed = 6, gone = 'frosk' }) {
  style();
  return new Promise(res => {
    const fb = $('feedback'), info = el('div', 'nett-info');
    const S = task.species, has = (a, b) => task.edges.some(([x, y]) => x === a && y === b);
    const svg = svgEl('svg', { viewBox: '0 0 600 360' });
    const defs = svgEl('defs'), mk = (id, color) => {
      const m = svgEl('marker', { id, viewBox: '0 0 10 10', refX: 9, refY: 5, markerWidth: 7, markerHeight: 7, orient: 'auto-start-reverse' });
      m.append(svgEl('path', { d: 'M0 0 L10 5 L0 10 z', fill: color })); defs.append(m);
    };
    mk('nett-a', '#2a5a8a'); mk('nett-c', '#d8742a'); mk('nett-g', '#9a9a9a');
    svg.append(defs);
    const lines = svgEl('g'), nodes = svgEl('g');
    svg.append(svgEl('rect', { x: 0, y: 332, width: 600, height: 28, fill: '#8a7556' }), svgEl('text', { x: 300, y: 350, 'text-anchor': 'middle', class: 'dec' }, '🍄 ' + task.decomposers), lines, nodes);

    const drawn = new Map();       // 'a>b' → line
    function arrow(a, b, cls) {
      const A = S[a], B = S[b], dx = B.x - A.x, dy = B.y - A.y;
      // stop at the node boxes' edges
      const t = Math.min(dx ? (W / 2 + 3) / Math.abs(dx) : 9, dy ? (H / 2 + 3) / Math.abs(dy) : 9);
      const l = svgEl('line', { x1: A.x + dx * t, y1: A.y + dy * t, x2: B.x - dx * t, y2: B.y - dy * t, class: 'e ' + cls, 'marker-end': `url(#nett-${cls === 'chain' ? 'c' : 'a'})` });
      lines.append(l); drawn.set(a + '>' + b, l);
    }
    const nodeEl = {};
    for (const [id, s] of Object.entries(S)) {
      const g = svgEl('g', { class: 'sp ' + s.role, transform: `translate(${s.x - W / 2} ${s.y - H / 2})` });
      g.append(svgEl('rect', { width: W, height: H, rx: 9 }), svgEl('text', { x: 8, y: 23, class: 'ic' }, s.icon));
      // a long name goes on two lines, split before a parenthesis: «Øyenstikkar» / «(larve)»
      const cut = s.name.indexOf(' (');
      const rows = cut > 0 ? [s.name.slice(0, cut), s.name.slice(cut + 1)] : [s.name];
      rows.forEach((r, i) => g.append(svgEl('text', { x: 32, y: rows.length === 1 ? 22 : 15 + i * 13, class: rows.length === 1 ? 'nm' : 'nm two' }, r)));
      g.onclick = () => click(id);
      nodes.append(g); nodeEl[id] = g;
    }

    let phase = 'chain', chain = [], sel = null, extra = 0, mistakes = 0;
    $('text').textContent = task.chainPrompt;
    const say = (cls, t) => { fb.className = cls; fb.textContent = t; };
    const update = () => {
      info.textContent = phase === 'chain' ? `Kjede: ${chain.map(id => S[id].name).join(' → ') || '…'}`
        : phase === 'web' ? `Piler i nettet: ${drawn.size} (${Math.min(extra, webNeed)} av ${webNeed} nye)` : '';
    };
    function click(id) {
      if (phase === 'chain') {
        if (!chain.length) {
          if (S[id].role !== 'p') { mistakes++; return say('bad', task.chainStart); }
          chain.push(id); nodeEl[id].classList.add('chain'); say('', ''); return update();
        }
        const last = chain[chain.length - 1];
        if (chain.includes(id)) return;
        if (!has(last, id)) { mistakes++; return say('bad', has(id, last) ? task.backwards : task.wrong.replace('{b}', S[id].name.toLowerCase()).replace('{a}', S[last].name.toLowerCase())); }
        chain.push(id); nodeEl[id].classList.add('chain'); arrow(last, id, 'chain'); say('', '');
        if (chain.length === 4) {
          say('good', task.chainDone); phase = 'pause';
          action('Fortsett ▸', () => { $('actions').replaceChildren(); phase = 'web'; $('text').textContent = task.webPrompt; say('', ''); update(); });
        }
        return update();
      }
      if (phase === 'web') {
        if (!sel) { sel = id; nodeEl[id].classList.add('sel'); return; }
        const a = sel; nodeEl[a].classList.remove('sel'); sel = null;
        if (a === id || drawn.has(a + '>' + id)) return;
        if (!has(a, id)) { mistakes++; return say('bad', has(id, a) ? task.backwards : task.wrong.replace('{b}', S[id].name.toLowerCase()).replace('{a}', S[a].name.toLowerCase())); }
        arrow(a, id, ''); extra++; say('good', `${S[id].name} et ${S[a].name.toLowerCase()}.`); update();
        if (extra >= webNeed) {
          for (const [x, y] of task.edges) if (!drawn.has(x + '>' + y)) arrow(x, y, '');   // show the rest of the model
          say('good', task.webDone); phase = 'pause';
          action('Fortsett ▸', () => { $('actions').replaceChildren(); phase = 'remove'; $('text').textContent = task.removePrompt; say('', ''); update(); });
        }
        return;
      }
      if (phase === 'remove') {
        if (id !== gone) return say('bad', task.removePrompt);
        phase = 'done'; nodeEl[id].classList.add('gone');
        for (const [k, l] of drawn) if (k.split('>').includes(id)) { l.setAttribute('class', 'e gone'); l.setAttribute('marker-end', 'url(#nett-g)'); }
        for (const [sp, t] of Object.entries(task.removed)) nodes.append(svgEl('text', { x: S[sp].x - W / 2 + 4, y: S[sp].y + H / 2 + 13, class: 'note' }, t));
        say('good', task.removeDone);
        action('Fortsett ▸', () => { window.__solve = null; res({ first: mistakes === 0 }); });
      }
    }
    update();
    $('options').append(el('div', 'nett'), info);
    $('options').querySelector('.nett').append(svg);
    // squeeze any name that would still reach past the right edge of its box
    for (const t of svg.querySelectorAll('.sp .nm')) {
      const room = W - 32 - 6;
      if (t.getComputedTextLength() > room) { t.setAttribute('textLength', room); t.setAttribute('lengthAdjust', 'spacingAndGlyphs'); }
    }
    // test hook: build a valid chain, the web and remove the species
    window.__solve = async () => {
      const wait = () => new Promise(r => setTimeout(r, 30));
      const next = () => $('actions').querySelector('button')?.click();
      for (const id of ['algar', 'mygg', 'oyenstikkar', 'abbor']) click(id);
      await wait(); next(); await wait();
      for (const [a, b] of task.edges) if (phase === 'web' && !drawn.has(a + '>' + b)) { click(a); click(b); }
      await wait(); next(); await wait();
      click(gone); await wait(); next();
    };
  });
}
