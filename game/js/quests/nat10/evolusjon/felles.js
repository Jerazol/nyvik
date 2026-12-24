// Shared by the quests of naturfag 10. trinn, akt 3 – Slektstreet: going in and out of the library's
// exhibition room (world/nat10_rooms.js, section «slekt»), our props in it (the table with the four
// forelimbs, Darwin's notebook on a lectern, the exhibits that fill the case as the act goes on),
// and travelling to and from Storfjellet (world/evo_world.js).
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { LIMBS, COLOURS } from '../../../ui/nat/evo_bein.js';

export const ROOM = 'utstilling';
export const isIn = G => G.inside() === ROOM;
export const npcFace = (from, to) => Math.atan2(to.x - from.x, to.z - from.z);
export function stand(G, p, look) { G.player.place(p.x, p.z, Math.atan2(-(look.x - p.x), -(look.z - p.z))); G.player.pitch = -0.08; }

// local places in the room (16 × 12, door in the south wall, our section on the east wall)
export const AT = { bord: [4.6, -3.9], bok: [6.6, 3.3], even: [5.4, 2.4], petter: [-1.6, 2.6], vilde: [-3.2, -0.6], mari: [1.8, 0.4] };

// ------------------------------------------------------------------ props, built on first entry
const std = o => new THREE.MeshStandardMaterial({ roughness: 0.8, ...o });
// the four forelimbs as small 3D bones, merged per part (four meshes); scale: metres per SVG unit
function limbs(scale) {
  const byPart = {};
  Object.values(LIMBS).forEach((list, i) => {
    for (const [part, pts, w] of list) {
      const r = Math.max(0.6, w * 0.32) * scale * 1.6;
      const P = pts.map(([x, y]) => new THREE.Vector3((i * 150 + x - 300) * scale, 0, (y - 80) * scale));
      const add = g => (byPart[part] ??= []).push(g);
      if (pts[0] === pts[1]) { const g = new THREE.SphereGeometry(r * 1.2, 6, 4); g.translate(P[0].x, r, P[0].z); add(g); continue; }
      for (let k = 1; k < P.length; k++) {
        const a = P[k - 1], b = P[k], len = a.distanceTo(b);
        const g = new THREE.CylinderGeometry(r, r, len + r, 6); g.rotateZ(Math.PI / 2);
        g.rotateY(-Math.atan2(b.z - a.z, b.x - a.x)); g.translate((a.x + b.x) / 2, r, (a.z + b.z) / 2); add(g);
      }
    }
  });
  const g = new THREE.Group(), meshes = {};
  for (const [part, list] of Object.entries(byPart)) {
    const merged = list.length > 1 ? mergeGeometries(list) : list[0];
    const m = new THREE.Mesh(merged, std({ color: 0xe8dcc0 })); g.add(m); meshes[part] = m;
  }
  g.userData.colour = on => { for (const [p, m] of Object.entries(meshes)) m.material.color.set(on ? COLOURS[p] : 0xe8dcc0); };
  return g;
}

function hareFigure() {
  const g = new THREE.Group(), fur = std({ color: 0xf4f4f0 });
  const add = (geo, x, y, z, rx = 0) => { const m = new THREE.Mesh(geo, fur); m.position.set(x, y, z); m.rotation.x = rx; g.add(m); };
  add(new THREE.BoxGeometry(0.13, 0.12, 0.23), 0, 0.1, 0); add(new THREE.BoxGeometry(0.1, 0.1, 0.11), 0, 0.17, 0.13);
  for (const s of [-1, 1]) add(new THREE.BoxGeometry(0.025, 0.12, 0.04), s * 0.025, 0.27, 0.11, -0.25);
  const base = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.03, 0.34), std({ color: 0x7a6650 })); base.position.y = 0.015; g.add(base);
  return g;
}
function fish(len, body, belly) {
  const g = new THREE.Group();
  const b = new THREE.Mesh(new THREE.SphereGeometry(0.5, 10, 6), std({ color: body })); b.scale.set(len * 0.22, len * 0.24, len); g.add(b);
  const u = new THREE.Mesh(new THREE.SphereGeometry(0.5, 10, 6), std({ color: belly })); u.scale.set(len * 0.18, len * 0.12, len * 0.8); u.position.y = -len * 0.07; g.add(u);
  const t = new THREE.Mesh(new THREE.ConeGeometry(len * 0.14, len * 0.25, 4), std({ color: body })); t.rotation.x = -Math.PI / 2; t.position.z = -len * 0.6; g.add(t);
  g.rotation.y = Math.PI / 2;
  return g;
}

function treeCard() {
  const c = document.createElement('canvas'); c.width = 256; c.height = 192;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#fbf8ef'; ctx.fillRect(0, 0, 256, 192);
  ctx.strokeStyle = '#3a7a3a'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  const tips = [40, 90, 140, 180, 220], names = ['røye', 'frosk', 'hare', 'sjimp.', 'menn.'];
  const trunkY = x => 176 - (x - 20) * 140 / 200;
  ctx.beginPath(); ctx.moveTo(20, 176); ctx.lineTo(220, 36); ctx.stroke();
  for (const x of tips) { ctx.beginPath(); ctx.moveTo(x, trunkY(x)); ctx.lineTo(x, 36); ctx.stroke(); }
  ctx.fillStyle = '#1d2433'; ctx.font = 'bold 18px system-ui, sans-serif'; ctx.textAlign = 'center';
  tips.forEach((x, i) => ctx.fillText(names[i], x, 24));
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  return new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.45), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9 }));
}

