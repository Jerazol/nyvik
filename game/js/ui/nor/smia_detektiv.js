// Nynorskdetektiven – find and fix the bokmål forms in a nynorsk text (norsk 10. trinn, akt 2 «Smia»).
//   const r = await ui.custom(by, 'detektiv', ctx => runDetektiv({ ...ctx, task }));
// task = { prompt, title, byline, tekst: [paragraphs], feil: { word: fix }, remainAt: 3, remainPrompt,
//          okWord: text for a click on a word that is fine, done }
// Every word is a button. A click on a bokmål form fixes it (shown with the nynorsk form); a click on a word that
// is already good nynorsk says so («Sjekk dette», never «Feil») and counts as a mistake. A hint button marks the
// paragraph with the next error. When `remainAt` errors are left, the prompt changes to `remainPrompt`.
// Resolves { first, mistakes, found, hints }. Test hook: window.__solve() clicks every error.
import { style, autoSwitch, say, wait, norm } from './nor_ui.js';

const CSS = `
.detektiv .paper { background: #fffdf2; color: #1d2433; border: 1px solid #d8d0b8; border-radius: 6px; padding: 14px 18px; box-shadow: 0 3px 10px #0002; font: 17px/1.7 Georgia, serif; }
.detektiv .paper h3 { margin: 0 0 2px; font: 700 22px Georgia, serif; }
.detektiv .paper .by { font-size: 12px; color: #7a6a50; margin-bottom: 8px; font-family: system-ui; }
.detektiv .paper p { margin: 0 0 8px; padding: 2px 4px; border-radius: 4px; }
.detektiv .paper p.hint { background: #fff0b8; }
.detektiv .wd { cursor: pointer; border-radius: 3px; padding: 0 1px; }
.detektiv .wd:hover { background: #e1ecf8; }
.detektiv .wd.ok { background: #f0e8d8; }
.detektiv .wd.fixed { cursor: default; }
.detektiv .wd.fixed s { color: #b04030; } .detektiv .wd.fixed b { color: #2a7a3a; margin-left: 3px; }
.detektiv .count { font-size: 13px; color: #6a5a40; }
`;
export function runDetektiv(ctx) {
  const { task, el, $ } = ctx;
  style(); style('detektiv-css', CSS);
  const A = autoSwitch(); window.__solve = A.solve;
  $('text').textContent = task.prompt;
  const total = Object.keys(task.feil).length;
  let first = true, mistakes = 0, found = 0, hints = 0;
  const wrap = el('div', 'nr detektiv'), paper = el('div', 'paper'), bar = el('div', 'row'), count = el('span', 'count');
  paper.append(el('h3', null, task.title)); if (task.byline) paper.append(el('div', 'by', task.byline));
  const errs = [], paras = [];
  for (const p of task.tekst) {
    const para = el('p'); paras.push(para);
    for (const part of p.split(/(\s+)/)) {
      if (!part.trim()) { para.append(document.createTextNode(part)); continue; }
      const m = part.match(/^([^\p{L}]*)([\p{L}òô-]+)([^\p{L}]*)$/u);
      if (!m) { para.append(document.createTextNode(part)); continue; }
      const [, lead, word, tail] = m, key = norm(word);
      if (lead) para.append(document.createTextNode(lead));
      const s = el('span', 'wd', word);
      const fix = task.feil[key];
      if (fix) errs.push({ s, para });
      s.onclick = () => {
        if (s.classList.contains('fixed')) return;
        if (fix) {
          const cap = word[0] === word[0].toUpperCase() ? fix[0].toUpperCase() + fix.slice(1) : fix;
          s.replaceChildren(el('s', null, word), el('b', null, cap)); s.classList.add('fixed'); found++;
          para.classList.remove('hint');
          say(ctx, 'good', `«${word}» er bokmål. På nynorsk: «${cap}».`);
          update();
        } else {
          if (!s.classList.contains('ok')) { first = false; mistakes++; }
          s.classList.add('ok'); say(ctx, 'bad', (task.okWord ?? 'Sjekk dette: «{w}» er god nynorsk. Let etter et annet ord.').replace('{w}', word));
        }
      };
      para.append(s);
      if (tail) para.append(document.createTextNode(tail));
    }
    paper.append(para);
  }
  const hintBtn = el('button', 'b', '💡 Vis hvor neste feil er');
  hintBtn.onclick = () => { const e = errs.find(e => !e.s.classList.contains('fixed')); if (!e) return; hints++; first = false; paras.forEach(p => p.classList.remove('hint')); e.para.classList.add('hint'); say(ctx, '', 'Det er minst én bokmålsform i det gule avsnittet.'); };
  bar.append(count, hintBtn);
  wrap.append(paper, bar);
  $('options').append(wrap);
  let resolve;
  const doneP = new Promise(r => { resolve = r; });
  function update() {
    count.textContent = `Funnet: ${found} av ${total}`;
    if (total - found === task.remainAt && task.remainPrompt) $('text').textContent = task.remainPrompt;
    if (found === total) {
      hintBtn.remove();
      say(ctx, 'good', task.done ?? 'Alle bokmålsformene er rettet!');
      const b = el('button', 'b go', 'Ferdig ▸'); b.onclick = () => { b.remove(); resolve({ first, mistakes, found, hints }); };
      bar.append(b); A.set(() => b.click());
    }
  }
  update();
  A.set(async () => { for (const e of errs) { if (!e.s.classList.contains('fixed')) { e.s.click(); await wait(40); } } });
  return doneP;
}
