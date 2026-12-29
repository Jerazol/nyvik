// Norsk 8. trinn, Akt 4 «Den siste siden»: Nyvik bibliotek's main hall, newly renovated, in the weeks before
// and at the reopening (docs/norsk-plan.md). Loaded only when first entered (act.rooms, room «festsal»).
//   north: a low stage with a big screen on the wall; in front of it three rows of chairs;
//   west: new shelves, the long work table with the «Lykta» pages (spot «bord»), a writing desk with a laptop («pc»);
//   east: a Christmas tree, the cake table and the table with the printed «Nyvik-boka» («boka»);
//   four revision stations on stands (st_modus, st_apning, st_slutt, st_sjanger), shown at the party.
// API (besides the usual room interface, as in world/nor_rooms.js):
//   room.screen(draw)   – redraw the screen: draw(ctx, w, h) on a 640×360 canvas
//   room.party(on)      – the reopening: garland, banner, stations, cake and Nyvik-boka on; moving boxes off
//   room.lykta(on)      – the manuscript pages on the work table
//   room.at             – where people stand (local x, z); room.at.publikum: seats facing the stage
import * as THREE from 'three';
import { Batcher, Kit, box, cyl } from './kit.js';
import { canvasTex } from './terrain.js';

const FLOOR = 200, ORIGIN = { festsal: [1020, -560] }, SIZE = { festsal: [16, 12] }, HEIGHT = 3.6;
const std = o => new THREE.MeshStandardMaterial({ roughness: 0.82, ...o });

function signMesh(w, h, draw, px = 512) {
  const tex = canvasTex(Math.round(px * h / w), draw, { w: px });
  return new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9 }));
}
const fit = (ctx, t, max, maxW, weight = 'bold') => { let n = max; do ctx.font = `${weight} ${n--}px system-ui, sans-serif`; while (ctx.measureText(t).width > maxW && n > 9); };

export const STATIONS = {
  st_modus:   { x: -7.2, z: -1.0, ry: Math.PI / 2, title: 'Fire måtar å fortelje på', colour: '#3a6a8a' },
  st_apning:  { x: -7.2, z: 2.6, ry: Math.PI / 2, title: 'Gode opningar', colour: '#8a5a2a' },
  st_slutt:   { x: 7.2, z: 0.2, ry: -Math.PI / 2, title: 'Åpne og lukkede slutter', colour: '#6a3a6a' },
  st_sjanger: { x: 7.2, z: 3.4, ry: -Math.PI / 2, title: 'Skjønnlitteratur og sakprosa', colour: '#3a6a3a' },
};

