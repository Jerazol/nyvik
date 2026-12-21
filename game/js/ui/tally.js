// Vote counting at the ting: ballots are shown one at a time and the pupil puts each one
// in the right pile. Ends with a bar chart of the result. Resolves { counts, mistakes }.
import { enterPresses } from './enter.js';
export function countVotes({ el, $, title, candidates, ballots }) {
  return new Promise(res => {
    const box = el('div', 'tally panel');
    box.append(el('div', 'forge-title', title));
    const ballot = el('div', 'ballot');
    const info = el('div', 'tally-info', 'Les stemmeseddelen og legg den i riktig bunke.');
    const btns = el('div', 'tally-btns');
    const counts = candidates.map(() => 0);
    const badges = candidates.map((c, i) => {
      const b = el('button', 'opt');
      b.append(el('span', 'key', String(i + 1)), el('span', null, c), el('span', 'tally-n', '0'));
      b.onclick = () => pick(i);
      btns.append(b);
      return b;
    });
    box.append(ballot, info, btns);
    document.body.append(box);
    let k = 0, mistakes = 0;
    const show = () => { ballot.textContent = ballots[k].text; ballot.style.transform = `rotate(${(Math.random() - 0.5) * 6}deg)`; info.textContent = `Stemmeseddel ${k + 1} av ${ballots.length}`; };
    const pick = i => {
      if (k >= ballots.length) return;
      if (ballots[k].for !== i) { mistakes++; box.classList.add('miss'); setTimeout(() => box.classList.remove('miss'), 250); info.textContent = 'Se en gang til – hva står det på seddelen?'; return; }
      counts[i]++; badges[i].querySelector('.tally-n').textContent = counts[i];
      k++;
      if (k < ballots.length) return show();
      // result chart
      ballot.remove(); btns.remove();
      const max = Math.max(...counts);
      const chart = el('div', 'tally-chart');
      candidates.forEach((c, j) => {
        const row = el('div', 'tally-row'); const bar = el('div', 'tally-bar');
        bar.style.width = (counts[j] / max * 100) + '%'; if (counts[j] === max) bar.classList.add('win');
        row.append(el('span', null, c), bar, el('b', null, String(counts[j]))); chart.append(row);
      });
      info.textContent = 'Opptellingen er ferdig!';
      const ok = el('button', null, 'Fortsett ▸');
      ok.onclick = () => { removeEventListener('keydown', onKey, true); box.remove(); res({ counts, mistakes }); };
      box.append(chart, ok); enterPresses(ok);
    };
    const onKey = e => { const m = e.code.match(/^(?:Digit|Numpad)(\d)$/); if (m && +m[1] <= candidates.length) { e.stopPropagation(); pick(+m[1] - 1); } };
    addEventListener('keydown', onKey, true);
    show();
    window.__tally = { solve: () => { while (k < ballots.length) pick(ballots[k].for); box.querySelector('button:last-child').click(); } };
  });
}
