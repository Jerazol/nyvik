// Globe and lamp (naturfag 10, akt 1, q3 – Årstidene). The globe goes round the lamp; its axis tilts
// 23.4° and keeps pointing the same way in space. For a chosen month, place and tilt the panel shows the
// distance to the sun, the sun's height at noon and the day length, and a small picture of the noon sky.
// The pupil ticks off the goals (task.goals: June and December in Nyvik, no tilt, Tromsø in December),
// every new setting is a row in the table, and the conclusion is a choice (task.conclude).
// task = { prompt, months: {jun, sep, des, mar}, tilt: [on, off], places: [[name, lat]…], labels: {…},
//          goals: [{ id, text }], conclude: { prompt, options, correct, wrong, right } }.
// Resolves { first } (first = the conclusion was right the first time).
const CSS = `
.arstid { display: grid; grid-template-columns: 1.25fr 1fr; gap: 8px; align-items: start; }
.arstid svg { width: 100%; display: block; border-radius: 10px; }
.arstid .ctl { grid-column: 1 / -1; display: flex; flex-wrap: wrap; gap: 5px; }
.arstid .ctl button { font: inherit; font-size: 13px; padding: 5px 9px; background: #e9e1c8; color: #2a2a22; border: 0; border-radius: 7px; cursor: pointer; }
.arstid .ctl button.on { background: #2a5a8a; color: #fff; }
.arstid .ctl .sep { width: 10px; }
.arstid .goals { grid-column: 1 / -1; font-size: 13px; display: flex; flex-wrap: wrap; gap: 4px 14px; }
.arstid .goals span.ok { color: #2a7a2a; font-weight: 700; }
.arstid table { width: 100%; border-collapse: collapse; font-size: 12px; background: #fbf8ef; color: #2a2a22; grid-column: 1 / -1; }
.arstid th, .arstid td { border: 1px solid #d8d0b8; padding: 2px 5px; text-align: right; }
.arstid th { background: #e9e1c8; }
.arstid td:first-child, .arstid th:first-child { text-align: left; }
.arstid .opts { grid-column: 1 / -1; display: grid; gap: 6px; }
.arstid .opts button { text-align: left; font: inherit; font-size: 14px; padding: 7px 10px; background: #f4efe2; color: #2a2a22; border: 1px solid #d8d0b8; border-radius: 8px; cursor: pointer; }
.arstid .opts button.right { background: #c8ecc0; } .arstid .opts button.wrong { background: #f4c8c0; }
@media (max-width: 700px) { .arstid { grid-template-columns: 1fr; } }
`;
const style = () => { if (!document.getElementById('arstid-css')) { const s = document.createElement('style'); s.id = 'arstid-css'; s.textContent = CSS; document.head.append(s); } };
const NS = 'http://www.w3.org/2000/svg';
const svgEl = (tag, attrs = {}, text) => { const e = document.createElementNS(NS, tag); for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v); if (text != null) e.textContent = text; return e; };
const rad = d => d * Math.PI / 180;

const DECL = { jun: 1, sep: 0, des: -1, mar: 0 };                    // × 23.44° with the tilt on
const DIST = { jun: '152,0', sep: '150,2', des: '147,1', mar: '148,9' };   // million km, around the 21st
// where the globe is on the orbit (seen at a slant): June left, September front, December right, March back
const POS = { jun: [-1, 0], sep: [0, 1], des: [1, 0], mar: [0, -1] };

export function sunAt(month, lat, tilt) {
  const d = tilt ? 23.44 * DECL[month] : 0;
  const noon = 90 - lat + d;
  const c = -Math.tan(rad(lat)) * Math.tan(rad(d));
  const hours = c <= -1 ? 24 : c >= 1 ? 0 : 2 * Math.acos(c) * 180 / Math.PI / 15;
  return { noon, hours, dist: DIST[month] };
}
const fmtH = h => { const t = Math.round(h * 6) / 6, H = Math.floor(t), m = Math.round((t - H) * 60); return `${H} t ${String(m).padStart(2, '0')} min`; };

