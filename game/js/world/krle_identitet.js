// KRLE 8. trinn, akt II «Hvem er jeg?» – additions to today's Nyvik (small, built once when the act loads):
//   • a boat shed (naust) on the shore west of the jetty, with Mari's old rowing boat on trestles. The boat's
//     planks are one InstancedMesh, so replacing them costs nothing: G.ident.setPlanks(n) colours the first n
//     planks as new wood (Theseus' ship, q2).
//   • the portrait wall of the smed family on the bicycle workshop (the old smithy): Tor, Ivar and Tuva, Tiril.
//   • Karin's garden in front of the white house (-22, 17): a fence, flower beds, a bench and an apple tree.
//   • the pharmacy: an «APOTEK» sign on the yellow house (22, -13).
//   • a door spot for Torunn's house (the green house at 30, -1; inside is the shared home room).
// Village spots: naust, portretter, hage, apotek, hus_torunn. G.ident = { setPlanks, PLANKS, at: { name: {x, z} } }.
import * as THREE from 'three';
import { Batcher, Kit, box, cyl, prism } from './kit.js';
import { canvasTex } from './terrain.js';

export const PLANKS = 8;   // planks per side of the boat; the UI shows the same number
const std = o => new THREE.MeshStandardMaterial({ roughness: 0.85, ...o });
const facing = (x, z) => Math.atan2(-x, -z);
// a house from town.js: local (lx, lz) → world, with lz pointing out of the front
function houseAt(x, z) {
  const rot = facing(x, z), c = Math.cos(rot), s = Math.sin(rot);
  return { rot, loc: (lx, lz) => ({ x: x + lx * c + lz * s, z: z - lx * s + lz * c }) };
}
function sign(text, bg, fg, w = 384, h = 64) {
  return canvasTex(h, (ctx, cw, ch) => {
    ctx.fillStyle = bg; ctx.fillRect(0, 0, cw, ch);
    ctx.fillStyle = fg; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    let n = Math.round(ch * 0.55); do ctx.font = `bold ${n--}px system-ui, sans-serif`; while (ctx.measureText(text).width > cw - 20 && n > 10);
    ctx.fillText(text, cw / 2, ch / 2 + 2);
  }, { w });
}

