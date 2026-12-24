// End-of-act summary for the pupil and teacher. Loaded only at the very end.
// noScore (act field): no points or first-try count, for acts where a score would be wrong (KRLE «Minnet»).
import { shown } from '../core/lang.js';

export function showSummary({ state, codexDefs, goals, title, noScore = false, onRestart, onNext, onStart, onSave }) {
  document.querySelector('.screen.summary')?.remove();
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const first = state.results.filter(r => r.firstTry).length;
  const screen = el('div', 'screen summary');
  const card = el('div', 'card wide');
  screen.append(card);
  card.append(el('div', 'kicker', 'Oppsummering'), el('h1', null, title),
    ...(noScore ? [] : [el('p', 'big', `⭐ ${state.score} poeng · ${first} av ${state.results.length} oppgaver riktig på første forsøk`)]));

  card.append(el('h2', null, 'Mål du har jobbet med'));
  const ul = el('ul', 'goals'); goals.forEach(g => ul.append(el('li', null, g))); card.append(ul);

  card.append(el('h2', null, 'Dine valg i Nyvik'));
  const ch = el('ul'); Object.values(state.choices).forEach(c => ch.append(el('li', null, c))); card.append(ch);

  if (Object.keys(state.texts).length) {
    card.append(el('h2', null, 'Dine refleksjoner'));
    for (const [k, v] of Object.entries(state.texts)) { card.append(el('div', 'qlabel', k), el('blockquote', null, v)); }
  }

  // Personal texts (state.privateTexts = { key: { text, share } }, used by KRLE): shown only to the pupil and
  // left out of what is copied or printed, unless the pupil ticks «Vis for læreren».
  const priv = Object.entries(state.privateTexts ?? {});
  if (priv.length) {
    const sec = el('div', 'private-texts');
    sec.append(el('h2', null, 'Bare for deg'),
      el('p', null, 'Disse tekstene er personlige. De er lagret bare i denne nettleseren og kommer ikke med når du kopierer eller skriver ut oppsummeringen – med mindre du krysser av for «Vis for læreren».'));
    for (const [k, v] of priv) {
      const item = el('div', v.share ? 'ptext' : 'ptext private');
      const lab = el('label', 'qlabel'), box = el('input');
      box.type = 'checkbox'; box.checked = !!v.share;
      box.onchange = () => { v.share = box.checked; item.className = v.share ? 'ptext' : 'ptext private'; (onSave ?? window.__G?.save)?.(); };
      lab.append(box, ' Vis for læreren – ' + k);
      item.append(lab, el('blockquote', null, v.text));
      sec.append(item);
    }
    const css = el('style', null, '@media print { .private-texts .ptext.private { display: none; } }');
    sec.append(css);
    card.append(sec);
  }

  card.append(el('h2', null, 'Begrepsboka di'));
  const grid = el('div', 'codexgrid');
  for (const t of Object.keys(state.codex)) {
    const d = codexDefs[t] || { term: t, def: '' };
    const c = el('div', 'concept');
    c.append(el('h3', null, shown(d.term)), el('p', null, state.codex[t].own ? `Med dine ord: ${state.codex[t].own}` : shown(d.def)));
    grid.append(c);
  }
  card.append(grid);

  const text = () => [
    `${title} – oppsummering`,
    ...(noScore ? [] : [`Poeng: ${state.score}. Riktig på første forsøk: ${first} av ${state.results.length}.`]),
    '', 'Valg:', ...Object.values(state.choices).map(c => '- ' + c),
    '', 'Refleksjoner:', ...Object.entries(state.texts).map(([k, v]) => `- ${k}: ${v}`),
    ...priv.filter(([, v]) => v.share).map(([k, v]) => `- ${k}: ${v.text}`),
    '', 'Begrepsboka:', ...Object.keys(state.codex).map(t => `- ${shown(codexDefs[t]?.term ?? t)}: ${state.codex[t].own || '(ikke fylt ut)'}`),
  ].join('\n');
  const btns = el('div', 'btns');
  const copy = el('button', null, 'Kopier oppsummering');
  copy.onclick = async () => { try { await navigator.clipboard.writeText(text()); copy.textContent = 'Kopiert ✓'; } catch { window.prompt('Kopier teksten:', text()); } };
  const print = el('button', 'secondary', 'Skriv ut'); print.onclick = () => window.print();
  const again = el('button', 'secondary', 'Spill akten på nytt'); again.onclick = onRestart;
  const explore = el('button', 'secondary', 'Utforsk videre'); explore.onclick = () => screen.remove();
  explore.title = 'Gå tilbake til spillet – for eksempel for å finne tidsglimt du ikke har sett ennå. Menyen ☰ øverst til høyre tar deg videre når du er klar.';
  if (onNext) { const next = el('button', null, 'Videre til neste akt ▸'); next.onclick = onNext; btns.append(next); }
  const start = el('button', 'secondary', 'Til startsiden'); start.onclick = onStart;
  btns.append(copy, print, explore, start, again);
  card.append(btns);
  document.body.append(screen);
  screen.tabIndex = -1; screen.focus();      // so the arrow keys, Space and Page Down scroll the summary
}
