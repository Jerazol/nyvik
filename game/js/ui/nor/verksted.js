// Skriveverkstedet – writing with a live checklist (docs/norsk-plan.md 4.1). The game only checks what it
// can check honestly (length, sentences, paragraphs, concept words, the pupil's own keywords, copying,
// real quotes, dialogue punctuation, capital letters, connectives, varied openings, a counter-argument
// and word forms from the other standard). Quality, interpretation and style are left to the pupil's own
// ticks and to the teacher. Flags say «Sjekk dette», never «Feil». Two NPC classmates then give
// «to stjerner og et ønske», picked from pre-written lines by which checks passed.
//
//   const r = await ui.custom(by, 'verksted', ctx => runVerksted({ ...ctx, task }));
//
// task = {
//   prompt, brief?,                         // the instruction (and an optional longer card)
//   standard: 'nb' | 'nn',                  // the text's written standard (the pupil's hovedmål, see hovedmal.js)
//   words: [min, max?], sentences: [min, max?], paragraphs: min,
//   concepts: { need, list: [{ label, stems: [...] }] },   // subject words, e.g. «nøkkelord»
//   keywords: { need, list: [...] },        // the pupil's own words from an earlier step (marked in Leseren)
//   source,                                 // plain text: «own words» check (no run of 6 words copied)
//   quote,                                  // plain text: a «…» quote of 3+ words must occur in it
//   dialogue: true, capitals: true, openings: true, counter: true,
//   connectives: { need, list? },           // default list: fordi, derfor, men, likevel, først, til slutt …
//   ticks: [...],                           // self-assessment ticks (never required)
//   peers: [{ by, name, stars: { [checkId]: line }, wish: { [checkId]: line }, wishDefault, starDefault }],
//   model,                                  // a model text, shown after delivery (and used by the test hook)
//   auto,                                   // text for the test hook (default: model)
// }
// Check ids: words, sentences, paragraphs, concepts, keywords, own, quote, dialogue, capitals, connectives,
// openings, counter, standard. Resolves { text, checks: { id: bool }, ticks: [labels], allOk, words }.
import { style, wide, autoSwitch, say, words, sentences, norm, wait } from './nor_ui.js';
import { checkStandard } from '../../core/malform.js';

const CSS = `
.verk { display: grid; grid-template-columns: minmax(0, 1fr) 300px; gap: 12px; align-items: start; }
@media (max-width: 820px) { .verk { grid-template-columns: 1fr; } }
.verk textarea { min-height: 220px; height: calc(100vh - 360px); max-height: 460px; font-size: 16px; line-height: 1.5; font-family: Georgia, serif; }
.verk .list { display: grid; gap: 4px; font-size: 13.5px; }
.verk .chk { display: grid; grid-template-columns: 20px 1fr; gap: 4px; align-items: start; }
.verk .chk.ok b { color: #2a7a3a; } .verk .chk.no b { color: #b8742a; }
.verk .chk small { display: block; color: #6a5a40; }
.verk .peer { background: #eef4fb; border: 1px solid #c8d8ec; border-radius: 8px; padding: 8px 10px; font-size: 14px; }
.verk .peer b { display: block; margin-bottom: 2px; }
.verk .peers { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.verk .model { white-space: pre-wrap; font-family: Georgia, serif; font-size: 14.5px; }
.verk .ticks label { display: grid; grid-template-columns: 20px 1fr; gap: 4px; font-size: 13.5px; }
`;
const CONNECT = ['fordi', 'derfor', 'men', 'likevel', 'for det første', 'for det andre', 'til slutt', 'først', 'deretter', 'etterpå', 'dessuten', 'altså', 'for eksempel', 'når', 'siden', 'selv om', 'samtidig', 'difor', 'sidan', 'sjølv om', 'til dømes', 'etterpå', 'dessutan'];
const COUNTER = ['noen vil kanskje si', 'noen mener', 'på den andre siden', 'riktignok', 'nokon vil kanskje seie', 'nokon meiner', 'på den andre sida'];
const LABEL = {
  words: 'Lengde', sentences: 'Antall setninger', paragraphs: 'Avsnitt', concepts: 'Fagord', keywords: 'Nøkkelordene dine',
  own: 'Egne ord', quote: 'Sitat fra teksten', dialogue: 'Replikk med tankestrek eller «»', capitals: 'Stor bokstav',
  connectives: 'Bindeord', openings: 'Varierte setningsstarter', counter: 'Motargument', standard: 'Målform',
};

