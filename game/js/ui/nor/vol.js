// VØL-skjema (vet – ønsker å vite – lært). Two phases: before reading the pupil writes what they know
// (V) and a question (Ø); after reading the pupil picks what the text actually says (L, checked) and
// says whether the question was answered.
//   before: ui.custom(by, 'vol', ctx => runVol({ ...ctx, task: { phase: 'for', topic, prompt, vHint, oHint, auto } }))
//           → { v, o }
//   after:  ui.custom(by, 'vol', ctx => runVol({ ...ctx, task: { phase: 'etter', prompt, v, o, learned: { options, right: [..] }, answered } }))
//           → { v, o, l: [picked statements], first, answered }
// Test hook: window.__solve() fills in / picks the right statements.
import { style, autoSwitch, say, choice, wait } from './nor_ui.js';

const CSS = `
.vol .grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
.vol .grid > div { background: #fbf8ef; border: 1px solid #d8d0b8; border-radius: 8px; padding: 8px; color: #2a2a22; font-size: 14px; }
.vol .vol-why { display: block; margin-top: 6px; color: #8a6a30; font-size: 13px; }
.vol .grid h4 { margin: 0 0 6px; font-size: 13px; color: #6a5a40; }
@media (max-width: 700px) { .vol .grid { grid-template-columns: 1fr; } }
`;
export function runVol(ctx) {
  const { task, el, $ } = ctx;
  style(); style('vol-css', CSS);
  const A = autoSwitch(); window.__solve = A.solve;
  $('text').textContent = task.prompt;
  return new Promise(async res => {
    const wrap = el('div', 'nr vol'), grid = el('div', 'grid');
    const V = el('div'), O = el('div'), L = el('div');
    V.append(el('h4', null, 'V – Dette vet jeg')); O.append(el('h4', null, 'Ø – Dette ønsker jeg å vite')); L.append(el('h4', null, 'L – Dette har jeg lært'));
    grid.append(V, O, L); wrap.append(grid); $('options').append(wrap);
    if (task.phase === 'for') {
      const v = el('textarea'), o = el('textarea'); v.rows = 3; o.rows = 3;
      v.placeholder = task.vHint ?? 'Det jeg vet fra før …'; o.placeholder = task.oHint ?? 'Et spørsmål jeg vil ha svar på …';
      V.append(v); O.append(o); L.append(el('small', null, 'Fylles ut etter at du har lest.'));
      const go = el('button', 'b go', 'Ferdig ▸'), why = el('small', 'vol-why'); wrap.append(go, why);
      // Say what is missing instead of leaving a silently disabled button.
      const upd = () => {
        const miss = v.value.trim().length < 8 ? 'Skriv litt mer under V – minst en kort setning.'
          : o.value.trim().length < 8 ? 'Skriv et spørsmål under Ø.'
          : !o.value.includes('?') ? 'Husk spørsmålstegn (?) i spørsmålet under Ø.' : '';
        go.disabled = !!miss; why.textContent = miss;
      };
      v.oninput = upd; o.oninput = upd; upd();
      go.onclick = () => { if (!go.disabled) res({ v: v.value.trim(), o: o.value.trim() }); };
      A.set(async () => { v.value = task.auto?.v ?? 'Jeg vet at vi glemmer mye av det vi leser.'; o.value = task.auto?.o ?? 'Hvordan kan jeg huske bedre?'; upd(); await wait(20); go.click(); });
      return;
    }
    V.append(el('div', null, task.v ?? '')); O.append(el('div', null, task.o ?? ''));
    const r = await choice(ctx, A, L, { options: task.learned.options, right: task.learned.right, wrong: task.learned.wrong ?? 'Ikke alt du valgte, står i teksten – eller du mangler noe. Les en gang til.', done: task.learned.done });
    const ans = el('div', 'col'); wrap.append(ans);
    const a = await choice(ctx, A, ans, { prompt: task.answered ?? 'Fikk du svar på spørsmålet ditt (Ø)?', options: ['Ja', 'Delvis', 'Nei – det må jeg finne ut et annet sted'] });
    say(ctx, 'good', a.pick === 2 ? 'Da har du et nytt spørsmål å lete videre med. Det er også læring.' : 'Bra! VØL-skjemaet er ferdig.');
    await wait(400);
    res({ v: task.v, o: task.o, l: r.pick.map(i => task.learned.options[i]), first: r.first, answered: ['ja', 'delvis', 'nei'][a.pick] });
  });
}