export function runArstid({ task, el, $, action }) {
  style();
  return new Promise(res => {
    const fb = $('feedback'), L = task.labels;
    const say = (cls, t) => { fb.className = cls; fb.textContent = t; };
    $('text').textContent = task.prompt;
    const wrap = el('div', 'arstid');
    let month = 'sep', tilt = true, place = 0, mistakes = 0, concluding = false;
    const done = new Set(), rows = new Map();

    // ---- the orbit
    const orbit = svgEl('svg', { viewBox: '0 0 300 190' });
    const O = { x: 150, y: 95, rx: 105, ry: 48 };
    orbit.append(svgEl('rect', { width: 300, height: 190, fill: '#1a2030' }),
      svgEl('ellipse', { cx: O.x, cy: O.y, rx: O.rx, ry: O.ry, fill: 'none', stroke: '#4a5a7a', 'stroke-dasharray': '3 4' }));
    for (const [m, [px, py]] of Object.entries(POS)) orbit.append(svgEl('text', { x: O.x + px * (O.rx + 4), y: O.y + py * (O.ry + 28) + (px ? 30 : 4), fill: '#8a9ab8', 'font-size': 10, 'text-anchor': 'middle' }, task.months[m]));
    orbit.append(svgEl('circle', { cx: O.x, cy: O.y, r: 15, fill: '#ffd860' }), svgEl('circle', { cx: O.x, cy: O.y, r: 24, fill: '#ffd860', opacity: 0.2 }));
    const globe = svgEl('g'); orbit.append(globe);

    // ---- the noon sky at the chosen place
    const sky = svgEl('svg', { viewBox: '0 0 200 190' });
    const skyBg = svgEl('rect', { width: 200, height: 130, fill: '#8ab8e0' });
    sky.append(skyBg, svgEl('rect', { y: 130, width: 200, height: 60, fill: '#5a6a4a' }));
    const arc = svgEl('path', { fill: 'none', stroke: '#fff', 'stroke-width': 1, 'stroke-dasharray': '2 3' });
    const sunDot = svgEl('circle', { r: 9, fill: '#ffe070', stroke: '#fff', 'stroke-width': 1 });
    const angle = svgEl('path', { fill: 'none', stroke: '#fff', 'stroke-width': 1.5 });
    const read = [0, 1, 2].map(i => svgEl('text', { x: 8, y: 150 + i * 15, fill: '#fff', 'font-size': 11 }));
    const angText = svgEl('text', { fill: '#fff', 'font-size': 12, 'font-weight': 700 });
    sky.append(svgEl('circle', { cx: 40, cy: 127, r: 3, fill: '#ff4a3a' }));
    sky.append(arc, angle, sunDot, angText, ...read);

    const draw = () => {
      // globe on the orbit; the lit half faces the lamp
      const [px, py] = POS[month], gx = O.x + px * O.rx, gy = O.y + py * O.ry, R = 17;
      const toSun = Math.atan2(O.y - gy, O.x - gx) * 180 / Math.PI;
      const tiltDeg = tilt ? 23.4 : 0;
      const lat = task.places[place][1];
      globe.replaceChildren(
        svgEl('circle', { cx: gx, cy: gy, r: R, fill: '#1a2a4a' }),
        svgEl('path', { d: `M0 ${-R} A${R} ${R} 0 0 1 0 ${R} Z`, fill: '#4a8ad0', transform: `translate(${gx} ${gy}) rotate(${toSun})` }),
      );
      const ax = svgEl('g', { transform: `translate(${gx} ${gy}) rotate(${tiltDeg})` });
      const y = l => -R * Math.sin(rad(l)), w = l => R * Math.cos(rad(l));
      ax.append(svgEl('line', { x1: 0, y1: -R - 9, x2: 0, y2: R + 9, stroke: '#fff', 'stroke-width': 1.5 }),
        svgEl('line', { x1: -w(0), y1: 0, x2: w(0), y2: 0, stroke: '#c8d8f0', 'stroke-width': 0.8 }),
        svgEl('line', { x1: -w(66.6), y1: y(66.6), x2: w(66.6), y2: y(66.6), stroke: '#c8d8f0', 'stroke-width': 0.8, 'stroke-dasharray': '2 2' }),
        svgEl('circle', { cx: w(lat) * 0.35, cy: y(lat), r: 2.6, fill: '#ff4a3a', stroke: '#fff', 'stroke-width': 0.8 }),
        svgEl('text', { x: 3, y: -R - 10, fill: '#fff', 'font-size': 9 }, 'N'));
      globe.append(ax);

      // the noon sky
      const r = sunAt(month, lat, tilt), h = Math.max(-8, r.noon);
      const E = { x: 40, y: 130 }, len = 120, sxp = E.x + Math.cos(rad(h)) * len, syp = E.y - Math.sin(rad(h)) * len;
      sunDot.setAttribute('cx', sxp); sunDot.setAttribute('cy', syp); sunDot.setAttribute('opacity', h < 0 ? 0.35 : 1);
      angle.setAttribute('d', `M${E.x} ${E.y} L${sxp} ${syp}`);
      const ar = 34, ex = E.x + Math.cos(rad(h)) * ar, ey = E.y - Math.sin(rad(h)) * ar;
      arc.setAttribute('d', `M${E.x + ar} ${E.y} A${ar} ${ar} 0 0 ${h >= 0 ? 0 : 1} ${ex} ${ey}`);
      angText.setAttribute('x', E.x + ar + 6); angText.setAttribute('y', E.y - 6 - Math.max(0, Math.sin(rad(h / 2)) * ar));
      skyBg.setAttribute('fill', r.noon < 0 ? '#1a2440' : r.noon < 10 ? '#c89a7a' : '#8ab8e0');
      angText.textContent = r.noon < 0 ? L.below : `${Math.round(r.noon)}°`;
      read[0].textContent = `${L.dist}: ${r.dist} mill. km`;
      read[1].textContent = `${L.noon}: ${r.noon < 0 ? L.below : Math.round(r.noon) + '°'}`;
      read[2].textContent = `${L.day}: ${r.hours >= 24 ? L.midnight : r.hours <= 0 ? L.polar : fmtH(r.hours)}`;

      // the table and the goals
      const key = `${month}|${place}|${tilt}`;
      if (!rows.has(key)) rows.set(key, [`${task.months[month]}, ${task.places[place][0].split(' ')[0]}${tilt ? '' : ' (' + L.noTilt + ')'}`, r.dist, r.noon < 0 ? L.below : Math.round(r.noon) + '°', r.hours >= 24 ? '24 t' : r.hours <= 0 ? '0 t' : fmtH(r.hours)]);
      table.replaceChildren(hr, ...[...rows.values()].slice(-6).map(v => { const tr = el('tr'); v.forEach(c => tr.append(el('td', null, c))); return tr; }));
      if (tilt && place === 0 && month === 'jun') done.add('juni');
      if (tilt && place === 0 && month === 'des') done.add('des');
      if (!tilt) done.add('flat');
      if (tilt && place === 1 && month === 'des') done.add('nord');
      goals.replaceChildren(...task.goals.map(g => el('span', done.has(g.id) ? 'ok' : '', `${done.has(g.id) ? '✓' : '○'} ${g.text}`)));
      [...mBtns.children].forEach(b => b.classList.toggle('on', b.dataset.m === month));
      tBtn.textContent = tilt ? task.tilt[0] : task.tilt[1]; tBtn.classList.toggle('on', !tilt);
      pBtn.textContent = task.places[place][0];
      if (!concluding && task.goals.every(g => done.has(g.id))) conclude();
    };

    // ---- controls
    const ctl = el('div', 'ctl'), mBtns = el('span', 'ctl');
    for (const m of ['jun', 'sep', 'des', 'mar']) { const b = el('button', null, task.months[m]); b.dataset.m = m; b.onclick = () => { month = m; draw(); }; mBtns.append(b); }
    const tBtn = el('button'), pBtn = el('button');
    tBtn.onclick = () => { tilt = !tilt; draw(); };
    pBtn.onclick = () => { place = (place + 1) % task.places.length; draw(); };
    ctl.append(mBtns, el('span', 'sep'), tBtn, pBtn);
    const goals = el('div', 'goals');
    const table = el('table'), hr = el('tr');
    for (const h of [L.setting, L.dist, L.noon, L.day]) hr.append(el('th', null, h));
    const opts = el('div', 'opts');
    wrap.append(orbit, sky, ctl, goals, table, opts);
    $('options').append(wrap);

    function conclude() {
      concluding = true;
      const c = task.conclude;
      say('good', task.allDone);
      $('text').textContent = c.prompt;
      c.options.forEach((o, i) => {
        const b = el('button', null, o);
        b.onclick = () => {
          if (i !== c.correct) { mistakes++; b.classList.add('wrong'); return say('bad', c.wrong); }
          b.classList.add('right'); [...opts.children].forEach(x => { x.disabled = true; });
          say('good', c.right);
          action('Fortsett ▸', () => { window.__solve = null; res({ first: mistakes === 0 }); });
        };
        opts.append(b);
      });
    }
    draw();

    window.__solve = async () => {
      const wait = ms => new Promise(r => setTimeout(r, ms));
      const set = (m, t, p) => { month = m; tilt = t; place = p; draw(); };
      set('jun', true, 0); await wait(40); set('des', true, 0); await wait(40); set('des', false, 0); await wait(40); set('des', true, 1); await wait(40);
      opts.children[task.conclude.correct]?.click(); await wait(40);
      $('actions').querySelector('button')?.click();
    };
  });
}
