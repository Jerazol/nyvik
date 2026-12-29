// Rooms for KRLE, loaded only when first entered (act.rooms in js/acts/krle/<act>.js):
//  skolebibliotek – the school library at Nyvik skole, where school librarian Hedda Brekke runs the
//                   podcast workshop «Undringspodden»: shelves, reading tables, a circle of chairs for
//                   philosophical conversations, a podcast corner with microphones and an ON AIR sign,
//                   Hedda's counter and a whiteboard.
//  heim           – a living room that serves as several families' homes. room.setProps(name) shows one
//                   prop set: 'stern' (candlesticks, books, a mezuzah on the door frame, a hanukkiah in the
//                   window), 'sivakumar' (a small home shrine with a brass lamp and flowers behind a glass
//                   door, a kolam pattern at the door) or 'torunn' (an Advent candlestick, a Bible and a
//                   hymn book on the table, an embroidered picture). Sacred objects are props to look at,
//                   never things the player picks up. null hides all sets.
// Same room interface as world/nat_rooms.js: built far away on a raised floor, the outdoor world is
// hidden while the player is inside (G.enterInterior in game.js).
//
// API (both rooms): room.spot(id, lx, lz, r, label), room.place(id, lx, lz, faceX, faceZ), room.world(lx, lz),
//   room.at (named standing places, local x/z), room.spawn, room.height.
// skolebibliotek: room.board(question, subtitle) – today's question on the whiteboard;
//   room.onAir(on) – the red sign over the podcast corner; spots kb_hedda (the counter), kb_mikrofon
//   (the podcast corner), kb_ring (the circle of chairs), kb_utgang (the door; quests take the player out
//   to the school door). room.at: hedda, desk, mic1, mic2, ring (eight places round the circle:
//   ring0 … ring7), a, b, c (by the tables).
// heim: room.setProps('stern' | 'sivakumar' | 'torunn' | null); spots hj_bord (the table), hj_hylle
//   (the shelf or shrine – only to look at), hj_utgang (the door). room.at: host, host2, guest, sofa1, sofa2.
import * as THREE from 'three';
import { Batcher, Kit, box, cyl } from './kit.js';
import { canvasTex } from './terrain.js';

const FLOOR = 200;
const ORIGIN = { skolebibliotek: [440, -480], heim: [520, -480] };
const SIZE = { skolebibliotek: [16, 12], heim: [10, 8] };
const HEIGHT = { skolebibliotek: 3.4, heim: 2.7 };

const std = o => new THREE.MeshStandardMaterial({ roughness: 0.8, ...o });
function picture(draw, w, h, px = 256) {
  const t = canvasTex(px, draw, { w: Math.round(px * w / h) });
  return new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: t, roughness: 0.9 }));
}

