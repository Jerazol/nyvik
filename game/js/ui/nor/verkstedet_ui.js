// Mini-games for norsk 8. trinn, Akt 3 «Skriveverkstedet» (loaded on first use). All run inside the dialogue:
//   const r = await ui.custom(by, kind, ctx => runX({ ...ctx, task }));
// and set window.__solve for the autopilot. Checks are honest and simple, and say «Sjekk dette», never «Feil».
//
// runFire  – «Samme scene, fire måter»: rewrite one flat sentence four times (handlingsreferat, tankereferat,
//            replikk, skildring). task = { prompt, flat, standard, modes: { handling|tanke|replikk|skildring: { hint, auto } }, ticks }
//            Checks: tankereferat has a thinking verb, replikk starts with a dash or is in «» and stands on its own line,
//            skildring has a sense word, handling is a sentence of its own (not a replikk); all: capital letter, not the flat sentence.
//            Resolves { texts: { mode: text }, checks: { mode: bool }, allOk }.
// runMerk  – mark one sentence of each mode, and the climax, in the pupil's own story. task = { prompt, text, need: [modes] }
//            Resolves { marks: { mode|klimaks: sentence }, missing: [modes], hints: n }.
// runPPP   – choose person, place and problem for the story. task = { prompt, rows: [{ id, label, options: [...] }] }
//            The last option of each row may be the pupil's own idea (a text field). Resolves { person, plass, problem }.
// runRespons – «to stjerner og et ønske» from a checklist: two stars among what the text has, one wish among what it lacks.
//            task = { prompt, name, items: [{ id, text, has }], wrongStar, wrongWish }. Resolves { stars, wish, first }.
// Helpers: modeHints(sentence) → which modes a sentence looks like (used for soft hints and the autopilot).
import { style, wide, autoSwitch, say, words, sentences, wait } from './nor_ui.js';

const CSS = `
.vk { display: grid; gap: 10px; }
.vk .flat { font-family: Georgia, serif; font-size: 17px; background: #fffdf6; border: 1px dashed #c8b890; border-radius: 8px; padding: 8px 12px; }
.vk .modes { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
@media (max-width: 820px) { .vk .modes { grid-template-columns: 1fr; } }
.vk .mode { background: #fbf8ef; border: 1px solid #d8d0b8; border-left: 6px solid var(--c); border-radius: 8px; padding: 8px 10px; display: grid; gap: 4px; }
.vk .mode h4 { margin: 0; font-size: 14.5px; } .vk .mode small { color: #6a5a40; font-size: 12.5px; }
.vk .mode textarea { min-height: 64px; height: 70px; font-family: Georgia, serif; font-size: 15px; }
.vk .st { font-size: 12.5px; } .vk .st.ok { color: #2a7a3a; } .vk .st.no { color: #b8742a; }
.vk .sents { display: flex; flex-wrap: wrap; gap: 6px; max-height: calc(100vh - 290px); overflow: auto; background: #fffdf6; border: 1px solid #e0d8c0; border-radius: 8px; padding: 10px; }
.vk .sent { font-family: Georgia, serif; font-size: 14.5px; padding: 3px 8px; border-radius: 6px; border: 1px solid #e0d8c0; background: #fff; cursor: pointer; text-align: left; color: #1d2433; }
.vk .sent[data-m] { border-color: transparent; color: #fff; }
.vk .tags { display: flex; flex-wrap: wrap; gap: 6px; }
.vk .tag { font: inherit; font-size: 13.5px; padding: 5px 10px; border-radius: 14px; border: 2px solid var(--c); background: #fff; color: #1d2433; cursor: pointer; }
.vk .tag.sel { background: var(--c); color: #fff; }
.vk .ppp { display: grid; gap: 8px; } .vk .ppp .row { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; } .vk .ppp .row b { width: 72px; }
.vk .items { display: grid; gap: 6px; }
.vk .peerhead { font-weight: 700; }
.vk .ticks label { display: block; margin: 2px 0; }
`;
export const MODES = {
  handling: { label: 'Handlingsreferat', icon: '🎞️', c: '#c8553d', short: 'hva som skjer' },
  tanke: { label: 'Tankereferat', icon: '💭', c: '#6a4c93', short: 'hva hun tenker eller føler' },
  replikk: { label: 'Replikk', icon: '💬', c: '#2a7a9a', short: 'hva noen sier' },
  skildring: { label: 'Skildring', icon: '👁️', c: '#3a8a4a', short: 'hva vi ser, hører, lukter og kjenner' },
  klimaks: { label: 'Høydepunkt', icon: '⛰️', c: '#b8860b', short: 'det mest spennende stedet' },
};
// thinking verbs and sense words, bokmål and nynorsk (prefix match on lower-case words)
const THINK = ['tenkte', 'tenker', 'tenkje', 'tenkjer', 'tenk', 'lurte', 'lurer', 'visste', 'veit', 'vet', 'husket', 'husker', 'hugsa', 'hugsar', 'håpet', 'håper', 'håpa', 'håpar',
  'trodde', 'tror', 'trudde', 'trur', 'ønsket', 'ønsker', 'ønskte', 'ønskjer', 'følte', 'føler', 'bestemte', 'angret', 'angra', 'gruet', 'grua', 'gledet', 'gleda', 'tvilte', 'undret', 'undra',
  'skjønte', 'skjøna', 'forstod', 'forsto', 'redd', 'engstelig', 'urolig', 'uroleg', 'savnet', 'sakna', 'drømte', 'drøymde', 'ville ikke tro', 'kjente seg', 'kjende seg', 'lovet meg selv', 'lova meg sjølv'];
