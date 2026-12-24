// KRLE 10. trinn, akt 2 «Mange veier»: additions to today's Nyvik.
//  • the Sivakumar family's house (the white house at -22, 17 in town.js): a name plate, three spots for
//    clay oil lamps (agal vilakku) in front of it, and the kolam at the door – hidden until q1 places them
//  • a yoga studio sign on the green house (30, -1)
//  • the food handout table by Kremmer'n where Kumaran volunteers (q3)
// API: G.krleH = {
//   spots: named places {x, z} (abiDoor, paatiDoor, kumaranDoor, stand, kumaranStand, matsDoor, paatiYoga,
//          kajaDoor, petterDoor, bench, abiBench, sanderBench, kumaranBench),
//   setLamps(n)   – show the first n lamps (0–3), lit;   showKolam(on) – the finished kolam at the door,
//   face(from, to) – yaw helper }
// Village spots: hus_siva (the door), lampe_1..3, kolam, yoga, matbod.
import * as THREE from 'three';
import { canvasTex } from './terrain.js';
import { Batcher, Kit, box, cyl } from './kit.js';

const SIVA = { x: -22, z: 17, w: 5.5, d: 4.5 };
const YOGA = { x: 30, z: -1, w: 5, d: 4.5 };
const SHOP = { x: 13, z: 21, w: 7, d: 5 };
const KAJA = { x: -5, z: 22, w: 6, d: 5 };
const PETTER = { x: -28, z: -12, w: 7, d: 5 };

// local → world for a town house (its front faces the town centre, as in town.js)
function frame(h) {
  const rot = Math.atan2(-h.x, -h.z), c = Math.cos(rot), s = Math.sin(rot);
  return { rot, loc: (lx, lz) => ({ x: h.x + lx * c + lz * s, z: h.z - lx * s + lz * c }) };
}
const door = h => frame(h).loc(-h.w * 0.22, h.d / 2 + 1.2);

function signTex(text, bg, fg, w = 384) {
  return canvasTex(64, (ctx, cw, ch) => {
    ctx.fillStyle = bg; ctx.fillRect(0, 0, cw, ch);
    ctx.fillStyle = fg; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    let n = 34; do ctx.font = `bold ${n--}px system-ui, sans-serif`; while (ctx.measureText(text).width > cw - 20 && n > 10);
    ctx.fillText(text, cw / 2, ch / 2 + 2);
  }, { w });
}

// The kolam drawn in rice flour: a grid of dots with loops round them (the same pattern as q1's minigame)
export function kolamTexture() {
  return canvasTex(256, (ctx, cw, ch) => {
    ctx.clearRect(0, 0, cw, ch);
    ctx.strokeStyle = '#fbf8f0'; ctx.fillStyle = '#fbf8f0'; ctx.lineWidth = 7; ctx.lineCap = 'round';
    const n = 4, s = cw / (n + 1);
    for (let i = 1; i <= n; i++) for (let j = 1; j <= n; j++) { ctx.beginPath(); ctx.arc(i * s, j * s, 6, 0, 7); ctx.fill(); }
    ctx.beginPath(); ctx.arc(cw / 2, ch / 2, s * 1.55, 0, 7); ctx.stroke();
    for (const [a, b] of [[1.5, 1.5], [3.5, 1.5], [1.5, 3.5], [3.5, 3.5]]) { ctx.beginPath(); ctx.arc(a * s, b * s, s * 0.62, 0, 7); ctx.stroke(); }
    ctx.strokeStyle = '#e8a020'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(cw / 2, ch / 2, s * 2.25, 0, 7); ctx.stroke();
  }, { w: 256 });
}

