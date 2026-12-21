// 10. trinn, akt 4 – Sápmi: the Sara family's work camp at the foot of Storfjellet, west of Nyvik.
// A lávvu (tent), a modern cabin, a reindeer corral with a small herd (one InstancedMesh),
// a snowmobile and an ATV, and the planning sign and wind mast for the planned wind farm.
// Everything is low-poly and batched; the herd is one draw call per material.
// The camp is a working camp of today – not a museum (docs/10trinn-samisk-faktasjekk.md, 5.6 and 6).
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { canvasTex } from './terrain.js';
import { Batcher, Kit, box, cyl } from './kit.js';

export const CAMP = { x: -44, z: -22 };            // the cabin yard
const CORRAL = { x: -50, z: -31, r: 6.5 };         // the reindeer corral (reingjerdet)

const std = o => new THREE.MeshStandardMaterial({ roughness: 0.9, ...o });

function signTex(lines, bg = '#f4efe2', fg = '#1d2433') {
  return canvasTex(128, (ctx, w, h) => {
    ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = fg; ctx.lineWidth = 6; ctx.strokeRect(4, 4, w - 8, h - 8);
    ctx.fillStyle = fg; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    lines.forEach((l, i) => { ctx.font = `bold ${i ? 17 : 24}px system-ui, sans-serif`; ctx.fillText(l, w / 2, 34 + i * 34); });
  }, { w: 384 });
}

// One reindeer, merged: body, neck, head, legs and antlers (≈150 triangles)
function reindeerGeometry() {
  const parts = [];
  const add = (g, x, y, z, rx = 0, ry = 0, rz = 0) => { g.rotateX(rx); g.rotateY(ry); g.rotateZ(rz); g.translate(x, y, z); parts.push(g.index ? g.toNonIndexed() : g); };
  add(new THREE.BoxGeometry(0.42, 0.42, 1.05), 0, 0.95, 0);                 // body
  add(new THREE.BoxGeometry(0.2, 0.45, 0.22), 0, 1.25, 0.5, -0.6);          // neck
  add(new THREE.BoxGeometry(0.2, 0.2, 0.42), 0, 1.45, 0.72, 0.25);          // head
  for (const [x, z] of [[-0.14, 0.38], [0.14, 0.38], [-0.14, -0.38], [0.14, -0.38]]) add(new THREE.BoxGeometry(0.08, 0.78, 0.08), x, 0.4, z);
  for (const s of [-1, 1]) {                                                 // antlers
    add(new THREE.BoxGeometry(0.04, 0.55, 0.04), s * 0.1, 1.78, 0.6, -0.35, 0, s * 0.35);
    add(new THREE.BoxGeometry(0.04, 0.3, 0.04), s * 0.2, 1.88, 0.78, 0.6, 0, s * 0.2);
  }
  add(new THREE.BoxGeometry(0.3, 0.16, 0.16), 0, 1.05, 0.48, 0.3);          // the pale neck ruff
  const g = mergeGeometries(parts);
  g.computeVertexNormals();
  return g;
}

