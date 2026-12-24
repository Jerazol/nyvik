// A small home-made block editor (naturfag 10, akt 3, q3 – plan 5.2): at most eight lines of blocks
// with dropdowns («sett … til», «gjenta», «hvis»), a ▶ button, and a graph. The same program can be
// shown as readable code text. Runs entirely in the browser: a simulation of mountain hares that turn
// white in autumn while the snow comes a day later every year. Predators find hares whose fur does not
// match the ground; survivors have young that inherit when they turn white; a few young mutate.
// Rule: change one setting at a time. The task is done when the pupil has raised only the mutation
// rate and seen the hares keep up better with the snow. The simulation says on the graph that it is a model.
// task = { prompt, result, again, wrongRule, tooMany, small, done } (texts; {g} {d} {a} {b} are filled in).
// Resolves { first, runs: [{ mu, vision, gens, lag }] }.
const CSS = `
.kode { display: grid; grid-template-columns: 1.3fr 1fr; gap: 10px; align-items: start; }
.kode .prog { background: #232a36; border-radius: 10px; padding: 7px; min-height: 218px; }
.kode .blk { display: flex; align-items: center; gap: 5px; flex-wrap: wrap; font-size: 12.5px; color: #10141c; padding: 3px 8px; margin: 2px 0; border-radius: 6px; font-weight: 600; }
.kode .blk.sett { background: #f0a050; } .kode .blk.loop { background: #e8c84a; } .kode .blk.hvis { background: #6aa0e8; }
.kode .blk.fast { background: #b8c4d0; font-weight: 500; }
.kode .blk.in { margin-left: 18px; }
.kode .blk .n { font-family: ui-monospace, monospace; font-size: 10px; opacity: .55; width: 10px; }
.kode select { font: inherit; font-size: 12px; padding: 1px 3px; border-radius: 5px; border: 1px solid #10141c55; background: #fffbe8; }
.kode select.bad { outline: 2px solid #e04030; }
.kode pre { margin: 0; color: #d8e4f0; font: 11.5px/1.5 ui-monospace, monospace; white-space: pre-wrap; padding: 4px 6px; }
.kode pre .k { color: #f0c060; } .kode pre .v { color: #8ad08a; } .kode pre .c { color: #8a96a8; }
.kode .kbar { display: flex; gap: 6px; margin-top: 6px; }
.kode .kbar button { font: inherit; font-size: 13px; padding: 5px 12px; border: 0; border-radius: 8px; cursor: pointer; }
.kode .kbar .run { background: #3a9a4a; color: #fff; font-weight: 700; } .kode .kbar .run:disabled { opacity: .5; }
.kode .kbar .view { background: #e9e1c8; color: #2a2a22; }
.kode svg { width: 100%; display: block; background: #f7f4ea; border-radius: 10px; }
.kode .res { font-size: 12.5px; margin-top: 4px; color: #2a2a22; min-height: 32px; }
`;
const style = () => { if (!document.getElementById('kode-css')) { const s = document.createElement('style'); s.id = 'kode-css'; s.textContent = CSS; document.head.append(s); } };
const NS = 'http://www.w3.org/2000/svg';
const svgEl = (tag, attrs = {}, text) => { const e = document.createElementNS(NS, tag); for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v); if (text != null) e.textContent = text; return e; };

const MU = [['0 %', 0], ['1 %', 0.01], ['5 %', 0.05], ['20 %', 0.2]];
const VISION = [['dårlig', 0.2], ['middels', 0.5], ['skarpt', 0.8]];
const GENS = [['10', 10], ['30', 30], ['60', 60]];
const RULES = ['får den flere unger', 'tar rovdyret den lettere', 'skjer ingenting'], RULE_OK = 1;
const RULE_CODE = ['unger = unger + 1', 'fanget = tilfeldig() < rovdyrsyn * avvik', '// ingenting'];

// The model. Each hare carries one number: the day in autumn it turns white (0 = when the snow came
// in the first year). Three runs with different random seeds are averaged so the curve is smooth.
export function simulate({ mu, vision, gens }, N = 300) {
  const runs = [11, 23, 37].map(seed => {
    let s = seed;
    const rnd = () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
    const gauss = () => (rnd() + rnd() + rnd() + rnd() + rnd() + rnd() - 3) * 1.41;
    let pop = Array.from({ length: N }, () => gauss() * 2);
    const white = [];
    for (let g = 0; g <= gens; g++) {
      const snow = g;                                         // the snow comes one day later each year
      white.push(pop.reduce((a, b) => a + b, 0) / N);
      if (g === gens) break;
      // hvis pelsen ikke passer til bakken: rovdyret ser haren lettere
      const alive = pop.filter(m => rnd() < (1 - vision * Math.min(1, Math.abs(snow - m) / 10)) * 0.9);
      // de som overlever, får unger med samme pelsskifte – og noen unger muterer
      pop = Array.from({ length: N }, () => alive[Math.floor(rnd() * alive.length)] + (rnd() < mu ? gauss() * 4 : 0));
    }
    return white;
  });
  return runs[0].map((_, g) => runs.reduce((a, r) => a + r[g], 0) / runs.length);
}

