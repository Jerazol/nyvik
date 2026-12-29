// Sorting task: put cards into categories. Click a card, then a category (or drag it).
// Wrong cards bounce back to the pool so the pupil can try again. An item may carry a third element,
// why it belongs where it does ([text, category, why]); the explanations of the wrong cards are shown.
// Resolves true if everything was right on the first check.
import { shown } from '../core/lang.js';

export function runSorter({ task, el, $, action, setPrimary }) {
  return new Promise(res => {
    $('text').textContent = shown(task.prompt);
    const wrap = el('div', 'sorter');
    const pool = el('div', 'pool');
    const cols = task.categories.map((name, ci) => {
      const col = el('div', 'col');
      col.append(el('div', 'colhead', shown(name)));
      const drop = el('div', 'drop'); col.append(drop);
      col.onclick = () => { if (selected) { place(selected, ci); } };
      col.tabIndex = 0; col.setAttribute('role', 'group'); col.setAttribute('aria-label', shown(name));
      col.onkeydown = e => { if (e.target === col && (e.code === 'Enter' || e.code === 'Space')) { e.preventDefault(); e.stopPropagation(); col.onclick(); } };
      col.ondragover = e => e.preventDefault();
      col.ondrop = e => { e.preventDefault(); const i = e.dataTransfer.getData('text'), c = i === '' ? null : cards[+i]; if (c) place(c, ci); };
      return { col, drop };
    });
    wrap.style.setProperty('--cols', task.categories.length);
    let selected = null, first = true;
    const shuffled = task.items.map((it, i) => ({ text: it[0], cat: it[1], why: it[2], i })).sort(() => Math.random() - 0.5);
    const cards = [];
    shuffled.forEach(it => {
      const c = el('button', 'card', shown(it.text));
      c.draggable = true;
      c.ondragstart = e => e.dataTransfer.setData('text', String(cards.indexOf(c)));
      c.onclick = e => {
        e.stopPropagation();
        if (c.classList.contains('locked')) return;
        if (selected) selected.classList.remove('sel');
        selected = selected === c ? null : c;
        if (selected) c.classList.add('sel');
      };
      c.dataset.cat = it.cat; c.dataset.at = ''; c.why = it.why;
      cards.push(c); pool.append(c);
    });
    const place = (c, ci) => {
      if (c.classList.contains('locked')) return;
      cols[ci].drop.append(c); c.dataset.at = ci; c.classList.remove('sel', 'bad'); selected = null; update();
    };
    const fb = $('feedback');
    const update = () => { check.disabled = cards.some(c => c.dataset.at === ''); };
    wrap.append(pool, el('div', 'cols'));
    wrap.lastChild.append(...cols.map(c => c.col));
    $('options').append(wrap);

    const check = action('Sjekk svar', () => {
      let wrong = 0; const why = [];
      for (const c of cards) {
        if (c.classList.contains('locked')) continue;
        if (c.dataset.at === c.dataset.cat) c.classList.add('locked', 'ok');
        // back to the pool in a moment, unless the pupil has already moved it
        else { wrong++; if (c.why) why.push(c.why); c.classList.add('bad'); c.dataset.at = ''; setTimeout(() => { if (c.dataset.at === '') pool.append(c); }, 450); }
      }
      if (wrong) {
        first = false;
        fb.className = 'bad';
        // up to two explanations for the cards that went wrong; otherwise the task's general hint
        fb.textContent = `${wrong} kort havnet feil og er lagt tilbake. ${shown(why.length ? why.slice(0, 2).join(' ') + ' Prøv igjen!' : task.hint || 'Prøv igjen!')}`;
        update(); check.disabled = true;
        setTimeout(update, 500);
      } else {
        fb.className = 'good';
        fb.textContent = (first ? 'Alt riktig! ' : 'Nå stemmer alt! ') + shown(task.explain || '');
        $('actions').replaceChildren();
        action('Fortsett ▸', () => res(first));
      }
    }, { disabled: true });
    // test hook: lets the automated playthrough solve the task
    window.__sorter = { solve: () => { cards.forEach(c => place(c, +c.dataset.cat)); check.click(); } };
  });
}
