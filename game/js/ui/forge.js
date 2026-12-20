// Forging minigame: strike when the marker is inside the glowing zone.
// Loaded only when the player actually forges.
export function forgeGame({ el, $, strikes = 5, title = 'Smi spikeren', who = null }) {
  return new Promise(res => {
    const box = el('div', 'forge');
    box.append(el('div', 'forge-title', title));
    const bar = el('div', 'forge-bar'), zone = el('div', 'forge-zone'), mark = el('div', 'forge-mark');
    bar.append(zone, mark);
    const pips = el('div', 'forge-pips');
    const info = el('div', 'forge-info', 'Trykk mellomrom (eller klikk) når hammeren er i det glødende feltet.');
    box.append(bar, pips, info);
    document.body.append(box);

    let t = 0, hits = 0, done = 0, raf, last = performance.now(), flash = 0;
    const zoneW = 0.22;
    let zoneX = 0.39;
    zone.style.left = zoneX * 100 + '%'; zone.style.width = zoneW * 100 + '%';
    const pos = () => (Math.sin(t * (2.2 + done * 0.35)) + 1) / 2;
    const frame = now => {
      const dt = Math.min(0.05, (now - last) / 1000); last = now; t += dt;
      mark.style.left = `calc(${pos() * 100}% - 3px)`;
      if (flash > 0) { flash -= dt; if (flash <= 0) box.classList.remove('hit', 'miss'); }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    const strike = () => {
      if (done >= strikes) return;
      const p = pos(), ok = p >= zoneX && p <= zoneX + zoneW;
      done++; if (ok) hits++;
      pips.append(el('span', ok ? 'pip ok' : 'pip', ok ? '✦' : '·'));
      box.classList.add(ok ? 'hit' : 'miss'); flash = 0.15;
      zoneX = 0.15 + Math.random() * 0.6; zone.style.left = zoneX * 100 + '%';
      if (done >= strikes) {
        info.textContent = who ? `${who} – ${hits} av ${strikes} perfekte slag!` : `${hits} av ${strikes} perfekte slag!`;
        setTimeout(() => { cancelAnimationFrame(raf); removeEventListener('keydown', onKey, true); box.remove(); res(hits); }, 1200);
      }
    };
    const onKey = e => { if (e.code === 'Space' || e.code === 'Enter') { e.preventDefault(); e.stopPropagation(); if (!e.repeat) strike(); } };
    addEventListener('keydown', onKey, true);
    box.onclick = strike;
    window.__forge = { pos, zone: () => [zoneX, zoneX + zoneW], strike };
  });
}
