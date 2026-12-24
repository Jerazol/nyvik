// The science fair (naturfag 8, akt 2, q6).
//  runPlakat         – build a poster from your own experiment: a title, how to show the data, and what
//                      else belongs on it. A preview fills in as you choose.
//                      task = { prompt, title, graph, extra, done } (choice steps) plus the experiment:
//                      { question, hypo, avgs: [[label, value]], unit, conclusion }. Resolves { first, poster }.
//  runTilbakemelding – «two stars and a wish» on a classmate's poster.
//                      task = { prompt, poster: { title, bars, conclusion }, stars, wish, wrong, done }.
//                      Resolves { first, text }.
//  drawPoster        – draws a poster on a canvas (for the stand in the school hall).
import { style, autoSwitch, choice, next, say, bars } from './forskar_ui.js';

const CSS = `
.plak .poster { background: #fff; color: #2a2a22; border: 1px solid #c8c0b0; border-radius: 4px; padding: 8px 10px; box-shadow: 0 2px 8px rgba(0,0,0,.15); display: grid; gap: 4px; font-size: 12.5px; }
.plak .poster h4 { margin: 0; font-size: 15px; color: #1a3a6a; min-height: 18px; }
.plak .poster .ph { color: #b8b0a0; font-style: italic; }
.plak .poster b { color: #6a5a40; }
.plak .poster svg { max-height: 130px; }
`;

export function runPlakat(ctx) {
  const { task, el, $ } = ctx;
  style(); style('plakat-css', CSS);
  const A = autoSwitch();
  window.__solve = A.solve;
  return new Promise(async res => {
    $('text').textContent = task.prompt;
    const wrap = el('div', 'fk two plak'), poster = el('div', 'poster'), holder = el('div', 'col');
    const h = el('h4', 'ph', 'Tittel …'), graph = el('div', 'ph', '[graf]'), extras = el('div'), concl = el('div');
    concl.append(el('b', null, 'Konklusjon: '), task.conclusion);
    poster.append(h, graph, extras, concl);
    wrap.append(holder, poster);
    $('options').append(wrap);
    let first = true;
    const titles = task.title.options.map(o => o.replace('{question}', task.question));
    const t = await choice(ctx, A, holder, { ...task.title, options: titles });
    first &&= t.first; h.className = ''; h.textContent = titles[t.pick]; say(ctx, '', '');
    const g = await choice(ctx, A, holder, task.graph);
    first &&= g.first; graph.className = ''; graph.replaceChildren(bars(task.avgs.map(([l, v]) => [l.replace(/ \(.*\)/, ''), v]), { unit: task.unit, h: 130 })); say(ctx, '', '');
    const x = await choice(ctx, A, holder, task.extra);
    first &&= x.first;
    const parts = { 0: ['Hypotese', task.hypo], 1: ['Framgangsmåte', task.method], 2: ['Feilkilder', task.errors] };
    for (const k of x.pick) { const d = el('div'); d.append(el('b', null, parts[k][0] + ': '), parts[k][1]); extras.append(d); }
    holder.replaceChildren();
    say(ctx, 'good', task.done);
    await next(ctx, A);
    window.__solve = null;
    res({ first, poster: { title: titles[t.pick], question: task.question, hypo: task.hypo, method: task.method, errors: task.errors, avgs: task.avgs, unit: task.unit, conclusion: task.conclusion } });
  });
}

export function runTilbakemelding(ctx) {
  const { task, el, $ } = ctx;
  style(); style('plakat-css', CSS);
  const A = autoSwitch();
  window.__solve = A.solve;
  return new Promise(async res => {
    $('text').textContent = task.prompt;
    const wrap = el('div', 'fk two plak'), poster = el('div', 'poster'), holder = el('div', 'col');
    const P = task.poster;
    const c = el('div'); c.append(el('b', null, ''), P.conclusion);
    poster.append(el('h4', null, P.title), bars(P.bars, { unit: 'avbrytelser', h: 120 }), c);
    wrap.append(holder, poster);
    $('options').append(wrap);
    const s = await choice(ctx, A, holder, { ...task.stars, wrong: task.wrong });
    say(ctx, '', '');
    const w = await choice(ctx, A, holder, { ...task.wish, wrong: task.wrong, done: task.done });
    const text = `⭐ ${s.pick.map(i => task.stars.options[i]).join('. ⭐ ')}. Ønske: ${task.wish.options[w.pick]}.`;
    holder.replaceChildren(el('div', null, text));
    await next(ctx, A);
    window.__solve = null;
    res({ first: s.first && w.first, text });
  });
}

// ---- the poster on a canvas: w × h pixels (portrait)
export function drawPoster(ctx, w, h, p) {
  ctx.fillStyle = '#fbfaf4'; ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = '#1a3a6a'; ctx.fillRect(0, 0, w, h * 0.2);
  // wrap text into at most maxLines lines (the last one gets «…» if it does not fit)
  const wrapText = (text, x, y, maxW, lh, font, color, maxLines) => {
    ctx.font = font; ctx.fillStyle = color;
    const lines = [];
    for (const word of String(text).split(' ')) {
      const last = lines[lines.length - 1];
      if (last != null && ctx.measureText(last + ' ' + word).width <= maxW) lines[lines.length - 1] = last + ' ' + word;
      else lines.push(word);
    }
    if (lines.length > maxLines) { lines.length = maxLines; lines[maxLines - 1] += ' …'; }
    lines.forEach((l, i) => ctx.fillText(l, x, y + i * lh));
    return y + lines.length * lh;
  };
  ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  wrapText(p.title, w * 0.05, h * 0.065, w * 0.9, h * 0.06, `bold ${Math.round(h * 0.046)}px system-ui`, '#fff', 3);
  let y = h * 0.25;
  y = wrapText('Hypotese: ' + p.hypo, w * 0.05, y, w * 0.9, h * 0.04, `${Math.round(h * 0.032)}px system-ui`, '#2a2a22', 3);
  // the bar chart of averages
  const cx = w * 0.08, cy = y + h * 0.04, cw = w * 0.84, ch = h * 0.28, max = Math.max(...p.avgs.map(a => a[1])) * 1.15 || 1;
  ctx.strokeStyle = '#2a2a22'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx, cy + ch); ctx.lineTo(cx + cw, cy + ch); ctx.stroke();
  const bw = cw / p.avgs.length;
  ctx.textAlign = 'center'; ctx.font = `bold ${Math.round(h * 0.03)}px system-ui`;
  p.avgs.forEach(([l, v], i) => {
    const bh = v / max * ch;
    ctx.fillStyle = ['#6a8ab0', '#d8742a', '#5a9a4a'][i % 3]; ctx.fillRect(cx + bw * (i + 0.2), cy + ch - bh, bw * 0.6, bh);
    ctx.fillStyle = '#2a2a22';
    ctx.fillText(String(v).replace('.', ','), cx + bw * (i + 0.5), cy + ch - bh - h * 0.02);
    ctx.fillText(l.replace(/ \(.*\)/, ''), cx + bw * (i + 0.5), cy + ch + h * 0.03);
  });
  ctx.textAlign = 'left';
  y = cy + ch + h * 0.09;
  wrapText('Konklusjon: ' + p.conclusion, w * 0.05, y, w * 0.9, h * 0.042, `bold ${Math.round(h * 0.033)}px system-ui`, '#1a3a6a', 5);
}
