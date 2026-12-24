// Leseren – the norsk reading view (docs/norsk-plan.md 4.0). A paper-like page in a wide dialogue, with
// page turning, text size, optional read-aloud (bokmål only: nynorsk voices are rare), a førlesing mode
// (only title, headings, pictures and the introduction are visible), a highlighter and a margin note.
//
//   const r = await ui.custom(by, 'leser', ctx => runLeser({ ...ctx, task }));
//
// task = {
//   text,                 // a text from content/nor/tekster (see the format there)
//   mode: 'les' | 'forlesing',
//   prompt,               // the instruction above the page
//   mark: { unit: 'word' | 'sentence', explain?,           // optional highlighter
//           cats: [{ id, label, color, need, accept: [...] }] },
//           //   word unit: accept = word stems (lower case); a marked word counts if it starts with one
//           //   sentence unit: accept = sentence ids from the text
//   note: { prompt, min = 12, question = false, auto },  // optional margin note (auto: text for the test hook)
//   doneLabel,            // the finish button (default «Ferdig ▸»)
// }
// plainText(text) → all sentences as one string.
// Resolves { first, marks: { [catId]: [words | sentence ids] }, right: { [catId]: n }, note, pages }.
// Test hook: window.__solve() marks the first accepted targets, writes the note, turns every page and finishes.
import { style, wide, autoSwitch, say, norm, wait } from './nor_ui.js';

// The text's sentences as one plain string (for copy checks and quotes in Skriveverkstedet)
export const plainText = T => T.pages.flat().filter(b => b.p).flatMap(b => b.p.map(s => s[1])).join(' ');

const CSS = `
.leser { display: grid; grid-template-columns: minmax(0, 1fr) 270px; gap: 12px; align-items: start; }
@media (max-width: 820px) { .leser { grid-template-columns: 1fr; } }
.leser .paper { background: #fffdf6; color: #1d2433; border: 1px solid #e0d8c0; border-radius: 6px; box-shadow: 0 2px 10px rgba(0,0,0,.12);
  padding: 18px 26px; max-height: calc(100vh - 250px); min-height: 260px; overflow: auto; font-family: Georgia, 'Times New Roman', serif; line-height: 1.55; }
.leser .paper h2 { font-family: system-ui, sans-serif; font-size: 1.45em; margin: 0 0 4px; }
.leser .paper h3 { font-family: system-ui, sans-serif; font-size: 1.08em; margin: 14px 0 4px; }
.leser .paper .meta { font-family: system-ui, sans-serif; font-size: .78em; color: #6a6a6a; margin-bottom: 10px; }
.leser .paper .intro { font-weight: 700; }
.leser .paper p { margin: 0 0 10px; }
.leser .paper .pic { display: flex; gap: 10px; align-items: center; background: #f1ecdc; border-radius: 6px; padding: 8px 10px; margin: 8px 0 12px; font-family: system-ui, sans-serif; font-size: .82em; color: #4a4a40; }
.leser .paper .pic b { font-size: 2.2em; line-height: 1; }
.leser .paper .hid { display: block; height: .7em; margin: 6px 0; background: #e6e0cc; border-radius: 4px; }
.leser .paper .w, .leser .paper .s { border-radius: 3px; cursor: pointer; }
.leser .paper.marking .w:hover, .leser .paper.marking .s:hover { background: #fff0a8; }
.leser .side { display: grid; gap: 8px; font-size: 14px; }
.leser .side .box { background: #f4efe2; border: 1px solid #d8d0b8; border-radius: 8px; padding: 8px; display: grid; gap: 6px; }
.leser .cat { display: flex; align-items: center; gap: 6px; }
.leser .cat .dot { width: 14px; height: 14px; border-radius: 50%; flex: none; }
.leser .tools { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; }
.leser .tools .pg { font-size: 13px; color: #5a5040; }
`;

