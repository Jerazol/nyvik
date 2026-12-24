// Fagsamtalen (norsk 10, akt 4 «Tentamen», q5): sensor asks a question, and the pupil builds a spoken answer
// from fragments on their cue card – a claim, an example from a text and an explanation, in that order.
// Fragments that do not fit (off topic, retelling, no example) get a short note and can be swapped out.
// Nobody fails: the answer is accepted when it has one of each part; a first-time answer earns more points.
//   const r = await ui.custom('hauge', 'samtale', ctx => runSamtale({ ...ctx, task }));
// task = { prompt, question, parts: [{ id, label }], bits: [{ t, part, note? }], done }
//   part: the id of the part the fragment belongs to, or null for a fragment that does not belong in the answer
// Resolves { first, answer: 'the assembled answer' }. Test hook: window.__solve.
import { style, autoSwitch, say } from './nor_ui.js';

const CSS = `
.sam { display: grid; gap: 10px; }
.sam .q { font-family: Georgia, serif; font-size: 17px; font-style: italic; background: #f4f0fa; border-left: 4px solid #7a3a4a; padding: 8px 12px; border-radius: 6px; color: #1d2433; }
.sam .slots { display: grid; gap: 6px; }
.sam .slot { display: grid; grid-template-columns: 120px 1fr; gap: 8px; align-items: center; }
.sam .slot .lbl { margin: 0; }
.sam .slot .fill { min-height: 34px; border: 2px dashed #c8c0a8; border-radius: 8px; padding: 6px 10px; font-size: 14px; color: #1d2433; background: #fffdf6; cursor: pointer; }
.sam .slot .fill.on { border-style: solid; border-color: #3a6ab0; }
.sam .bits { display: flex; flex-wrap: wrap; gap: 6px; }
.sam .bit { font-size: 13.5px; background: #fff4c8; border: 1px solid #e0c870; border-radius: 12px; padding: 4px 10px; cursor: pointer; color: #1d2433; }
.sam .bit.used { opacity: .35; cursor: default; }
`;

export function runSamtale(ctx) {
  const { el, $, task } = ctx;
  style(); style('sam-css', CSS);
  const A = autoSwitch(); window.__solve = A.solve;
  $('text').textContent = task.prompt;
  const box = el('div', 'nr sam'); $('options').append(box);
  box.append(el('div', 'q', task.question));
  const slotsBox = el('div', 'slots'); box.append(slotsBox);
  const fills = {}, picked = {};
  for (const p of task.parts) {
    const s = el('div', 'slot'); s.append(el('div', 'lbl', p.label));
    const f = el('div', 'fill'); f.onclick = () => clear(p.id); s.append(f); slotsBox.append(s); fills[p.id] = f;
  }
  box.append(el('div', 'lbl', 'Stikkordskortet ditt – trykk på en bit for å bruke den'));
  const bitsBox = el('div', 'bits'); box.append(bitsBox);
  const bits = task.bits.map(b => { const d = el('div', 'bit', b.t); d._b = b; d.onclick = () => use(d); return d; });
  for (let i = bits.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [bits[i], bits[j]] = [bits[j], bits[i]]; }
  bits.forEach(d => bitsBox.append(d));
  const row = el('div', 'row'); box.append(row);
  const go = el('button', 'b go', 'Svar ▸'); row.append(go);
  let first = true;
  function use(d) {
    if (d.classList.contains('used')) return;
    const open = task.parts.find(p => !picked[p.id]);
    if (!open) { say(ctx, '', 'Svaret ditt har tre deler. Trykk på en del for å ta den bort.'); return; }
    picked[open.id] = d; d.classList.add('used'); fills[open.id].textContent = d._b.t; fills[open.id].classList.add('on'); say(ctx, '', '');
  }
  function clear(id) {
    const d = picked[id]; if (!d) return;
    d.classList.remove('used'); delete picked[id]; fills[id].textContent = ''; fills[id].classList.remove('on');
  }
  return new Promise(res => {
    go.onclick = () => {
      if (task.parts.some(p => !picked[p.id])) { say(ctx, 'bad', 'Fyll alle tre delene først.'); return; }
      const bad = task.parts.find(p => picked[p.id]._b.part !== p.id);
      if (bad) {
        first = false;
        const b = picked[bad.id]._b;
        say(ctx, 'bad', b.note ?? `Denne biten passer ikke som «${bad.label.toLowerCase()}». Prøv en annen.`);
        clear(bad.id);
        A.set(solve);
        return;
      }
      go.remove(); say(ctx, 'good', task.done ?? 'Godt svar: påstand, eksempel og forklaring.');
      const answer = task.parts.map(p => picked[p.id]._b.t).join(' ');
      const b = el('button', 'b go', 'Fortsett ▸'); row.append(b);
      b.onclick = () => res({ first, answer });
      A.set(() => b.click());
    };
    const solve = () => {
      for (const p of task.parts) if (picked[p.id] && picked[p.id]._b.part !== p.id) clear(p.id);
      for (const p of task.parts) if (!picked[p.id]) { const d = bits.find(x => x._b.part === p.id && !x.classList.contains('used')); if (d) { picked[p.id] = d; d.classList.add('used'); fills[p.id].textContent = d._b.t; fills[p.id].classList.add('on'); } }
      go.click();
    };
    A.set(solve);
  });
}
