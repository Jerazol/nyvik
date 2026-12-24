// Skrivemappa – every text the pupil writes in a norsk act, saved in the act's save (state.nor.mappa) and
// exported as one HTML file the pupil hands in on the school's learning platform (docs/norsk-plan.md 4.1).
// Nothing leaves the browser. The file has no name in it unless the pupil types one.
//   addToMappa(G, key, { title, prompt, text, checks, ticks, kind })  – also sets state.texts[key] for the summary
//   addCard(G, key, { title, lines })                                   – a card (e.g. the cue card, the VØL chart)
//   buildMappa(G, name = '') → HTML string;  exportMappa(G, name = '') – downloads «skrivemappa-<act>.html»
import { download, esc } from './nor_ui.js';

const LABEL = { words: 'Lengde', sentences: 'Setninger', paragraphs: 'Avsnitt', concepts: 'Fagord', keywords: 'Nøkkelord', own: 'Egne ord',
  quote: 'Sitat', dialogue: 'Replikker', capitals: 'Stor bokstav', connectives: 'Bindeord', openings: 'Setningsstarter', counter: 'Motargument', standard: 'Målform' };
const mappa = G => ((G.state.nor ??= {}).mappa ??= {});

export function addToMappa(G, key, entry) {
  mappa(G)[key] = { kind: 'tekst', ...entry, at: new Date().toISOString().slice(0, 10) };
  G.state.texts[entry.title ?? key] = entry.text;
  G.save();
}
export function addCard(G, key, card) { mappa(G)[key] = { kind: 'kort', ...card }; G.save(); }

export function buildMappa(G, name = '') {
  const m = mappa(G), act = G.act;
  const parts = Object.values(m).map(e => e.kind === 'kort'
    ? `<section class="card"><h2>${esc(e.title)}</h2>${(e.lines ?? []).map(l => `<p>${esc(l)}</p>`).join('')}</section>`
    : `<section><h2>${esc(e.title)}</h2>${e.prompt ? `<p class="prompt">${esc(e.prompt)}</p>` : ''}<div class="text">${esc(e.text).replace(/\n/g, '<br>')}</div>
       ${e.checks ? `<p class="checks">${Object.entries(e.checks).map(([k, ok]) => `${ok ? '✓' : '•'} ${LABEL[k] ?? k}`).join(' &nbsp; ')}</p>` : ''}
       ${e.ticks?.length ? `<p class="checks">Eleven krysset av: ${e.ticks.map(esc).join('; ')}</p>` : ''}</section>`).join('\n');
  return `<!DOCTYPE html><html lang="no"><head><meta charset="utf-8"><title>Skrivemappa – ${esc(act.title)}</title>
<style>body{font-family:Georgia,serif;max-width:720px;margin:30px auto;padding:0 16px;color:#1d2433;line-height:1.55}h1{font-family:system-ui,sans-serif}
h2{font-family:system-ui,sans-serif;font-size:18px;border-bottom:1px solid #ccc;padding-bottom:4px;margin-top:28px}.prompt{font-style:italic;color:#555}
.text{background:#fbf8ef;border:1px solid #e0d8c0;border-radius:8px;padding:12px 16px}.checks{font-family:system-ui,sans-serif;font-size:13px;color:#555}
.card{border:2px solid #2a3a5a;border-radius:10px;padding:4px 16px 10px}</style></head><body>
<h1>Skrivemappa</h1><p>Norsk · ${esc(act.title)}${name ? ` · ${esc(name)}` : ''} · lagret ${new Date().toISOString().slice(0, 10)}</p>
<p><small>Sjekklista viser bare det spillet kan sjekke (lengde, ord, former). Kvaliteten vurderer læreren.</small></p>
${parts || '<p>Ingen tekster ennå.</p>'}
</body></html>`;
}
export function exportMappa(G, name = '') { download(`skrivemappa-${G.act.id}.html`, buildMappa(G, name)); }
