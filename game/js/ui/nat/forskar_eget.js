// The pupil's own experiment (naturfag 8, akt 2, q5).
//  runPlan   – a plan card fills in: question, independent, dependent and controlled variables, and a
//              hypothesis (any of them – the data will judge it).
//              task = { name, question, plan: { indep, dep, ctrl, hypos } }. Resolves { first, hypo, text }.
//  runTrials – run each condition three times (with realistic noise), a table with averages, a bar
//              chart, and the judgement: do the data support the hypothesis?
//              task = { name, run: { scene, unit, y, conds: [[label, mean, spread]], trials, action },
//                       judge: { prompt, options, right, wrong }, accept: [..] }
//              Resolves { first, rows: [[label, [values], avg]], judge }.
import { style, svgEl, autoSwitch, choice, next, say, bars, wait } from './forskar_ui.js';

const CSS = `
.eget .plan { background: #fbf8ef; border: 1px solid #d8d0b8; border-radius: 10px; padding: 6px 10px; color: #2a2a22; font-size: 13px; display: grid; gap: 2px; }
.eget .plan div b { color: #6a5a40; }
.eget .conds { display: flex; flex-wrap: wrap; gap: 6px; }
`;

export function runPlan(ctx) {
  const { task, el, $ } = ctx;
  style(); style('eget-css', CSS);
  const A = autoSwitch();
  window.__solve = A.solve;
  return new Promise(async res => {
    const wrap = el('div', 'fk eget'), plan = el('div', 'plan'), holder = el('div');
    const line = (k, v = '') => { const d = el('div'); d.append(el('b', null, k + ': '), v); plan.append(d); return d; };
    line('Problemstilling', task.question);
    const lI = line('Uavhengig variabel'), lD = line('Avhengig variabel'), lC = line('Kontrollerte variabler'), lH = line('Hypotese');
    wrap.append(plan, holder);
    $('options').append(wrap);
    const P = task.plan;
    let first = true;
    const set = (l, k, v) => l.replaceChildren(el('b', null, k + ': '), v);
    const i = await choice(ctx, A, holder, { ...P.indep, wrong: 'Det er ikke det du skal endre. Les problemstillingen en gang til.' });
    first &&= i.first; set(lI, 'Uavhengig variabel', P.indep.options[i.pick]); say(ctx, '', '');
    const d = await choice(ctx, A, holder, { ...P.dep, wrong: 'Hva er det du må måle for å svare på problemstillingen?' });
    first &&= d.first; set(lD, 'Avhengig variabel', P.dep.options[d.pick]); say(ctx, '', '');
    const c = await choice(ctx, A, holder, { ...P.ctrl, wrong: 'Kontrollerte variabler er det du holder likt – ikke det du endrer.' });
    first &&= c.first; set(lC, 'Kontrollerte variabler', c.pick.map(k => P.ctrl.options[k]).join(', ')); say(ctx, '', '');
    const h = await choice(ctx, A, holder, { prompt: 'Hva tror du skjer? Velg hypotesen din.', options: P.hypos });
    set(lH, 'Hypotese', P.hypos[h.pick]);
    holder.replaceChildren();
    say(ctx, 'good', 'Planen er klar. Nå: risikosjekk – så forsøket.');
    await next(ctx, A);
    window.__solve = null;
    res({ first, hypo: h.pick, text: [...plan.children].map(x => x.textContent).join('\n') });
  });
}

