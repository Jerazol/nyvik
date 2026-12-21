// Keyboard and mouse. While the UI owns the input (dialogs, panels), game keys are ignored
// and key presses are forwarded to the UI handler instead.
export function createInput(canvas) {
  const input = {
    keys: {},
    locked: false,
    look: { dx: 0, dy: 0 },
    move: { x: 0, y: 0, run: false },   // analog movement from the touch joystick
    uiHandler: null,         // function(e) → true if consumed
    gameHandlers: [],        // functions(e) for game keys (E, 1–4, B …)
    blocked: false,          // set while a dialog/panel is open
    clear() { for (const k in this.keys) this.keys[k] = false; },
  };

  addEventListener('keydown', e => {
    if (e.target.tagName === 'TEXTAREA' || e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT') return;
    if (e.code.startsWith('Arrow') || e.code === 'Space') e.preventDefault();
    if (input.blocked) {
      if (e.code === 'Enter' || e.code === 'NumpadEnter') e.preventDefault();
      if (!e.repeat) input.uiHandler?.(e);
      return;
    }
    input.keys[e.code] = true;
    if (!e.repeat) for (const h of input.gameHandlers) h(e);
  });
  addEventListener('keyup', e => { input.keys[e.code] = false; });
  addEventListener('blur', () => input.clear());

  // pointer lock is for mice only; a finger that taps the view must not grab it
  let lastTouch = 0;
  canvas.addEventListener('touchstart', () => { lastTouch = performance.now(); }, { passive: true });
  canvas.addEventListener('click', () => { if (!input.blocked && !input.locked && performance.now() - lastTouch > 800) canvas.requestPointerLock?.(); });
  document.addEventListener('pointerlockchange', () => {
    input.locked = document.pointerLockElement === canvas;
    document.body.classList.toggle('locked', input.locked);
  });
  addEventListener('mousemove', e => {
    if (!input.locked) return;
    input.look.dx += e.movementX; input.look.dy += e.movementY;
  });

  input.block = on => {
    input.blocked = on;
    if (on) { input.clear(); input.move.x = input.move.y = 0; if (input.locked) document.exitPointerLock?.(); }
  };
  return input;
}
