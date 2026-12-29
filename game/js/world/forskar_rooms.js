// Rooms for naturfag 8. trinn, akt 2 – Forskarlaget, loaded only when first entered:
//  gymsal – the school gym: wall bars, basketball hoops, a bench, mats, Ingvild's table with the stopwatch
//           and a whiteboard on wheels (q3, the pulse experiment).
//  aula   – the school hall on the evening of the science fair: a stage with a banner, poster stands
//           (the pupil's own stand by the stage is empty until q6 draws the poster on it), a table with
//           mulled juice (q6). room.poster(key, draw) redraws a poster: draw(ctx, w, h).
// Same room interface as world/nat_rooms.js: built far outside the landscape on a raised floor.
import * as THREE from 'three';
import { Batcher, Kit, box, cyl } from './kit.js';
import { canvasTex } from './terrain.js';

const FLOOR = 200;
const ORIGIN = { gymsal: [260, -480], aula: [320, -480] };
const SIZE = { gymsal: [16, 12], aula: [18, 13] }, HEIGHT = { gymsal: 5, aula: 4.5 };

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
  const boxCol = (lx, lz, bw, bd) => world.addBoxCollider(ox + lx, oz + lz, bw, bd, 0);
  const add = (mesh, x, y, z, ry = 0) => { mesh.position.set(x, y, z); mesh.rotation.y = ry; group.add(mesh); return mesh; };

  const M = {
    wall: std({ color: name === 'gymsal' ? 0xe4dccc : 0xece6da }), ceiling: std({ color: 0xf2f0ea }),
    wood: std({ color: 0xb08a5a }), dark: std({ color: 0x2a2a2e }), steel: std({ color: 0xb8bcc0, metalness: 0.5, roughness: 0.4 }),
    white: std({ color: 0xf4f4f0 }), red: std({ color: 0xa82a2a }), blue: std({ color: 0x2a5a9a }), orange: std({ color: 0xd8742a }),
    panel: new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfff8ec, emissiveIntensity: 0.9 }),
    window: new THREE.MeshStandardMaterial({ color: 0x1a2a4a, emissive: 0x1a2a4a, emissiveIntensity: 0.4 }),
  };

  // ---- shell: walls, ceiling with light panels, the door in the south wall
  kit.put(box(w, 0.3, d), M.ceiling, 0, H, 0);
  for (let x = -w / 2 + 3; x < w / 2 - 1; x += 4) for (const z of [-d / 4, d / 4]) kit.put(box(1.8, 0.05, 0.6), M.panel, x, H - 0.17, z);
  for (const s of [-1, 1]) {
    kit.put(box(w, H, 0.3), M.wall, 0, H / 2, s * d / 2);
    kit.put(box(0.3, H, d), M.wall, s * w / 2, H / 2, 0);
    boxCol(0, s * d / 2, w, 0.6); boxCol(s * w / 2, 0, 0.6, d);
  }
  kit.put(box(1.6, 2.3, 0.1), M.dark, 0, 1.15, d / 2 - 0.2);
  const lights = new THREE.Group(); group.add(lights);
  lights.add(new THREE.HemisphereLight(0xfffaf0, 0x7a7a70, 1.8));
  const pl = new THREE.PointLight(0xfff4e0, 12, w * 1.4, 1.5); pl.position.set(0, H - 0.8, 0); lights.add(pl);

  if (name === 'gymsal') gym(); else hall();

  function gym() {
    // the floor: wooden boards with painted court lines, one canvas texture
    const floor = picture((ctx, cw, ch) => {
      ctx.fillStyle = '#c89a62'; ctx.fillRect(0, 0, cw, ch);
      for (let y = 0; y < ch; y += 8) { ctx.fillStyle = y % 16 ? '#c4955c' : '#cc9f68'; ctx.fillRect(0, y, cw, 7); }
      ctx.strokeStyle = '#f4f4f0'; ctx.lineWidth = 3; ctx.strokeRect(14, 14, cw - 28, ch - 28);
      ctx.beginPath(); ctx.moveTo(cw / 2, 14); ctx.lineTo(cw / 2, ch - 14); ctx.stroke();
      ctx.beginPath(); ctx.arc(cw / 2, ch / 2, ch * 0.16, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = '#2a5a9a'; for (const x of [14, cw - 14]) { ctx.beginPath(); ctx.arc(x, ch / 2, ch * 0.3, -Math.PI / 2, Math.PI / 2, x > cw / 2); ctx.stroke(); }
    }, w, d, 512);
    floor.rotation.x = -Math.PI / 2; floor.position.y = 0.001; group.add(floor);
    // wall bars along the north wall
    for (let x = -6; x <= 6; x += 1.0) {
      kit.put(box(0.08, 3.2, 0.08), M.wood, x - 0.45, 1.6, -d / 2 + 0.3); kit.put(box(0.08, 3.2, 0.08), M.wood, x + 0.45, 1.6, -d / 2 + 0.3);
      for (let y = 0.25; y < 3.1; y += 0.22) kit.put(cyl(0.025, 0.025, 0.9, 5), M.wood, x, y, -d / 2 + 0.3, 0, 0, Math.PI / 2);
    }
    boxCol(0, -d / 2 + 0.3, 13, 0.4);
    // basketball hoops at both ends
    for (const s of [-1, 1]) {
      kit.put(box(0.06, 1.0, 1.6), M.white, s * (w / 2 - 0.5), 3.3, 0);
      kit.put(box(0.5, 0.06, 0.06), M.steel, s * (w / 2 - 0.75), 3.0, 0);
      kit.put(new THREE.TorusGeometry(0.22, 0.02, 6, 16), M.orange, s * (w / 2 - 1.0), 3.0, 0, 0, Math.PI / 2);
    }
    // a long bench in front of the wall bars, a stack of blue mats, a cart with balls
    kit.put(box(5.0, 0.06, 0.32), M.wood, 0, 0.45, -d / 2 + 1.0); for (const x of [-2.2, 0, 2.2]) kit.put(box(0.06, 0.42, 0.28), M.wood, x, 0.21, -d / 2 + 1.0);
    boxCol(0, -d / 2 + 1.0, 5.0, 0.4);
    for (let k = 0; k < 4; k++) kit.put(box(2.0, 0.12, 1.2), M.blue, -w / 2 + 1.6, 0.06 + k * 0.12, d / 2 - 1.4, k * 0.05);
    boxCol(-w / 2 + 1.6, d / 2 - 1.4, 2.0, 1.2);
    kit.put(box(0.9, 0.5, 0.6), M.steel, w / 2 - 1.3, 0.35, d / 2 - 1.2);
    for (let k = 0; k < 6; k++) kit.put(new THREE.SphereGeometry(0.12, 10, 8), k % 2 ? M.orange : M.white, w / 2 - 1.6 + (k % 3) * 0.28, 0.72, d / 2 - 1.32 + Math.floor(k / 3) * 0.26);
    boxCol(w / 2 - 1.3, d / 2 - 1.2, 1.0, 0.7);
    // Ingvild's table with the stopwatch and the sheets, and a whiteboard on wheels
    const tb = { x: 3.6, z: -1.2 };
    kit.put(box(1.4, 0.05, 0.7), M.wood, tb.x, 0.76, tb.z); for (const [dx, dz] of [[-0.6, -0.3], [0.6, -0.3], [-0.6, 0.3], [0.6, 0.3]]) kit.put(cyl(0.025, 0.025, 0.75, 5), M.steel, tb.x + dx, 0.38, tb.z + dz);
    kit.put(box(0.3, 0.01, 0.4), M.white, tb.x - 0.3, 0.79, tb.z); kit.put(cyl(0.05, 0.05, 0.02, 12), M.dark, tb.x + 0.3, 0.79, tb.z);
    boxCol(tb.x, tb.z, 1.5, 0.8);
    kit.put(box(1.8, 1.1, 0.04), M.white, 6.2, 1.5, -2.6, -0.5); kit.put(box(0.05, 1.0, 0.05), M.steel, 6.2, 0.5, -2.6);
    const wb = add(picture((ctx, cw, ch) => {
      ctx.fillStyle = '#f8f8f4'; ctx.fillRect(0, 0, cw, ch); ctx.textAlign = 'center';
      ctx.fillStyle = '#1a3a8a'; ctx.font = 'italic bold 30px Georgia, serif'; ctx.fillText('Kva skjer med pulsen', cw / 2, ch * 0.3); ctx.fillText('etter aktivitet?', cw / 2, ch * 0.55);
      ctx.fillStyle = '#2a7a3a'; ctx.font = 'italic 22px Georgia, serif'; ctx.fillText('slag på 15 s × 4 = slag/min', cw / 2, ch * 0.82);
    }, 1.7, 1.0), 6.2 + Math.sin(-0.5) * 0.03, 1.5, -2.6 + Math.cos(-0.5) * 0.03, -0.5);
    void wb;
    boxCol(6.2, -2.6, 1.6, 0.5);
    room.spot('gym_bord', tb.x - 0.2, tb.z + 1.1, 1.8, 'Ingvilds bord');
    room.spot('gym_utgang', 0, d / 2 - 0.9, 1.5, 'Gå ut av gymsalen');
    room.at = { ingvild: [tb.x + 0.2, tb.z - 0.8], petter: [0.4, -3.8], kaja: [1.4, -3.9], sander: [-0.8, -3.9], tiril: [-2.0, -3.8], even: [2.4, -3.8] };
    room.spawn = { ...room.world(0, d / 2 - 1.4), yaw: 0 };
  }

  function hall() {
    kit.put(box(w, 0.2, d), std({ color: 0x8a6a4a, roughness: 0.6 }), 0, -0.1, 0);
    // the stage at the north end, with curtains and the banner
    kit.put(box(10, 0.6, 2.6), M.wood, 0, 0.3, -d / 2 + 1.3); boxCol(0, -d / 2 + 1.3, 10, 2.6);
    for (const s of [-1, 1]) kit.put(box(1.4, H - 0.6, 0.2), M.red, s * 5.4, (H - 0.6) / 2 + 0.6, -d / 2 + 0.4);
    add(picture((ctx, cw, ch) => {
      ctx.fillStyle = '#1a3a6a'; ctx.fillRect(0, 0, cw, ch); ctx.fillStyle = '#f0c040'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.font = 'bold 120px system-ui'; ctx.fillText('FORSKERMESSA – 8. TRINN', cw / 2, ch * 0.55);
    }, 6, 0.8), 0, 2.9, -d / 2 + 0.17);
    // windows on the east wall (December dark outside)
    for (const z of [-3, 0, 3]) kit.put(box(0.1, 1.8, 1.6), M.window, w / 2 - 0.17, 2.0, z);
    // a table with mulled juice and cups along the west wall
    kit.put(box(0.8, 0.05, 3.0), M.white, -w / 2 + 0.9, 0.76, 2.4); kit.put(box(0.7, 0.72, 2.9), M.white, -w / 2 + 0.9, 0.38, 2.4);
    kit.put(cyl(0.16, 0.16, 0.4, 12), M.steel, -w / 2 + 0.9, 0.98, 1.6);
    for (let k = 0; k < 10; k++) kit.put(cyl(0.035, 0.03, 0.08, 8), M.red, -w / 2 + 0.75 + (k % 2) * 0.25, 0.82, 2.2 + Math.floor(k / 2) * 0.22);
    boxCol(-w / 2 + 0.9, 2.4, 0.9, 3.1);
    // poster stands: two legs, a frame and the poster (a canvas each, so it can be redrawn)
    room.posters = {};
    const stand = (key, x, z, ry, draw) => {
      kit.push(x, 0, z, ry);
      for (const s of [-1, 1]) { kit.put(box(0.06, 2.2, 0.06), M.dark, s * 0.6, 1.1, 0); kit.put(box(0.5, 0.04, 0.06), M.dark, s * 0.6, 0.02, 0); }
      kit.put(box(1.26, 1.66, 0.04), M.dark, 0, 1.4, -0.03);
      kit.pop();
      boxCol(x, z, 1.4 * Math.abs(Math.cos(ry)) + 0.3, 1.4 * Math.abs(Math.sin(ry)) + 0.3);
      const tex = canvasTex(400, (ctx, cw, ch) => draw(ctx, cw, ch), { w: 300 });
      const m = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.6), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9 }));
      m.position.set(x + Math.sin(ry) * 0.01, 1.4, z + Math.cos(ry) * 0.01); m.rotation.y = ry; group.add(m);
      room.posters[key] = m;
    };
    room.poster = (key, draw) => {
      const m = room.posters[key]; if (!m) return;
      const c = m.material.map.image; draw(c.getContext('2d'), c.width, c.height); m.material.map.needsUpdate = true;
    };
    const sketch = (title, vals, colour) => (ctx, cw, ch) => {
      ctx.fillStyle = '#fbfaf4'; ctx.fillRect(0, 0, cw, ch); ctx.fillStyle = colour; ctx.fillRect(0, 0, cw, ch * 0.16);
      ctx.fillStyle = '#fff'; ctx.font = 'bold 22px system-ui'; ctx.textAlign = 'center';
      const words = title.split(' '), half = Math.ceil(words.length / 2);
      ctx.fillText(words.slice(0, half).join(' '), cw / 2, ch * 0.07); ctx.fillText(words.slice(half).join(' '), cw / 2, ch * 0.135);
      ctx.fillStyle = '#8a8478'; for (let k = 0; k < 4; k++) ctx.fillRect(cw * 0.08, ch * (0.22 + k * 0.04), cw * (0.84 - (k % 2) * 0.2), 6);
      const max = Math.max(...vals);
      vals.forEach((v, i) => { ctx.fillStyle = ['#6a8ab0', '#d8742a', '#5a9a4a'][i % 3]; const bh = v / max * ch * 0.3; ctx.fillRect(cw * (0.14 + i * 0.26), ch * 0.72 - bh, cw * 0.16, bh); });
      ctx.fillStyle = '#2a2a22'; ctx.fillRect(cw * 0.1, ch * 0.72, cw * 0.8, 3);
      ctx.fillStyle = '#8a8478'; for (let k = 0; k < 3; k++) ctx.fillRect(cw * 0.08, ch * (0.8 + k * 0.04), cw * (0.8 - k * 0.15), 6);
    };
    const empty = (ctx, cw, ch) => {
      ctx.fillStyle = '#e8e4d8'; ctx.fillRect(0, 0, cw, ch); ctx.strokeStyle = '#b8b0a0'; ctx.setLineDash([12, 10]); ctx.lineWidth = 4; ctx.strokeRect(16, 16, cw - 32, ch - 32);
      ctx.fillStyle = '#8a8478'; ctx.font = 'bold 26px system-ui'; ctx.textAlign = 'center'; ctx.fillText('Plakaten din', cw / 2, ch / 2);
    };
    stand('min', -1.8, -3.2, 0, empty);
    stand('kaja', 2.2, -3.2, 0, sketch('Hvilket tørkepapir suger mest?', [40, 51, 44], '#8a4a5a'));
    stand('sander', -6.2, -1.0, 0.5, sketch('Nye sko – raskere? (versjon 2)', [9.9, 10.1], '#2a2a30'));
    stand('even', 6.4, -1.0, -0.5, sketch('Musikk og reaksjonstid', [16, 17, 17], '#c8a030'));
    stand('petter', -5.4, 3.0, 0.3, sketch('Kilder i klassechatten', [12, 3], '#5a6a4a'));
    stand('tiril', 5.2, 2.4, -0.3, sketch('Gjør fullmånen oss urolige?', [14, 9], '#3a6a8a'));
    stand('andre', -6.6, -3.4, 0.6, sketch('Hvor fort tørker klær ute?', [5, 8, 3], '#4a6a5a'));
    room.spot('min_plakat', -1.8, -2.0, 1.6, 'Plakatstativet ditt');
    room.spot('tiril_plakat', 5.0, 3.6, 1.6, 'Plakaten til Tiril');
    room.spot('aula_utgang', 0, d / 2 - 0.9, 1.5, 'Gå ut av aulaen');
    room.at = { ingvild: [-0.4, -2.2], tiril: [6.2, 3.4], kaja: [2.8, -2.0], even: [-3.0, -1.6], petter: [-4.6, 3.8], sander: [-5.4, -0.2] };
    room.spawn = { ...room.world(0, d / 2 - 1.4), yaw: 0 };
  }

  batch.flush(group, false);
  group.traverse(o => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = false; } });
  return room;
}
