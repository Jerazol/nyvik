// Samsvar – shelf labels with an adjective that must agree with the noun (norsk 10. trinn, akt 2 «Smia»).
//   const r = await ui.custom(by, 'samsvar', ctx => runSamsvar({ ...ctx, task }));
// task = { prompt, items: [{ pre, noun, options: [adjective forms], correct, why }], done }
// Each label is shown as «pre ___ noun»; the pupil picks the form, and the label is written.
// Resolves { first, mistakes, labels: [finished label texts], weak: [labels with a mistake] }.
// Test hook: window.__solve() picks the right forms.
import { style, autoSwitch, say, wait } from './nor_ui.js';

const CSS = `
.samsvar { display: grid; gap: 10px; }
.samsvar .shelf { display: flex; flex-wrap: wrap; gap: 8px; min-height: 40px; padding: 8px; background: linear-gradient(#8a6a44, #6a4e30); border-radius: 8px; }
.samsvar .tag { background: #fffbe8; color: #2a2a22; border-radius: 4px; padding: 4px 10px; font: 700 15px Georgia, serif; box-shadow: 0 2px 0 #00000040; }
.samsvar .big { font: 700 26px Georgia, serif; color: #2a2a22; background: #fffbe8; border: 1px solid #d8d0b8; border-radius: 10px; padding: 14px 18px; text-align: center; }
.samsvar .big .gap { display: inline-block; min-width: 90px; border-bottom: 3px solid #c8553d; color: #c8553d; }
.samsvar .opts { display: flex; gap: 8px; justify-content: center; flex-wrap: wrap; }
.samsvar .opts button { font: 700 18px Georgia, serif; min-width: 90px; padding: 8px 14px; border-radius: 8px; border: 1px solid #8a6a3a; background: #f4e4c8; color: #2a1a10; cursor: pointer; }
.samsvar .opts button.wrong { background: #f4c8c0; }
`;
export function runSamsvar(ctx) {
  const { task, el, $ } = ctx;
  style(); style('samsvar-css', CSS);
  const A = autoSwitch(); window.__solve = A.solve;
  $('text').textContent = task.prompt;
  let first = true, mistakes = 0;
  const labels = [], weak = [];
  const wrap = el('div', 'nr samsvar'), shelf = el('div', 'shelf'), stage = el('div', 'col');
  wrap.append(el('div', 'lbl', 'Hylla'), shelf, stage);
  $('options').append(wrap);
  return (async () => {
    for (const [n, it] of task.items.entries()) {
      stage.replaceChildren();
      const big = el('div', 'big'), gap = el('span', 'gap', '…');
      if (it.pre) big.append(document.createTextNode(it.pre + ' '));
      big.append(gap, document.createTextNode(' ' + it.noun));
      const opts = el('div', 'opts');
      stage.append(el('div', 'lbl', `Lapp ${n + 1} av ${task.items.length}`), big, opts);
      let missed = false;
      await new Promise(res => {
        const btns = it.options.map((o, i) => {
          const b = el('button', null, o);
          b.onclick = () => {
            if (i === it.correct) { gap.textContent = o; say(ctx, 'good', it.why); res(); return; }
            first = false; mistakes++; missed = true; b.classList.add('wrong'); b.disabled = true;
            say(ctx, 'bad', it.hint ?? 'Sjekk kjønn og tall: Er substantivet hankjønn, hokjønn eller inkjekjønn – entall eller flertall? Står det «den», «det» eller «dei» foran?');
          };
          return b;
        });
        opts.append(...btns);
        A.set(() => btns[it.correct].click());
      });
      const text = [it.pre, it.options[it.correct], it.noun].filter(Boolean).join(' ');
      const label = text[0].toUpperCase() + text.slice(1);
      labels.push(label); if (missed) weak.push(label);
      shelf.append(el('div', 'tag', label));
      await wait(A.on ? 120 : 600);
    }
    stage.replaceChildren(el('div', 'card', task.done ?? 'Alle lappene er skrevet.'));
    await new Promise(res => { const b = el('button', 'b go', 'Ferdig ▸'); b.onclick = () => { b.remove(); res(); }; stage.append(b); A.set(() => b.click()); });
    return { first, mistakes, labels, weak };
  })();
}
