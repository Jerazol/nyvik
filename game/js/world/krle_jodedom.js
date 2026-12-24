// KRLE 8. trinn, Akt III «Pakta» and Akt IV «Minnet»: the Stern family's house in today's Nyvik (the red
// house at -28, -12 in town.js), with a name plate and a mezuzah on the door frame, and the door spot
// «stern_dor» that leads into the shared home interior (world/krle_rooms.js, room «heim», props 'stern').
// Exports STERN (the door, outside, with a yaw facing the house) for the quests.
import * as THREE from 'three';
import { canvasTex } from './terrain.js';

const H = { x: -28, z: -12, w: 7, d: 5 };
const rot = Math.atan2(-H.x, -H.z), c = Math.cos(rot), s = Math.sin(rot);
const loc = (lx, lz) => ({ x: H.x + lx * c + lz * s, z: H.z - lx * s + lz * c });
const door = loc(-H.w * 0.22, H.d / 2 + 1.2);
export const STERN = { x: door.x, z: door.z, yaw: rot + Math.PI };

export function build(G) {
  const { scene, village, world } = G;
  if (village.spots.stern_dor) return;
  const y = world.heightAt(H.x, H.z) - 0.15;
  // the name plate beside the door and the mezuzah (a small case on the right door post)
  const plate = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.16), new THREE.MeshStandardMaterial({ map: canvasTex(64, (ctx, w, h) => {
    ctx.fillStyle = '#f4efe2'; ctx.fillRect(0, 0, w, h); ctx.strokeStyle = '#6a5a3a'; ctx.lineWidth = 6; ctx.strokeRect(0, 0, w, h);
    ctx.fillStyle = '#2a2a2a'; ctx.font = 'bold 34px Georgia, serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('STERN', w / 2, h / 2 + 2);
  }, { w: 168 }) }));
  const p = loc(-H.w * 0.22 + 1.1, H.d / 2 + 0.04); plate.position.set(p.x, y + 1.75, p.z); plate.rotation.y = rot; scene.add(plate);
  const m = loc(-H.w * 0.22 + 0.64, H.d / 2 + 0.06);
  const mez = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.16, 0.03), new THREE.MeshStandardMaterial({ color: 0xb8b4ac, metalness: 0.5, roughness: 0.4 }));
  mez.position.set(m.x, y + 1.95, m.z); mez.rotation.set(0, rot, 0.35); scene.add(mez);
  village.spots.stern_dor = { id: 'stern_dor', x: door.x, z: door.z, r: 2.4, label: 'Huset til familien Stern' };
}
