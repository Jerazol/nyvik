// KRLE 10. trinn, akt 3, Q3 – Lys i mørket. The light festival on Brønntorget on a Sunday evening in Advent: four
// stalls where the hosts tell in the first person what the light means to them. Then the Advent service in Nyvik
// kyrkje: the pupil sits at the back and listens – the only choices are watch, ask (Tiril whispers) or wait
// (krle/felles.js observe). Outside the gate Sander and Torunn disagree on whether Christmas is Christian or
// Norwegian; the pupil sorts likenesses and differences between Deepavali and a festival of the chosen tradition
// (ui/krle/sammenlign_venn.js), answers one question and writes two views on Christmas.
import C from '../../../../content/krle10/sammenligning/q3_lys.js';
import { writeWithHint } from '../../nat/fritekst.js';
import { observe, record } from '../../krle/felles.js';
import { inTown, partnerOf, goRoom, leaveTo, evening, festival, put, stand } from './felles.js';

const ORDER = ['deepavali', 'hanukka', 'kyrkje', 'solverv'];
const HOSTS = { deepavali: ['abi', 'kumaran'], hanukka: ['noa', 'rakel'], kyrkje: ['torunn', 'tiril'], solverv: ['karin', 'kaja'] };
const inChurch = G => G.inside() === 'kyrkje';
const CHURCH = { x: -36, z: 10 };

async function enterChurch(G, fade) {
  await goRoom(G, 'kyrkje', {
    fade: fade && C.church.enterFade,
    place: { marit: [0, -5.4, 0, 8], tiril: [-1.0, 5.6, 0, -8], torunn: [1.0, 5.6, 0, -8] },
    setup: room => { room.service(true); room.advent(2); room.ladder(false); },
  });
  const b = G.rooms.kyrkje.world(0, 6.4); stand(G, b, G.rooms.kyrkje.world(0, -8));
}
// Sander, Torunn and Tiril just outside the churchyard gate
function atGate(G) {
  inTown(G);
  const g = G.lysfest.church.gate;
  put(G, 'sander', { x: g.x + 1.6, z: g.z - 1.3 }, g); put(G, 'torunn', { x: g.x + 1.6, z: g.z + 1.3 }, g); put(G, 'tiril', { x: g.x + 2.6, z: g.z }, g);
}
function target(G, s) {
  if (s.step === 'boder') return 'bod_' + ORDER.find(k => !(s.seen ?? []).includes(k));
  if (s.step === 'kyrkje' || (s.step === 'gudsteneste' && !inChurch(G))) return 'kyrkje';
  if (s.step === 'gudsteneste') return 'ky_benk';
  if (s.step === 'debatt') return inChurch(G) ? 'ky_utgang' : 'kyrkjeport';
  return null;
}
const stallOf = id => ORDER.find(k => id === 'bod_' + k || HOSTS[k].includes(id));

