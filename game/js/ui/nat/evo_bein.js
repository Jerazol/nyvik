// Homologous forelimbs (naturfag 10, akt 3, q1): four forelimb skeletons side by side – a human arm,
// a bat wing, a whale flipper and a bird wing. Pick a colour (upper arm, forearm, wrist, hand and
// fingers) and click the bones that belong to it, in all four. A wrong click is explained, never
// coloured. When every bone is coloured, the shared pattern shows.
// task = { prompt, animals, uses, parts, wrong, pickFirst, done }. Resolves { first }.
const CSS = `
.bein svg { width: 100%; display: block; background: #f3efe4; border-radius: 10px; }
.bein .bone { cursor: pointer; }
.bein .bone:hover .in { stroke: #fff6d8; }
.bein .pal { display: flex; gap: 6px; flex-wrap: wrap; margin: 8px 0 2px; }
.bein .pal button { font: inherit; font-size: 13.5px; padding: 5px 10px; border: 2px solid transparent; border-radius: 8px; cursor: pointer; color: #1d1d18; }
.bein .pal button.on { border-color: #1d2433; box-shadow: 0 0 0 2px #fff inset; }
.bein .pal .n { font-size: 11.5px; opacity: .75; margin-left: 4px; }
`;
const style = () => { if (!document.getElementById('bein-css')) { const s = document.createElement('style'); s.id = 'bein-css'; s.textContent = CSS; document.head.append(s); } };
const NS = 'http://www.w3.org/2000/svg';
const svgEl = (tag, attrs = {}, text) => { const e = document.createElementNS(NS, tag); for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v); if (text != null) e.textContent = text; return e; };

export const COLOURS = { overarm: '#d8574a', underarm: '#4a7ad0', handrot: '#e0b020', fingrar: '#4aa05a' };
const ORDER = ['overarm', 'underarm', 'handrot', 'fingrar'];

// bones per limb in a 150 × 150 panel: [part, points (polyline), width]
const fan = (x, y, ends, w, joints = 2) => ends.map(([ex, ey]) => {
  const pts = []; for (let i = 0; i <= joints; i++) pts.push([x + (ex - x) * i / joints, y + (ey - y) * i / joints]);
  return ['fingrar', pts, w];
});
const dots = (pts, r) => pts.map(p => ['handrot', [p, p], r]);
export const LIMBS = {
  menneske: [
    ['overarm', [[75, 8], [75, 58]], 9],
    ['underarm', [[69, 64], [64, 104]], 5.5], ['underarm', [[80, 64], [82, 104]], 5.5],
    ...dots([[64, 111], [72, 112], [80, 111], [68, 118], [77, 118]], 3.6),
    ...fan(73, 122, [[54, 140], [64, 146], [73, 148], [82, 146], [91, 138]], 3, 2),
  ],
  flaggermus: [
    ['overarm', [[100, 10], [84, 40]], 7],
    ['underarm', [[80, 45], [44, 78]], 5], ['underarm', [[84, 49], [62, 66]], 2.6],
    ...dots([[40, 82], [46, 85]], 3.2),
    ...fan(40, 86, [[4, 104], [10, 140], [34, 146], [62, 138]], 2, 3), ['fingrar', [[44, 84], [52, 76]], 2.6],
  ],
  hval: [
    ['overarm', [[75, 8], [75, 34]], 14],
    ['underarm', [[67, 42], [65, 66]], 10], ['underarm', [[84, 42], [86, 66]], 10],
    ...dots([[62, 75], [71, 76], [80, 76], [89, 75], [66, 84], [76, 85], [86, 84]], 4),
    ...fan(76, 92, [[52, 128], [64, 146], [76, 148], [88, 144], [98, 122]], 4, 5),
  ],
  fugl: [
    ['overarm', [[104, 10], [82, 42]], 8],
    ['underarm', [[78, 46], [46, 82]], 4], ['underarm', [[82, 50], [52, 86]], 5],
    ...dots([[44, 90], [50, 92]], 3.6),
    ['fingrar', [[46, 96], [26, 118], [8, 134]], 4.5], ['fingrar', [[50, 96], [36, 116]], 3], ['fingrar', [[42, 92], [34, 98]], 2.6],
  ],
};
// the outline of the wing membrane / flipper / feathers behind the bones, for recognition
const SKIN = {
  flaggermus: 'M100 10 L4 104 L10 140 L34 146 L62 138 L76 116 L96 92 Z',
  hval: 'M75 4 C58 40 44 90 54 132 C62 152 92 152 100 124 C108 90 92 40 75 4 Z',
  fugl: 'M104 10 C70 30 30 80 6 136 C30 140 60 132 80 100 C90 76 100 40 104 10 Z',
};