// ---- the drawings: SCENES[name](svg) → { set(cond index), run(t 0–1, value, cond) }
const SCENES = {
  papir(svg) {
    svg.append(svgEl('rect', { x: 20, y: 96, width: 110, height: 34, rx: 4, fill: '#6aa8d8', opacity: 0.6 }));
    const strip = svgEl('rect', { x: 64, y: 20, width: 22, height: 60, fill: '#f4f0e4', stroke: '#c8c0b0' });
    const cyl = svgEl('rect', { x: 196, y: 40, width: 34, height: 90, rx: 3, fill: 'none', stroke: '#e8f4f8', 'stroke-width': 2 });
    const fill = svgEl('rect', { x: 198, y: 128, width: 30, height: 0, fill: '#6aa8d8' });
    for (let k = 0; k <= 6; k++) svg.append(svgEl('line', { x1: 230, y1: 128 - k * 14, x2: 236, y2: 128 - k * 14, stroke: '#e8f4f8' }));
    svg.append(strip, fill, cyl);
    return {
      set(i) { strip.setAttribute('fill', ['#fbfbf4', '#f4ecd8', '#f0f4ea'][i] ?? '#fff'); fill.setAttribute('height', 0); strip.setAttribute('y', 20); strip.setAttribute('x', 64); },
      run(t, v) {
        const dip = t < 0.4 ? t / 0.4 : t < 0.6 ? 1 : 1 - (t - 0.6) / 0.4;
        strip.setAttribute('y', 20 + dip * 56); strip.setAttribute('x', 64 + Math.max(0, t - 0.6) / 0.4 * 136);
        const h = Math.max(0, (t - 0.75) / 0.25) * v * 1.4; fill.setAttribute('y', 128 - h); fill.setAttribute('height', h);
      },
    };
  },
  salt(svg) {
    const plates = [70, 220].map(x => { svg.append(svgEl('ellipse', { cx: x, cy: 120, rx: 52, ry: 10, fill: '#e8e8e4' })); return x; });
    const cube = svgEl('rect', { fill: '#d8f0ff', stroke: '#fff', rx: 3 }), puddle = svgEl('ellipse', { cy: 118, fill: '#9cc8e8', opacity: 0.7 });
    const salt = svgEl('g');
    for (let k = 0; k < 14; k++) salt.append(svgEl('circle', { cx: (k * 37) % 30 - 15, cy: (k * 13) % 8 - 2, r: 1.3, fill: '#fff' }));
    const clock = svgEl('text', { x: 150, y: 30, 'text-anchor': 'middle', fill: '#fff', 'font-size': 14, 'font-weight': 700 }, '');
    svg.append(puddle, cube, salt, clock);
    let cx = 70;
    const size = s => { cube.setAttribute('x', cx - s / 2); cube.setAttribute('y', 116 - s); cube.setAttribute('width', s); cube.setAttribute('height', s); };
    return {
      set(i) { cx = plates[i] ?? 70; size(40); puddle.setAttribute('cx', cx); puddle.setAttribute('rx', 0); puddle.setAttribute('ry', 0); salt.setAttribute('transform', `translate(${cx} 78)`); salt.style.display = i === 0 ? '' : 'none'; clock.textContent = ''; },
      run(t, v) { size(40 * (1 - t) + 1); puddle.setAttribute('rx', 8 + 30 * t); puddle.setAttribute('ry', 2 + 5 * t); salt.setAttribute('transform', `translate(${cx} ${78 + t * 36})`); clock.textContent = `${(v * t).toFixed(1)} min`; },
    };
  },
  musikk(svg) {
    svg.append(svgEl('rect', { x: 120, y: 112, width: 60, height: 18, rx: 8, fill: '#e0b090' }), svgEl('rect', { x: 120, y: 94, width: 60, height: 10, rx: 5, fill: '#e0b090' }));
    const ruler = svgEl('g');
    ruler.append(svgEl('rect', { x: -7, y: 0, width: 14, height: 120, fill: '#f0d860', stroke: '#a89040' }));
    for (let k = 0; k <= 30; k += 5) ruler.append(svgEl('line', { x1: -7, y1: k * 4, x2: 0, y2: k * 4, stroke: '#5a4a20' }), svgEl('text', { x: 2, y: k * 4 + 3, 'font-size': 6, fill: '#5a4a20' }, k));
    const notes = svgEl('text', { x: 40, y: 50, fill: '#f0c040', 'font-size': 26 }, '');
    svg.append(ruler, notes);
    let cond = 0;
    return {
      set(i) { cond = i; ruler.setAttribute('transform', 'translate(150 -14)'); notes.textContent = ['', '♪', '♫♪♫'][i] ?? ''; notes.setAttribute('font-size', [26, 22, 30][i] ?? 26); },
      run(t, v) { const d = t < 0.25 ? 0 : Math.min(1, (t - 0.25) / 0.5) * v * 4; ruler.setAttribute('transform', `translate(150 ${-14 + d})`); notes.setAttribute('y', 50 + Math.sin(t * 20) * (cond === 2 ? 6 : cond ? 2 : 0)); },
    };
  },
  plante(svg) {
    svg.append(svgEl('rect', { x: 120, y: 104, width: 50, height: 30, fill: '#a8543a' }));
    const stem = svgEl('path', { stroke: '#3e8a2a', 'stroke-width': 4, fill: 'none', 'stroke-linecap': 'round' });
    const leaf = svgEl('ellipse', { rx: 9, ry: 5, fill: '#3e8a2a' });
    const lamp = svgEl('g'); lamp.append(svgEl('circle', { r: 10, fill: '#fff4b0' }), svgEl('circle', { r: 18, fill: '#fff4b0', opacity: 0.25 }));
    const day = svgEl('text', { x: 20, y: 24, fill: '#fff', 'font-size': 13, 'font-weight': 700 }, '');
    svg.append(stem, leaf, lamp, day);
    const draw = (deg, h) => {
      const a = deg * Math.PI / 180, x1 = 145 + Math.sin(a) * h, y1 = 104 - Math.cos(a) * h;
      stem.setAttribute('d', `M145 104 Q145 ${104 - h * 0.6} ${x1} ${y1}`); leaf.setAttribute('cx', x1); leaf.setAttribute('cy', y1);
    };
    return {
      set(i) { lamp.setAttribute('transform', i === 0 ? 'translate(262 50)' : 'translate(145 18)'); draw(0, 24); day.textContent = ''; },
      run(t, v) { draw(v * t, 24 + 40 * t); day.textContent = `Dag ${Math.max(1, Math.ceil(t * 5))}`; },
    };
  },
};