// one function per check: returns { ok, note }
export function runChecks(task, text) {
  const W = words(text), S = sentences(text), low = ' ' + norm(text.replace(/\s+/g, ' ')).replace(/\s+/g, ' ') + ' ';
  const toks = W.map(norm), out = {};
  const plain = text.toLowerCase();
  if (task.words) {
    const [a, b] = task.words, n = W.length;
    out.words = { ok: n >= a && (!b || n <= b), note: `${n} ord${b ? ` (mål: ${a}–${b})` : ` (minst ${a})`}` };
  }
  if (task.sentences) {
    const [a, b] = task.sentences, n = S.length;
    out.sentences = { ok: n >= a && (!b || n <= b), note: `${n} setninger${b ? ` (mål: ${a}–${b})` : ` (minst ${a})`}` };
  }
  if (task.paragraphs) {
    const n = text.split(/\n\s*\n/).filter(p => words(p).length).length;
    out.paragraphs = { ok: n >= task.paragraphs, note: `${n} avsnitt (minst ${task.paragraphs}, med en tom linje mellom)` };
  }
  if (task.concepts) {
    const found = task.concepts.list.filter(c => c.stems.some(s => toks.some(t => t.startsWith(s))));
    out.concepts = { ok: found.length >= task.concepts.need, note: found.length ? `Du bruker: ${found.map(c => c.label).join(', ')}` : `Bruk minst ${task.concepts.need} av fagordene` };
  }
  if (task.keywords) {
    const list = [...new Set(task.keywords.list.map(norm).filter(Boolean))];
    const stem = k => k.slice(0, Math.max(4, k.length - 2));
    const found = list.filter(k => toks.some(t => t.startsWith(stem(k))));
    out.keywords = { ok: found.length >= task.keywords.need, note: `${found.length} av ${task.keywords.need}${list.length ? ` (${list.slice(0, 8).join(', ')})` : ''}` };
  }
  if (task.source) {
    const src = ' ' + words(task.source).map(norm).join(' ') + ' ';
    let copied = null;
    for (let i = 0; i + 6 <= toks.length && !copied; i++) { const g = ' ' + toks.slice(i, i + 6).join(' ') + ' '; if (src.includes(g)) copied = W.slice(i, i + 6).join(' '); }
    out.own = { ok: !copied, note: copied ? `Sjekk dette: «${copied} …» er likt teksten. Skriv med egne ord.` : 'Ingen lange biter er kopiert' };
  }
  if (task.quote) {
    const src = ' ' + words(task.quote).map(norm).join(' ') + ' ';
    const qs = [...text.matchAll(/«([^»]+)»/g)].map(m => m[1]);
    const real = qs.filter(q => words(q).length >= 3 && src.includes(' ' + words(q).map(norm).join(' ') + ' '));
    out.quote = { ok: real.length > 0, note: real.length ? 'Sitatet finnes i teksten' : (qs.length ? 'Sjekk dette: sitatet ditt står ikke ordrett i teksten' : 'Sett et ordrett sitat i «»') };
  }
  if (task.dialogue) {
    const ok = /(^|\n)\s*[–-]\s*\p{L}/u.test(text) || /«[^»]+»/.test(text);
    out.dialogue = { ok, note: ok ? 'Du har replikker' : 'Start en replikk med tankestrek (–) eller sett den i «»' };
  }
  if (task.capitals) {
    // after «!» or «?» a small letter is right in dialogue («– Kom! ropte hun.», «Kom!» ropte hun), so on
    // dialogue lines and inside «» only a full stop needs a capital after it
    const lineBad = l => /^\s*[–-]/.test(l) ? /\.\s+[a-zæøå]/.test(l) : /[.!?]\s+[a-zæøå]/.test(l.replace(/«[^»]*»\s*[a-zæøå]?/g, '«»'));
    const bad = (text.trim()[0] && text.trim()[0] !== text.trim()[0].toUpperCase() && !/^[«–-]/.test(text.trim())) || text.split('\n').some(lineBad);
    out.capitals = { ok: !bad, note: bad ? 'Sjekk dette: stor bokstav først i setningen' : 'Stor bokstav etter punktum' };
  }
  if (task.connectives) {
    const list = task.connectives.list ?? CONNECT;
    const found = [...new Set(list.filter(c => low.includes(' ' + norm(c) + ' ') || plain.includes(' ' + c + ' ')))];
    out.connectives = { ok: found.length >= task.connectives.need, note: found.length ? `Bindeord: ${found.slice(0, 5).join(', ')}` : `Bruk minst ${task.connectives.need} bindeord (fordi, derfor, men …)` };
  }
  if (task.openings) {
    const first = S.map(s => norm(words(s)[0] ?? ''));
    let rep = null;
    for (let i = 2; i < first.length; i++) if (first[i] && first[i] === first[i - 1] && first[i] === first[i - 2]) rep = words(S[i])[0];
    out.openings = { ok: !rep, note: rep ? `Sjekk dette: tre setninger på rad starter med «${rep}»` : 'Setningene starter ulikt' };
  }
  if (task.counter) {
    const ok = COUNTER.some(c => plain.includes(c));
    out.counter = { ok, note: ok ? 'Du tar med et motargument' : 'Ta med et motargument («Noen vil kanskje si …»)' };
  }
  // quotes from a text in the other written standard are not the pupil's own forms
  const hits = checkStandard(task.quote ? text.replace(/«[^»]*»/g, ' ') : text, task.standard ?? 'nb');
  out.standard = { ok: !hits.length, note: hits.length ? `Sjekk dette: ${hits.slice(0, 3).map(h => `«${h.word}» – ${h.hint}`).join('; ')}` : (task.standard === 'nn' ? 'Nynorskformer' : 'Bokmålsformer') };
  return out;
}

