// Norsk 10. trinn, akt 1, Q2 – Vis, ikke fortell. Mark three «show» sentences in «Kassane» with Tiril,
// then rewrite two «tell» sentences for Kaja in Skriveverkstedet.
import C from '../../../../content/nor10/overflaten/q2_vis.js';
import TEXT from '../../../../content/nor/tekster/nor10_overflaten_kassane.js';
import { inRoom, inside, door, doorWants, doorLabel, viaDoor, restore, run, write } from './rom.js';

const IN = ['tiril', 'kaja'];
const setup = (G, room) => {
  inside(G, { tiril: [...room.at.pult1, -1.0, -0.7], kaja: [...room.at.pult3, -1.0, 0.7] });
  room.board('Vis, ikke fortell', '«Hun var nervøs» → hva gjør hun?');
};

export default {
  async start(G, s) {
    if (s.step === 'start') s.step = 'tiril';
    restore(G, s, IN, setup);
  },
  wants: (G, id, s) => doorWants(G, id, s, IN),
  label: doorLabel,
  async interact(G, id, s) {
    const { ui, state } = G;
    if (await door(G, id, s, { inSteps: IN, setup })) return true;
    if (s.step === 'tiril' && id === 'kaja') { await ui.say(['kaja', 'Tiril har noko å vise deg først.']); return true; }
    if (s.step === 'tiril' && id === 'tiril') {
      await ui.lines(C.tiril);
      const r = await run(G, 'tiril', 'leser', { text: TEXT, mode: 'les', ...C.mark });
      G.bonus((r.right?.vis ?? 0) >= 3 ? 10 : 5, 'Vis-setningene');
      ui.unlock('vis');
      await ui.ask(C.q_vis, 'vis');
      await ui.lines(C.tirilDone);
      s.step = 'kaja';
      return true;
    }
    if (s.step === 'kaja' && id === 'tiril') { await ui.say(C.tirilWaiting); return true; }
    if (s.step === 'kaja' && id === 'kaja') {
      await ui.lines(C.kaja);
      const r = await write(G, 'kaja', 'vis', 'Vis, ikke fortell: to setninger skrevet om', C.verksted);
      const low = r.text.toLowerCase();
      if (C.tellWords.some(w => low.includes(w))) await ui.say(C.tellHint);
      G.bonus(r.allOk ? 12 : 6, 'Vis-setningene dine');
      await ui.ask(C.q_hvaviser, 'vis');
      G.rooms.skuleavisa && inRoom(G) && G.rooms.skuleavisa.place('sander', ...G.rooms.skuleavisa.at.dor, 0, 0);
      await ui.lines(C.outro);
      state.choices.vis = C.choiceText;
      s.step = 'done';
      G.complete();
      return true;
    }
    return false;
  },
  objective: (G, s) => C.obj['step_' + s.step] ?? '',
  target: (G, s) => viaDoor(G, s, IN, IN.includes(s.step) ? s.step : null),
  markers(G, s) { const t = this.target(G, s); return t ? [t] : []; },
};
