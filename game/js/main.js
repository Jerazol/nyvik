// Entry point. Deliberately tiny: it only shows the start menu with the acts.
// Three.js and the game engine are downloaded after the pupil picks an act,
// and each act's world, people and quests only when that act is played.
import { PRESETS, detectQuality, qualitySetting, setQualitySetting } from './core/quality.js';
import { hasSave, clearSave, loadState, freshState, peekSave } from './core/save.js';
import { ACTS, ACT_ORDER } from './acts.js';
import { isLocked, applyUrl } from './core/laas.js';

const $ = id => document.getElementById(id);
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
const params = new URLSearchParams(location.search);
if (params.get('touch') === '1' || matchMedia('(pointer: coarse)').matches) document.body.classList.add('touch');

// ?ove=akt3 – «Øv til prøven»: the act's questions without the 3D world (js/practice.js)
// A locked act (js/core/laas.js) stays locked in practice mode too.
applyUrl();
const practiceAct = ACTS[params.get('ove')] && !isLocked(ACTS[params.get('ove')]) ? params.get('ove') : null;

// Start downloading the engine in the background while the menu is open.
const engine = () => import('./game.js');
if (!practiceAct) (window.requestIdleCallback ?? setTimeout)(() => engine().catch(() => {}));

function menu() {
  const auto = detectQuality();
  const sel = $('quality');
  sel.replaceChildren(new Option(`Automatisk (${PRESETS[auto].label})`, 'auto'),
    ...Object.entries(PRESETS).map(([k, p]) => new Option(p.label, k)));
  sel.value = qualitySetting();
  sel.onchange = () => setQualitySetting(sel.value);

  const list = $('acts');
  list.replaceChildren();
  for (const id of ACT_ORDER.filter(id => (ACTS[id].grade ?? 8) === 8 && (ACTS[id].subject ?? 'saf') === 'saf')) {   // this plain list is samfunnsfag 8th grade only
    const a = ACTS[id], save = peekSave(id);
    const card = el('div', 'act');
    const body = el('div', 'actbody');
    const status = save?.finished ? '✓ Fullført' : save ? `Pågår – ${save.quest} av ${a.quests.length} oppdrag` : 'Ikke startet';
    body.append(el('b', null, a.title), el('span', 'kick', a.kicker), el('span', null, a.desc), el('span', 'status', status));
    const btns = el('div', 'actbtns');
    if (save) {
      const c = el('button', null, 'Fortsett'); c.id = `cont-${id}`; c.onclick = () => go(id, loadState(id)); btns.append(c);
      const n = el('button', 'secondary', 'Start på nytt'); n.id = `new-${id}`;
      n.onclick = () => { if (confirm(`Vil du slette lagringen og starte ${a.title} på nytt?`)) { clearSave(id); go(id, freshState(id)); } };
      btns.append(n);
    } else {
      const n = el('button', null, 'Start'); n.id = `new-${id}`; n.onclick = () => go(id, freshState(id)); btns.append(n);
    }
    const ove = el('button', 'ovebtn', 'Øv til prøven'); ove.id = `ove-${id}`;
    ove.title = 'Spørsmålene fra akten, uten å gå rundt i spillet';
    ove.onclick = () => { location.href = `${location.pathname}?ove=${id}`; };
    btns.append(ove);
    card.append(el('div', 'actnum', a.number), body, btns);
    list.append(card);
  }
}

let started = false;
async function go(actId, state) {
  if (started) return; started = true;
  $('acts').hidden = true; $('qualityrow').hidden = true;
  $('loading').hidden = false;
  const q = qualitySetting();
  const quality = PRESETS[q] ? q : detectQuality();
  const progress = (frac, text) => { $('loadbar').style.width = Math.round(frac * 100) + '%'; $('loadtext').textContent = text; };
  try {
    progress(0.05, 'Laster spillmotoren …');
    const { boot } = await engine();
    await boot({ actId, state, quality, progress, checkLang: params.has('sjekk') });
    $('menu').classList.add('gone');
    setTimeout(() => $('menu').remove(), 600);
  } catch (e) {
    console.error(e);
    progress(1, 'Noe gikk galt under lasting: ' + e.message + '. Prøv å laste siden på nytt, eller velg lavere grafikk.');
  }
}

if (practiceAct) import('./practice.js').then(m => m.runPractice(practiceAct));
else menu();
// ?akt=akt3&autostart=ny|fortsett – used by «Videre til neste akt» and by the tests
const auto = params.get('autostart'), actParam = ACTS[params.get('akt')] ? params.get('akt') : null;
if (auto && actParam && !practiceAct) {
  if (auto === 'ny') {
    clearSave(actParam);
    // A refresh (F5, a restored tab, Back) must continue, not start over and delete the save again.
    params.set('autostart', 'fortsett');
    history.replaceState(null, '', `${location.pathname}?${params}`);
  }
  go(actParam, hasSave(actParam) ? loadState(actParam) : freshState(actParam));
}
