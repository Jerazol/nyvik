// Act III additions to the village: the three houses of power (the tinghus, the chieftain's hall
// and the court house), each with a sign over the door, plus Brand's noticeboard.
import * as THREE from 'three';
import { canvasTex } from './terrain.js';

export const HOUSES = {
  tinghus: { x: 12, z: -30, w: 10, d: 5.5, label: 'TINGHUSET', color: 0x9aa0a8 },
  hall:    { x: -28, z: -12, w: 8, d: 5.5, label: 'HØVDINGHALLEN', red: true },
  domhus:  { x: -5, z: 21, w: 6.5, d: 5, label: 'DOMHUSET' },
};

function signTex(text) {
  return canvasTex(64, (ctx, w, h) => {
    ctx.fillStyle = '#4a3322'; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#2a1c10'; ctx.lineWidth = 6; ctx.strokeRect(3, 3, w - 6, h - 6);
    ctx.fillStyle = '#f0d890'; ctx.font = 'bold 34px Georgia'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(text, w / 2, h / 2 + 2);
  }, { w: 384 });
}

export function build(G) {
  const { scene, village, world, preset } = G;
  const M = village.materials;
  for (const [id, h] of Object.entries(HOUSES)) {
    const { door, rot } = village.house({ x: h.x, z: h.z, w: h.w, d: h.d, mat: h.red ? M.logRed : M.log, chimney: id !== 'tinghus' });
    h.door = door; h.rot = rot;
    // sign above the door
    const lx = -h.w * 0.2, lz = h.d / 2 + 0.1, y = world.heightAt(h.x, h.z) + 2.75;
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 0.43), new THREE.MeshStandardMaterial({ map: signTex(h.label) }));
    sign.position.set(h.x + lx * Math.cos(rot) + lz * Math.sin(rot), y, h.z - lx * Math.sin(rot) + lz * Math.cos(rot));
    sign.rotation.y = rot;
    scene.add(sign);
    village.spots['door_' + id] = { id: 'door_' + id, x: door.x, z: door.z, r: 2.4, label: h.label.charAt(0) + h.label.slice(1).toLowerCase() };
  }
  // Brand's noticeboard by the tun
  const x = 3.5, z = -6.8, y = world.heightAt(x, z);
  const board = canvasTex(128, (ctx, w, h) => {
    ctx.fillStyle = '#8a6a48'; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#efe4c8'; ctx.fillRect(20, 14, w - 40, h - 28);
    ctx.fillStyle = '#5a1a14'; ctx.font = 'bold 22px Georgia'; ctx.textAlign = 'center'; ctx.fillText('PÅBUD', w / 2, 44);
    ctx.fillStyle = '#3a2a1c'; for (let i = 0; i < 4; i++) ctx.fillRect(40, 62 + i * 14, w - 80 - (i % 2) * 30, 4);
  }, { w: 192 });
  const wood = M.wood;
  for (const s of [-1, 1]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.08, 2.2, 6), wood); p.position.set(x + s * 0.8, y + 1.1, z); scene.add(p); }
  const b = new THREE.Mesh(new THREE.BoxGeometry(1.8, 1.1, 0.08), [wood, wood, wood, wood, new THREE.MeshStandardMaterial({ map: board }), wood]);
  b.position.set(x, y + 1.6, z); b.rotation.y = Math.atan2(-x, -z); scene.add(b);
  world.addCollider(x, z, 0.9);
  village.spots.tavle = { id: 'tavle', x, z: z + 0.9, r: 2.4, label: 'Les oppslagstavla' };
  village.batch.flush(scene, preset.shadows);
}
