// KRLE 8. trinn, Akt IV «Minnet»: a short city street with stumbling stones (snublesteiner), built once far
// from Nyvik (around x = 900, z = 900) and shown only while the player is there. The stones are GENERIC:
// they say «Her bodde …» with the dates of 1942 but no names (the teacher's page links to the real register
// of stumbling stones in Norway, where the real names are). There is a low stone ledge where small stones can
// be laid, and a bench where Ruth waits. Also builds the Stern house door (world/krle_jodedom.js) and
// exports dressHanukkah(room) for the school library at Hanukkah.
//   G.gate = { at(lx, lz), spots, inside(x, z), laid(n) }  – laid(n) shows n small stones on the ledge
//   village spots: gate_stein1, gate_stein2, gate_stein3, gate_minne (the ledge), gate_benk, gate_tog
import * as THREE from 'three';
import { Batcher, Kit, box, cyl } from './kit.js';
import { canvasTex } from './terrain.js';
import { build as buildStern } from './krle_jodedom.js';

const GX = 900, GZ = 900, HALF = 30;
let LIFT = 0;
const std = o => new THREE.MeshStandardMaterial({ roughness: 0.85, emissive: o.color, emissiveIntensity: LIFT, ...o });

function stoneTex(lines) {
  return canvasTex(128, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, w, h); g.addColorStop(0, '#d8b45a'); g.addColorStop(1, '#a8823a');
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h); ctx.strokeStyle = '#7a5a2a'; ctx.lineWidth = 6; ctx.strokeRect(3, 3, w - 6, h - 6);
    ctx.fillStyle = '#3a2a14'; ctx.textAlign = 'center';
    lines.forEach((t, i) => { ctx.font = `${i === 0 ? 'bold ' : ''}${i === 0 ? 17 : 12}px Georgia, serif`; ctx.fillText(t, w / 2, 26 + i * 20); });
  });
}

