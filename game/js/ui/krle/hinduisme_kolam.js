// KRLE 10, akt 2: the kolam at the door (a tiny trace minigame, used once). Three steps: the dots are set
// out in a 4 × 4 grid; the pupil traces the big circle by clicking its six waypoints in order (the next one
// pulses); then the pupil clicks each of the four loops round the corner dots, in any order.
// runKolam({ task, el, $, action }) with task = { prompt, wrong, done }. Resolves { first, mistakes }.
// Test hook: window.__solve.
const CSS = `
.kkolam svg { width: 100%; max-width: 420px; display: block; margin: 0 auto; background: #8a6a48; border-radius: 10px; }
.kkolam .wp { cursor: pointer; }
.kkolam .wp.next circle.ring { animation: kpulse 1s infinite; }
@keyframes kpulse { 0%,100% { stroke-opacity: .25 } 50% { stroke-opacity: 1 } }
.kkolam .stepinfo { text-align: center; font-size: 13.5px; margin-top: 6px; color: #4a3a2a; }
`;
const style = () => { if (!document.getElementById('kkolam-css')) { const s = document.createElement('style'); s.id = 'kkolam-css'; s.textContent = CSS; document.head.append(s); } };
const NS = 'http://www.w3.org/2000/svg';
const S = (tag, a = {}) => { const e = document.createElementNS(NS, tag); for (const [k, v] of Object.entries(a)) e.setAttribute(k, v); return e; };

export function runKolam({ task, el, $, action }) {
  style();
  return new Promise(res => {
    $('text').textContent = task.prompt;
    const fb = $('feedback'), wrap = el('div', 'kkolam');
    const svg = S('svg', { viewBox: '0 0 300 300' }), info = el('div', 'stepinfo', '');
    const s = 60, c = 150, R = s * 1.55;
    const ink = S('g', { stroke: '#fbf8f0', 'stroke-width': 5, fill: 'none', 'stroke-linecap': 'round' });
    const dots = S('g', { fill: '#fbf8f0' }), marks = S('g');
    svg.append(ink, dots, marks);
    for (let i = 1; i <= 4; i++) for (let j = 1; j <= 4; j++) dots.append(S('circle', { cx: i * s, cy: j * s, r: 4.5 }));
    // guide: the faint path of the big circle
    const guide = S('circle', { cx: c, cy: c, r: R, stroke: '#fbf8f0', 'stroke-opacity': 0.25, 'stroke-dasharray': '4 6', fill: 'none', 'stroke-width': 2 });
    svg.insertBefore(guide, ink);
    let mistakes = 0, next = 0, loopsLeft = 4;
    const N = 6, wps = [];
    for (let k = 0; k < N; k++) {
      const a = -Math.PI / 2 + k * 2 * Math.PI / N, x = c + Math.cos(a) * R, y = c + Math.sin(a) * R;
      const g = S('g', { class: 'wp' }); g.append(S('circle', { class: 'ring', cx: x, cy: y, r: 11, stroke: '#f8d070', 'stroke-width': 3, fill: 'rgba(255,255,255,.08)' }));
      g.onclick = () => clickWp(k); marks.append(g); wps.push({ g, x, y, a });
    }
    const arc = (a0, a1) => { const x0 = c + Math.cos(a0) * R, y0 = c + Math.sin(a0) * R, x1 = c + Math.cos(a1) * R, y1 = c + Math.sin(a1) * R; return `M${x0} ${y0} A${R} ${R} 0 0 1 ${x1} ${y1}`; };
    const mark = () => wps.forEach((w, i) => w.g.classList.toggle('next', i === next));
    mark(); info.textContent = 'Steg 1 av 2: Den store sirkelen. Klikk punktene rundt, ett etter ett.';
    function clickWp(k) {
      if (next >= N) return;
      if (k !== next) { mistakes++; fb.className = 'bad'; fb.textContent = task.wrong; return; }
      fb.className = ''; fb.textContent = '';
      if (k > 0) ink.append(S('path', { d: arc(wps[k - 1].a, wps[k].a) }));
      wps[k].g.style.opacity = 0.35; next++;
      if (next === N) { ink.append(S('path', { d: arc(wps[N - 1].a, wps[0].a + 2 * Math.PI) })); marks.replaceChildren(); guide.remove(); loops(); } else mark();
    }
    function loops() {
      info.textContent = 'Steg 2 av 2: Klikk de fire hjørnene for å slå en løkke rundt prikkene der.';
      for (const [a, b] of [[1.5, 1.5], [3.5, 1.5], [1.5, 3.5], [3.5, 3.5]]) {
        const g = S('g', { class: 'wp next' });
        g.append(S('circle', { class: 'ring', cx: a * s, cy: b * s, r: s * 0.62, stroke: '#f8d070', 'stroke-width': 3, 'stroke-dasharray': '4 6', fill: 'rgba(255,255,255,.06)' }));
        g.onclick = () => {
          g.remove(); ink.append(S('circle', { cx: a * s, cy: b * s, r: s * 0.62 }));
          if (--loopsLeft === 0) finish();
        };
        marks.append(g);
      }
    }
    function finish() {
      ink.append(S('circle', { cx: c, cy: c, r: s * 2.25, stroke: '#e8a020' }));
      info.textContent = '';
      fb.className = 'good'; fb.textContent = task.done;
      action('Fortsett ▸', () => { window.__solve = null; res({ first: mistakes === 0, mistakes }); });
    }
    wrap.append(svg, info);
    $('options').append(wrap);
    window.__solve = async () => {
      for (let k = 0; k < N; k++) clickWp(k);
      await new Promise(r => setTimeout(r, 30));
      for (const g of [...marks.querySelectorAll('.wp')]) g.onclick();
      await new Promise(r => setTimeout(r, 30));
      $('actions').querySelector('button')?.click();
    };
  });
}
