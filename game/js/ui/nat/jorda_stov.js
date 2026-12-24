// Stardust (naturfag 10, akt 1, q2 – Stjernestøv): a star's life in five steps, one button each.
//  1. sky:   gravity pulls a cloud of gas together; it gets hotter for every press;
//  2. tenn:  at about ten million degrees hydrogen fuses to helium – the star lights up;
//  3. liv:   a big star makes heavier elements in shells (helium, carbon and oxygen … iron in the core);
//  4. boom:  the core collapses and the star explodes as a supernova, spreading the elements;
//  5. jord:  a new cloud with the heavy elements makes a new sun and a disk; pressing gathers the dust
//            into planets until the third one is the Earth.
// task = { steps: [{ prompt, button, done }] ×5, elements: [names for the shells], earth }.
// Resolves { first: true } (there is nothing to get wrong; the questions come afterwards).
const CSS = `
.stov svg { width: 100%; max-width: 460px; display: block; margin: 0 auto; border-radius: 10px; background: #070b16; }
.stov .btns { display: flex; justify-content: center; margin-top: 8px; gap: 8px; }
.stov .btns button { font: inherit; font-size: 15px; padding: 8px 16px; background: #f4d26a; color: #1d2433; border: 0; border-radius: 8px; cursor: pointer; }
.stov .btns button:disabled { opacity: .45; cursor: default; }
`;
const style = () => { if (!document.getElementById('stov-css')) { const s = document.createElement('style'); s.id = 'stov-css'; s.textContent = CSS; document.head.append(s); } };
const NS = 'http://www.w3.org/2000/svg';
const svgEl = (tag, attrs = {}, text) => { const e = document.createElementNS(NS, tag); for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v); if (text != null) e.textContent = text; return e; };
const anim = (ms, fn) => new Promise(res => { const t0 = performance.now(); const f = now => { const t = Math.min(1, (now - t0) / ms); fn(t); if (t < 1) requestAnimationFrame(f); else res(); }; requestAnimationFrame(f); });

