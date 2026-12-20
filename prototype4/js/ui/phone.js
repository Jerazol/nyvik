// The phone in Act IV (key M). Four apps: the Nyvik-nytt feed, messages, a map with the
// location history the phone has logged, and privacy settings. Everything lives in
// state.phone, so it survives a reload. Quests use post(), message() and the settings.
const APPS = [
  { id: 'feed', name: 'Nyvik-nytt', icon: '📰' },
  { id: 'msg', name: 'Meldinger', icon: '💬' },
  { id: 'map', name: 'Kart', icon: '🗺️' },
  { id: 'settings', name: 'Innstillinger', icon: '⚙️' },
];
export const SETTINGS = {
  posisjon: { name: 'Del posisjonen min med appene', hint: 'Appene lagrer hvor du er hele dagen.' },
  offentlig: { name: 'Offentlig profil', hint: 'Alle kan se det du legger ut – også folk du ikke kjenner.' },
  geotagg: { name: 'Lagre sted i bildene', hint: 'Bildene dine forteller nøyaktig hvor de ble tatt.' },
};

export function createPhone(G) {
  const { ui, state } = G;
  const { el } = ui;
  const st = state.phone ??= { feed: [], msgs: [], trail: [], settings: { posisjon: true, offentlig: true, geotagg: true }, unread: 0 };
  let app = 'feed', isOpen = false, clock = st.clock ?? 14 * 60;
  const listeners = new Set();

  // HUD button with an unread badge
  const btn = el('button', 'phone-btn panel');
  btn.append(el('span', null, '📱'), el('kbd', null, 'M'));
  const badge = el('span', 'phone-badge'); btn.append(badge);
  btn.onclick = () => toggle();
  document.body.append(btn);

  const box = el('div', 'phone'); box.hidden = true;
  const top = el('div', 'phone-top'); const timeEl = el('span'); top.append(timeEl, el('span', null, '▂▄▆ 🔋'));
  const title = el('div', 'phone-title');
  const body = el('div', 'phone-body');
  const nav = el('div', 'phone-nav');
  for (const a of APPS) { const b = el('button'); b.dataset.app = a.id; b.append(el('span', null, a.icon), el('small', null, a.name)); b.onclick = () => show(a.id); nav.append(b); }
  const close = el('button', 'phone-close', '✕'); close.onclick = () => toggle(false);
  box.append(top, close, title, body, nav);
  document.body.append(box);

  const fmt = m => `${String(Math.floor(m / 60) % 24).padStart(2, '0')}:${String(Math.floor(m) % 60).padStart(2, '0')}`;
  const now = () => fmt(clock);

  function render() {
    timeEl.textContent = now();
    badge.textContent = st.unread || ''; badge.hidden = !st.unread;
    if (!isOpen) return;
    for (const b of nav.children) b.classList.toggle('on', b.dataset.app === app);
    title.textContent = APPS.find(a => a.id === app).name;
    body.replaceChildren();
    if (app === 'feed') {
      if (!st.feed.length) body.append(el('p', 'phone-empty', 'Ingen innlegg ennå.'));
      for (const p of [...st.feed].reverse()) {
        const c = el('div', 'post' + (p.flag ? ' flag' : ''));
        const h = el('div', 'post-head'); h.append(el('b', null, p.from), el('span', null, p.time)); c.append(h);
        c.append(el('div', 'post-text', p.text));
        if (p.img) c.append(el('div', 'post-img', p.img));
        c.append(el('div', 'post-meta', `♥ ${p.likes ?? 0}   ↻ ${p.shares ?? 0}`));
        body.append(c);
      }
    } else if (app === 'msg') {
      if (!st.msgs.length) body.append(el('p', 'phone-empty', 'Ingen meldinger.'));
      for (const m of [...st.msgs].reverse()) {
        const c = el('div', 'msg'); const h = el('div', 'post-head'); h.append(el('b', null, m.from), el('span', null, m.time));
        c.append(h, el('div', null, m.text)); body.append(c);
      }
    } else if (app === 'map') {
      body.append(el('p', 'phone-hint', st.settings.posisjon ? 'Posisjonslogg: PÅ. Telefonen husker hvor du har vært i dag:' : 'Posisjonslogg: AV. Telefonen lagrer ikke lenger hvor du er.'));
      const ul = el('ol', 'trail');
      for (const t of st.trail) ul.append(el('li', null, `${t.time}  ${t.place}`));
      if (!st.trail.length) ul.append(el('li', 'phone-empty', 'Ingen steder lagret.'));
      body.append(ul);
      if (st.trail.length) {
        const del = el('button', 'phone-action', 'Slett posisjonsloggen');
        del.onclick = () => { st.trail = []; G.save(); emit('trail'); render(); };
        body.append(del);
      }
    } else if (app === 'settings') {
      body.append(el('p', 'phone-hint', 'Personvern'));
      for (const [k, s] of Object.entries(SETTINGS)) {
        const row = el('label', 'setting');
        const cb = el('input'); cb.type = 'checkbox'; cb.checked = st.settings[k];
        cb.onchange = () => { st.settings[k] = cb.checked; G.save(); emit('setting', k); };
        const txt = el('div'); txt.append(el('b', null, s.name), el('small', null, s.hint));
        row.append(txt, cb); body.append(row);
      }
    }
  }
  function show(a) { app = a; if (a === 'feed' || a === 'msg') st.unread = 0; render(); }

  function toggle(on = !isOpen) {
    if (on && (ui.isOpen() || G.busy())) return;
    isOpen = on; box.hidden = !on;
    document.body.classList.toggle('phone-open', on);
    G.input.block(on);
    G.input.uiHandler = on ? (e => { if (e.code === 'KeyM' || e.code === 'Escape') toggle(false); }) : null;
    if (on) { if (app === 'feed' || app === 'msg') st.unread = 0; } else emit('close');
    render();
  }
  const emit = (kind, data) => { for (const f of listeners) f(kind, data); };

  function notify(text) { st.unread++; ui.toast('📱 ' + text); render(); }

  // location history: the phone notes each named place the player passes (if sharing is on)
  let lastPlace = null;
  setInterval(() => {
    clock += 0.2; st.clock = clock; timeEl.textContent = now();
    if (!st.settings.posisjon || state.interior) return;
    const p = G.player?.pos; if (!p) return;
    for (const sp of Object.values(G.village.spots)) {
      if (!sp.label || Math.hypot(sp.x - p.x, sp.z - p.z) > 5) continue;
      if (sp.label !== lastPlace) { lastPlace = sp.label; st.trail.push({ time: now(), place: sp.label }); if (st.trail.length > 30) st.trail.shift(); }
      break;
    }
  }, 1000);

  render();
  const phone = {
    toggle, open: a => { show(a); toggle(true); }, close: () => toggle(false),
    get isOpen() { return isOpen; }, get settings() { return st.settings; }, get trail() { return st.trail; },
    now,
    post(p) { st.feed.push({ time: now(), likes: 0, shares: 0, ...p }); G.save(); notify(`Nytt innlegg fra ${p.from}`); },
    message(from, text) { st.msgs.push({ from, text, time: now() }); G.save(); notify(`Melding fra ${from}`); },
    on(fn) { listeners.add(fn); return () => listeners.delete(fn); },
  };
  window.__phone = { solve() { for (const k of Object.keys(st.settings)) st.settings[k] = false; st.trail = []; G.save(); emit('setting'); toggle(false); } };
  return phone;
}
