// Q1 – Mange roller. Learn by doing: the same person (you) gets different expectations
// depending on which role you are in, and some tasks only work in the right role.
import C from '../../../content/akt2/q1_roller.js';

const FIELD_SPOT = [-18, -33];

export default {
  async start(G, s) {
    const ylva = G.cast.get('ylva');
    if (s.step === 'start') {
      await G.ui.lines(C.intro);
      s.step = 'meet';
    }
    if (s.step === 'find') ylva.place(...FIELD_SPOT);
    if (s.wood === 'carry') G.carryItem('Ved', 'wood');
    if (s.step === 'bring') { ylva.place(G.player.pos.x + 1, G.player.pos.z + 1); ylva.follow(true); }
  },

  async interact(G, id, s) {
    const { ui, state } = G, role = G.role();
    if (s.step === 'meet' && id === 'gunhild') {
      await ui.lines(C.gunhild1);
      G.addRole('storesosken', true);
      await ui.say(C.roleTutorial);
      s.step = 'tasks';
      return true;
    }
    if (s.step === 'tasks') {
      if (id === 'ivar') {
        if (!s.ivar) {
          await ui.lines(C.ivar1);
          G.addRole('laerling');
          s.ivar = 'met';
        }
        if (s.wood) { if (s.wood !== 'done') await ui.say(C.ivarWaiting); else return false; return true; }
        if (role !== 'laerling' && G.role() !== 'laerling') {
          await ui.say('ivar', C.ivarWrongRole[1].replace('{rolle}', G.roleName().toLowerCase()));
          return true;
        }
        await ui.say(C.ivarTask);
        s.wood = 'fetch';
        return true;
      }
      if (id === 'woodpile' && s.wood === 'fetch') {
        await ui.say(C.woodTake);
        G.carryItem('Ved', 'wood');
        s.wood = 'carry';
        return true;
      }
      if (id === 'hearth' && s.wood === 'carry') {
        G.carryItem(null);
        G.cast.get('ivar').greet();
        await ui.say(C.woodDone);
        s.wood = 'done';
        G.bonus(5, 'Oppgave løst');
        this.check(s);
        return true;
      }
      if ((id === 'sindre' || id === 'maja') && !s.venn) {
        await ui.lines(C.sindre1);
        G.addRole('venn');
        s.venn = true;
        this.check(s);
        return true;
      }
    }
    if (s.step === 'ylva' && id === 'gunhild') {
      await ui.say(C.gunhildYlva);
      G.cast.get('ylva').place(...FIELD_SPOT);
      s.step = 'find';
      return true;
    }
    if (s.step === 'find' && id === 'ylva') {
      if (G.role() !== 'storesosken') { await ui.say(C.ylvaWrongRole); return true; }
      await ui.lines(C.ylvaFound);
      G.cast.get('ylva').follow(true);
      s.step = 'bring';
      return true;
    }
    if (s.step === 'bring' && id === 'gunhild') {
      const ylva = G.cast.get('ylva');
      ylva.follow(false);
      // beside Gunhild – on whichever side is furthest from the player, so she never lands on them
      const p = G.player.pos, spots = [[-10.5, 10.8], [-12.2, 9.4], [-8.8, 11.6], [-11.6, 12.2]];
      ylva.place(...spots.reduce((a, b) => (Math.hypot(b[0] - p.x, b[1] - p.z) > Math.hypot(a[0] - p.x, a[1] - p.z) ? b : a)));
      await ui.say(C.ylvaHome);
      await ui.lines(C.quizIntro);
      await ui.ask(C.q_rolle, 'roller');
      ui.unlock('rolle');
      await ui.sort(C.sort_forventning, 'roller');
      ui.unlock('forventning');
      // the pupil's own roles – no right answer, remembered for the role conflict in quest 5
      const E = C.egneRoller, mine = (await ui.pickSome(E.by, E.text, E.options)).map(i => E.options[i]);
      state.ownRoles = mine;
      state.choices.egneRoller = `${E.choiceText} ${mine.join(', ').toLowerCase()}.`;
      await ui.say(E.by, mine.length === 1 ? E.replyOne : E.reply.replace('{n}', mine.length));
      await ui.say(C.outro);
      s.step = 'done';
      G.complete();
      return true;
    }
    return false;
  },
  check(s) { if (s.wood === 'done' && s.venn) s.step = 'ylva'; },

  wants: (G, id, s) =>
    (s.step === 'tasks' && ((id === 'woodpile' && s.wood === 'fetch') || (id === 'hearth' && s.wood === 'carry'))),
  label: (G, id, s) => (id === 'woodpile' ? 'Ta et fang ved' : id === 'hearth' ? 'Legg veden i essa' : null),

  objective(G, s) {
    switch (s.step) {
      case 'meet': return C.obj.meet;
      case 'tasks': {
        const todo = [];
        if (!s.ivar) todo.push(C.obj.ivar);
        else if (!s.wood) todo.push(G.role() === 'laerling' ? C.obj.ivarAgain : C.obj.switchRole);
        else if (s.wood === 'fetch') todo.push(C.obj.wood);
        else if (s.wood === 'carry') todo.push(C.obj.hearth);
        if (!s.venn) todo.push(C.obj.venn);
        return todo.join(' · ');
      }
      case 'ylva': return C.obj.home;
      case 'find': return G.role() === 'storesosken' ? C.obj.find : C.obj.findRole;
      case 'bring': return C.obj.bring;
    }
  },
  target(G, s) {
    switch (s.step) {
      case 'meet': case 'ylva': case 'bring': return 'gunhild';
      case 'find': return 'ylva';
      case 'tasks':
        if (!s.ivar || !s.wood) return 'ivar';
        if (s.wood === 'fetch') return 'woodpile';
        if (s.wood === 'carry') return 'hearth';
        return 'sindre';
    }
  },
  markers(G, s) {
    switch (s.step) {
      case 'meet': case 'ylva': case 'bring': return ['gunhild'];
      case 'find': return ['ylva'];
      case 'tasks': return [
        ...(!s.ivar || !s.wood ? ['ivar'] : []), ...(s.wood === 'fetch' ? ['woodpile'] : []), ...(s.wood === 'carry' ? ['hearth'] : []),
        ...(!s.venn ? ['sindre'] : []),
      ];
    }
    return [];
  },
};
