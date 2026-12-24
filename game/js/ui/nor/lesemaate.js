// Lesemåte – pick a way of reading for each text (skim, scan, read closely, read for the experience).
// Each text is shown as a small card; the reason for reading is given in the task line.
//   const r = await ui.custom(by, 'lesemaate', ctx => runLesemaate({ ...ctx, task, texts }));
// task = { prompt, ways: [labels], items: [{ key, task, accept: [way indices], explain }] }
// texts = { [key]: { title, byline, genre, lines: [...] } }  (content/nor/tekster)
// Resolves { first, picks: { [key]: wayIndex } }. Test hook: window.__solve() picks an accepted way each time.
import { style, autoSwitch, say, choice, next } from './nor_ui.js';

const CSS = `
.lmaate .doc { background: #fffdf6; border: 1px solid #e0d8c0; border-radius: 6px; padding: 10px 14px; font-size: 14px; color: #1d2433; box-shadow: 0 2px 6px rgba(0,0,0,.08); }
.lmaate .doc h4 { margin: 0 0 2px; font-size: 15.5px; } .lmaate .doc .by { font-size: 12px; color: #777; margin-bottom: 6px; }
.lmaate .doc p { margin: 2px 0; }
.lmaate .why { font-weight: 700; background: #e9f1fb; border-left: 4px solid #3a6ab0; padding: 5px 9px; border-radius: 4px; }
.lmaate .prog { font-size: 12.5px; color: #6a5a40; }
`;
export function runLesemaate(ctx) {
  const { task, texts, el, $ } = ctx;
  style(); style('lmaate-css', CSS);
  const A = autoSwitch(); window.__solve = A.solve;
  return new Promise(async res => {
    const wrap = el('div', 'nr lmaate'); $('options').append(wrap);
    let first = true; const picks = {};
    for (const [i, it] of task.items.entries()) {
      const T = texts[it.key];
      wrap.replaceChildren();
      $('text').textContent = task.prompt; say(ctx, '', '');
      const doc = el('div', 'doc'); doc.append(el('h4', null, T.title), el('div', 'by', `${T.genre} · ${T.byline}`), ...T.lines.map(l => el('p', null, l)));
      const two = el('div', 'two'), right = el('div', 'col');
      right.append(el('div', 'prog', `Tekst ${i + 1} av ${task.items.length}`), el('div', 'why', it.task));
      two.append(doc, right); wrap.append(two);
      const r = await choice(ctx, A, right, { options: task.ways, accept: it.accept, keepOrder: true, wrong: 'Passer det med grunnen til at du leser? Prøv en annen lesemåte.' });
      first &&= r.first; picks[it.key] = r.pick;
      say(ctx, 'good', it.explain);
      await next(ctx, A, right);
    }
    res({ first, picks });
  });
}
