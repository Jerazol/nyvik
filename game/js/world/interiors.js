// Interiors for Act III's time jump: the Storting chamber, the government's meeting room and
// a courtroom. Loaded only when the player first steps through the time stone.
// Rooms are built far outside the landscape on a raised platform; the outdoor world is
// hidden while the player is inside (see G.enterInterior in game.js).
import * as THREE from 'three';
import { Batcher, Kit, box, cyl } from './kit.js';
import { canvasTex } from './terrain.js';
import { addGlimpseStone } from './glimpses.js';

const FLOOR = 200;
const ORIGIN = { storting: [0, -400], regjering: [70, -400], retten: [140, -400] };

const std = o => new THREE.MeshStandardMaterial({ roughness: 0.85, ...o });
let MAT = null;
function materials() {
  if (MAT) return MAT;
  const panel = canvasTex(128, (ctx, w, h) => {
    ctx.fillStyle = '#c9b48c'; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = 'rgba(120,96,60,.35)'; ctx.lineWidth = 3;
    for (let x = 0; x < w; x += 64) for (let y = 0; y < h; y += 64) ctx.strokeRect(x + 6, y + 6, 52, 52);
  }, { repeat: 4 });
  const parquet = canvasTex(128, (ctx, w, h) => {
    ctx.fillStyle = '#5a3c24'; ctx.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 16) for (let x = 0; x < w; x += 64) {
      const v = 120 + Math.random() * 40 | 0; ctx.fillStyle = `rgb(${v},${v * 0.72 | 0},${v * 0.45 | 0})`;
      ctx.fillRect((x + ((y / 16) % 2) * 32) % w, y, 63, 15); ctx.fillRect((x + ((y / 16) % 2) * 32) - w, y, 63, 15);
    }
  }, { repeat: 8 });
  MAT = {
    wall: std({ map: panel }), floor: std({ map: parquet }), carpet: std({ color: 0x7a2a2e, roughness: 1 }),
    desk: std({ color: 0x5a3a24 }), chair: std({ color: 0x8a2a30 }), dark: std({ color: 0x2a2220 }),
    ceiling: std({ color: 0xeee6d6 }), gold: std({ color: 0xc8a040, metalness: 0.6, roughness: 0.35 }),
    lamp: new THREE.MeshStandardMaterial({ color: 0xfff0d0, emissive: 0xffe0a0, emissiveIntensity: 1.2 }),
    window: new THREE.MeshStandardMaterial({ color: 0xbcd6ee, emissive: 0x9ac0e8, emissiveIntensity: 0.7 }),
    blue: std({ color: 0x2a4a7a }), white: std({ color: 0xf2efe8 }), red: std({ color: 0xb0282a }),
    // Stortingssalen: light carved wood, red leather, red walls, gilding, a coffered ceiling
    lightwood: std({ color: 0xd8b27a, roughness: 0.7 }), leather: std({ color: 0x8a1f27, roughness: 0.55 }),
    redwall: std({ color: 0x7a1c1e, roughness: 0.9 }), drape: std({ color: 0x55141a, roughness: 1 }),
    darkwood: std({ color: 0x4a2b1b, roughness: 0.8 }), redcarpet: std({ color: 0xa8262a, roughness: 1 }),
    gallery: std({ color: 0x2a1a12, roughness: 1 }),
    coffers: std({ map: canvasTex(128, (ctx, w, h) => {
      ctx.fillStyle = '#8a6430'; ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#5a3a1c'; ctx.fillRect(14, 14, w - 28, h - 28);
      ctx.fillStyle = '#d8b060'; ctx.fillRect(0, 0, w, 6); ctx.fillRect(0, 0, 6, h);
      ctx.fillStyle = '#c89a48'; ctx.beginPath(); ctx.arc(w / 2, h / 2, 14, 0, 7); ctx.fill();
    }, { repeat: 10 }), roughness: 0.6, metalness: 0.2 }),
  };
  return MAT;
}
// A painted canvas on a wall (mural, portraits, coat of arms)
function picture(draw, w, h) {
  const t = canvasTex(256, draw, { w: Math.round(256 * w / h) });
  return new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: t, roughness: 0.9 }));
}

