// 10. trinn, akt 2 (Rettsstaten): additions to today's Nyvik.
// - graffiti on the town hall («NEI TIL VINDKRAFT»), washed off when the case is settled
// - two small rooms, built far outside the landscape like the Act III interiors and entered with
//   G.enterInterior(name): the police station's waiting room and the conflict council's meeting room.
//   They are registered in G.rooms up front, so interiors.js is not needed for them.
import * as THREE from 'three';
import { canvasTex } from './terrain.js';
import { Batcher, Kit, box, cyl } from './kit.js';

const FLOOR = 200;
const ROOMS = { politi: [210, -400, 11, 9], konfliktrad: [250, -400, 10, 9] };

const std = o => new THREE.MeshStandardMaterial({ roughness: 0.85, ...o });

function textTex(lines, { bg = '#1a2a5a', fg = '#ffffff', w = 512, size = 54, font = 'system-ui, sans-serif', rot = 0 } = {}) {
  return canvasTex(128, (ctx, cw, ch) => {
    if (bg) { ctx.fillStyle = bg; ctx.fillRect(0, 0, cw, ch); } else ctx.clearRect(0, 0, cw, ch);
    ctx.save(); ctx.translate(cw / 2, ch / 2); ctx.rotate(rot);
    ctx.fillStyle = fg; ctx.font = `bold ${size}px ${font}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    lines.forEach((l, i) => ctx.fillText(l, 0, (i - (lines.length - 1) / 2) * size * 1.05));
    ctx.restore();
  }, { w });
}
const plane = (tex, w, h, transparent = false) => new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: tex, transparent, roughness: 0.9 }));

export function build(G) {
  const { scene, village, world } = G;

  // ---- the graffiti on the town hall: front wall, between the door and the first window
  {
    const k = village.buildings.kommune, d = 6;
    const p = k.loc(-0.4, d / 2 + 0.2), y = world.heightAt(p.x, p.z);
    const tex = canvasTex(128, (ctx, cw, ch) => {
      ctx.clearRect(0, 0, cw, ch);
      ctx.save(); ctx.translate(cw / 2, ch / 2); ctx.rotate(-0.06);
      ctx.font = 'bold 64px Impact, "Arial Black", sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.lineWidth = 10; ctx.strokeStyle = 'rgba(20,20,20,.75)'; ctx.fillStyle = '#d0202a';
      ctx.strokeText('NEI TIL', 0, -34); ctx.fillText('NEI TIL', 0, -34);
      ctx.strokeText('VINDKRAFT!', 0, 34); ctx.fillText('VINDKRAFT!', 0, 34);
      ctx.restore();
    }, { w: 256 });
    const g = plane(tex, 1.5, 0.75, true);
    g.position.set(p.x, y + 1.2, p.z); g.rotation.y = k.rot; scene.add(g);
    G.graffiti = g;
    if (G.state.quest >= 3) g.visible = false;   // washed off after the conflict council (quest 3)
  }

  G.rettsstat = { rooms: {} };
  for (const [name, [ox, oz, w, d]] of Object.entries(ROOMS)) G.rooms[name] = G.rettsstat.rooms[name] = room(G, name, ox, oz, w, d);
}

function room(G, name, ox, oz, w, d) {
  const { world } = G, H = 3.2;
  const group = new THREE.Group(); group.position.set(ox, FLOOR, oz); group.visible = false; G.scene.add(group);
  const batch = new Batcher(), kit = new Kit(batch);
  const r = { name, group, spots: {}, origin: [ox, oz] };
  r.contains = (x, z) => Math.abs(x - ox) < w / 2 + 1 && Math.abs(z - oz) < d / 2 + 1;
  r.world = (lx, lz) => ({ x: ox + lx, z: oz + lz });
  r.spot = (id, lx, lz, rad, label) => { const s = { id, x: ox + lx, z: oz + lz, r: rad, label }; r.spots[id] = s; G.village.spots[id] = s; };
  r.place = (id, lx, lz, faceX = 0, faceZ = 0) => {
    const n = G.cast.get(id); n.place(ox + lx, oz + lz, Math.atan2(faceX - lx, faceZ - lz)); n.show(true); return n;
  };
  // r.sit(id, lx, lz, faceX, faceZ, seatH): seated on the chair or bench at (lx, lz), facing (faceX, faceZ)
  r.sit = (id, lx, lz, faceX = 0, faceZ = 0, seatH) => {
    const n = G.cast.get(id); n.sit(ox + lx, oz + lz, Math.atan2(faceX - lx, faceZ - lz), seatH); return n;
  };
  world.addZone(ox - w / 2 - 2, ox + w / 2 + 2, oz - d / 2 - 2, oz + d / 2 + 2);
  world.addPlatform(ox - w / 2 - 1, ox + w / 2 + 1, oz - d / 2 - 1, oz + d / 2 + 1, FLOOR);
  const col = (lx, lz, rad) => world.addCollider(ox + lx, oz + lz, rad);
  const boxCol = (lx, lz, bw, bd) => world.addBoxCollider(ox + lx, oz + lz, bw, bd, 0);

  const M = name === 'politi'
    ? { wall: std({ color: 0xdfe3e6 }), floor: std({ color: 0x8a8f94 }), trim: std({ color: 0x1a2a5a }) }
    : { wall: std({ color: 0xefe6d2 }), floor: std({ color: 0x9a7a54 }), trim: std({ color: 0x5a7a6a }) };
  Object.assign(M, {
    ceiling: std({ color: 0xf2f0ea }), wood: std({ color: 0x8a6a48 }), dark: std({ color: 0x2a2a2e }),
    seat: std({ color: name === 'politi' ? 0x3a5a8a : 0xb8783a }), plant: std({ color: 0x3a7a3a }), pot: std({ color: 0xa0522d }),
    window: new THREE.MeshStandardMaterial({ color: 0xbcd6ee, emissive: 0x9ac0e8, emissiveIntensity: 0.7 }),
  });
  const chair = (lx, lz, ry) => {
    kit.push(lx, 0, lz, ry);
    kit.put(box(0.5, 0.07, 0.48), M.seat, 0, 0.46, 0);
    for (const [px, pz] of [[-0.21, -0.19], [0.21, -0.19], [-0.21, 0.19], [0.21, 0.19]]) kit.put(cyl(0.025, 0.025, 0.44, 5), M.dark, px, 0.22, pz);
    kit.put(box(0.5, 0.5, 0.06), M.seat, 0, 0.74, -0.22);
    kit.pop();
  };

  // shell
  kit.put(box(w, 0.2, d), M.floor, 0, -0.1, 0);
  kit.put(box(w, 0.2, d), M.ceiling, 0, H, 0);
  for (const s of [-1, 1]) {
    kit.put(box(w, H, 0.25), M.wall, 0, H / 2, s * d / 2);
    kit.put(box(0.25, H, d), M.wall, s * w / 2, H / 2, 0);
    kit.put(box(w, 0.25, 0.27), M.trim, 0, 0.12, s * d / 2);
    boxCol(0, s * d / 2, w, 0.5); boxCol(s * w / 2, 0, 0.5, d);
  }
  for (const z of [-2, 2]) kit.put(box(0.1, 1.4, 1.6), M.window, -w / 2 + 0.15, 1.7, z);
  kit.put(box(1.2, 2.2, 0.1), M.dark, 0, 1.1, d / 2 - 0.14);        // the way out
  const lights = new THREE.Group(); group.add(lights);
  lights.add(new THREE.HemisphereLight(0xffffff, 0x7a7068, 1.7));
  const pl = new THREE.PointLight(0xfff2dc, 10, w * 1.6, 1.6); pl.position.set(0, H - 0.6, 0); lights.add(pl);

  const sign = (lines, opts, lx, ly, lz, sw, sh, ry = 0) => { const m = plane(textTex(lines, opts), sw, sh); m.position.set(lx, ly, lz); m.rotation.y = ry; group.add(m); };

  if (name === 'politi') {
    // the counter, Hallgeir behind it; a bench for the waiting room; the door to the interview room
    kit.put(box(4, 1.05, 0.7), M.wood, 1.5, 0.52, -2.2);
    kit.put(box(4.2, 0.06, 0.9), M.trim, 1.5, 1.08, -2.2);
    boxCol(1.5, -2.2, 4.2, 0.9);
    kit.put(box(2.6, 0.45, 0.55), M.seat, -3.4, 0.24, 1.2); boxCol(-3.4, 1.2, 2.6, 0.6);
    kit.put(box(2.6, 0.5, 0.08), M.seat, -3.4, 0.7, 1.45);
    kit.put(box(1.0, 2.1, 0.08), M.dark, -3.6, 1.05, -d / 2 + 0.15);
    // a small table where the lawyer talks to her client
    kit.put(box(1.4, 0.06, 0.9), M.wood, -1.4, 0.75, 2.4); kit.put(cyl(0.05, 0.05, 0.74, 6), M.dark, -1.4, 0.37, 2.4); col(-1.4, 2.4, 0.7);
    chair(-2.3, 2.4, Math.PI / 2); chair(-0.5, 2.4, -Math.PI / 2);
    kit.put(cyl(0.22, 0.18, 0.35, 8), M.pot, 4.6, 0.18, 3.6); kit.put(cyl(0.05, 0.35, 0.9, 6), M.plant, 4.6, 0.8, 3.6);
    sign(['POLITIET'], { bg: '#1a2a5a' }, 1.5, 2.5, -d / 2 + 0.14, 2.4, 0.5);
    sign(['AVHØR'], { bg: '#2a2a2e', size: 70 }, -3.6, 2.35, -d / 2 + 0.2, 0.9, 0.3);
    sign(['Du har rett til å vite', 'hva du er mistenkt for.', 'Du har rett til forsvarer.', 'Du har rett til å tie.'],
      { bg: '#f4f4f0', fg: '#1a2a5a', size: 40, w: 512 }, w / 2 - 0.14, 1.7, 1.2, 1.4, 1.1, -Math.PI / 2);
    r.spawn = { ...r.world(0, d / 2 - 1.2), yaw: 0 };
    r.spot('pl_utgang', 0, d / 2 - 0.6, 1.6, 'Gå ut av politistasjonen');
    r.at = { hallgeir: [1.5, -2.9], ande: [-3.4, 1.15], berg: [-2.3, 2.4], player: [-0.6, 0.6] };   // ande: on the bench
  } else {
    // a round table with four chairs, a flip chart and a plant
    kit.put(cyl(1.05, 1.05, 0.06, 18), M.wood, 0, 0.75, -0.6); kit.put(cyl(0.08, 0.08, 0.74, 6), M.dark, 0, 0.37, -0.6); col(0, -0.6, 1.2);
    for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + Math.PI / 4; chair(Math.sin(a) * 1.55, -0.6 + Math.cos(a) * 1.55, a + Math.PI); }
    kit.put(box(1.0, 1.3, 0.05), std({ color: 0xffffff }), 3.6, 1.4, -2.8, -0.5); kit.put(box(0.05, 1.5, 0.05), M.dark, 3.6, 0.75, -2.75);
    kit.put(cyl(0.22, 0.18, 0.35, 8), M.pot, -4.2, 0.18, -3.6); kit.put(cyl(0.05, 0.4, 1.0, 6), M.plant, -4.2, 0.85, -3.6);
    sign(['KONFLIKTRÅDET'], { bg: '#5a7a6a' }, 0, 2.5, -d / 2 + 0.14, 2.8, 0.5);
    sign(['Snakke sammen –', 'ikke om hverandre'], { bg: '#fffdf6', fg: '#3a4a40', size: 46, font: 'Georgia, serif' }, 3.6, 1.55, -2.74, 0.9, 0.6, -0.5);
    r.spawn = { ...r.world(0, d / 2 - 1.2), yaw: 0 };
    r.spot('kr_utgang', 0, d / 2 - 0.6, 1.6, 'Gå ut');
    const seat = i => { const a = i * Math.PI / 2 + Math.PI / 4; return [Math.sin(a) * 1.55, -0.6 + Math.cos(a) * 1.55]; };   // on the chairs
    r.at = { randi: seat(2), jonas: seat(1), solveig: seat(3), player: [0.2, 2.6] };
  }
  batch.flush(group, false);
  group.traverse(o => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = false; } });
  return r;
}
