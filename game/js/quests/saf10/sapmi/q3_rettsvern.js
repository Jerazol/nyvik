// 10. trinn, akt 4, Q3 – Rettsvernet. Collect the four «shields» that protect Sami rights:
// Grunnloven § 108 (on the law stone), ILO 169 (a poster at school), then a trip to Sametinget
// in Karasjok (its own room): sameloven and the Sameting, and a consultation meeting – the duty to consult.
import C from '../../../../content/saf10/sapmi/q3_rettsvern.js';

const OUT = ['lawstone', 'skole'];

function placeRoom(G) {
  const room = G.rooms.sameting;
  room.place('ristin', ...room.at.ristin, 0, 6);
  room.place('solveig', ...room.at.solveig, room.at.ristin[0], room.at.ristin[1]);
  room.place('ande', ...room.at.ande, 0, 0);
}

export default {
  async start(G, s) {
    s.shields ??= [];
    const st = G.village.spots.lawstone;
    if (s.step === 'start') s.step = 'ande';
    if (['ande', 'skjold', 'reise'].includes(s.step)) {
      G.cast.get('ande').place(st.x - 1.6, st.z + 2.6, Math.atan2(-(st.x - 1.6), -(st.z + 2.6)));
      G.cast.get('biret').show(false);
    }
    if (['ristin', 'konsultasjon'].includes(s.step)) { if (!G.rooms.sameting) await G.enterInterior('sameting'); placeRoom(G); }
  },

  wants: (G, id, s) => s.step === 'skjold' && OUT.includes(id) && !s.shields.includes(id),
  label: (G, id, s) => (s.step === 'skjold' && C.shields[id] ? C.shields[id].label : undefined),

  async interact(G, id, s) {
    const { ui, state } = G;
    if (s.step === 'ande' && id === 'ande') { await ui.lines(C.ande1); s.step = 'skjold'; return true; }
    if (s.step === 'skjold' && OUT.includes(id) && !s.shields.includes(id)) {
      await ui.lines(C.shields[id].lines);
      s.shields.push(id);
      ui.unlock(id === 'lawstone' ? 'grunnloven108' : 'ilo169');
      ui.toast(`🛡️ Skjold: ${C.shields[id].title} (${s.shields.length} av 4)`);
      if (s.shields.length === OUT.length) s.step = 'reise';
      return true;
    }
    if (s.step === 'reise' && id === 'ande') {
      await ui.lines(C.travel);
      await ui.fade(C.travelFade, async () => { await G.enterInterior('sameting'); placeRoom(G); });
      s.step = 'ristin'; return true;
    }
    if (s.step === 'ristin' && id === 'ristin') {
      await ui.lines(C.ristin1);
      ui.unlock('sametinget', 'sameloven');
      ui.toast('🛡️ Skjold: Sameloven og Sametinget (3 av 4)');
      s.step = 'konsultasjon'; return true;
    }
    if (s.step === 'konsultasjon' && (id === 'solveig' || id === 'ristin')) {
      await ui.lines(C.konsultasjon);
      ui.toast('🛡️ Skjold: Konsultasjonsplikten (4 av 4)');
      await ui.ask(C.q_konsultasjon, 'vern');
      ui.unlock('konsultasjonsplikt');
      await ui.sort(C.sort_skjold, 'vern');
      state.choices.vern = C.choiceText;
      const st = G.village.spots.lawstone;
      await ui.fade(C.homeFade, async () => {
        for (const p of ['ristin', 'solveig']) G.cast.get(p).show(false);
        G.exitInterior({ x: st.x + 0.4, z: st.z + 4.2, yaw: 0 });
        G.cast.get('ande').place(st.x - 1.4, st.z + 2.4, Math.atan2(0.4 + 1.4, 4.2 - 2.4));
      });
      await ui.say(C.home[0]);
      s.step = 'done'; G.complete(); return true;
    }
    return false;
  },

  objective: (G, s) => (s.step === 'skjold' ? C.obj.skjold.replace('{n}', s.shields.length) : C.obj[s.step] ?? ''),
  target(G, s) {
    if (s.step === 'skjold') return OUT.find(o => !s.shields.includes(o)) ?? null;
    return { ande: 'ande', reise: 'ande', ristin: 'ristin', konsultasjon: 'solveig' }[s.step] ?? null;
  },
  markers(G, s) {
    if (s.step === 'skjold') return OUT.filter(o => !s.shields.includes(o));
    return { ande: ['ande'], reise: ['ande'], ristin: ['ristin'], konsultasjon: ['solveig'] }[s.step] ?? [];
  },
};