export function buildInterior(G, name) {
  const { world } = G;
  const [ox, oz] = ORIGIN[name];
  const M = materials();
  const group = new THREE.Group(); group.position.set(ox, FLOOR, oz); G.scene.add(group);
  const batch = new Batcher(), kit = new Kit(batch);
  const room = { name, group, spots: {}, origin: [ox, oz] };
  const W = { storting: [28, 26], regjering: [16, 14], retten: [18, 18] }[name];
  const [w, d] = W, H = name === 'storting' ? 8 : 5;
  room.contains = (x, z) => Math.abs(x - ox) < w / 2 + 1 && Math.abs(z - oz) < d / 2 + 1;
  room.world = (lx, lz) => ({ x: ox + lx, z: oz + lz });
  room.spot = (id, lx, lz, r, label) => { const s = { id, x: ox + lx, z: oz + lz, r, label }; room.spots[id] = s; G.village.spots[id] = s; };
  room.place = (id, lx, lz, faceX = 0, faceZ = 0) => {
    const n = G.cast.get(id); n.place(ox + lx, oz + lz, Math.atan2(faceX - lx, faceZ - lz)); n.root.visible = true; return n;
  };
  // room.sit(id, lx, lz, faceX, faceZ, seatH): seat a person on a chair whose seat centre is at (lx, lz), facing (faceX, faceZ);
  // seatH: the seat height above the floor they sit on (leave out for an ordinary chair)
  room.sit = (id, lx, lz, faceX = 0, faceZ = 0, seatH) => {
    const n = G.cast.get(id); n.sit(ox + lx, oz + lz, Math.atan2(faceX - lx, faceZ - lz), seatH); n.root.visible = true; return n;
  };
  world.addZone(ox - w / 2 - 2, ox + w / 2 + 2, oz - d / 2 - 2, oz + d / 2 + 2);
  world.addPlatform(ox - w / 2 - 1, ox + w / 2 + 1, oz - d / 2 - 1, oz + d / 2 + 1, FLOOR);
  const col = (lx, lz, r) => world.addCollider(ox + lx, oz + lz, r);
  const boxCol = (lx, lz, bw, bd, rot = 0) => world.addBoxCollider(ox + lx, oz + lz, bw, bd, rot);
  // A chair with four legs and a back (cushioned in `cushion`); the sitter faces local +z, turned by `ry`.
  const chair = (lx, lz, ry, cushion, { y = 0, back = 0.75 } = {}) => {
    kit.push(lx, y, lz, ry);
    kit.put(box(0.55, 0.08, 0.5), M.desk, 0, 0.46, 0);
    for (const [px, pz] of [[-0.23, -0.2], [0.23, -0.2], [-0.23, 0.2], [0.23, 0.2]]) kit.put(box(0.05, 0.44, 0.05), M.dark, px, 0.22, pz);
    kit.put(box(0.55, back, 0.07), M.desk, 0, 0.5 + back / 2, -0.24);
    kit.put(box(0.45, back * 0.75, 0.03), cushion, 0, 0.5 + back / 2, -0.2);
    kit.put(box(0.47, 0.05, 0.42), cushion, 0, 0.52, 0.01);
    kit.pop();
  };

  // shell: floor, walls, ceiling
  const st = name === 'storting';
  kit.put(box(w, 0.2, d), M.floor, 0, -0.1, 0);
  kit.put(box(w, 0.3, d), st ? M.coffers : M.ceiling, 0, H, 0);
  for (const s of [-1, 1]) {
    kit.put(box(w, H, 0.3), st ? M.redwall : M.wall, 0, H / 2, s * d / 2);
    kit.put(box(0.3, H, d), st ? M.redwall : M.wall, s * w / 2, H / 2, 0);
    boxCol(0, s * d / 2, w, 0.6); boxCol(s * w / 2, 0, 0.6, d);
  }
  const lights = new THREE.Group(); group.add(lights);
  lights.add(new THREE.HemisphereLight(0xfff4e0, 0x6a5a48, 1.6));
  const pl = new THREE.PointLight(0xffe8c0, 14, w * 1.4, 1.6); pl.position.set(0, H - 1.2, 0); lights.add(pl);
  const dl = new THREE.DirectionalLight(0xfff0dc, 1.2); dl.position.set(3, H, 6); dl.target.position.set(0, 0, 0); lights.add(dl, dl.target);

  if (name === 'storting') buildStorting(); else if (name === 'regjering') buildRegjering(); else buildRetten();

  batch.flush(group, false);
  group.traverse(o => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = false; } });
  // glimpse stones that belong in this room
  for (const [id, g] of Object.entries(G.act.glimpses)) if (g.interior === name) addGlimpseStone(G, id, ox + g.x, oz + g.z, { indoor: true });
  return room;

  // ---------------------------------------------------------------- the Storting chamber
  // Stortingssalen, after photos of the real hall (Wikimedia Commons, CC BY-SA; see game/img/foto/KILDER.md):
  // red walls with gilded pilasters and a gallery, the president's rostrum in light carved wood in front of
  // Oscar Wergeland's painting of Eidsvoll 1814, a red carpet in the middle and the representatives' desks with
  // red leather chairs in raised arcs facing it. Everything static is batched per material.
  function buildStorting() {
    const cz = -8;                                         // centre of the carpet and the arcs
    // the red carpet: a circle in front of the rostrum and a runner down the centre aisle
    kit.put(cyl(4.0, 4.0, 0.02, 40), M.redcarpet, 0, 0.01, cz);
    kit.put(box(1.3, 0.02, 5.6), M.redcarpet, 0, 0.01, 2.6);
    // five raised arcs of desks and chairs, with a centre aisle and two side aisles
    const AISLES = [0, -0.95, 0.95];
    [5.0, 6.1, 7.2, 8.3, 9.4].forEach((r, row) => {
      const y0 = row * 0.15;
      if (row) for (let i = 0; i <= 40; i++) {             // the step under the row
        const a = -1.8 + i * 0.09, x = Math.sin(a) * r, z = cz + Math.cos(a) * r;
        if (AISLES.some(c => Math.abs(a - c) * r < (c ? 0.5 : 0.8))) continue;
        kit.put(box(0.95, y0, 1.25), M.darkwood, x, y0 / 2 - 0.005, z, a);
      }
      const step = 0.78 / r;
      for (let a = -1.75; a <= 1.75; a += step) {
        if (AISLES.some(c => Math.abs(a - c) * r < (c ? 0.55 : 0.95))) continue;   // the centre aisle is wider
        const x = Math.sin(a) * r, z = cz + Math.cos(a) * r;
        if (z > 4.6) continue;
        kit.push(x, y0, z, a + Math.PI);                    // local +z points to the carpet
        kit.put(box(0.66, 0.06, 0.42), M.lightwood, 0, 0.75, 0.2);                 // desk top
        kit.put(box(0.66, 0.72, 0.05), M.lightwood, 0, 0.36, 0.39);                // desk front
        kit.put(box(0.48, 0.46, 0.02), M.darkwood, 0, 0.38, 0.42);                 // carved panel
        kit.put(box(0.5, 0.08, 0.46), M.leather, 0, 0.46, -0.24);                  // seat
        kit.put(box(0.58, 1.0, 0.06), M.lightwood, 0, 0.92, -0.5);                 // carved back frame
        kit.put(box(0.44, 0.7, 0.05), M.leather, 0, 0.9, -0.46);                   // leather back
        for (const sx of [-0.27, 0.27]) kit.put(box(0.05, 0.24, 0.42), M.lightwood, sx, 0.62, -0.26);
        kit.pop();
        col(x - Math.sin(a) * 0.1, z - Math.cos(a) * 0.1, 0.48);
      }
    });
    // the president's rostrum on a low platform, and the speaker's lectern in front of it
    kit.put(box(7.4, 0.3, 3.0), M.darkwood, 0, 0.15, -11.4);
    kit.put(box(6.0, 1.3, 1.4), M.lightwood, 0, 0.95, -10.9);
    kit.put(box(6.2, 0.08, 1.6), M.gold, 0, 1.64, -10.9);
    for (let i = 0; i < 6; i++) kit.put(box(0.7, 0.8, 0.03), M.darkwood, -2.5 + i, 0.95, -10.19);
    for (let i = 0; i < 6; i++) kit.put(box(0.6, 0.06, 0.04), M.gold, -2.5 + i, 1.4, -10.17);
    kit.push(0, 0.3, -11.9, 0);                            // the president's chair, a tall carved back
    kit.put(box(0.7, 0.1, 0.6), M.leather, 0, 0.5, 0); kit.put(box(0.8, 1.7, 0.1), M.lightwood, 0, 1.25, -0.32);
    kit.put(box(0.6, 1.2, 0.05), M.leather, 0, 1.2, -0.26); kit.put(box(0.3, 0.2, 0.08), M.gold, 0, 2.15, -0.32);
    kit.pop();
    kit.put(box(1.2, 1.15, 0.7), M.lightwood, 0, 0.58, -9.3); kit.put(box(1.3, 0.06, 0.8), M.gold, 0, 1.18, -9.3);
    kit.put(box(0.9, 0.7, 0.03), M.darkwood, 0, 0.55, -8.94);
    boxCol(0, -11.4, 7.4, 3.0); col(0, -9.3, 0.7);
    // Wergeland's «Riksforsamlingen på Eidsvoll 1814» in a gilded frame, the coat of arms above it
    const tex = new THREE.TextureLoader().load('img/foto/eidsvoll_1814_wergeland.jpg'); tex.colorSpace = THREE.SRGBColorSpace;
    const painting = new THREE.Mesh(new THREE.PlaneGeometry(5.8, 3.9), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9 }));
    painting.position.set(0, 4.3, -d / 2 + 0.26); group.add(painting);
    kit.put(box(6.3, 4.4, 0.08), M.gold, 0, 4.3, -d / 2 + 0.19);
    const arms = picture((ctx, cw, ch) => {
      ctx.fillStyle = '#7a1c1e'; ctx.fillRect(0, 0, cw, ch);
      ctx.fillStyle = '#c8202a'; ctx.strokeStyle = '#e0b860'; ctx.lineWidth = 8;
      ctx.beginPath(); ctx.moveTo(cw * 0.14, ch * 0.22); ctx.lineTo(cw * 0.86, ch * 0.22); ctx.lineTo(cw * 0.86, ch * 0.6);
      ctx.quadraticCurveTo(cw * 0.86, ch * 0.92, cw / 2, ch * 0.98); ctx.quadraticCurveTo(cw * 0.14, ch * 0.92, cw * 0.14, ch * 0.6); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#f0c040';                            // a crown and a stylised golden lion holding an axe
      ctx.beginPath(); ctx.moveTo(cw * 0.3, ch * 0.18); ctx.lineTo(cw * 0.3, ch * 0.06); ctx.lineTo(cw * 0.4, ch * 0.12); ctx.lineTo(cw * 0.5, ch * 0.02);
      ctx.lineTo(cw * 0.6, ch * 0.12); ctx.lineTo(cw * 0.7, ch * 0.06); ctx.lineTo(cw * 0.7, ch * 0.18); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.ellipse(cw * 0.5, ch * 0.6, cw * 0.17, ch * 0.2, -0.3, 0, 7); ctx.fill();
      ctx.beginPath(); ctx.arc(cw * 0.58, ch * 0.36, cw * 0.1, 0, 7); ctx.fill();
      ctx.fillRect(cw * 0.36, ch * 0.72, cw * 0.06, ch * 0.16); ctx.fillRect(cw * 0.56, ch * 0.72, cw * 0.06, ch * 0.16);
      ctx.fillRect(cw * 0.66, ch * 0.3, cw * 0.035, ch * 0.5); ctx.beginPath(); ctx.ellipse(cw * 0.7, ch * 0.32, cw * 0.07, ch * 0.05, 0, 0, 7); ctx.fill();
    }, 1.1, 1.3);
    arms.position.set(0, 7.1, -d / 2 + 0.17); group.add(arms);
    // gilded pilasters with a lamp on each, all round the hall (not over the doors or the painting)
    const pil = [];
    for (const x of [-11.5, -8, -4.5, 4.5, 8, 11.5]) pil.push([x, -d / 2 + 0.2, 0]);
    for (const z of [-10, -5, 0, 5, 10]) for (const sx of [-1, 1]) pil.push([sx * (w / 2 - 0.2), z, Math.PI / 2]);
    for (const x of [-12, -8, -4, 4, 8]) pil.push([x, d / 2 - 0.2, 0]);
    const globe = new THREE.SphereGeometry(0.11, 8, 6);
    for (const [x, z, ry] of pil) {
      kit.put(box(0.34, H, 0.14), M.gold, x, H / 2, z, ry);
      const ix = x === w / 2 - 0.2 ? -0.25 : x === -w / 2 + 0.2 ? 0.25 : 0, iz = z === -d / 2 + 0.2 ? 0.25 : z === d / 2 - 0.2 ? -0.25 : 0;
      kit.put(globe, M.lamp, x + ix, 3.9, z + iz); kit.put(globe, M.lamp, x + ix * 1.6, 3.75, z + iz * 1.6);
    }
    // tall windows with heavy drapes on the side walls
    for (const s of [-1, 1]) for (const z of [-7.5, -2.5, 2.5, 7.5]) {
      kit.put(box(0.1, 3.4, 1.3), M.window, s * (w / 2 - 0.17), 2.4, z);
      for (const dz of [-0.95, 0.95]) kit.put(box(0.16, 3.9, 0.55), M.drape, s * (w / 2 - 0.25), 2.3, z + dz);
    }
    // the gallery: a dark opening behind a gilded parapet with red panels, along both sides and the back
    const gal = (x, z, len, ry) => {
      kit.push(x, 0, z, ry);
      kit.put(box(len, 0.2, 1.4), M.darkwood, 0, 4.5, 0.55);                         // gallery floor
      kit.put(box(len, 0.85, 0.12), M.gold, 0, 5.0, 1.2);                            // parapet
      for (let k = -len / 2 + 0.7; k < len / 2 - 0.3; k += 1.4) kit.put(box(1.0, 0.5, 0.02), M.redwall, k, 5.0, 1.27);
      kit.put(box(len, 0.08, 0.2), M.lightwood, 0, 5.46, 1.2);                       // hand rail
      kit.put(box(len, 2.1, 0.05), M.gallery, 0, 6.5, 0.02);                         // the dark gallery behind
      kit.pop();
    };
    gal(-w / 2 + 0.2, 0.6, d - 3.2, Math.PI / 2); gal(w / 2 - 0.2, 0.6, d - 3.2, -Math.PI / 2);
    gal(0, d / 2 - 0.2, w - 3.2, Math.PI);
    // chandeliers: gilded rings with glowing globes on rods from the ceiling
    const chandelier = (x, y, z, s) => {
      kit.put(cyl(0.02, 0.02, H - y, 4), M.gold, x, (H + y) / 2, z);
      [[1.6, 0, 18], [1.1, 0.5, 12], [0.6, 1.0, 8]].forEach(([r, dy, n]) => {
        kit.put(new THREE.TorusGeometry(r * s, 0.04, 4, 24), M.gold, x, y + dy * s, z, 0, Math.PI / 2);
        for (let i = 0; i < n; i++) {
          const t = i / n * Math.PI * 2;
          kit.put(globe, M.lamp, x + Math.cos(t) * r * s, y + dy * s + 0.1, z + Math.sin(t) * r * s, 0, 0, 0, 1.3, 1.3, 1.3);
          if (i % 3 === 0) kit.put(cyl(0.012, 0.012, 1.4 * s, 3), M.gold, x + Math.cos(t) * r * s * 0.5, y + dy * s + 0.7 * s, z + Math.sin(t) * r * s * 0.5, 0, 0, 0.35);
        }
      });
    };
    chandelier(0, 5.2, cz + 2.5, 1); chandelier(-7, 5.8, -1, 0.6); chandelier(7, 5.8, -1, 0.6);
    // lobby: a carved balustrade between the hall and the visitors' area
    for (const x of [-11, -7.2, -3.4, 3.4, 7.2, 11]) {
      kit.put(box(3.4, 0.9, 0.12), M.lightwood, x, 0.45, 5.6); kit.put(box(3.5, 0.08, 0.2), M.gold, x, 0.92, 5.6);
      boxCol(x, 5.6, 3.4, 0.3);
    }
    room.spawn = { ...room.world(0, 10), yaw: 0 };
    room.spot('st_utgang', 0, 12, 2, 'Gå tilbake gjennom tidssteinen');
    room.spot('st_regjering', 12, 10, 2.2, 'Gå til regjeringen');
    const doorL = box(1.8, 3, 0.1); kit.put(doorL, M.dark, 12, 1.5, d / 2 - 0.2); kit.put(doorL, M.dark, 0, 1.5, d / 2 - 0.2);
    const sign = picture((ctx, cw, ch) => { ctx.fillStyle = '#2a2220'; ctx.fillRect(0, 0, cw, ch); ctx.fillStyle = '#f2e6c8'; ctx.font = 'bold 60px Georgia'; ctx.textAlign = 'center'; ctx.fillText('REGJERINGEN →', cw / 2, ch * 0.62); }, 2.2, 0.5);
    sign.position.set(12, 3.4, d / 2 - 0.2); sign.rotation.y = Math.PI; group.add(sign);
  }

  // ---------------------------------------------------------------- the government's meeting room
  function buildRegjering() {
    kit.put(box(7, 0.1, 2.2), M.desk, 0, 0.8, -1.5);
    for (const [x, z] of [[-3, 0.5], [3, 0.5], [-3, -3.5], [3, -3.5]]) kit.put(box(0.1, 0.8, 0.1), M.dark, x, 0.4, z * 0.4 - 0.9);
    boxCol(0, -1.5, 7.2, 2.4);
    for (let i = 0; i < 6; i++) for (const s of [-1, 1]) chair(-2.8 + i * 1.1, -1.5 + s * 1.5, s < 0 ? 0 : Math.PI, M.blue);
    chair(-4.1, -1.5, Math.PI / 2, M.blue, { back: 1.0 });   // the prime minister at the end of the table
    for (const x of [-5.5, -2, 2, 5.5]) {
      const p = picture((ctx, cw, ch) => {
        ctx.fillStyle = '#4a3a2a'; ctx.fillRect(0, 0, cw, ch); ctx.fillStyle = `hsl(${(x * 40 + 400) % 360},25%,55%)`; ctx.fillRect(12, 12, cw - 24, ch - 24);
        ctx.fillStyle = '#e0b090'; ctx.beginPath(); ctx.arc(cw / 2, ch * 0.42, cw * 0.16, 0, 7); ctx.fill();
        ctx.fillStyle = '#2a2a3a'; ctx.fillRect(cw * 0.28, ch * 0.62, cw * 0.44, ch * 0.3);
      }, 1.1, 1.4);
      p.position.set(x, 3, -d / 2 + 0.17); group.add(p);
    }
    for (const s of [-1, 1]) for (const z of [-3, 2]) kit.put(box(0.1, 2.4, 1.4), M.window, s * (w / 2 - 0.17), 2.6, z);
    room.spawn = { ...room.world(0, 5), yaw: 0 };
    room.spot('rg_retten', 6, 6, 2.2, 'Gå videre til tingretten');
    kit.put(box(1.6, 2.8, 0.1), M.dark, 6, 1.4, d / 2 - 0.2);
  }

  // ---------------------------------------------------------------- the courtroom
  function buildRetten() {
    // the bench: judge in the middle, two lay judges (meddommere) at the sides
    kit.put(box(7, 0.4, 2.6), M.desk, 0, 0.2, -6.4);
    kit.put(box(7, 0.8, 0.3), M.desk, 0, 0.8, -5.2);
    kit.put(box(7.2, 0.08, 0.9), M.desk, 0, 1.24, -5.5);
    // high-backed chairs behind the bench, on the raised floor (the dais is walkable)
    for (const x of [-2.2, 0, 2.2]) chair(x, -7.4, 0, x ? M.blue : M.red, { y: 0.4, back: x ? 0.9 : 1.25 });
    world.addPlatform(ox - 3.5, ox + 3.5, oz - 7.7, oz - 6.0, FLOOR + 0.4);
    boxCol(0, -5.6, 7.2, 0.8);
    // coat of arms
    const arms = picture((ctx, cw, ch) => {
      ctx.fillStyle = '#b0282a'; ctx.beginPath(); ctx.moveTo(cw * 0.15, ch * 0.08); ctx.lineTo(cw * 0.85, ch * 0.08); ctx.lineTo(cw * 0.85, ch * 0.55);
      ctx.quadraticCurveTo(cw * 0.85, ch * 0.88, cw / 2, ch * 0.96); ctx.quadraticCurveTo(cw * 0.15, ch * 0.88, cw * 0.15, ch * 0.55); ctx.fill();
      ctx.fillStyle = '#e8c040'; ctx.beginPath(); ctx.arc(cw / 2, ch * 0.48, cw * 0.18, 0, 7); ctx.fill();
      ctx.fillRect(cw * 0.36, ch * 0.16, cw * 0.28, ch * 0.1);
    }, 1.2, 1.5);
    arms.position.set(0, 3.4, -d / 2 + 0.17); group.add(arms);
    // witness stand, prosecution and defence tables, public benches
    kit.put(box(1.2, 1.1, 0.8), M.desk, 0, 0.55, -1.6); col(0, -1.6, 0.7);
    for (const x of [-4.5, 4.5]) { kit.put(box(2.6, 0.08, 1.0), M.desk, x, 0.78, 0.4); kit.put(box(2.6, 0.76, 0.08), M.desk, x, 0.38, -0.08); boxCol(x, 0.4, 2.6, 1.0); }
    // chairs behind the tables: the prosecutor (left), the defence lawyer and the accused (right), facing the bench
    room.seats = { aktor: [-4.5, 1.45], forsvarer: [3.9, 1.45], tiltalt: [5.1, 1.45], dommer: [0, -7.4], meddommer1: [-2.2, -7.4], meddommer2: [2.2, -7.4],
      vitne: [-3.4, 4.2], publikum: [3.4, 4.2] };
    for (const k of ['aktor', 'forsvarer', 'tiltalt']) chair(room.seats[k][0], room.seats[k][1], Math.PI, M.blue);
    for (const z of [4.2, 5.8]) for (const x of [-4.5, 4.5]) { kit.put(box(4.4, 0.45, 0.6), M.desk, x, 0.23, z); boxCol(x, z, 4.4, 0.6); }
    for (const s of [-1, 1]) for (const z of [-4, 2]) kit.put(box(0.1, 2.4, 1.4), M.window, s * (w / 2 - 0.17), 2.6, z);
    room.spawn = { ...room.world(0, 7.5), yaw: 0 };
    room.bench = room.world(2.2, -6.7);
    room.spot('rt_utgang', 0, 8.4, 2, 'Gå tilbake til Nyvik');
    kit.put(box(1.6, 2.8, 0.1), M.dark, 0, 1.4, d / 2 - 0.2);
  }
}
