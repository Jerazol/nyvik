// KRLE 8. trinn, Akt IV «Minnet»: two interiors (same interface as world/krle_rooms.js).
//   riksforsamling – a wooden assembly hall reached through the law stone. room.setYear(1814 | 1851) switches
//     the dressing: 1814 the national assembly at Eidsvoll (candles, a banner «Eidsvoll 1814»), 1851 the
//     Storting in Christiania (a painted wall, a banner «Stortinget 1851»). Benches face the president's table.
//     Spots: rf_paragraf (the president's table, where § 2 is read out), rf_a, rf_b, rf_c (three places in
//     the benches), rf_urne (the ballot box), rf_utgang (back through the law stone).
//     room.at: president, a, b, c, d.
//   museum – a quiet room with glass cases and wall panels. Spots: mu_kilder (the source table),
//     mu_1942 (the panel «26. november 1942»), mu_europa (the panel «Holocaust i Europa»), mu_benk (a bench),
//     mu_utgang. room.at: hedda, noa, guide. No photos of victims: panels are text and a map only.
import * as THREE from 'three';
import { Batcher, Kit, box, cyl } from './kit.js';
import { canvasTex } from './terrain.js';

const FLOOR = 200;
const ORIGIN = { riksforsamling: [760, -480], museum: [820, -480] };
const SIZE = { riksforsamling: [18, 14], museum: [14, 10] };
const HEIGHT = { riksforsamling: 5.0, museum: 3.4 };
const std = o => new THREE.MeshStandardMaterial({ roughness: 0.8, ...o });
function board(w, h, px = 256) {
  const tex = canvasTex(Math.round(px * h / w), () => {}, { w: px });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9 }));
  return { mesh, draw(fn) { const c = tex.image; fn(c.getContext('2d'), c.width, c.height); tex.needsUpdate = true; } };
}
const wrap = (ctx, text, x, y, maxW, lh) => {
  let row = '';
  for (const word of text.split(' ')) { if (ctx.measureText(row + word).width > maxW && row) { ctx.fillText(row, x, y); y += lh; row = ''; } row += word + ' '; }
  ctx.fillText(row, x, y); return y + lh;
};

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
  const boxCol = (lx, lz, bw, bd) => world.addBoxCollider(ox + lx, oz + lz, bw, bd, 0);
  const add = (mesh, x, y, z, ry = 0) => { mesh.position.set(x, y, z); mesh.rotation.y = ry; group.add(mesh); return mesh; };
  const M = {
    wall: std({ color: name === 'museum' ? 0xdedad2 : 0xd8c49a }), ceiling: std({ color: 0xf0ebe0 }),
    floor: std({ color: name === 'museum' ? 0x6a6660 : 0x8a6440, roughness: 0.6 }),
    wood: std({ color: 0x7a5232 }), dark: std({ color: 0x3a2a1e }), green: std({ color: 0x3a5a3a }), red: std({ color: 0x8a2a2a }),
    glass: new THREE.MeshStandardMaterial({ color: 0xd8ecf4, transparent: true, opacity: 0.25, roughness: 0.05 }),
    plinth: std({ color: 0x2a2e34, roughness: 0.5 }), paper: std({ color: 0xe8dcc0 }), brass: std({ color: 0xc8a040, metalness: 0.6, roughness: 0.35 }),
    candle: new THREE.MeshStandardMaterial({ color: 0xfff0c0, emissive: 0xffc860, emissiveIntensity: 1.2 }),
    window: new THREE.MeshStandardMaterial({ color: 0xc8dcf0, emissive: 0xb0cce8, emissiveIntensity: 0.6 }),
    panel: new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfff4e4, emissiveIntensity: 0.9 }),
  };
  kit.put(box(w, 0.2, d), M.floor, 0, -0.1, 0);
  kit.put(box(w, 0.3, d), M.ceiling, 0, H, 0);
  for (const s of [-1, 1]) {
    kit.put(box(w, H, 0.3), M.wall, 0, H / 2, s * d / 2);
    kit.put(box(0.3, H, d), M.wall, s * w / 2, H / 2, 0);
    boxCol(0, s * d / 2, w, 0.6); boxCol(s * w / 2, 0, 0.6, d);
  }
  kit.put(box(1.2, 2.3, 0.1), M.dark, 0, 1.15, d / 2 - 0.2);
  const lights = new THREE.Group(); group.add(lights);
  lights.add(new THREE.HemisphereLight(0xfff4e0, 0x6a5a4a, 1.6));
  const pl = new THREE.PointLight(0xfff0d8, 10, w * 1.3, 1.6); pl.position.set(0, H - 0.8, 0); lights.add(pl);

  if (name === 'riksforsamling') {
    for (const z of [-3.5, 0, 3.5]) kit.put(box(0.1, 2.2, 1.4), M.window, -w / 2 + 0.17, 2.4, z);
    for (const z of [-3.5, 0, 3.5]) kit.put(box(0.1, 2.2, 1.4), M.window, w / 2 - 0.17, 2.4, z);
    // wood panelling along the walls
    for (const s of [-1, 1]) { kit.put(box(w - 0.4, 1.1, 0.06), M.wood, 0, 0.55, s * (d / 2 - 0.18)); kit.put(box(0.06, 1.1, d - 0.4), M.wood, s * (w / 2 - 0.18), 0.55, 0); }
    // the president's dais and table (north)
    kit.put(box(6, 0.4, 2.2), M.wood, 0, 0.2, -d / 2 + 1.4); kit.put(box(3.4, 0.9, 0.9), M.dark, 0, 0.85, -d / 2 + 1.5);
    kit.put(box(3.5, 0.04, 1.0), M.green, 0, 1.31, -d / 2 + 1.5);
    kit.put(box(0.3, 0.02, 0.4), M.paper, -0.4, 1.34, -d / 2 + 1.4); kit.put(cyl(0.01, 0.01, 0.2, 4), M.dark, 0.0, 1.4, -d / 2 + 1.4, 0, 0, 0.6);
    boxCol(0, -d / 2 + 1.4, 6, 2.2);
    // benches in three rows on each side, facing north
    for (const sx of [-1, 1]) for (let r = 0; r < 3; r++) {
      const x = sx * 4.2, z = -1.2 + r * 1.8;
      kit.put(box(4.6, 0.08, 0.5), M.wood, x, 0.45, z); kit.put(box(4.6, 0.6, 0.06), M.wood, x, 0.8, z + 0.25);
      kit.put(box(4.6, 0.75, 0.4), M.dark, x, 0.38, z - 0.7);         // desk in front of each bench
      boxCol(x, z - 0.3, 4.7, 1.3);
    }
    // the ballot box on a stand (1851)
    const urn = new THREE.Group(); group.add(urn);
    { const b = new Batcher(), k = new Kit(b); k.put(box(0.6, 1.0, 0.6), M.dark, 0, 0.5, 0); k.put(box(0.7, 0.4, 0.7), M.wood, 0, 1.2, 0); k.put(box(0.3, 0.02, 0.05), M.dark, 0, 1.41, 0); b.flush(urn, false); }
    urn.position.set(2.2, 0, -d / 2 + 3.4); boxCol(2.2, -d / 2 + 3.4, 0.8, 0.8);
    // candles (1814): candlesticks on the president's table and two chandeliers
    const candles = new THREE.Group(); group.add(candles);
    { const b = new Batcher(), k = new Kit(b);
      for (const sx of [-1.4, 1.4]) { k.put(cyl(0.05, 0.07, 0.04, 8), M.brass, sx, 1.35, -d / 2 + 1.6); k.put(cyl(0.015, 0.015, 0.24, 6), M.brass, sx, 1.48, -d / 2 + 1.6); k.put(cyl(0.02, 0.02, 0.14, 6), M.candle, sx, 1.66, -d / 2 + 1.6); }
      for (const z of [-2, 2.5]) { k.put(cyl(0.6, 0.6, 0.05, 12), M.brass, 0, H - 1.2, z); for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; k.put(cyl(0.02, 0.02, 0.14, 6), M.candle, Math.cos(a) * 0.55, H - 1.1, z + Math.sin(a) * 0.55); } k.put(cyl(0.01, 0.01, 1.2, 4), M.dark, 0, H - 0.6, z); }
      b.flush(candles, false); }
    // the banner above the dais and a paper on the wall
    const banner = board(4.4, 0.8, 384);
    add(banner.mesh, 0, 3.6, -d / 2 + 0.17);
    const wallPaper = board(1.4, 1.0, 256);
    add(wallPaper.mesh, -w / 2 + 0.17, 2.4, 5.4, Math.PI / 2);
    room.setYear = y => {
      room.year = y;
      M.wall.color.set(y === 1814 ? 0xd8c49a : 0xc8d0c0);
      candles.visible = y === 1814; urn.visible = y === 1851;
      banner.draw((ctx, cw, ch) => {
        ctx.fillStyle = y === 1814 ? '#7a1e2a' : '#1e3a6a'; ctx.fillRect(0, 0, cw, ch); ctx.fillStyle = '#f4e6c0'; ctx.textAlign = 'center';
        const t = y === 1814 ? 'Riksforsamlingen · Eidsvoll 1814' : 'Stortinget · Christiania 1851';
        let n = 30; do ctx.font = `bold ${n--}px Georgia, serif`; while (ctx.measureText(t).width > cw - 24 && n > 10);
        ctx.fillText(t, cw / 2, ch * 0.62);
      });
      wallPaper.draw((ctx, cw, ch) => {
        ctx.fillStyle = '#efe4c8'; ctx.fillRect(0, 0, cw, ch); ctx.fillStyle = '#3a2a1a'; ctx.textAlign = 'left'; ctx.font = 'italic 17px Georgia, serif';
        wrap(ctx, y === 1814 ? 'Kongeriget Norges Grundlov, given i Rigsforsamlingen paa Eidsvold den 17de Mai 1814.' : 'Forslag til Forandring i Grundlovens § 2. Til Afstemning.', 14, 34, cw - 28, 22);
      });
    };
    room.setYear(1814);
    room.spot('rf_paragraf', 0, -d / 2 + 3.2, 1.4, 'Presidentens bord');
    room.spot('rf_a', -0.2, -1.6, 1.0, 'Første benkerad');
    room.spot('rf_b', 0.2, 0.6, 1.0, 'Andre benkerad');
    room.spot('rf_c', -0.2, 2.8, 1.0, 'Bakerste benkerad');
    room.spot('rf_urne', 2.2, -d / 2 + 4.4, 1.2, 'Stemmeurna');
    room.spot('rf_utgang', 0, d / 2 - 1.0, 1.3, 'Tilbake gjennom lovsteinen');
    room.at = { president: [0, -d / 2 + 1.2], a: [-1.4, -1.6], b: [1.4, 0.6], c: [-1.4, 2.8], d: [1.2, -3.2] };
    room.spawn = { ...room.world(0, d / 2 - 1.6), yaw: 0 };
  }

  if (name === 'museum') {
    for (const [x, z] of [[-3, -2], [3, -2], [-3, 2], [3, 2]]) kit.put(box(1.6, 0.04, 0.5), M.panel, x, H - 0.17, z);
    // three glass cases along the east wall: a suitcase, a pair of children's shoes, a letter (no people)
    const cases = [
      { z: -2.6, label: 'En koffert som ble pakket i all hast' },
      { z: 0, label: 'Et par barnesko' },
      { z: 2.6, label: 'Et brev fra Sverige' },
    ];
    for (const c of cases) {
      kit.put(box(1.0, 0.9, 1.6), M.plinth, w / 2 - 1.0, 0.45, c.z); kit.put(box(0.96, 0.6, 1.56), M.glass, w / 2 - 1.0, 1.2, c.z);
      boxCol(w / 2 - 1.0, c.z, 1.1, 1.7);
    }
    kit.put(box(0.5, 0.3, 0.7), M.dark, w / 2 - 1.0, 1.05, -2.6); kit.put(box(0.06, 0.08, 0.2), M.brass, w / 2 - 1.0, 1.24, -2.6);
    for (const sz of [-0.08, 0.08]) kit.put(box(0.1, 0.06, 0.2), M.red, w / 2 - 1.0, 0.94, sz);
    kit.put(box(0.3, 0.01, 0.4), M.paper, w / 2 - 1.0, 0.91, 2.6, 0.2);
    // the source table in the middle, with four cards
    kit.put(box(2.4, 0.06, 1.2), M.wood, 0, 0.8, 0.4); kit.put(box(2.2, 0.78, 1.0), M.dark, 0, 0.39, 0.4); boxCol(0, 0.4, 2.5, 1.3);
    for (let i = 0; i < 4; i++) kit.put(box(0.36, 0.01, 0.48), M.paper, -0.84 + i * 0.56, 0.84, 0.4, (i - 1.5) * 0.08);
    // a bench by the south wall
    kit.put(box(2.0, 0.45, 0.5), M.wood, -3.6, 0.23, d / 2 - 1.0); boxCol(-3.6, d / 2 - 1.0, 2.1, 0.6);
    // wall panels on the west and north walls (text and a simple map, no photos)
    const P = (lx, lz, ry, title, lines, map = false) => {
      const b = board(2.4, 1.7, 384);
      b.draw((ctx, cw, ch) => {
        ctx.fillStyle = '#1e2430'; ctx.fillRect(0, 0, cw, ch); ctx.fillStyle = '#f4d26a'; ctx.textAlign = 'left';
        ctx.font = 'bold 26px Georgia, serif'; ctx.fillText(title, 18, 40);
        ctx.fillStyle = '#e8e4dc'; ctx.font = '15px system-ui, sans-serif';
        let y = 72; for (const l of lines) y = wrap(ctx, l, 18, y, map ? cw * 0.55 : cw - 36, 19) + 4;
        if (map) {      // a stylised map: Norway and the sea route south, a line only
          ctx.strokeStyle = '#a8b4c8'; ctx.lineWidth = 3; ctx.beginPath();
          const pts = [[300, 40], [320, 70], [305, 110], [280, 150], [250, 200], [235, 240]]; pts.forEach(([x, y2], i) => ctx[i ? 'lineTo' : 'moveTo'](x, y2)); ctx.stroke();
          ctx.setLineDash([6, 6]); ctx.strokeStyle = '#f4d26a'; ctx.beginPath(); ctx.moveTo(245, 215); ctx.lineTo(270, 250); ctx.lineTo(330, 262); ctx.stroke(); ctx.setLineDash([]);
          ctx.fillStyle = '#f4d26a'; ctx.beginPath(); ctx.arc(245, 215, 5, 0, 7); ctx.fill(); ctx.font = '12px system-ui'; ctx.fillText('Oslo', 252, 212); ctx.fillText('til Stettin', 300, 280);
        }
      });
      add(b.mesh, lx, 1.7, lz, ry);
    };
    P(-w / 2 + 0.17, -1.6, Math.PI / 2, '26. november 1942', ['Skipet Donau gikk fra Oslo med over 500 jøder om bord.', 'Fra Stettin ble de sendt videre med tog til Auschwitz.', 'Norsk politi deltok i arrestasjonene.'], true);
    P(-2.2, -d / 2 + 0.17, 0, 'Holocaust i Europa', ['Nazi-Tyskland og deres hjelpere myrdet rundt seks millioner jøder i Europa.', 'På hebraisk kalles det Shoah, som betyr «katastrofen».', 'Også rom, mennesker med funksjonsnedsettelser og andre grupper ble forfulgt og drept.']);
    room.spot('mu_kilder', 0, 1.8, 1.4, 'Kildebordet');
    room.spot('mu_1942', -w / 2 + 1.6, -1.6, 1.3, 'Plakaten om 26. november 1942');
    room.spot('mu_europa', -2.2, -d / 2 + 1.6, 1.3, 'Plakaten om Holocaust i Europa');
    room.spot('mu_benk', -3.6, d / 2 - 1.8, 1.3, 'Benken');
    room.spot('mu_utgang', 2.0, d / 2 - 1.0, 1.2, 'Gå ut av museet');
    room.at = { hedda: [1.6, 1.8], noa: [-1.2, 2.2], guide: [0.6, -1.0] };
    room.spawn = { ...room.world(2.0, d / 2 - 1.6), yaw: 0 };
  }

  batch.flush(group, false);
  group.traverse(o => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = false; } });
  return room;
}