export function runLeser(ctx) {
  const { task, el, $ } = ctx, T = task.text;
  style(); style('leser-css', CSS); wide(true);
  const A = autoSwitch(); window.__solve = A.solve;
  const forlesing = task.mode === 'forlesing';
  const mark = task.mark, cats = mark?.cats ?? [];
  const marks = Object.fromEntries(cats.map(c => [c.id, new Map()]));    // value → span
  let cat = cats[0]?.id, page = 0, size = 16, first = true;
  const seen = new Set([0]);
  $('text').textContent = task.prompt ?? '';

  return new Promise(res => {
    const wrap = el('div', 'nr leser');
    const left = el('div', 'col'), side = el('div', 'side');
    const tools = el('div', 'tools'), paper = el('div', 'paper' + (mark ? ' marking' : ''));
    left.append(tools, paper); wrap.append(left, side); $('options').append(wrap);

    // -- toolbar: pages, text size, read aloud
    const prev = el('button', 'b', '◀'), nextB = el('button', 'b', '▶'), pg = el('span', 'pg');
    const smaller = el('button', 'b', 'A−'), bigger = el('button', 'b', 'A+');
    prev.title = 'Forrige side'; nextB.title = 'Neste side'; smaller.title = 'Mindre tekst'; bigger.title = 'Større tekst';
    tools.append(prev, pg, nextB, smaller, bigger);
    const canSpeak = T.standard === 'nb' && 'speechSynthesis' in window;
    let aloud = null;
    if (canSpeak) {
      aloud = el('button', 'b', '🔊 Les høyt');
      aloud.onclick = () => {
        if (speechSynthesis.speaking) { speechSynthesis.cancel(); return; }
        const u = new SpeechSynthesisUtterance(paper.innerText); u.lang = 'nb-NO'; u.rate = 0.95; speechSynthesis.speak(u);
      };
      tools.append(aloud);
    }
    if (forlesing) tools.append(el('span', 'pg', '· Førlesing: bare overskrifter, bilder og ingress'));
    prev.onclick = () => { if (page > 0) { page--; draw(); } };
    nextB.onclick = () => { if (page < T.pages.length - 1) { page++; seen.add(page); draw(); } };
    smaller.onclick = () => { size = Math.max(13, size - 1.5); paper.style.fontSize = size + 'px'; };
    bigger.onclick = () => { size = Math.min(24, size + 1.5); paper.style.fontSize = size + 'px'; };
    paper.style.fontSize = size + 'px';

    // -- the page
    const colorOf = id => cats.find(c => c.id === id)?.color ?? '#fff0a8';
    function paint(span, value) {
      const owner = cats.find(c => marks[c.id].has(value));
      span.style.background = owner ? colorOf(owner.id) : '';
    }
    function toggle(span, value) {
      if (!mark) return;
      const own = cats.find(c => marks[c.id].has(value));
      if (own) marks[own.id].delete(value);
      if (!own || own.id !== cat) marks[cat].set(value, true);
      paint(span, value); counts(); say(ctx, '', '');
    }
    function sentenceHTML(parent, [id, text]) {
      if (mark?.unit === 'sentence') {
        const s = el('span', 's', text + ' '); s.dataset.id = id; paint(s, id);
        s.onclick = () => toggle(s, id); parent.append(s); return;
      }
      if (mark?.unit === 'word') {
        for (const part of text.split(/(\s+)/)) {
          if (!part.trim()) { parent.append(part); continue; }
          const m = part.match(/^([«("–-]*)(.*?)([.,:;!?»)"…]*)$/u);
          const core = m?.[2] ?? part, val = norm(core);
          if (m?.[1]) parent.append(m[1]);
          const w = el('span', 'w', core); w.dataset.w = val; paint(w, val);
          w.onclick = () => toggle(w, val); parent.append(w);
          if (m?.[3]) parent.append(m[3]);
        }
        parent.append(' '); return;
      }
      parent.append(text + ' ');
    }
    function draw() {
      paper.replaceChildren();
      if (page === 0) {
        paper.append(el('h2', null, T.title));
        paper.append(el('div', 'meta', [T.byline ?? '', T.genre ? `· ${T.genre}` : ''].join(' ').trim()));
      }
      for (const b of T.pages[page]) {
        if (b.h) paper.append(el('h3', null, b.h));
        else if (b.pic) { const d = el('div', 'pic'); d.append(el('b', null, b.pic), el('span', null, b.cap ?? '')); paper.append(d); }
        else if (b.p) {
          if (forlesing && !b.intro) { b.p.forEach(() => paper.append(el('span', 'hid'))); continue; }
          const p = el('p', b.intro ? 'intro' : null);
          b.p.forEach(s => sentenceHTML(p, s)); paper.append(p);
        }
      }
      pg.textContent = `Side ${page + 1} av ${T.pages.length}`;
      prev.disabled = page === 0; nextB.disabled = page === T.pages.length - 1;
      paper.scrollTop = 0; upd();
    }

    // -- the side panel: marking categories, check, margin note, finish
    const counters = {};
    let fin = null;
    const right = () => Object.fromEntries(cats.map(c => {
      const vals = [...marks[c.id].keys()];
      const ok = vals.filter(v => mark.unit === 'word' ? c.accept.some(a => v.startsWith(a)) : c.accept.includes(v));
      return [c.id, ok.length];
    }));
    function counts() { for (const c of cats) counters[c.id].textContent = `${marks[c.id].size} merket (trenger ${c.need})`; upd(); }
    let marksDone = !mark;
    if (mark) {
      const box = el('div', 'box');
      box.append(el('div', 'lbl', 'Merk i teksten'));
      if (mark.explain) box.append(el('div', null, mark.explain));
      for (const c of cats) {
        const row = el('label', 'cat'); const r = el('input'); r.type = 'radio'; r.name = 'lesercat'; r.checked = c.id === cat;
        r.onchange = () => { cat = c.id; };
        const dot = el('span', 'dot'); dot.style.background = c.color;
        counters[c.id] = el('small');
        row.append(r, dot, el('span', null, c.label), counters[c.id]); box.append(row);
      }
      const check = el('button', 'b go', 'Sjekk merkingene');
      check.onclick = () => {
        const rt = right(), miss = cats.filter(c => rt[c.id] < c.need);
        const wrong = cats.reduce((n, c) => n + marks[c.id].size - rt[c.id], 0);
        if (!miss.length) {
          marksDone = true; check.disabled = true;
          say(ctx, 'good', wrong ? `Bra! Du har nok treff. ${wrong} av merkingene dine er kanskje ikke de viktigste – se på dem en gang til.` : 'Bra! Merkingene dine treffer godt.');
        } else {
          first = false;
          say(ctx, 'bad', `Sjekk dette: ${miss.map(c => `${c.label.toLowerCase()} (${rt[c.id]} av ${c.need} treffer)`).join(', ')}. ${mark.hint ?? 'Se etter ordene som bærer innholdet.'}`);
        }
        upd();
      };
      box.append(check); side.append(box); counts();
    }
    let noteTa = null;
    if (task.note) {
      const box = el('div', 'box');
      box.append(el('div', 'lbl', 'Margnotat'), el('div', null, task.note.prompt));
      noteTa = el('textarea'); noteTa.rows = 3; noteTa.placeholder = 'Skriv i margen …';
      noteTa.oninput = upd; box.append(noteTa); side.append(box);
    }
    const info = el('div', 'box');
    info.append(el('div', 'lbl', 'Tips'), el('div', null, forlesing ? 'Se på tittel, overskrifter, bilder og ingress. Hva tror du teksten handler om?' : (T.pages.length > 1 ? 'Bla med ◀ ▶. Les alle sidene før du er ferdig.' : 'Les hele teksten før du er ferdig.')));
    side.append(info);
    fin = el('button', 'b go', task.doneLabel ?? 'Ferdig ▸');
    const why = el('small'); why.style.cssText = 'display:block;margin-top:6px;color:#8a6a30;font-size:13px';
    side.append(fin, why);
    const noteOk = () => {
      if (!task.note) return true;
      const v = noteTa.value.trim();
      return v.length >= (task.note.min ?? 12) && (!task.note.question || v.includes('?'));
    };
    // Say what is missing instead of leaving a silently disabled button.
    function upd() {
      if (!fin) return;
      const v = noteTa?.value.trim() ?? '';
      const miss = seen.size < T.pages.length ? 'Les alle sidene først (bla med ◀ ▶).'
        : !marksDone ? 'Gjør ferdig merkingen og trykk «Sjekk merkingene».'
        : !noteOk() ? (v.length < (task.note.min ?? 12) ? 'Skriv litt mer i margnotatet.' : 'Margnotatet skal være et spørsmål – husk spørsmålstegn (?).')
        : '';
      fin.disabled = !!miss; why.textContent = miss;
    }
    fin.onclick = () => {
      if (fin.disabled) return;
      speechSynthesis?.cancel?.(); wide(false);
      const out = { first, marks: Object.fromEntries(cats.map(c => [c.id, [...marks[c.id].keys()]])), right: mark ? right() : {}, note: noteTa?.value.trim() ?? '', pages: seen.size };
      res(out);
    };
    draw();

    A.set(async () => {
      for (let i = 0; i < T.pages.length; i++) { page = i; seen.add(i); draw(); await wait(20); }
      page = 0; draw();
      if (mark) {
        for (const c of cats) {
          cat = c.id; let n = marks[c.id].size;
          for (let pi = 0; pi < T.pages.length && n < c.need; pi++) {
            page = pi; draw();
            const spans = [...paper.querySelectorAll(mark.unit === 'word' ? '.w' : '.s')];
            for (const s of spans) {
              if (n >= c.need) break;
              const v = mark.unit === 'word' ? s.dataset.w : s.dataset.id;
              if (marks[c.id].has(v)) continue;
              if (mark.unit === 'word' ? c.accept.some(a => v.startsWith(a)) : c.accept.includes(v)) { toggle(s, v); n++; }
            }
          }
        }
        side.querySelector('.box .go')?.click();
      }
      if (noteTa) { noteTa.value = task.note.auto ?? 'Hva betyr dette ordet egentlig?'; upd(); }
      await wait(20); fin.click();
    });
  });
}
