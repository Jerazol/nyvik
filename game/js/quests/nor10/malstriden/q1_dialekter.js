// Norsk 10. trinn, akt 3, Q1 – Dialektjakten. The Skuleavisa crew outside the school; the pupil listens to six
// people around town (one dialect line each, content lang: 'dialekt'), places them on Ánde's dialect map
// (ui/nor/malstriden_kart.js) with two features each, and answers a rude comment about dialects in
// Skriveverkstedet (kept in Skrivemappa).
import C from '../../../../content/nor10/malstriden/q1_dialekter.js';
import { only, near, outside, run, write } from './rom.js';

const SPEAKERS = ['kare', 'even', 'hilde', 'leif', 'tore', 'mina'];
const WHERE = { kare: ['jetty', 1.4], hilde: ['door_butikk', 1.8, 1.2], leif: ['well', 1.8], tore: ['door_avis', 1.8, -1.0], mina: ['kafe', 1.6], even: ['verksted', 1.8] };

function town(G) {
  only(G, [...SPEAKERS, 'ande', 'sander']);
  for (const id of SPEAKERS) { const [sp, d, side = 0] = WHERE[id]; near(G, id, sp, d, side); }
  near(G, 'ande', 'fountain', 2.2, -1.2);
  outside(G, ['sander']);
}

export default {
  async start(G, s) {
    if (s.step === 'start') {
      only(G, ['sander', 'even', 'ande']);
      outside(G, ['sander', 'even', 'ande']);
      await G.ui.lines(C.intro);
      const { ensureHovedmal } = await import('../../../ui/nor/hovedmal.js');
      await ensureHovedmal(G);
      s.step = 'meet';
    }
    if (s.step === 'meet') { only(G, ['sander', 'even', 'ande']); outside(G, ['sander', 'even', 'ande']); }
    if (s.step === 'jakt' || s.step === 'ande') town(G);
  },
  async interact(G, id, s) {
    const { ui, state } = G;
    if (s.step === 'meet' && ['sander', 'even', 'ande'].includes(id)) {
      await ui.lines(C.meet);
      s.heard = []; s.step = 'jakt';
      town(G);
      return true;
    }
    if (s.step === 'jakt' && SPEAKERS.includes(id) && !s.heard.includes(id)) {
      const p = C.speakers[id];
      await ui.lines(p.pre);
      await ui.say(p.dialekt.who, p.dialekt.text);
      await ui.lines(p.post);
      s.heard = [...s.heard, id];
      if (s.heard.length === 1) ui.unlock('dialekt');
      if (s.heard.length === SPEAKERS.length) { await ui.say(C.heardAll); s.step = 'ande'; }
      return true;
    }
    if (s.step === 'jakt' && id === 'ande') { await ui.say(C.andeWaiting); return true; }
    if ((s.step === 'jakt' || s.step === 'ande') && id === 'sander') { await ui.say(C.sanderWaiting); return true; }
    if (s.step === 'ande' && id === 'ande') {
      await ui.lines(C.ande);
      const r = await run(G, 'ande', 'kart', C.kart);
      state.results.push({ quest: 'dialekter', q: 'Dialektkartet', firstTry: r.first });
      G.bonus(r.first ? 10 : 5, 'Dialektkartet');
      await ui.ask(C.q_trond, 'dialekter');
      await ui.lines(C.kommentar);
      await ui.ask(C.q_holdning, 'dialekter');
      const w = await write(G, 'ande', 'dialektsvar', 'Svar på en kommentar om dialekter', C.svar);
      G.bonus(w.allOk ? 10 : 5, 'Svaret på kommentaren');
      await ui.lines(C.outro);
      state.choices.dialekter = C.choiceText;
      s.step = 'done';
      G.complete();
      return true;
    }
    return false;
  },
  objective: (G, s) => (C.obj[s.step] ?? '').replace('%n', (s.heard ?? []).length),
  target(G, s) {
    if (s.step === 'meet') return 'sander';
    if (s.step === 'jakt') return SPEAKERS.find(id => !s.heard.includes(id));
    if (s.step === 'ande') return 'ande';
    return null;
  },
  markers(G, s) {
    if (s.step === 'jakt') return SPEAKERS.filter(id => !s.heard.includes(id));
    const t = this.target(G, s); return t ? [t] : [];
  },
};
