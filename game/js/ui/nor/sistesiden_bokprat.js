// Norsk 8. trinn, akt 4 Q4 «Bokpraten»: plan a book talk and design one slide, step by step, inside the
// dialogue. Title and author (typed), genre, person/place/problem (typed), the passage to read aloud and why,
// purpose, two genre traits, who should read it, then the slide: picture, colours and font (each with its
// reason shown), and how much text belongs on a slide. A live preview draws on a canvas in the dialogue and,
// if given, on the big screen in the hall (task.screen(draw)). Ends with a cue card (download as HTML).
// ui.custom(by, 'bokprat', ctx => runBokprat({ ...ctx, task, screen })) → { tittel, forfatter, sjanger, person,
//   sted, problem, utdrag, trekk, lesere, bilde, farger, skrift, first, lines }
// Test hook: window.__solve fills every step with task.*.auto or the first option(s).
import { style, wide, autoSwitch, say, choice, next, download, esc, wait } from './nor_ui.js';

const CSS = `
.bok.two { display: grid; grid-template-columns: 1.4fr 1fr; gap: 12px; align-items: start; }
@media (max-width: 760px) { .bok.two { grid-template-columns: 1fr; } }
.bok .prev { width: 100%; max-width: 420px; aspect-ratio: 16 / 9; border-radius: 8px; border: 1px solid #c8c0a8; display: block; }
.bok .steps { display: grid; gap: 10px; align-content: start; max-height: calc(100vh - 220px); overflow-y: auto; padding-right: 4px; }
.bok .done { opacity: .75; font-size: 13.5px; }
.bok .reason { font-size: 13px; color: #4a5a3a; font-style: italic; }
.bok .cue p { margin: 3px 0; font-size: 14px; }
`;

export function drawSlide(ctx, w, h, d) {
  const [bg, fg, ac] = d.farger ?? ['#2a3a5a', '#ffffff', '#c8a040'];
  ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
  // the picture
  const kind = d.bilde ?? -1;
  ctx.save();
  if (kind === 0) {                      // mood picture: snow, dark hills, a lit window
    ctx.fillStyle = ac; ctx.globalAlpha = 0.35; ctx.beginPath(); ctx.moveTo(w * 0.52, h); ctx.lineTo(w * 0.7, h * 0.55); ctx.lineTo(w * 0.85, h * 0.72); ctx.lineTo(w, h * 0.5); ctx.lineTo(w, h); ctx.fill();
    ctx.globalAlpha = 1; ctx.fillStyle = '#ffd890'; ctx.fillRect(w * 0.78, h * 0.68, w * 0.025, h * 0.045);
    ctx.fillStyle = fg; for (let i = 0; i < 70; i++) { ctx.globalAlpha = 0.5 + (i % 3) * 0.15; ctx.fillRect(w * 0.5 + ((i * 0.618034) % 1) * w * 0.5, ((i * 0.41 + i * i * 0.0137) % 1) * h, 3, 3); }
  } else if (kind === 1) {               // the cover
    ctx.fillStyle = ac; ctx.fillRect(w * 0.66, h * 0.14, w * 0.25, h * 0.72);
    ctx.fillStyle = bg; ctx.fillRect(w * 0.69, h * 0.2, w * 0.19, h * 0.04); ctx.fillRect(w * 0.69, h * 0.27, w * 0.13, h * 0.03);
    ctx.fillStyle = fg; ctx.globalAlpha = 0.6; ctx.beginPath(); ctx.arc(w * 0.785, h * 0.58, h * 0.12, 0, Math.PI * 2); ctx.fill();
  } else if (kind === 2) {               // a drawing of the main character
    ctx.strokeStyle = ac; ctx.lineWidth = 5; ctx.lineCap = 'round';
    const cx = w * 0.78, cy = h * 0.4;
    ctx.beginPath(); ctx.arc(cx, cy, h * 0.1, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx, cy + h * 0.1); ctx.lineTo(cx, cy + h * 0.36); ctx.moveTo(cx - w * 0.07, cy + h * 0.2); ctx.lineTo(cx + w * 0.07, cy + h * 0.2);
    ctx.moveTo(cx, cy + h * 0.36); ctx.lineTo(cx - w * 0.05, cy + h * 0.52); ctx.moveTo(cx, cy + h * 0.36); ctx.lineTo(cx + w * 0.05, cy + h * 0.52); ctx.stroke();
  }
  ctx.restore();
  const tw = kind >= 0 && kind < 3 ? w * 0.56 : w * 0.9, x = w * 0.06;
  const fit = (text, font, maxW) => { let size = parseInt(font.match(/(\d+)px/)[1], 10); do { ctx.font = font.replace(/\d+px/, `${size}px`); size -= 2; } while (ctx.measureText(text).width > maxW && size > 12); };
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = fg; fit(d.tittel || 'Tittel', d.font ?? 'bold 54px system-ui, sans-serif', tw); ctx.fillText(d.tittel || 'Tittel', x, h * 0.3);
  ctx.fillStyle = ac; fit(d.forfatter || 'Forfatter', '26px system-ui, sans-serif', tw); ctx.fillText(d.forfatter || 'Forfatter', x, h * 0.42);
  ctx.fillStyle = fg; ctx.font = '22px system-ui, sans-serif';
  (d.stikkord ?? []).slice(0, 3).forEach((s, i) => { fit('• ' + s, '22px system-ui, sans-serif', tw); ctx.fillText('• ' + s, x, h * (0.6 + i * 0.11)); });
}

