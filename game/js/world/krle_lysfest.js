// KRLE 10, akt 3 – Lysfestene. The act's addon:
//  • Nyvik kyrkje west of the centre (world/krle_kyrkje.js: buildExterior), with the door spot «kyrkje» and the
//    gate spot «kyrkjeport»;
//  • four market stalls round the fountain on Brønntorget for the light festival: Deepavali lamps and a kolam
//    (the Sivakumar family), a hanukkiah (the Stern family; three candles and the helper candle burn), the Advent
//    star from Nyvik kyrkje, and Karin's solstice fire bowl with two log benches. Each stall has a sign and a
//    spot in front of it: bod_deepavali, bod_hanukka, bod_kyrkje, bod_solverv;
//  • door spots for two homes: hus_stern (the green house at 30, −1) and hus_karin (the blue house at −5, 22).
// The whole festival is merged into a handful of meshes (one per material, one per sign).
// API: G.lysfest = { stalls: { [key]: { x, z, front: {x, z}, host: {x, z}, host2: {x, z} } }, church: { door, gate },
//   at(key) → the spot in front of a stall }.
import * as THREE from 'three';
import { Batcher, Kit, box, cyl } from './kit.js';
import { canvasTex } from './terrain.js';
import { buildExterior } from './krle_kyrkje.js';

// stall centres (world x, z) and the direction they face (towards the fountain at 0, 1)
const STALLS = {
  deepavali: { x: -6.2, z: -1.0, sign: ['DEEPAVALI', 'Familien Sivakumar'], cloth: 0xe08a20, bg: '#7a2a5a', fg: '#ffd890' },
  hanukka:   { x: 7.2, z: -3.6, sign: ['HANUKKA', 'Familien Stern'], cloth: 0x2a5a9a, bg: '#f4f2ec', fg: '#1a3a7a' },
  kyrkje:    { x: 2.2, z: 8.4, sign: ['ADVENT', 'Nyvik kyrkje'], cloth: 0x5a2a7a, bg: '#4a1a5a', fg: '#f8e8b0' },
  solverv:   { x: -4.6, z: 8.2, sign: ['VINTERSOLKVERV', 'Velkomen til bålet'], cloth: 0x2a6a5a, bg: '#1a3a3a', fg: '#f0d890' },
};
const FOUNTAIN = { x: 0, z: 1 };
// two of the town's unnamed houses become homes in this act (door spots only; town.js turns houses to face the centre)
const HOUSES = {
  hus_stern: { x: 30, z: -1, w: 5, d: 4.5, label: 'Hjemme hos familien Stern' },
  hus_karin: { x: -5, z: 22, w: 6, d: 5, label: 'Hjemme hos Karin og Kaja' },
};

function signTex([big, small], bg, fg) {
  return canvasTex(64, (ctx, w, h) => {
    ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = fg; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    for (const [t, size, y] of [[big, 30, 0.38], [small, 17, 0.78]]) {
      let n = size; do ctx.font = `bold ${n--}px system-ui, sans-serif`; while (ctx.measureText(t).width > w - 16 && n > 9);
      ctx.fillText(t, w / 2, h * y);
    }
  }, { w: 320 });
}