export function runKode({ task, el, $, action }) {
  style();
  return new Promise(res => {
    $('text').textContent = task.prompt;
    const fb = $('feedback'), wrap = el('div', 'kode');
    const sel = (opts, val) => { const s = el('select'); opts.forEach(([l], i) => { const o = el('option', null, l); o.value = i; s.append(o); }); s.value = val; return s; };
    const sMu = sel(MU, 1), sVis = sel(VISION, 1), sGen = sel(GENS, 1);
    const sRule = sel([['velg …'], ...RULES.map(o => [o])], 0);
    const prog = el('div', 'prog'), blocks = el('div'), pre = el('pre');
    let n = 0;
    const blk = (cls, ...parts) => { const b = el('div', 'blk ' + cls); b.append(el('span', 'n', String(++n)), ...parts.map(p => (typeof p === 'string' ? document.createTextNode(p) : p))); blocks.append(b); };
    blk('sett', 'sett mutasjonsrate til', sMu);
    blk('sett', 'sett rovdyrsyn til', sVis);
    blk('sett', 'sett generasjoner til', sGen);
    blk('loop', 'gjenta generasjoner ganger:');
    blk('fast in', 'snøen kommer én dag senere enn i fjor');
    blk('hvis in', 'hvis pelsen ikke passer til bakken, så', sRule);
    blk('fast in', 'de overlevende får unger som arver pelsskiftet');
    blk('fast in', 'noen unger muterer (mutasjonsrate)');
    prog.append(blocks);
    const view = el('button', 'view', '</> Vis som kode'), run = el('button', 'run', '▶ Kjør');
    const bar = el('div', 'kbar'); bar.append(run, view);
    const left = el('div'); left.append(prog, bar);
    const code = () => {
      const v = (s, list) => list[+s.value][1];
      const rule = RULE_CODE[+sRule.value - 1] ?? '???';
      pre.innerHTML = [
        `<span class="k">let</span> mutasjonsrate = <span class="v">${v(sMu, MU)}</span>`,
        `<span class="k">let</span> rovdyrsyn = <span class="v">${v(sVis, VISION)}</span>`,
        `<span class="k">let</span> generasjoner = <span class="v">${v(sGen, GENS)}</span>`,
        `<span class="k">for</span> (g = 0; g &lt; generasjoner; g++) {`,
        `  snødag = snødag + 1`,
        `  <span class="k">for</span> (hare <span class="k">of</span> harer) <span class="k">if</span> (hare.hvitDag != snødag) ${rule}`,
        `  harer = ungerAv(overlevende, mutasjonsrate)`,
        `}  <span class="c">// alt kjører i nettleseren din</span>`,
      ].join('\n');
    };
    let asCode = false;
    view.onclick = () => { asCode = !asCode; code(); prog.replaceChildren(asCode ? pre : blocks); view.textContent = asCode ? '▦ Vis som blokker' : '</> Vis som kode'; };
    [sMu, sVis, sGen, sRule].forEach(s => s.addEventListener('change', () => { s.classList.remove('bad'); code(); }));

    // the graph: days after the first snow (y) over generations (x)
    const W = 260, H = 236, L = 30, B = 24, T = 26;
    const svg = svgEl('svg', { viewBox: `0 0 ${W} ${H}` });
    const right = el('div'), resText = el('div', 'res');
    right.append(svg, resText);
    let prev = null;
    function axes(gens) {
      svg.replaceChildren();
      const x = g => L + g / gens * (W - L - 8), y = d => H - B - d / gens * (H - B - T);
      svg.append(svgEl('text', { x: L + 8, y: T + 46, 'font-size': 10, 'font-style': 'italic', fill: '#8a6a3a' }, 'Modell – ikke virkeligheten'),
        svgEl('line', { x1: L, y1: T - 4, x2: L, y2: H - B, stroke: '#3a3428' }), svgEl('line', { x1: L, y1: H - B, x2: W - 6, y2: H - B, stroke: '#3a3428' }),
        svgEl('text', { x: W - 6, y: H - 6, 'text-anchor': 'end', 'font-size': 9.5, fill: '#3a3428' }, 'generasjoner →'),
        svgEl('text', { x: 4, y: T - 8, 'font-size': 9.5, fill: '#3a3428' }, 'dag om høsten ↑'));
      for (const g of [0, gens / 2, gens]) svg.append(svgEl('text', { x: x(g), y: H - B + 11, 'text-anchor': 'middle', 'font-size': 9, fill: '#6a6250' }, g));
      // legend
      const leg = (yy, col, dash, t) => svg.append(svgEl('line', { x1: L + 8, y1: yy, x2: L + 24, y2: yy, stroke: col, 'stroke-width': 2.5, 'stroke-dasharray': dash }),
        svgEl('text', { x: L + 28, y: yy + 3.5, 'font-size': 9.5, fill: '#2a2a22' }, t));
      leg(T + 4, '#4a8ad0', '5 3', 'snøen kommer');
      leg(T + 17, '#8a5a2a', '', 'harene blir hvite');
      if (prev) leg(T + 30, '#b0aaa0', '', 'forrige kjøring');
      return { x, y };
    }
    const line = (pts, col, dash = '') => svgEl('polyline', { points: pts.map(p => p.join(',')).join(' '), fill: 'none', stroke: col, 'stroke-width': 2.5, 'stroke-dasharray': dash, 'stroke-linejoin': 'round' });
    axes(30);

    const runs = [];
    let mistakes = 0, finished = false;
    const params = () => ({ mu: MU[+sMu.value][1], vision: VISION[+sVis.value][1], gens: GENS[+sGen.value][1], i: [+sMu.value, +sVis.value, +sGen.value] });
    run.onclick = () => {
      if (finished) return;
      if (+sRule.value !== RULE_OK + 1) { mistakes++; sRule.classList.add('bad'); fb.className = 'bad'; fb.textContent = task.wrongRule; return; }
      const p = params(), last = runs[runs.length - 1];
      const changed = last ? p.i.filter((v, k) => v !== last.i[k]).length : 0;
      if (changed > 1) { mistakes++; fb.className = 'bad'; fb.textContent = task.tooMany; return; }
      const white = simulate(p), lag = Math.round(p.gens - white[p.gens]);
      const r = { ...p, white, lag }; runs.push(r);
      // draw: previous hares in grey, the snow, then this run's hares, animated
      const { x, y } = axes(p.gens);
      if (prev && prev.gens === p.gens) svg.append(line(prev.white.map((w, g) => [x(g), y(Math.max(0, w))]), '#b0aaa0'));
      svg.append(line([[x(0), y(0)], [x(p.gens), y(p.gens)]], '#4a8ad0', '5 3'));
      const hl = line([], '#8a5a2a'); svg.append(hl);
      run.disabled = true;
      const t0 = performance.now(), D = 1100;
      const tick = now => {
        const k = Math.min(1, (now - t0) / D), upto = Math.round(k * p.gens);
        hl.setAttribute('points', white.slice(0, upto + 1).map((w, g) => `${x(g)},${y(Math.max(0, w))}`).join(' '));
        if (k < 1) return requestAnimationFrame(tick);
        run.disabled = false; prev = r; report(r, last);
      };
      requestAnimationFrame(tick);
    };
    function report(r, last) {
      resText.textContent = task.result.replace('{g}', r.gens).replace('{d}', r.lag);
      const onlyMuUp = last && r.i[0] > last.i[0] && r.i[1] === last.i[1] && r.i[2] === last.i[2];
      if (onlyMuUp && last.lag - r.lag >= 2) {
        finished = true; run.disabled = true;
        fb.className = 'good'; fb.textContent = task.done.replace('{a}', last.lag).replace('{b}', r.lag);
        action('Fortsett ▸', () => { window.__solve = null; res({ first: mistakes === 0, runs: runs.map(({ mu, vision, gens, lag }) => ({ mu, vision, gens, lag })) }); });
      } else if (onlyMuUp) { fb.className = 'bad'; fb.textContent = task.small; }
      else { fb.className = ''; fb.textContent = task.again; }
    }
    code();
    wrap.append(left, right);
    $('options').append(wrap);
    window.__solve = async () => {
      const wait = ms => new Promise(r => setTimeout(r, ms));
      sRule.value = String(RULE_OK + 1); sRule.dispatchEvent(new Event('change'));
      view.click(); await wait(200); view.click();
      run.click(); while (run.disabled) await wait(50);
      sMu.value = '3'; sMu.dispatchEvent(new Event('change'));
      run.click(); while (!finished) await wait(50);
      await wait(30); $('actions').querySelector('button')?.click();
    };
  });
}
