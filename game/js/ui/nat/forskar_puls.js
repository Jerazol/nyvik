// Measuring pulse (naturfag 8, akt 2, q3). You count Petter's pulse yourself: a heart beats for
// 15 seconds and you tap once per beat (click or space); the count × 4 is beats per minute. Kaja and
// Even measure the other four the same way. Everyone does jumping jacks for a minute, and Petter is
// measured again. A table with the average fills in, then a bar chart (rest / after) and a conclusion.
// task = { prompt, people: [[name, rest, after]], others, jump, afterPrompt, conclude: { prompt, options, correct, wrong, right } }
// Resolves { first, rows: [[name, rest, after]], avg: [rest, after] }.
import { style, svgEl, autoSwitch, choice, next, say, bars, wait } from './forskar_ui.js';

const CSS = `
.puls .stage { display: grid; justify-items: center; gap: 6px; background: #2c3440; border-radius: 10px; padding: 8px; color: #fff; }
.puls .stage svg { width: 150px; height: 112px; }
.puls .heart { cursor: pointer; transform-origin: 75px 60px; transition: transform .08s; }
.puls .heart.beat { transform: scale(1.14); }
.puls .big { font-size: 15px; font-weight: 700; }
.puls .tap { font: inherit; font-size: 15px; font-weight: 700; padding: 8px 22px; border-radius: 22px; border: 0; background: #d84a4a; color: #fff; cursor: pointer; }
.puls .tap:disabled { opacity: .4; cursor: default; }
.puls td.me { background: #fff4d8; }
`;
const avg = a => Math.round(a.reduce((s, x) => s + x, 0) / a.length);