export function runVerksted(ctx) {
  const { task, el, $ } = ctx;
  style(); style('verk-css', CSS); wide(true);
  const A = autoSwitch(); window.__solve = A.solve;
  $('text').textContent = task.prompt;
  return new Promise(res => {
    const wrap = el('div', 'nr verk'), left = el('div', 'col'), side = el('div', 'col');
    wrap.append(left, side); $('options').append(wrap);
    if (task.brief) { const b = el('div', 'card', task.brief); b.style.whiteSpace = 'pre-line'; left.append(b); }
    const ta = el('textarea'); ta.placeholder = 'Skriv her …'; ta.spellcheck = true; ta.lang = task.standard === 'nn' ? 'nn' : 'nb';
    left.append(ta);
    const listBox = el('div', 'card'), list = el('div', 'list');
    listBox.append(el('div', 'lbl', 'Sjekkliste'), list); side.append(listBox);
    const tickBox = el('div', 'card ticks'), ticks = [];
    if (task.ticks?.length) {
      tickBox.append(el('div', 'lbl', 'Vurder selv'));
      for (const t of task.ticks) { const l = el('label'), c = el('input'); c.type = 'checkbox'; l.append(c, el('span', null, t)); tickBox.append(l); ticks.push([c, t]); }
      side.append(tickBox);
    }
    const send = el('button', 'b go', 'Lever ▸'); side.append(send);
    let warned = false, checks = {};
    const lengthOk = () => (!task.words || checks.words?.ok || words(ta.value).length >= task.words[0]) && (!task.sentences || sentences(ta.value).length >= task.sentences[0]);
    function upd() {
      checks = runChecks(task, ta.value);
      list.replaceChildren();
      for (const [id, c] of Object.entries(checks)) {
        if (id === 'standard' && !ta.value.trim()) continue;
        const row = el('div', 'chk ' + (c.ok ? 'ok' : 'no'));
        const t = el('div'); t.append(el('span', null, LABEL[id] ?? id), el('small', null, c.note));
        row.append(el('b', null, c.ok ? '✓' : '•'), t); list.append(row);
      }
      send.disabled = !lengthOk();
      warned = false;
    }
    ta.addEventListener('input', upd); upd();
    setTimeout(() => ta.focus(), 60);

    send.onclick = async () => {
      if (send.disabled) return;
      const failed = Object.entries(checks).filter(([, c]) => !c.ok);
      if (failed.length && !warned) {
        warned = true;
        say(ctx, 'bad', `Sjekk dette: ${failed.map(([id]) => (LABEL[id] ?? id).toLowerCase()).join(', ')}. Du kan rette, eller trykke «Lever» en gang til for å levere likevel.`);
        return;
      }
      say(ctx, failed.length ? '' : 'good', failed.length ? 'Levert. Les hva klassekameratene dine sier.' : 'Levert! Alle punktene på sjekklista er med.');
      ta.readOnly = true; send.remove(); ticks.forEach(([c]) => { c.disabled = true; });
      // peer response: two stars and a wish
      const ok = Object.entries(checks).filter(([, c]) => c.ok).map(([id]) => id);
      const no = failed.map(([id]) => id);
      ta.style.height = '140px'; ta.style.minHeight = '0';      // room for the response under the text
      const peerRow = el('div', 'peers'); left.append(peerRow);
      for (const p of task.peers ?? []) {
        const stars = ok.filter(id => p.stars?.[id]).slice(0, 2).map(id => p.stars[id]);
        while (stars.length < 2) stars.push(p.starDefault ?? 'Jeg skjønte hva du mente.');
        const wish = no.map(id => p.wish?.[id]).find(Boolean) ?? p.wishDefault ?? 'Kanskje du kan lese det høyt for deg selv og se om noe kan bli enda tydeligere?';
        const d = el('div', 'peer'); d.append(el('b', null, `${p.name} gir deg to stjerner og et ønske`), el('div', null, `⭐ ${stars[0]}`), el('div', null, `⭐ ${stars[1]}`), el('div', null, `💬 ${wish}`));
        peerRow.append(d);
      }
      if (task.model) { const m = el('div', 'card'); m.append(el('div', 'lbl', 'Slik kunne en tekst se ut'), el('div', 'model', task.model)); left.append(m); }
      const go = el('button', 'b go', 'Fortsett ▸'); side.append(go);
      go.onclick = () => {
        wide(false);
        res({ text: ta.value.trim(), checks: Object.fromEntries(Object.entries(checks).map(([k, c]) => [k, c.ok])), ticks: ticks.filter(([c]) => c.checked).map(([, t]) => t), allOk: !failed.length, words: words(ta.value).length });
      };
      A.set(() => go.click());
    };
    A.set(async () => {
      ta.value = task.auto ?? task.model ?? ''; upd();
      ticks.forEach(([c]) => { c.checked = true; });
      await wait(20); send.click(); if (send.isConnected) { await wait(20); send.click(); }
    });
  });
}
