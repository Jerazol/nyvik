// The phone in Act IV (key M). Four apps: the Nyvik-nytt feed, messages, a map with the
// location history the phone has logged, and privacy settings. Everything lives in
// state.phone, so it survives a reload. Quests use post(), message() and the settings.
// KRLE adds a fifth app, «Opptak» (the class podcast «Undringspodden»), shown only in acts with
// `podcast: true` in the registry: phone.record(from, text, title?) saves an interview clip,
// phone.episode(title, text) saves a finished episode (the act's closing text).
const APPS = [
  { id: 'feed', name: 'Nyvik-nytt', icon: '📰' },
  { id: 'msg', name: 'Meldinger', icon: '💬' },
  { id: 'map', name: 'Kart', icon: '🗺️' },
  { id: 'opptak', name: 'Opptak', icon: '🎙️', only: G => G.act?.podcast },
  { id: 'settings', name: 'Innstillinger', icon: '⚙️' },
];
export const SETTINGS = {
  posisjon: { name: 'Del posisjonen min med appene', hint: 'Appene lagrer hvor du er hele dagen.' },
  offentlig: { name: 'Offentlig profil', hint: 'Alle kan se det du legger ut – også folk du ikke kjenner.' },
  geotagg: { name: 'Lagre sted i bildene', hint: 'Bildene dine forteller nøyaktig hvor de ble tatt.' },
};

import { PATHS } from '../world/terrain.js';

// A round profile picture: initials on a colour picked from the name. Anonymous profiles get «?».
const COLORS = ['#c8553d', '#4a7fb5', '#3d8b5a', '#b0822a', '#7a5aa8', '#2a8a8a', '#a8486a'];
const ANON = /sannheten|ukjent/i;
function avatar(el, name) {
  const a = el('span', 'avatar');
  if (ANON.test(name)) { a.textContent = '?'; a.style.background = '#55595f'; return a; }
  const clean = name.replace(/^@/, '').split(/[\s_.,]+/).filter(Boolean);
  a.textContent = ((clean[0]?.[0] ?? '?') + (clean[1]?.[0] ?? '')).toUpperCase();
  let h = 0; for (const c of name) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  a.style.background = COLORS[h % COLORS.length];
  return a;
}

// The location history drawn as a map: roads, the fjord, every place, and the trail in red.
function trailMap(spots, trail) {
  const X = x => ((x + 42) / 84 * 300).toFixed(1), Z = z => ((z + 42) / 90 * 320).toFixed(1);
  const named = Object.values(spots).filter(s => s.label && !s.id.startsWith('glimt'));
  const byLabel = Object.fromEntries(named.map(s => [s.label, s]));
  const pts = trail.map(t => byLabel[t.place]).filter(Boolean);
  const roads = PATHS.map(p => `<polyline points="${p.map(([x, z]) => X(x) + ',' + Z(z)).join(' ')}"/>`).join('');
  const dots = named.map(s => `<circle cx="${X(s.x)}" cy="${Z(s.z)}" r="3"/>`).join('');
  const line = pts.length > 1 ? `<polyline class="tr" points="${pts.map(p => X(p.x) + ',' + Z(p.z)).join(' ')}"/>` : '';
  const pins = pts.map((p, i) => `<g class="pin" style="animation-delay:${i * 0.25}s"><circle cx="${X(p.x)}" cy="${Z(p.z)}" r="7"/><text x="${X(p.x)}" y="${(+Z(p.z) + 3.5).toFixed(1)}">${i + 1}</text></g>`).join('');
  const div = document.createElement('div'); div.className = 'trail-map';
  div.innerHTML = `<svg viewBox="0 0 300 320" xmlns="http://www.w3.org/2000/svg"><rect width="300" height="320" fill="#dfe8d0"/>`
    + `<rect y="${Z(36)}" width="300" height="${320 - Z(36)}" fill="#9cc4d8"/><circle cx="${X(0)}" cy="${Z(0)}" r="14" fill="#c9c4b8"/>`
    + `<g fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round">${roads}</g><g fill="#7a8088">${dots}</g>${line}${pins}</svg>`;
  return div;
}

