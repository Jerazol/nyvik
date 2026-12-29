// Norsk 8. trinn, Akt 3 «Skriveverkstedet»: the act's addon and its two rooms.
//   build(G)                      – today's Nyvik with the library still closed (world/nor_by.js: sign, notice, bokbuss,
//                                    door spot «bibliotek»); used as the act's addon.
//   buildInterior(G, 'verksted')  – the library's back room, opened for the writing club: two work tables, a whiteboard,
//                                    Ragna's table with the four «lenses» (film strip, thought cloud, speech bubble, eye)
//                                    and the manuscript «Lykta». Spots: v_ragna, v_manus, v_tavle, ut_verksted.
//   buildInterior(G, 'fortelling')– the story world of «Lykta» as a stage set: a shore at dusk in the rain, a boathouse,
//                                    a short jetty, the fjord and a faint light out on the water. Four floating lens signs.
//                                    Spots: linse_handling, linse_tanke, linse_replikk, linse_skildring, ut_fortelling.
//                                    room.lens(id, on) shows/hides a lens sign (used ones fade).
// ORIGINs x 680–760, z -560 (on the raised floor far away, like world/nor_rooms.js).
import * as THREE from 'three';
import { Batcher, Kit, box, cyl } from './kit.js';
import { canvasTex } from './terrain.js';
import { build as buildTown } from './nor_by.js';

export function build(G) { buildTown(G); }

const FLOOR = 200, ORIGIN = { verksted: [690, -560], fortelling: [750, -560] }, SIZE = { verksted: [12, 10], fortelling: [16, 14] };
const std = o => new THREE.MeshStandardMaterial({ roughness: 0.82, ...o });