export function build(G) {
  const { scene, village, world } = G;
  const M = village.materials, ground = (x, z) => world.heightAt(x, z);
  const tb = new Batcher(), tk = new Kit(tb);
  const std = o => new THREE.MeshStandardMaterial({ roughness: 0.8, ...o });
  const clay = std({ color: 0xa8582e }), flameM = new THREE.MeshStandardMaterial({ color: 0xffc040, emissive: 0xffa020, emissiveIntensity: 1.6 });
  const spots = {};

  // ---- the Sivakumar house: name plate, lamps, kolam
  const S = frame(SIVA), sd = door(SIVA);
  const plate = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.22), std({ map: signTex('SIVAKUMAR', '#f4efe2', '#3a2a1a', 256) }));
  const pp = S.loc(-SIVA.w * 0.22 + 0.85, SIVA.d / 2 + 0.03);
  plate.position.set(pp.x, ground(pp.x, pp.z) + 1.5, pp.z); plate.rotation.y = S.rot; scene.add(plate);
  village.spots.hus_siva = { id: 'hus_siva', x: sd.x, z: sd.z, r: 2.2, label: 'Hjemme hos familien Sivakumar' };
  const LAMP_AT = [S.loc(0.7, SIVA.d / 2 + 0.55), S.loc(1.6, SIVA.d / 2 + 0.55), S.loc(-2.3, SIVA.d / 2 + 0.55)];
  const lamps = LAMP_AT.map((p, i) => {
    const g = new THREE.Group(); g.position.set(p.x, ground(p.x, p.z), p.z);
    const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.06, 0.06, 10), clay); bowl.position.y = 0.03;
    const spout = new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.09, 6), clay); spout.rotation.z = Math.PI / 2; spout.position.set(0.11, 0.05, 0);
    const flame = new THREE.Mesh(new THREE.ConeGeometry(0.025, 0.09, 6), flameM); flame.position.set(0.13, 0.11, 0);
    g.add(bowl, spout, flame); g.visible = false; scene.add(g);
    village.spots['lampe_' + (i + 1)] = { id: 'lampe_' + (i + 1), x: p.x, z: p.z, r: 1.3, label: 'Sett fram en oljelampe' };
    return g;
  });
  const lampLight = new THREE.PointLight(0xffb050, 0, 5, 2);
  { const p = S.loc(0, SIVA.d / 2 + 0.8); lampLight.position.set(p.x, ground(p.x, p.z) + 0.6, p.z); scene.add(lampLight); }
  const kp = S.loc(-SIVA.w * 0.22, SIVA.d / 2 + 0.75);
  const kolam = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 1.1), new THREE.MeshStandardMaterial({ map: kolamTexture(), transparent: true, roughness: 1, depthWrite: false }));
  kolam.rotation.x = -Math.PI / 2; kolam.rotation.z = S.rot; kolam.position.set(kp.x, ground(kp.x, kp.z) + 0.03, kp.z); kolam.visible = false; scene.add(kolam);
  village.spots.kolam = { id: 'kolam', x: kp.x, z: kp.z, r: 1.4, label: 'Tegn en kolam ved døra' };
  Object.assign(spots, {
    abiDoor: S.loc(0.4, SIVA.d / 2 + 1.9), paatiDoor: S.loc(-2.6, SIVA.d / 2 + 1.5), kumaranDoor: S.loc(1.4, SIVA.d / 2 + 1.6),
    stand: S.loc(-SIVA.w * 0.22, SIVA.d / 2 + 3.2), houseFront: S.loc(-1.2, SIVA.d / 2 + 5),
  });

  // ---- the yoga studio
  const Y = frame(YOGA), yd = door(YOGA);
  const ys = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 0.6), std({ map: signTex('YOGA NYVIK', '#2a6a6a', '#f4efe2') }));
  const yp = Y.loc(YOGA.w * 0.12, YOGA.d / 2 + 0.12);
  ys.position.set(yp.x, ground(YOGA.x, YOGA.z) - 0.15 + 2.95, yp.z); ys.rotation.y = Y.rot; scene.add(ys);
  village.spots.yoga = { id: 'yoga', x: yd.x, z: yd.z, r: 2.4, label: 'Yogastudioet' };
  Object.assign(spots, { matsDoor: Y.loc(0.4, YOGA.d / 2 + 1.5), paatiYoga: Y.loc(-1.9, YOGA.d / 2 + 2.0), abiYoga: Y.loc(-0.9, YOGA.d / 2 + 3.0) });

  // ---- the food handout table by Kremmer'n (two trestles, a board, crates of food)
  const F = frame(SHOP), st = F.loc(SHOP.w / 2 + 1.6, SHOP.d / 2 + 1.6);
  tk.push(st.x, ground(st.x, st.z), st.z, F.rot);
  tk.put(box(1.8, 0.05, 0.7), M.wood, 0, 0.78, 0);
  for (const sx of [-0.75, 0.75]) tk.put(box(0.06, 0.76, 0.6), M.wood, sx, 0.38, 0);
  for (const [sx, c] of [[-0.5, 0x6e5034], [0.05, 0x8a6a3a], [0.55, 0x6e5034]]) tk.put(box(0.42, 0.25, 0.32), std({ color: c }), sx, 0.93, 0);
  tk.put(box(0.12, 0.2, 0.12), std({ color: 0xd84a2a }), -0.5, 1.13, 0.05); tk.put(box(0.3, 0.1, 0.2), std({ color: 0xe8d8a0 }), 0.05, 1.1, 0);
  tk.pop();
  world.addCollider(st.x, st.z, 0.9);
  const banner = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 0.36), std({ map: signTex('MATUTDELING · GRATIS', '#3a6a3a', '#ffffff') }));
  const bp = F.loc(SHOP.w / 2 + 1.6, SHOP.d / 2 + 1.3);
  banner.position.set(bp.x, ground(bp.x, bp.z) + 0.56, bp.z); banner.rotation.y = F.rot; scene.add(banner);
  const front = F.loc(SHOP.w / 2 + 1.6, SHOP.d / 2 + 2.9);
  village.spots.matbod = { id: 'matbod', x: front.x, z: front.z, r: 2.2, label: 'Matutdelinga' };
  Object.assign(spots, { kumaranStand: F.loc(SHOP.w / 2 + 1.6, SHOP.d / 2 + 0.9), standHelper: F.loc(SHOP.w / 2 + 3.0, SHOP.d / 2 + 2.2) });

  // ---- neighbours' doors and the bench by the fountain
  const kd = door(KAJA), pd = door(PETTER);
  Object.assign(spots, {
    kajaDoor: frame(KAJA).loc(-KAJA.w * 0.22, KAJA.d / 2 + 1.6), petterDoor: frame(PETTER).loc(-PETTER.w * 0.22, PETTER.d / 2 + 1.6),
    kajaStep: kd, petterStep: pd,
    abiBench: { x: 3.4, z: 6.4 }, sanderBench: { x: 1.6, z: 7.6 }, kumaranBench: { x: 4.8, z: 8.0 }, bench: { x: 2.6, z: 8.4 },
  });
  tb.flush(scene, G.preset.shadows);

  G.krleH = {
    spots,
    face: (from, to) => Math.atan2(to.x - from.x, to.z - from.z),
    setLamps(n) { lamps.forEach((l, i) => { l.visible = i < n; }); lampLight.intensity = n ? 1.2 + n * 0.4 : 0; },
    showKolam(on) { kolam.visible = on; },
  };
}