export function build(G) {
  buildStern(G);
  const { scene, world, village, preset } = G;
  LIFT = 0.12;
  const at = (lx, lz) => ({ x: GX + lx, z: GZ + lz });
  const inside = (x, z) => Math.abs(x - GX) < 70 && Math.abs(z - GZ) < 70;
  const area = new THREE.Group(); area.visible = false; scene.add(area);
  world.addZone(GX - HALF, GX + HALF, GZ - HALF, GZ + HALF);
  const baseHeight = world.heightAt;
  world.heightAt = (x, z) => (inside(x, z) ? 0 : baseHeight(x, z));
  const boxCol = (lx, lz, w, d) => world.addBoxCollider(GX + lx, GZ + lz, w, d, 0);
  const M = {
    pave: std({ color: 0x8a8680 }), walk: std({ color: 0xa8a49a }), kerb: std({ color: 0x6a6660 }),
    brick: std({ color: 0xa8583a }), plaster: std({ color: 0xd8c8a8 }), plaster2: std({ color: 0xb8c4c0 }), plaster3: std({ color: 0xe0d4bc }),
    roof: std({ color: 0x4a4440 }), win: std({ color: 0x3a4a5a, roughness: 0.3 }), door: std({ color: 0x4a2e1e }),
    lamp: std({ color: 0x2a2a2a }), glass: new THREE.MeshStandardMaterial({ color: 0xfff0c0, emissive: 0xffe0a0, emissiveIntensity: 0.6 }),
    stone: std({ color: 0x9a948a }), pebble: std({ color: 0xb8b2a6 }), wood: std({ color: 0x6a4a2e }), leaf: std({ color: 0x5a7a3a }), bark: std({ color: 0x5a4a3a }),
  };
  const batch = new Batcher(), kit = new Kit(batch);
  // ground: the street (north–south), pavements on both sides
  kit.put(box(140, 0.1, 140), M.walk, GX, -0.05, GZ);
  kit.put(box(7, 0.04, 60), M.pave, GX, 0.0, GZ);
  for (const sx of [-1, 1]) kit.put(box(0.25, 0.14, 60), M.kerb, GX + sx * 3.6, 0.05, GZ);
  // two rows of four-storey town houses with windows (one batch per material)
  const mats = [M.brick, M.plaster, M.plaster2, M.plaster3];
  for (const sx of [-1, 1]) for (let i = 0; i < 6; i++) {
    const w = 8.6, x = GX + sx * 11, z = GZ - 25 + i * 10, h = 11 + (i % 3);
    kit.put(box(10, h, w + 1), mats[(i + (sx > 0 ? 1 : 0)) % 4], x, h / 2, z);
    kit.put(box(10.4, 0.5, w + 1.4), M.roof, x, h + 0.25, z);
    for (let f = 0; f < 3; f++) for (let k = 0; k < 3; k++) kit.put(box(0.08, 1.3, 1.0), M.win, x - sx * 5.02, 3.2 + f * 2.9, z - 2.8 + k * 2.8);
    kit.put(box(0.1, 2.3, 1.2), M.door, x - sx * 5.02, 1.15, z);
    boxCol(sx * 11, z - GZ, 10.2, w + 1.2);
  }
  // street lamps and two small trees
  for (const [lx, lz] of [[-3.2, -14], [3.2, -2], [-3.2, 10], [3.2, 20]]) {
    kit.put(cyl(0.06, 0.08, 4, 6), M.lamp, GX + lx, 2, GZ + lz); kit.put(box(0.4, 0.3, 0.4), M.glass, GX + lx, 4.05, GZ + lz);
  }
  for (const lz of [-8, 16]) { kit.put(cyl(0.12, 0.16, 2.4, 6), M.bark, GX + 4.6, 1.2, GZ + lz); kit.put(new THREE.IcosahedronGeometry(1.4, 0), M.leaf, GX + 4.6, 3.2, GZ + lz); }
  // the memorial ledge (low stone wall) and the bench, on the east pavement
  const ledge = at(4.9, 4.2), bench = at(4.9, 9.4);
  kit.put(box(0.6, 0.6, 2.4), M.stone, ledge.x, 0.3, ledge.z); boxCol(4.9, 4.2, 0.7, 2.5);
  kit.put(box(0.55, 0.06, 1.8), M.wood, bench.x, 0.46, bench.z); kit.put(box(0.06, 0.45, 1.8), M.wood, bench.x + 0.26, 0.72, bench.z);
  for (const sz of [-0.8, 0.8]) kit.put(box(0.5, 0.45, 0.06), M.lamp, bench.x, 0.22, bench.z + sz);
  boxCol(4.9, 9.4, 0.6, 1.9);
  batch.flush(area, false);           // no shadows: the tall houses would put the whole street in shade
  // the backdrop: a pale sky dome so the street is closed off
  const dome = new THREE.Mesh(new THREE.SphereGeometry(90, 16, 10), new THREE.MeshBasicMaterial({ color: 0xc8d4dc, side: THREE.BackSide, fog: false }));
  dome.position.set(GX, 0, GZ); area.add(dome);
  // three stumbling stones in the pavement in front of the house at the west side, door at (-6, 5)
  const stones = [at(-4.6, 4.4), at(-4.6, 5.0), at(-4.6, 5.6)];
  const texts = [
    ['HER BODDE', 'EN FAR', 'ARRESTERT 26.10.1942', 'DEPORTERT 26.11.1942', 'MYRDET I AUSCHWITZ'],
    ['HER BODDE', 'EN MOR', 'ARRESTERT 26.11.1942', 'DEPORTERT 26.11.1942', 'MYRDET I AUSCHWITZ'],
    ['HER BODDE', 'ET BARN', 'ARRESTERT 26.11.1942', 'DEPORTERT 26.11.1942', 'MYRDET I AUSCHWITZ'],
  ];
  stones.forEach((p, i) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.42), new THREE.MeshStandardMaterial({ map: stoneTex(texts[i]), metalness: 0.55, roughness: 0.35, emissive: 0x6a5020, emissiveIntensity: 0.25 }));
    m.rotation.x = -Math.PI / 2; m.rotation.z = Math.PI / 2; m.position.set(p.x, 0.012, p.z); area.add(m);
  });
  // small stones on the ledge (shown one by one as people lay them)
  const pebbles = [];
  for (let i = 0; i < 8; i++) {
    const s = new THREE.Mesh(new THREE.DodecahedronGeometry(0.045 + (i % 3) * 0.01, 0), M.pebble);
    s.position.set(ledge.x + ((i * 37) % 7 - 3) * 0.04, 0.63, ledge.z - 0.9 + i * 0.25); s.visible = false; area.add(s); pebbles.push(s);
  }
  const spots = { arrive: at(0, -20), stones: at(-3.4, 5.0), ledge: at(3.8, 4.2), bench: at(3.6, 9.4), ruth: at(4.6, 9.0) };
  const sp = (id, p, r, label) => { village.spots[id] = { id, x: p.x, z: p.z, r, label }; };
  sp('gate_stein1', at(-3.6, 4.4), 0.9, 'Snublestein');
  sp('gate_stein2', at(-3.0, 5.6), 0.9, 'Snublestein');
  sp('gate_stein3', at(-3.6, 6.8), 0.9, 'Snublestein');
  sp('gate_minne', spots.ledge, 1.6, 'Den lave steinmuren');
  sp('gate_benk', at(3.6, 10.2), 1.6, 'Benken');
  sp('gate_tog', at(0, -22), 2.2, 'Tilbake til stasjonen');
  G.gate = { at, spots, inside, laid: n => pebbles.forEach((p, i) => { p.visible = i < n; }) };
  const townUpdate = village.update;
  village.update = (dt, t, p) => { townUpdate(dt, t, p); const pp = G.player?.pos; if (pp) area.visible = inside(pp.x, pp.z); };
}

