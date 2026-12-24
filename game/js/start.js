// index.html (the start page): pick subject and grade, see each term's acts and your progress.
// Deliberately light: no Three.js and no game engine. Choosing an act opens the
// subject's game page with ?akt=…&autostart=ny|fortsett, the same links «Videre til
// neste akt» and the tests use, so the game itself needs no changes.
import { PRESETS, detectQuality, qualitySetting, setQualitySetting } from './core/quality.js';
import { peekSave, clearSave } from './core/save.js';
import { GRADES, TERMS, SUBJECTS, subjectById, actsFor, gradeStatus } from './catalog.js';
import { isLocked, applyUrl, LOCKED_TEXT } from './core/laas.js';
applyUrl();   // the teacher lock: ?apne=<act id> / ?las=<act id> (js/core/laas.js)

const $ = id => document.getElementById(id);
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
const params = new URLSearchParams(location.search);
// Old links went straight to the game on this address (?akt=akt2&autostart=fortsett, ?ove=akt3):
// the game now lives in game.html, so send them on.
if (params.has('akt') || params.has('ove') || params.has('autostart')) location.replace('game.html' + location.search);
if (params.get('touch') === '1' || matchMedia('(pointer: coarse)').matches) document.body.classList.add('touch');

// Remember this page as «home», so ☰ → «Til startsiden» in the game comes back here.
const HOME = 'nyvik-startside', CHOICE = 'nyvik-valg';
const store = (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch { /* blocked */ } };
store(HOME, null);   // this page is the default «home»
$('classic').onclick = () => store(HOME, 'aktliste');

const STATUS = { klar: 'Klar', arbeid: 'Under arbeid', ukjent: 'Ikke planlagt ennå', kommer: 'Kommer' };

let choice = { subject: 'saf', grade: 8 };
try { choice = { ...choice, ...JSON.parse(localStorage.getItem(CHOICE)) }; } catch { /* first visit */ }
if (params.get('fag')) choice.subject = params.get('fag');
if (params.get('trinn')) choice.grade = +params.get('trinn');
if (subjectById(choice.subject)?.status !== 'klar') choice.subject = 'saf';
if (!GRADES.includes(choice.grade)) choice.grade = 8;

function pick(change) {
  choice = { ...choice, ...change };
  store(CHOICE, JSON.stringify(choice));
  render();
}

function quality() {
  const auto = detectQuality(), sel = $('quality');
  sel.replaceChildren(new Option(`Automatisk (${PRESETS[auto].label})`, 'auto'),
    ...Object.entries(PRESETS).map(([k, p]) => new Option(p.label, k)));
  sel.value = qualitySetting();
  sel.onchange = () => setQualitySetting(sel.value);
}

function subjects() {
  $('subjects').replaceChildren(...SUBJECTS.map(s => {
    const b = el('button', 'chip');
    b.append(el('span', null, s.icon), el('span', null, s.name));
    if (s.status !== 'klar') { b.disabled = true; b.append(el('small', null, STATUS[s.status])); }
    b.setAttribute('aria-pressed', String(s.id === choice.subject));
    b.onclick = () => pick({ subject: s.id });
    return b;
  }));
}

function grades(subject) {
  $('grades').replaceChildren(...GRADES.map(g => {
    const st = gradeStatus(subject, g), b = el('button', 'grade');
    b.id = `trinn-${g}`;
    const s = el('small'); s.append(el('span', `dot ${st}`), STATUS[st]);
    b.append(el('b', null, `${g}. trinn`), s);
    b.setAttribute('aria-pressed', String(g === choice.grade));
    b.onclick = () => pick({ grade: g });
    return b;
  }));
}

const play = (subject, act, mode) => {
  location.href = `${subject.play}?akt=${encodeURIComponent(act.id)}&autostart=${mode}`;
};