export function runTrials(ctx) {
  const { task, el, $ } = ctx;
  style(); style('eget-css', CSS);
  const A = autoSwitch();
  window.__solve = A.solve;
  return new Promise(async res => {
    const R = task.run, N = R.trials ?? 3;
    $('text').textContent = `Gjør forsøket: ${N} ganger for hver gruppe. Klikk på en gruppe for å gjøre ett forsøk.`;
    const wrap = el('div', 'fk eget'), two = el('div', 'two'), left = el('div', 'col'), right = el('div', 'col'), conds = el('div', 'conds'), below = el('div', 'col');
    two.append(left, right); wrap.append(conds, two, below);
    $('options').append(wrap);
    const svg = svgEl('svg', { viewBox: '0 0 300 140' });
    svg.append(svgEl('rect', { width: 300, height: 140, fill: '#2c3440' }));
    const scene = SCENES[R.scene](svg);
    const label = svgEl('text', { x: 8, y: 134, fill: '#fff', 'font-size': 10 }, '');
    svg.append(label);
    left.append(svg);
    // the table: one row per group, one column per trial, and the average
    const table = el('table'), head = el('tr');
    head.append(el('th', null, R.y), ...Array.from({ length: N }, (_, k) => el('th', null, `${k + 1}`)), el('th', null, 'Snitt'));
    const vals = R.conds.map(() => []);
    const trs = R.conds.map(([l]) => { const tr = el('tr'); const cells = [el('td', null, l), ...Array.from({ length: N }, () => el('td', null, '')), el('td', 'avg', '')]; tr.append(...cells); return cells; });
    table.append(head, ...trs.map(c => { const tr = c[0].parentNode; return tr; }));
    right.append(table);
    const dec = R.unit === 'cm' || R.unit === 'min' ? 1 : 0;
    const round = v => Math.round(v * 10 ** dec) / 10 ** dec;
    const mean = a => round(a.reduce((s, x) => s + x, 0) / a.length);
    let busy = false, left_ = R.conds.length * N, finish;
    const allDone = new Promise(r => { finish = r; });
    const btns = R.conds.map(([l, m, sd], i) => {
      const b = el('button', 'b', `▶ ${l}`);
      b.onclick = async () => {
        if (busy || vals[i].length >= N) return;
        busy = true; btns.forEach(x => { x.disabled = true; });
        const v = Math.max(0, round(m + (Math.random() * 2 - 1) * sd));
        scene.set(i); label.textContent = `${l} · forsøk ${vals[i].length + 1}: ${R.action}`;
        const T = A.on ? 30 : 1300, t0 = performance.now();
        await new Promise(done => { const f = now => { const t = Math.min(1, (now - t0) / T); scene.run(t, v, i); if (t < 1) requestAnimationFrame(f); else done(); }; requestAnimationFrame(f); });
        vals[i].push(v); trs[i][vals[i].length].textContent = String(v).replace('.', ',');
        if (vals[i].length === N) trs[i][N + 1].textContent = String(mean(vals[i])).replace('.', ',');
        label.textContent = `${l}: ${String(v).replace('.', ',')} ${R.unit}`;
        busy = false; btns.forEach((x, j) => { x.disabled = vals[j].length >= N; });
        if (--left_ === 0) finish();
      };
      conds.append(b); return b;
    });
    A.set(async () => { for (let i = 0; i < btns.length; i++) for (let k = 0; k < N; k++) { btns[i].click(); while (busy) await wait(20); } });
    await allDone;
    conds.remove();
    const avgs = R.conds.map(([l], i) => [l, mean(vals[i])]);
    left.replaceChildren(bars(avgs.map(([l, v]) => [l.replace(/ \(.*\)/, ''), v]), { unit: R.y }));
    const J = task.judge;
    const r = await choice(ctx, A, below, { prompt: J.prompt, options: J.options, accept: task.accept, wrong: J.wrong, done: J.right, keepOrder: true });
    await next(ctx, A);
    window.__solve = null;
    res({ first: r.first, rows: R.conds.map(([l], i) => [l, vals[i], avgs[i][1]]), judge: r.pick });
  });
}
