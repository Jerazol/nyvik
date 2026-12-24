// Small shared pieces for the mini-games of naturfag 8, akt 2 (Forskarlaget): one stylesheet, an SVG
// helper, a choice step (one right answer, several right answers, or any answer) and a «Fortsett» button.
// Every mini-game has a test hook: window.__solve() turns on «auto», and each step then clicks its own
// right answer. Steps register what «auto» should do with A.kick.
const CSS = `
.fk { display: grid; gap: 8px; }
.fk .row { display: flex; flex-wrap: wrap; gap: 6px; }
.fk .col { display: grid; gap: 6px; }
.fk button.b { font: inherit; font-size: 14px; padding: 6px 10px; background: #f4efe2; color: #2a2a22; border: 1px solid #d8d0b8; border-radius: 8px; cursor: pointer; text-align: left; }
.fk button.b:hover:not(:disabled) { border-color: #2a2a22; }
.fk button.b:disabled { opacity: .5; cursor: default; }
.fk button.b.sel { background: #e1ecf8; border-color: #3a6ab0; }
.fk button.b.right { background: #c8ecc0; opacity: 1; } .fk button.b.wrong { background: #f4c8c0; }
.fk button.go { background: #2a3a5a; color: #fff; border-color: #2a3a5a; justify-self: start; }
.fk .lbl { font-size: 12px; font-weight: 700; color: #6a5a40; text-transform: uppercase; letter-spacing: .04em; }
.fk table { width: 100%; border-collapse: collapse; font-size: 13px; background: #fbf8ef; color: #2a2a22; }
.fk th, .fk td { border: 1px solid #d8d0b8; padding: 3px 6px; text-align: right; }
.fk th:first-child, .fk td:first-child { text-align: left; }
.fk th { background: #e9e1c8; }
.fk td.avg { font-weight: 700; background: #f4ecd0; }
.fk svg { width: 100%; display: block; border-radius: 10px; }
.fk .two { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; align-items: start; }
@media (max-width: 700px) { .fk .two { grid-template-columns: 1fr; } }
`;
export function style(id = 'fk-css', text = CSS) {
  if (document.getElementById(id)) return;
  const s = document.createElement('style'); s.id = id; s.textContent = text; document.head.append(s);
}
const NS = 'http://www.w3.org/2000/svg';
export const svgEl = (tag, attrs = {}, text) => { const e = document.createElementNS(NS, tag); for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v); if (text != null) e.textContent = text; return e; };
export const wait = ms => new Promise(r => setTimeout(r, ms));

// The «auto» switch for the test hook.
export function autoSwitch() {
  const A = { on: false, kick: null };
  A.solve = async () => { A.on = true; A.kick?.(); };
  A.set = fn => { A.kick = fn; if (A.on) setTimeout(fn, window.__autoDelay ?? 40); };   // (tests may slow it down)
  return A;
}

export function say(ctx, cls, text) { const fb = ctx.$('feedback'); fb.className = cls; fb.textContent = text; }

// One choice step in `holder`. step = { prompt, options, right } where right is an index, an array of
// indices (pick all that fit, then «Sjekk») or undefined (any answer); or { accept: [..] } – one pick,
// several answers count as right. Resolves { pick, first }.
export function choice(ctx, A, holder, step, { label, keep = false } = {}) {
  const { el, $ } = ctx;
  return new Promise(res => {
    if (step.prompt) $('text').textContent = step.prompt;
    const box = el('div', 'col');
    if (label) box.append(el('div', 'lbl', label));
    const multi = Array.isArray(step.right), picked = new Set();
    let first = true;
    const done = pick => {
      btns.forEach((b, i) => { b.disabled = true; if (multi ? step.right.includes(i) : i === pick) b.classList.add('right'); });
      if (check) check.remove();
      if (step.done) say(ctx, 'good', step.done);
      res({ pick, first });
    };
    const btns = step.options.map((o, i) => {
      const b = el('button', 'b', o);
      b.onclick = () => {
        if (b.disabled) return;
        if (multi) { picked.has(i) ? picked.delete(i) : picked.add(i); b.classList.toggle('sel', picked.has(i)); say(ctx, '', ''); return; }
        if (step.accept ? step.accept.includes(i) : (step.right === undefined || i === step.right)) return done(i);
        first = false; b.classList.add('wrong'); b.disabled = true;
        say(ctx, 'bad', step.wrong ?? 'Ikke helt. Prøv igjen!');
      };
      return b;
    });
    // the right answers have no fixed place: shuffle, unless any answer goes (e.g. a scale) or keepOrder
    const order = btns.map((_, i) => i);
    if ((step.right !== undefined || step.accept) && !step.keepOrder) for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
    for (const i of order) box.append(btns[i]);
    let check = null;
    if (multi) {
      check = el('button', 'b go', 'Sjekk ▸');
      check.onclick = () => {
        const ok = picked.size === step.right.length && step.right.every(i => picked.has(i));
        if (ok) return done([...picked].sort());
        first = false;
        const hits = [...picked].filter(i => step.right.includes(i)).length;
        say(ctx, 'bad', `Du har ${hits} av ${step.right.length} riktige${picked.size > hits ? ` og ${picked.size - hits} som ikke passer` : ''}. ` + (step.wrong ?? ''));
      };
      box.append(check);
    }
    if (keep) holder.append(box); else holder.replaceChildren(box);
    A.set(() => {
      if (multi) { step.right.forEach(i => btns[i].click()); check.click(); }
      else btns[step.accept?.[0] ?? step.right ?? 0].click();
    });
  });
}