function signMesh(w, h, draw, px = 512, opts = {}) {
  const tex = canvasTex(Math.round(px * h / w), draw, { w: px });
  return new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9, transparent: !!opts.transparent, side: opts.double ? THREE.DoubleSide : THREE.FrontSide }));
}
export const LENSES = {
  handling: { icon: '🎞️', label: 'Handlingsreferat', colour: '#c8553d' },
  tanke: { icon: '💭', label: 'Tankereferat', colour: '#6a4c93' },
  replikk: { icon: '💬', label: 'Replikk', colour: '#2a7a9a' },
  skildring: { icon: '👁️', label: 'Skildring', colour: '#3a8a4a' },
};
const lensSign = (id, px = 256) => signMesh(0.9, 0.9, (ctx, cw, ch) => {
  const L = LENSES[id];
  ctx.clearRect(0, 0, cw, ch);
  ctx.fillStyle = L.colour; ctx.beginPath(); ctx.arc(cw / 2, ch / 2, cw * 0.47, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#fff8e8'; ctx.beginPath(); ctx.arc(cw / 2, ch / 2, cw * 0.4, 0, Math.PI * 2); ctx.fill();
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = `${Math.round(cw * 0.42)}px system-ui, sans-serif`; ctx.fillText(L.icon, cw / 2, ch * 0.47);
}, px, { transparent: true, double: true });

function shell(G, name) {
  const { world } = G;
  const [ox, oz] = ORIGIN[name], [w, d] = SIZE[name];
  const group = new THREE.Group(); group.position.set(ox, FLOOR, oz); G.scene.add(group);
  const room = { name, group, spots: {}, origin: [ox, oz] };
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
  const col = (lx, lz, bw, bd) => world.addBoxCollider(ox + lx, oz + lz, bw, bd, 0);
  const add = (mesh, x, y, z, ry = 0) => { mesh.position.set(x, y, z); mesh.rotation.y = ry; group.add(mesh); return mesh; };
  return { room, group, w, d, col, add };
}

export function buildInterior(G, name) {
  return name === 'fortelling' ? storyWorld(G) : workshop(G);
}

// ------------------------------------------------------------------ the workshop room
function workshop(G) {
  const { room, group, w, d, col, add } = shell(G, 'verksted');
  const H = 3.2; room.height = H;
  const batch = new Batcher(), kit = new Kit(batch);
  const M = {
    floor: std({ color: 0x9a7a58, roughness: 0.6 }), wall: std({ color: 0xf2ecdc }), ceiling: std({ color: 0xf6f2e8 }), accent: std({ color: 0x7a3a3a }),
    table: std({ color: 0xc8a878 }), dark: std({ color: 0x2e2a28 }), chair: std({ color: 0x3a5a7a }), metal: std({ color: 0x9aa0a6, metalness: 0.5, roughness: 0.4 }),
    board: std({ color: 0xfafaf6, roughness: 0.4 }), paper: std({ color: 0xece2c4 }), old: std({ color: 0x6a4a2a, roughness: 0.9 }),
    panel: new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfff4e4, emissiveIntensity: 0.9 }),
    books: [0x8a3a2a, 0x2a4a7a, 0x3a6a3a, 0xc8a040, 0x5a3a6a].map(c => std({ color: c })),
  };
  kit.put(box(w, 0.2, d), M.floor, 0, -0.1, 0);
  kit.put(box(w, 0.3, d), M.ceiling, 0, H, 0);
  for (const [x, z] of [[-2.5, -2], [2.5, -2], [-2.5, 2], [2.5, 2]]) kit.put(box(1.8, 0.04, 0.6), M.panel, x, H - 0.17, z);
  for (const s of [-1, 1]) {
    kit.put(box(w, H, 0.3), M.wall, 0, H / 2, s * d / 2);
    kit.put(box(0.3, H, d), M.wall, s * w / 2, H / 2, 0);
    col(0, s * d / 2, w, 0.6); col(s * w / 2, 0, 0.6, d);
  }
  kit.put(box(1.2, 2.3, 0.1), M.dark, 0, 1.15, d / 2 - 0.2);                          // the door (south)
  const lights = new THREE.Group(); group.add(lights);
  lights.add(new THREE.HemisphereLight(0xfff8ec, 0x6a5a4a, 1.7));
  const pl = new THREE.PointLight(0xfff0dc, 8, w * 1.3, 1.6); pl.position.set(0, H - 0.8, 0); lights.add(pl);

  // the whiteboard on the north wall, with the four modes written on it
  kit.put(box(3.6, 1.4, 0.06), M.board, 0, 1.65, -d / 2 + 0.2);
  const tavle = signMesh(3.4, 1.25, (ctx, cw, ch) => {
    ctx.fillStyle = '#fafaf6'; ctx.fillRect(0, 0, cw, ch); ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.fillStyle = '#1d2a4a'; ctx.font = 'bold 40px system-ui, sans-serif'; ctx.fillText('Fire forteljarmåtar', 24, 40);
    const rows = [['#c8553d', 'Handlingsreferat – kva skjer?'], ['#6a4c93', 'Tankereferat – kva tenkjer ho?'], ['#2a7a9a', 'Replikk – kva seier dei?'], ['#3a8a4a', 'Skildring – kva ser, høyrer, luktar vi?']];
    rows.forEach(([c, t], i) => { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(40, 100 + i * 42, 12, 0, 7); ctx.fill(); ctx.fillStyle = '#2a2a2a'; ctx.font = '30px system-ui, sans-serif'; ctx.fillText(t, 64, 101 + i * 42); });
  }, 768);
  add(tavle, 0, 1.65, -d / 2 + 0.24);
  room.spot('v_tavle', 0, -d / 2 + 1.5, 1.4, 'Tavla');

  // two work tables with chairs and papers (west and east), Ragna's table in front of the board
  const table = (x, z, ry, len = 2.2) => {
    kit.push(x, 0, z, ry);
    kit.put(box(len, 0.05, 0.9), M.table, 0, 0.74, 0);
    for (const sx of [-len / 2 + 0.08, len / 2 - 0.08]) for (const sz of [-0.38, 0.38]) kit.put(cyl(0.025, 0.025, 0.72, 5), M.metal, sx, 0.36, sz);
    kit.pop();
  };
  const chair = (x, z, ry) => {
    kit.push(x, 0, z, ry);
    kit.put(box(0.44, 0.05, 0.44), M.chair, 0, 0.45, 0); kit.put(box(0.44, 0.42, 0.05), M.chair, 0, 0.7, -0.2);
    for (const sx of [-0.19, 0.19]) for (const sz of [-0.19, 0.19]) kit.put(cyl(0.014, 0.014, 0.45, 4), M.metal, sx, 0.22, sz);
    kit.pop();
  };
  for (const sx of [-1, 1]) {
    const x = sx * 3.4;
    table(x, 0.8, Math.PI / 2, 2.6); col(x, 0.8, 1.0, 2.7);
    for (const dz of [-0.6, 0.6]) { chair(x - sx * 0.85, 0.8 + dz, sx > 0 ? Math.PI / 2 : -Math.PI / 2); }
    for (let k = 0; k < 3; k++) kit.put(box(0.22, 0.005, 0.3), M.paper, x + (k - 1) * 0.12, 0.77, 0.4 + k * 0.4, 0, 0.2 * k);
  }
  table(0, -2.2, 0, 2.4); col(0, -2.2, 2.5, 1.0);
  // the manuscript box on Ragna's table
  kit.put(box(0.5, 0.18, 0.36), M.old, 0.5, 0.86, -2.2, 0.1);
  kit.put(box(0.36, 0.03, 0.28), M.paper, 0.5, 0.97, -2.2, 0.1);
  room.spot('v_manus', 0.5, -1.2, 1.3, 'Manuset «Lykta»');
  // the four lenses on the table (small upright signs)
  const lensGroup = new THREE.Group(); group.add(lensGroup);
  Object.keys(LENSES).forEach((id, i) => { const m = lensSign(id); m.scale.setScalar(0.32); m.position.set(-0.9 + i * 0.32, 0.93, -2.3); lensGroup.add(m); });
  // a bookshelf on the east wall and a poster on the west wall
  kit.put(box(0.4, 2.0, 2.6), M.dark, w / 2 - 0.4, 1.0, -2.6); col(w / 2 - 0.4, -2.6, 0.6, 2.7);
  for (let r = 0; r < 4; r++) for (let k = 0; k < 9; k++) kit.put(box(0.26, 0.32, 0.07 + (k % 3) * 0.02), M.books[(k + r) % 5], w / 2 - 0.55, 0.3 + r * 0.45, -3.6 + k * 0.24);
  const poster = signMesh(1.6, 1.1, (ctx, cw, ch) => {
    ctx.fillStyle = '#7a3a3a'; ctx.fillRect(0, 0, cw, ch); ctx.fillStyle = '#fff'; ctx.textAlign = 'center';
    ctx.font = 'bold 54px Georgia, serif'; ctx.fillText('NYVIK-BOKA', cw / 2, 90);
    ctx.font = 'italic 32px Georgia, serif'; ctx.fillText('forteljingar frå unge i Nyvik', cw / 2, 150);
    ctx.font = '28px system-ui, sans-serif'; ctx.fillText('Kjem før jul', cw / 2, 260);
  });
  add(poster, -w / 2 + 0.17, 1.7, -1.8, Math.PI / 2);
  room.spot('v_ragna', -0.6, -1.2, 1.4, 'Ragnas bord');
  room.spot('ut_verksted', 0, d / 2 - 0.9, 1.3, 'Gå ut av biblioteket');
  room.at = { ragna: [-0.8, -2.9], tavle: [1.2, -3.6], vest: [-2.4, 0.4], vest2: [-2.4, 1.4], aust: [2.4, 0.4], aust2: [2.4, 1.4], dor: [1.4, 3.2] };
  room.spawn = { ...room.world(0, d / 2 - 1.5), yaw: 0 };
  batch.flush(group, false);
  group.traverse(o => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = false; } });
  return room;
}