export function build(G) {
  const { scene, world, village } = G;
  const church = buildExterior(G);
  const group = new THREE.Group(); group.name = 'lysfest'; scene.add(group);
  const batch = new Batcher(), kit = new Kit(batch);
  const std = o => new THREE.MeshStandardMaterial({ roughness: 0.85, ...o });
  const M = {
    wood: std({ color: 0x8a6440 }), dark: std({ color: 0x4a3424 }), clay: std({ color: 0xb05a30 }), brass: std({ color: 0xc8a040, metalness: 0.6, roughness: 0.35 }),
    candle: std({ color: 0xf4f0e4 }), iron: std({ color: 0x2a2a2e, metalness: 0.5, roughness: 0.5 }), log: std({ color: 0x6a4a2a, roughness: 1 }),
    flame: new THREE.MeshStandardMaterial({ color: 0xffd080, emissive: 0xffa030, emissiveIntensity: 2.4 }),
    star: new THREE.MeshStandardMaterial({ color: 0xfff0c0, emissive: 0xffd070, emissiveIntensity: 1.4 }),
    bulb: new THREE.MeshStandardMaterial({ color: 0xfff4d0, emissive: 0xffe0a0, emissiveIntensity: 1.6 }),
  };
  const flame = (x, y, z, s = 1) => kit.put(new THREE.ConeGeometry(0.03 * s, 0.1 * s, 5), M.flame, x, y + 0.05 * s, z);
  const stalls = {};
  for (const [key, st] of Object.entries(STALLS)) {
    const y = world.groundAt(st.x, st.z), ry = Math.atan2(FOUNTAIN.x - st.x, FOUNTAIN.z - st.z);
    const cloth = std({ color: st.cloth, side: THREE.DoubleSide });
    const loc = (lx, lz) => ({ x: st.x + lx * Math.cos(ry) + lz * Math.sin(ry), z: st.z - lx * Math.sin(ry) + lz * Math.cos(ry) });
    kit.push(st.x, y, st.z, ry);
    // counter, four posts, a sloping cloth roof, a string of lights along the front
    kit.put(box(2.4, 0.95, 0.8), M.wood, 0, 0.475, 0.2);
    kit.put(box(2.5, 0.05, 0.9), M.dark, 0, 0.97, 0.2);
    for (const sx of [-1.15, 1.15]) for (const sz of [-0.3, 0.55]) kit.put(box(0.08, sz > 0 ? 2.1 : 2.4, 0.08), M.dark, sx, sz > 0 ? 1.05 : 1.2, sz);
    kit.put(box(2.7, 0.04, 1.3), cloth, 0, 2.28, 0.15, 0, -0.25);
    for (let i = 0; i < 9; i++) kit.put(new THREE.SphereGeometry(0.035, 6, 4), M.bulb, -1.1 + i * 0.275, 2.06 - Math.sin(i / 8 * Math.PI) * 0.12, 0.66);
    // what each stall shows
    if (key === 'deepavali') {
      for (let i = 0; i < 9; i++) { const x = -0.9 + i * 0.22; kit.put(cyl(0.06, 0.035, 0.05, 8), M.clay, x, 1.02, 0.35); flame(x, 1.05, 0.35); }
      kit.put(cyl(0.05, 0.08, 0.04, 8), M.brass, 0.85, 1.01, 0.05); kit.put(cyl(0.012, 0.012, 0.34, 6), M.brass, 0.85, 1.2, 0.05);
      kit.put(cyl(0.08, 0.05, 0.03, 8), M.brass, 0.85, 1.38, 0.05); for (const a of [0, 2.1, 4.2]) flame(0.85 + Math.cos(a) * 0.05, 1.39, 0.05 + Math.sin(a) * 0.05, 0.8);
    } else if (key === 'hanukka') {
      kit.put(box(0.9, 0.04, 0.12), M.brass, 0, 1.0, 0.25); kit.put(box(0.05, 0.36, 0.05), M.brass, 0, 1.18, 0.25); kit.put(box(0.96, 0.03, 0.06), M.brass, 0, 1.36, 0.25);
      for (let i = 0; i < 9; i++) {
        const x = -0.44 + i * 0.11, tall = i === 4, cy = tall ? 1.48 : 1.44;
        kit.put(cyl(0.015, 0.015, tall ? 0.16 : 0.1, 6), M.candle, x, cy, 0.25);
        // the third night: the helper candle and three candles burn (lit from the right, as many do)
        if (tall || i >= 6) flame(x, cy + (tall ? 0.08 : 0.05), 0.25, 0.7);
      }
      for (let i = 0; i < 6; i++) kit.put(new THREE.SphereGeometry(0.05, 6, 4), M.clay, -0.6 + (i % 3) * 0.12, 1.03, 0.0 + Math.floor(i / 3) * 0.12);
    } else if (key === 'kyrkje') {
      // a big paper star on a pole beside the stall, an Advent wreath with four candles on the counter
      kit.put(box(0.06, 2.8, 0.06), M.dark, 1.5, 1.4, 0.6);
      for (let i = 0; i < 5; i++) kit.put(new THREE.ConeGeometry(0.13, 0.45, 4), M.star, 1.5, 2.95, 0.6, 0, 0, i * Math.PI * 2 / 5);
      kit.put(cyl(0.3, 0.3, 0.07, 12), M.log, -0.3, 1.02, 0.3);
      for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2, x = -0.3 + Math.cos(a) * 0.22, z = 0.3 + Math.sin(a) * 0.22; kit.put(cyl(0.03, 0.03, 0.18, 6), M.candle, x, 1.14, z); if (i < 2) flame(x, 1.23, z, 0.8); }
    } else if (key === 'solverv') {
      // the fire bowl in front of the stall, two log benches
      kit.put(cyl(0.55, 0.3, 0.35, 10), M.iron, 0, 0.5, 2.2); kit.put(cyl(0.08, 0.12, 0.35, 6), M.iron, 0, 0.17, 2.2);
      for (let i = 0; i < 5; i++) { const a = i * 1.26; kit.put(new THREE.ConeGeometry(0.16 - i * 0.015, 0.55 + (i % 2) * 0.2, 5), M.flame, Math.cos(a) * 0.18, 0.95, 2.2 + Math.sin(a) * 0.18); }
      for (const sx of [-1.6, 1.6]) kit.put(cyl(0.22, 0.22, 1.6, 8), M.log, sx, 0.22, 2.4, Math.PI / 2 + sx * 0.3, 0, Math.PI / 2);
      world.addCollider(loc(0, 2.2).x, loc(0, 2.2).z, 0.7);
    }
    kit.pop();
    // the sign over the front of the stall
    const t = signTex(st.sign, st.bg, st.fg);
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 0.32), new THREE.MeshStandardMaterial({ map: t, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: 0.5 }));
    const sp = loc(0, 0.74); sign.position.set(sp.x, y + 2.2, sp.z); sign.rotation.y = ry; group.add(sign);
    // a kolam on the ground in front of the Deepavali stall
    if (key === 'deepavali') {
      const kt = canvasTex(128, (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h); ctx.strokeStyle = '#fbf6ea'; ctx.fillStyle = '#fbf6ea'; ctx.lineWidth = 3;
        const n = 5, s = w / (n + 1);
        for (let i = 1; i <= n; i++) for (let j = 1; j <= n; j++) { ctx.beginPath(); ctx.arc(i * s, j * s, 2.5, 0, 7); ctx.fill(); }
        for (let i = 1; i < n; i++) for (let j = 1; j < n; j++) { ctx.beginPath(); ctx.arc((i + 0.5) * s, (j + 0.5) * s, s * 0.48, 0, 7); ctx.stroke(); }
        ctx.strokeStyle = '#e0a030'; ctx.beginPath(); ctx.arc(w / 2, h / 2, w * 0.46, 0, 7); ctx.stroke();
      }, { srgb: true });
      const k = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 1.3), new THREE.MeshStandardMaterial({ map: kt, transparent: true, roughness: 1 }));
      const kp = loc(0, 1.5); k.position.set(kp.x, world.groundAt(kp.x, kp.z) + 0.03, kp.z); k.rotation.x = -Math.PI / 2; group.add(k);
    }
    world.addBoxCollider(st.x, st.z, 2.6, 2.6, 0);
    const front = loc(0, key === 'solverv' ? 3.4 : 1.9), host = loc(-0.5, -0.75), host2 = loc(0.6, -0.75);
    stalls[key] = { x: st.x, z: st.z, front, host, host2, face: { x: front.x, z: front.z } };
    village.spots['bod_' + key] = { id: 'bod_' + key, x: front.x, z: front.z, r: 2.2, label: { deepavali: 'Deepavali-bua', hanukka: 'Hanukka-bua', kyrkje: 'Adventsbua', solverv: 'Solvervbålet' }[key] };
  }
  for (const [id, h] of Object.entries(HOUSES)) {
    const rot = Math.atan2(-h.x, -h.z), c = Math.cos(rot), sn = Math.sin(rot);
    const door = { x: h.x + (-h.w * 0.22) * c + (h.d / 2 + 1.2) * sn, z: h.z - (-h.w * 0.22) * sn + (h.d / 2 + 1.2) * c };
    village.spots[id] = { id, x: door.x, z: door.z, r: 2.6, label: h.label };
  }
  batch.flush(group, false);
  G.lysfest = { stalls, church, at: key => stalls[key].front };
}
