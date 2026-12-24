// The risk form (naturfag, aim 4). Two modes:
//  full  – a simple risk assessment for one activity: what can go wrong (pick the real hazards), how
//          likely, how bad (the risk matrix lights up), and what we do (pick the measures that help).
//          task = { activity, prompt, hazards: { prompt, options, right: [..], wrong }, likely: { prompt, options },
//                   severe: { prompt, options }, measures: { prompt, options, right: [..], wrong }, done }
//  quick – the short check before an experiment: three risks, one click each on the right measure.
//          task = { quick: true, prompt, rows: [{ risk, options, right }], wrong, done }
// Resolves { first, summary } (summary: one line for the teacher's overview).
import { style, autoSwitch, choice, next, say } from './forskar_ui.js';

const CSS = `
.risk .form { background: #fbf8ef; border: 1px solid #d8d0b8; border-radius: 10px; padding: 8px 10px; color: #2a2a22; display: grid; gap: 4px; }
.risk .form h4 { margin: 0 0 2px; font-size: 14px; }
.risk .field { display: grid; grid-template-columns: 150px 1fr; gap: 8px; font-size: 13px; border-top: 1px dashed #d8d0b8; padding-top: 3px; }
.risk .field b { color: #6a5a40; }
.risk .field .val:empty::after { content: '…'; color: #b8b0a0; }
.risk .mx { display: inline-grid; grid-template-columns: repeat(3, 22px); gap: 2px; vertical-align: middle; margin-right: 8px; }
.risk .mx i { width: 22px; height: 14px; border-radius: 3px; opacity: .35; }
.risk .mx i.on { opacity: 1; outline: 2px solid #2a2a22; }
.risk .q { display: grid; grid-template-columns: 1fr auto; gap: 8px; align-items: center; font-size: 14px; padding: 4px 0; border-top: 1px dashed #d8d0b8; }
.risk .q .row button { font-size: 13px; }
.risk .q.ok .risktext::before { content: '✔ '; color: #3a8a3a; }
`;
const LEVEL = ['Lav risiko', 'Middels risiko', 'Høy risiko'];
const COLOR = (l, s) => (['#7ac06a', '#e8c840', '#e07a4a'])[Math.min(2, Math.floor((l + s) / 2 + 0.5))];

export function runRisiko(ctx) {
  style(); style('risk-css', CSS);
  return ctx.task.quick ? quick(ctx) : full(ctx);
}

function full(ctx) {
  const { task, el, $ } = ctx;
  const A = autoSwitch();
  window.__solve = A.solve;
  return new Promise(async res => {
    $('text').textContent = task.prompt;
    const wrap = el('div', 'fk risk'), form = el('div', 'form'), holder = el('div');
    form.append(el('h4', null, `📋 Risikovurdering: ${task.activity}`));
    const field = name => { const f = el('div', 'field'), v = el('div', 'val'); f.append(el('b', null, name), v); form.append(f); return v; };
    const vHaz = field('Hva kan gå galt?'), vLik = field('Hvor sannsynlig?'), vSev = field('Hvor ille?'), vRisk = field('Risiko'), vMea = field('Hva gjør vi?');
    wrap.append(form, holder);
    $('options').append(wrap);
    let first = true;
    const h = await choice(ctx, A, holder, task.hazards);
    first &&= h.first; vHaz.textContent = h.pick.map(i => task.hazards.options[i]).join('; ');
    say(ctx, '', '');
    const l = await choice(ctx, A, holder, { ...task.likely, right: undefined });
    vLik.textContent = task.likely.options[l.pick];
    const s = await choice(ctx, A, holder, { ...task.severe, right: undefined, prompt: task.severe.prompt });
    vSev.textContent = task.severe.options[s.pick];
    // the risk matrix: likelihood across, consequence down
    const mx = el('span', 'mx');
    for (let sv = 2; sv >= 0; sv--) for (let lk = 0; lk < 3; lk++) { const c = el('i'); c.style.background = COLOR(lk, sv); if (lk === l.pick && sv === s.pick) c.classList.add('on'); mx.append(c); }
    const level = Math.min(2, Math.floor((l.pick + s.pick) / 2 + 0.5));
    vRisk.replaceChildren(mx, LEVEL[level] + (level ? ' – vi må gjøre noe for å redusere den.' : ' – men vi passer på likevel.'));
    const m = await choice(ctx, A, holder, task.measures);
    first &&= m.first; vMea.textContent = m.pick.map(i => task.measures.options[i]).join('; ');
    holder.replaceChildren();
    say(ctx, 'good', task.done);
    await next(ctx, A);
    window.__solve = null;
    res({ first, summary: `Risikovurdering (${task.activity}): ${LEVEL[level].toLowerCase()}; tiltak: ${vMea.textContent}.` });
  });
}

function quick(ctx) {
  const { task, el, $ } = ctx;
  const A = autoSwitch();
  window.__solve = A.solve;
  return new Promise(async res => {
    $('text').textContent = task.prompt;
    const wrap = el('div', 'fk risk'), form = el('div', 'form');
    form.append(el('h4', null, '✅ Risikosjekk' + (task.activity ? `: ${task.activity}` : '')));
    wrap.append(form);
    $('options').append(wrap);
    let first = true, left = task.rows.length;
    await new Promise(ok => {
      const all = task.rows.map(r => {
        const q = el('div', 'q'), row = el('div', 'row');
        q.append(el('span', 'risktext', r.risk), row);
        const bs = r.options.map((o, i) => {
          const b = el('button', 'b', o);
          b.onclick = () => {
            if (b.disabled) return;
            if (i !== r.right) { first = false; b.classList.add('wrong'); b.disabled = true; return say(ctx, 'bad', task.wrong ?? 'Det gjør det ikke tryggere. Prøv igjen.'); }
            bs.forEach(x => { x.disabled = true; }); b.classList.add('right'); q.classList.add('ok'); say(ctx, '', '');
            if (--left === 0) ok();
          };
          row.append(b); return b;
        });
        form.append(q);
        return bs[r.right];
      });
      A.set(() => all.forEach(b => b.click()));
    });
    say(ctx, 'good', task.done ?? 'Risikosjekken er ferdig.');
    await next(ctx, A);
    window.__solve = null;
    res({ first, summary: '' });
  });
}
