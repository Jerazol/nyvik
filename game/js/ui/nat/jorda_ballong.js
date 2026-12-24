// The balloon universe for the experiment bench (naturfag 10, akt 1, q1 – Stjernekvelden).
// Dots drawn on a balloon are galaxies; the red dot is «us». Blowing the balloon up to twice its size
// moves every dot away from every other – and a dot that was twice as far away moves twice as far
// (Hubble's law). Used as runForsok({ …, models: MODELS, scenes: SCENES }) with task.model 'ballong'.
const NS = 'http://www.w3.org/2000/svg';
const svgEl = (tag, attrs = {}, text) => { const e = document.createElementNS(NS, tag); for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v); if (text != null) e.textContent = text; return e; };

// how much farther away (mm) a dot ends up when the balloon is blown up to twice its size
export const MODELS = { ballong: { scene: 'ballong', f: d => d } };

export const SCENES = {
  ballong(svg, R) {
    const xs = R.values, C = { x: 150, y: 104 }, r0 = 38, mm = 0.62;      // px per mm on the small balloon
    svg.append(svgEl('rect', { width: 300, height: 190, fill: '#0e1626' }));
    for (let i = 0; i < 26; i++) svg.append(svgEl('circle', { cx: (i * 73) % 300, cy: (i * 41) % 190, r: 0.8, fill: '#fff', opacity: 0.5 }));
    const knot = svgEl('path', { fill: '#a82a2a' }), balloon = svgEl('circle', { fill: '#d84a4a', stroke: '#f08a7a', 'stroke-width': 1.5 });
    const shine = svgEl('ellipse', { fill: '#fff', opacity: 0.18 });
    const ruler = svgEl('line', { stroke: '#f4d26a', 'stroke-width': 2, 'stroke-dasharray': '4 3' });
    const rulerText = svgEl('text', { fill: '#f4d26a', 'font-size': 11, 'font-weight': 700, 'text-anchor': 'middle' });
    svg.append(knot, balloon, shine, ruler, rulerText);
    // the home dot and one dot per distance, along a gentle curve to the right of it
    const home = { x: -16, y: 8 }, dirs = xs.map((d, i) => { const a = -0.55 + i * 0.28; return { d, dx: Math.cos(a), dy: Math.sin(a) }; });
    const homeDot = svgEl('circle', { r: 3.4, fill: '#ffe08a', stroke: '#fff', 'stroke-width': 1 });
    const dots = dirs.map(() => svgEl('circle', { r: 2.6, fill: '#1a1a2a' }));
    svg.append(...dots, homeDot);
    let sel = xs[0], k = 1;
    const draw = () => {
      const r = r0 * k;
      balloon.setAttribute('cx', C.x); balloon.setAttribute('cy', C.y); balloon.setAttribute('r', r);
      shine.setAttribute('cx', C.x - r * 0.35); shine.setAttribute('cy', C.y - r * 0.4); shine.setAttribute('rx', r * 0.3); shine.setAttribute('ry', r * 0.18);
      knot.setAttribute('d', `M${C.x - 5} ${C.y + r + 6} L${C.x + 5} ${C.y + r + 6} L${C.x} ${C.y + r - 1} Z`);
      const hx = C.x + home.x * k, hy = C.y + home.y * k;
      homeDot.setAttribute('cx', hx); homeDot.setAttribute('cy', hy);
      dirs.forEach((o, i) => {
        const x = hx + o.dx * o.d * mm * k, y = hy + o.dy * o.d * mm * k, on = o.d === sel;
        dots[i].setAttribute('cx', x); dots[i].setAttribute('cy', y); dots[i].setAttribute('fill', on ? '#ffffff' : '#2a1a2a');
        dots[i].setAttribute('r', on ? 3.4 : 2.6);
        if (on) {
          ruler.setAttribute('x1', hx); ruler.setAttribute('y1', hy); ruler.setAttribute('x2', x); ruler.setAttribute('y2', y);
          rulerText.setAttribute('x', (hx + x) / 2); rulerText.setAttribute('y', Math.min(hy, y) - 6);
          rulerText.textContent = `${Math.round(o.d * k)} mm`;
        }
      });
    };
    draw();
    return {
      counter: { y: 20 },
      set(d) { sel = d; k = 1; draw(); },
      start() { k = 1; draw(); },
      tick(t) { k = 1 + t; draw(); },
    };
  },
};
