// HUD, dialogue, questions and the concept book (Begrepsboka).
// Dialogue functions return promises, so quest scripts read like a manuscript:
//   await ui.say('gunhild', 'Hei!');  const i = await ui.choose(...);
import { shown } from '../core/lang.js';      // strips the ⟨…⟩ marks round foreign words

const $ = id => document.getElementById(id);
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };

export function createUI({ input, state, save }) {
  let speakerInfo = id => ({ name: id, lang: 'nb' });
  let primary = null, optionKeys = [], open = false, onScore = () => {};
  const ui = { el, $ };

  ui.setSpeakers = fn => { speakerInfo = fn; };
  ui.onScore = fn => { onScore = fn; };
  ui.isOpen = () => open;

  // ------------------------------------------------------------- HUD
  // objective and compass are called every frame: touch the page only when something has changed
  let lastObj = null, lastDist = null, lastRot = null;
  ui.objective = (text) => {
    if ((text ||= '') === lastObj) return;
    lastObj = text; $('objtext').textContent = text; $('objective').hidden = !text;
  };
  ui.score = n => { $('scoreval').textContent = n; };
  let toastT;
  ui.toast = (msg, kind = '') => {
    const t = $('toast'); t.textContent = msg; t.className = 'panel show ' + kind;
    clearTimeout(toastT); toastT = setTimeout(() => { t.className = 'panel'; }, Math.max(2600, msg.length * 75));   // ~13 characters a second
  };
  ui.prompt = text => {
    const p = $('prompt');
    p.hidden = !text;
    if (text && p.dataset.t !== text) { p.dataset.t = text; p.replaceChildren(el('kbd', null, 'E'), ' ' + text); }
  };
  ui.compass = (rel, dist) => {
    const c = $('compass');
    c.hidden = rel == null || open;
    if (rel == null) return;
    const rot = (-rel).toFixed(2), m = Math.round(dist);
    if (rot !== lastRot) $('arrow').style.transform = `rotate(${lastRot = rot}rad)`;
    if (m !== lastDist) $('dist').textContent = (lastDist = m) + ' m';
  };
  ui.carry = text => { $('carry').hidden = !text; $('carry').textContent = text ? 'Du bærer: ' + text : ''; };
  ui.timer = secs => {
    $('timer').hidden = secs == null;
    if (secs != null) { $('timer').textContent = `⏳ ${Math.ceil(secs)}`; $('timer').classList.toggle('urgent', secs < 10); }
  };

  // Role bar: keys 1–4 switch role
  ui.roles = (roles, active, onPick) => {
    const bar = $('roles');
    bar.hidden = roles.length === 0;
    bar.replaceChildren(...roles.map((r, i) => {
      const b = el('button', r.id === active ? 'role active' : 'role');
      b.append(el('kbd', null, String(i + 1)), ' ' + r.name);
      b.title = 'Forventninger: ' + r.expect.join(' · ');
      b.onclick = () => onPick(r.id);
      return b;
    }));
  };

  // What is on screen right now – read by the automated playthrough test.
  const hook = (kind, data) => { window.__ui = { kind, data, n: (window.__ui?.n ?? 0) + 1 }; };

  // ------------------------------------------------------------- dialogue core
  function openDialog(speakerId) {
    open = true; input.block(true);
    input.uiHandler = handleKey;
    if (panelOpen) { panelOpen = false; $('codex').hidden = true; }     // a timed scene starts while the pupil reads the book
    const d = $('dialog'); d.hidden = false;
    $('compass').hidden = true; $('prompt').hidden = true;
    const info = speakerId ? speakerInfo(speakerId) : null;
    const sp = $('speaker');
    sp.hidden = !info?.name;
    if (info?.name) { sp.replaceChildren(info.name, info.role ? el('span', 'role-tag', info.role) : ''); }
    d.classList.toggle('narrator', !info?.name);
    $('text').textContent = ''; $('options').replaceChildren(); $('feedback').textContent = ''; $('feedback').className = '';
    $('actions').replaceChildren();
    primary = null; optionKeys = [];
  }
  ui.close = () => { open = false; $('dialog').hidden = true; input.block(false); input.uiHandler = null; ui.picture(null); };

  // A picture above the dialogue text (time glimpses, memories, photos). Stays until changed or the dialogue closes.
  //   ui.picture('img/g_montesquieu.svg', { cls: 'memory', alt: '…' })   ui.picture(null)
  //   credit: a line under a real photo (photographer, archive, licence)
  ui.picture = (src, { cls = '', alt = '', credit = '' } = {}) => {
    const box = $('pic');
    if (!src) { box.hidden = true; box.replaceChildren(); box.dataset.src = ''; return; }
    box.className = cls; box.hidden = false;
    if (box.dataset.src === src) return;
    box.dataset.src = src;
    const im = new Image(); im.src = src; im.alt = alt; im.decoding = 'async';
    box.replaceChildren(im);
    if (credit) box.append(el('small', 'credit', credit));
  };

  // Time-travel effect: rings of blue light, the year in the middle. Resolves when it is over.
  ui.portal = (label, sub = '') => new Promise(res => {
    const p = el('div', 'portal');
    const inner = el('div', 'portal-text'); inner.append(el('b', null, label), el('span', null, sub));
    p.append(el('div', 'portal-rings'), inner);
    document.body.append(p);
    setTimeout(() => { p.classList.add('out'); setTimeout(() => { p.remove(); res(); }, 450); }, matchMedia('(prefers-reduced-motion: reduce)').matches ? 600 : 1700);
  });

  // Fade to black with a line of text (time passes, a scene changes). `during` runs while it is dark.
  ui.fade = async (text, during) => {
    const f = el('div', 'fade'); f.append(el('div', null, text ?? ''));
    document.body.append(f);
    await new Promise(r => requestAnimationFrame(() => { f.classList.add('on'); setTimeout(r, 700); }));
    await during?.();
    // keep the text up long enough to read it: about 15 characters a second, at least 1.6 s
    await new Promise(r => setTimeout(r, Math.max(1600, (text?.length ?? 0) * 65)));
    f.classList.remove('on'); await new Promise(r => setTimeout(r, 700)); f.remove();
  };

  function handleKey(e) {
    if ((e.code === 'Enter' || e.code === 'Space' || e.code === 'NumpadEnter') && primary) { primary(); return; }
    const m = e.code.match(/^(?:Digit|Numpad)(\d)$/);
    if (m && optionKeys[+m[1] - 1]) optionKeys[+m[1] - 1]();
    if ((e.code === 'Escape' || e.code === 'KeyB') && panelOpen) closePanel();
  }

  function action(label, fn, { disabled = false, secondary = false } = {}) {
    const b = el('button', secondary ? 'secondary' : '');
    b.append(label);
    if (!secondary) b.append(el('span', 'hint', 'Enter'));
    b.disabled = disabled;
    b.onclick = () => { if (!b.disabled) fn(); };
    $('actions').append(b);
    if (!secondary) primary = () => b.click();
    return b;
  }
  function option(i, text, key) {
    const b = el('button', 'opt');
    b.append(el('span', 'key', key ?? String(i + 1)), el('span', null, shown(text)));
    $('options').append(b);
    optionKeys[i] = () => b.click();
    return b;
  }

  // One line of dialogue. `line` may be [speaker, text] or (speaker, text).
  ui.say = (speaker, text) => new Promise(res => {
    if (Array.isArray(speaker)) [speaker, text] = speaker;
    openDialog(speaker === 'forteller' ? null : speaker);
    $('text').textContent = shown(String(text));
    hook('say', { speaker, text });
    action('Fortsett ▸', res);
  });
  ui.lines = async lines => { for (const l of lines) await ui.say(l); };

  // A choice without right or wrong answers. Returns the chosen index.
  ui.choose = (speaker, text, options) => new Promise(res => {
    openDialog(speaker === 'forteller' ? null : speaker);
    $('text').textContent = shown(String(text));
    hook('choose', { speaker, text, options });
    options.forEach((o, i) => { option(i, o).onclick = () => res(i); });
  });

  // Multiple choice with a correct answer (correct may be an array: pick all that apply).
  // The options are shuffled every time, so the right answer has no fixed place in the list.
  // (A question can opt out with keepOrder: true, e.g. a scale from low to high.)
  // why (optional): one explanation per option, in the same order, shown when that option is picked and is
  // wrong («Ikke helt. <why> Prøv igjen!», in nynorsk «Ikkje heilt. …» when the one asking writes nynorsk). Entries for right answers are left out with null.
  // the fixed feedback words follow the målform of the one asking (bokmål or nynorsk)
  const WORDS = {
    nb: { right: 'Riktig! ', rightNow: 'Nå stemmer det! ', notQuite: 'Ikke helt. ', again: 'Prøv igjen!',
      status: (h, n, x) => `Du har ${h} av ${n} riktige` + (x ? ` og ${x} som ikke passer` : '') + '. ', more: 'Det er flere som passer.',
      allRight: 'Alt riktig! ', allRightNow: 'Nå stemmer alt! ', backToPool: n => `${n} kort havnet feil og er lagt tilbake. ` },
    nn: { right: 'Riktig! ', rightNow: 'No stemmer det! ', notQuite: 'Ikkje heilt. ', again: 'Prøv igjen!',
      status: (h, n, x) => `Du har ${h} av ${n} rette` + (x ? ` og ${x} som ikkje passar` : '') + '. ', more: 'Det er fleire som passar.',
      allRight: 'Alt rett! ', allRightNow: 'No stemmer alt! ', backToPool: n => `${n} kort hamna feil og er lagde tilbake. ` },
  };
  const wordsFor = by => WORDS[(by && speakerInfo(by)?.lang) === 'nn' ? 'nn' : 'nb'];
  ui.words = wordsFor;
  const shuffled = q => {
    if (q.keepOrder) return q;
    const order = q.options.map((_, i) => i);
    for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
    const to = i => order.indexOf(i);
    return { ...q, options: order.map(i => q.options[i]), why: q.why && order.map(i => q.why[i]),
      correct: Array.isArray(q.correct) ? q.correct.map(to).sort((a, b) => a - b) : to(q.correct) };
  };
  ui.ask = (q, questId) => new Promise(res => {
    q = shuffled(q);
    openDialog(q.by);
    $('text').textContent = shown(q.q);
    hook('ask', q);
    const multi = Array.isArray(q.correct);
    const right = new Set(multi ? q.correct : [q.correct]);
    const picked = new Set();
    let first = true, check;
    const fb = $('feedback'), w = wordsFor(q.by);
    const finish = () => {
      buttons.forEach((b, i) => { b.disabled = true; if (right.has(i)) b.classList.add('correct'); });
      record(questId, q.q, first);
      fb.className = 'good'; fb.textContent = (first ? w.right : w.rightNow) + shown(q.explain || '');
      optionKeys = []; $('actions').replaceChildren();
      action('Fortsett ▸', () => res(first));
    };
    const wrong = msg => { first = false; fb.className = 'bad'; fb.textContent = shown(msg); };
    const buttons = q.options.map((o, i) => {
      const b = option(i, o);
      if (multi) b.classList.add('multi');
      b.onclick = () => {
        if (b.disabled) return;
        if (multi) { picked.has(i) ? picked.delete(i) : picked.add(i); b.classList.toggle('selected', picked.has(i)); check.disabled = !picked.size; fb.textContent = ''; fb.className = ''; return; }
        if (right.has(i)) { b.classList.add('correct'); finish(); }
        else { b.classList.add('wrong'); b.disabled = true; wrong(w.notQuite + (q.why?.[i] ? q.why[i] + ' ' + w.again : q.hint || w.again)); }
      };
      return b;
    });
    if (multi) check = action('Sjekk svar', () => {
      const ok = picked.size === right.size && [...picked].every(i => right.has(i));
      const hits = [...picked].filter(i => right.has(i)).length, extra = picked.size - hits;
      const status = w.status(hits, right.size, extra);
      const why = [...picked].filter(i => !right.has(i)).map(i => q.why?.[i]).filter(Boolean);   // why the extra ones do not fit
      ok ? finish() : wrong(w.notQuite + status + (extra ? (why.length ? why.join(' ') : q.hint || '') : w.more));
    }, { disabled: true });
  });

  // Pick exactly n of the options (no right or wrong). Returns the chosen indices.
  ui.pick = (speaker, text, options, n) => new Promise(res => {
    openDialog(speaker === 'forteller' ? null : speaker);
    $('text').textContent = shown(text);
    hook('pick', { speaker, text, options, n });
    const picked = new Set();
    const count = el('div', 'count');
    let ok;
    const upd = () => { ok.disabled = picked.size !== n; count.textContent = picked.size === n ? 'Bra! Trykk «Bekreft».' : `Velg ${n - picked.size} til`; };
    const btns = options.map((o, i) => {
      const b = option(i, o); b.classList.add('multi');
      b.onclick = () => {
        if (picked.has(i)) picked.delete(i); else if (picked.size < n) picked.add(i);
        b.classList.toggle('selected', picked.has(i)); upd();
      };
      return b;
    });
    $('options').append(count);
    ok = action('Bekreft ▸', () => res([...picked].sort((a, b) => a - b)), { disabled: true });
    upd();
  });

  // Pick as many as you like (at least min) – no right or wrong. Returns the chosen indices.
  ui.pickSome = (speaker, text, options, min = 1) => new Promise(res => {
    openDialog(speaker === 'forteller' ? null : speaker);
    $('text').textContent = shown(text);
    hook('pickSome', { speaker, text, options, min });
    const picked = new Set();
    const count = el('div', 'count');
    let ok;
    const upd = () => {
      ok.disabled = picked.size < min;
      count.textContent = picked.size < min ? `Velg minst ${min - picked.size} til` : `${picked.size} valgt. Velg flere om du vil, og trykk «Bekreft».`;
    };
    options.forEach((o, i) => {
      const b = option(i, o); b.classList.add('multi');
      b.onclick = () => { picked.has(i) ? picked.delete(i) : picked.add(i); b.classList.toggle('selected', picked.has(i)); upd(); };
    });
    $('options').append(count);
    ok = action('Bekreft ▸', () => res([...picked].sort((a, b) => a - b)), { disabled: true });
    upd();
  });

  // Short free-text answer. With { optional: true } a «Hopp over» button resolves with ''.
  // A «📝 Notatboka» button lets the pupil look up what they have collected without losing the text.
  let openNotebook = null;
  ui.setNotebook = fn => { openNotebook = fn; };
  ui.write = (speaker, prompt, minLen = 25, key, { optional = false, initial = '' } = {}) => new Promise(res => {
    openDialog(speaker);
    $('text').textContent = shown(prompt);
    hook('write', { prompt, minLen });
    const ta = el('textarea'); ta.placeholder = 'Skriv her …'; ta.value = initial;
    const count = el('div', 'count');
    $('options').append(ta, count);
    if (openNotebook) action('📝 Notatboka', () => openNotebook(), { secondary: true });
    if (optional) action('Hopp over', () => res(''), { secondary: true });
    const send = action('Send ▸', () => { if (key) { state.texts[key] = ta.value.trim(); save(); } res(ta.value.trim()); }, { disabled: true });
    primary = null;
    const upd = () => {
      const n = ta.value.trim().length;
      count.textContent = n < minLen ? `Skriv minst ${minLen - n} tegn til` : 'Bra! Trykk «Send» når du er ferdig.';
      send.disabled = n < minLen;
    };
    ta.addEventListener('input', upd); upd();
    setTimeout(() => ta.focus(), 50);
  });

  // Sorting task (lazy-loaded module).
  ui.sort = async (task, questId) => {
    const { runSorter } = await import('./sorter.js');
    openDialog(task.by);
    hook('sort', task);
    const first = await runSorter({ task, el, $, action, w: wordsFor(task.by), setPrimary: f => { primary = f; } });
    record(questId, task.prompt, first);
    return first;
  };

  // The practice mode («Øv til prøven») counts answers itself and must not touch the act's score.
  let recorder = null;
  ui.setRecorder = fn => { recorder = fn; };

  // A custom mini-game inside the dialogue box, loaded by the quest that needs it.
  // run({ el, $, action, setPrimary }) resolves with whatever the mini-game returns.
  // Test hook: the mini-game sets window.__solve to finish itself.
  ui.custom = (by, kind, run) => {
    openDialog(by === 'forteller' ? null : by);
    hook('custom', { kind, by });
    return run({ el, $, action, setPrimary: f => { primary = f; } });
  };

  function record(questId, q, first) {
    if (recorder) return void recorder(questId, q, first);
    state.results.push({ quest: questId, q, firstTry: first });
    const pts = first ? 10 : 4;
    state.score += pts; ui.score(state.score); save();
    ui.toast(`+${pts} poeng`);
    onScore(pts);
  }

  // ------------------------------------------------------------- Begrepsboka
  let codexDefs = {}, panelOpen = false;
  ui.setCodex = defs => { codexDefs = defs; };
  ui.unlock = (...terms) => {
    for (const t of terms) if (!state.codex[t]) { state.codex[t] = { own: '' }; ui.toast(`📖 Nytt begrep: ${shown(codexDefs[t]?.term ?? t)}`, 'codex'); }
    save();
    $('codexcount').textContent = Object.keys(state.codex).length;
  };
  function closePanel() { panelOpen = false; $('codex').hidden = true; if (!open) input.block(false); }
  ui.toggleCodex = () => {
    if (panelOpen) return closePanel();
    if (open) return;
    panelOpen = true; input.block(true); input.uiHandler = handleKey;
    const list = $('codexlist'); list.replaceChildren();
    const terms = Object.keys(state.codex);
    if (!terms.length) list.append(el('p', 'empty', 'Du har ikke låst opp noen begreper ennå. De dukker opp her etter hvert som du lærer dem.'));
    for (const t of terms) {
      const d = codexDefs[t] || { term: t, def: '' };
      const card = el('div', 'concept');
      card.append(el('h3', null, shown(d.term)), el('p', null, shown(d.def)));
      const ta = el('textarea'); ta.placeholder = 'Forklar begrepet med dine egne ord …'; ta.value = state.codex[t].own || '';
      ta.oninput = () => { state.codex[t].own = ta.value; save(); };
      card.append(ta);
      list.append(card);
    }
    $('codex').hidden = false;
  };
  $('codexclose').onclick = closePanel;
  $('codexbtn').onclick = () => ui.toggleCodex();
  $('codexcount').textContent = Object.keys(state.codex).length;

  return ui;
}
