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

export default {
  async start(G, s) {
    G.village.spots.urne = { id: 'urne', x: URN[0], z: URN[1] + 0.9, r: 2.4, label: 'Sett ned valgurna' };
    if (s.step === 'start') G.cast.get('sigrid').place(-1.8, -2.2);
    if (s.step === 'urn' || s.step === 'start') G.cast.get('sigrid').place(-1.8, -2.2);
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
        if (pick === 0) { await ui.lines(C.brandMove); break; }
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
