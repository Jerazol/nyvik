// Rooms for KRLE 10. trinn, akt 1 (Det hellige landskapet), loaded only when first entered (act.rooms):
//  museum  – the travelling exhibition «Sápmi i dag» in Nyvik's culture house: dimmed light, a glass case on
//            a plinth with a Sami drum (an oval frame with a plain skin – no pattern is shown, and it can only be
//            looked at), wall panels («Sápmi i dag», a map of Sápmi, the empty timeline wall) and a bench.
//  kjokken – Biret Sara's kitchen: a table with four chairs, a coffee pot and bread, a stove, a cupboard and a
//            window. A black hymn book lies on the table.
// Same room interface as world/krle_rooms.js: built far away on a raised floor; the outdoor world is hidden
// while the player is inside (G.enterInterior in game.js).
// API: room.spot(id, lx, lz, r, label), room.place(id, lx, lz, faceX, faceZ), room.world(lx, lz), room.contains(x, z),
//   room.at (named standing places, local x/z), room.spawn, room.height.
// museum: spots mu_inga (the host), mu_tromme (the case – only to look at), mu_vegg (the timeline wall),
//   mu_utgang (the door); room.at: inga, ande, guest. room.timeline(on) fills the timeline wall when it is done.
// kjokken: spots kj_bord (the table), kj_utgang (the door); room.at: biret, ande, guest.
import * as THREE from 'three';
import { Batcher, Kit, box, cyl } from './kit.js';
import { canvasTex } from './terrain.js';

const FLOOR = 200;
const ORIGIN = { museum: [840, -480], kjokken: [900, -480] };
const SIZE = { museum: [12, 9], kjokken: [7, 6] };
const HEIGHT = { museum: 3.4, kjokken: 2.6 };
const std = o => new THREE.MeshStandardMaterial({ roughness: 0.85, ...o });

