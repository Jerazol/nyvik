// Norsk 8. trinn, akt 4 Q3 «Revider»: rewrite your own draft at the desk. The draft (task.draft) stands in a
// text box with what can be better marked (the same checks as Skriveverkstedet, ui/nor/verksted.js, plus
// overused words and same sentence starts highlighted in a copy above the box). Deliver, then see before and
// after side by side with what changed (words, sentences, checks).
// ui.custom(by, 'revider', ctx => runRevider({ ...ctx, task })) → { before, text, checks, ticks, allOk, changed, words }
// task: { prompt, draft, note?, words, sentences, capitals, openings, standard, tips: [], ticks: [], auto(text) }
// Test hook: window.__solve applies task.auto to the draft and delivers.
import { style, wide, autoSwitch, say, words, sentences, esc, wait } from './nor_ui.js';
import { runChecks } from './verksted.js';

const CSS = `
.rev.two { display: grid; grid-template-columns: 1.4fr 1fr; gap: 12px; align-items: start; }
@media (max-width: 760px) { .rev.two { grid-template-columns: 1fr; } }
.rev .marked { font-family: Georgia, serif; font-size: 15px; line-height: 1.6; background: #fbf8ef; border: 1px solid #d8d0b8; border-radius: 10px; padding: 10px 12px; color: #1d2433; }
.rev mark { background: #ffe08a; border-radius: 3px; padding: 0 2px; }
.rev mark.start { background: #c8dcf4; }
.rev textarea { min-height: 170px; font-family: Georgia, serif; }
.rev .tip { font-size: 13.5px; } .rev .tip::before { content: '✎ '; }
.rev .chk { font-size: 13.5px; } .rev .chk.ok b { color: #2a7a2a; } .rev .chk.no b { color: #b06a00; }
.rev .cmp { font-family: Georgia, serif; font-size: 14px; white-space: pre-wrap; }
`;
const WEAK = ['veldig', 'liksom', 'masse', 'ting', 'på en måte', 'egentlig', 'skikkelig', 'kjempe'];

function marked(text) {
  let h = esc(text);
  for (const w of WEAK) h = h.replace(new RegExp(`(^|[^\\p{L}])(${w})(?=[^\\p{L}]|$)`, 'giu'), '$1<mark>$2</mark>');
  // same first word in two sentences after each other
  const ss = sentences(text), firsts = ss.map(s => (words(s)[0] ?? '').toLowerCase());
  const dup = new Set(firsts.filter((f, i) => f && (firsts[i - 1] === f || firsts[i + 1] === f)));
  for (const f of dup) h = h.replace(new RegExp(`(^|[.!?»]\\s+)(${f})(?=[^\\p{L}])`, 'giu'), '$1<mark class="start">$2</mark>');
  return h;
}

export function runRevider(ctx) {
  const { task, el, $ } = ctx;
  style(); style('rev-css', CSS); wide(true);
  const A = autoSwitch(); window.__solve = A.solve;
  $('text').textContent = task.prompt;
  return new Promise(res => {
    const wrap = el('div', 'nr rev two'), left = el('div', 'col'), side = el('div', 'col');
    wrap.append(left, side); $('options').append(wrap);
    if (task.note) left.append(el('div', 'card', task.note));
    const mk = el('div', 'marked'); mk.innerHTML = marked(task.draft);
    left.append(el('div', 'lbl', 'Utkastet ditt – gult: ord som ofte kan strykes, blått: like setningsstarter'), mk);
    const ta = el('textarea'); ta.value = task.draft; ta.lang = task.standard === 'nn' ? 'nn' : 'nb'; ta.spellcheck = true;
    left.append(el('div', 'lbl', 'Skriv om her'), ta);
    const tipBox = el('div', 'card col'); tipBox.append(el('div', 'lbl', 'Tips'));
    for (const t of task.tips ?? []) tipBox.append(el('div', 'tip', t));
    const listBox = el('div', 'card col'), list = el('div', 'col');
    listBox.append(el('div', 'lbl', 'Sjekkliste'), list);
    const tickBox = el('div', 'card col'), ticks = [];
    tickBox.append(el('div', 'lbl', 'Vurder selv'));
    for (const t of task.ticks ?? []) { const l = el('label'), c = el('input'); c.type = 'checkbox'; l.append(c, el('span', null, ' ' + t)); tickBox.append(l); ticks.push([c, t]); }
    const send = el('button', 'b go', 'Lever ▸');
    side.append(tipBox, listBox, tickBox, send);
    let checks = {};
    const changed = () => ta.value.replace(/\s+/g, ' ').trim() !== task.draft.replace(/\s+/g, ' ').trim();
    function upd() {
      checks = runChecks(task, ta.value);
      list.replaceChildren();
      for (const [id, c] of Object.entries(checks)) { const r = el('div', 'chk ' + (c.ok ? 'ok' : 'no')); r.append(el('b', null, c.ok ? '✓ ' : '• '), el('span', null, c.note)); list.append(r); }
      send.disabled = !changed();
      say(ctx, '', changed() ? '' : 'Endre noe i teksten før du leverer.');
    }
    ta.addEventListener('input', upd); upd();
    send.onclick = () => {
      if (send.disabled) return;
      const before = runChecks(task, task.draft), allOk = Object.values(checks).every(c => c.ok);
      left.replaceChildren(); side.replaceChildren();
      $('text').textContent = 'Før og etter';
      const two = el('div', 'two');
      const b = el('div', 'card col'); b.append(el('div', 'lbl', `Før · ${words(task.draft).length} ord · ${sentences(task.draft).length} setninger`), el('div', 'cmp', task.draft));
      const a = el('div', 'card col'); a.append(el('div', 'lbl', `Etter · ${words(ta.value).length} ord · ${sentences(ta.value).length} setninger`), el('div', 'cmp', ta.value.trim()));
      two.append(b, a); left.append(two);
      const better = Object.keys(checks).filter(k => checks[k].ok && !before[k]?.ok).length;
      const sum = el('div', 'card col'); sum.append(el('div', 'lbl', 'Dette ble bedre'));
      sum.append(el('div', null, better ? `${better} punkt${better > 1 ? 'er' : ''} på sjekklista er grønne nå som ikke var det før.` : 'Sjekklista er den samme – men teksten er endret. Les begge høyt: Hvilken liker du best?'));
      const weakBefore = (marked(task.draft).match(/<mark>/g) ?? []).length, weakAfter = (marked(ta.value).match(/<mark>/g) ?? []).length;
      if (weakBefore > weakAfter) sum.append(el('div', null, `Du strøk ${weakBefore - weakAfter} ord som ofte kan strykes.`));
      side.append(sum);
      say(ctx, 'good', 'Revidert! Slik jobber forfattere også.');
      const go = el('button', 'b go', 'Fortsett ▸'); side.append(go);
      go.onclick = () => { wide(false); res({ before: task.draft, text: ta.value.trim(), checks: Object.fromEntries(Object.entries(checks).map(([k, c]) => [k, c.ok])), ticks: ticks.filter(([c]) => c.checked).map(([, t]) => t), allOk, changed: true, words: words(ta.value).length }); };
      A.set(() => go.click());
    };
    A.set(async () => { ta.value = task.auto ? task.auto(task.draft) : task.draft + ' Slutt.'; upd(); ticks.forEach(([c]) => { c.checked = true; }); await wait(20); send.click(); });
  });
}