export function build(G) {
  const { scene, world, village, preset } = G;
  const ground = (x, z) => world.heightAt(x, z);
  const M = {
    wood: std({ color: 0x7a5a3a }), dark: std({ color: 0x4a3a2a }), roof: std({ color: 0x3a3a3a, roughness: 0.7 }),
    red: std({ color: 0x8a3020 }), white: std({ color: 0xece8de }), stone: std({ color: 0x8a8a84 }),
    leaf: std({ color: 0x4a7a3a }), flowers: [0xe05a6a, 0xf0c040, 0x9a6ad0, 0xf4f0f0].map(c => std({ color: c })),
    soil: std({ color: 0x5a4030 }), green: std({ color: 0x5a8a3a }),
  };
  const batch = new Batcher(), kit = new Kit(batch);
  const at = {};

  // ---- the boat shed on the shore west of the jetty: find where the land meets the water at x = -11
  {
    const x = -11;
    let z = 24; while (z < 44 && world.groundAt(x, z + 0.5) > -0.2) z += 0.5;
    const cz = z - 3.6, y = ground(x, cz);              // the shed stands on land, its open end towards the water
    kit.push(x, y, cz, 0);
    for (const sx of [-1.9, 1.9]) for (const sz of [-2.6, 0, 2.6]) kit.put(box(0.18, 2.4, 0.18), M.dark, sx, 1.2, sz);
    kit.put(box(4.0, 2.4, 0.1), M.red, 0, 1.2, -2.65);                                     // back wall
    for (const sx of [-1, 1]) kit.put(box(0.1, 2.4, 5.3), M.red, sx * 1.95, 1.2, 0);       // side walls
    kit.put(prism(4.4, 1.3, 5.8), M.red, 0, 2.4, 0);
    for (const s of [-1, 1]) kit.put(box(2.5, 0.08, 6.0), M.roof, s * 1.08, 3.05, 0, 0, 0, s * -0.53);
    // two trestles and a workbench with tools
    for (const tz of [-1.2, 1.2]) { kit.put(box(1.4, 0.08, 0.14), M.wood, 0, 0.62, tz); for (const s of [-0.55, 0.55]) kit.put(box(0.08, 0.62, 0.08), M.wood, s, 0.31, tz); }
    kit.put(box(0.6, 0.08, 1.8), M.wood, -1.5, 0.82, -1.2); kit.put(box(0.06, 0.8, 0.06), M.dark, -1.5, 0.4, -2.0);
    kit.put(box(0.5, 0.05, 0.12), std({ color: 0xc8a070 }), -1.5, 0.89, -0.8);              // a new plank on the bench
    kit.pop();
    world.addBoxCollider(x, cz - 2.65, 4.0, 0.3, 0);
    for (const sx of [-1.95, 1.95]) world.addBoxCollider(x + sx, cz, 0.3, 5.3, 0);
    world.addCollider(x, cz, 0.8);                                                           // the boat
    // the boat: two rows of planks per side (instanced), a keel, stems
    // four strakes per side from the keel up, each in two lengths (fore and aft): 2 × 4 × 2 = 16 instances,
    // the n-th replaced plank recolours plank n on both sides
    const planks = new THREE.InstancedMesh(new THREE.BoxGeometry(0.05, 0.19, 1.46), std({ color: 0xffffff }), PLANKS * 2);
    const m = new THREE.Matrix4(), qz = new THREE.Quaternion(), qy = new THREE.Quaternion(), Z = new THREE.Vector3(0, 0, 1), Y = new THREE.Vector3(0, 1, 0);
    const STRAKE = [[0.14, 0.73, 1.25], [0.29, 0.83, 0.95], [0.40, 0.98, 0.6], [0.46, 1.15, 0.28]];   // x, y, tilt
    for (let side = 0; side < 2; side++) for (let i = 0; i < PLANKS; i++) {
      // each half-plank runs from mid-boat (full width) towards a stem (narrower), so the hull tapers
      const s = side ? 1 : -1, [px, py, tilt] = STRAKE[i % 4], half = i < 4 ? -1 : 1;
      qz.setFromAxisAngle(Z, -s * tilt); qy.setFromAxisAngle(Y, -half * s * px * 0.48);
      m.compose(new THREE.Vector3(x + s * px * 0.65, y + py + (i % 4) * 0.03, cz + half * 0.72), qy.multiply(qz), new THREE.Vector3(1, 1, 1));
      planks.setMatrixAt(side * PLANKS + i, m);
    }
    const OLD = new THREE.Color(0x5a4a38), NEW = new THREE.Color(0xd8b078);
    G.ident = {
      PLANKS, at,
      setPlanks(n) {
        for (let side = 0; side < 2; side++) for (let i = 0; i < PLANKS; i++) planks.setColorAt(side * PLANKS + i, i < n ? NEW : OLD);
        planks.instanceColor.needsUpdate = true;
      },
    };
    G.ident.setPlanks(0);
    planks.castShadow = preset.shadows; scene.add(planks);
    kit.push(x, y, cz, 0);
    kit.put(box(0.12, 0.12, 3.0), M.dark, 0, 0.66, 0);
    for (const s of [-1, 1]) kit.put(box(0.1, 0.72, 0.12), M.dark, 0, 0.98, s * 1.52, s * 0.25);
    kit.pop();
    at.naust = { x: x + 0.2, z: cz + 3.3 };
    at.mari = { x: x + 1.2, z: cz + 2.2 };
    village.spots.naust = { id: 'naust', x: at.naust.x, z: at.naust.z, r: 2.6, label: 'Naustet' };
  }

  // ---- the portrait wall on the bicycle workshop (the old smithy at 15, -5)
  {
    // a free-standing display board on two posts beside the workshop's west gable (the front has windows
    // and a parked car); it faces away from the house
    const h = houseAt(15, -5), loc = h.loc, rot = h.rot - Math.PI / 2, p = loc(-4.7, 0.6), y = ground(p.x, p.z);
    kit.push(p.x, y, p.z, rot);
    for (const s of [-1, 1]) kit.put(box(0.1, 2.5, 0.1), M.dark, s * 1.22, 1.25, -0.06);
    kit.put(box(2.5, 1.44, 0.06), M.dark, 0, 1.75, -0.05);
    kit.put(prism(2.7, 0.3, 0.3), M.roof, 0, 2.5, -0.05);
    kit.pop();
    world.addBoxCollider(p.x, p.z, 2.6, 0.3, rot);
    const tex = canvasTex(256, (ctx, w, h) => {
      ctx.fillStyle = '#3a2a1e'; ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#f4e8c8'; ctx.textAlign = 'center'; ctx.font = 'bold 22px Georgia, serif';
      ctx.fillText('Smedslekta i Nyvik', w / 2, 30);
      const P = [['Tor', 'leiren', 0x8a5a30, true], ['Ivar og Tuva', 'bygda', 0x6a4020, false], ['Tiril', 'i dag', 0xb05a2a, false]];
      P.forEach(([name, when, hair, beard], i) => {
        const cx = 70 + i * 150, cy = 118;
        ctx.fillStyle = '#c8a860'; ctx.fillRect(cx - 52, cy - 64, 104, 128);
        ctx.fillStyle = '#e8dcc0'; ctx.fillRect(cx - 44, cy - 56, 88, 112);
        const faces = name === 'Ivar og Tuva' ? [-20, 20] : [0];
        for (const dx of faces) {
          ctx.fillStyle = '#' + hair.toString(16).padStart(6, '0'); ctx.beginPath(); ctx.arc(cx + dx, cy - 12, 22, Math.PI, 0); ctx.fill();
          ctx.fillStyle = '#e8b890'; ctx.beginPath(); ctx.arc(cx + dx, cy - 6, 18, 0, Math.PI * 2); ctx.fill();
          if (beard && dx === 0 || (name === 'Ivar og Tuva' && dx < 0)) { ctx.fillStyle = '#' + hair.toString(16).padStart(6, '0'); ctx.beginPath(); ctx.arc(cx + dx, cy + 4, 14, 0, Math.PI); ctx.fill(); }
          ctx.fillStyle = '#5a3a2a'; ctx.fillRect(cx + dx - 16, cy + 14, 32, 30);
        }
        ctx.fillStyle = '#f4e8c8'; ctx.font = 'bold 17px Georgia, serif'; ctx.fillText(name, cx, cy + 86);
        ctx.font = 'italic 14px Georgia, serif'; ctx.fillText(when, cx, cy + 104);
      });
    }, { w: 460 });
    const board = new THREE.Mesh(new THREE.PlaneGeometry(2.3, 1.28), std({ map: tex, roughness: 0.9 }));
    board.position.set(p.x, y + 1.75, p.z); board.rotation.y = rot; scene.add(board);
    const s = loc(-7.1, 0.6);
    at.portretter = s; at.tiril = loc(-6.6, 2.0);
    village.spots.portretter = { id: 'portretter', x: s.x, z: s.z, r: 2.4, label: 'Portrettveggen' };
  }

  // ---- Karin's garden in front of the white house (-22, 17)
  {
    const { rot, loc } = houseAt(-22, 17);
    const c = loc(0.6, 2.25 + 3.2), y = ground(c.x, c.z);
    kit.push(c.x, y, c.z, rot);
    for (let i = -6; i <= 6; i++) kit.put(box(0.06, 0.7, 0.06), M.white, i * 0.45, 0.35, 2.1);          // the front fence
    kit.put(box(5.6, 0.05, 0.05), M.white, 0, 0.55, 2.1); kit.put(box(5.6, 0.05, 0.05), M.white, 0, 0.25, 2.1);
    for (const s of [-1, 1]) for (let i = 0; i < 9; i++) kit.put(box(0.06, 0.7, 0.06), M.white, s * 2.75, 0.35, 2.1 - i * 0.45);
    for (const bx of [-1.6, 1.6]) {
      kit.put(box(1.6, 0.18, 0.9), M.soil, bx, 0.09, 0.6);
      for (let i = 0; i < 10; i++) kit.put(box(0.12, 0.12, 0.12), M.flowers[(i + (bx > 0 ? 2 : 0)) % 4], bx - 0.65 + (i % 5) * 0.32, 0.3, 0.35 + Math.floor(i / 5) * 0.45);
    }
    kit.put(box(1.4, 0.08, 0.42), M.wood, 0, 0.45, -0.6); for (const s of [-0.6, 0.6]) kit.put(box(0.08, 0.45, 0.38), M.dark, s, 0.22, -0.6);
    kit.put(cyl(0.12, 0.16, 1.6, 6), M.dark, 2.0, 0.8, -0.9);
    kit.put(new THREE.IcosahedronGeometry(0.9, 0), M.leaf, 2.0, 2.1, -0.9);
    for (let i = 0; i < 5; i++) kit.put(new THREE.SphereGeometry(0.08, 6, 4), M.red, 2.0 + Math.cos(i * 1.3) * 0.7, 1.9 + (i % 2) * 0.4, -0.9 + Math.sin(i * 1.3) * 0.6);
    kit.pop();
    world.addCollider(loc(2.0 + 0.6, 2.25 + 3.2 - 0.9).x, loc(2.0 + 0.6, 2.25 + 3.2 - 0.9).z, 0.3);
    at.hage = loc(0.6, 2.25 + 6.2); at.karin = loc(0.2, 2.25 + 3.0);
    village.spots.hage = { id: 'hage', x: at.hage.x, z: at.hage.z, r: 2.6, label: 'Hagen til Karin' };
  }

  // ---- the pharmacy sign on the yellow house (22, -13), and Torunn's door (the green house at 30, -1)
  {
    const { rot, loc } = houseAt(22, -13), y = ground(22, -13) - 0.15;
    const p = loc(0.72, 2.5 + 0.12);
    const s = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 0.62), std({ map: sign('APOTEK', '#1a7a4a', '#ffffff') }));
    s.position.set(p.x, y + 2.95, p.z); s.rotation.y = rot; scene.add(s);
    const cross = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.5), std({ map: sign('+', '#1a9a5a', '#ffffff', 64, 64) }));
    const cp = loc(2.6, 2.5 + 0.13); cross.position.set(cp.x, y + 2.2, cp.z); cross.rotation.y = rot; scene.add(cross);
    const d = loc(-6 * 0.22, 2.5 + 1.2);
    at.apotek = d; at.yasmin = loc(0.6, 2.5 + 1.3);
    village.spots.apotek = { id: 'apotek', x: d.x, z: d.z, r: 2.6, label: 'Apoteket' };
    const t = houseAt(30, -1), td = t.loc(-5 * 0.22, 2.25 + 1.2);
    at.hus_torunn = td;
    village.spots.hus_torunn = { id: 'hus_torunn', x: td.x, z: td.z, r: 2.4, label: 'Huset til Torunn' };
  }

  batch.flush(scene, preset.shadows);
}
