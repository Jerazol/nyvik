// 10. trinn, akt 1 additions to today's Nyvik: signs that turn some of the town's houses into
// welfare services (helsehus, bibliotek, NAV, barnehage, tannklinikk), a bus stop – and a
// hidden 1945 layer (a barrack and a ration table) shown only during Gudrun's memory.
import * as THREE from 'three';
import { canvasTex } from './terrain.js';
import { Batcher, Kit, box, cyl, prism } from './kit.js';

// Unnamed houses in town.js (same x, z, w, d), and what they are in this act
const SERVICES = {
  helsehus:  { x: 22, z: -13, w: 6, d: 5, text: 'NYVIK HELSEHUS', bg: '#f4f4f4', fg: '#1a6a6a', label: 'Nyvik helsehus' },
  bibliotek: { x: -5, z: 22, w: 6, d: 5, text: 'BIBLIOTEK', bg: '#2a3a6a', fg: '#f4efe2', label: 'Biblioteket' },
  nav:       { x: 30, z: -1, w: 5, d: 4.5, text: 'NAV', bg: '#c8102e', fg: '#ffffff', label: 'NAV' },
  barnehage: { x: -22, z: 17, w: 5.5, d: 4.5, text: 'SOLSIKKEN BARNEHAGE', bg: '#f0c030', fg: '#3a2a10', label: 'Barnehagen' },
  tannlege:  { x: -28, z: -12, w: 7, d: 5, text: 'TANNKLINIKK', bg: '#e8f0f8', fg: '#1a3a6a', label: 'Tannklinikken' },
};
export const BUS = { x: -4.6, z: -15.2 };

