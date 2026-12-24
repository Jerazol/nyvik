// Ordsmia – nynorsk inflection as smithing (norsk 10. trinn, akt 2 «Smia», docs/norsk-plan.md).
// The stem lies glowing in the fire; the pupil chooses the gender (nouns) and then the ending for each form,
// and the finished form is «hammered» into place. At the end, the forging mini-game from samfunnsfag Act II
// (ui/forge.js, used read-only) hammers out the product of the round – a price sign, a mould.
//   const r = await ui.custom(by, 'ordsmia', ctx => runOrdsmia({ ...ctx, task }));
// task = { prompt, mode: 'noun' | 'verb', slots: [label per form], chips: [endings; '' = no ending],
//          words: [{ show, stem, forms: [ending per slot], gender?: 'm'|'f'|'n', hint }],
//          prefix?: [text before each slot, e.g. ['', '', '', ''] or ['', '', 'har ']],
//          hammer?: { title, strikes } }
// Nouns: the first slot gets the article (ein/ei/eit) once the gender is chosen.
// Resolves { first, mistakes, hits, weak: [show of words with a mistake] }.
// Test hook: window.__solve() picks the right gender and endings and strikes the forge in the glowing zone.
import { style, autoSwitch, say, wait } from './nor_ui.js';

const CSS = `
.smia { display: grid; gap: 10px; }
.smia .fire { display: flex; align-items: center; gap: 14px; background: linear-gradient(#2a201a, #1a1410); border-radius: 12px; padding: 12px 16px; color: #f3e2c8; }
.smia .ember { font: 800 30px system-ui; color: #ffb040; text-shadow: 0 0 12px #ff6a00, 0 0 24px #ff3a00; letter-spacing: .02em; }
.smia .ember.cold { color: #c8c8c8; text-shadow: none; }
.smia .fire .meta { font-size: 13px; color: #d8c0a0; }
.smia .slots { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 8px; }
.smia .slot { background: #fbf8ef; border: 2px dashed #c8b890; border-radius: 10px; padding: 8px 10px; min-height: 52px; color: #2a2a22; }
.smia .slot.cur { border-color: #e07a20; border-style: solid; box-shadow: 0 0 0 3px #ffd8a8; }
.smia .slot.done { border-style: solid; border-color: #4a4a4a; background: linear-gradient(#5a5a5e, #3a3a3e); color: #f4f4f0; animation: smia-hit .35s; }
.smia .slot .lbl { font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: .04em; color: #8a7a5a; }
.smia .slot.done .lbl { color: #c8c8c0; }
.smia .slot .w { font-size: 19px; font-weight: 700; }
.smia .slot .w .end { color: #c8553d; } .smia .slot.done .w .end { color: #ffc070; }
.smia .chips, .smia .genders { display: flex; flex-wrap: wrap; gap: 6px; }
.smia .chips button, .smia .genders button { font: 700 16px system-ui; min-width: 54px; padding: 7px 12px; border-radius: 8px; border: 1px solid #8a6a3a; background: #f4e4c8; color: #2a1a10; cursor: pointer; }
.smia .chips button:hover, .smia .genders button:hover { background: #ffd8a8; }
.smia .genders button.wrong, .smia .chips button.wrong { background: #f4c8c0; }
.smia .pips { font-size: 13px; color: #8a7a5a; }
@keyframes smia-hit { 0% { transform: scale(1.08) rotate(-1deg); } 100% { transform: none; } }
`;
const GENDER = { m: ['ein', 'hankjønn'], f: ['ei', 'hokjønn'], n: ['eit', 'inkjekjønn'] };

