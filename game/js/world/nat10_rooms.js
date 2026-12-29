// Naturfag 10. trinn: the library's exhibition room «Nyvik gjennom 4,6 milliardar år», shared by the
// three 10th-grade acts (Jorda, Arven, Slektstreet). Loaded only when first entered (act.rooms).
// Three sections, each with a wall title, a display case on a plinth and a label board in front of it:
//   jorda (west wall), arven (north wall), slekt (east wall).
// The south wall has bookshelves and the door. API for the quests:
//   room.label(section, title, lines)  – write the pupil's labels on the board (lines: up to 4 strings)
//   room.showCase(section, on)          – light up a finished case (a warm glow and the exhibits shown)
//   room.caseGroup[section]             – a THREE.Group inside the case for an act's own exhibits
// Spots: case_jorda, case_arven, case_slekt, ut_utgang (the door). room.at: places for people.
// Same room interface as world/nat_rooms.js (built far away on a raised floor; G.enterInterior).
import * as THREE from 'three';
import { Batcher, Kit, box, cyl } from './kit.js';
import { canvasTex } from './terrain.js';

const FLOOR = 200, ORIGIN = { utstilling: [200, -560] }, SIZE = { utstilling: [16, 12] }, HEIGHT = 3.6;
const SECTIONS = {
  jorda: { title: 'Kvar kjem Nyvik frå?', sub: 'Jorda og universet', x: -6.2, z: 0, ry: Math.PI / 2, colour: '#8a4a2a' },
  arven: { title: 'Kvifor liknar vi – og kvifor ikkje?', sub: 'Arv og gen', x: 0, z: -4.2, ry: 0, colour: '#2a5a8a' },
  slekt: { title: 'Alt levande er i slekt', sub: 'Evolusjon', x: 6.2, z: 0, ry: -Math.PI / 2, colour: '#3a7a3a' },
};
const std = o => new THREE.MeshStandardMaterial({ roughness: 0.8, ...o });

// a canvas board that can be redrawn: returns { mesh, draw(fn) }
function board(w, h, px = 512) {
  const tex = canvasTex(Math.round(px * h / w), () => {}, { w: px });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9 }));
  return { mesh, draw(fn) { const c = tex.image; fn(c.getContext('2d'), c.width, c.height); tex.needsUpdate = true; } };
}
const fitText = (ctx, text, font, max, maxW, x, y) => { let n = max; do ctx.font = `${font} ${n--}px system-ui, sans-serif`; while (ctx.measureText(text).width > maxW && n > 9); ctx.fillText(text, x, y); };