function signTex(text, bg, fg) {
  return canvasTex(64, (ctx, w, h) => {
    ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = fg; ctx.font = `bold ${text.length > 14 ? 26 : 34}px system-ui, sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(text, w / 2, h / 2 + 2);
  }, { w: 384 });
}

export function build(G) {
  const { scene, village, world, preset } = G;
  const M = village.materials, ground = (x, z) => world.heightAt(x, z);
  // today's additions (signs, the bus stop) – hidden in 1945 together with the town's cars and lamps
  const today = new THREE.Group(); scene.add(today);

  for (const [id, h] of Object.entries(SERVICES)) {
    const rot = Math.atan2(-h.x, -h.z), c = Math.cos(rot), s = Math.sin(rot);
    const loc = (lx, lz) => ({ x: h.x + lx * c + lz * s, z: h.z - lx * s + lz * c });
    const y = ground(h.x, h.z) - 0.15;
    const p = loc(h.w * 0.12, h.d / 2 + 0.12);
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(Math.min(h.w * 0.8, 4.2), 0.62), new THREE.MeshStandardMaterial({ map: signTex(h.text, h.bg, h.fg) }));
    sign.position.set(p.x, y + 2.95, p.z); sign.rotation.y = rot; today.add(sign);
    const door = loc(-h.w * 0.22, h.d / 2 + 1.2);
    village.spots[id] = { id, x: door.x, z: door.z, r: 2.6, label: h.label };
  }

  // the bus stop: a glass shelter, a bench and a sign
  {
    const { x, z } = BUS, y = ground(x, z);
    const tb = new Batcher(), tk = new Kit(tb);
    tk.push(x, y, z, Math.PI / 2);
    tk.put(box(2.6, 0.08, 1.2), M.roof, 0, 2.3, 0);
    for (const sx of [-1.25, 1.25]) tk.put(box(0.08, 2.3, 1.2), M.glass, sx, 1.15, 0);
    tk.put(box(2.6, 2.0, 0.06), M.glass, 0, 1.2, -0.58);
    tk.put(box(1.8, 0.08, 0.4), M.wood, 0, 0.48, -0.3);
    tk.put(cyl(0.05, 0.05, 2.6, 6), M.metal, 1.7, 1.3, 0.5);
    tk.pop();
    tb.flush(today, preset.shadows);
    const pole = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.5), new THREE.MeshStandardMaterial({ map: signTex('BUSS', '#2a7a3a', '#ffffff'), side: THREE.DoubleSide }));
    pole.position.set(x + 0.5, y + 2.75, z - 1.7); pole.rotation.y = Math.PI / 2; today.add(pole);
    world.addBoxCollider(x - 0.3, z, 1.3, 2.7, 0);
    village.spots.buss = { id: 'buss', x: x + 1.6, z, r: 2.6, label: 'Busstoppet' };
  }

  // ---- 1945: a barrack and a ration table on the square (hidden until Gudrun's memory)
  const past = new THREE.Group(); past.visible = false; scene.add(past);
  const batch = new Batcher(), kit = new Kit(batch);
  const bx = 11.5, bz = 4.5, rot = Math.atan2(-bx, -bz), y = ground(bx, bz) - 0.1;
  const plank = new THREE.MeshStandardMaterial({ color: 0x6a5440, roughness: 0.95 }), tar = new THREE.MeshStandardMaterial({ color: 0x2a2622, roughness: 0.9 });
  kit.push(bx, y, bz, rot);
  kit.put(box(8, 2.4, 4), plank, 0, 1.2, 0);
  kit.put(prism(4.4, 0.9, 8.2), tar, 0, 2.4, 0, Math.PI / 2);
  kit.put(box(1.0, 1.9, 0.08), tar, -2.4, 0.95, 2.03);
  for (const wx of [0.4, 2.6]) kit.put(box(0.9, 0.7, 0.08), M.glass, wx, 1.5, 2.03);
  // ration table with crates in front of the barrack
  kit.put(box(2.2, 0.08, 0.9), plank, 0.4, 0.85, 3.4);
  for (const [lx, lz] of [[-0.6, 3.05], [1.4, 3.05], [-0.6, 3.75], [1.4, 3.75]]) kit.put(box(0.08, 0.85, 0.08), plank, lx, 0.42, lz);
  for (const lx of [-0.3, 0.4, 1.1]) kit.put(box(0.45, 0.32, 0.35), M.wood, lx, 1.05, 3.4);
  // flour sacks, a milk can and a bench by the barrack wall
  const sack = new THREE.MeshStandardMaterial({ color: 0xcdbf9a, roughness: 1 });
  for (const [lx, lz, ry] of [[2.3, 3.1, 0.3], [2.7, 3.5, -0.4], [2.45, 3.3, 0]]) kit.put(cyl(0.24, 0.3, 0.62, 8), sack, lx, 0.31 + (lx === 2.45 ? 0.55 : 0), lz, ry);
  kit.put(cyl(0.16, 0.18, 0.55, 10), M.metal, -1.1, 0.28, 3.3);
  kit.put(box(1.8, 0.08, 0.36), plank, -0.9, 0.45, 2.3);
  for (const lx of [-1.7, -0.1]) kit.put(box(0.08, 0.45, 0.32), plank, lx, 0.22, 2.3);
  kit.pop();
  batch.flush(past, preset.shadows);
  // a hand-painted sign on the barrack
  const ration = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 0.5), new THREE.MeshStandardMaterial({ map: signTex('MATUTDELING', '#e8dcc0', '#3a2a1a') }));
  { const c0 = Math.cos(rot), s0 = Math.sin(rot); ration.position.set(bx + 1.5 * c0 + 2.06 * s0, y + 2.15, bz - 1.5 * s0 + 2.06 * c0); ration.rotation.y = rot; past.add(ration); }
  const c = Math.cos(rot), s = Math.sin(rot), at = (lx, lz) => ({ x: bx + lx * c + lz * s, z: bz - lx * s + lz * c });

  G.velferd = {
    past, today,
    spots: {
      ingrid: at(0.4, 2.55), gudrun_ung: at(-1.7, 3.9),
      anton: { x: 6.2, z: 11.6 }, marta: { x: -12.5, z: 3.5 }, tormod: { x: 3.0, z: 28.5 },
    },
  };
}
