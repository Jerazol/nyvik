// Sammenligningstavla (norsk 10, akt 4 «Tentamen», q4): two overlapping circles, one per text. The pupil
// picks a card and puts it in «bare A», «felles» or «bare B». «Sjekk» marks wrong cards and sends them back
// with a hint; nothing is ever locked, and the pupil can try again as often as they like.
//   const r = await ui.custom(by, 'venn', ctx => runVenn2({ ...ctx, task }));
// task = { prompt, a: 'label', b: 'label', both?: 'Felles', cards: [{ t: 'text', where: 'a'|'b'|'both', hint }], done }
// Resolves { first, tries }. Test hook: window.__solve.
import { style, autoSwitch, say } from './nor_ui.js';

const CSS = `
.v2 { display: grid; gap: 10px; }
.v2 .board { position: relative; height: 250px; max-width: 640px; width: 100%; margin: 0 auto; }
.v2 .circ { position: absolute; top: 0; width: 62%; height: 100%; border-radius: 50%; border: 2px solid; opacity: .95; }
.v2 .circ.a { left: 0; background: rgba(90, 140, 210, .16); border-color: #5a8cd2; }
.v2 .circ.b { right: 0; background: rgba(210, 120, 80, .16); border-color: #d27850; }
.v2 .zone { position: absolute; top: 34px; bottom: 10px; display: flex; flex-direction: column; gap: 4px; align-items: center; justify-content: flex-start; cursor: pointer; padding: 4px; overflow-y: auto; }
.v2 .zone.a { left: 4%; width: 30%; } .v2 .zone.both { left: 37%; width: 26%; } .v2 .zone.b { right: 4%; width: 30%; }
.v2 .zone.hot { outline: 2px dashed #2a3a5a; border-radius: 12px; }
.v2 .ttl { position: absolute; top: 8px; font: 700 13px system-ui, sans-serif; color: #2a3a5a; text-align: center; }
.v2 .ttl.a { left: 4%; width: 30%; } .v2 .ttl.both { left: 37%; width: 26%; } .v2 .ttl.b { right: 4%; width: 30%; }
.v2 .card2 { font-size: 13px; line-height: 1.25; background: #fffdf6; border: 1px solid #c8c0a8; border-radius: 8px; padding: 4px 8px; cursor: pointer; max-width: 100%; text-align: center; color: #1d2433; }
.v2 .card2.sel { background: #3a6ab0; color: #fff; border-color: #3a6ab0; }
.v2 .card2.wrong { background: #f4c8c0; }
.v2 .card2.right { background: #c8ecc0; cursor: default; }
.v2 .pile { display: flex; flex-wrap: wrap; gap: 6px; justify-content: center; min-height: 30px; }
`;

export function runVenn2(ctx) {
  const { el, $, task } = ctx;
  style(); style('v2-css', CSS);
  const A = autoSwitch(); window.__solve = A.solve;
  $('text').textContent = task.prompt;
  const box = el('div', 'nr v2'); $('options').append(box);
  const board = el('div', 'board'); box.append(board);
  board.append(el('div', 'circ a'), el('div', 'circ b'));
  const zones = {};
  for (const [k, label] of [['a', task.a], ['both', task.both ?? 'Felles'], ['b', task.b]]) {
    board.append(el('div', 'ttl ' + k, label));
    const z = el('div', 'zone ' + k); z.onclick = e => { if (e.target === z) drop(k); }; board.append(z); zones[k] = z;
  }
  const pile = el('div', 'pile'); box.append(pile);
  const row = el('div', 'row'); box.append(row);
  const check = el('button', 'b go', 'Sjekk ▸'); row.append(check);
  let sel = null, tries = 0;
  const cards = task.cards.map(c => {
    const d = el('div', 'card2', c.t); d._c = c; d._at = null;
    d.onclick = () => {
      if (d.classList.contains('right')) return;
      if (sel === d) { sel = null; d.classList.remove('sel'); hot(false); return; }
      sel?.classList.remove('sel'); sel = d; d.classList.add('sel'); d.classList.remove('wrong'); hot(true);
      say(ctx, '', 'Trykk på et felt i tavla for å legge kortet der.');
    };
    return d;
  });
  for (let i = cards.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [cards[i], cards[j]] = [cards[j], cards[i]]; }
  cards.forEach(d => pile.append(d));
  const hot = on => Object.values(zones).forEach(z => z.classList.toggle('hot', on));
  function drop(k) {
    if (!sel) { say(ctx, '', 'Velg et kort først.'); return; }
    zones[k].append(sel); sel._at = k; sel.classList.remove('sel'); sel = null; hot(false); say(ctx, '', '');
  }
  return new Promise(res => {
    check.onclick = () => {
      if (cards.some(d => !d._at)) { say(ctx, 'bad', 'Legg alle kortene i tavla først.'); return; }
      tries++;
      const wrong = cards.filter(d => d._at !== d._c.where);
      cards.forEach(d => { if (d._at === d._c.where) d.classList.add('right'); });
      if (!wrong.length) {
        check.remove(); say(ctx, 'good', task.done ?? 'Riktig! Alle kortene ligger der de passer.');
        const b = el('button', 'b go', 'Fortsett ▸'); row.append(b);
        b.onclick = () => res({ first: tries === 1, tries });
        A.set(() => b.click());
        return;
      }
      wrong.forEach(d => { d.classList.add('wrong'); d._at = null; pile.append(d); });
      say(ctx, 'bad', `${wrong.length === 1 ? 'Ett kort' : wrong.length + ' kort'} passet ikke der. ${wrong[0]._c.hint ?? 'Se på kortet en gang til.'}`);
      A.set(solve);
    };
    const solve = () => { for (const d of cards) if (d._at !== d._c.where) { sel = d; drop(d._c.where); } check.click(); };
    A.set(solve);
  });
}