function panel(w, h, draw, px = 512) {
  const t = canvasTex(Math.round(px * h / w), draw, { w: px });
  return new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: t, roughness: 0.9 }));
}
const fit = (ctx, text, weight, max, maxW) => { let n = max; do ctx.font = `${weight} ${n--}px system-ui, sans-serif`; while (ctx.measureText(text).width > maxW && n > 9); };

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
  const add = (mesh, x, y, z, ry = 0) => { mesh.position.set(x, y, z); mesh.rotation.y = ry; group.add(mesh); return mesh; };
  const museum = name === 'museum';

  const M = {
    wall: std({ color: museum ? 0x6a7a8c : 0xf0e4c8 }), ceiling: std({ color: museum ? 0x4a505a : 0xf4f1ea }),
    floor: std({ color: museum ? 0x8a7258 : 0xb08a5a, roughness: 0.6 }),
    wood: std({ color: 0xa8804e }), dark: std({ color: 0x22252a }), plinth: std({ color: 0x1a1d22, roughness: 0.5 }),
    glass: new THREE.MeshStandardMaterial({ color: 0xd8ecf4, transparent: true, opacity: 0.22, roughness: 0.05 }),
    rim: std({ color: 0x7a4a26 }), skin: std({ color: 0xd8c090, roughness: 0.9 }),
    white: std({ color: 0xf4f2ec }), red: std({ color: 0xb8302a }), blue: std({ color: 0x2a4a8a }), steel: std({ color: 0x9aa0a6, metalness: 0.5, roughness: 0.35 }),
    bread: std({ color: 0xb8803a }), black: std({ color: 0x1a1a1a }), cloth: std({ color: 0xc8d8e8 }),
    window: new THREE.MeshStandardMaterial({ color: 0xbcd6ee, emissive: 0x9ac0e8, emissiveIntensity: 0.6 }),
    lamp: new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfff2dc, emissiveIntensity: 1 }),
  };

  // ---- shell, with the door in the south wall
  kit.put(box(w, 0.2, d), M.floor, 0, -0.1, 0);
  kit.put(box(w, 0.3, d), M.ceiling, 0, H, 0);
  for (const s of [-1, 1]) {
    kit.put(box(w, H, 0.3), M.wall, 0, H / 2, s * d / 2);
    kit.put(box(0.3, H, d), M.wall, s * w / 2, H / 2, 0);
    boxCol(0, s * d / 2, w, 0.6); boxCol(s * w / 2, 0, 0.6, d);
  }
  kit.put(box(1.1, 2.2, 0.1), M.dark, 0, 1.1, d / 2 - 0.2);
  const lights = new THREE.Group(); group.add(lights);
  lights.add(new THREE.HemisphereLight(0xfff4e8, 0x7a6a5a, museum ? 1.5 : 1.7));
  const pl = new THREE.PointLight(0xfff0dc, museum ? 7 : 8, w * 1.3, 1.6); pl.position.set(museum ? 0 : 0, H - 0.6, museum ? 1.8 : 0); lights.add(pl);

  if (museum) {
    // the case in the middle: a plinth, the drum lying slightly tilted on a stand, the glass box, a spot light
    kit.put(box(1.4, 0.95, 1.0), M.plinth, 0, 0.475, -0.6);
    kit.put(box(1.36, 0.7, 0.96), M.glass, 0, 1.3, -0.6);
    const drum = new THREE.Group(); drum.position.set(0, 1.12, -0.6); drum.rotation.x = -0.35; group.add(drum);
    const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.1, 28, 1, true), M.rim); rim.scale.set(1, 1, 0.72); drum.add(rim);
    const skin = new THREE.Mesh(new THREE.CylinderGeometry(0.33, 0.33, 0.02, 28), M.skin); skin.position.y = 0.05; skin.scale.set(1, 1, 0.72); drum.add(skin);
    boxCol(0, -0.6, 1.5, 1.1);
    const spot = new THREE.PointLight(0xffe8c0, 6, 4, 2); spot.position.set(0, 2.6, -0.6); lights.add(spot);
    const label = panel(0.5, 0.22, (ctx, cw, ch) => {
      ctx.fillStyle = '#f4efe2'; ctx.fillRect(0, 0, cw, ch); ctx.fillStyle = '#1d2433'; ctx.textAlign = 'center';
      fit(ctx, 'Samisk tromme', 'bold', 34, cw - 20); ctx.fillText('Samisk tromme', cw / 2, ch * 0.38);
      fit(ctx, 'Skal ikke røres. Mønsteret vises ikke på bilder.', '', 20, cw - 20); ctx.fillText('Skal ikke røres. Mønsteret vises ikke på bilder.', cw / 2, ch * 0.75);
    }, 256);
    add(label, 0, 0.8, -0.09).rotation.x = -0.4;
    // wall panels: the title, a map of Sápmi, and the timeline wall (empty until the pupil has sorted it)
    const title = panel(3.2, 1.0, (ctx, cw, ch) => {
      ctx.fillStyle = '#1a3a6a'; ctx.fillRect(0, 0, cw, ch); ctx.fillStyle = '#f4d26a'; ctx.textAlign = 'center';
      fit(ctx, 'SÁPMI I DAG', 'bold', 64, cw - 40); ctx.fillText('SÁPMI I DAG', cw / 2, ch * 0.5);
      ctx.fillStyle = '#fff'; fit(ctx, 'En vandreutstilling laget sammen med samiske museer', '', 26, cw - 40); ctx.fillText('En vandreutstilling laget sammen med samiske museer', cw / 2, ch * 0.82);
    });
    add(title, 0, 2.5, -d / 2 + 0.17);
    const map = panel(2.0, 1.4, (ctx, cw, ch) => {
      ctx.fillStyle = '#e8eef2'; ctx.fillRect(0, 0, cw, ch);
      ctx.fillStyle = '#c8d8c0'; ctx.beginPath();
      [[0.12, 0.9], [0.2, 0.55], [0.35, 0.3], [0.55, 0.12], [0.8, 0.1], [0.92, 0.25], [0.85, 0.45], [0.6, 0.55], [0.45, 0.8], [0.3, 0.95]].forEach(([x, y], i) => (i ? ctx.lineTo(x * cw, y * ch) : ctx.moveTo(x * cw, y * ch)));
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = 'rgba(180,40,40,0.35)'; ctx.beginPath(); ctx.ellipse(cw * 0.6, ch * 0.32, cw * 0.3, ch * 0.2, -0.4, 0, Math.PI * 2); ctx.ellipse(cw * 0.32, ch * 0.62, cw * 0.1, ch * 0.22, -0.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#1d2433'; ctx.textAlign = 'center'; ctx.font = 'bold 30px system-ui, sans-serif'; ctx.fillText('Sápmi', cw * 0.6, ch * 0.34);
      ctx.font = '20px system-ui, sans-serif'; ctx.fillText('Norge · Sverige · Finland · Russland', cw / 2, ch * 0.95);
    }, 384);
    add(map, -w / 2 + 0.17, 1.7, -1.2, Math.PI / 2);
    const tl = panel(2.8, 1.1, (ctx, cw, ch) => {
      ctx.fillStyle = '#f4efe2'; ctx.fillRect(0, 0, cw, ch); ctx.fillStyle = '#1d2433'; ctx.textAlign = 'center';
      fit(ctx, 'Kristningen av Sápmi', 'bold', 40, cw - 30); ctx.fillText('Kristningen av Sápmi', cw / 2, ch * 0.2);
      ctx.strokeStyle = '#3a3428'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(30, ch * 0.6); ctx.lineTo(cw - 30, ch * 0.6); ctx.stroke();
      ctx.font = '22px system-ui, sans-serif'; ctx.fillStyle = '#8a7a5a'; ctx.fillText('(kortene ligger i en bunke – legg dem i rekkefølge)', cw / 2, ch * 0.88);
    });
    add(tl, w / 2 - 0.17, 1.7, -0.6, -Math.PI / 2);
    room.timeline = on => {
      if (!on) return;
      const done = panel(2.8, 1.1, (ctx, cw, ch) => {
        ctx.fillStyle = '#f4efe2'; ctx.fillRect(0, 0, cw, ch); ctx.fillStyle = '#1d2433'; ctx.textAlign = 'center';
        fit(ctx, 'Kristningen av Sápmi', 'bold', 40, cw - 30); ctx.fillText('Kristningen av Sápmi', cw / 2, ch * 0.2);
        ctx.strokeStyle = '#3a3428'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(30, ch * 0.55); ctx.lineTo(cw - 30, ch * 0.55); ctx.stroke();
        const ev = [['før 1600', 0.08], ['1600-t.', 0.24], ['1716', 0.4], ['1723', 0.55], ['1845', 0.72], ['2023', 0.92]];
        ctx.font = 'bold 22px system-ui, sans-serif';
        ev.forEach(([t, x], i) => { ctx.fillStyle = '#6a3a8a'; ctx.beginPath(); ctx.arc(x * cw, ch * 0.55, 8, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#1d2433'; ctx.fillText(t, x * cw, ch * (i % 2 ? 0.8 : 0.42)); });
      });
      tl.material.map = done.material.map; tl.material.needsUpdate = true;
    };
    // a bench and a low rope in front of the case
    kit.put(box(2.0, 0.45, 0.45), M.wood, 0, 0.225, 2.6); boxCol(0, 2.6, 2.0, 0.5);
    for (const sx of [-0.9, 0.9]) kit.put(cyl(0.03, 0.04, 0.8, 6), M.steel, sx, 0.4, 0.3);
    kit.put(cyl(0.015, 0.015, 1.8, 4), M.red, 0, 0.72, 0.3, 0, 0, Math.PI / 2);
    for (const x of [-3, 3]) kit.put(box(1.2, 0.04, 0.5), M.lamp, x, H - 0.17, 0);
    room.spot('mu_inga', -3.2, 1.6, 1.6, 'Museumsverten Inga');
    room.spot('mu_tromme', 0, 0.9, 1.4, 'Trommen i monteren (bare se)');
    room.spot('mu_vegg', w / 2 - 1.3, -0.6, 1.6, 'Tidslinjen på veggen');
    room.spot('mu_utgang', 0, d / 2 - 0.9, 1.3, 'Gå ut av utstillingen');
    room.at = { inga: [-3.8, 1.0], ande: [1.6, 1.4], guest: [-1.4, 2.0] };
    room.spawn = { ...room.world(0, d / 2 - 1.4), yaw: 0 };
  } else {
    // Biret's kitchen
    kit.put(box(1.6, 0.06, 0.9), M.wood, 0, 0.76, -0.4); for (const [x, z] of [[-0.7, -0.8], [0.7, -0.8], [-0.7, 0], [0.7, 0]]) kit.put(box(0.06, 0.74, 0.06), M.wood, x, 0.37, z);
    kit.put(box(1.62, 0.01, 0.92), M.cloth, 0, 0.795, -0.4);
    boxCol(0, -0.4, 1.7, 1.0);
    for (const [x, z, ry] of [[-1.15, -0.4, Math.PI / 2], [1.15, -0.4, -Math.PI / 2], [0, -1.25, 0], [0, 0.45, Math.PI]]) {
      kit.push(x, 0, z, ry); kit.put(box(0.42, 0.05, 0.42), M.wood, 0, 0.46, 0); kit.put(box(0.42, 0.5, 0.05), M.wood, 0, 0.72, -0.19); kit.pop();
    }
    kit.put(cyl(0.07, 0.09, 0.22, 10), M.steel, -0.3, 0.91, -0.45); kit.put(cyl(0.02, 0.02, 0.06, 5), M.steel, -0.2, 0.96, -0.45, 0, 0, 1.2);
    kit.put(box(0.3, 0.1, 0.16), M.bread, 0.25, 0.85, -0.5);
    for (const [x, z] of [[-0.45, -0.15], [0.45, -0.15], [0.1, -0.75]]) kit.put(cyl(0.04, 0.035, 0.08, 8), M.white, x, 0.84, z);
    kit.put(box(0.16, 0.03, 0.22), M.black, 0.5, 0.815, -0.65);                    // the hymn book
    kit.put(box(0.7, 0.9, 0.6), M.white, -w / 2 + 0.5, 0.45, -1.6); kit.put(box(0.5, 0.02, 0.4), M.black, -w / 2 + 0.5, 0.91, -1.6);
    kit.put(box(1.6, 0.9, 0.55), M.wood, w / 2 - 1.2, 0.45, -d / 2 + 0.4); kit.put(box(1.6, 0.7, 0.35), M.wood, w / 2 - 1.2, 1.8, -d / 2 + 0.3);
    boxCol(-w / 2 + 0.5, -1.6, 0.8, 0.7); boxCol(w / 2 - 1.2, -d / 2 + 0.4, 1.7, 0.7);
    kit.put(box(1.2, 0.9, 0.05), M.window, 0, 1.5, -d / 2 + 0.17);
    kit.put(cyl(0.18, 0.18, 0.12, 12), M.lamp, 0, H - 0.25, -0.4);
    const pic = panel(0.6, 0.45, (ctx, cw, ch) => {
      ctx.fillStyle = '#6a4a2a'; ctx.fillRect(0, 0, cw, ch); ctx.fillStyle = '#c8d8e8'; ctx.fillRect(14, 14, cw - 28, ch - 28);
      ctx.fillStyle = '#7a8a6a'; ctx.beginPath(); ctx.moveTo(14, ch - 14); ctx.lineTo(cw * 0.4, ch * 0.4); ctx.lineTo(cw * 0.6, ch * 0.6); ctx.lineTo(cw * 0.8, ch * 0.35); ctx.lineTo(cw - 14, ch - 14); ctx.fill();
    }, 256);
    add(pic, -w / 2 + 0.17, 1.6, 0.6, Math.PI / 2);
    room.spot('kj_bord', 0, 0.9, 1.4, 'Sett deg ved kjøkkenbordet');
    room.spot('kj_utgang', 0, d / 2 - 0.8, 1.2, 'Gå ut');
    room.at = { biret: [0, -1.25], ande: [1.75, 0.3], guest: [-1.15, -0.4] };
    room.spawn = { ...room.world(0, d / 2 - 1.2), yaw: 0 };
  }

  batch.flush(group, false);
  group.traverse(o => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = false; } });
  return room;
}
