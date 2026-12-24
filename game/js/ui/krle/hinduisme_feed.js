// KRLE 10, akt 2: a phone feed about Hinduism today. Each post gets one or more tags (religion, kultur,
// politikk, kommers). «Sjekk» checks all posts: a post is right when every required tag is on and no tag is
// on that is neither required nor allowed. Wrong posts turn red; after a right answer each post shows why.
// runFeed({ task, el, $, action }) with
//   task = { prompt, tags: [..4 names], posts: [{ from, text, tags: [i], also: [i], why }], wrong, done }
// Resolves { first, mistakes }. Test hook: window.__solve.
const CSS = `
.kfeed { max-width: 620px; margin: 0 auto; background: #1d2433; border-radius: 18px; padding: 10px; }
.kfeed .post { background: #fff; border-radius: 10px; padding: 5px 9px; margin-bottom: 5px; }
.kfeed .head { display: flex; justify-content: space-between; align-items: center; gap: 6px; }
.kfeed .post.bad { box-shadow: 0 0 0 3px #d04a3a; }
.kfeed .post.ok { box-shadow: 0 0 0 3px #5a9a4a; }
.kfeed .from { font-weight: 700; font-size: 12.5px; color: #2a4a7a; }
.kfeed .txt { font-size: 13px; line-height: 1.25; margin: 2px 0 0; color: #1d2433; }
.kfeed .tags { display: flex; gap: 5px; flex-wrap: wrap; }
.kfeed .tags button { font: inherit; font-size: 11.5px; padding: 1px 7px; border-radius: 12px; border: 1px solid #b8c0d0; background: #f0f2f6; color: #2a3448; cursor: pointer; }
.kfeed .tags button.on { background: #2a5a9a; color: #fff; border-color: #2a5a9a; }
.kfeed .why { font-size: 12.5px; color: #3a5a2a; margin-top: 4px; }
.kfeed .check { display: block; margin: 4px auto 0; font: inherit; font-weight: 700; padding: 6px 18px; border-radius: 16px; border: 0; background: #f4d26a; color: #1d2433; cursor: pointer; }
`;
const style = () => { if (!document.getElementById('kfeed-css')) { const s = document.createElement('style'); s.id = 'kfeed-css'; s.textContent = CSS; document.head.append(s); } };

export function runFeed({ task, el, $, action }) {
  style();
  return new Promise(res => {
    $('text').textContent = task.prompt;
    const fb = $('feedback'), phone = el('div', 'kfeed');
    let mistakes = 0;
    const rows = task.posts.map(p => {
      const box = el('div', 'post'), on = new Set();
      const head = el('div', 'head'), tags = el('div', 'tags');
      head.append(el('div', 'from', p.from), tags);
      box.append(head, el('div', 'txt', p.text));
      const btns = task.tags.map((t, i) => { const b = el('button', null, t); b.onclick = () => { on.has(i) ? on.delete(i) : on.add(i); b.classList.toggle('on', on.has(i)); box.classList.remove('bad'); }; tags.append(b); return b; });
      phone.append(box);
      const ok = () => p.tags.every(i => on.has(i)) && [...on].every(i => p.tags.includes(i) || (p.also ?? []).includes(i));
      return { p, box, on, btns, ok };
    });
    const check = el('button', 'check', 'Sjekk ✓');
    check.onclick = () => {
      const bad = rows.filter(r => !r.ok());
      rows.forEach(r => { r.box.classList.toggle('bad', bad.includes(r)); r.box.classList.toggle('ok', !bad.includes(r)); });
      if (bad.length) { mistakes++; fb.className = 'bad'; fb.textContent = task.wrong; return; }
      check.remove();
      rows.forEach(r => { r.btns.forEach(b => { b.disabled = true; }); r.box.append(el('div', 'why', r.p.why)); });
      fb.className = 'good'; fb.textContent = task.done;
      action('Fortsett ▸', () => { window.__solve = null; res({ first: mistakes === 0, mistakes }); });
    };
    phone.append(check);
    $('options').append(phone);
    window.__solve = async () => {
      for (const r of rows) for (const i of r.p.tags) if (!r.on.has(i)) r.btns[i].click();
      check.click();
      await new Promise(r => setTimeout(r, 30));
      $('actions').querySelector('button')?.click();
    };
  });
}