async function props(G, room) {
  if (room.userData?.evo) return room.userData.evo;
  const P = {};
  const [ox, oz] = room.origin, g = room.group;
  const wood = std({ color: 0x7a5a3a }), dark = std({ color: 0x2a2a2e }), cloth = std({ color: 0x2a3a4a });
  // the table with the four forelimbs
  const [tx, tz] = AT.bord;
  const table = new THREE.Group(); table.position.set(tx, 0, tz); g.add(table);
  const top = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.06, 0.9), wood); top.position.y = 0.8; table.add(top);
  const felt = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.01, 0.8), cloth); felt.position.y = 0.835; table.add(felt);
  for (const [x, z] of [[-1.05, -0.35], [1.05, -0.35], [-1.05, 0.35], [1.05, 0.35]]) { const l = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.8, 0.06), dark); l.position.set(x, 0.4, z); table.add(l); }
  P.bones = limbs(0.0034); P.bones.position.y = 0.84; table.add(P.bones);
  G.world.addBoxCollider(ox + tx, oz + tz, 2.3, 0.9, 0);
  room.spot('evo_bord', tx, tz + 1.0, 1.4, 'Forbeina på bordet');
  // a lectern with Darwin's notebook (a copy), open
  const [bx, bz] = AT.bok;
  const lect = new THREE.Group(); lect.position.set(bx, 0, bz); lect.rotation.y = -Math.PI / 2 - 0.4; g.add(lect);
  const post = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.0, 0.12), dark); post.position.y = 0.5; lect.add(post);
  const desk = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.04, 0.45), wood); desk.position.set(0, 1.05, 0); desk.rotation.x = -0.35; lect.add(desk);
  const page = std({ color: 0xf0e6cc });
  for (const s of [-1, 1]) { const p = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.02, 0.3), page); p.position.set(s * 0.115, 1.085, 0.01); p.rotation.set(-0.35, 0, s * -0.06); lect.add(p); }
  G.world.addCollider(ox + bx, oz + bz, 0.4);
  room.spot('evo_bok', bx - 1.0, bz - 0.2, 1.3, 'Notatboka');
  // the case: forelimbs, a hare, two chars, the tree of life – each shown when its quest is done
  const cg = room.caseGroup.slekt;
  P.caseBones = limbs(0.0017); P.caseBones.position.set(-0.3, 0.06, 0.14); P.caseBones.userData.colour(true); cg.add(P.caseBones);
  const stand = new THREE.Mesh(new THREE.BoxGeometry(1.08, 0.06, 0.34), dark); stand.position.set(-0.3, 0.03, 0.14); cg.add(stand);
  P.hare = hareFigure(); P.hare.scale.setScalar(1.5); P.hare.position.set(0.5, 0, 0.16); cg.add(P.hare);
  P.fish = new THREE.Group(); P.fish.position.set(-0.42, 0.14, -0.22); P.fish.scale.setScalar(1.3); cg.add(P.fish);
  const f1 = fish(0.34, 0x4a5a5a, 0xd8601a); f1.position.set(0, 0.06, -0.1); P.fish.add(f1);
  const f2 = fish(0.18, 0x3a3a3a, 0xb0a890); f2.position.set(0, 0, 0.12); P.fish.add(f2);
  P.tree = treeCard(); P.tree.position.set(0.36, 0.5, -0.32); cg.add(P.tree);
  (room.userData ??= {}).evo = P;
  return P;
}

// which exhibits are done, from the save
export function dress(G) {
  const room = G.rooms[ROOM], P = room?.userData?.evo; if (!P) return;
  const q = G.state.q, done = id => q[id]?.step === 'done';
  P.bones.userData.colour(done('bein'));
  P.caseBones.visible = done('bein'); P.hare.visible = done('seleksjon'); P.fish.visible = done('isolert');
  P.tree.visible = !!q.livetstre?.tree;
  room.showCase('slekt', done('bein'));
}

export async function goIn(G, { fade, place } = {}) {
  const enter = async () => {
    const room = await G.enterInterior(ROOM);
    await props(G, room); dress(G);
    place?.(room);
  };
  if (fade) await G.ui.fade(fade, enter); else await enter();
  return G.rooms[ROOM];
}
export function goOut(G) {
  const d = G.village.spots.bibliotek;
  G.exitInterior({ x: d.x, z: d.z, yaw: Math.atan2(-(d.x + 5), -(d.z - 22)) });
}
// outside the library door, Ingvild (and Even) wait
export function atLibrary(G, ids = ['ingvild', 'even']) {
  const d = G.village.spots.bibliotek, a = Math.atan2(d.x + 5, d.z - 22), side = [Math.cos(a), -Math.sin(a)];
  ids.forEach((id, i) => {
    const s = i ? -1.7 : 1.7, x = d.x + side[0] * s + Math.sin(a) * 1.2, z = d.z + side[1] * s + Math.cos(a) * 1.2;
    G.cast.get(id).place(x, z, a);
  });
}
// a saved game that continues inside the room: the room is already entered, our props are not
export async function ready(G, place) {
  const room = G.rooms[ROOM]; if (!room || !isIn(G)) return;
  await props(G, room); dress(G); place?.(room);
}
