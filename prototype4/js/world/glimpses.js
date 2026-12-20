// Glowing blue time-glimpse stones (optional deep dives). The act decides where they stand
// and when they open; the stones are invisible until then.
import * as THREE from 'three';

let mat = null;
export function addGlimpseStone(G, id, x, z) {
  mat ??= new THREE.MeshStandardMaterial({ color: 0x7fb8d8, emissive: 0x3a8ad8, emissiveIntensity: 0.8, flatShading: true });
  const g = new THREE.Mesh(new THREE.IcosahedronGeometry(0.5, 0), mat);
  g.scale.set(0.7, 1.4, 0.6); g.position.set(x, G.world.heightAt(x, z) + 0.7, z); g.visible = false;
  G.scene.add(g);
  G.glimpses[id] = g;
  G.village.spots[id] = { id, x, z, r: 2.4, label: 'Tidsglimt' };
  G.world.addCollider(x, z, 0.5);
  return g;
}
export function updateGlimpses(G, dt) {
  for (const g of Object.values(G.glimpses)) if (g.visible) g.rotation.y += dt * 0.8;
}
