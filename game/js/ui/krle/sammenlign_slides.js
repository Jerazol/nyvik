// KRLE 10, akt 3: the presentation builder. Four slides, one at a time: a similarity, a difference, a quote from
// the inside and a source. Each slide offers three drafts; a weak draft shows why (unfair, a guess, no source)
// and stays selectable for another try. Then the pupil picks at least task.need concepts for each tradition
// (a concept from the wrong tradition is refused with a hint). Last a preview of the four slides.
//
// runSlides({ task, el, $, action }) with
//   task = { prompt, slides: [{ id, title, options: [{ text, ok, why }] }],
//            concepts: [{ id, label, trad, hint? }], trads: [{ id, label }], need, done }
// Resolves { first, slides: [{ title, text }], concepts: { [trad]: [label] } }. Test hook window.__solve.
const CSS = `
.kslides { display: grid; gap: 8px; }
.kslides .steps { display: flex; gap: 4px; }
.kslides .steps span { flex: 1; height: 6px; border-radius: 3px; background: #e0d4b8; }
.kslides .steps span.done { background: #3d8b5a; } .kslides .steps span.now { background: #4a7fb5; }
.kslides .slide { background: #1d2433; color: #f4efe2; border-radius: 10px; padding: 10px 14px; min-height: 64px; }
.kslides .slide h4 { margin: 0 0 4px; font-size: 13px; color: #f0c060; text-transform: uppercase; letter-spacing: .05em; }
.kslides .slide p { margin: 0; font-size: 14px; line-height: 1.35; }
.kslides .draft { font: inherit; font-size: 13px; text-align: left; padding: 7px 9px; border: 2px solid #c9bc9e; border-radius: 8px; background: #fff; color: #1d2433; cursor: pointer; }
.kslides .draft.bad { border-color: #c0392b; background: #fbe7e7; }
.kslides .chips { display: flex; flex-wrap: wrap; gap: 6px; }
.kslides .chip { font: inherit; font-size: 12.5px; padding: 4px 9px; border: 2px solid #c9bc9e; border-radius: 14px; background: #fff; color: #1d2433; cursor: pointer; }
.kslides .chip.on { border-color: #3d8b5a; background: #e3f3e8; }
.kslides .chip.bad { border-color: #c0392b; background: #fbe7e7; }
.kslides .trad { font-size: 12.5px; font-weight: 600; color: #3a3428; margin-top: 4px; }
.kslides .why { min-height: 1.3em; font-size: 13px; color: #3a3428; }
.kslides .deck { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; }
.kslides .deck .slide { min-height: 0; padding: 7px 10px; } .kslides .deck .slide p { font-size: 12px; }
`;
const plain = t => t.replace(/[⟨⟩]/g, '');
const style = () => { if (!document.getElementById('kslides-css')) { const s = document.createElement('style'); s.id = 'kslides-css'; s.textContent = CSS; document.head.append(s); } };

export function runSlides({ task, el, $, action }) {
  style();
  return new Promise(res => {
    const fb = $('feedback');
    const wrap = el('div', 'kslides'); $('options').append(wrap);
    const chosen = []; let mistakes = 0, solve = null;
    window.__solve = async () => { for (let i = 0; i < 20 && solve; i++) { await solve(); await new Promise(r => setTimeout(r, 60)); } };
    const clearActions = () => { $('actions').replaceChildren(); };
    const steps = i => { const s = el('div', 'steps'); for (let k = 0; k <= task.slides.length; k++) s.append(el('span', k < i ? 'done' : k === i ? 'now' : '')); return s; };

    function slide(i) {
      if (i === task.slides.length) return pickConcepts();
      const sl = task.slides[i];
      $('text').textContent = `${task.prompt} Lysbilde ${i + 1} av ${task.slides.length}: ${sl.title}.`;
      fb.textContent = ''; fb.className = '';
      const why = el('div', 'why');
      wrap.replaceChildren(steps(i));
      const pick = o => {
        if (!o.ok) { mistakes++; o.btn.classList.add('bad'); why.textContent = o.why; return; }
        chosen.push({ title: sl.title, text: plain(o.text) }); slide(i + 1);
      };
      for (const o of sl.options) { o.btn = el('button', 'draft', plain(o.text)); o.btn.onclick = () => pick(o); wrap.append(o.btn); }
      wrap.append(why);
      solve = async () => pick(sl.options.find(o => o.ok));
    }

    function pickConcepts() {
      $('text').textContent = `Velg minst ${task.need} faglige begreper for hver tradisjon. De skal stå på lysbildene.`;
      wrap.replaceChildren(steps(task.slides.length));
      const why = el('div', 'why'), on = new Set();
      let ok;
      const count = t => task.concepts.filter(c => c.trad === t && on.has(c.id)).length;
      const upd = () => { ok.disabled = !task.trads.every(t => count(t.id) >= task.need); };
      for (const t of task.trads) {
        wrap.append(el('div', 'trad', t.label));
        const row = el('div', 'chips');
        for (const c of task.concepts.filter(c => c.show === t.id || (!c.show && c.trad === t.id))) {
          const b = el('button', 'chip', c.label); c.btn = b;
          b.onclick = () => {
            if (c.trad !== t.id) { mistakes++; b.classList.add('bad'); why.textContent = c.hint ?? 'Det begrepet hører til en annen tradisjon.'; return; }
            if (on.has(c.id)) { on.delete(c.id); b.classList.remove('on'); } else { on.add(c.id); b.classList.add('on'); }
            why.textContent = ''; upd();
          };
          row.append(b);
        }
        wrap.append(row);
      }
      wrap.append(why);
      clearActions();
      ok = action('Se lysbildene ▸', preview, { disabled: true });
      solve = async () => { for (const t of task.trads) for (const c of task.concepts.filter(c => c.trad === t.id && (!c.show || c.show === t.id)).slice(0, task.need)) if (!on.has(c.id)) c.btn.click(); await new Promise(r => setTimeout(r, 30)); ok.click(); };
      function preview() {
        const concepts = Object.fromEntries(task.trads.map(t => [t.id, task.concepts.filter(c => c.trad === t.id && on.has(c.id)).map(c => c.label)]));
        $('text').textContent = 'Slik ser presentasjonen din ut.';
        wrap.replaceChildren(steps(task.slides.length + 1));
        const deck = el('div', 'deck');
        for (const s of chosen) { const d = el('div', 'slide'); d.append(el('h4', '', s.title), el('p', '', s.text)); deck.append(d); }
        const d = el('div', 'slide'); d.append(el('h4', '', 'Begreper'), el('p', '', task.trads.map(t => `${t.label}: ${concepts[t.id].join(', ')}`).join(' · '))); deck.append(d);
        wrap.append(deck);
        fb.textContent = task.done; fb.className = 'good';
        clearActions();
        const go = action('Legg fram ▸', () => { solve = null; res({ first: mistakes === 0, slides: chosen, concepts }); });
        solve = async () => go.click();
      }
    }
    slide(0);
  });
}
