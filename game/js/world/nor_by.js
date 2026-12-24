// Norsk 8. trinn, Akt 1: today's Nyvik with the town library (the blue house at -5, 22 in town.js) closed
// for renovation: a BIBLIOTEK sign, a yellow notice on the wall, a skip for the old shelves – and the
// bokbuss parked in the street while the library is closed. Door spot «bibliotek» (into world/nor_rooms.js)
// and spot «bokbuss». Small and synchronous; one batch for all the props.
import * as THREE from 'three';
import { canvasTex } from './terrain.js';
import { Batcher, Kit, box, cyl } from './kit.js';

const LIB = { x: -5, z: 22, w: 6, d: 5 };
export const BUS = { x: 5.7, z: 15.2, ry: Math.PI + 0.12 };   // beside the road down to the pier, door towards the road

function sign(lines, bg, fg, w = 384, h = 64) {
  return canvasTex(h, (ctx, cw, ch) => {
    ctx.fillStyle = bg; ctx.fillRect(0, 0, cw, ch);
    ctx.fillStyle = fg; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    lines.forEach(([t, size, y]) => { let n = size; do ctx.font = `bold ${n--}px system-ui, sans-serif`; while (ctx.measureText(t).width > cw - 20 && n > 8); ctx.fillText(t, cw / 2, ch * y); });
  }, { w });
}

export function build(G) {
  const { scene, village, world, preset } = G;
  const h = LIB, rot = Math.atan2(-h.x, -h.z), c = Math.cos(rot), s = Math.sin(rot);
  const loc = (lx, lz) => ({ x: h.x + lx * c + lz * s, z: h.z - lx * s + lz * c });
  const y = world.heightAt(h.x, h.z) - 0.15;
  const p = loc(h.w * 0.12, h.d / 2 + 0.12);
  const board = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 0.62), new THREE.MeshStandardMaterial({ map: sign([['NYVIK BIBLIOTEK', 34, 0.55]], '#2a3a6a', '#f4efe2') }));
  board.position.set(p.x, y + 2.95, p.z); board.rotation.y = rot; scene.add(board);
  // the yellow notice next to the door
  const q = loc(-h.w * 0.22 - 1.0, h.d / 2 + 0.14);
  const notice = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.62), new THREE.MeshStandardMaterial({ map: sign([['STENGT', 40, 0.24], ['for oppussing', 24, 0.5], ['Opnar før jul!', 22, 0.74], ['Bokbussen står i gata', 16, 0.92]], '#f4d040', '#1a1a1a', 192, 132) }));
  notice.position.set(q.x, y + 1.55, q.z); notice.rotation.y = rot; scene.add(notice);
  const door = loc(-h.w * 0.22, h.d / 2 + 1.2);
  village.spots.bibliotek = { id: 'bibliotek', x: door.x, z: door.z, r: 2.6, label: 'Nyvik bibliotek (bakdøra er open for skriveklubben)' };

  // the bokbuss and a skip, in one batch
  const tb = new Batcher(), tk = new Kit(tb);
  const M = {
    bus: new THREE.MeshStandardMaterial({ color: 0x3a8ab8, roughness: 0.5, emissive: 0x16344a }), white: new THREE.MeshStandardMaterial({ color: 0xf0f0ea, roughness: 0.6 }),
    glass: new THREE.MeshStandardMaterial({ color: 0x223040, roughness: 0.15, metalness: 0.3 }), tyre: new THREE.MeshStandardMaterial({ color: 0x1a1a1a, roughness: 0.9 }),
    skip: new THREE.MeshStandardMaterial({ color: 0xd8742a, roughness: 0.7 }), wood: new THREE.MeshStandardMaterial({ color: 0x8a6a44, roughness: 0.8 }),
  };
  {
    const { x, z, ry } = BUS, by = world.heightAt(x, z);
    tk.push(x, by, z, ry);
    tk.put(box(2.3, 2.3, 7.4), M.bus, 0, 1.55, 0);
    tk.put(box(2.32, 0.35, 7.42), M.white, 0, 1.95, 0);                      // a white band with the name
    tk.put(box(2.34, 0.8, 1.2), M.glass, 0, 1.9, 3.15);                       // windscreen
    for (const sx of [-1.17, 1.17]) tk.put(box(0.04, 0.6, 4.2), M.glass, sx, 2.15, -0.6);
    for (const zz of [2.4, -2.4]) for (const sx of [-1.05, 1.05]) tk.put(cyl(0.42, 0.42, 0.3, 12), M.tyre, sx, 0.42, zz, 0, 0, Math.PI / 2);
    tk.put(box(0.05, 1.9, 0.9), M.white, 1.17, 1.3, 1.6);                     // the door
    tk.pop();
    world.addBoxCollider(x, z, 2.5, 7.6, ry);
    const fwd = [Math.sin(ry), Math.cos(ry)], side = [Math.cos(ry), -Math.sin(ry)];
    const label = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 0.32), new THREE.MeshStandardMaterial({ map: sign([['BOKBUSSEN · Nyvik bibliotek', 30, 0.55]], '#f0f0ea', '#2a6a8a') }));
    label.position.set(x + side[0] * 1.19 - fwd[0] * 1.2, by + 1.15, z + side[1] * 1.19 - fwd[1] * 1.2); label.rotation.y = ry + Math.PI / 2; scene.add(label);
    village.spots.bokbuss = { id: 'bokbuss', x: x + side[0] * 2.2 + fwd[0] * 1.6, z: z + side[1] * 2.2 + fwd[1] * 1.6, r: 2.4, label: 'Bokbussen' };
  }
  {
    const sk = loc(h.w / 2 + 2.0, 0.5), sy = world.heightAt(sk.x, sk.z);
    tk.push(sk.x, sy, sk.z, rot);
    tk.put(box(1.6, 1.0, 3.0), M.skip, 0, 0.5, 0);
    for (let k = 0; k < 4; k++) tk.put(box(0.12, 0.08, 1.6), M.wood, -0.5 + k * 0.32, 1.05, -0.2 + (k % 2) * 0.4, 0.2 * k);
    tk.pop();
    world.addBoxCollider(sk.x, sk.z, 1.7, 3.1, rot);
  }
  tb.flush(scene, preset.shadows);
}