export function buildInterior(G, name) {
  const { world } = G;
  const [ox, oz] = ORIGIN[name], [w, d] = SIZE[name], H = HEIGHT[name];
  const group = new THREE.Group(); group.position.set(ox, FLOOR, oz); G.scene.add(group);
  const batch = new Batcher(), kit = new Kit(batch);
  const room = { name, group, spots: {}, origin: [ox, oz], height: H };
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
  const col = (lx, lz, r) => world.addCollider(ox + lx, oz + lz, r);
  const boxCol = (lx, lz, bw, bd) => world.addBoxCollider(ox + lx, oz + lz, bw, bd, 0);
  const add = (mesh, x, y, z, ry = 0, parent = group) => { mesh.position.set(x, y, z); mesh.rotation.y = ry; parent.add(mesh); return mesh; };

  const M = {
    wall: std({ color: name === 'heim' ? 0xece2cc : 0xe9e4d6 }), ceiling: std({ color: 0xf4f1ea }),
    floor: std({ color: name === 'heim' ? 0xa07a52 : 0x8a7a68, roughness: 0.6 }),
    wood: std({ color: 0xa8804e }), darkwood: std({ color: 0x6a4a2e }), dark: std({ color: 0x2a2a2e }),
    sofa: std({ color: 0x5a6a7a }), rug: std({ color: 0xa8543a }), chair: std({ color: 0x3a6a8a }), chair2: std({ color: 0xd89a3a }),
    foam: std({ color: 0x3a3e46, roughness: 1 }), metal: std({ color: 0xb0b4b8, metalness: 0.5, roughness: 0.35 }),
    brass: std({ color: 0xc8a040, metalness: 0.7, roughness: 0.3 }), white: std({ color: 0xf4f2ec }), red: std({ color: 0xb8302a }),
    candle: std({ color: 0xf6f0e0 }), green: std({ color: 0x3a7a3a }), flower: std({ color: 0xf0a020 }), flower2: std({ color: 0xe8e8e0 }),
    glass: new THREE.MeshStandardMaterial({ color: 0xd8ecf4, transparent: true, opacity: 0.3, roughness: 0.05 }),
    window: new THREE.MeshStandardMaterial({ color: 0xbcd6ee, emissive: 0x9ac0e8, emissiveIntensity: 0.6 }),
    panel: new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfff8ec, emissiveIntensity: 0.9 }),
    books: [0x8a3a2a, 0x2a4a7a, 0x3a6a3a, 0xc8a040, 0x5a3a6a, 0xd8d0c0].map(c => std({ color: c })),
  };

  // ---- shell: floor, walls, ceiling, windows on the west wall, the door in the south wall
  kit.put(box(w, 0.2, d), M.floor, 0, -0.1, 0);
  kit.put(box(w, 0.3, d), M.ceiling, 0, H, 0);
  for (const s of [-1, 1]) {
    kit.put(box(w, H, 0.3), M.wall, 0, H / 2, s * d / 2);
    kit.put(box(0.3, H, d), M.wall, s * w / 2, H / 2, 0);
    boxCol(0, s * d / 2, w, 0.6); boxCol(s * w / 2, 0, 0.6, d);
  }
  for (const z of name === 'heim' ? [-1.5, 1.5] : [-3.5, 0, 3.5]) kit.put(box(0.1, 1.4, 1.8), M.window, -w / 2 + 0.17, 1.6, z);
  kit.put(box(1.0, 2.1, 0.1), M.darkwood, 0, 1.05, d / 2 - 0.2);
  const lights = new THREE.Group(); group.add(lights);
  lights.add(new THREE.HemisphereLight(0xfff8ec, 0x7a6a5a, 1.7));
  const pl = new THREE.PointLight(0xfff0dc, 9, w * 1.3, 1.6); pl.position.set(0, H - 0.7, 0); lights.add(pl);
  const shelf = (x, z, ry, len, rows = 4, high = 2.1) => {           // a book shelf along a wall
    kit.push(x, 0, z, ry);
    kit.put(box(len, high, 0.4), M.wood, 0, high / 2, 0);
    for (let r = 0; r < rows; r++) for (let k = 0; k < Math.floor(len / 0.2); k++) {
      const h = 0.26 + ((k * 7 + r * 3) % 5) * 0.025;
      kit.put(box(0.1 + (k % 3) * 0.02, h, 0.26), M.books[(k + r * 2) % 6], -len / 2 + 0.15 + k * 0.2, 0.2 + r * (high - 0.3) / rows + h / 2, 0.08);
    }
    kit.pop();
  };

  if (name === 'skolebibliotek') {
    for (const [x, z] of [[-4, -3], [4, -3], [-4, 3], [4, 3]]) kit.put(box(2.2, 0.04, 0.7), M.panel, x, H - 0.17, z);
    // shelves on the north and east walls
    shelf(-4.5, -d / 2 + 0.4, 0, 5.4); shelf(2.6, -d / 2 + 0.4, 0, 4.2);
    boxCol(-4.5, -d / 2 + 0.4, 5.4, 0.6); boxCol(2.6, -d / 2 + 0.4, 4.2, 0.6);
    shelf(w / 2 - 0.4, 1.8, -Math.PI / 2, 4.6); boxCol(w / 2 - 0.4, 1.8, 0.6, 4.6);
    // the whiteboard on the north wall, between the shelves
    kit.put(box(2.6, 1.2, 0.05), M.white, 6.0 - 0.5, 1.7, -d / 2 + 0.2);
    const boardMesh = add(picture(() => {}, 2.5, 1.1, 256), 5.5, 1.7, -d / 2 + 0.23);
    room.board = (q, sub = '') => {
      const tex = boardMesh.material.map, c = tex.image, ctx = c.getContext('2d'), cw = c.width, ch = c.height;
      ctx.fillStyle = '#f8f8f4'; ctx.fillRect(0, 0, cw, ch); ctx.textAlign = 'center';
      const fit = (text, font, max, y) => { let n = max; do ctx.font = `${font} ${n--}px Georgia, serif`; while (ctx.measureText(text).width > cw - 30 && n > 9); ctx.fillText(text, cw / 2, y); };
      ctx.fillStyle = '#1a3a8a'; fit(q, 'italic bold', 34, ch * 0.4);
      ctx.fillStyle = '#7a3a8a'; fit(sub, 'italic', 22, ch * 0.72);
      tex.needsUpdate = true;
    };
    room.board('Hva lurer du på?', 'Undringspodden');
    // reading tables with chairs (east half)
    for (const [x, z] of [[2.6, 0.6], [2.6, 3.4]]) {
      kit.put(box(2.4, 0.06, 1.1), M.wood, x, 0.74, z);
      for (const sx of [-1, 1]) kit.put(box(0.06, 0.72, 0.9), M.darkwood, x + sx * 1.05, 0.37, z);
      for (const sx of [-0.7, 0.7]) for (const sz of [-1, 1]) { kit.put(box(0.42, 0.05, 0.42), M.chair, x + sx, 0.45, z + sz * 0.8); kit.put(box(0.42, 0.45, 0.05), M.chair, x + sx, 0.7, z + sz * 1.0); }
      boxCol(x, z, 2.5, 1.2);
    }
    // the circle of chairs for the philosophical conversation (west half)
    const RC = { x: -3.6, z: 1.6 }, R = 1.9;
    room.at = { hedda: [5.2, -3.2], desk: [5.2, -2.2], mic1: [-5.4, -3.1], mic2: [-4.2, -3.1], a: [1.4, 2.0], b: [3.8, 2.0], c: [2.6, -0.6] };
    for (let i = 0; i < 8; i++) {
      const a = i / 8 * Math.PI * 2, x = RC.x + Math.sin(a) * R, z = RC.z + Math.cos(a) * R;
      kit.push(x, 0, z, a + Math.PI);
      kit.put(box(0.44, 0.05, 0.44), i % 2 ? M.chair2 : M.chair, 0, 0.45, 0); kit.put(box(0.44, 0.4, 0.05), i % 2 ? M.chair2 : M.chair, 0, 0.68, -0.2);
      for (const [lx, lz] of [[-0.18, -0.18], [0.18, -0.18], [-0.18, 0.18], [0.18, 0.18]]) kit.put(box(0.04, 0.45, 0.04), M.dark, lx, 0.22, lz);
      kit.pop();
      room.at['ring' + i] = [RC.x + Math.sin(a) * (R - 0.45), RC.z + Math.cos(a) * (R - 0.45)];
      room.at['seat' + i] = [RC.x + Math.sin(a) * (R + 0.03), RC.z + Math.cos(a) * (R + 0.03)];   // on the chair itself
    }
    kit.put(cyl(R - 0.9, R - 0.9, 0.02, 24), M.rug, RC.x, 0.01, RC.z);
    room.ringCentre = RC;
    // the podcast corner (north-west): foam panels, a table with two microphones, headphones and a laptop
    const pc = { x: -4.8, z: -4.2 };
    for (let k = 0; k < 4; k++) kit.put(box(0.6, 0.6, 0.06), M.foam, pc.x - 0.9 + k * 0.62, 1.7, -d / 2 + 0.2);
    for (let k = 0; k < 3; k++) kit.put(box(0.06, 0.6, 0.6), M.foam, -w / 2 + 0.2, 1.7, pc.z + 0.1 + k * 0.62);
    kit.put(box(1.8, 0.05, 0.9), M.darkwood, pc.x, 0.74, pc.z + 0.2); for (const sx of [-0.8, 0.8]) kit.put(box(0.05, 0.72, 0.8), M.dark, pc.x + sx, 0.37, pc.z + 0.2);
    for (const sx of [-0.45, 0.45]) {
      kit.put(cyl(0.07, 0.09, 0.03, 10), M.dark, pc.x + sx, 0.78, pc.z + 0.2); kit.put(cyl(0.01, 0.01, 0.22, 6), M.metal, pc.x + sx, 0.9, pc.z + 0.2);
      kit.put(cyl(0.035, 0.035, 0.12, 10), M.dark, pc.x + sx, 1.04, pc.z + 0.24, 0, 0.5);
    }
    kit.put(box(0.34, 0.02, 0.24), M.dark, pc.x, 0.77, pc.z + 0.45); kit.put(box(0.34, 0.22, 0.02), M.dark, pc.x, 0.88, pc.z + 0.34, 0, -0.3);
    boxCol(pc.x, pc.z + 0.2, 1.9, 1.0);
    const sign = add(picture((ctx, cw, ch) => {
      ctx.fillStyle = '#2a0a0a'; ctx.fillRect(0, 0, cw, ch); ctx.fillStyle = '#ff4a3a'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.font = 'bold 120px system-ui'; ctx.fillText('PÅ LUFTA', cw / 2, ch / 2 + 6);
    }, 0.9, 0.24), pc.x, 2.35, -d / 2 + 0.2);
    sign.material.emissive = new THREE.Color(0xff3020); sign.material.emissiveMap = sign.material.map; sign.material.emissiveIntensity = 0;
    room.onAir = on => { sign.material.emissiveIntensity = on ? 1.2 : 0; };
    // a poster for the podcast by the door
    add(picture((ctx, cw, ch) => {
      ctx.fillStyle = '#3a2a5a'; ctx.fillRect(0, 0, cw, ch); ctx.fillStyle = '#f4d26a'; ctx.textAlign = 'center';
      ctx.font = 'bold 30px system-ui'; ctx.fillText('UNDRINGS-', cw / 2, 60); ctx.fillText('PODDEN', cw / 2, 96);
      ctx.fillStyle = '#fff'; ctx.font = '19px system-ui';
      ['Nyvik tenker,', 'tror og tviler'].forEach((t, i) => ctx.fillText(t, cw / 2, 140 + i * 26));
      ctx.font = '60px system-ui'; ctx.fillText('🎙️', cw / 2, 240);
    }, 0.7, 1.0), -1.6, 1.6, d / 2 - 0.17, Math.PI);
    // Hedda's counter (north-east), with a book return and a lamp
    const hc = { x: 5.2, z: -2.7 };
    kit.put(box(2.2, 1.0, 0.7), M.darkwood, hc.x, 0.5, hc.z); kit.put(box(2.3, 0.05, 0.8), M.wood, hc.x, 1.02, hc.z);
    for (let k = 0; k < 5; k++) kit.put(box(0.18, 0.04, 0.26), M.books[k], hc.x - 0.7, 1.06 + k * 0.045, hc.z);
    kit.put(cyl(0.08, 0.1, 0.04, 10), M.dark, hc.x + 0.6, 1.06, hc.z); kit.put(cyl(0.012, 0.012, 0.36, 6), M.metal, hc.x + 0.6, 1.24, hc.z);
    boxCol(hc.x, hc.z, 2.3, 0.8);
    room.spot('kb_hedda', hc.x, hc.z + 1.2, 1.6, 'Skranken');
    room.spot('kb_mikrofon', pc.x, pc.z + 1.4, 1.6, 'Podkasthjørnet');
    room.spot('kb_ring', RC.x + 0.2, RC.z + R + 0.9, 1.8, 'Samtalesirkelen');
    room.spot('kb_utgang', 0, d / 2 - 1.0, 1.4, 'Gå ut av skolebiblioteket');
    room.spawn = { ...room.world(0, d / 2 - 1.6), yaw: 0 };
  }

  if (name === 'heim') {
    kit.put(box(1.6, 0.04, 0.6), M.panel, 0, H - 0.17, 0);
    // sofa and rug (west), dining table with four chairs (east), a sideboard on the north wall
    kit.put(box(2.6, 0.02, 1.8), M.rug, -2.0, 0.01, 0.4);
    kit.put(box(2.2, 0.45, 0.85), M.sofa, -3.9, 0.3, 0.4, Math.PI / 2); kit.put(box(2.2, 0.5, 0.25), M.sofa, -4.35, 0.75, 0.4, Math.PI / 2);
    boxCol(-3.9, 0.4, 0.9, 2.2);
    kit.put(box(1.1, 0.4, 0.6), M.darkwood, -2.0, 0.2, 0.4);
    const tb = { x: 2.2, z: 0.6 };
    kit.put(box(1.8, 0.05, 1.0), M.wood, tb.x, 0.76, tb.z); for (const [sx, sz] of [[-0.8, -0.4], [0.8, -0.4], [-0.8, 0.4], [0.8, 0.4]]) kit.put(box(0.05, 0.74, 0.05), M.darkwood, tb.x + sx, 0.37, tb.z + sz);
    for (const [sx, sz, ry] of [[-0.45, -0.75, 0], [0.45, -0.75, 0], [-0.45, 0.75, Math.PI], [0.45, 0.75, Math.PI]]) {
      kit.push(tb.x + sx, 0, tb.z + sz, ry); kit.put(box(0.42, 0.05, 0.42), M.darkwood, 0, 0.45, 0); kit.put(box(0.42, 0.45, 0.05), M.darkwood, 0, 0.7, -0.2); kit.pop();
    }
    boxCol(tb.x, tb.z, 1.9, 1.1);
    const sb = { x: 0.6, z: -d / 2 + 0.35 };
    kit.put(box(2.0, 0.85, 0.45), M.darkwood, sb.x, 0.43, sb.z); boxCol(sb.x, sb.z, 2.1, 0.6);
    shelf(3.4, -d / 2 + 0.3, 0, 2.2, 3, 1.8); boxCol(3.4, -d / 2 + 0.3, 2.3, 0.5);
    kit.put(box(0.9, 0.8, 0.5), M.white, w / 2 - 0.5, 0.45, 2.6); // a small kitchen bench by the door
    // the prop sets, each its own small group (a few draw calls; only one is shown)
    const sets = {}, mk = nm => { const g = new THREE.Group(); group.add(g); g.visible = false; sets[nm] = g; return g; };
    const flushTo = (g, build) => { const b = new Batcher(), k = new Kit(b); build(k); b.flush(g, false); };
    // Stern: two candlesticks on the sideboard, a covered bread board on the table, a mezuzah on the door frame,
    // a hanukkiah (nine branches) in the window
    flushTo(mk('stern'), k => {
      for (const sx of [-0.25, 0.25]) { k.put(cyl(0.05, 0.07, 0.04, 10), M.metal, sb.x + sx, 0.88, sb.z); k.put(cyl(0.015, 0.02, 0.28, 8), M.metal, sb.x + sx, 1.03, sb.z); k.put(cyl(0.012, 0.012, 0.12, 6), M.candle, sb.x + sx, 1.23, sb.z); }
      k.put(box(0.5, 0.03, 0.3), M.darkwood, tb.x, 0.79, tb.z); k.put(box(0.42, 0.06, 0.24), M.white, tb.x, 0.83, tb.z);
      k.put(box(0.03, 0.14, 0.03), M.metal, 0.62, 1.4, d / 2 - 0.26, 0, 0, 0.35);
      k.put(box(0.5, 0.03, 0.08), M.brass, -w / 2 + 0.26, 1.05, -1.5, Math.PI / 2);
      for (let i = 0; i < 9; i++) k.put(cyl(0.008, 0.008, i === 4 ? 0.22 : 0.16, 5), M.brass, -w / 2 + 0.26, 1.13 + (i === 4 ? 0.03 : 0), -1.5 - 0.22 + i * 0.055);
    });
    // Sivakumar: a small home shrine on the shelf wall – a wooden cabinet with a glass door, a brass oil lamp,
    // flowers and framed pictures inside – and a kolam (a pattern of dots and lines) on the floor by the door
    {
      const g = mk('sivakumar');
      flushTo(g, k => {
        k.put(box(0.8, 0.9, 0.4), M.darkwood, sb.x, 1.3, sb.z); k.put(box(0.76, 0.86, 0.02), M.glass, sb.x, 1.3, sb.z + 0.21);
        k.put(cyl(0.06, 0.08, 0.03, 10), M.brass, sb.x, 0.92, sb.z); k.put(cyl(0.012, 0.012, 0.3, 6), M.brass, sb.x, 1.07, sb.z); k.put(cyl(0.07, 0.04, 0.03, 10), M.brass, sb.x, 1.23, sb.z);
        for (const sx of [-0.25, 0.25]) { k.put(box(0.16, 0.22, 0.02), M.brass, sb.x + sx, 1.32, sb.z - 0.1); k.put(cyl(0.04, 0.04, 0.03, 8), M.flower, sb.x + sx, 0.93, sb.z + 0.08); }
        for (let i = 0; i < 6; i++) k.put(cyl(0.025, 0.025, 0.02, 6), i % 2 ? M.flower : M.flower2, sb.x - 0.3 + i * 0.12, 0.88, sb.z + 0.12);
      });
      const kolam = add(picture((ctx, cw, ch) => {
        ctx.fillStyle = '#a07a52'; ctx.fillRect(0, 0, cw, ch); ctx.strokeStyle = '#f8f4ea'; ctx.fillStyle = '#f8f4ea'; ctx.lineWidth = 4;
        const n = 5, s = cw / (n + 1);
        for (let i = 1; i <= n; i++) for (let j = 1; j <= n; j++) { ctx.beginPath(); ctx.arc(i * s, j * s, 4, 0, 7); ctx.fill(); }
        for (let i = 1; i < n; i++) for (let j = 1; j < n; j++) { ctx.beginPath(); ctx.arc((i + 0.5) * s, (j + 0.5) * s, s * 0.48, 0, 7); ctx.stroke(); }
      }, 1.0, 1.0), 0, 0.015, d / 2 - 1.2, 0, g);
      kolam.rotation.x = -Math.PI / 2;
    }
    // Torunn: an Advent candlestick on the sideboard, a Bible and a hymn book on the table, an embroidered picture
    {
      const g = mk('torunn');
      flushTo(g, k => {
        k.put(box(0.6, 0.04, 0.16), M.darkwood, sb.x, 0.88, sb.z);
        for (let i = 0; i < 4; i++) k.put(cyl(0.025, 0.025, 0.18, 8), M.candle, sb.x - 0.21 + i * 0.14, 0.99, sb.z);
        k.put(box(0.2, 0.05, 0.26), M.darkwood, tb.x - 0.2, 0.81, tb.z); k.put(box(0.16, 0.04, 0.22), M.red, tb.x + 0.15, 0.8, tb.z + 0.05);
      });
      add(picture((ctx, cw, ch) => {
        ctx.fillStyle = '#f4ecd8'; ctx.fillRect(0, 0, cw, ch); ctx.strokeStyle = '#6a4a2e'; ctx.lineWidth = 14; ctx.strokeRect(0, 0, cw, ch);
        ctx.fillStyle = '#8a2a2a'; ctx.textAlign = 'center'; ctx.font = 'italic 34px Georgia, serif';
        ctx.fillText('Heim, kjære heim', cw / 2, ch * 0.42);
        ctx.fillStyle = '#3a6a3a'; for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.arc(40 + i * (cw - 80) / 8, ch * 0.72, 9, 0, 7); ctx.fill(); }
      }, 0.8, 0.55), 2.2, 1.7, -d / 2 + 0.17, 0, g);
    }
    room.setProps = nm => { for (const [k, g] of Object.entries(sets)) g.visible = k === nm; room.props = nm; };
    room.spot('hj_bord', tb.x - 1.4, tb.z, 1.5, 'Bordet');
    room.spot('hj_hylle', sb.x, sb.z + 1.2, 1.4, 'Skjenken');
    room.spot('hj_utgang', 0, d / 2 - 0.9, 1.3, 'Gå ut');
    room.at = { host: [2.2, -0.4], host2: [3.0, 1.6], guest: [1.0, 1.4], sofa1: [-3.3, -0.2], sofa2: [-3.3, 1.0] };
    room.spawn = { ...room.world(0, d / 2 - 1.4), yaw: 0 };
  }

  batch.flush(group, false);
  group.traverse(o => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = false; } });
  return room;
}
