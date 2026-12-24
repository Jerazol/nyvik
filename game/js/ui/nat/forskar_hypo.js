// From rumour to hypothesis (naturfag 8, akt 2, q1). For each claim: pick the question that can be
// tested, then build a hypothesis «Hvis …, så …» from two columns of parts. Shows the finished
// hypothesis on a card. task = { prompt, claims: [{ claim, questions, correct, ifs, thens, right: [i, j] }],
// wrongQ, wrongH, good }. Resolves { first, hypos: [text] }.
import { style, autoSwitch, choice, next, say } from './forskar_ui.js';

const CSS = `
.hypo .claim { font-size: 15px; font-weight: 700; padding: 6px 10px; background: #fff4d8; border-left: 4px solid #d8a030; border-radius: 6px; }
.hypo .cols { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.hypo .card { padding: 8px 12px; background: #e8f4e4; border: 1px solid #a8d0a0; border-radius: 8px; font-size: 14.5px; }
.hypo .cards { display: grid; gap: 6px; }
`;

export function runHypotese(ctx) {
  const { task, el, $ } = ctx;
  style(); style('hypo-css', CSS);
  const A = autoSwitch();
  window.__solve = A.solve;
  return new Promise(async res => {
    const wrap = el('div', 'fk hypo'), made = el('div', 'cards'), stage = el('div', 'col');
    wrap.append(made, stage);
    $('options').append(wrap);
    let first = true;
    const hypos = [];
    for (const c of task.claims) {
      $('text').textContent = task.prompt;
      const claim = el('div', 'claim', c.claim);
      stage.replaceChildren(claim);
      const qBox = el('div', 'col'); stage.append(qBox);
      const q = await choice(ctx, A, qBox, { prompt: `Ryktet: ${c.claim}. Hvilket spørsmål kan vi teste?`, options: c.questions, right: c.correct, wrong: task.wrongQ }, { label: 'Spørsmål vi kan teste' });
      first &&= q.first;
      say(ctx, '', '');
      // the hypothesis: one part from each column; both must be right
      $('text').textContent = `${task.good} Lag hypotesen nå: velg en «hvis»-del og en «så»-del.`;
      const cols = el('div', 'cols'), L = el('div', 'col'), R = el('div', 'col');
      cols.append(L, R); qBox.replaceChildren(cols);
      let pickL = null, pickR = null;
      const done = await new Promise(ok => {
        const mk = (box, items, side) => { const bs = items.map((t, i) => {
          const b = el('button', 'b', t);
          b.onclick = () => {
            if (b.disabled) return;
            [...box.querySelectorAll('button')].forEach(x => x.classList.remove('sel', 'wrong'));
            b.classList.add('sel');
            if (side === 0) pickL = i; else pickR = i;
            if (pickL == null || pickR == null) return say(ctx, '', '');
            if (pickL === c.right[0] && pickR === c.right[1]) {
              [...cols.querySelectorAll('button')].forEach(x => { x.disabled = true; });
              say(ctx, 'good', task.good); return ok();
            }
            first = false;
            (pickL !== c.right[0] ? Lb[pickL] : Rb[pickR]).classList.add('wrong');
            say(ctx, 'bad', task.wrongH);
          };
          return b;
        }); [...bs].sort(() => Math.random() - 0.5).forEach(b => box.append(b)); return bs; };
        L.append(el('div', 'lbl', 'Hvis …'));
        R.append(el('div', 'lbl', '… så'));
        const Lb = mk(L, c.ifs, 0), Rb = mk(R, c.thens, 1);
        A.set(() => { Lb[c.right[0]].click(); Rb[c.right[1]].click(); });
      });
      void done;
      const h = `${c.ifs[c.right[0]]} ${c.thens[c.right[1]]}`;
      hypos.push(h);
      made.append(el('div', 'card', '💡 ' + h));
      stage.replaceChildren();
    }
    $('text').textContent = 'To rykter – to hypoteser vi kan teste.';
    await next(ctx, A);
    window.__solve = null;
    res({ first, hypos });
  });
}