export function runPuls(ctx) {
  const { task, el, $ } = ctx;
  style(); style('puls-css', CSS);
  const A = autoSwitch();
  window.__solve = A.solve;
  return new Promise(async res => {
    $('text').textContent = task.prompt;
    const wrap = el('div', 'fk puls'), two = el('div', 'two'), left = el('div', 'col'), right = el('div', 'col'), below = el('div', 'col');
    two.append(left, right); wrap.append(two, below);
    $('options').append(wrap);

    // ---- the stage: a heart that beats, a 15-second ring, the count
    const stage = el('div', 'stage');
    const svg = svgEl('svg', { viewBox: '0 0 150 112' });
    const ring = svgEl('circle', { cx: 75, cy: 58, r: 50, fill: 'none', stroke: '#5a6a7a', 'stroke-width': 6 });
    const arc = svgEl('circle', { cx: 75, cy: 58, r: 50, fill: 'none', stroke: '#f0c040', 'stroke-width': 6, 'stroke-dasharray': `0 ${Math.PI * 100}`, transform: 'rotate(-90 75 58)' });
    const heart = svgEl('path', { class: 'heart', d: 'M75 88 C40 64 44 34 62 34 C70 34 74 40 75 44 C76 40 80 34 88 34 C106 34 110 64 75 88 Z', fill: '#d84a4a' });
    svg.append(ring, arc, heart);
    const timeText = el('div', 'big', '15 sekunder'), countText = el('div', null, 'Slag: 0');
    const tap = el('button', 'tap', '♥ Slag!');
    tap.disabled = true;
    stage.append(svg, timeText, countText, tap);
    left.append(stage);

    // ---- the table
    const table = el('table');
    const head = el('tr'), head2 = el('tr');
    head.append(el('th', null, ''));
    for (const h of ['Hvile', 'Etter sprellemann']) { const th = el('th', null, h); th.colSpan = 2; th.style.textAlign = 'center'; head.append(th); }
    head2.append(el('th', null, ''), ...['per 15 s', 'per min', 'per 15 s', 'per min'].map(h => el('th', null, h)));
    const rows = task.people.map(([name]) => { const tr = el('tr'); const cells = [0, 1, 2, 3, 4].map(i => el('td', null, i ? '' : name)); tr.append(...cells); return { tr, cells }; });
    const avgRow = el('tr'); const avgCells = [0, 1, 2, 3, 4].map(i => el('td', 'avg', i ? '' : 'Gjennomsnitt')); avgRow.append(...avgCells);
    table.append(head, head2, ...rows.map(r => r.tr), avgRow);
    right.append(table);
    const data = task.people.map(([name]) => [name, null, null]);
    const put = (i, phase, beats) => {
      const c = rows[i].cells, k = phase === 0 ? 1 : 3;
      c[k].textContent = beats; c[k + 1].textContent = beats * 4; data[i][1 + phase] = beats * 4;
      const col = data.map(d => d[1 + phase]).filter(v => v != null);
      if (col.length === data.length) { avgCells[k + 1].textContent = avg(col); }
    };

    // ---- one counting session: 15 s, a beat every 15/n seconds (a little uneven, like a real pulse)
    function count(bpm) {
      return new Promise(done => {
        const n = Math.round(bpm / 4), T = 15000;
        let taps = 0, beatNo = 0, t0 = 0, stop = false;
        countText.textContent = 'Slag: 0';
        const beatAt = k => (k + 0.5) * T / n + (Math.sin(k * 2.3) * 0.06) * T / n;
        const onTap = () => { if (tap.disabled) return; taps++; countText.textContent = `Slag: ${taps}`; };
        tap.onclick = onTap; heart.onclick = onTap;
        const onKey = e => { if (e.code === 'Space') { e.preventDefault(); e.stopPropagation(); onTap(); } };
        addEventListener('keydown', onKey, true);
        const finish = () => {
          stop = true; tap.disabled = true; removeEventListener('keydown', onKey, true);
          timeText.textContent = 'Tiden er ute!'; arc.setAttribute('stroke-dasharray', `${Math.PI * 100} 0`);
          done({ taps, n });
        };
        const startBtn = ctx.action('Start 15 sekunder ▸', () => {
          ctx.$('actions').replaceChildren();
          tap.disabled = false; tap.focus();
          t0 = performance.now();
          const frame = now => {
            if (stop) return;
            const t = now - t0;
            while (beatNo < n && t >= beatAt(beatNo)) { beatNo++; heart.classList.add('beat'); setTimeout(() => heart.classList.remove('beat'), 120); }
            arc.setAttribute('stroke-dasharray', `${Math.min(1, t / T) * Math.PI * 100} ${Math.PI * 100}`);
            timeText.textContent = `${Math.max(0, Math.ceil((T - t) / 1000))} sekunder`;
            if (t >= T) return finish();
            requestAnimationFrame(frame);
          };
          requestAnimationFrame(frame);
        });
        A.set(() => { startBtn.click(); setTimeout(() => { taps = n; countText.textContent = `Slag: ${n}`; finish(); }, 60); });
      });
    }
    async function measure(i, phase) {
      const bpm = task.people[i][1 + phase];
      for (;;) {
        rows[i].cells[0].classList.add('me');
        const { taps, n } = await count(bpm);
        if (taps >= Math.max(5, n * 0.5)) {
          put(i, phase, taps);
          rows[i].cells[0].classList.remove('me');
          if (Math.abs(taps - n) > 2) say(ctx, 'bad', `Du telte ${taps} slag, men Kaja telte ${n}. Det er en feilkilde – vi teller ikke alltid likt. Vi bruker tallet ditt.`);
          else say(ctx, 'good', `${taps} slag på 15 sekunder × 4 = ${taps * 4} slag i minuttet.`);
          return;
        }
        say(ctx, 'bad', `Du telte bare ${taps} slag. Trykk hver gang hjertet slår – prøv igjen.`);
        timeText.textContent = '15 sekunder';
      }
    }
    async function others(phase) {
      $('text').textContent = task.others;
      for (let i = 1; i < task.people.length; i++) {
        await wait(A.on ? 20 : 380);
        put(i, phase, Math.round(task.people[i][1 + phase] / 4));
      }
    }

    // ---- the run
    await measure(0, 0);
    await next(ctx, A, 'Mål de andre ▸');
    await others(0);
    await next(ctx, A, 'Sprellemann! ▸');
    $('text').textContent = task.jump;
    say(ctx, '', '');
    for (let k = 0; k < 8; k++) { heart.classList.toggle('beat'); timeText.textContent = `${k % 2 ? '🙆' : '🙅'}  ${Math.round((k + 1) / 8 * 60)} s`; await wait(A.on ? 10 : 320); }
    heart.classList.remove('beat');
    timeText.textContent = '15 sekunder';
    $('text').textContent = task.afterPrompt;
    await measure(0, 1);
    await next(ctx, A, 'Mål de andre ▸');
    await others(1);
    // ---- the chart and the conclusion
    const groups = data.map(([n, r, a]) => [n, r, a]);
    groups.push(['Snitt', avg(data.map(d => d[1])), avg(data.map(d => d[2]))]);
    left.replaceChildren(bars(groups, { yMax: 180, unit: 'slag/min', series: ['Hvile', 'Etter sprellemann'] }));
    say(ctx, '', '');
    const c = task.conclude;
    const r = await choice(ctx, A, below, { prompt: c.prompt, options: c.options, right: c.correct, wrong: c.wrong, done: c.right });
    await next(ctx, A);
    window.__solve = null;
    res({ first: r.first, rows: data, avg: [avg(data.map(d => d[1])), avg(data.map(d => d[2]))] });
  });
}
