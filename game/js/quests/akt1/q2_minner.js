// Act I Q2 – «Minnebitene». Nine glowing shards, each a memory from the pupil's own life
// (shown as a picture) and a building block of identity. Back at Gyda: two questions and
// «pick your three most important building blocks».
import C from '../../../content/akt1/q2_minner.js';

const byId = Object.fromEntries(C.shards.map(x => [x.id, x]));
const left = s => C.shards.filter(x => !s.found.includes(x.id)).map(x => x.id);

export default {
  async start(G, s) {
    s.found ??= [];
    if (s.step === 'start') s.step = 'shards';
    G.village.showShards(s.step === 'shards' ? left(s) : []);
    // prefetch the memory pictures so they appear at once
    for (const x of C.shards) { const im = new Image(); im.src = x.img; }
  },

  async interact(G, id, s) {
    const { ui } = G;
    if (s.step === 'shards' && id.startsWith('shard_')) {
      const m = byId[id.slice(6)];
      if (!m || s.found.includes(m.id)) return false;
      s.found.push(m.id);
      G.village.showShards(left(s));
      ui.picture(m.img, { cls: 'memory', alt: m.label });
      await ui.say('forteller', C.pickup);
      await ui.say('forteller', `${m.label}\n\n${m.text}`);
      G.bonus(5, `Minnebit ${s.found.length} av ${C.shards.length}`);
      if (m.id === 'digitalt') ui.unlock('selvbilde');
      if (!left(s).length) s.step = 'back';
      return true;
    }
    if (id === 'gyda' && s.step === 'shards') { await ui.say(C.notDone); return true; }
    if (id === 'gyda' && s.step === 'back') {
      await ui.lines(C.back);
      await ui.ask(C.q_amir, 'minner');
      ui.unlock('tilhorighet');
      await ui.ask(C.q_byggesteiner, 'minner');
      const labels = C.shards.map(x => x.label);
      const pick = await ui.pick('gyda', C.pickPrompt, labels, 3);
      G.state.choices.byggesteiner = `${C.choiceText} ${pick.map(i => labels[i].toLowerCase()).join(', ')}.`;
      await ui.lines(C.outro);
      s.step = 'done'; G.complete(); return true;
    }
    return false;
  },

  wants: (G, id, s) => s.step === 'shards' && id.startsWith('shard_') && !s.found.includes(id.slice(6)),
  objective: (G, s) => (s.step === 'shards' ? `${C.obj.shards} (${s.found.length}/${C.shards.length})` : C.obj.back),
  // the compass points to the nearest shard that is still lying there
  target: (G, s) => {
    if (s.step === 'back') return 'gyda';
    if (s.step !== 'shards') return null;
    const p = G.player.pos;
    let best = null, d = Infinity;
    for (const id of left(s)) { const sp = G.village.spots['shard_' + id]; const dd = Math.hypot(sp.x - p.x, sp.z - p.z); if (dd < d) { d = dd; best = sp; } }
    return best && { x: best.x, z: best.z };
  },
  markers: (G, s) => (s.step === 'back' ? ['gyda'] : []),
};