export function buildInterior(G, name) {
  const { world } = G;
  const [ox, oz] = ORIGIN[name], [w, d] = SIZE[name], H = HEIGHT;
  const group = new THREE.Group(); group.position.set(ox, FLOOR, oz); G.scene.add(group);
  const batch = new Batcher(), kit = new Kit(batch);
  const partyB = new Batcher(), partyK = new Kit(partyB), boxesB = new Batcher(), boxesK = new Kit(boxesB);
  const room = { name, group, spots: {}, origin: [ox, oz], height: H };
  room.contains = (x, z) => Math.abs(x - ox) < w / 2 + 1 && Math.abs(z - oz) < d / 2 + 1;
  room.world = (lx, lz) => ({ x: ox + lx, z: oz + lz });
  room.spot = (id, lx, lz, r, label) => { const s = { id, x: ox + lx, z: oz + lz, r, label }; room.spots[id] = s; G.village.spots[id] = s; };
  room.unspot = id => { delete room.spots[id]; delete G.village.spots[id]; };
  room.place = (id, lx, lz, faceX = 0, faceZ = 0) => {
    const n = G.cast.get(id); n.place(ox + lx, oz + lz, Math.atan2(faceX - lx, faceZ - lz)); n.root.visible = true; n.show(true); return n;
  };
  // room.sit(…same as place…): seat the person on a chair whose seat centre is at (lx, lz)
  room.sit = (id, lx, lz, faceX = 0, faceZ = 0, seatH) => { room.place(id, lx, lz, faceX, faceZ); const n = G.cast.get(id); n.sit(n.root.position.x, n.root.position.z, n.faceAngle, seatH); return n; };
  world.addZone(ox - w / 2 - 2, ox + w / 2 + 2, oz - d / 2 - 2, oz + d / 2 + 2);
  world.addPlatform(ox - w / 2 - 1, ox + w / 2 + 1, oz - d / 2 - 1, oz + d / 2 + 1, FLOOR);
  const col = (lx, lz, bw, bd) => world.addBoxCollider(ox + lx, oz + lz, bw, bd, 0);
  const add = (mesh, x, y, z, ry = 0, parent = group) => { mesh.position.set(x, y, z); mesh.rotation.y = ry; parent.add(mesh); return mesh; };

  const M = {
    floor: std({ color: 0xc8a878, roughness: 0.55 }), wall: std({ color: 0xf4efe2 }), accent: std({ color: 0x2a5a6a }), ceiling: std({ color: 0xf8f4ec }),
    wood: std({ color: 0xa07a4e }), dark: std({ color: 0x2a2a2e }), stage: std({ color: 0x5a3a2a }), chair: std({ color: 0x3a6a8a }),
    green: std({ color: 0x2a5a32 }), card: std({ color: 0xc8a060 }), cloth: std({ color: 0xf4f0f0 }), cake: std({ color: 0xf0d8b0 }), red: std({ color: 0xb83030 }),
    panel: new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfff4e4, emissiveIntensity: 0.9 }),
    books: [0x8a3a2a, 0x2a4a7a, 0x3a6a3a, 0xc8a040, 0x5a3a6a, 0xd8d0c0].map(c => std({ color: c })),
  };

  // ---- shell, the door in the south wall
  kit.put(box(w, 0.2, d), M.floor, 0, -0.1, 0);
  kit.put(box(w, 0.3, d), M.ceiling, 0, H, 0);
  for (const [x, z] of [[-4, -2.5], [4, -2.5], [-4, 2.5], [4, 2.5]]) kit.put(box(2.0, 0.04, 0.6), M.panel, x, H - 0.17, z);
  for (const s of [-1, 1]) {
    kit.put(box(w, H, 0.3), M.wall, 0, H / 2, s * d / 2);
    kit.put(box(0.3, H, d), M.wall, s * w / 2, H / 2, 0);
    col(0, s * d / 2, w, 0.6); col(s * w / 2, 0, 0.6, d);
  }
  kit.put(box(w - 0.4, 0.9, 0.05), M.accent, 0, 0.45, d / 2 - 0.17);
  kit.put(box(1.4, 2.4, 0.1), M.dark, 0, 1.2, d / 2 - 0.2);                       // the door
  const lights = new THREE.Group(); group.add(lights);
  lights.add(new THREE.HemisphereLight(0xfff8ec, 0x6a5a4a, 1.7));
  const pl = new THREE.PointLight(0xfff0dc, 10, w * 1.3, 1.6); pl.position.set(0, H - 0.8, 0); lights.add(pl);

  // ---- the stage and the screen
  kit.put(box(6.4, 0.35, 2.2), M.stage, 0, 0.175, -d / 2 + 1.25); col(0, -d / 2 + 1.25, 6.4, 2.2);
  kit.put(box(0.9, 1.1, 0.5), M.wood, 2.2, 0.9, -d / 2 + 1.4);                    // a lectern on the stage
  kit.put(box(3.6, 2.1, 0.06), M.dark, 0, 1.9, -d / 2 + 0.2);
  const scr = canvasTex(360, () => {}, { w: 640 });
  const screen = add(new THREE.Mesh(new THREE.PlaneGeometry(3.4, 1.9), new THREE.MeshStandardMaterial({ map: scr, emissive: 0xffffff, emissiveMap: scr, emissiveIntensity: 0.55 })), 0, 1.9, -d / 2 + 0.24);
  room.screen = draw => { const c = scr.image; draw(c.getContext('2d'), c.width, c.height); scr.needsUpdate = true; };
  room.screen((ctx, cw, ch) => {
    ctx.fillStyle = '#1d3340'; ctx.fillRect(0, 0, cw, ch); ctx.fillStyle = '#f4e8c8'; ctx.textAlign = 'center';
    fit(ctx, 'Nyvik bibliotek', 56, cw - 60); ctx.fillText('Nyvik bibliotek', cw / 2, ch * 0.45);
    ctx.fillStyle = '#c8d8e0'; fit(ctx, 'Opnar før jul', 30, cw - 60, 'normal'); ctx.fillText('Opnar før jul', cw / 2, ch * 0.64);
  });
  room.spot('scene', 0, -2.9, 1.8, 'Scenen');
  void screen;

  // ---- chairs facing the stage
  const seats = [];
  for (let r = 0; r < 3; r++) for (let k = 0; k < 5; k++) {
    if (k === 2) continue;                                                         // an aisle in the middle
    const x = -2.6 + k * 1.3, z = -1.2 + r * 1.15;
    kit.put(box(0.48, 0.06, 0.46), M.chair, x, 0.46, z); kit.put(box(0.48, 0.5, 0.06), M.chair, x, 0.72, z + 0.21);
    for (const sx of [-0.2, 0.2]) for (const sz of [-0.19, 0.19]) kit.put(box(0.04, 0.46, 0.04), M.dark, x + sx, 0.23, z + sz);
    col(x, z, 0.5, 0.5); seats.push([x, z - 0.55]);
  }

  // ---- shelves (west wall, north part) and the work table with the manuscript
  const shelf = (x, z, len, ry, rows = 5) => {
    kit.push(x, 0, z, ry);
    kit.put(box(len, 2.0, 0.45), M.wood, 0, 1.0, 0);
    for (let r = 0; r < rows; r++) for (let k = 0; k < Math.floor(len / 0.24); k++) {
      if ((k * 7 + r * 3) % 13 === 0) continue;
      kit.put(box(0.07 + (k % 3) * 0.025, 0.3 + (k % 2) * 0.04, 0.3), M.books[(k + r * 2) % 6], -len / 2 + 0.16 + k * 0.24, 0.27 + r * 0.38, 0.1);
    }
    kit.pop();
  };
  shelf(-w / 2 + 0.4, -4.0, 3.4, Math.PI / 2); col(-w / 2 + 0.4, -4.0, 0.6, 3.5);
  shelf(w / 2 - 0.4, -2.0, 2.6, -Math.PI / 2); col(w / 2 - 0.4, -2.0, 0.6, 2.7);
  kit.put(box(2.8, 0.08, 1.0), M.wood, -4.4, 0.76, 4.2);
  for (const sx of [-1.25, 1.25]) for (const sz of [-0.4, 0.4]) kit.put(box(0.06, 0.74, 0.06), M.dark, -4.4 + sx, 0.37, 4.2 + sz);
  col(-4.4, 4.2, 2.9, 1.1);
  room.spot('bord', -4.4, 3.1, 1.6, 'Arbeidsbordet');
  const lykta = new THREE.Group(); group.add(lykta); lykta.visible = false;
  { const paper = std({ color: 0xe8dcc0 });
    for (let k = 0; k < 8; k++) { const p = new THREE.Mesh(new THREE.BoxGeometry(0.21, 0.005, 0.29), paper); p.position.set(-5.2 + (k % 4) * 0.36, 0.81 + Math.floor(k / 4) * 0.006, 4.0 + Math.floor(k / 4) * 0.34); p.rotation.y = (k % 3 - 1) * 0.15; lykta.add(p); }
    const lamp = new THREE.PointLight(0xffe0a0, 1.6, 2.6, 2); lamp.position.set(-4.6, 1.6, 4.2); lykta.add(lamp); }
  room.lykta = on => { lykta.visible = on; };
  // the writing desk with a laptop (north-west, beside the shelf)
  kit.put(box(1.4, 0.06, 0.7), M.wood, -6.2, 0.74, -1.4); kit.put(box(1.3, 0.72, 0.06), M.dark, -6.2, 0.37, -1.7);
  kit.put(box(0.42, 0.02, 0.3), M.dark, -6.2, 0.78, -1.4); kit.put(box(0.42, 0.28, 0.02), M.dark, -6.2, 0.92, -1.56, 0.0, -0.2);
  col(-6.2, -1.4, 1.5, 0.8);
  room.spot('pc', -6.2, -0.4, 1.4, 'Skrivepulten');

  // ---- east: the Christmas tree
  { const x = 6.4, z = -4.6;
    kit.put(cyl(0.1, 0.12, 0.5, 6), M.wood, x, 0.25, z);
    [[1.0, 1.0, 0.75], [0.8, 0.9, 1.45], [0.55, 0.8, 2.05], [0.3, 0.6, 2.55]].forEach(([r, h, y]) => kit.put(new THREE.ConeGeometry(r, h, 8), M.green, x, y, z));
    col(x, z, 1.8, 1.8); }

  // ---- the party layer: garland, banner, cake table, Nyvik-boka, the four stations
  const party = new THREE.Group(); group.add(party);
  { // the garland: little lamps along the north and side walls (one instanced mesh)
    const n = 60, im = new THREE.InstancedMesh(new THREE.SphereGeometry(0.05, 6, 4), new THREE.MeshStandardMaterial({ color: 0xffe0a0, emissive: 0xffc060, emissiveIntensity: 2 }), n);
    const m4 = new THREE.Matrix4();
    for (let i = 0; i < n; i++) {                                    // half along the west wall, half along the east wall
      const side = i < n / 2 ? -1 : 1, t = (i % (n / 2)) / (n / 2 - 1), z = -d / 2 + 0.4 + t * (d - 0.8), y = H - 0.3 - Math.abs(Math.sin(t * Math.PI * 5)) * 0.35;
      m4.makeTranslation(side * (w / 2 - 0.2), y, z); im.setMatrixAt(i, m4);
    }
    party.add(im);
    // the tree's lamps and a star
    const tl = new THREE.InstancedMesh(new THREE.SphereGeometry(0.05, 6, 4), new THREE.MeshStandardMaterial({ color: 0xff8060, emissive: 0xff6040, emissiveIntensity: 1.6 }), 14);
    for (let i = 0; i < 14; i++) { const a = i * 2.4, y = 0.6 + i * 0.14, r = 0.95 - i * 0.055; m4.makeTranslation(6.4 + Math.cos(a) * r, y, -4.6 + Math.sin(a) * r); tl.setMatrixAt(i, m4); }
    party.add(tl);
    const star = new THREE.Mesh(new THREE.OctahedronGeometry(0.16), new THREE.MeshStandardMaterial({ color: 0xffe080, emissive: 0xffc040, emissiveIntensity: 1.5 }));
    star.position.set(6.4, 2.95, -4.6); party.add(star);
    const banner = signMesh(5.4, 0.55, (ctx, cw, ch) => {
      ctx.fillStyle = '#2a5a6a'; ctx.fillRect(0, 0, cw, ch); ctx.fillStyle = '#f4e8c8'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      fit(ctx, 'Velkomen til nye Nyvik bibliotek!', 40, cw - 30); ctx.fillText('Velkomen til nye Nyvik bibliotek!', cw / 2, ch / 2 + 2);
    });
    add(banner, 0, 3.22, -d / 2 + 0.22, 0, party);
    // the cake table and the table with Nyvik-boka
    partyK.put(box(1.8, 0.06, 0.8), M.cloth, 5.6, 0.76, 1.8); partyK.put(box(1.7, 0.72, 0.7), M.cloth, 5.6, 0.37, 1.8);
    partyK.put(cyl(0.25, 0.25, 0.14, 12), M.cake, 5.3, 0.86, 1.8); partyK.put(cyl(0.05, 0.05, 0.2, 6), M.red, 5.95, 0.89, 1.7); partyK.put(cyl(0.05, 0.05, 0.2, 6), M.red, 6.1, 0.89, 1.95);
    partyK.put(box(1.6, 0.06, 0.8), M.wood, 4.6, 0.76, 4.6); partyK.put(box(1.5, 0.72, 0.7), M.wood, 4.6, 0.37, 4.6);
    for (let k = 0; k < 6; k++) partyK.put(box(0.24, 0.035, 0.32), M.books[k % 2 ? 1 : 3], 4.1 + (k % 3) * 0.42, 0.81 + Math.floor(k / 3) * 0.04, 4.55);
    // the stations: a stand with a poster each
    for (const [id, S] of Object.entries(STATIONS)) {
      partyK.push(S.x, 0, S.z, S.ry);
      partyK.put(box(0.06, 1.4, 0.06), M.dark, -0.5, 0.7, 0); partyK.put(box(0.06, 1.4, 0.06), M.dark, 0.5, 0.7, 0);
      partyK.pop();
      const p = signMesh(1.1, 0.8, (ctx, cw, ch) => {
        ctx.fillStyle = '#fbf8ef'; ctx.fillRect(0, 0, cw, ch); ctx.fillStyle = S.colour; ctx.fillRect(0, 0, cw, 70);
        ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; fit(ctx, 'Stasjon', 26, cw - 20); ctx.fillText('Stasjon', cw / 2, 46);
        ctx.fillStyle = '#1d2433'; const words = S.title.split(' '); let line = '', y = 140;
        ctx.font = 'bold 40px system-ui, sans-serif';
        for (const wd of words) { if (ctx.measureText(line + wd).width > cw - 40 && line) { ctx.fillText(line.trim(), cw / 2, y); y += 50; line = ''; } line += wd + ' '; }
        ctx.fillText(line.trim(), cw / 2, y);
      }, 512);
      const along = [Math.cos(S.ry), -Math.sin(S.ry)], inward = [Math.sin(S.ry), Math.cos(S.ry)];
      void along;
      add(p, S.x + inward[0] * 0.04, 1.2, S.z + inward[1] * 0.04, S.ry, party);
      col(S.x, S.z, 0.4, 0.4);
    }
    partyB.flush(party, false);
  }
  // ---- moving boxes before the reopening (hidden at the party)
  const boxes = new THREE.Group(); group.add(boxes);
  for (const [x, z, s] of [[5.2, 1.6, 1], [5.8, 2.2, 0.8], [4.6, 4.4, 1], [5.4, 4.9, 0.9], [6.6, 3.6, 0.8]]) boxesK.put(box(0.6 * s, 0.45 * s, 0.45 * s), M.card, x, 0.225 * s, z, (x * 3) % 1);
  boxesB.flush(boxes, false);
  room.party = on => {
    party.visible = on; boxes.visible = !on;
    for (const [id, S] of Object.entries(STATIONS)) { if (on) room.spot(id, S.x + Math.sin(S.ry) * 1.1, S.z + Math.cos(S.ry) * 1.1, 1.3, `Stasjon: ${S.title}`); else room.unspot(id); }
    if (on) room.spot('boka', 4.6, 3.5, 1.4, 'Nyvik-boka'); else room.unspot('boka');
  };
  room.party(false);

  room.spot('ut_festsal', 0, d / 2 - 1.0, 1.4, 'Gå ut av biblioteket');
  room.at = {
    ragna: [-4.4, 3.0], ragnaScene: [-1.2, -3.0], gudrun: [-3.4, 2.8], guro: [-1.4, -2.6], pc: [-6.2, -0.6],
    tiril: [-5.6, 2.6], petter: [-2.8, 3.4], kaja: [-5.8, 1.4], even: [2.8, 2.4], sander: [3.6, 2.8],
    boka: [4.0, 3.2], kake: [5.0, 1.0], publikum: seats,
  };
  room.spawn = { ...room.world(0, d / 2 - 1.6), yaw: 0 };

  batch.flush(group, false);
  group.traverse(o => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = false; } });
  return room;
}
