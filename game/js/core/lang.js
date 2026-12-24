// Written-standard checker (bokmål / nynorsk).
// Each character's language comes from their family (see chars/cast.js), so
// one character never switches, and siblings always write the same way.
// lint() catches lines that accidentally use the other standard.

// \b does not understand æ/ø/å, so use Unicode letter lookarounds instead.
// (a word glued to a dot on its left, like «Faktisk.no», is a web address, not a word)
const words = list => new RegExp(`(?<![\\p{L}.])(${list.source})(?!\\p{L})`, 'iu');
const NB_ONLY = words(/jeg|ikke|hva|hvordan|hvem|hvorfor|hvilke|hvilken|hvor|bare|noe|noen|mye|hun|være|kommer|hjem|hjemme|selv|vet|sier|deres|nå|sånn|meg selv|gutter|syns|synes/);
const NN_ONLY = words(/eg|ikkje|kva|korleis|kven|kvifor|kvar|berre|noko|nokon|mykje|ho|dei|deira|vere|vera|kjem|sjå|heile|eit|ein|meir|dykk|då|òg|saman|veit|seier|sjølv|heim|heime|gutar|no/);

// Foreign words (Hebrew, Tamil, North Sami, Greek …) that happen to look like a word from the other
// standard can be marked in a text with ⟨…⟩, e.g. «⟨ein⟩». The checker skips what is inside, and the
// dialogue strips the marks before it shows the line (ui.js: shown()). Acts may also register single
// words with allowForeign('word', …); use that only for words that never occur in Norwegian.
const FOREIGN = new Set();
export const allowForeign = (...w) => { for (const x of w) FOREIGN.add(x.toLowerCase()); };
export const shown = text => (typeof text === 'string' ? text.replace(/[⟨⟩]/g, '') : text);

export function lintLine(lang, text) {
  if (typeof text !== 'string') return null;
  text = text.replace(/⟨[^⟩]*⟩/g, ' ');
  if (FOREIGN.size) text = text.replace(/[\p{L}]+/gu, w => (FOREIGN.has(w.toLowerCase()) ? ' ' : w));
  const m = (lang === 'nn' ? NB_ONLY : NN_ONLY).exec(text);
  return m ? m[0] : null;
}

// Walks a content object and checks every line against its speaker's language.
// Lines are [speakerId, text] pairs; questions/sorts/texts are objects with `by` (a text written by a
// character is checked in that character's standard). An object with `nolint: true`, or with a `lang`
// other than nb/nn (e.g. 'gammel' for old riksmål spelling, 'dialekt', 'se' for North Sami), is skipped.
export function lintContent(content, langOf, where = '') {
  const problems = [];
  const check = (speaker, text, path) => {
    const lang = langOf(speaker);
    if (!lang) return;
    const hit = lintLine(lang, text);
    if (hit) problems.push(`${path}: «${speaker}» (${lang}) bruker «${hit}»: ${text.slice(0, 70)}…`);
  };
  const walk = (node, path, speaker) => {
    if (Array.isArray(node)) {
      if (node.length === 2 && typeof node[0] === 'string' && typeof node[1] === 'string' && langOf(node[0])) {
        check(node[0], node[1], path); return;
      }
      node.forEach((n, i) => walk(n, `${path}[${i}]`, speaker));
    } else if (node && typeof node === 'object') {
      if (node.nolint || (node.lang && !['nb', 'nn'].includes(node.lang))) return;
      const sp = node.by ?? speaker;
      for (const [k, v] of Object.entries(node)) {
        if (k === 'by' || k === 'id') continue;
        const who = langOf(k) ? k : sp;          // { du: '…', ivar: '…' } → the key is the speaker
        if (typeof v === 'string' && who) check(who, v, `${path}.${k}`);
        else walk(v, `${path}.${k}`, who);
      }
    } else if (typeof node === 'string' && speaker) {
      check(speaker, node, path);
    }
  };
  walk(content, where, null);
  return problems;
}
