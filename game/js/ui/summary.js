// End-of-act summary for the pupil and teacher. Loaded only at the very end.
export function showSummary({ state, codexDefs, goals, title, onRestart, onNext, onStart }) {
  document.querySelector('.screen.summary')?.remove();
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const first = state.results.filter(r => r.firstTry).length;
  const screen = el('div', 'screen summary');
  const card = el('div', 'card wide');
  screen.append(card);
  card.append(el('div', 'kicker', 'Oppsummering'), el('h1', null, title),
    el('p', 'big', `⭐ ${state.score} poeng · ${first} av ${state.results.length} oppgaver riktig på første forsøk`));

  card.append(el('h2', null, 'Mål du har jobbet med'));
  const ul = el('ul', 'goals'); goals.forEach(g => ul.append(el('li', null, g))); card.append(ul);

  card.append(el('h2', null, 'Dine valg i Nyvik'));
  const ch = el('ul'); Object.values(state.choices).forEach(c => ch.append(el('li', null, c))); card.append(ch);

  if (Object.keys(state.texts).length) {
    card.append(el('h2', null, 'Dine refleksjoner'));
    for (const [k, v] of Object.entries(state.texts)) { card.append(el('div', 'qlabel', k), el('blockquote', null, v)); }
  }

  card.append(el('h2', null, 'Begrepsboka di'));
  const grid = el('div', 'codexgrid');
  for (const t of Object.keys(state.codex)) {
    const d = codexDefs[t] || { term: t, def: '' };
    const c = el('div', 'concept');
    c.append(el('h3', null, d.term), el('p', null, state.codex[t].own ? `Med dine ord: ${state.codex[t].own}` : d.def));
    grid.append(c);
  }
  card.append(grid);

  const text = () => [
    `${title} – oppsummering`,
    `Poeng: ${state.score}. Riktig på første forsøk: ${first} av ${state.results.length}.`,
    '', 'Valg:', ...Object.values(state.choices).map(c => '- ' + c),
    '', 'Refleksjoner:', ...Object.entries(state.texts).map(([k, v]) => `- ${k}: ${v}`),
    '', 'Begrepsboka:', ...Object.keys(state.codex).map(t => `- ${codexDefs[t]?.term ?? t}: ${state.codex[t].own || '(ikke fylt ut)'}`),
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
}