export function build(G) {
  const { scene, village, world, preset } = G;
  const ground = (x, z) => world.heightAt(x, z);
  const batch = new Batcher(), kit = new Kit(batch);
  const M = {
    canvas: std({ color: 0x8a8274 }), pole: std({ color: 0x6a4e34 }), cabin: std({ color: 0x5a3a2a }),
    roof: std({ color: 0x2e3034, roughness: 0.7 }), wood: std({ color: 0x8a6a48 }), window: std({ color: 0x9ab8d0, roughness: 0.3 }),
    red: std({ color: 0xa83a2e, roughness: 0.5 }), black: std({ color: 0x1e1e22, roughness: 0.6 }), metal: std({ color: 0x8a8e94, metalness: 0.5, roughness: 0.4 }),
    green: std({ color: 0x3a5a3a, roughness: 0.6 }), white: std({ color: 0xf2f2ee }),
  };
  // keep trees and rocks out of the camp, the corral and the mast
  world.addClear(CAMP.x, CAMP.z, 11);
  world.addClear(CORRAL.x, CORRAL.z, CORRAL.r + 3);
  world.addClear(-57, -40, 4);

  // ---- the cabin (a modern work cabin, not a museum piece)
  {
    const x = CAMP.x - 4, z = CAMP.z - 3, rot = 0.5, y = ground(x, z) - 0.1;
    kit.push(x, y, z, rot);
    kit.put(box(5, 2.6, 4), M.cabin, 0, 1.3, 0);
    kit.put(box(5.6, 0.18, 2.6), M.roof, 0, 3.1, 1.05, 0, 0.45);
    kit.put(box(5.6, 0.18, 2.6), M.roof, 0, 3.1, -1.05, 0, -0.45);
    for (const s of [-1, 1]) kit.put(box(0.1, 0.6, 2.4), M.cabin, s * 2.45, 2.9, 0);
    kit.put(box(1.0, 1.9, 0.08), M.wood, -1.4, 0.95, 2.02);
    kit.put(box(1.1, 0.8, 0.08), M.window, 0.9, 1.6, 2.02);
    kit.put(box(0.12, 0.6, 0.12), M.metal, 1.8, 3.5, -0.6);                 // stove pipe
    kit.put(box(1.6, 0.1, 0.9), M.metal, 1.5, 3.4, -1.6, 0, 0.6);            // solar panel
    kit.pop();
    world.addBoxCollider(x, z, 5.3, 4.3, rot);
  }
  // ---- the lávvu: a cone of canvas round a ring of poles that stick out at the top
  {
    const x = CAMP.x + 4, z = CAMP.z - 1, y = ground(x, z) - 0.05;
    kit.push(x, y, z, 0.3);
    kit.put(cyl(0.25, 2.1, 3.0, 12), M.canvas, 0, 1.5, 0);
    for (let i = 0; i < 8; i++) {
      const a = i / 8 * Math.PI * 2;
      kit.put(cyl(0.04, 0.04, 3.9, 5), M.pole, Math.sin(a) * 1.05, 1.85, Math.cos(a) * 1.05, 0, Math.cos(a) * -0.6, Math.sin(a) * 0.6);
    }
    kit.put(box(0.9, 1.3, 0.05), M.pole, 0, 0.65, 2.0, 0, -0.55);           // the door flap
    kit.pop();
    world.addCollider(x, z, 2.1);
  }
  // ---- snowmobile and ATV by the cabin
  const vehicle = (x, z, rot, body) => {
    const y = ground(x, z);
    kit.push(x, y, z, rot);
    kit.put(box(0.9, 0.45, 2.1), body, 0, 0.5, 0);
    kit.put(box(0.7, 0.25, 0.8), M.black, 0, 0.85, -0.35);
    kit.put(box(0.12, 0.35, 0.5), M.window, 0, 0.95, 0.45, 0, -0.5);
    kit.put(box(1.0, 0.08, 0.5), M.metal, 0, 0.12, 0.95);
    kit.put(box(0.9, 0.2, 1.4), M.black, 0, 0.2, -0.4);
    kit.pop();
    world.addBoxCollider(x, z, 1.1, 2.2, rot);
  };
  vehicle(CAMP.x + 1.2, CAMP.z + 3.2, 1.2, M.red);
  {
    const x = CAMP.x - 1.8, z = CAMP.z + 3.6, y = ground(x, z);
    kit.push(x, y, z, 0.9);
    kit.put(box(0.9, 0.35, 1.5), M.green, 0, 0.7, 0);
    for (const [wx, wz] of [[-0.55, 0.5], [0.55, 0.5], [-0.55, -0.5], [0.55, -0.5]]) kit.put(cyl(0.3, 0.3, 0.25, 10), M.black, wx, 0.3, wz, 0, 0, Math.PI / 2);
    kit.put(box(0.7, 0.05, 0.08), M.metal, 0, 1.05, 0.6);
    kit.pop();
    world.addBoxCollider(x, z, 1.4, 1.8, 0.9);
  }
  // ---- the corral: posts and three rails, with a gate towards the camp
  {
    const { x, z, r } = CORRAL, n = 28;
    for (let i = 0; i < n; i++) {
      const a = i / n * Math.PI * 2, px = x + Math.sin(a) * r, pz = z + Math.cos(a) * r, y = ground(px, pz);
      const gate = Math.abs(a - 0.55) < 0.2;
      kit.put(cyl(0.06, 0.07, 1.5, 5), M.pole, px, y + 0.75, pz);
      if (gate) continue;
      const a2 = (i + 1) / n * Math.PI * 2, qx = x + Math.sin(a2) * r, qz = z + Math.cos(a2) * r;
      const len = Math.hypot(qx - px, qz - pz), ry = Math.atan2(qx - px, qz - pz);
      for (const h of [0.45, 0.85, 1.25]) kit.put(box(0.05, 0.06, len), M.wood, (px + qx) / 2, (y + ground(qx, qz)) / 2 + h, (pz + qz) / 2, ry);
      world.addCollider((px + qx) / 2, (pz + qz) / 2, 0.35);
    }
  }
  // ---- the planning sign and the wind-measuring mast on the slope behind
  {
    const mx = -57, mz = -40, my = ground(mx, mz);
    kit.put(cyl(0.08, 0.12, 22, 6), M.metal, mx, my + 11, mz);
    for (const h of [8, 15, 21]) kit.put(box(1.4, 0.06, 0.06), M.metal, mx, my + h, mz);
    world.addCollider(mx, mz, 0.4);
    const sx = CAMP.x + 6, sz = CAMP.z + 6, sy = ground(sx, sz);
    for (const s of [-1, 1]) kit.put(box(0.1, 1.6, 0.1), M.pole, sx + s * 0.8, sy + 0.8, sz);
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(2.0, 0.66), new THREE.MeshStandardMaterial({ map: signTex(['STORFJELLET', 'Planlagt vindkraftverk'], '#eef2ea', '#1a3a2a'), side: THREE.DoubleSide }));
    sign.position.set(sx, sy + 1.45, sz); sign.rotation.y = Math.atan2(-sx, -sz); scene.add(sign);
    world.addCollider(sx, sz, 0.6);
  }
  batch.flush(scene, preset.shadows);

  // ---- the herd in the corral: one InstancedMesh, each animal its own colour
  {
    const { x, z } = CORRAL, n = 14;
    const im = new THREE.InstancedMesh(reindeerGeometry(), std({ color: 0xffffff, roughness: 1 }), n);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), c = new THREE.Color();
    const COLS = [0x6a5a4a, 0x5a4a3c, 0x8a7a68, 0x4a3e34, 0xb0a898, 0x7a6a58, 0xd8d4cc];
    for (let i = 0; i < n; i++) {
      const a = i * 2.4, r = 1.2 + (i % 5) * 0.9, px = x + Math.sin(a) * r, pz = z + Math.cos(a) * r, s = 0.85 + (i % 3) * 0.08;
      q.setFromAxisAngle(up, a * 1.7);
      m4.compose(new THREE.Vector3(px, ground(px, pz) - 0.02, pz), q, new THREE.Vector3(s, s, s));
      im.setMatrixAt(i, m4); im.setColorAt(i, c.setHex(COLS[i % COLS.length]));
    }
    im.castShadow = preset.shadows; im.receiveShadow = false;
    scene.add(im);
  }

  // ---- places the quests use
  const gate = { x: CORRAL.x + Math.sin(0.55) * (CORRAL.r + 1.2), z: CORRAL.z + Math.cos(0.55) * (CORRAL.r + 1.2) };
  village.spots.flokken = { id: 'flokken', x: gate.x, z: gate.z, r: 3, label: 'Se på reinflokken' };
  // Biret lives in an ordinary house in town (the white house at the north-west of the centre)
  const hx = -22, hz = 17, hw = 5.5, hd = 4.5, rot = Math.atan2(-hx, -hz);
  const door = { x: hx + (-hw * 0.22) * Math.cos(rot) + (hd / 2 + 1.2) * Math.sin(rot), z: hz - (-hw * 0.22) * Math.sin(rot) + (hd / 2 + 1.2) * Math.cos(rot) };
  G.sapmi = {
    camp: CAMP, corral: CORRAL,
    at: {
      ande_camp: { x: CAMP.x + 2.2, z: CAMP.z + 5.5 }, elle: { x: CAMP.x + 0.4, z: CAMP.z + 1.6 },
      biret_home: { x: door.x + 0.9, z: door.z + 0.6 }, biret_stone: null,
    },
  };
}