export function createPhone(G) {
  const { ui, state } = G;
  const { el } = ui;
  const st = state.phone ??= { feed: [], msgs: [], trail: [], settings: { posisjon: true, offentlig: true, geotagg: true }, unread: 0 };
  st.clips ??= []; st.episodes ??= [];
  const apps = APPS.filter(a => !a.only || a.only(G));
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
  for (const a of apps) { const b = el('button'); b.dataset.app = a.id; b.append(el('span', null, a.icon), el('small', null, a.name)); b.onclick = () => show(a.id); nav.append(b); }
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
    title.textContent = apps.find(a => a.id === app).name;
    body.replaceChildren();
    if (app === 'feed') {
      if (!st.feed.length) body.append(el('p', 'phone-empty', 'Ingen innlegg ennå.'));
      for (const p of [...st.feed].reverse()) {
        const c = el('div', 'post' + (p.flag ? ' flag' : ''));
        const h = el('div', 'post-head'); const who = el('b'); who.append(avatar(el, p.from), p.from); h.append(who, el('span', null, p.time)); c.append(h);
        if (p.paper) {                                    // a front page from Nyvik Tidende
          const fp = el('div', 'frontpage');
          fp.append(el('div', 'fp-mast', 'Nyvik Tidende'), el('div', 'fp-kicker', 'Kommentar'), el('div', 'fp-title', p.paper.title), el('div', 'fp-body', p.paper.text));
          c.append(fp);
        } else c.append(el('div', 'post-text', p.text));
        if (p.img?.endsWith('.svg')) { const im = new Image(); im.src = p.img; im.alt = 'Bilde i innlegget'; im.className = 'post-photo'; c.append(im); }
        else if (p.img) c.append(el('div', 'post-img', p.img));
        if (p.map) c.append(trailMap(G.village.spots, p.trailSnap ?? []));
        c.append(el('div', 'post-meta', `♥ ${p.likes ?? 0}   ↻ ${p.shares ?? 0}`));
        body.append(c);
      }
    } else if (app === 'msg') {
      if (!st.msgs.length) body.append(el('p', 'phone-empty', 'Ingen meldinger.'));
      for (const m of [...st.msgs].reverse()) {
        const c = el('div', 'msg'); const h = el('div', 'post-head'); const who = el('b'); who.append(avatar(el, m.from), m.from); h.append(who, el('span', null, m.time));
        c.append(h, el('div', null, m.text)); body.append(c);
      }
    } else if (app === 'map') {
      body.append(el('p', 'phone-hint', st.settings.posisjon ? 'Posisjonslogg: PÅ. Telefonen husker hvor du har vært i dag:' : 'Posisjonslogg: AV. Telefonen lagrer ikke lenger hvor du er.'));
      if (st.trail.length) body.append(trailMap(G.village.spots, st.trail));
      const ul = el('ol', 'trail');
      for (const t of st.trail) ul.append(el('li', null, `${t.time}  ${t.place}`));
      if (!st.trail.length) ul.append(el('li', 'phone-empty', 'Ingen steder lagret.'));
      body.append(ul);
      if (st.trail.length) {
        const del = el('button', 'phone-action', 'Slett posisjonsloggen');
        del.onclick = () => { st.trail = []; G.save(); emit('trail'); render(); };
        body.append(del);
      }
    } else if (app === 'opptak') {
      body.append(el('p', 'phone-hint', 'Undringspodden – Nyvik tenker, tror og tviler'));
      for (const e of [...st.episodes].reverse()) {
        const c = el('div', 'post');
        const h = el('div', 'post-head'); h.append(el('b', null, '🎧 ' + e.title), el('span', null, e.time));
        c.append(h, el('div', 'post-text', e.text)); body.append(c);
      }
      if (!st.clips.length && !st.episodes.length) body.append(el('p', 'phone-empty', 'Ingen opptak ennå.'));
      for (const m of [...st.clips].reverse()) {
        const c = el('div', 'msg'); const h = el('div', 'post-head'); const who = el('b'); who.append(avatar(el, m.from), m.from); h.append(who, el('span', null, m.time));
        if (m.title) c.append(el('small', null, '🎙️ ' + m.title));
        c.append(h, el('div', null, '«' + m.text + '»')); body.append(c);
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
    record(from, text, title) { st.clips.push({ from, text, title, time: now() }); G.save(); ui.toast(`🎙️ Opptak lagret: ${from}`); },
    episode(title, text) { st.episodes.push({ title, text, time: now() }); G.save(); ui.toast(`🎧 Episoden «${title}» er lagret i Opptak`); },
    get clips() { return st.clips; }, get episodes() { return st.episodes; },
    on(fn) { listeners.add(fn); return () => listeners.delete(fn); },
  };
  window.__phone = { solve() { for (const k of Object.keys(st.settings)) st.settings[k] = false; st.trail = []; G.save(); emit('setting'); toggle(false); } };
  return phone;
}
