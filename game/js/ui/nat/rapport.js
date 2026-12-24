// The lab report (naturfag 8, akt 2, q4).
//  runRapport – build a lab report from the pieces of an experiment: click a piece, then the heading it
//               belongs under (or drag it). One piece belongs nowhere in a report.
//               task = { prompt, title, sections: [7 headings], bin, cards: [[text, section index]], wrong, done }
//               Resolves { first, sections: { heading: [texts] }, text } (text: the whole report, for the teacher).
//  runFeil    – read someone else's report and click the sentences that have a mistake.
//               task = { prompt, title, lines: [[heading, text, key?]], explain: { key: text }, wrong, done }
//               Resolves { first, found }.
import { style, autoSwitch, next, say } from './forskar_ui.js';

const CSS = `
.rapp { grid-template-columns: 0.9fr 1.3fr; align-items: start; }
.rapp .pool { display: grid; gap: 5px; align-content: start; }
.rapp .pool button { font: inherit; font-size: 12.5px; padding: 5px 8px; text-align: left; background: #fff; color: #2a2a22; border: 1px solid #d8d0b8; border-left: 4px solid #d8a030; border-radius: 6px; cursor: grab; }
.rapp .pool button.sel { border-color: #3a6ab0; background: #e1ecf8; }
.rapp .pool button.shake { animation: rshake .3s; }
@keyframes rshake { 25% { transform: translateX(-4px); } 75% { transform: translateX(4px); } }
.rapp .sheet { background: #fff; color: #2a2a22; border: 1px solid #d8d0b8; border-radius: 4px; padding: 8px 10px; box-shadow: 0 2px 6px rgba(0,0,0,.12); display: grid; gap: 3px; }
.rapp .sheet h4 { margin: 0 0 2px; font-size: 13.5px; text-align: center; }
.rapp .sec { border: 1px dashed transparent; border-radius: 5px; padding: 2px 5px; cursor: pointer; font-size: 12px; }
.rapp .sec:hover, .rapp .sec.drop { border-color: #3a6ab0; background: #f2f7fd; }
.rapp .sec b { display: block; font-size: 11.5px; color: #1a3a6a; }
.rapp .sec .items:empty::after { content: '…'; color: #c8c0b0; }
.rapp .sec.bin { background: #f6f2ea; margin-top: 4px; }
.rapp .sec.bin b { color: #8a4a3a; }
.feil .sheet { background: #fff; color: #2a2a22; border: 1px solid #d8d0b8; border-radius: 4px; padding: 8px 12px; box-shadow: 0 2px 6px rgba(0,0,0,.12); font-size: 13.5px; }
.feil .sheet h4 { margin: 0 0 4px; font-size: 14px; }
.feil .sheet b { color: #1a3a6a; display: block; font-size: 12px; margin-top: 4px; }
.feil .s { cursor: pointer; border-bottom: 1px dotted #a8a090; }
.feil .s:hover { background: #fff4d8; }
.feil .s.hit { background: #f8d4cc; border-bottom: 2px solid #c83a2a; cursor: default; }
.feil .s.ok { background: #eef0ea; text-decoration: none; cursor: default; }
.feil .notes { display: grid; gap: 4px; font-size: 13px; }
.feil .notes div { padding: 4px 8px; background: #fbf2ee; border-left: 4px solid #c83a2a; border-radius: 4px; color: #2a2a22; }
`;

export function runRapport(ctx) {
  const { task, el, $ } = ctx;
  style(); style('rapport-css', CSS);
  const A = autoSwitch();
  window.__solve = A.solve;
  return new Promise(async res => {
    $('text').textContent = task.prompt;
    const wrap = el('div', 'fk two rapp'), pool = el('div', 'pool'), sheet = el('div', 'sheet');
    sheet.append(el('h4', null, task.title));
    wrap.append(pool, sheet);
    $('options').append(wrap);
    const heads = [...task.sections, task.bin];
    const placed = heads.map(() => []);
    const secs = heads.map((h, i) => {
      const s = el('div', 'sec' + (i === task.sections.length ? ' bin' : '')), items = el('div', 'items');
      s.append(el('b', null, h), items);
      s.onclick = () => sel && drop(sel, i);
      s.ondragover = e => { e.preventDefault(); s.classList.add('drop'); };
      s.ondragleave = () => s.classList.remove('drop');
      s.ondrop = e => { e.preventDefault(); s.classList.remove('drop'); const c = cards[+e.dataTransfer.getData('text')]; if (c) drop(c, i); };
      sheet.append(s);
      return { s, items };
    });
    let sel = null, first = true, left = task.cards.length;
    const cards = task.cards.map(([text, sec], k) => ({ text, sec, k, b: null }));
    let finish;
    const done = new Promise(r => { finish = r; });
    function drop(c, i) {
      if (c.sec !== i) {
        first = false; c.b.classList.remove('shake'); void c.b.offsetWidth; c.b.classList.add('shake');
        return say(ctx, 'bad', task.wrong);
      }
      placed[i].push(c.text);
      secs[i].items.append(el('div', null, (i === task.sections.length ? '✗ ' : '') + c.text));
      c.b.remove(); sel = null; say(ctx, '', '');
      if (--left === 0) { say(ctx, 'good', task.done); finish(); }
    }
    [...cards].sort(() => Math.random() - 0.5).forEach(c => {
      const b = el('button', null, c.text);
      b.draggable = true;
      b.ondragstart = e => e.dataTransfer.setData('text', String(c.k));
      b.onclick = () => { pool.querySelectorAll('.sel').forEach(x => x.classList.remove('sel')); sel = sel === c ? null : c; if (sel) b.classList.add('sel'); };
      c.b = b; pool.append(b);
    });
    A.set(() => cards.forEach(c => drop(c, c.sec)));
    await done;
    pool.remove(); wrap.classList.remove('two');
    await next(ctx, A);
    window.__solve = null;
    const sections = Object.fromEntries(task.sections.map((h, i) => [h, placed[i]]));
    const text = task.sections.map((h, i) => `${h}: ${placed[i].join(' ')}`).join('\n');
    res({ first, sections, text });
  });
}

export function runFeil(ctx) {
  const { task, el, $ } = ctx;
  style(); style('rapport-css', CSS);
  const A = autoSwitch();
  window.__solve = A.solve;
  return new Promise(async res => {
    $('text').textContent = task.prompt;
    const wrap = el('div', 'fk feil'), sheet = el('div', 'sheet'), notes = el('div', 'notes');
    sheet.append(el('h4', null, task.title));
    wrap.append(sheet, notes);
    $('options').append(wrap);
    const keys = task.lines.filter(l => l[2]).map(l => l[2]);
    let first = true, found = 0, finish;
    const done = new Promise(r => { finish = r; });
    const spans = task.lines.map(([head, text, key]) => {
      if (head) sheet.append(el('b', null, head));
      const s = el('span', 's', text);
      s.onclick = () => {
        if (s.classList.contains('hit') || s.classList.contains('ok')) return;
        if (!key) { first = false; s.classList.add('ok'); return say(ctx, 'bad', task.wrong); }
        s.classList.add('hit'); found++;
        notes.append(el('div', null, `${found}. ${task.explain[key]}`));
        say(ctx, found === keys.length ? 'good' : '', found === keys.length ? task.done : `Feil funnet: ${found} av ${keys.length}`);
        if (found === keys.length) finish();
      };
      const line = el('div'); line.append(s); sheet.append(line);
      return { s, key };
    });
    A.set(() => spans.filter(x => x.key).forEach(x => x.s.click()));
    await done;
    await next(ctx, A);
    window.__solve = null;
    res({ first, found });
  });
}