export function runBein({ task, el, $, action }) {
  style();
  return new Promise(res => {
    $('text').textContent = task.prompt;
    const fb = $('feedback'), wrap = el('div', 'bein');
    const svg = svgEl('svg', { viewBox: '0 0 600 172' });
    const bones = [];
    let pick = null, mistakes = 0;
    Object.entries(LIMBS).forEach(([animal, list], i) => {
      const g = svgEl('g', { transform: `translate(${i * 150},0)` });
      if (i) g.append(svgEl('line', { x1: 0, y1: 6, x2: 0, y2: 166, stroke: '#d8d0bc', 'stroke-width': 1 }));
      if (SKIN[animal]) g.append(svgEl('path', { d: SKIN[animal], fill: '#d8c8b0', opacity: 0.55 }));
      for (const [part, pts, w] of list) {
        const b = svgEl('g', { class: 'bone' });
        const isDot = pts[0] === pts[1];
        const mk = (cls, stroke, width) => isDot
          ? svgEl('circle', { class: cls, cx: pts[0][0], cy: pts[0][1], r: width / 2, fill: stroke, stroke: '#3a3428', 'stroke-width': cls === 'in' ? 1 : 0 })
          : svgEl('polyline', { class: cls, points: pts.map(p => p.join(',')).join(' '), fill: 'none', stroke, 'stroke-width': width, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
        const out = isDot ? null : mk('out', '#3a3428', w + 2.4), inn = mk('in', '#f4ecd8', isDot ? w * 2 : w);
        const hit = isDot ? svgEl('circle', { cx: pts[0][0], cy: pts[0][1], r: Math.max(6, w), fill: 'transparent' })
          : svgEl('polyline', { points: pts.map(p => p.join(',')).join(' '), fill: 'none', stroke: 'transparent', 'stroke-width': Math.max(12, w + 6) });
        if (out) b.append(out); b.append(inn, hit);
        const bone = { part, animal, inn, done: false };
        b.onclick = () => colour(bone);
        g.append(b); bones.push(bone);
      }
      g.append(svgEl('text', { x: 75, y: 164, 'text-anchor': 'middle', 'font-size': 12.5, 'font-weight': 700, fill: '#2a2a22' }, task.animals[animal]),
        svgEl('text', { x: 140, y: 18, 'text-anchor': 'end', 'font-size': 10.5, fill: '#6a6250', 'font-style': 'italic' }, task.uses[animal]));
      svg.append(g);
    });
    const pal = el('div', 'pal'), counts = {};
    const btns = ORDER.map(part => {
      const b = el('button'); b.style.background = COLOURS[part];
      b.append(task.parts[part]); const n = el('span', 'n'); b.append(n); counts[part] = n;
      b.onclick = () => { pick = part; btns.forEach(x => x.classList.toggle('on', x === b)); fb.textContent = ''; };
      pal.append(b); return b;
    });
    const upd = () => { for (const p of ORDER) { const all = bones.filter(b => b.part === p); counts[p].textContent = `${all.filter(b => b.done).length}/${all.length}`; } };
    function colour(bone) {
      if (bone.done) return;
      if (!pick) { fb.className = 'bad'; fb.textContent = task.pickFirst; return; }
      if (bone.part !== pick) { mistakes++; fb.className = 'bad'; fb.textContent = task.wrong.replace('{part}', task.parts[pick].toLowerCase()); return; }
      bone.done = true; bone.inn.setAttribute(bone.inn.tagName === 'circle' ? 'fill' : 'stroke', COLOURS[bone.part]);
      fb.className = ''; fb.textContent = ''; upd();
      if (bones.every(b => b.done)) finish();
    }
    function finish() {
      pal.replaceChildren(...ORDER.map(p => { const s = el('span'); s.style.cssText = `background:${COLOURS[p]};padding:3px 8px;border-radius:6px;font-size:13px`; s.textContent = task.parts[p]; return s; }));
      fb.className = 'good'; fb.textContent = task.done;
      action('Fortsett ▸', () => { window.__solve = null; res({ first: mistakes === 0 }); });
    }
    upd();
    wrap.append(svg, pal);
    $('options').append(wrap);
    window.__solve = async () => {
      for (const p of ORDER) { btns[ORDER.indexOf(p)].click(); for (const b of bones.filter(x => x.part === p)) colour(b); }
      await new Promise(r => setTimeout(r, 30));
      $('actions').querySelector('button')?.click();
    };
  });
}
