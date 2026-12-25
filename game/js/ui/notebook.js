// Notatboka (N): free text the pupil – or a developer testing the game – can write at any time.
// One notebook for all subjects and acts, kept only in this browser (localStorage). It opens on top of
// whatever is going on, also in the middle of a conversation, and gives the keyboard back when it closes.
// Loaded on demand by game.js the first time it is opened.
const KEY = 'nyvik-notatbok';
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
const load = () => { try { return localStorage.getItem(KEY) ?? ''; } catch { return ''; } };
const store = v => { try { localStorage.setItem(KEY, v); } catch { /* storage full or blocked */ } };

const CSS = `
#notebook { position: fixed; z-index: 30; top: 62px; right: 14px; width: min(420px, calc(100vw - 28px)); padding: 14px 16px 12px; display: flex; flex-direction: column; gap: 8px; }
#notebook h3 { margin: 0; font-size: 15px; }
#notebook textarea { width: 100%; box-sizing: border-box; height: min(46vh, 360px); resize: vertical; padding: 10px; border: 1px solid #d8d0b8; border-radius: 8px; background: #fffdf6; color: #2a2a22; font: 15px/1.5 system-ui; }
#notebook .row { display: flex; gap: 6px; flex-wrap: wrap; align-items: center; }
#notebook button { border: 0; border-radius: 8px; padding: 7px 11px; background: #e4dac4; color: var(--ink); font-weight: 600; }
#notebook button.close { margin-left: auto; background: var(--ink); color: #fff; }
#notebook small { color: #6a5a40; }
`;

// context() → { act, quest, objective }, used by «Hvor er jeg?»
export function createNotebook({ input, context }) {
  const style = el('style', null, CSS); document.head.append(style);
  const box = el('div', 'panel'); box.id = 'notebook'; box.hidden = true;
  box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', 'Notatboka');
  const ta = el('textarea'); ta.placeholder = 'Skriv det du vil huske – tanker, spørsmål, ting du lurer på …'; ta.spellcheck = true; ta.lang = 'no';
  ta.value = load();
  let saveT; ta.oninput = () => { clearTimeout(saveT); saveT = setTimeout(() => store(ta.value), 300); };
  const flush = () => { clearTimeout(saveT); store(ta.value); };

  const where = el('button', null, '📍 Hvor er jeg?');
  where.title = 'Setter inn akt, oppdrag og klokkeslett';
  where.onclick = () => {
    const c = context(), d = new Date(), p = n => String(n).padStart(2, '0');
    const stamp = `[${p(d.getDate())}.${p(d.getMonth() + 1)} ${p(d.getHours())}:${p(d.getMinutes())} · ${c.act} · oppdrag ${c.quest}${c.objective ? ': ' + c.objective : ''}]\n`;
    const at = ta.selectionStart ?? ta.value.length;
    const before = ta.value.slice(0, at), lead = before && !before.endsWith('\n') ? '\n' : '';
    ta.setRangeText(lead + stamp, at, ta.selectionEnd ?? at, 'end');
    ta.focus(); flush();
  };
  const dl = el('button', null, '⬇ Last ned');
  dl.title = 'Lagrer notatene som en tekstfil';
  dl.onclick = () => {
    flush();
    const a = el('a'); a.href = URL.createObjectURL(new Blob([ta.value], { type: 'text/plain;charset=utf-8' }));
    a.download = 'nyvik-notater.txt'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };
  const close = el('button', 'close', 'Lukk ✕'); close.onclick = () => toggle(false);

  const head = el('div', 'row'); head.append(el('h3', null, '📝 Notatboka'), close);
  const tools = el('div', 'row'); tools.append(where, dl, el('small', null, 'Lagres bare i denne nettleseren.'));
  box.append(head, ta, tools);
  document.body.append(box);

  // The keyboard state of whatever was open before (a conversation, the book, the menu) comes back on close.
  // If the pupil clicked on in the conversation meanwhile, the dialogue has set the keyboard itself: leave it.
  let prev = null;
  const mine = e => { if (e.code === 'Escape' || e.code === 'KeyN') toggle(false); };
  function toggle(on = box.hidden) {
    if (on === !box.hidden) return;
    if (on) {
      prev = { blocked: input.blocked, handler: input.uiHandler };
      input.block(true); input.uiHandler = mine;
      box.hidden = false; ta.focus();
    } else {
      flush(); box.hidden = true; ta.blur();
      if (input.uiHandler === mine) { input.uiHandler = prev.handler; input.block(prev.blocked); }
      prev = null;
    }
  }
  return { toggle, isOpen: () => !box.hidden, el: box };
}