export function runStov({ task, el, $, action }) {
  style();
  return new Promise(res => {
    const fb = $('feedback'), wrap = el('div', 'stov');
    const svg = svgEl('svg', { viewBox: '0 0 300 190' });
    const C = { x: 150, y: 92 };
    const layer = svgEl('g'), labels = svgEl('g'), meter = svgEl('text', { x: 8, y: 182, fill: '#f4d26a', 'font-size': 11 });
    svg.append(layer, labels, meter);
    const btns = el('div', 'btns'), btn = el('button');
    btns.append(btn); wrap.append(svg, btns); $('options').append(wrap);
    let phase = 0, presses = 0, busy = false;

    // ---- gas: dots scattered around the centre
    const gas = Array.from({ length: 70 }, (_, i) => {
      const a = Math.random() * Math.PI * 2, r = 30 + Math.random() * 100;
      const d = svgEl('circle', { r: 1.6, fill: i % 9 ? '#8aa8d8' : '#d8c8f0', opacity: 0.8 });
      layer.append(d);
      return { a, r, r0: r, d, x: 0, y: 0 };
    });
    const placeGas = () => gas.forEach(g => { g.x = C.x + Math.cos(g.a) * g.r * 1.5; g.y = C.y + Math.sin(g.a) * g.r * 0.8; g.d.setAttribute('cx', g.x); g.d.setAttribute('cy', g.y); });
    placeGas();
    const star = svgEl('circle', { cx: C.x, cy: C.y, r: 0, fill: '#ffe48a' });
    const halo = svgEl('circle', { cx: C.x, cy: C.y, r: 0, fill: '#ffd060', opacity: 0.25 });
    layer.append(halo, star);
    const shells = svgEl('g'); layer.append(shells);

    const step = () => task.steps[phase];
    const show = () => {
      $('text').textContent = step().prompt;
      btn.textContent = step().button; btn.disabled = false;
    };
    const say = t => { fb.className = 'good'; fb.textContent = t; };
    const next = () => { phase++; presses = 0; if (phase < task.steps.length) show(); else finish(); };

    const PRESS = [5, 1, 3, 1, 5];                 // presses per step
    async function press() {
      if (busy) return; busy = true; btn.disabled = true; presses++;
      const need = PRESS[phase];
      if (phase === 0) {                              // gravity: the cloud shrinks and heats up
        const from = gas.map(g => g.r), to = gas.map(g => g.r0 * (1 - 0.17 * presses));
        await anim(500, t => { gas.forEach((g, i) => { g.r = from[i] + (to[i] - from[i]) * t; }); placeGas(); });
        meter.textContent = `Temperatur i midten: ${['10 000', '100 000', '500 000', '2 millioner', '6 millioner'][presses - 1]} °C`;
      } else if (phase === 1) {                       // ignition
        meter.textContent = 'Temperatur i midten: ca. 10 millioner °C – fusjon!';
        await anim(900, t => { star.setAttribute('r', 14 * t); halo.setAttribute('r', 30 * t); gas.forEach(g => g.d.setAttribute('opacity', 0.8 * (1 - t))); });
      } else if (phase === 2) {                       // shells of heavier elements in a big, aging star
        const cols = ['#ff9a5a', '#e8c040', '#b8bcc8'], i = presses - 1;
        await anim(700, t => { star.setAttribute('r', 14 + i * 9 + 9 * t); star.setAttribute('fill', i ? '#ff7a4a' : '#ffd070'); halo.setAttribute('r', 34 + i * 14 + 14 * t); });
        const r = 30 - i * 8;
        shells.append(svgEl('circle', { cx: C.x, cy: C.y, r, fill: cols[i], opacity: 0.85 }));
        labels.append(svgEl('text', { x: C.x + 70, y: 44 + i * 18, fill: cols[i], 'font-size': 11, 'font-weight': 700 }, task.elements[i]));
        meter.textContent = '';
      } else if (phase === 3) {                       // supernova: the elements fly out
        labels.replaceChildren(); shells.replaceChildren();
        const bits = Array.from({ length: 60 }, (_, i) => { const d = svgEl('circle', { cx: C.x, cy: C.y, r: 2, fill: ['#ff9a5a', '#e8c040', '#8ad0f0', '#c8c8d8'][i % 4] }); layer.append(d); return { d, a: i / 60 * Math.PI * 2 + Math.random() * 0.2, s: 0.6 + Math.random() * 0.5 }; });
        await anim(1300, t => {
          star.setAttribute('r', 40 * (1 - t) + 2); star.setAttribute('fill', '#ffffff'); halo.setAttribute('r', 140 * t); halo.setAttribute('opacity', 0.5 * (1 - t));
          bits.forEach(b => { b.d.setAttribute('cx', C.x + Math.cos(b.a) * 160 * t * b.s); b.d.setAttribute('cy', C.y + Math.sin(b.a) * 110 * t * b.s); });
        });
        bits.forEach(b => b.d.remove()); star.setAttribute('r', 0); halo.setAttribute('r', 0); halo.setAttribute('opacity', 0.25);
        gas.forEach(g => { g.a = Math.random() * Math.PI * 2; g.r = g.r0 = 26 + Math.random() * 90; g.d.setAttribute('opacity', 0.9); g.d.setAttribute('fill', ['#8aa8d8', '#ff9a5a', '#e8c040', '#c8c8d8'][Math.floor(Math.random() * 4)]); });
        placeGas();
      } else {                                        // the new solar system: a sun, a disk, planets
        const orbits = [26, 40, 54, 70, 100];
        if (presses === 1) await anim(700, t => { star.setAttribute('r', 10 * t); star.setAttribute('fill', '#ffe48a'); halo.setAttribute('r', 22 * t); });
        const from = gas.map(g => g.r), to = gas.map((g, i) => orbits[i % orbits.length] + (g.r0 - orbits[i % orbits.length]) * (1 - presses / 5));
        await anim(600, t => {
          gas.forEach((g, i) => {
            g.r = from[i] + (to[i] - from[i]) * t;
            if (i < orbits.length) g.d.setAttribute('r', 1.6 + (presses - 1 + t) * 0.5);
            else g.d.setAttribute('opacity', 0.9 * (1 - (presses - 1 + t) / 5));
          });
          placeGas();
        });
        if (presses === 5) {
          gas.forEach((g, i) => { if (i < orbits.length) { g.a = -0.7 + i * 0.9; g.d.setAttribute('r', i === 2 ? 5 : 3.5); g.d.setAttribute('opacity', 1); if (i === 2) g.d.setAttribute('fill', '#4a90d8'); } else g.d.remove(); });
          placeGas();
          for (const o of orbits) layer.insertBefore(svgEl('ellipse', { cx: C.x, cy: C.y, rx: o * 1.5, ry: o * 0.8, fill: 'none', stroke: '#34405a', 'stroke-width': 0.8 }), layer.firstChild);
          const e = gas[2];
          labels.append(svgEl('text', { x: e.x + 8, y: e.y - 6, fill: '#8ac0ff', 'font-size': 12, 'font-weight': 700 }, task.earth));
        }
      }
      busy = false;
      if (presses >= need) { say(step().done); btn.disabled = true; action('Videre ▸', () => { $('actions').replaceChildren(); fb.textContent = ''; next(); }); }
      else btn.disabled = false;
    }
    btn.onclick = press;
    function finish() {
      btns.remove();
      $('text').textContent = task.final;
      action('Fortsett ▸', () => { window.__solve = null; res({ first: true }); });
    }
    show();
    window.__solve = async () => {
      const wait = ms => new Promise(r => setTimeout(r, ms));
      while (phase < task.steps.length) {
        while (!btn.disabled && phase < task.steps.length) { btn.click(); await wait(30); while (busy) await wait(50); }
        await wait(30);
        $('actions').querySelector('button')?.click(); await wait(30);
      }
      await wait(30); $('actions').querySelector('button')?.click();
    };
  });
}
