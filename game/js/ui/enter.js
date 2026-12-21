// Lets Enter (or Space) press a mini-game's own «Fortsett» button, like in the dialogues.
// The listener removes itself as soon as the button has left the page.
export function enterPresses(btn) {
  const onKey = e => {
    if (!btn.isConnected) { removeEventListener('keydown', onKey, true); return; }
    if (!['Enter', 'NumpadEnter', 'Space'].includes(e.code) || e.repeat || e.target.tagName === 'TEXTAREA') return;
    if (e.target !== btn && e.target.tagName === 'BUTTON') return;   // a focused button handles its own key
    e.preventDefault(); e.stopPropagation();
    if (!btn.disabled) btn.click();
  };
  addEventListener('keydown', onKey, true);
}