function actCard(subject, a, isNext) {
  const save = peekSave(a.id), n = a.quests.length;
  const done = Math.min(save?.quest ?? 0, n);
  const card = el('div', 'act' + (save?.finished ? ' done' : '') + (isNext ? ' next' : ''));
  card.id = `kort-${a.id}`;
  const body = el('div', 'actbody');
  const status = save?.finished ? `✓ Fullført · ⭐ ${save.score ?? 0}`
    : save ? `Pågår – ${done} av ${n} oppdrag` : isNext ? 'Neste akt' : 'Ikke startet';
  const locked = isLocked(a);
  body.append(el('b', null, (locked ? '🔒 ' : '') + a.title), el('span', 'kick', a.kicker + (a.draft ? ' · utkast' : '') + (a.readFirst ? ' · les før bruk' : '')), el('span', null, a.desc), el('span', 'status', locked ? LOCKED_TEXT : status));
  if (save) { const m = el('div', 'meter'), i = el('i'); i.style.width = `${save.finished ? 100 : Math.round(done / n * 100)}%`; m.append(i); body.append(m); }
  const btns = el('div', 'actbtns');
  if (locked) { card.append(el('div', 'actnum', a.number), body, btns); return card; }
  if (save) {
    const c = el('button', null, save.finished ? 'Utforsk' : 'Fortsett'); c.id = `cont-${a.id}`;
    c.onclick = () => play(subject, a, 'fortsett');
    const r = el('button', 'secondary', 'Start på nytt'); r.id = `new-${a.id}`;
    r.onclick = () => { if (confirm(`Vil du slette lagringen og starte ${a.title} på nytt?`)) { clearSave(a.id); play(subject, a, 'ny'); } };
    btns.append(c, r);
  } else {
    const s = el('button', null, 'Start'); s.id = `new-${a.id}`;
    s.onclick = () => play(subject, a, 'ny');
    btns.append(s);
  }
  const ove = el('button', 'ovebtn', 'Øv til prøven'); ove.id = `ove-${a.id}`;
  ove.title = 'Spørsmålene fra akten, uten å gå rundt i spillet';
  ove.onclick = () => { location.href = `${subject.play}?ove=${encodeURIComponent(a.id)}`; };
  btns.append(ove);
  card.append(el('div', 'actnum', a.number), body, btns);
  return card;
}

function slot(subject, grade, term, info) {
  const d = el('div', 'slot ' + info.status);
  if (info.status === 'arbeid') {
    d.append(el('b', null, `${grade}. trinn – under arbeid. `), info.note ?? 'Aktene for denne perioden lages nå.');
  } else {
    d.append(el('b', null, 'Ikke planlagt ennå. '),
      `Det finnes ingen arbeidsplan for ${term.name.toLowerCase()}en på ${grade}. trinn i ${subject.name.toLowerCase()} ennå. Her kommer det akter når planen er klar.`);
  }
  return d;
}

let renderId = 0;
async function render() {
  const id = ++renderId;
  const subject = subjectById(choice.subject), grade = choice.grade, g = subject.grades?.[grade] ?? {};
  subjects(); grades(subject);
  const lists = await Promise.all(TERMS.map(t => actsFor(subject, grade, t.id)));
  if (id !== renderId) return;                       // a newer click won
  const all = lists.flat();
  const next = all.find(a => !peekSave(a.id)?.finished);

  const out = [el('div', 'kicker', `${subject.name} · ${grade}. trinn`)];
  out.push(el('h2', null, g.title ?? `${subject.world ?? subject.name} – ${grade}. trinn`));
  if (g.blurb) out.push(el('p', null, g.blurb));
  TERMS.forEach((t, i) => {
    const info = g.terms?.[t.id] ?? { status: 'ukjent' };
    const sec = el('section', 'term'); sec.id = `termin-${t.id}`;
    const head = el('div', 'termhead');
    const n = lists[i].length, wip = info.status === 'arbeid';
    const st = el('span'); st.append(el('span', `dot ${n && !wip ? 'klar' : info.status}`), n ? `${n} ${n === 1 ? 'akt' : 'akter'}${wip ? ' · under arbeid' : ''}` : STATUS[info.status]);
    head.append(el('h3', null, t.name), el('span', null, t.weeks), st);
    const acts = el('div', 'acts');
    if (n) acts.append(...lists[i].map(a => actCard(subject, a, a === next)));
    if (!n || wip) acts.append(slot(subject, grade, t, info));   // a term still being made says so under its first acts
    sec.append(head, acts);
    out.push(sec);
  });
  $('course').replaceChildren(...out);
}

quality();
render();
