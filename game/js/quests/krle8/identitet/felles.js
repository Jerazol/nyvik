// Shared by the quests in KRLE 8, akt II (Hvem er jeg?): placing people in Nyvik, standing the player, the
// question box in the school library, and keeping personal texts private.
//
// keepPrivate(G, key, text, share) – stores a personal text in state.privateTexts[key] = { text, share }.
//   Such texts are NOT put in state.texts: the summary (ui/summary.js) lists them under «Bare for deg» and
//   includes them in what is copied or printed only when share is true (the pupil can tick «Vis for
//   læreren» there). This is the plan's default for personal texts (docs/krle-plan.md, open question 5).
import { HOMES } from '../../../../content/krle8/identitet/folk.js';
import { facing } from '../../krle/felles.js';

export function stand(G, p, look) { G.player.place(p.x, p.z, Math.atan2(-(look.x - p.x), -(look.z - p.z))); G.player.pitch = -0.05; }
export function placeAt(G, id, p, look) { G.cast.get(id).place(p.x, p.z, facing(p, look)); }
// Put a person next to a village spot (dx, dz from the spot), facing the spot or a given point.
export function near(G, id, spot, dx = 1.2, dz = 0.6, look) {
  const s = G.village.spots[spot], p = { x: s.x + dx, z: s.z + dz };
  G.cast.get(id).place(p.x, p.z, facing(p, look ?? s));
}
// Everyone at their usual place (or hidden)
export function inTown(G) {
  for (const [id, h] of Object.entries(HOMES)) { const n = G.cast.get(id); if (h) n.place(h[0], h[1]); else n.show(false); }
}

export function keepPrivate(G, key, text, share = false) {
  G.state.privateTexts ??= {};
  G.state.privateTexts[key] = { text, share: !!share };
  G.save();
}

// The question box («Undringsposten») on a little stand by the library desk, and its spot kb_post.
export function questionBox(G) {
  const room = G.rooms.skolebibliotek;
  if (!room || room.group.getObjectByName('undringspost')) return;
  const THREE = G.THREE, g = new THREE.Group(); g.name = 'undringspost';
  const wood = new THREE.MeshStandardMaterial({ color: 0x8a5a30, roughness: 0.8 }), dark = new THREE.MeshStandardMaterial({ color: 0x3a2a1a });
  const stand = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.9, 0.4), dark); stand.position.y = 0.45; g.add(stand);
  const box = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.42, 0.46), wood); box.position.y = 1.11; g.add(box);
  const slot = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.02, 0.05), dark); slot.position.y = 1.33; g.add(slot);
  const label = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.16), new THREE.MeshStandardMaterial({ color: 0xf4efe2 }));
  label.position.set(0, 1.12, 0.235); g.add(label);
  const [lx, lz] = [3.4, -3.3];
  g.position.set(lx, 0, lz); room.group.add(g);
  room.spot('kb_post', lx, lz + 1.1, 1.3, 'Undringsposten');
}