export default {
  async start(G, s) {
    if (s.step === 'start') {
      inTown(G); evening(G); festival(G);
      await G.ui.lines(C.call); s.step = 'boder'; s.seen = [];
      return;
    }
    if (s.step === 'done') return;
    if (s.step === 'boder' || s.step === 'kyrkje') { inTown(G); festival(G); }
    if (s.step === 'gudsteneste') { inTown(G); if (inChurch(G)) await enterChurch(G, false); }
    if (s.step === 'debatt') { atGate(G); if (inChurch(G)) leaveTo(G, 'kyrkje', CHURCH); }
    evening(G);
  },

  wants(G, id, s) {
    if (s.step === 'boder') { const k = stallOf(id); return !!k && !s.seen.includes(k); }
    if ((s.step === 'kyrkje' || s.step === 'gudsteneste') && id === 'kyrkje' && !G.inside()) return true;
    if (id === 'ky_utgang' && inChurch(G)) return true;
    if (s.step === 'gudsteneste' && id === 'ky_benk' && inChurch(G)) return true;
    if (s.step === 'debatt' && id === 'kyrkjeport' && !G.inside()) return true;
    return false;
  },
  label(G, id, s) {
    if (s.step === 'boder') { const k = stallOf(id); if (k && !s.seen.includes(k)) return C.stalls[k].label; }
    if ((s.step === 'kyrkje' || s.step === 'gudsteneste') && id === 'kyrkje') return C.church.label;
    if (s.step === 'gudsteneste' && (id === 'ky_benk' || id === 'tiril' || id === 'torunn')) return 'Sett deg på benken og lytt';
    if (s.step === 'debatt' && ['kyrkjeport', 'sander', 'torunn', 'tiril'].includes(id)) return C.debate.label;
    return undefined;
  },

  async interact(G, id, s) {
    const { ui, state } = G;
    if (s.step === 'boder') {
      const k = stallOf(id);
      if (!k || s.seen.includes(k)) return false;
      const st = C.stalls[k];
      await ui.lines(st.lines);
      ui.unlock(...st.terms);
      s.seen.push(k);
      if (s.seen.length === ORDER.length) {
        await ui.lines(C.stallsDone); s.step = 'kyrkje';
        put(G, 'torunn', G.lysfest.church.gate, G.lysfest.church.door);
        G.cast.get('tiril').show(false);
      }
      ui.close(); G.save();
      return true;
    }
    if ((s.step === 'kyrkje' || s.step === 'gudsteneste') && id === 'kyrkje' && !G.inside()) {
      inTown(G); await enterChurch(G, true); s.step = 'gudsteneste'; return true;
    }
    if (id === 'ky_utgang' && inChurch(G)) {
      if (s.step === 'debatt') atGate(G);
      leaveTo(G, 'kyrkje', CHURCH); evening(G); return true;
    }
    if (s.step === 'gudsteneste' && inChurch(G) && (id === 'ky_benk' || id === 'tiril' || id === 'torunn')) {
      await ui.lines(C.church.torunn);
      const made = await observe(G, C.church.observe);
      s.obs = made;
      ui.unlock('kirkeaaret');
      ui.close();
      for (const k of ['marit', 'tiril', 'torunn']) G.cast.get(k).show(false);
      G.rooms.kyrkje.service(false);
      s.step = 'debatt';
      atGate(G);
      leaveTo(G, 'kyrkje', CHURCH);
      evening(G);
      return true;
    }
    if (s.step === 'debatt' && !G.inside() && ['kyrkjeport', 'sander', 'torunn', 'tiril'].includes(id)) {
      await ui.lines(C.debate.lines);
      const partner = partnerOf(G), v = C.venn, right = v.right[partner];
      if (partner === 'samisk') await ui.lines(C.andeVenn);
      const { runLysVenn } = await import('../../../ui/krle/sammenlign_venn.js');
      const r = await ui.custom(v.by, 'venn', ctx => runLysVenn({ ...ctx, task: {
        prompt: v.prompt, done: v.done, labels: { left: v.left, right: right.label },
        cards: [v.leftCards[0], right.cards[0], v.shared[0], v.leftCards[1], right.cards[1], v.shared[1]],
      } }));
      state.results.push({ quest: 'lys', q: 'Likheter og ulikheter', firstTry: r.first });
      G.bonus(r.first ? 10 : 5, 'Lysfestene sammenlignet');
      ui.unlock('jul', 'ritual');
      await ui.ask(C.q_felles, 'lys');
      await writeWithHint(G, C.jula);
      await ui.lines(C.outro);
      record(G, ...C.clip);
      const OBS = { se: 'så på', spor: 'spurte Tiril', vent: 'ventet og lyttet' };
      state.choices.lys = C.choiceText.replace('{obs}', (s.obs ?? []).map(o => OBS[o]).join(', ') || 'lyttet');
      ui.close();
      inTown(G);
      s.step = 'done';
      G.complete();
      return true;
    }
    return false;
  },

  objective(G, s) {
    if (s.step === 'boder') return C.obj.step_boder.replace('{n}', (s.seen ?? []).length);
    if (s.step === 'gudsteneste' && !inChurch(G)) return C.obj.step_kyrkje;
    if (s.step === 'debatt' && inChurch(G)) return C.obj.step_debatt;
    return C.obj['step_' + s.step] ?? '';
  },
  target,
  markers(G, s) { const t = target(G, s); return t ? [t] : []; },
};
