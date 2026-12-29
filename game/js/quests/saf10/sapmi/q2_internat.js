// 10. trinn, akt 4, Q2 – Biret og internatet. Biret (98) asks the pupil to see for themselves:
// through the law stone to a boarding school in 1936 (an interior, in sepia). Young Biret is not
// allowed to speak Sami; the pupil chooses between helping her and following the rules – no points
// either way. Back today: what the Norwegianisation policy was, its consequences, and the revival.
import C from '../../../../content/saf10/sapmi/q2_internat.js';

const IN_PAST = ['dahl', 'biret_ung', 'kveld'];
const sepia = on => { document.getElementById('c').style.filter = on ? 'sepia(.8) saturate(.6) contrast(1.05) brightness(.92)' : ''; };

function atStone(G) {
  const st = G.village.spots.lawstone;
  return { biret: { x: st.x + 1.6, z: st.z + 2.2 }, ande: { x: st.x - 1.4, z: st.z + 2.4 }, player: { x: st.x + 0.2, z: st.z + 3.6 } };
}

function placePast(G) {
  const room = G.rooms.internat;
  sepia(true);
  for (const id of ['ande', 'biret', 'elle']) G.cast.get(id).show(false);
  room.place('dahl', ...room.at.dahl, 0, 4);
  room.sit('biret_ung', ...room.at.biret_ung, -1.1, -4, 0.48);   // at her desk, facing the blackboard
}

export default {
  async start(G, s) {
    const A = G.sapmi.at;
    if (s.step === 'start') s.step = 'biret';
    if (s.step === 'biret') {
      G.cast.get('biret').place(A.biret_home.x, A.biret_home.z, Math.atan2(-A.biret_home.x, -A.biret_home.z));
      G.cast.get('ande').place(A.biret_home.x - 1.3, A.biret_home.z + 0.6, Math.atan2(-A.biret_home.x, -A.biret_home.z));
    }
    if (s.step === 'stone' || s.step === 'home') {
      const P = atStone(G);
      G.cast.get('ande').place(P.ande.x, P.ande.z, 0);
      if (s.step === 'home') G.cast.get('biret').place(P.biret.x, P.biret.z, Math.atan2(-P.biret.x, -P.biret.z));
      else G.cast.get('biret').show(false);
    }
    if (IN_PAST.includes(s.step)) { if (!G.rooms.internat) await G.enterInterior('internat'); placePast(G); }
  },

  wants: (G, id, s) => (s.step === 'stone' && id === 'lawstone') || (s.step === 'kveld' && id === 'seng'),
  label: (G, id, s) => (id === 'lawstone' && s.step === 'stone' ? 'Legg hånda på lovsteinen' : undefined),

  async interact(G, id, s) {
    const { ui, state } = G;
    if (s.step === 'biret' && (id === 'biret' || id === 'ande')) {
      await ui.lines(C.biret1);
      ui.unlock('ahkku');
      const P = atStone(G);
      G.cast.get('biret').show(false);
      G.cast.get('ande').place(P.ande.x, P.ande.z, 0);
      s.step = 'stone'; return true;
    }
    if (s.step === 'stone' && (id === 'lawstone' || id === 'ande')) {
      await ui.lines(C.atStone);
      await ui.portal(...C.portal);
      await G.enterInterior('internat');
      placePast(G);
      await ui.lines(C.arrive);
      s.step = 'dahl'; return true;
    }
    if (s.step === 'dahl' && id === 'dahl') {
      await ui.lines(C.dahl1);
      s.step = 'biret_ung'; return true;
    }
    if (s.step === 'biret_ung' && id === 'biret_ung') {
      await ui.lines(C.biretUng);
      const pick = await ui.choose('forteller', C.choosePrompt, C.chooseOptions);
      await ui.lines(C.chooseReact[pick]);
      state.choices.internat = `${C.choiceText} ${C.choiceShort[pick]}.`;
      s.step = 'kveld'; return true;
    }
    if (s.step === 'kveld' && (id === 'seng' || id === 'biret_ung')) {
      await ui.lines(C.kveld);
      await ui.portal(...C.portalBack);
      sepia(false);
      for (const p of ['dahl', 'biret_ung']) G.cast.get(p).show(false);
      const P = atStone(G);
      G.exitInterior({ x: P.player.x, z: P.player.z, yaw: Math.atan2(-(P.biret.x - P.player.x), -(P.biret.z - P.player.z)) });
      G.cast.get('biret').place(P.biret.x, P.biret.z, Math.atan2(P.player.x - P.biret.x, P.player.z - P.biret.z));
      G.cast.get('ande').place(P.ande.x, P.ande.z, Math.atan2(P.player.x - P.ande.x, P.player.z - P.ande.z));
      s.step = 'home'; return true;
    }
    if (s.step === 'home' && (id === 'biret' || id === 'ande')) {
      await ui.lines(C.home);
      ui.unlock('internatskole', 'sannhetskommisjonen');
      await ui.ask(C.q_fornorsking, 'internat');
      ui.unlock('fornorsking');
      await ui.sort(C.sort_folger, 'internat');
      ui.unlock('revitalisering');
      await ui.say(C.outro);
      s.step = 'done'; G.complete(); return true;
    }
    return false;
  },

  objective: (G, s) => C.obj[s.step] ?? '',
  target: (G, s) => ({ biret: 'biret', stone: 'lawstone', dahl: 'dahl', biret_ung: 'biret_ung', kveld: 'seng', home: 'biret' }[s.step] ?? null),
  markers: (G, s) => ({ biret: ['biret'], stone: ['lawstone'], dahl: ['dahl'], biret_ung: ['biret_ung'], kveld: ['seng'], home: ['biret'] }[s.step] ?? []),
};