// A «Fortsett» button in the action row; resolves when clicked.
export function next(ctx, A, label = 'Fortsett ▸') {
  return new Promise(res => {
    const b = ctx.action(label, () => { ctx.$('actions').replaceChildren(); res(); });
    ctx.setPrimary?.(() => b.click());
    A.set(() => b.click());
  });
}

// A bar chart: groups = [[label, value, colour?]], or with two series: [[label, a, b]] and series names.
export function bars(groups, { yMax, unit = '', series = null, w = 300, h = 160 } = {}) {
  const svg = svgEl('svg', { viewBox: `0 0 ${w} ${h}` });
  svg.append(svgEl('rect', { width: w, height: h, fill: '#fbf8ef' }));
  const top = unit ? 20 : 14, bottom = h - 28, left = 34, right = w - 8;
  // round the top of the axis up so the three ticks are round numbers
  const nice = raw => { const p = 10 ** Math.floor(Math.log10(raw)); return [1, 2, 2.5, 5, 10].map(k => k * p).find(k => k >= raw); };
  const max = yMax ?? 3 * nice(Math.max(1, ...groups.flatMap(g => g.slice(1).filter(v => typeof v === 'number'))) * 1.08 / 3);
  const y = v => bottom - v / max * (bottom - top);
  svg.append(svgEl('line', { x1: left, y1: bottom, x2: right, y2: bottom, stroke: '#2a2a22' }), svgEl('line', { x1: left, y1: top - 4, x2: left, y2: bottom, stroke: '#2a2a22' }));
  for (const k of [0, 1, 2, 3]) {
    const v = Math.round(k * max / 3);
    svg.append(svgEl('text', { x: left - 4, y: y(v) + 3, 'text-anchor': 'end', 'font-size': 9, fill: '#2a2a22' }, v));
    if (k) svg.append(svgEl('line', { x1: left, y1: y(v), x2: right, y2: y(v), stroke: '#e0d8c0' }));
  }
  const n = series ? series.length : 1, gw = (right - left) / groups.length, bw = Math.min(34, gw * 0.7 / n);
  const COL = ['#6a8ab0', '#d8742a', '#5a9a4a'];
  groups.forEach((g, gi) => {
    const cx = left + gw * (gi + 0.5);
    for (let s = 0; s < n; s++) {
      const v = g[1 + s]; if (typeof v !== 'number') continue;
      const x = cx - n * bw / 2 + s * bw;
      svg.append(svgEl('rect', { x: x + 1, y: y(v), width: bw - 2, height: bottom - y(v), fill: (!series && g[2]) || COL[s] }));
      svg.append(svgEl('text', { x: x + bw / 2, y: y(v) - 3, 'text-anchor': 'middle', 'font-size': 9, fill: '#2a2a22' }, Math.round(v * 10) / 10));
    }
    svg.append(svgEl('text', { x: cx, y: bottom + 12, 'text-anchor': 'middle', 'font-size': 9.5, fill: '#2a2a22' }, g[0]));
  });
  if (series) series.forEach((s, i) => {
    svg.append(svgEl('rect', { x: left + 6 + i * 92, y: h - 11, width: 9, height: 9, fill: COL[i] }), svgEl('text', { x: left + 18 + i * 92, y: h - 3, 'font-size': 9.5, fill: '#2a2a22' }, s));
  });
  if (unit) svg.append(svgEl('text', { x: 4, y: 10, 'font-size': 9, fill: '#6a5a40' }, unit));
  return svg;
}
