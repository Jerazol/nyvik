// Kildelupen – the source magnifier. A source (post, photo, notice, statement) is shown as a
// card; the pupil clicks the suspicious or trustworthy details («spor») to examine them with
// the four questions of source criticism, then rates how credible the source is.
// Resolves { rating, correct, found }.
export const QUESTIONS = ['Hvem står bak?', 'Når ble det laget?', 'Hvor kommer opplysningene fra?', 'Hvorfor ble det laget?'];
const RATINGS = ['Lite troverdig', 'Delvis troverdig', 'Troverdig'];

export function inspect({ el }, src) {
  return new Promise(res => {
    document.getElementById('actions')?.replaceChildren();      // the line behind is done: no dead «Fortsett» button
    const box = el('div', 'lupe panel');
    box.append(el('div', 'forge-title', '🔍 Kildelupen'));
    const card = el('div', 'lupe-card ' + (src.kind ?? 'post'));
    const head = el('div', 'lupe-head');
    head.append(el('b', null, src.from), el('span', null, src.date));
    card.append(head);
    if (src.title) card.append(el('div', 'lupe-title', src.title));
    const clues = [];
    const body = el('div', 'lupe-body');
    for (const part of src.body) {
      if (typeof part === 'string') { body.append(part); continue; }
      const s = el('span', 'lupe-clue', part.t);
      s.tabIndex = 0;
      s.setAttribute('role', 'button');
      s.onclick = () => reveal(clues.indexOf(c));
      s.onkeydown = e => { if (!done && (e.code === 'Enter' || e.code === 'Space')) { e.preventDefault(); e.stopPropagation(); reveal(clues.indexOf(c)); } };
      const c = { part, s, seen: false };
      clues.push(c); body.append(s);
    }
    card.append(body);
    if (src.img?.endsWith('.svg')) { const im = new Image(); im.src = src.img; im.alt = 'Bildet i kilden'; im.className = 'lupe-photo'; card.append(im); }
    else if (src.img) card.append(el('div', 'lupe-img', src.img));
    const notes = el('div', 'lupe-notes');
    const info = el('div', 'tally-info', `Klikk på de understrekede detaljene. Finn minst ${Math.min(2, clues.length)} spor før du vurderer kilden.`);
    const qs = el('div', 'lupe-qs'); for (const q of QUESTIONS) qs.append(el('span', null, q));
    const btns = el('div', 'lupe-rate');
    const rateBtns = RATINGS.map((r, i) => { const b = el('button', 'opt'); b.append(el('span', 'key', String(i + 1)), el('span', null, r)); b.disabled = true; b.onclick = () => rate(i); btns.append(b); return b; });
    box.append(qs, card, notes, info, btns);
    document.body.append(box);

    const found = () => clues.filter(c => c.seen).length;
    function reveal(i) {
      const c = clues[i]; if (!c || c.seen) return;
      c.seen = true; c.s.classList.add('seen');
      const n = el('div', 'lupe-note');
      n.append(el('b', null, c.part.q ?? 'Spor'), ' ', c.part.clue);
      notes.append(n);
      if (found() >= Math.min(2, clues.length)) { for (const b of rateBtns) b.disabled = false; info.textContent = 'Hvor troverdig er kilden?'; }
    }
    let done = false;
    function rate(i) {
      if (done || rateBtns[i].disabled) return;
      const correct = i === src.rate;
      done = true;
      for (const b of rateBtns) b.disabled = true;
      rateBtns[src.rate].classList.add('right'); if (!correct) rateBtns[i].classList.add('wrong');
      info.textContent = (correct ? '✔ Riktig vurdert. ' : `Kilden er nærmere «${RATINGS[src.rate].toLowerCase()}». `) + src.explain;
      info.classList.add(correct ? 'good' : 'bad');
      const ok = el('button', null, 'Fortsett ▸');
      ok.onclick = finish; box.append(ok); ok.focus();
      res.pending = { rating: i, correct, found: found() };
    }
    function finish() { removeEventListener('keydown', onKey, true); box.remove(); delete window.__lupe; res(res.pending); }
    const onKey = e => {
      const m = e.code.match(/^(?:Digit|Numpad)(\d)$/);
      if (m && +m[1] <= 3) { e.stopPropagation(); rate(+m[1] - 1); }
      if ((e.code === 'Enter' || e.code === 'Space') && done) { e.stopPropagation(); e.preventDefault(); finish(); }
    };
    addEventListener('keydown', onKey, true);
    window.__lupe = { solve: (wrongFirst = false) => { clues.forEach((c, i) => reveal(i)); rate(wrongFirst ? (src.rate + 1) % 3 : src.rate); finish(); } };
  });
}
