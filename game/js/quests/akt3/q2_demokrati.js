// Act III Q2 – Tinget. The player runs an election: fetches the ballot box, keeps the vote
// secret (Brand wants to watch), and counts the ballots by hand.
import C from '../../../content/akt3/q2_demokrati.js';

const URN = [2.6, 3.2];
let urnMesh = null;
function showUrn(G) {
  if (urnMesh) return;
  const { THREE, world, scene } = G;
  urnMesh = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.55, 0.45), new THREE.MeshStandardMaterial({ color: 0x6e5034 }));
  urnMesh.position.set(URN[0], world.heightAt(...URN) + 0.28, URN[1]);
  scene.add(urnMesh); world.addCollider(URN[0], URN[1], 0.4);
}

// The secret ballot applies to the election official too: the player backs away from the urn
// (about 3.5 m, in the direction they came from), still facing it.
function stepBack(G) {
  const p = G.player, x0 = p.pos.x, z0 = p.pos.z;
  let dx = x0 - URN[0], dz = z0 - URN[1]; const len = Math.hypot(dx, dz) || 1; dx /= len; dz /= len;
  let tx = URN[0] + dx * 3.6, tz = URN[1] + dz * 3.6;
  if (G.world.blocked(tx, tz, 0.4)) { tx = URN[0] - 1.0; tz = URN[1] + 3.4; }
  const yaw = Math.atan2(-(URN[0] - tx), -(URN[1] - tz)), y0 = p.yaw;
  const dy = Math.atan2(Math.sin(yaw - y0), Math.cos(yaw - y0));
  return new Promise(done => {
    const t0 = performance.now();
    const tick = now => {
      const k = Math.min(1, (now - t0) / 900), e = k * k * (3 - 2 * k);
      p.place(x0 + (tx - x0) * e, z0 + (tz - z0) * e, y0 + dy * e);
      if (k < 1) requestAnimationFrame(tick); else done();
    };
    requestAnimationFrame(tick);
  });
}

export default {
  async start(G, s) {
    G.village.spots.urne = { id: 'urne', x: URN[0], z: URN[1] + 0.9, r: 2.4, label: 'Sett ned valgurna' };
    // Sigrid leads the ting from the high seat by the fire (world/village.js: seat top 0.61 m)
    if (s.step === 'urn' || s.step === 'start') G.cast.get('sigrid').sit(0, -3.62, 0, 0.61);
    if (s.step === 'place') G.carryItem('Valgurne', 'box');
    if (s.step === 'count') showUrn(G);
  },

  async interact(G, id, s) {
    const { ui, state, cast } = G;
    if (s.step === 'start' && id === 'sigrid') { await ui.lines(C.intro); s.step = 'urn'; return true; }
    if (s.step === 'urn' && id === 'lawstone') { await ui.say(C.urnTake); G.carryItem('Valgurne', 'box'); s.step = 'place'; return true; }
    if (s.step === 'place' && id === 'urne') {
      G.carryItem(null); showUrn(G);
      await ui.say(C.urnPlace);
      const brand = cast.get('brand');
      ui.close(); await brand.walkTo(URN[0] + 1.0, URN[1] - 0.6, 3.2);
      await ui.lines(C.brandAtUrn);
      let asked = false;
      for (;;) {
        const pick = await ui.choose('forteller', C.brandPrompt, C.brandOptions);
        if (pick === 0) {
          await ui.lines(C.brandMove);
          ui.close(); await Promise.all([brand.walkTo(-3, -7, 3.2), stepBack(G)]);   // both leave the urn
          await ui.lines(C.selfMove); break;
        }
        await ui.lines(C.brandStay); asked = true;
      }
      s.firstTry = !asked;
      ui.close(); await brand.walkTo(-3, -7, 3.2);
      s.step = 'count';
      return true;
    }
    if (s.step === 'count' && (id === 'urne' || id === 'sigrid')) {
      await ui.say(C.voting);
      ui.close();
      const { countVotes } = await import('../../ui/tally.js');
      const t = C.tally;
      await countVotes({ el: ui.el, $: ui.$, title: t.title, candidates: t.candidates, ballots: t.ballots.map(([text, f]) => ({ text, for: f })) });
      await ui.lines(C.result);
      cast.get('brand').show(false); cast.get('grim').show(false);
      await ui.ask(C.q_demokrati, 'tinget');
      ui.unlock('demokrati');
      await ui.ask(C.q_hemmeleg, 'tinget');
      await ui.say(C.outro);
      state.choices.tinget = C.choice.replace('{x}', s.firstTry === false ? C.choiceBrandLate : C.choiceBrand);
      s.step = 'done'; G.complete(); return true;
    }
    return false;
  },

  wants: (G, id, s) => (s.step === 'urn' && id === 'lawstone') || ((s.step === 'place' || s.step === 'count') && id === 'urne'),
  label: (G, id, s) => (id === 'lawstone' && s.step === 'urn' ? 'Hent valgurna' : id === 'urne' ? (s.step === 'place' ? 'Sett ned valgurna' : 'Tell stemmene') : null),
  objective: (G, s) => C.obj[{ start: 'start', urn: 'urn', place: 'place', count: 'count' }[s.step]] ?? '',
  target: (G, s) => ({ start: 'sigrid', urn: 'lawstone', place: 'urne', count: 'urne' }[s.step] ?? null),
  markers: (G, s) => [{ start: 'sigrid', urn: 'lawstone', place: 'urne', count: 'urne' }[s.step]].filter(Boolean),
};
