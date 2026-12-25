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
  return canvasTex(128, (ctx, w, h) => {
    ctx.fillStyle = '#4a3322'; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#2a1c10'; ctx.lineWidth = 10; ctx.strokeRect(5, 5, w - 10, h - 10);
    ctx.fillStyle = '#f0d890'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    let size = 70; ctx.font = `bold ${size}px Georgia`;
    while (ctx.measureText(text).width > w - 60 && size > 30) ctx.font = `bold ${--size}px Georgia`;
    ctx.fillText(text, w / 2, h / 2 + 4);
  }, { w: 768 });
}

export function build(G) {
  const { scene, village, world, preset } = G;
  const M = village.materials;
  for (const [id, h] of Object.entries(HOUSES)) {
    const { door, rot } = village.house({ x: h.x, z: h.z, w: h.w, d: h.d, mat: h.red ? M.logRed : M.log, chimney: id !== 'tinghus' });
    h.door = door; h.rot = rot;
    // sign above the door: a board on the outside of the logs (they stick out r = 0.16 past d/2)
    const lx = -h.w * 0.2, lz = h.d / 2 + 0.26, y = world.heightAt(h.x, h.z) + 2.8;
    const face = new THREE.MeshStandardMaterial({ map: signTex(h.label) });
    const sign = new THREE.Mesh(new THREE.BoxGeometry(3.0, 0.5, 0.06), [M.wood, M.wood, M.wood, M.wood, face, M.wood]);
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
  // posts and board in one group, so the board stays fixed to the posts; hidden until Q1 shows it
  const wood = M.wood, group = new THREE.Group();
  for (const sx of [-1, 1]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.08, 2.2, 6), wood); p.position.set(sx * 0.86, 1.1, -0.09); group.add(p); }
  const b = new THREE.Mesh(new THREE.BoxGeometry(1.8, 1.1, 0.08), [wood, wood, wood, wood, new THREE.MeshStandardMaterial({ map: board }), wood]);
  b.position.set(0, 1.6, 0); group.add(b);
  group.position.set(x, y, z); group.rotation.y = Math.atan2(-x, -z); group.visible = false; scene.add(group);
  const col = world.addCollider(x, z, 0.9); col.x = 1e6; // parked far away (out of reach) while hidden
  const spot = { id: 'tavle', x, z: z + 0.9, r: 2.4, label: 'Les oppslagstavla' };
  // Brand's noticeboard only exists while the what-if in Q1 lasts (and goes when it is torn down)
  G.noticeBoard = on => {
    if (on === group.visible) return;
    group.visible = on;
    col.x = on ? x : 1e6;
    if (on) village.spots.tavle = spot; else delete village.spots.tavle;
  };
  village.batch.flush(scene, preset.shadows);
}
