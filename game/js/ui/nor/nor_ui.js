// Small shared pieces for the norsk mini-games: one stylesheet, a wide dialogue for reading and writing,
// the «auto» switch used by the test hook (window.__solve), a choice step and a «Fortsett» button.
// API:
//   style(id?, css?)                 – inject a stylesheet once
//   wide(on)                         – make the dialogue tall and wide (Leseren, Skriveverkstedet); call wide(false) when done
//   autoSwitch()                     – { on, solve, set(fn) }: set(fn) registers what «auto» does at this step
//   say(ctx, cls, text)              – the feedback line ('good' | 'bad' | '')
//   choice(ctx, A, holder, step, {label}) – one choice; step = { prompt, options, right, wrong, done, keepOrder }
//                                      right: index | [indices] (pick all, then «Sjekk») | undefined (any);
//                                      accept: [indices] – one pick, several count as right. Resolves { pick, first }
//   next(ctx, A, holder, label?)     – a «Fortsett ▸» button; resolves when clicked
//   download(name, html)             – save an HTML file from the browser (nothing is sent anywhere)
//   words(text) / sentences(text)    – simple Norwegian tokenising
const CSS = `
#dialog.norwide { width: min(1060px, calc(100vw - 20px)); top: 10px; bottom: 10px; max-height: none; }
#dialog.norwide.narrator { background: rgba(246, 240, 226, .97); color: #1d2433; }
#dialog.narrator .nr .box, #dialog.narrator .nr .card { color: #1d2433; }
.nr { display: grid; gap: 8px; }
.nr .row { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; }
.nr .col { display: grid; gap: 6px; }
.nr button.b { font: inherit; font-size: 14px; padding: 6px 10px; background: #f4efe2; color: #2a2a22; border: 1px solid #d8d0b8; border-radius: 8px; cursor: pointer; text-align: left; }
.nr button.b:hover:not(:disabled) { border-color: #2a2a22; }
.nr button.b:disabled { opacity: .5; cursor: default; }
.nr button.b.sel { background: #e1ecf8; border-color: #3a6ab0; }
.nr button.b.right { background: #c8ecc0; opacity: 1; } .nr button.b.wrong { background: #f4c8c0; }
.nr button.go { background: #2a3a5a; color: #fff; border-color: #2a3a5a; justify-self: start; }
.nr .lbl { font-size: 12px; font-weight: 700; color: #6a5a40; text-transform: uppercase; letter-spacing: .04em; }
.nr .chip { display: inline-block; padding: 3px 9px; border-radius: 12px; background: #fff4c8; border: 1px solid #e0c870; font-size: 13.5px; cursor: pointer; }
.nr .chip.sel { background: #3a6ab0; color: #fff; border-color: #3a6ab0; }
.nr .card { background: #fbf8ef; border: 1px solid #d8d0b8; border-radius: 10px; padding: 10px 12px; color: #2a2a22; }
.nr textarea, .nr input[type=text] { font: inherit; font-size: 15px; width: 100%; box-sizing: border-box; border: 1px solid #c8c0a8; border-radius: 8px; padding: 8px; background: #fffdf6; color: #1d2433; }
.nr .two { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; align-items: start; }
@media (max-width: 760px) { .nr .two { grid-template-columns: 1fr; } }
`;
export function style(id = 'nr-css', text = CSS) {
  if (id === 'nr-css' && document.getElementById(id)) return;
  if (document.getElementById(id)) return;
  const s = document.createElement('style'); s.id = id; s.textContent = text; document.head.append(s);
}
export const wide = on => { style(); document.getElementById('dialog').classList.toggle('norwide', on); };
export const wait = ms => new Promise(r => setTimeout(r, ms));

export function autoSwitch() {
  const A = { on: false, kick: null };
  A.solve = async () => { A.on = true; A.kick?.(); };
  // window.__solveUntil (a CSS selector, for screenshots in tests): the autopilot pauses once it matches
  A.set = fn => { A.kick = fn; if (A.on && window.__solveUntil && document.querySelector(window.__solveUntil)) A.on = false; if (A.on) setTimeout(fn, window.__autoDelay ?? 40); };
  return A;
}
export function say(ctx, cls, text) { const fb = ctx.$('feedback'); fb.className = cls; fb.textContent = text; }

export function choice(ctx, A, holder, step, { label } = {}) {
  const { el, $ } = ctx;
  return new Promise(res => {
    if (step.prompt) $('text').textContent = step.prompt;
    const box = el('div', 'col');
    if (label) box.append(el('div', 'lbl', label));
    const multi = Array.isArray(step.right), picked = new Set();
    let first = true;
    const done = pick => {
      btns.forEach((b, i) => { b.disabled = true; if (multi ? step.right.includes(i) : i === pick) b.classList.add('right'); });
      check?.remove();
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
        say(ctx, 'bad', (step.wrongs && step.wrongs[i]) ?? step.wrong ?? 'Ikke helt. Prøv igjen!');
      };
      return b;
    });
    const order = btns.map((_, i) => i);
    if ((step.right !== undefined || step.accept) && !step.keepOrder) for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
    for (const i of order) box.append(btns[i]);
    let check = null;
    if (multi) {
      check = el('button', 'b go', 'Sjekk ▸');
      check.onclick = () => {
        const ok = picked.size === step.right.length && step.right.every(i => picked.has(i));
        if (ok) return done([...picked].sort());
        first = false; say(ctx, 'bad', step.wrong ?? 'Ikke helt. Se på valgene en gang til.');
      };
      box.append(check);
    }
    holder.append(box);
    A.set(() => {
      if (multi) { step.right.forEach(i => { if (!picked.has(i)) btns[i].click(); }); check.click(); }
      else btns[step.accept?.[0] ?? step.right ?? 0].click();
    });
  });
}
export function next(ctx, A, holder, label = 'Fortsett ▸') {
  return new Promise(res => {
    const b = ctx.el('button', 'b go', label);
    b.onclick = () => { b.remove(); res(); };
    holder.append(b);
    A.set(() => b.click());
  });
}
export function download(name, html) {
  try {
    const url = URL.createObjectURL(new Blob([html], { type: 'text/html;charset=utf-8' }));
    const a = document.createElement('a'); a.href = url; a.download = name; document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  } catch { /* old browser: nothing to do */ }
}
export const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
// words: letters (æøå included) and digits; sentences: split after . ! ? followed by space and a capital or end
export const words = t => (String(t).match(/[\p{L}\p{N}][\p{L}\p{N}'-]*/gu) ?? []);
export const sentences = t => String(t).replace(/\s+/g, ' ').trim().split(/(?<=[.!?…])\s+(?=[«"–\-\p{Lu}\p{N}])/u).filter(s => words(s).length);
export const norm = w => String(w).toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');

// A single choice step as its own mini-game: ui.custom(by, 'valg', ctx => runChoice({ ...ctx, task: step })) → { pick, first }
export function runChoice(ctx) {
  style(); const A = autoSwitch(); window.__solve = A.solve;
  const box = ctx.el('div', 'nr'); ctx.$('options').append(box);
  return choice(ctx, A, box, ctx.task).then(async r => { await new Promise(ok => { const b = ctx.el('button', 'b go', 'Fortsett ▸'); b.onclick = ok; box.append(b); A.set(() => b.click()); }); return r; });
}