// The school library at Hanukkah: a hanukkiah (nine branches: eight lights and the helper light, the shamash)
// on a small table in the middle of the conversation circle and three information posters by the door (spot
// kb_plakat; light the candles from the circle, spot kb_ring). lit(n) lights n candles
// (plus the shamash). Returns { lit, posters(n) } – posters(n) shows the first n posters.
export function dressHanukkah(room) {
  if (room.hanukkah) return room.hanukkah;
  const g = new THREE.Group(); room.group.add(g);
  const brass = new THREE.MeshStandardMaterial({ color: 0xc8a040, metalness: 0.7, roughness: 0.3 });
  const wax = new THREE.MeshStandardMaterial({ color: 0xe8eef8 }), table = new THREE.MeshStandardMaterial({ color: 0x6a4a2e });
  const flameM = new THREE.MeshStandardMaterial({ color: 0xffd070, emissive: 0xffb030, emissiveIntensity: 2 });
  const base = { x: -3.6, z: 1.6 };           // a small table in the middle of the conversation circle
  const t = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.06, 0.5), table); t.position.set(base.x, 0.76, base.z); g.add(t);
  const leg = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.72, 0.36), table); leg.position.set(base.x, 0.37, base.z); g.add(leg);
  const bar = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.04, 0.06), brass); bar.position.set(base.x, 1.0, base.z); g.add(bar);
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.05, 0.2, 8), brass); stem.position.set(base.x, 0.89, base.z); g.add(stem);
  const flames = [];
  for (let i = 0; i < 9; i++) {
    const x = base.x - 0.4 + i * 0.1, y = i === 4 ? 1.1 : 1.04;
    const c = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.1, 6), wax); c.position.set(x, y + 0.05, base.z); g.add(c);
    const f = new THREE.Mesh(new THREE.ConeGeometry(0.014, 0.04, 6), flameM); f.position.set(x, y + 0.12, base.z); f.visible = false; g.add(f);
    flames.push({ f, shamash: i === 4 });
  }
  const light = new THREE.PointLight(0xffc070, 0, 3, 2); light.position.set(base.x, 1.4, base.z); g.add(light);
  const POSTERS = [
    ['Hanukka', 'Lysfesten varer i åtte dager.', 'Ett lys til for hver kveld.'],
    ['Hva minnes vi?', 'Tempelet i Jerusalem', 'ble tatt i bruk igjen.'],
    ['Jøder i Norge', 'En nasjonal minoritet', 'med lang historie.'],
  ];
  const posters = POSTERS.map(([h, a, b], i) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 1.1), new THREE.MeshStandardMaterial({ map: canvasTex(128, (ctx, w, hh) => {
      ctx.fillStyle = ['#1a3a7a', '#f4efe2', '#2a5a4a'][i]; ctx.fillRect(0, 0, w, hh);
      ctx.fillStyle = i === 1 ? '#1a3a7a' : '#f4d26a'; ctx.textAlign = 'center'; ctx.font = 'bold 15px system-ui'; ctx.fillText(h, w / 2, 30);
      ctx.fillStyle = i === 1 ? '#2a2a2a' : '#ffffff'; ctx.font = '10px system-ui'; ctx.fillText(a, w / 2, 60); ctx.fillText(b, w / 2, 76);
      ctx.font = '34px system-ui'; ctx.fillText(['🕎', '🏛️', '🇳🇴'][i], w / 2, 135);
    }, { w: 94 }) }));
    m.position.set(2.6 + i * 1.1, 1.7, 5.82); m.rotation.y = Math.PI; m.visible = false; g.add(m); return m;
  });
  room.spot('kb_plakat', 3.7, 4.4, 1.4, 'Veggen ved døra');
  room.hanukkah = {
    lit(n) { flames.forEach(({ f, shamash }, i) => { const k = i < 4 ? i : i - 1; f.visible = n > 0 && (shamash || k < n); }); light.intensity = n > 0 ? 1.5 : 0; },
    posters(n) { posters.forEach((p, i) => { p.visible = i < n; }); },
  };
  return room.hanukkah;
}
