// Touch controls for phones, tablets and touch-screen Chromebooks. Loaded only on demand:
// when the device's main pointer is a finger, or on the first touch on the game view.
//  - left thumb: a joystick (up/down walks, left/right turns, pushed all the way runs)
//  - drag anywhere else on the view: look around
//  - the round hand button (and the prompt itself): talk / use, like E
// Everything else (dialogues, Begrepsboka, phone, roles) is already made of buttons.
const LOOK = 1.9;          // drag sensitivity, relative to a mouse
const RADIUS = 52;         // how far (px) the stick can move from the centre

export function enableTouch(G) {
  if (G.touch) return;
  const { input, ui } = G;
  document.body.classList.add('touch');
  const el = (tag, cls, html) => { const e = document.createElement(tag); e.className = cls; if (html) e.innerHTML = html; return e; };

  // ---------------------------------------------------------------- joystick
  const base = el('div', 'tstick'), knob = el('div', 'tknob');
  base.append(knob);
  const act = el('button', 'tact', '<span>✋</span><small>Snakk / bruk</small>');
  act.setAttribute('aria-label', 'Snakk / bruk');
  document.getElementById('hud').append(base, act);

  let stick = null, look = null;            // active touches: { id, x, y }
  const home = () => { base.style.left = base.style.top = ''; base.classList.remove('on'); knob.style.transform = ''; };
  const setStick = (dx, dy) => {
    const d = Math.hypot(dx, dy), k = d > RADIUS ? RADIUS / d : 1;
    knob.style.transform = `translate(${dx * k}px, ${dy * k}px)`;
    const m = Math.min(1, d / RADIUS);
    // a small dead zone so a resting thumb does not creep
    const dz = v => (Math.abs(v) < 0.18 ? 0 : v);
    input.move.x = dz(dx * k / RADIUS); input.move.y = dz(-dy * k / RADIUS);
    input.move.run = m > 0.95;
  };
  const stopStick = () => { stick = null; input.move.x = input.move.y = 0; input.move.run = false; home(); };

  const canvas = document.getElementById('c');
  const inStickZone = (x, y) => x < innerWidth * 0.45 && y > innerHeight * 0.4;
  canvas.addEventListener('touchstart', e => {
    if (input.blocked) return;
    for (const t of e.changedTouches) {
      if (!stick && inStickZone(t.clientX, t.clientY)) {
        // the joystick jumps to where the thumb lands
        stick = { id: t.identifier, x: t.clientX, y: t.clientY };
        base.style.left = t.clientX + 'px'; base.style.top = t.clientY + 'px'; base.classList.add('on');
        setStick(0, 0);
      } else if (!look) look = { id: t.identifier, x: t.clientX, y: t.clientY };
    }
    e.preventDefault();
  }, { passive: false });
  base.addEventListener('touchstart', e => {   // the resting stick can also be grabbed directly
    if (input.blocked || stick) return;
    const t = e.changedTouches[0], r = base.getBoundingClientRect();
    stick = { id: t.identifier, x: r.left + r.width / 2, y: r.top + r.height / 2 };
    setStick(t.clientX - stick.x, t.clientY - stick.y);
    e.preventDefault();
  }, { passive: false });
  addEventListener('touchmove', e => {
    for (const t of e.changedTouches) {
      if (stick && t.identifier === stick.id) setStick(t.clientX - stick.x, t.clientY - stick.y);
      else if (look && t.identifier === look.id) {
        input.look.dx += (t.clientX - look.x) * LOOK; input.look.dy += (t.clientY - look.y) * LOOK;
        look.x = t.clientX; look.y = t.clientY;
      }
    }
  }, { passive: true });
  const end = e => {
    for (const t of e.changedTouches) {
      if (stick && t.identifier === stick.id) stopStick();
      if (look && t.identifier === look.id) look = null;
    }
  };
  addEventListener('touchend', end); addEventListener('touchcancel', end);

  // ---------------------------------------------------------------- talk / use
  const use = e => { e.preventDefault(); if (!input.blocked) G.interact(); };
  act.addEventListener('click', use);
  const prompt = document.getElementById('prompt');
  prompt.addEventListener('click', use);

  // a dialogue opening mid-walk must not leave the player running
  const block = input.block;
  // …and while a dialogue, the book or a menu is open, the stick and the hand button are hidden: they do
  // nothing then, and the hand button sits right under «Fortsett».
  input.block = on => { block(on); document.body.classList.toggle('tblocked', on); if (on) { stopStick(); look = null; } };

  // the hand button lights up when there is something to talk to or use
  new MutationObserver(() => act.classList.toggle('ready', !prompt.hidden))
    .observe(prompt, { attributes: true, attributeFilter: ['hidden'] });

  // ---------------------------------------------------------------- on-screen keyboard
  // On a phone the keyboard covers the bottom of the page without making it smaller (iOS), and the
  // browser may scroll the page to show the text field. Keep the dialogue (and its «Send») inside the
  // part of the screen that is still visible.
  const vv = window.visualViewport;
  if (vv) {
    const dlg = document.getElementById('dialog');
    const fit = () => {
      const hidden = innerHeight - (vv.offsetTop + vv.height);       // px of the page under the keyboard
      if (hidden > 60) { dlg.style.bottom = `${hidden + 8}px`; dlg.style.maxHeight = `${vv.height - 16}px`; }
      else { dlg.style.bottom = dlg.style.maxHeight = ''; }
      if (scrollY || document.documentElement.scrollTop) scrollTo(0, 0);  // the page itself never needs to scroll
    };
    vv.addEventListener('resize', fit); vv.addEventListener('scroll', fit);
    G.fitKeyboard = fit;
  }

  // ---------------------------------------------------------------- full screen
  const root = document.documentElement;
  if (root.requestFullscreen) {
    const fs = el('button', 'panel tfull', '⛶');
    fs.title = 'Fullskjerm';
    fs.onclick = () => (document.fullscreenElement ? document.exitFullscreen() : root.requestFullscreen({ navigationUI: 'hide' }).then(() => screen.orientation?.lock?.('landscape').catch(() => {})).catch(() => {}));
    document.getElementById('hudright').append(fs);
  }

  document.getElementById('help').innerHTML = 'Venstre tommel: gå og snu · Dra med fingeren: se rundt<br>✋ snakk / bruk · 📖 begrepsboka · 🎥 første/tredje person';
  G.touch = true;
}
