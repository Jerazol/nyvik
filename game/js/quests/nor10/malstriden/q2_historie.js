// Norsk 10. trinn, akt 3, Q2 – Lovsteinen husker. Old Gudrun at the law stone; the stone takes the pupil to the
// smed family's living room in the 1840s (the word collector Sjur, room «stue1840») and to Gudrun's classroom in
// 1951 (room «klasse1950», world/nor_malstriden_rom.js). Back today, Ánde talks about Sami, and the pupil puts
// the language history in order (Rekkefølge).
import C from '../../../../content/nor10/malstriden/q2_historie.js';
import TEXT from '../../../../content/nor/tekster/nor10_malstriden_sjur.js';
import { only, near, inside, exitTo, run } from './rom.js';

const STUE = ['sjur', 'ut1'], KLASSE = ['gudrun_ung', 'ut2'];
const setupStue = (G, room) => inside(G, 'stue1840', { sjur: [...room.at.sjur, 1.0, -0.6], tora: [...room.at.tora, -3.5, -2.6] });
const setupKlasse = (G, room) => inside(G, 'klasse1950', { gudrun_ung: [...room.at.gudrun_ung, -3.4, -4], laerer: [...room.at.laerer, 0, 0] });
const today = (G, s) => {
  if (s.step === 'ande') { only(G, ['ande']); near(G, 'ande', 'lawstone', 2.4, 1.6); }
  else if (s.step === 'gudrun' || s.step === 'hopp1') { only(G, ['gudrun']); near(G, 'gudrun', 'lawstone', 2.4, -1.6); }
  else only(G, []);
};

export default {
  async start(G, s) {
    if (s.step === 'start') s.step = 'gudrun';
    const where = G.inside();
    if (STUE.includes(s.step) && where === 'stue1840') setupStue(G, G.rooms.stue1840);
    else if (KLASSE.includes(s.step) && where === 'klasse1950') setupKlasse(G, G.rooms.klasse1950);
    else {
      if (where) exitTo(G, 'lawstone', 3.2);
      if (s.step === 'sjur' || s.step === 'ut1') s.step = s.step === 'ut1' ? 'hopp2' : 'hopp1';
      if (s.step === 'gudrun_ung') s.step = 'hopp2';
      if (s.step === 'ut2') s.step = 'ande';
      today(G, s);
    }
  },
  wants: (G, id, s) => (id === 'lawstone' && !G.inside() && ['hopp1', 'hopp2'].includes(s.step))
    || (id === 'ut_stue' && G.inside() === 'stue1840' && s.step === 'ut1')
    || (id === 'ut_klasse' && G.inside() === 'klasse1950' && s.step === 'ut2')
    || (id === 'st_bord' && G.inside() === 'stue1840' && s.step === 'sjur')
    || (id === 'kl_pult' && G.inside() === 'klasse1950' && s.step === 'gudrun_ung'),
  label: (G, id) => (id === 'lawstone' ? 'Legg hånda på lovsteinen' : undefined),
  async interact(G, id, s) {
    const { ui, state } = G;
    if (s.step === 'gudrun' && id === 'gudrun') {
      await ui.lines(C.gudrun);
      s.step = 'hopp1';
      return true;
    }
    if (s.step === 'hopp1' && id === 'gudrun') { await ui.say(C.gudrunWaiting); return true; }
    if (s.step === 'hopp1' && id === 'lawstone') {
      await ui.fade(C.hopp1, async () => { await G.enterInterior('stue1840'); setupStue(G, G.rooms.stue1840); });
      await ui.lines(C.stue);
      s.step = 'sjur';
      return true;
    }
    if (s.step === 'sjur' && (id === 'sjur' || id === 'st_bord' || id === 'tora')) {
      await ui.lines(C.sjur);
      await run(G, 'sjur', 'leser', { text: TEXT, mode: 'les', ...C.les });
      await ui.sort(C.sort, 'historie');
      ui.unlock('landsmal', 'skriftspraak');
      await ui.ask(C.q_ordsamlar, 'historie');
      await ui.lines(C.sjurDone);
      s.step = 'ut1';
      return true;
    }
    if (s.step === 'ut1' && (id === 'sjur' || id === 'tora')) { await ui.say(C.sjurAgain); return true; }
    if (s.step === 'ut1' && id === 'ut_stue') {
      await ui.fade(C.ut1, async () => { exitTo(G, 'lawstone', 3.2); only(G, []); });
      s.step = 'hopp2';
      return true;
    }
    if (s.step === 'hopp2' && id === 'lawstone') {
      await ui.fade(C.hopp2, async () => { await G.enterInterior('klasse1950'); setupKlasse(G, G.rooms.klasse1950); });
      await ui.lines(C.klasse);
      s.step = 'gudrun_ung';
      return true;
    }
    if (s.step === 'gudrun_ung' && (id === 'gudrun_ung' || id === 'kl_pult')) {
      await ui.lines(C.gudrunUng);
      const r = await run(G, 'gudrun_ung', 'bok', C.bok);
      G.bonus(r.first ? 10 : 5, 'Rettelsene i leseboka');
      await ui.lines(C.laerer);
      await ui.ask(C.q_samnorsk, 'historie');
      ui.unlock('riksmal', 'samnorsk', 'malform');
      s.step = 'ut2';
      return true;
    }
    if (s.step === 'ut2' && (id === 'gudrun_ung' || id === 'laerer')) { await ui.say(['gudrun_ung', 'Ha det! Kanskje vi ses en gang.']); return true; }
    if (s.step === 'ut2' && id === 'ut_klasse') {
      await ui.fade(C.ut2, async () => { exitTo(G, 'lawstone', 3.2); s.step = 'ande'; today(G, s); });
      return true;
    }
    if (s.step === 'ande' && id === 'ande') {
      await ui.lines(C.andeHer);
      const r = await run(G, 'ande', 'rekke', C.rekke);
      state.results.push({ quest: 'historie', q: 'Tidslinja for språkhistorien', firstTry: r.first });
      G.bonus(r.first ? 10 : 5, 'Tidslinja');
      await ui.ask(C.q_to, 'historie');
      await ui.ask(C.q_offisielt, 'historie');
      ui.unlock('offisielt', 'minoritet');
      await ui.lines(C.outro);
      state.choices.historie = C.choiceText;
      s.step = 'done';
      G.complete();
      return true;
    }
    return false;
  },
  objective: (G, s) => C.obj[s.step] ?? '',
  target(G, s) {
    return { gudrun: 'gudrun', hopp1: 'lawstone', sjur: 'sjur', ut1: 'ut_stue', hopp2: 'lawstone', gudrun_ung: 'gudrun_ung', ut2: 'ut_klasse', ande: 'ande' }[s.step] ?? null;
  },
  markers(G, s) { const t = this.target(G, s); return t ? [t] : []; },
};
