// KRLE 8, Akt IV: four kinds of sources about the persecution of Jews in Norway in 1942. Each card describes
// a KIND of source that exists (an order from the police, a protest letter, letters from people who fled, the
// testimonies of survivors) – the game invents no documents and quotes none. For each card the pupil picks
// what this kind of source can tell us; the reply explains, and also says what the source cannot tell.
// There is no score, no timer and no wrong-answer sound: a less good choice just gets a calm explanation.
// runKilder({ task, el, $, action }) with task = { prompt, cards: [{ icon, title, who, text, options, best,
// reply: [text per option], cannot }], done }. Resolves { picks }. Test hook: window.__solve.
const CSS = `
.kkild .card { background: #f6f2e8; border: 1px solid #d8d0b8; border-radius: 10px; padding: 10px 12px; margin-bottom: 8px; }
.kkild .card h4 { margin: 0 0 2px; font-size: 15px; }
.kkild .card .who { font-size: 12px; color: #6a6250; margin-bottom: 4px; }
.kkild .card p { margin: 4px 0; font-size: 13.5px; line-height: 1.35; }
.kkild .opts { display: grid; gap: 5px; margin-top: 6px; }
.kkild .opts button { text-align: left; font: inherit; font-size: 13.5px; padding: 6px 9px; background: #fff; border: 1px solid #d8d0b8; border-radius: 8px; cursor: pointer; }
.kkild .opts button.best { background: #eef2e4; border-color: #7a9a5a; }
.kkild .opts button.picked { outline: 2px solid #6a6a8a; }
.kkild .note { font-size: 13px; color: #3a3a4a; margin-top: 6px; }
.kkild .count { font-size: 12px; color: #6a6250; text-align: right; }
`;
const style = () => { if (!document.getElementById('kkild-css')) { const s = document.createElement('style'); s.id = 'kkild-css'; s.textContent = CSS; document.head.append(s); } };

export function runKilder({ task, el, $, action }) {
  style();
  return new Promise(res => {
    $('text').textContent = task.prompt;
    const wrap = el('div', 'kkild'); $('options').append(wrap);
    const picks = []; let i = 0;
    function show() {
      const c = task.cards[i]; wrap.replaceChildren();
      const card = el('div', 'card');
      card.append(el('div', 'count', `Kilde ${i + 1} av ${task.cards.length}`), el('h4', null, `${c.icon} ${c.title}`), el('div', 'who', c.who), el('p', null, c.text));
      const opts = el('div', 'opts'), note = el('div', 'note');
      const btns = c.options.map((o, k) => { const b = el('button', null, o); b.onclick = () => choose(k); opts.append(b); return b; });
      card.append(el('p', null, 'Hva kan denne kilden fortelle oss?'), opts, note); wrap.append(card);
      let done = false;
      function choose(k) {
        if (done) return; done = true; picks.push(k);
        btns.forEach((b, n) => { b.disabled = true; if (n === c.best) b.classList.add('best'); if (n === k) b.classList.add('picked'); });
        note.textContent = `${c.reply[k]} Det kilden ikke forteller: ${c.cannot}`;
        $('actions').replaceChildren();
        action(i + 1 < task.cards.length ? 'Neste kilde ▸' : 'Fortsett ▸', () => { i++; $('actions').replaceChildren(); if (i < task.cards.length) show(); else { $('feedback').textContent = task.done; window.__solve = null; res({ picks }); } });
      }
      window.__choose = choose;
    }
    show();
    window.__solve = async () => {
      for (let n = 0; n < task.cards.length; n++) { window.__choose(task.cards[n].best); await new Promise(r => setTimeout(r, 20)); $('actions').querySelector('button')?.click(); await new Promise(r => setTimeout(r, 20)); }
    };
  });
}
