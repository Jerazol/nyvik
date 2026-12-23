// Naturfag 10. trinn: the library in today's Nyvik (the house at -5, 22 in town.js) with a sign and an
// exhibition banner, and the door spot «bibliotek» that leads into the exhibition room
// (world/nat10_rooms.js). Call build(G) from an act's own addon (it is small and synchronous).
import * as THREE from 'three';
import { canvasTex } from './terrain.js';

const LIB = { x: -5, z: 22, w: 6, d: 5 };

function sign(text, bg, fg, w = 384) {
  return canvasTex(64, (ctx, cw, ch) => {
    ctx.fillStyle = bg; ctx.fillRect(0, 0, cw, ch);
    ctx.fillStyle = fg; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    let n = 34; do ctx.font = `bold ${n--}px system-ui, sans-serif`; while (ctx.measureText(text).width > cw - 24 && n > 10);
    ctx.fillText(text, cw / 2, ch / 2 + 2);
  }, { w });
}

export function build(G) {
  const { scene, village, world } = G;
  if (village.spots.bibliotek) return;               // another addon (e.g. samfunnsfag) already made it
  const h = LIB, rot = Math.atan2(-h.x, -h.z), c = Math.cos(rot), s = Math.sin(rot);
  const loc = (lx, lz) => ({ x: h.x + lx * c + lz * s, z: h.z - lx * s + lz * c });
  const y = world.heightAt(h.x, h.z) - 0.15;
  const p = loc(h.w * 0.12, h.d / 2 + 0.12);
  const board = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 0.62), new THREE.MeshStandardMaterial({ map: sign('BIBLIOTEK', '#2a3a6a', '#f4efe2') }));
  board.position.set(p.x, y + 2.95, p.z); board.rotation.y = rot; scene.add(board);
  // the exhibition banner by the door
  const q = loc(-h.w * 0.22 - 0.9, h.d / 2 + 0.14);
  const banner = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 1.8), new THREE.MeshStandardMaterial({ map: canvasTex(256, (ctx, cw, ch) => {
    ctx.fillStyle = '#1a3a5a'; ctx.fillRect(0, 0, cw, ch); ctx.fillStyle = '#f4d26a'; ctx.textAlign = 'center';
    ctx.font = 'bold 17px system-ui, sans-serif'; ctx.fillText('UTSTILLING', cw / 2, 34);
    ctx.fillStyle = '#fff'; ctx.font = '14px system-ui, sans-serif';
    ['Nyvik', 'gjennom', '4,6', 'milliardar', 'år'].forEach((t, i) => ctx.fillText(t, cw / 2, 80 + i * 26));
  }, { w: 100 }) }));
  banner.position.set(q.x, y + 1.6, q.z); banner.rotation.y = rot; scene.add(banner);
  const door = loc(-h.w * 0.22, h.d / 2 + 1.2);
  village.spots.bibliotek = { id: 'bibliotek', x: door.x, z: door.z, r: 2.6, label: 'Biblioteket – utstillinga' };
}