// ------------------------------------------------------------------ the story world («Lykta», around 1920)
function storyWorld(G) {
  const { room, group, w, d, col, add } = shell(G, 'fortelling');
  room.height = 9;
  const batch = new Batcher(), kit = new Kit(batch);
  const M = {
    sand: std({ color: 0x6a6656 }), rock: std({ color: 0x4a4a4e, roughness: 0.95 }), grass: std({ color: 0x3e4a36 }),
    wall: std({ color: 0x4a3626, roughness: 0.95 }), roof: std({ color: 0x2a2a2a }), plank: std({ color: 0x5a4a38 }), door: std({ color: 0x3a2a1c }),
    water: new THREE.MeshStandardMaterial({ color: 0x23323e, roughness: 0.25, metalness: 0.2 }), post: std({ color: 0x3a2e24 }),
  };
  // the sky: a dark painted backdrop all around (inside of an open cylinder) and a dark lid
  const skyTex = canvasTex(256, (ctx, cw, ch) => {
    const g = ctx.createLinearGradient(0, 0, 0, ch); g.addColorStop(0, '#20263a'); g.addColorStop(0.5, '#46506a'); g.addColorStop(0.58, '#6a7280'); g.addColorStop(0.62, '#3a4a58'); g.addColorStop(1, '#2a3a48');
    ctx.fillStyle = g; ctx.fillRect(0, 0, cw, ch);
    ctx.fillStyle = 'rgba(24,28,40,.5)'; for (let i = 0; i < 14; i++) { ctx.beginPath(); ctx.ellipse((i * 97) % cw, 18 + ((i * 53) % 70), 50 + (i % 4) * 20, 8 + (i % 3) * 4, 0, 0, 7); ctx.fill(); }
    ctx.fillStyle = '#262c34'; ctx.beginPath(); ctx.moveTo(0, ch * 0.6);
    for (let x = 0; x <= cw; x += 8) ctx.lineTo(x, ch * 0.6 - 4 - Math.abs(Math.sin(x * 0.011) * Math.sin(x * 0.037)) * 34); ctx.lineTo(cw, ch * 0.62); ctx.lineTo(0, ch * 0.62); ctx.fill();
  }, { w: 1024 });
  skyTex.wrapS = THREE.RepeatWrapping; skyTex.repeat.x = 2;
  const R = Math.max(w, d) * 0.75 + 3;
  add(new THREE.Mesh(new THREE.CylinderGeometry(R, R, 14, 24, 1, true), new THREE.MeshBasicMaterial({ side: THREE.BackSide, fog: false, map: skyTex })), 0, 4.2, 0);
  add(new THREE.Mesh(new THREE.CircleGeometry(R, 24), new THREE.MeshBasicMaterial({ color: 0x20263a, fog: false, side: THREE.DoubleSide })), 0, 11, 0).rotation.x = Math.PI / 2;
  add(new THREE.Mesh(new THREE.CircleGeometry(R, 24), new THREE.MeshStandardMaterial({ color: 0x23323e, roughness: 0.3, metalness: 0.2 })), 0, -0.34, 0).rotation.x = -Math.PI / 2;
  // the ground: shore (south half) and the fjord (north half)
  kit.put(box(w, 0.2, d * 0.55), M.sand, 0, -0.1, d * 0.225);
  kit.put(box(w, 0.2, d * 0.45), M.water, 0, -0.32, -d * 0.275);
  kit.put(box(w, 0.4, 1.2), M.grass, 0, -0.05, d / 2 - 0.6);
  col(0, -d * 0.275 - 0.6, w, d * 0.45 - 1.2);                                          // the water is not walkable
  for (const [x, z, s] of [[-6.5, 0.8, 0.9], [-5.4, 1.6, 0.6], [6.2, 0.4, 1.1], [5.3, 2.4, 0.7], [-2.8, 4.8, 0.5], [3.6, 5.4, 0.6]]) {
    kit.put(new THREE.DodecahedronGeometry(s, 0), M.rock, x, s * 0.35, z, x, 0, 0, 1.2, 0.7, 1); col(x, z, s * 1.6, s * 1.6);
  }
  // the boathouse (west): dark planks, a turf-less tar roof, a wide door towards the water
  kit.push(-4.2, 0, -0.4, 0.15);
  kit.put(box(3.2, 2.2, 4.0), M.wall, 0, 1.1, 0);
  for (const s of [-1, 1]) kit.put(box(1.85, 0.08, 4.3), M.roof, s * 0.82, 2.65, 0, 0, 0, s * 0.62);
  kit.put(box(1.8, 1.8, 0.06), M.door, 0, 0.95, -2.02);
  kit.put(box(0.5, 0.4, 0.06), M.door, 1.0, 1.5, 2.02);                                // a small window
  kit.pop(); col(-4.2, -0.4, 3.4, 4.2);
  // the jetty (east of the boathouse), out over the water
  kit.put(box(1.4, 0.12, 4.4), M.plank, 0.6, 0.1, -2.6);
  for (const z of [-0.8, -2.6, -4.4]) for (const sx of [-0.6, 0.6]) kit.put(cyl(0.08, 0.08, 1.0, 6), M.post, 0.6 + sx, -0.3, z);
  // a fence post by the road (south-east), where the voice comes from
  for (let i = 0; i < 5; i++) kit.put(box(0.1, 0.9, 0.1), M.post, 3 + i * 1.1, 0.45, 5.2);
  kit.put(box(4.6, 0.06, 0.06), M.post, 5.2, 0.75, 5.2);

  const lights = new THREE.Group(); group.add(lights);
  lights.add(new THREE.HemisphereLight(0xa8b8cc, 0x4a4038, 2.4));
  const moon = new THREE.DirectionalLight(0xaabbdd, 1.3); moon.position.set(-4, 8, -6); lights.add(moon);
  // the girl's lantern (warm, flickering) and the faint answer light out on the fjord
  const lantern = new THREE.PointLight(0xffc070, 6, 7, 1.6); lantern.position.set(0.6, 1.4, -1.0); lights.add(lantern);
  const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.13, 0.09), new THREE.MeshStandardMaterial({ color: 0xffd890, emissive: 0xffb050, emissiveIntensity: 1.4 }));
  lamp.position.set(0.88, 0.72, -1.15); group.add(lamp);
  const far = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffe0a0, fog: false }));
  far.position.set(3.5, 0.2, -d / 2 + 1.5); group.add(far);
  // rain: slanted streaks in one LineSegments, moved down a little every frame while the room is drawn
  const N = 260, pos = new Float32Array(N * 6);
  for (let i = 0; i < N; i++) {
    const x = (Math.random() - 0.5) * w, y = Math.random() * 6, z = (Math.random() - 0.5) * d;
    pos.set([x, y, z, x + 0.06, y - 0.45, z], i * 6);
  }
  const rg = new THREE.BufferGeometry(); rg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const rain = new THREE.LineSegments(rg, new THREE.LineBasicMaterial({ color: 0x9ab0c8, transparent: true, opacity: 0.45 }));
  rain.frustumCulled = false; group.add(rain);

  // the four lens signs: film strip at the jetty, thought cloud by the girl, speech bubble at the road, eye by the boathouse
  room.lensMesh = {};
  const LPOS = { handling: [2.1, -3.2], tanke: [2.6, 0.6], replikk: [4.8, 4.2], skildring: [-2.0, 1.6] };
  for (const [id, [x, z]] of Object.entries(LPOS)) {
    const m = lensSign(id); m.position.set(x, 1.9, z); group.add(m); room.lensMesh[id] = m;
    kit.put(cyl(0.03, 0.03, 1.4, 5), M.post, x, 0.7, z);
    room.spot('linse_' + id, x, z + 0.9, 1.4, `Linsa: ${LENSES[id].label}`);
  }
  room.lens = (id, on) => { const m = room.lensMesh[id]; m.material.opacity = on ? 1 : 0.35; m.scale.setScalar(on ? 1 : 0.45); };
  // every frame while the room is shown (game.js calls room.update): rain falls, the lantern flickers,
  // the lens signs turn to the camera
  room.update = (dt, t) => {
    if (!group.visible) return;
    rain.position.y = -((t * 5) % 3);
    lantern.intensity = 5.4 + Math.sin(t * 9) * 0.5 + Math.sin(t * 23) * 0.3;
    const cp = G.camera.position;
    for (const m of Object.values(room.lensMesh)) m.rotation.y = Math.atan2(cp.x - (group.position.x + m.position.x), cp.z - (group.position.z + m.position.z));
  };

  room.spot('ut_fortelling', 0, d / 2 - 1.6, 1.5, 'Legg fra deg manuset');
  room.at = { jenta: [0.6, -1.3], spawn: [0, d / 2 - 2.4] };
  room.spawn = { ...room.world(0, d / 2 - 2.4), yaw: 0 };
  batch.flush(group, false);
  group.traverse(o => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = false; } });
  return room;
}
