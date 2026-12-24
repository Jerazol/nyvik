// Norsk 10. trinn, akt 3 – Målstriden: additions to today's Nyvik (addon, small and synchronous).
//   - the «SKULEAVISA» poster by the school door (from world/nor_skuleavisa.js, shared by the 10th-grade acts)
//   - a free-standing board outside Kommunehuset: «FOLKEMØTE – Kva målform skal Nyvik ha?»
// The rooms of the act are elsewhere: the Skuleavisa office (nor_skuleavisa.js), the council hall
// (sapmi_rooms.js, «kommunestyre», reused read-only), and the two time-hop rooms (nor_malstriden_rom.js).
import * as THREE from 'three';
import { canvasTex } from './terrain.js';
import { build as buildSkuleavisa } from './nor_skuleavisa.js';

const KOMMUNE = { x: -10, z: -16 };           // Kommunehuset in world/town.js

export function build(G) {
  buildSkuleavisa(G);
  const { scene, village, world } = G;
  const d = village.spots.door_kommune; if (!d) return;
  // out from the house through the door, and along the wall
  let dx = d.x - KOMMUNE.x, dz = d.z - KOMMUNE.z; const n = Math.hypot(dx, dz) || 1; dx /= n; dz /= n;
  const sx = dz, sz = -dx;
  const x = d.x + dx * 0.6 + sx * 2.4, z = d.z + dz * 0.6 + sz * 2.4, y = world.heightAt(x, z);
  const rot = Math.atan2(dx, dz);
  const tex = canvasTex(256, (ctx, cw, ch) => {
    ctx.fillStyle = '#f6f1e4'; ctx.fillRect(0, 0, cw, ch);
    ctx.fillStyle = '#1a4a7a'; ctx.fillRect(0, 0, cw, 46);
    ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.font = 'bold 26px Georgia, serif'; ctx.fillText('FOLKEMØTE', cw / 2, 33);
    ctx.fillStyle = '#1d2433'; ctx.font = 'bold 21px system-ui, sans-serif';
    ['Kva målform', 'skal Nyvik ha?'].forEach((t, i) => ctx.fillText(t, cw / 2, 88 + i * 28));
    ctx.font = '16px system-ui, sans-serif'; ctx.fillStyle = '#4a4a40';
    ['Nynorsk · bokmål · nøytral', '', 'Torsdag kl. 19', 'i kommunestyresalen', '', 'Alle er velkomne!'].forEach((t, i) => ctx.fillText(t, cw / 2, 150 + i * 22));
  }, { w: 190 });
  const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = rot; scene.add(g);
  const face = new THREE.Mesh(new THREE.PlaneGeometry(0.76, 1.04), new THREE.MeshStandardMaterial({ map: tex }));
  face.position.set(0, 1.2, 0.03); g.add(face);
  const wood = new THREE.MeshStandardMaterial({ color: 0x6a4a2a, roughness: 0.9 });
  const back = new THREE.Mesh(new THREE.BoxGeometry(0.84, 1.12, 0.04), wood); back.position.set(0, 1.2, 0); g.add(back);
  for (const s of [-1, 1]) { const leg = new THREE.Mesh(new THREE.BoxGeometry(0.05, 1.3, 0.05), wood); leg.position.set(s * 0.36, 0.65, -0.02); g.add(leg); }
  world.addCollider(x, z, 0.45);
}