export function buildInterior(G, name) {
  const { world } = G;
  const [ox, oz] = ORIGIN[name], [w, d] = SIZE[name], H = HEIGHT;
  const group = new THREE.Group(); group.position.set(ox, FLOOR, oz); G.scene.add(group);
  const batch = new Batcher(), kit = new Kit(batch);
  const room = { name, group, spots: {}, origin: [ox, oz], height: H, caseGroup: {} };
  room.contains = (x, z) => Math.abs(x - ox) < w / 2 + 1 && Math.abs(z - oz) < d / 2 + 1;
  room.world = (lx, lz) => ({ x: ox + lx, z: oz + lz });
  room.spot = (id, lx, lz, r, label) => { const s = { id, x: ox + lx, z: oz + lz, r, label }; room.spots[id] = s; G.village.spots[id] = s; };
  room.place = (id, lx, lz, faceX = 0, faceZ = 0) => {
    const n = G.cast.get(id); n.place(ox + lx, oz + lz, Math.atan2(faceX - lx, faceZ - lz)); n.root.visible = true; n.show(true); return n;
  };
  // room.sit(…same as place…): seat the person on a chair whose seat centre is at (lx, lz)
  room.sit = (id, lx, lz, faceX = 0, faceZ = 0, seatH) => { room.place(id, lx, lz, faceX, faceZ); const n = G.cast.get(id); n.sit(n.root.position.x, n.root.position.z, n.faceAngle, seatH); return n; };
  world.addZone(ox - w / 2 - 2, ox + w / 2 + 2, oz - d / 2 - 2, oz + d / 2 + 2);
  world.addPlatform(ox - w / 2 - 1, ox + w / 2 + 1, oz - d / 2 - 1, oz + d / 2 + 1, FLOOR);
  const boxCol = (lx, lz, bw, bd) => world.addBoxCollider(ox + lx, oz + lz, bw, bd, 0);
  const add = (mesh, x, y, z, ry = 0) => { mesh.position.set(x, y, z); mesh.rotation.y = ry; group.add(mesh); return mesh; };

  const M = {
    floor: std({ color: 0x9a7a5a, roughness: 0.55 }), wall: std({ color: 0xece6d8 }), ceiling: std({ color: 0xf4f0e8 }),
    plinth: std({ color: 0x2a2e34, roughness: 0.5 }), wood: std({ color: 0x7a5a3a }), dark: std({ color: 0x2a2a2e }),
    glass: new THREE.MeshStandardMaterial({ color: 0xd8ecf4, transparent: true, opacity: 0.22, roughness: 0.05 }),
    panel: new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfff4e4, emissiveIntensity: 0.9 }),
    books: [0x8a3a2a, 0x2a4a7a, 0x3a6a3a, 0xc8a040, 0x5a3a6a].map(c => std({ color: c })),
    bench: std({ color: 0x5a4a3a }),
  };

  // ---- shell, with the door in the south wall
  kit.put(box(w, 0.2, d), M.floor, 0, -0.1, 0);
  kit.put(box(w, 0.3, d), M.ceiling, 0, H, 0);
  for (const [x, z] of [[-4, -2.5], [4, -2.5], [-4, 2.5], [4, 2.5], [0, 0]]) kit.put(box(2.0, 0.04, 0.6), M.panel, x, H - 0.17, z);
  for (const s of [-1, 1]) {
    kit.put(box(w, H, 0.3), M.wall, 0, H / 2, s * d / 2);
    kit.put(box(0.3, H, d), M.wall, s * w / 2, H / 2, 0);
    boxCol(0, s * d / 2, w, 0.6); boxCol(s * w / 2, 0, 0.6, d);
  }
  kit.put(box(1.2, 2.3, 0.1), M.dark, 0, 1.15, d / 2 - 0.2);
  const lights = new THREE.Group(); group.add(lights);
  lights.add(new THREE.HemisphereLight(0xfff8ec, 0x6a5a4a, 1.6));
  const pl = new THREE.PointLight(0xfff0dc, 10, w * 1.3, 1.6); pl.position.set(0, H - 0.8, 0); lights.add(pl);

  // ---- bookshelves along the south wall, a reading bench in the middle
  for (const sx of [-1, 1]) {
    const x = sx * 4.6;
    kit.put(box(4.4, 2.2, 0.4), M.wood, x, 1.1, d / 2 - 0.4);
    boxCol(x, d / 2 - 0.4, 4.4, 0.6);
    for (let r = 0; r < 4; r++) for (let k = 0; k < 16; k++) kit.put(box(0.08 + (k % 3) * 0.02, 0.36, 0.26), M.books[(k + r * 2) % 5], x - 2.0 + k * 0.26, 0.35 + r * 0.52, d / 2 - 0.55);
  }
  kit.put(box(2.4, 0.45, 0.5), M.bench, 0, 0.225, 1.6); boxCol(0, 1.6, 2.4, 0.6);

  // ---- the three sections: a wall title, a case on a plinth, and a label board on a stand in front
  room.labelBoard = {};
  for (const [id, S] of Object.entries(SECTIONS)) {
    const along = [Math.cos(S.ry), -Math.sin(S.ry)], inward = [Math.sin(S.ry), Math.cos(S.ry)];
    const wallX = S.x - inward[0] * 0.25, wallZ = S.z - inward[1] * 0.25;
    // the title on the wall
    const t = board(4.2, 0.9);
    t.draw((ctx, cw, ch) => {
      ctx.fillStyle = S.colour; ctx.fillRect(0, 0, cw, ch); ctx.fillStyle = '#fff'; ctx.textAlign = 'center';
      fitText(ctx, S.title, 'bold', 46, cw - 30, cw / 2, ch * 0.5);
      ctx.fillStyle = '#f4e8c8'; fitText(ctx, S.sub, 'italic', 26, cw - 30, cw / 2, ch * 0.84);
    });
    add(t.mesh, wallX + inward[0] * 0.08, 2.75, wallZ + inward[1] * 0.08, S.ry);
    // the case
    const cx = S.x + inward[0] * 0.9, cz = S.z + inward[1] * 0.9;
    kit.put(box(1.8, 0.9, 0.9), M.plinth, cx, 0.45, cz, S.ry);
    kit.put(box(1.76, 0.8, 0.86), M.glass, cx, 1.31, cz, S.ry);
    boxCol(cx, cz, Math.abs(along[0]) > 0.5 ? 1.9 : 1.0, Math.abs(along[0]) > 0.5 ? 1.0 : 1.9);
    const g = new THREE.Group(); g.position.set(cx, 0.92, cz); g.rotation.y = S.ry; group.add(g);
    room.caseGroup[id] = g;
    const glow = new THREE.PointLight(0xffe0a0, 0, 3, 2); glow.position.set(cx, 2.1, cz); group.add(glow);
    g.userData.glow = glow;
    // the label board in front of the case, on a stand, facing the room
    const bx = S.x + inward[0] * 1.75, bz = S.z + inward[1] * 1.75;
    kit.put(cyl(0.03, 0.03, 1.0, 6), M.dark, bx, 0.5, bz);
    const lb = board(0.9, 0.62, 384);
    const m = add(lb.mesh, bx + inward[0] * 0.02, 1.15, bz + inward[1] * 0.02, S.ry);
    m.rotation.x = -0.35; m.rotation.order = 'YXZ';
    room.labelBoard[id] = lb;
    room.spot('case_' + id, S.x + inward[0] * 2.6, S.z + inward[1] * 2.6, 1.6, `Montre: ${S.sub}`);
  }
  room.label = (id, title, lines = []) => room.labelBoard[id].draw((ctx, cw, ch) => {
    ctx.fillStyle = '#fbf8ef'; ctx.fillRect(0, 0, cw, ch); ctx.strokeStyle = SECTIONS[id].colour; ctx.lineWidth = 8; ctx.strokeRect(4, 4, cw - 8, ch - 8);
    ctx.fillStyle = '#1d2433'; ctx.textAlign = 'left';
    fitText(ctx, title, 'bold', 28, cw - 40, 20, 42);
    ctx.font = '17px system-ui, sans-serif';
    // wrap each line to the board's width
    let y = 76;
    for (const l of lines) {
      let row = '';
      for (const word of String(l).split(' ')) {
        if (ctx.measureText(row + word).width > cw - 40 && row) { ctx.fillText(row, 20, y); y += 21; row = ''; }
        row += word + ' ';
      }
      ctx.fillText(row, 20, y); y += 27;
      if (y > ch - 10) break;
    }
  });
  room.showCase = (id, on = true) => { const g = room.caseGroup[id]; g.visible = on; g.userData.glow.intensity = on ? 3 : 0; };
  for (const id of Object.keys(SECTIONS)) { room.label(id, SECTIONS[id].sub, ['Kjem snart.']); room.showCase(id, false); }

  room.spot('ut_utgang', 0, d / 2 - 1.0, 1.4, 'Gå ut av biblioteket');
  // where people stand (local x, z): a guide by each case and the class in the middle
  room.at = { ingvild: [0, -1.2], jorda: [-3.4, -1.6], arven: [1.6, -2.2], slekt: [3.4, 1.6], a: [-1.4, 0.6], b: [1.4, 0.6], c: [-2.4, 2.6], d: [2.4, 2.6] };
  room.spawn = { ...room.world(0, d / 2 - 1.6), yaw: 0 };

  batch.flush(group, false);
  group.traverse(o => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = false; } });
  return room;
}