export function runBokprat(ctx) {
  const { task: T, el, $ } = ctx;
  style(); style('bok-css', CSS); wide(true);
  const A = autoSwitch(); window.__solve = A.solve;
  $('text').textContent = T.prompt;
  const out = { first: true };
  const wrap = el('div', 'nr bok two'), steps = el('div', 'steps'), side = el('div', 'col');
  wrap.append(steps, side); $('options').append(wrap);
  new MutationObserver(() => { steps.scrollTop = steps.scrollHeight; }).observe(steps, { childList: true, subtree: true });
  const cv = el('canvas', 'prev'); cv.width = 640; cv.height = 360;
  side.append(el('div', 'lbl', T.lysbilde.label), cv);
  const reason = el('div', 'reason'); side.append(reason);
  const slide = () => ({ tittel: out.tittel, forfatter: out.forfatter, bilde: out.bilde, farger: out.farger, font: out.font, stikkord: [out.sjanger, ...(out.trekk ?? [])].filter(Boolean) });
  const redraw = () => { const d = slide(); drawSlide(cv.getContext('2d'), cv.width, cv.height, d); ctx.screen?.((c, w, h) => drawSlide(c, w, h, d)); };
  redraw();
  const section = label => { say(ctx, '', ''); const s = el('div', 'card col'); if (label) s.append(el('div', 'lbl', label)); steps.append(s); s.scrollIntoView?.({ block: 'end' }); return s; };
  const summary = (s, text) => { s.replaceChildren(el('div', 'done', text)); };

  // typed fields: resolves with the values once all have text
  const typed = (s, fields, autos, live) => new Promise(res => {
    const ins = fields.map(ph => { const i = el('input'); i.type = 'text'; i.placeholder = ph; s.append(i); return i; });
    const go = el('button', 'b go', 'Neste ▸'); s.append(go);
    const upd = () => { go.disabled = ins.some(i => i.value.trim().length < 2); live?.(ins.map(i => i.value.trim())); redraw(); };
    ins.forEach(i => i.addEventListener('input', upd));
    go.disabled = true;
    go.onclick = () => { if (go.disabled) return; say(ctx, '', ''); res(ins.map(i => i.value.trim())); };
    setTimeout(() => ins[0].focus(), 40);
    A.set(async () => { ins.forEach((i, k) => { i.value = autos[k]; }); upd(); await wait(10); go.click(); });
  });
  // chips: pick `need` (exactly) or one
  const chips = (s, options, need = 1) => new Promise(res => {
    const row = el('div', 'row'), picked = new Set();
    const go = el('button', 'b go', 'Neste ▸'); go.disabled = true;
    const cs = options.map((o, i) => { const c = el('span', 'chip', o); c.onclick = () => {
      if (picked.has(i)) picked.delete(i); else { if (need === 1) { picked.clear(); cs.forEach(x => x.classList.remove('sel')); } if (picked.size < need) picked.add(i); }
      cs.forEach((x, k) => x.classList.toggle('sel', picked.has(k))); go.disabled = picked.size !== need;
    }; row.append(c); return c; });
    s.append(row, go);
    go.onclick = () => { if (!go.disabled) res([...picked].sort((a, b) => a - b)); };
    A.set(async () => { for (let k = 0; k < need; k++) cs[k].click(); await wait(10); go.click(); });
  });
  const pick = async (s, step) => { const r = await choice(ctx, A, s, step); out.first &&= r.first; return r.pick; };

  return (async () => {
    let s = section(T.tittel.label);
    [out.tittel, out.forfatter] = await typed(s, [T.tittel.ph1, T.tittel.ph2], T.tittel.auto, ([a, b]) => { out.tittel = a; out.forfatter = b; });
    summary(s, `«${out.tittel}» av ${out.forfatter}`); redraw();

    s = section(T.sjanger.label);
    out.sjanger = T.sjanger.options[(await chips(s, T.sjanger.options))[0]];
    summary(s, `Sjanger: ${out.sjanger}`); redraw();

    s = section(T.ppp.label);
    [out.person, out.sted, out.problem] = await typed(s, [T.ppp.person, T.ppp.sted, T.ppp.problem], T.ppp.auto);
    summary(s, `${out.person} · ${out.sted} · ${out.problem}`);

    s = section(T.utdrag.label);
    [out.utdrag] = await typed(s, [T.utdrag.ph], [T.utdrag.auto]);
    await pick(s, T.utdragHvorfor);
    summary(s, `Utdrag: ${out.utdrag}`);

    s = section();
    await pick(s, T.formal);
    summary(s, `Formål: ${T.formal.options[0].toLowerCase()}`);

    s = section(T.trekk.label);
    out.trekk = (await chips(s, T.trekk.options, 2)).map(i => T.trekk.options[i]);
    summary(s, `Sjangertrekk: ${out.trekk.join(' og ').toLowerCase()}`); redraw();

    s = section(T.lesere.label);
    out.lesere = T.lesere.options[(await chips(s, T.lesere.options))[0]];
    summary(s, `Passer for: ${out.lesere.toLowerCase()}`);

    $('text').textContent = T.lysbilde.label;
    s = section(T.lysbilde.label);
    out.bilde = await pick(s, T.bilde); reason.textContent = T.bilde.hvorfor[out.bilde]; redraw();
    const fi = await pick(s, T.farger); out.farger = T.farger.sett[fi]; out.fargerNavn = T.farger.options[fi]; redraw();
    const sk = await pick(s, T.skrift); out.font = T.skrift.font[sk]; out.skrift = T.skrift.options[sk]; redraw();
    await pick(s, T.tekst);
    summary(s, `Bilde: ${T.bilde.options[out.bilde].toLowerCase()} · Farger: ${out.fargerNavn.toLowerCase()} · Skrift: ${out.skrift.toLowerCase()}`);

    // the cue card
    out.lines = [
      `Bok: «${out.tittel}» av ${out.forfatter} (${out.sjanger.toLowerCase()})`,
      `Hovedperson: ${out.person}. Sted: ${out.sted}. Problem: ${out.problem}.`,
      `Utdrag jeg leser: ${out.utdrag}`,
      `Sjangertrekk: ${out.trekk.join(', ').toLowerCase()}`,
      `Anbefales til: ${out.lesere.toLowerCase()}`,
      `Lysbildet: ${T.bilde.options[out.bilde].toLowerCase()} – ${T.bilde.hvorfor[out.bilde].toLowerCase()}`,
    ];
    s = section(T.kort.label); s.classList.add('cue');
    out.lines.forEach(l => s.append(el('p', null, l)));
    const row = el('div', 'row'), dl = el('button', 'b', T.kort.last);
    dl.onclick = () => download('huskekort-bokprat.html', `<!DOCTYPE html><html lang="nb"><head><meta charset="utf-8"><title>Huskekort – bokprat</title><style>body{font-family:system-ui,sans-serif;max-width:560px;margin:30px auto;padding:16px;border:2px solid #333;border-radius:12px}p{font-size:17px}</style></head><body><h1>Huskekort</h1>${out.lines.map(l => `<p>${esc(l)}</p>`).join('')}</body></html>`);
    row.append(dl); s.append(row);
    say(ctx, 'good', 'Bokpraten er planlagt, og lysbildet er klart.');
    await next(ctx, A, s, T.kort.ferdig);
    wide(false);
    return out;
  })();
}
