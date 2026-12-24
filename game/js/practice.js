// «Øv til prøven»: practise an act's questions and sorting tasks before a test.
// No 3D world – only the dialogue box – so it opens fast on any laptop.
// The questions come straight from the act's content files (content/aktN/q*.js), so a new
// question in an act is automatically part of the practice too. A question or sorting task
// can opt out with `ove: false` (e.g. when it only makes sense in the middle of the story).
// Answers here never touch the act's score or save.
import { ACTS } from './acts.js';
import { createUI } from './ui/ui.js';
import { pressesFocused } from './core/input.js';
import { shown } from './core/lang.js';

const $ = id => document.getElementById(id);
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
const STORE = 'nyvik-ove';
const SHORT = 8;   // a short round

const isAsk = o => typeof o.q === 'string' && Array.isArray(o.options) && o.correct !== undefined;
const isSort = o => Array.isArray(o.categories) && Array.isArray(o.items) && typeof o.prompt === 'string';

// Every ask and sort in the act's quest content, in story order.
async function collect(act) {
  const files = act.contentFiles.filter(f => /^q\d/.test(f));
  const mods = await Promise.all(files.map(f => import(`../content/${act.dir ?? act.id}/${f}.js`)));
  const out = [], seen = new Set();
  const walk = (o, depth) => {
    if (!o || typeof o !== 'object' || depth > 6) return;
    if (isAsk(o) || isSort(o)) {
      const key = o.q ?? o.prompt;
      if (o.ove !== false && !seen.has(key)) { seen.add(key); out.push({ kind: isAsk(o) ? 'ask' : 'sort', task: o }); }
      return;
    }
    for (const v of Object.values(o)) walk(v, depth + 1);
  };
  mods.forEach(m => walk(m.default, 0));
  return out;
}

const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

// Which concepts from the concept book a task is about (by matching the terms in its text).
function conceptsFor(item, defs) {
  const t = item.task;
  const parts = item.kind === 'ask'
    ? [t.q, ...[].concat(t.correct).map(i => t.options[i]), t.explain]
    : [t.prompt, ...t.categories, t.explain];
  const text = parts.filter(Boolean).join(' ').toLowerCase();
  const hits = [];
  for (const [key, d] of Object.entries(defs)) {
    if (/\(Tidsglimt\)/.test(d.def)) continue;
    const term = d.term.toLowerCase(), first = term.split(' ')[0];
    const needles = [term, key.replace(/_/g, ' ')];
    if (term.includes(' ') && first.length >= 6) needles.push(first);
    const n = needles.find(s => text.includes(s));
    if (n) hits.push({ key, d, len: n.length });
  }
  // «rolle» also matches «rollekonflikt»: keep the most specific ones
  const keep = hits.filter(h => !hits.some(o => o !== h && o.d.term.toLowerCase().includes(h.d.term.toLowerCase())));
  return keep.sort((a, b) => b.len - a.len).slice(0, 2);
}

const loadStore = () => { try { return JSON.parse(localStorage.getItem(STORE)) || {}; } catch { return {}; } };
export const practiceRecord = actId => loadStore()[actId] ?? null;

