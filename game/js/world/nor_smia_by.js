// Norsk 10. trinn, Akt 2 «Smia»: today's Nyvik two years on. The old bicycle workshop on the square (the grey
// house at 15, -5 in town.js) is now «Smia», Olav's workshop and shop: a new sign over the old one, an anvil on a
// stump and a chalkboard by the door. The door spot «verksted» leads into world/nor_smia_rom.js.
// When the room is entered, the texts the pupil has made so far (price signs, shelf labels, the notice) are put
// back from the save (G.roomHooks), so a reload inside the shop shows them too.
import * as THREE from 'three';
import { canvasTex } from './terrain.js';
import { Batcher, Kit, box, cyl } from './kit.js';
import OPPSLAG from '../../content/nor/tekster/nor10_smia_oppslag.js';
import Q1 from '../../content/nor10/smia/q1_substantiv.js';

const H = { x: 15, z: -5, w: 6.5, d: 5 };

function sign(lines, bg, fg, w = 384, h = 64) {
  return canvasTex(h, (ctx, cw, ch) => {
    ctx.fillStyle = bg; ctx.fillRect(0, 0, cw, ch);
    ctx.fillStyle = fg; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    lines.forEach(([t, size, y, font = 'bold']) => { let n = size; do ctx.font = `${font} ${n--}px Georgia, serif`; while (ctx.measureText(t).width > cw - 20 && n > 8); ctx.fillText(t, cw / 2, ch * y); });
  }, { w });
}

export function build(G) {
  const { scene, village, world, preset } = G;
  const rot = Math.atan2(-H.x, -H.z), c = Math.cos(rot), s = Math.sin(rot);
  const loc = (lx, lz) => ({ x: H.x + lx * c + lz * s, z: H.z - lx * s + lz * c });
  const y = world.heightAt(H.x, H.z) - 0.15;
  // the new sign, just in front of the old SYKKELVERKSTED sign
  const p = loc(H.w * 0.12, H.d / 2 + 0.16);
  const board = new THREE.Mesh(new THREE.PlaneGeometry(4.3, 0.7), new THREE.MeshStandardMaterial({ map: sign([['SMIA', 38, 0.42], ['verkstad og butikk', 17, 0.82, 'italic']], '#efe2c0', '#3a1e10', 384, 72) }));
  board.position.set(p.x, y + 2.95, p.z); board.rotation.y = rot; scene.add(board);
  // a chalkboard by the door
  const q = loc(-H.w * 0.22 - 1.3, H.d / 2 + 0.9);
  const chalk = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.9), new THREE.MeshStandardMaterial({ map: sign([['Smia', 26, 0.2], ['Opnar', 20, 0.45, 'italic'], ['laurdag', 20, 0.62, 'italic'], ['kl. 10', 20, 0.8, 'italic']], '#20302a', '#f4f4ea', 140, 180) }));
  chalk.position.set(q.x, y + 0.95, q.z); chalk.rotation.y = rot - 0.25; chalk.rotation.x = -0.12; chalk.rotation.order = 'YXZ'; scene.add(chalk);
  // the anvil on a stump and the chalkboard's legs, in one batch
  const tb = new Batcher(), tk = new Kit(tb);
  const M = { iron: new THREE.MeshStandardMaterial({ color: 0x3a3a3e, metalness: 0.6, roughness: 0.45 }), wood: new THREE.MeshStandardMaterial({ color: 0x6a4e30, roughness: 0.85 }) };
  const a = loc(H.w * 0.38, H.d / 2 + 1.2);
  tk.push(a.x, world.heightAt(a.x, a.z), a.z, rot);
  tk.put(cyl(0.32, 0.36, 0.55, 10), M.wood, 0, 0.27, 0);
  tk.put(box(0.55, 0.16, 0.22), M.iron, 0, 0.66, 0); tk.put(box(0.3, 0.14, 0.16), M.iron, 0, 0.53, 0);
  tk.put(cyl(0.02, 0.09, 0.22, 6), M.iron, 0.36, 0.67, 0, 0, 0, Math.PI / 2);
  tk.pop();
  tk.push(q.x, world.heightAt(q.x, q.z), q.z, rot - 0.25);
  for (const sx of [-0.3, 0.3]) tk.put(box(0.04, 1.4, 0.04), M.wood, sx, 0.7, -0.08, 0, -0.12);
  tk.pop();
  tb.flush(scene, preset.shadows);
  world.addCollider(a.x, a.z, 0.45);
  // the door: same spot as the bicycle workshop, new label
  const door = loc(-H.w * 0.22, H.d / 2 + 1.2);
  village.spots.verksted = { id: 'verksted', x: door.x, z: door.z, r: 2.4, label: 'Smia – verkstad og butikk' };

  // put the pupil's texts back when the room is entered
  G.roomHooks?.push((name, room) => {
    if (name !== 'smia') return;
    const q = G.state.q;
    if (q.substantiv?.prices) room.prices(Q1.prices);
    if (Array.isArray(q.adjektiv?.labels)) room.labels(q.adjektiv.labels);
    room.notice(OPPSLAG.title, q.detektiv?.step === 'done' ? OPPSLAG.rett : OPPSLAG.tekst, q.detektiv?.step === 'done');
  });
}