const SENSE = ['hørte', 'hører', 'høyrde', 'høyrer', 'lukt', 'smak', 'kjente', 'kjende', 'kald', 'varm', 'våt', 'vått', 'glatt', 'mørk', 'lyset', 'lys ', 'glitre', 'glimt', 'sus', 'brus',
  'skrik', 'skreik', 'knirk', 'salt', 'tjære', 'regn', 'vind', 'grå', 'gul', 'rød', 'raud', 'blå', 'svart', 'hvit', 'kvit', 'dunk', 'dirre', 'flakk', 'sted', 'kaldt', 'iskald', 'rå', 'tung',
  'stille', 'bråk', 'larm', 'syn', 'såg', 'skinn', 'lyde', 'lyd', 'hylte', 'ul', 'tåke', 'snø', 'sne', 'frost', 'bølg', 'skum', 'sjø', 'lukta', 'luktet', 'smakte', 'smakar'];
const has = (list, s) => { const low = ' ' + s.toLowerCase().replace(/[^\p{L}\s]/gu, ' ').replace(/\s+/g, ' ') + ' '; return list.some(w => low.includes(' ' + w)); };
const isReplikk = s => /^\s*[–-]\s*\p{L}/u.test(s) || /«[^»]{2,}»/.test(s);
export function modeHints(s) {
  const out = [];
  if (isReplikk(s)) out.push('replikk');
  if (has(THINK, s)) out.push('tanke');
  if (has(SENSE, s)) out.push('skildring');
  if (!out.length || (!isReplikk(s) && words(s).length >= 4)) out.push('handling');
  return out;
}
// capital letters, aware of dialogue: «– Kom! ropte hun.» has a small letter after «!» on purpose
export function capitalsOk(t) {
  const s = t.trim().replace(/^[–\-«"\s]+/, '');
  if (s && s[0] !== s[0].toUpperCase()) return false;
  return t.split('\n').every(l => !/\.\s+[a-zæøå]/.test(l) && (isReplikk(l) || !/[!?]\s+[a-zæøå]/.test(l)));
}
export const capitalsCheck = t => (capitalsOk(t) ? { ok: true, note: 'Stor bokstav etter punktum' } : { ok: false, note: 'Sjekk dette: stor bokstav først i setningen' });
const capOk = capitalsOk;
const senseCount = s => { const low = ' ' + s.toLowerCase().replace(/[^\p{L}\s]/gu, ' ').replace(/\s+/g, ' ') + ' '; return SENSE.filter(w => low.includes(' ' + w)).length; };

// ------------------------------------------------------------------ four versions of one sentence
export function runFire(ctx) {
  const { task, el, $ } = ctx;
  style(); style('vk-css', CSS); wide(true);
  const A = autoSwitch(); window.__solve = A.solve;
  $('text').textContent = task.prompt;
  const flatNorm = task.flat.toLowerCase().replace(/[^\p{L}]/gu, '');
  return new Promise(res => {
    const wrap = el('div', 'nr vk'); $('options').append(wrap);
    wrap.append(el('div', 'flat', `Den flate setningen: «${task.flat}»`));
    const grid = el('div', 'modes'); wrap.append(grid);
    const boxes = {};
    for (const id of ['handling', 'tanke', 'replikk', 'skildring']) {
      const m = MODES[id], cfg = task.modes[id], box = el('div', 'mode'); box.style.setProperty('--c', m.c);
      const ta = el('textarea'); ta.placeholder = cfg.placeholder ?? `${m.label}: ${m.short} …`; ta.lang = task.standard === 'nn' ? 'nn' : 'nb';
      const st = el('div', 'st');
      box.append(el('h4', null, `${m.icon} ${m.label}`), el('small', null, cfg.hint), ta, st);
      grid.append(box); boxes[id] = { ta, st };
      ta.addEventListener('input', upd);
    }
    const ticks = el('div', 'card ticks'); const tickEls = [];
    for (const t of task.ticks ?? []) { const l = el('label'), c = el('input'); c.type = 'checkbox'; l.append(c, el('span', null, ' ' + t)); ticks.append(l); tickEls.push([c, t]); }
    if (tickEls.length) wrap.append(ticks);
    const send = el('button', 'b go', 'Lever ▸'); wrap.append(send);
    let checks = {}, warned = false;
    function check(id, t) {
      const txt = t.trim(), n = words(txt).length;
      if (!n) return { ok: false, note: 'Skriv en versjon' };
      if (txt.toLowerCase().replace(/[^\p{L}]/gu, '') === flatNorm) return { ok: false, note: 'Sjekk dette: skriv den om, ikke kopier den' };
      if (!capOk(txt)) return { ok: false, note: 'Sjekk dette: stor bokstav først i setningen' };
      if (id === 'tanke' && !has(THINK, txt)) return { ok: false, note: 'Sjekk dette: et tankereferat har ofte et tenkeverb (tenkte, lurte, håpet …)' };
      if (id === 'skildring' && !has(SENSE, txt)) return { ok: false, note: 'Sjekk dette: få med et sanseinntrykk (lyd, lukt, lys, kulde …)' };
      if (id === 'replikk') {
        const lines = txt.split('\n').map(l => l.trim()).filter(Boolean);
        if (!lines.some(isReplikk)) return { ok: false, note: 'Sjekk dette: start replikken med tankestrek (–) eller sett den i «»' };
        if (lines.some(l => /\S\s+[–-]\s+\p{Lu}/u.test(l) && !/^[–-]/.test(l) && !/«/.test(l))) return { ok: false, note: 'Sjekk dette: en ny replikk skal stå på ny linje' };
        if (lines.filter(l => /^[–-]/.test(l)).some(l => (l.match(/\s[–-]\s\p{Lu}/gu) ?? []).length > 1)) return { ok: false, note: 'Sjekk dette: to personer snakker på samme linje – gi hver replikk ny linje' };
      }
      if (id === 'handling' && isReplikk(txt) && n < 8) return { ok: false, note: 'Sjekk dette: et handlingsreferat forteller hva som skjer, det er ikke en replikk' };
      if (n < 4) return { ok: false, note: 'Litt kort – fortell litt mer' };
      return { ok: true, note: { handling: 'Du forteller hva som skjer', tanke: 'Du har et tenkeverb', replikk: 'Replikken har riktige tegn', skildring: 'Du har et sanseinntrykk' }[id] };
    }
    function upd() {
      for (const [id, b] of Object.entries(boxes)) { const c = check(id, b.ta.value); checks[id] = c; b.st.className = 'st ' + (c.ok ? 'ok' : 'no'); b.st.textContent = (c.ok ? '✓ ' : '• ') + c.note; }
      send.disabled = Object.values(boxes).some(b => !words(b.ta.value).length);
      warned = false;
    }
    upd();
    send.onclick = () => {
      if (send.disabled) return;
      const failed = Object.entries(checks).filter(([, c]) => !c.ok);
      if (failed.length && !warned) { warned = true; say(ctx, 'bad', `Sjekk dette: ${failed.map(([id]) => MODES[id].label.toLowerCase()).join(', ')}. Rett, eller trykk «Lever» en gang til.`); return; }
      say(ctx, failed.length ? '' : 'good', failed.length ? 'Levert. Se hva sjekklista sa.' : 'Levert! Alle fire versjonene har det de trenger.');
      Object.values(boxes).forEach(b => { b.ta.readOnly = true; }); send.remove();
      const go = el('button', 'b go', 'Fortsett ▸'); wrap.append(go);
      go.onclick = () => { wide(false); res({ texts: Object.fromEntries(Object.entries(boxes).map(([id, b]) => [id, b.ta.value.trim()])), checks: Object.fromEntries(Object.entries(checks).map(([k, c]) => [k, c.ok])), allOk: !failed.length, ticks: tickEls.filter(([c]) => c.checked).map(([, t]) => t) }); };
      A.set(() => go.click());
    };
    A.set(async () => {
      for (const [id, b] of Object.entries(boxes)) b.ta.value = task.modes[id].auto;
      tickEls.forEach(([c]) => { c.checked = true; }); upd(); await wait(20); send.click(); if (send.isConnected) { await wait(20); send.click(); }
    });
  });
}

// ------------------------------------------------------------------ mark the modes in your own story
export function runMerk(ctx) {
  const { task, el, $ } = ctx;
  style(); style('vk-css', CSS); wide(true);
  const A = autoSwitch(); window.__solve = A.solve;
  $('text').textContent = task.prompt;
  const need = task.need ?? ['handling', 'tanke', 'replikk', 'skildring', 'klimaks'];
  const S = task.text.split(/\n+/).flatMap(p => sentences(p));
  return new Promise(res => {
    const wrap = el('div', 'nr vk'); $('options').append(wrap);
    const tags = el('div', 'tags'), sents = el('div', 'sents'); wrap.append(el('div', 'lbl', 'Velg en fortellermåte, trykk så på en setning i teksten din'), tags, sents);
    let cur = need[0]; const marks = {}, tagEls = {};
    for (const id of need) {
      const m = MODES[id], b = el('button', 'tag' + (id === cur ? ' sel' : ''), `${m.icon} ${m.label}`); b.style.setProperty('--c', m.c);
      b.onclick = () => { cur = id; Object.values(tagEls).forEach(t => t.classList.remove('sel')); b.classList.add('sel'); };
      tags.append(b); tagEls[id] = b;
    }
    const sEls = S.map((s, i) => {
      const b = el('button', 'sent', s);
      b.onclick = () => {
        // one sentence per mode: move the mark
        if (marks[cur] !== undefined) { const old = sEls[marks[cur]]; delete old.dataset.m; old.style.background = ''; }
        for (const [k, v] of Object.entries(marks)) if (v === i) { delete marks[k]; tagEls[k].textContent = `${MODES[k].icon} ${MODES[k].label}`; }
        marks[cur] = i; b.dataset.m = cur; b.style.background = MODES[cur].c;
        tagEls[cur].textContent = `${MODES[cur].icon} ${MODES[cur].label} ✓`;
        const hint = cur !== 'klimaks' && cur !== 'handling' && !modeHints(s).includes(cur);
        say(ctx, hint ? 'bad' : '', hint ? { replikk: 'Sjekk dette: en replikk står etter tankestrek eller i «».', tanke: 'Sjekk dette: står det hva personen tenker eller føler?', skildring: 'Sjekk dette: er det et sanseinntrykk i setningen?' }[cur] : '');
        if (hint) hints++;
        const nxt = need.find(id => marks[id] === undefined); if (nxt) tagEls[nxt].click();
      };
      sents.append(b); return b;
    });
    let hints = 0;
    const done = el('button', 'b go', 'Ferdig ▸'); wrap.append(done);
    done.onclick = () => {
      const missing = need.filter(id => marks[id] === undefined);
      wide(false);
      res({ marks: Object.fromEntries(Object.entries(marks).map(([k, v]) => [k, S[v]])), missing, hints });
    };
    A.set(async () => {
      const used = new Set();
      for (const id of need) {
        const free = j => !used.has(j);
        let i = id === 'klimaks' ? S.findIndex((s, j) => free(j) && /!/.test(s) && !isReplikk(s))
          : id === 'handling' ? S.findIndex((s, j) => free(j) && modeHints(s).join() === 'handling')
          : id === 'skildring' ? S.map((s, j) => [free(j) && !has(THINK, s) ? senseCount(s) : -1, j]).sort((a, b) => b[0] - a[0])[0][1]
          : S.findIndex((s, j) => free(j) && modeHints(s)[0] === id);
        if (i < 0) i = S.findIndex((s, j) => !used.has(j) && modeHints(s).includes(id));
        if (i < 0) i = S.findIndex((s, j) => !used.has(j));
        used.add(i); tagEls[id].click(); sEls[i].click(); await wait(10);
      }
      done.click();
    });
  });
}

// ------------------------------------------------------------------ person, place, problem
export function runPPP(ctx) {
  const { task, el, $ } = ctx;
  style(); style('vk-css', CSS);
  const A = autoSwitch(); window.__solve = A.solve;
  $('text').textContent = task.prompt;
  return new Promise(res => {
    const wrap = el('div', 'nr vk ppp'); $('options').append(wrap);
    const pick = {};
    const go = el('button', 'b go', 'Dette blir fortellingen min ▸'); go.disabled = true;
    for (const row of task.rows) {
      const r = el('div', 'row'); r.append(el('b', null, row.label));
      const chips = row.options.map(o => {
        const c = el('button', 'chip', o);
        c.onclick = () => { chips.forEach(x => x.classList.remove('sel')); c.classList.add('sel'); pick[row.id] = o; if (o === row.own) { inp.hidden = false; inp.focus(); } else inp.hidden = true; upd(); };
        r.append(c); return c;
      });
      const inp = el('input'); inp.type = 'text'; inp.hidden = true; inp.placeholder = 'Skriv din egen idé …'; inp.style.maxWidth = '320px';
      inp.addEventListener('input', () => { pick[row.id + '_eget'] = inp.value.trim(); upd(); });
      r.append(inp); wrap.append(r);
    }
    function upd() { go.disabled = !task.rows.every(r => pick[r.id] && (pick[r.id] !== r.own || pick[r.id + '_eget'])); }
    wrap.append(go);
    go.onclick = () => {
      if (go.disabled) return;
      const out = {}; for (const r of task.rows) out[r.id] = pick[r.id] === r.own ? pick[r.id + '_eget'] : pick[r.id];
      res(out);
    };
    A.set(() => { wrap.querySelectorAll('.row').forEach(r => r.querySelector('.chip').click()); go.click(); });
  });
}

// ------------------------------------------------------------------ two stars and a wish
export function runRespons(ctx) {
  const { task, el, $ } = ctx;
  style(); style('vk-css', CSS);
  const A = autoSwitch(); window.__solve = A.solve;
  $('text').textContent = task.prompt;
  return new Promise(res => {
    const wrap = el('div', 'nr vk'); $('options').append(wrap);
    const head = el('div', 'peerhead', `⭐ Velg to stjerner – noe ${task.name} har fått til`); wrap.append(head);
    const list = el('div', 'items'); wrap.append(list);
    const stars = [], first = { v: true }; let wish = null, phase = 'star';
    const btns = task.items.map(it => {
      const b = el('button', 'b', it.text);
      b.onclick = () => {
        if (b.disabled) return;
        if (phase === 'star') {
          if (!it.has) { first.v = false; b.classList.add('wrong'); say(ctx, 'bad', task.wrongStar ?? 'Les teksten en gang til – står det virkelig der?'); return; }
          b.classList.add('right'); b.disabled = true; stars.push(it.text); say(ctx, 'good', `⭐ ${it.text}`);
          if (stars.length === 2) {
            phase = 'wish'; head.textContent = `💬 Velg ett ønske – noe som ville gjort teksten til ${task.name} enda bedre`;
            btns.forEach((x, i) => { if (!x.classList.contains('right')) { x.classList.remove('wrong'); x.disabled = false; } });
          }
        } else {
          if (it.has) { first.v = false; b.classList.add('wrong'); say(ctx, 'bad', task.wrongWish ?? 'Det har teksten allerede. Hva mangler?'); return; }
          wish = it.text; b.classList.add('sel'); btns.forEach(x => { x.disabled = true; });
          say(ctx, 'good', `💬 Ønske: ${it.text}`);
          const go = el('button', 'b go', 'Fortsett ▸'); wrap.append(go);
          go.onclick = () => res({ stars, wish, first: first.v });
          A.set(() => go.click());
        }
      };
      return b;
    });
    const order = btns.map((_, i) => i);
    for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
    for (const i of order) list.append(btns[i]);
    A.set(async () => {
      const yes = btns.filter((_, i) => task.items[i].has), no = btns.filter((_, i) => !task.items[i].has);
      yes[0].click(); await wait(10); yes[1].click(); await wait(10); no[0].click();
    });
  });
}

// ------------------------------------------------------------------ the club's vote, counted on the board
// task = { title, candidates: [..], ballots: [[text, index], ...] }. The pupil watches the ballots come in.
export function runStemmer(ctx) {
  const { task, el, $ } = ctx;
  style(); style('vk-css', CSS + `.vk .bar { display: grid; grid-template-columns: 150px 1fr 28px; gap: 8px; align-items: center; }
.vk .bar i { display: block; height: 18px; background: #2a7a9a; border-radius: 4px; width: 0; transition: width .3s; } .vk .ballot { font-style: italic; min-height: 20px; color: #4a3a2a; }`);
  const A = autoSwitch(); window.__solve = A.solve;
  $('text').textContent = task.title;
  return new Promise(res => {
    const wrap = el('div', 'nr vk'); $('options').append(wrap);
    const counts = task.candidates.map(() => 0), bars = task.candidates.map(c => {
      const row = el('div', 'bar'), fill = el('i'), track = el('div'), n = el('b', null, '0');
      track.append(fill); row.append(el('span', null, c), track, n); wrap.append(row); return { fill, n };
    });
    const ballot = el('div', 'ballot'); wrap.append(ballot);
    const go = el('button', 'b go', 'Fortsett ▸'); go.hidden = true; wrap.append(go);
    let k = 0, stop = false;
    const finish = () => {
      stop = true;
      while (k < task.ballots.length) add();
      const max = Math.max(...counts), win = task.candidates.filter((_, i) => counts[i] === max);
      ballot.textContent = win.length > 1 ? `Uavgjort: ${win.join(' og ')}!` : `Flest stemmer: ${win[0]}.`;
      go.hidden = false; A.set(() => go.click());
    };
    function add() {
      const [t, i] = task.ballots[k++]; counts[i]++;
      ballot.textContent = `«${t}»`;
      const total = task.ballots.length;
      bars.forEach((b, j) => { b.fill.style.width = (counts[j] / total * 100 * 2.2) + '%'; b.n.textContent = counts[j]; });
    }
    go.onclick = () => res({ counts });
    (async () => { while (!stop && k < task.ballots.length) { await wait(450); if (!stop) add(); } if (!stop) finish(); })();
    A.set(finish);
  });
}
