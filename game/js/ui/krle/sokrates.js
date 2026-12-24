// Socratic conversation (KRLE 8, Akt I – and usable wherever a claim is tested by questions).
// A claim stands on a card. Step by step it is questioned; the pupil answers Socrates' questions, watches
// a move, or picks the follow-up question that exposes a counter-example. Each time the claim fails it is
// struck through and a better version is written under it. There is no winning: the goal is a better
// definition, and the badge counts the «jeg vet at jeg ikke vet» moments.
//
// runSokrates({ task, el, $, action }) with
//   task = { prompt, title, names: { id: 'Navn' },
//            claim: { by, text },                          – the first claim and who says it
//            moves: [ … ], done }                          – the closing text
//   a move is one of
//     { kind: 'se',   lines: [[who, text], …], revised?, aporia? }              – watch
//     { kind: 'svar', who, q, options: [..], correct?, wrong?, lines?, revised?, aporia? }
//                     – answer a question (correct: index, or leave it out if every answer is fine)
//     { kind: 'spor', q, options: [..], correct, wrong: [msg per option] | msg, lines?, revised?, aporia? }
//                     – pick the question to ask (q is the instruction shown to the pupil)
//   lines are said after a good pick; revised is the new, better claim (a string, or [who, text] so the
//   language check knows who says it); aporia: true counts a moment. Give each move a `by` (whose words the
//   options are) so the language check reads them right: 'du' for the pupil's questions and answers.
// Resolves { first, mistakes, aporia, claims: [every version of the claim] }.
// Test hook: window.__solve plays every move with the right (or first) option.
const CSS = `
.sok { display: grid; gap: 8px; }
.sok .card { background: #fbf6e6; border: 1px solid #d8cba0; border-radius: 10px; padding: 7px 11px; }
.sok .card .lbl { font-size: 11px; letter-spacing: .06em; text-transform: uppercase; color: #8a6a2a; display: flex; justify-content: space-between; }
.sok .card .old { text-decoration: line-through; color: #8a8270; font-size: 13.5px; }
.sok .card .now { font-weight: 700; font-size: 15px; color: #1d2433; }
.sok .log { max-height: 150px; overflow-y: auto; display: grid; gap: 4px; font-size: 14px; line-height: 1.35; padding-right: 4px; }
.sok .log div b { color: #6a3a8a; margin-right: 4px; }
.sok .log div.me b { color: #2a6a8a; }
.sok .q { font-weight: 600; font-size: 14.5px; }
.sok .opts { display: grid; gap: 5px; }
.sok .opts button { text-align: left; font: inherit; font-size: 14px; padding: 7px 10px; border-radius: 8px; border: 1px solid #c8c0a8; background: #fff; cursor: pointer; }
.sok .opts button:hover { background: #f4efe2; }
.sok .opts button.wrong { background: #f4c8c0; }
.sok .owl { font-size: 12px; color: #6a3a8a; }
`;
const style = () => { if (!document.getElementById('sok-css')) { const s = document.createElement('style'); s.id = 'sok-css'; s.textContent = CSS; document.head.append(s); } };
const clean = t => String(t).replace(/[⟨⟩]/g, '');

export function runSokrates({ task, el, $, action }) {
  style();
  return new Promise(res => {
    $('text').textContent = task.prompt;
    const fb = $('feedback');
    const name = id => (id === 'du' ? 'Du' : task.names?.[id] ?? id);
    const wrap = el('div', 'sok');
    const card = el('div', 'card'), log = el('div', 'log'), q = el('div', 'q'), opts = el('div', 'opts');
    wrap.append(card, log, q, opts);
    $('options').append(wrap);
    const claims = [task.claim.text];
    let mistakes = 0, aporia = 0, k = 0, fast = false;
    const drawCard = () => {
      card.replaceChildren();
      const lbl = el('div', 'lbl'); lbl.append(el('span', null, `${task.title ?? 'Påstanden'} · ${name(task.claim.by)}`), el('span', 'owl', aporia ? `🦉 Jeg vet at jeg ikke vet: ${aporia}` : ''));
      card.append(lbl);
      for (const c of claims.slice(0, -1)) card.append(el('div', 'old', clean(c)));
      card.append(el('div', 'now', clean(claims[claims.length - 1])));
    };
    const say = (who, text) => { const d = el('div', who === 'du' ? 'me' : null); d.append(el('b', null, name(who) + ':'), clean(text)); log.append(d); log.scrollTop = log.scrollHeight; };
    const after = m => {
      for (const [w, t] of m.lines ?? []) say(w, t);
      if (m.revised) claims.push(Array.isArray(m.revised) ? m.revised[1] : m.revised);
      if (m.aporia) aporia++;
      drawCard(); k++; setTimeout(play, fast ? 0 : 60);
    };
    function play() {
      q.textContent = ''; opts.replaceChildren(); fb.textContent = ''; fb.className = '';
      if (k >= task.moves.length) {
        q.textContent = '';
        fb.className = 'good'; fb.textContent = task.done ?? '';
        action('Fortsett ▸', () => { window.__solve = null; res({ first: mistakes === 0, mistakes, aporia, claims }); });
        return;
      }
      const m = task.moves[k];
      if (m.kind === 'se') {
        for (const [w, t] of m.lines) say(w, t);
        if (m.revised) claims.push(Array.isArray(m.revised) ? m.revised[1] : m.revised);
        if (m.aporia) aporia++;
        drawCard(); k++;
        const b = el('button', null, 'Se videre ▸'); b.onclick = play; opts.append(b);
        if (fast) play();
        return;
      }
      if (m.kind === 'svar') { say(m.who, m.q); q.textContent = 'Hva svarer du?'; }
      else q.textContent = clean(m.q);
      m.options.forEach((o, i) => {
        const b = el('button', null, clean(o));
        b.onclick = () => {
          if (m.correct != null && i !== m.correct) {
            mistakes++; b.classList.add('wrong'); fb.className = 'bad';
            fb.textContent = clean(Array.isArray(m.wrong) ? (m.wrong[i] ?? m.wrong[0]) : (m.wrong ?? 'Prøv et annet.'));
            return;
          }
          if (m.kind === 'svar') say('du', o); else say('du', o);
          after(m);
        };
        opts.append(b);
      });
    }
    drawCard(); play();
    window.__solve = async () => {
      fast = true;
      for (let guard = 0; guard < 80 && k < task.moves.length; guard++) {
        const m = task.moves[k];
        const btns = opts.querySelectorAll('button');
        if (m.kind === 'se') btns[0]?.click(); else btns[m.correct ?? 0]?.click();
        await new Promise(r => setTimeout(r, 20));
      }
      await new Promise(r => setTimeout(r, 30));
      $('actions').querySelector('button')?.click();
    };
  });
}