export function runOrdsmia(ctx) {
  const { task, el, $ } = ctx;
  style(); style('smia-css', CSS);
  const A = autoSwitch(); window.__solve = A.solve;
  $('text').textContent = task.prompt;
  const noun = task.mode !== 'verb';
  let first = true, mistakes = 0;
  const weak = new Set();
  const wrap = el('div', 'nr smia');
  $('options').append(wrap);
  const miss = (w, text) => { first = false; mistakes++; weak.add(w.show); say(ctx, 'bad', text); };

  async function forgeWord(w, idx) {
    wrap.replaceChildren();
    const fire = el('div', 'fire'), ember = el('div', 'ember', w.show), meta = el('div', 'meta', `Ord ${idx + 1} av ${task.words.length} · i essa`);
    const col = el('div'); col.append(ember, meta); fire.append(col);
    wrap.append(fire);
    let article = '';
    if (noun && w.gender) {
      // 1) the gender
      const g = el('div', 'genders');
      wrap.append(el('div', 'lbl', 'Hvilket kjønn har ordet?'), g);
      await new Promise(res => {
        const btns = Object.entries(GENDER).map(([k, [art, name]]) => {
          const b = el('button', null, `${art} (${name})`);
          b.onclick = () => {
            if (k === w.gender) { article = art; say(ctx, 'good', `${art[0].toUpperCase() + art.slice(1)} ${w.show} – ${name}.`); res(); return; }
            b.classList.add('wrong'); b.disabled = true; miss(w, task.genderHint ?? 'Ikke det kjønnet. Si ordet med «ein», «ei» og «eit» foran – hva høres riktig ut på nynorsk?');
          };
          return b;
        });
        g.append(...btns);
        A.set(() => btns[Object.keys(GENDER).indexOf(w.gender)].click());
      });
      g.previousSibling.remove(); g.remove();
    }
    // 2) the endings, one slot at a time
    const slots = el('div', 'slots'), cells = task.slots.map((label, i) => {
      const c = el('div', 'slot'), word = el('div', 'w');
      const pre = (task.prefix?.[i] ?? '') + (noun && i === 0 && article ? article + ' ' : '');
      word.innerHTML = '';
      word.append(document.createTextNode(pre + w.stem));
      c.append(el('div', 'lbl', label), word); slots.append(c);
      return { c, word, pre };
    });
    const chips = el('div', 'chips');
    wrap.append(slots, el('div', 'lbl', 'Velg endingen – så smir du den på'), chips);
    for (let i = 0; i < task.slots.length; i++) {
      const cell = cells[i]; cell.c.classList.add('cur');
      await new Promise(res => {
        chips.replaceChildren();
        const btns = task.chips.map(e => {
          const b = el('button', null, e === '' ? '–' : '-' + e);
          b.title = e === '' ? 'ingen ending' : 'endingen -' + e;
          b.onclick = () => {
            if (e === w.forms[i]) {
              cell.word.replaceChildren(document.createTextNode(cell.pre + w.stem), Object.assign(el('span', 'end'), { textContent: e }));
              cell.c.classList.remove('cur'); cell.c.classList.add('done'); say(ctx, 'good', `${cell.pre}${w.stem}${e} – smidd!`); res(); return;
            }
            b.classList.add('wrong'); b.disabled = true; miss(w, w.hint ?? 'Ikke den endingen. Prøv igjen!');
          };
          return b;
        });
        chips.append(...btns);
        A.set(() => btns[task.chips.indexOf(w.forms[i])].click());
      });
      await wait(A.on ? 60 : 160);
    }
    ember.classList.add('cold'); meta.textContent = 'Ferdig smidd ✦';
    await new Promise(res => {
      const b = el('button', 'b go', idx + 1 < task.words.length ? 'Neste ord ▸' : 'Ferdig ▸');
      b.onclick = () => { b.remove(); res(); };
      wrap.append(b); A.set(() => b.click());
    });
  }

  return (async () => {
    for (let i = 0; i < task.words.length; i++) await forgeWord(task.words[i], i);
    let hits = 0;
    if (task.hammer) {
      wrap.replaceChildren(el('div', 'card', `${task.hammer.title}: trykk mellomrom eller klikk når hammeren er i det glødende feltet.`));
      const { forgeGame } = await import('../forge.js');
      const auto = A.on;
      const p = forgeGame({ el, $, strikes: task.hammer.strikes ?? 3, title: task.hammer.title });
      if (auto) (async () => {        // the test hook strikes when the marker is in the zone
        for (let n = 0; n < 400 && window.__forge; n++) {
          const [a, b] = window.__forge.zone(), x = window.__forge.pos();
          if (x > a + 0.02 && x < b - 0.02) { window.__forge.strike(); await wait(260); } else await wait(16);
          if (!document.querySelector('.forge')) break;
        }
      })();
      hits = await p;
    }
    say(ctx, 'good', task.done ?? 'Alt er smidd!');
    return { first, mistakes, hits, weak: [...weak] };
  })();
}
