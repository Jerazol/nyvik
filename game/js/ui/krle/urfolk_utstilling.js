// KRLE 10, akt 1 – the class exhibition. Step 1: choose `need` exhibits from a grid of cards. Some cards must
// not be exhibited (a sacred object, a place someone asked to be left alone): clicking them explains why and
// they stay out. Step 2: give each chosen exhibit a concept from a dropdown, shown as a small mind map round
// the act's title; «Sjekk» marks the ones that do not fit, with a hint.
//
// runUtstilling({ task, el, $, action }) with task = { prompt, need, concepts: [string],
//   exhibits: [{ id, icon, title, fits?: [concept], no?: 'why it cannot be exhibited' }], wrongConcept, done, centre? }
// Resolves { first, mistakes, chosen: [{ id, title, concept }] }. Test hook: window.__solve.
const CSS = `
.uuts .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; }
.uuts .grid button { text-align: left; font: inherit; font-size: 13px; line-height: 1.3; padding: 6px 9px; background: #f4efe2; color: #2a2a22; border: 2px solid #d8d0b8; border-radius: 8px; cursor: pointer; }
.uuts .grid button.sel { border-color: #4a7fb5; background: #e4eef8; }
.uuts .grid button.no { border-color: #c0392b; background: #fbe7e7; cursor: default; opacity: 0.75; }
.uuts .map { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-top: 4px; }
.uuts .node { padding: 6px 8px; border: 2px solid #c9bc9e; border-radius: 10px; background: #fff; font-size: 12.5px; }
.uuts .node.ok { border-color: #3d8b5a; background: #e3f3e8; }
.uuts .node.bad { border-color: #c0392b; background: #fbe7e7; }
.uuts .node select { margin-top: 4px; width: 100%; font: inherit; font-size: 12.5px; }
.uuts .centre { grid-column: 1 / -1; text-align: center; font-weight: 700; padding: 6px; background: #6a3a8a; color: #fff; border-radius: 10px; }
`;
const style = () => { if (!document.getElementById('uuts-css')) { const s = document.createElement('style'); s.id = 'uuts-css'; s.textContent = CSS; document.head.append(s); } };

export function runUtstilling({ task, el, $, action }) {
  style();
  return new Promise(res => {
    $('text').textContent = task.prompt;
    const fb = $('feedback'), wrap = el('div', 'uuts');
    const chosen = []; let mistakes = 0;
    const grid = el('div', 'grid');
    const btns = task.exhibits.map(x => {
      const b = el('button', null, `${x.icon ?? ''} ${x.title}`);
      b.onclick = () => {
        if (x.no) { mistakes++; b.classList.add('no'); fb.className = 'bad'; fb.textContent = x.no; return; }
        const i = chosen.indexOf(x);
        if (i >= 0) { chosen.splice(i, 1); b.classList.remove('sel'); }
        else if (chosen.length < task.need) { chosen.push(x); b.classList.add('sel'); }
        fb.className = ''; fb.textContent = `${chosen.length} av ${task.need} valgt`;
        $('actions').replaceChildren();
        if (chosen.length === task.need) action('Lag tankekartet ▸', step2);
      };
      grid.append(b); return b;
    });
    wrap.append(grid);
    $('options').append(wrap);
    let selects = [];
    function step2() {
      $('actions').replaceChildren();
      $('text').textContent = 'Koble hver utstillingsbit til det begrepet som passer best.';
      fb.className = ''; fb.textContent = '';
      const map = el('div', 'map');
      map.append(el('div', 'centre', task.centre ?? 'Det hellige landskapet'));
      selects = chosen.map(x => {
        const n = el('div', 'node'), s = el('select');
        s.append(el('option', null, '– velg begrep –'));
        for (const c of task.concepts) { const o = el('option', null, c); o.value = c; s.append(o); }
        s.onchange = () => n.classList.remove('bad', 'ok');
        n.append(el('div', null, `${x.icon ?? ''} ${x.title}`), s); map.append(n);
        return { x, s, n };
      });
      wrap.replaceChildren(map);
      action('Sjekk', check);
    }
    function check() {
      let ok = true;
      for (const { x, s, n } of selects) {
        const good = x.fits.includes(s.value);
        n.classList.toggle('ok', good); n.classList.toggle('bad', !good);
        if (!good) ok = false;
      }
      if (!ok) { mistakes++; fb.className = 'bad'; fb.textContent = task.wrongConcept; return; }
      selects.forEach(({ s }) => { s.disabled = true; });
      fb.className = 'good'; fb.textContent = task.done;
      $('actions').replaceChildren();
      action('Fortsett ▸', () => { window.__solve = null; res({ first: mistakes === 0, mistakes, chosen: selects.map(({ x, s }) => ({ id: x.id, title: x.title, concept: s.value })) }); });
    }
    window.__solve = async () => {
      const wait = () => new Promise(r => setTimeout(r, 30));
      task.exhibits.filter(x => !x.no).slice(0, task.need).forEach(x => btns[task.exhibits.indexOf(x)].click());
      await wait(); $('actions').querySelector('button')?.click(); await wait();
      for (const { x, s } of selects) s.value = x.fits[0];
      $('actions').querySelector('button')?.click(); await wait();
      $('actions').querySelector('button')?.click();
    };
  });
}