export async function runPractice(actId) {
  const act = ACTS[actId];
  document.body.classList.add('ove');
  $('menu').remove();
  document.title = `Nyvik – Øv til prøven – ${act.title}`;

  const [folk, codex, items] = await Promise.all([act.folk(), act.codex(), collect(act)]);
  const defs = codex.default, goals = codex.GOALS ?? [];

  // A tiny stand-in for the game's input: the dialogue only needs a key handler.
  const input = { blocked: false, uiHandler: null, block(on) { this.blocked = on; } };
  addEventListener('keydown', e => {
    if (!input.uiHandler || e.repeat || e.target.closest?.('textarea') || pressesFocused(e)) return;
    if (['Enter', 'NumpadEnter', 'Space'].includes(e.code)) e.preventDefault();
    input.uiHandler(e);
  });
  const state = { codex: {}, results: [], score: 0, texts: {}, choices: {} };
  const ui = createUI({ input, state, save: () => {} });
  const langOf = id => folk.FAMILIES?.[folk.PEOPLE?.[id]?.family]?.lang ?? null;
  ui.setSpeakers(id => ({ name: folk.PEOPLE?.[id]?.name ?? (id === 'forteller' ? '' : id), role: folk.PEOPLE?.[id]?.title, lang: langOf(id) }));
  ui.setCodex(defs);
  let lastFirst = true;
  ui.setRecorder((q, text, first) => { lastFirst = first; });

  const bar = el('div', 'panel'); bar.id = 'ovebar'; bar.hidden = true;
  document.body.append(bar);
  const screen = el('div', 'screen'); document.body.append(screen);
  // the start page (index.html), or the plain act list on game.html if the pupil came from there
  const toStart = () => {
    let home = null; try { home = localStorage.getItem('nyvik-startside'); } catch { /* blocked */ }
    location.href = home === 'aktliste' ? location.pathname : new URL('./', location.href).pathname;
  };

  function intro() {
    bar.hidden = true;
    const card = el('div', 'card wide');
    card.append(el('div', 'kicker', 'Øv til prøven'), el('h1', null, act.title));
    card.append(el('p', null, `Her får du alle spørsmålene og sorteringsoppgavene fra ${act.title.replace(/^Akt [IVX\d]+: /, '')} i tilfeldig rekkefølge. Bommer du, får du forklaringen på begrepet. Poengene teller ikke i spillet.`));
    if (goals.length) {
      card.append(el('div', 'qlabel', 'Dette bør du kunne:'));
      const ul = el('ul', 'goals'); goals.forEach(g => ul.append(el('li', null, g))); card.append(ul);
    }
    const rec = practiceRecord(actId);
    if (rec) card.append(el('p', 'status', `Sist gang: ${rec.last} av ${rec.lastOf} riktige på første forsøk. Beste: ${rec.best} av ${rec.bestOf}.`));
    const btns = el('div', 'actbtns ovebtns');
    const b = (label, fn, cls) => { const x = el('button', cls, label); x.onclick = fn; btns.append(x); return x; };
    b(`Øv på alt (${items.length} oppgaver)`, () => round(shuffle(items))).id = 'ove-all';
    if (items.length > SHORT + 2) b(`Kort runde (${SHORT})`, () => round(shuffle(items).slice(0, SHORT)), 'secondary').id = 'ove-short';
    b('Tilbake til startsiden', toStart, 'secondary');
    card.append(btns);
    screen.replaceChildren(card); screen.hidden = false;
  }

  async function round(list) {
    screen.hidden = true; bar.hidden = false;
    // «Avslutt» mid-question just leaves the open question behind (its promise never resolves).
    const missed = [];
    let right = 0;
    for (let i = 0; i < list.length; i++) {
      const item = list[i];
      const info = el('span'); info.append(el('i', null, ` · ${act.title}`), ` · Oppgave ${i + 1} av ${list.length} · ✓ ${right}`);
      bar.replaceChildren(el('b', null, 'Øv til prøven'), info);
      const quit = el('button', 'secondary', 'Avslutt'); quit.onclick = () => { ui.close(); finish(list.slice(0, i), right, missed, true); };
      bar.append(quit);
      lastFirst = true;
      if (item.kind === 'ask') await ui.ask(item.task, 'ove'); else await ui.sort(item.task, 'ove');
      if (lastFirst) { right++; continue; }
      missed.push(item);
      for (const c of conceptsFor(item, defs)) await ui.say('forteller', `📖 ${c.d.term}: ${c.d.def}`);
    }
    ui.close();
    finish(list, right, missed, false);
  }

  function finish(list, right, missed, stopped) {
    bar.hidden = true;
    const total = list.length;
    if (!stopped && total) {
      const all = loadStore(), prev = all[actId];
      const better = !prev || right / total > prev.best / prev.bestOf;
      all[actId] = { last: right, lastOf: total, best: better ? right : prev.best, bestOf: better ? total : prev.bestOf };
      try { localStorage.setItem(STORE, JSON.stringify(all)); } catch { /* storage full or blocked */ }
    }
    const card = el('div', 'card wide');
    card.append(el('div', 'kicker', 'Øv til prøven'), el('h1', null, stopped ? 'Avsluttet' : 'Ferdig!'));
    card.append(el('p', 'ove-score', total ? `${right} av ${total} riktige på første forsøk.` : 'Du svarte ikke på noen oppgaver.'));
    const learn = new Map();
    missed.forEach(m => conceptsFor(m, defs).forEach(c => learn.set(c.key, c.d)));
    if (learn.size) {
      card.append(el('div', 'qlabel', 'Begreper du bør repetere:'));
      for (const d of learn.values()) { const c = el('div', 'concept'); c.append(el('h3', null, shown(d.term)), el('p', null, shown(d.def))); card.append(c); }
    } else if (total && !missed.length) card.append(el('p', null, 'Alt riktig på første forsøk – du er klar for prøven! 🎉'));
    const btns = el('div', 'actbtns ovebtns');
    const b = (label, fn, cls) => { const x = el('button', cls, label); x.onclick = fn; btns.append(x); return x; };
    if (missed.length) b(`Øv på de du bommet på (${missed.length})`, () => round(shuffle(missed))).id = 'ove-missed';
    b('Øv igjen', intro, missed.length ? 'secondary' : '').id = 'ove-again';
    b('Tilbake til startsiden', toStart, 'secondary');
    card.append(btns);
    screen.replaceChildren(card); screen.hidden = false;
    window.__ove = { right, total, missed: missed.length, stopped };
  }

  intro();
}
