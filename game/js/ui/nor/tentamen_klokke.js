// Tentamensklokka (norsk 10, akt 4, q3): a small clock in the corner that shows how long the pupil has been
// writing. Only a help – it never stops anyone, and nothing happens when time passes.
//   showClock(since)  – since: a timestamp (ms) kept in the quest state, so the clock survives a reload
//   hideClock()
let timer = null;
export function showClock(since) {
  hideClock();
  const d = document.createElement('div'); d.id = 'n10t-klokke';
  d.style.cssText = 'position:fixed;top:62px;right:14px;z-index:60;background:rgba(29,36,51,.86);color:#fff;font:600 13px system-ui,sans-serif;padding:5px 10px;border-radius:8px;pointer-events:none';
  document.body.append(d);
  const upd = () => { const m = Math.floor((Date.now() - since) / 60000); d.textContent = `🕘 Tentamen: ${m} min brukt · ingen frist`; };
  upd(); timer = setInterval(upd, 15000);
}
export function hideClock() { clearInterval(timer); timer = null; document.getElementById('n10t-klokke')?.remove(); }
