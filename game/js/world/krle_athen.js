// KRLE 8. trinn, Akt I «Undringa»: Athens around 400 BCE, reached through the law stone. Built once,
// far from Nyvik (x = -900), as one flat agora inside a ring of dry hills, with the Acropolis to the
// south-east. Everything is merged per material: about 15 draw calls. The group is only shown while the
// player is there (the town's update hook switches it), so it costs nothing in Nyvik.
//   north:      a long stoa with columns (where Socrates talks)
//   north-west: the altar of the twelve gods, with a woman bringing an offering (q2: se på / spør / vent)
//   east:       market stalls with awnings, amphorae and baskets
//   south-east: a fountain house
//   south-west: the open-air court (benches, the speaker's platform, two voting urns and a water clock)
//               and the state prison beside it
//   south:      the boundary stone of the agora (the way home)
// API: G.athen = { at(lx, lz) → {x, z}, spots: { arrive, stoa, altar, lysis, court, jurors, prison, horos },
//      inside(x, z), A (the centre) }. Village spots (only meaningful in Athens): athen_altar, athen_domstol,
//      athen_fengsel, athen_horos.
import * as THREE from 'three';
import { Batcher, Kit, box, cyl, prism } from './kit.js';
import { canvasTex, fbm, smooth } from './terrain.js';

const AX = -900, AZ = 0, AY = 0, HALF = 34;   // the walkable square is ±30 m around (AX, AZ)
// On «Lav» (no shadows, no fill light from shadows) a little of each colour as emissive lifts the shaded sides
let LIFT = 0;
const std = o => new THREE.MeshStandardMaterial({ roughness: 0.85, emissive: o.color, emissiveIntensity: LIFT, ...o });

export function build(G) {
  const { scene, world, village, preset } = G;
  LIFT = preset.shadows ? 0 : 0.14;
  const at = (lx, lz) => ({ x: AX + lx, z: AZ + lz });
  const inside = (x, z) => Math.abs(x - AX) < 90 && Math.abs(z - AZ) < 90;
  const area = new THREE.Group(); area.visible = false; scene.add(area);

  // ---- ground: flat agora, dry grass outside, a ring of hills that hides the horizon
  const S = 200, SEG = 50;
  const hill = (x, z) => { const r = Math.hypot(x, z); return smooth(40, 70, r) * (10 + fbm(x * 0.03, z * 0.03, 3, 31) * 9); };
  const geo = new THREE.PlaneGeometry(S, S, SEG, SEG); geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position, colr = new Float32Array(pos.count * 3), c = new THREE.Color();
  const C = { dust: new THREE.Color(0xc8b48a), grass: new THREE.Color(0xa89a5a), olive: new THREE.Color(0x7a7a4a), rock: new THREE.Color(0x9a9284) };
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), z = pos.getZ(i), y = hill(x, z), r = Math.hypot(x, z);
    pos.setY(i, AY + y);
    c.copy(C.dust).lerp(C.grass, smooth(30, 44, r) * (0.7 + fbm(x * 0.1, z * 0.1, 2, 5) * 0.3)).lerp(C.olive, smooth(50, 64, r)).lerp(C.rock, smooth(14, 20, y));
    colr.set([c.r, c.g, c.b], i * 3);
  }
  geo.setAttribute('color', new THREE.BufferAttribute(colr, 3)); geo.computeVertexNormals();
  const ground = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1 }));
  ground.position.set(AX, 0, AZ); ground.receiveShadow = preset.shadows; area.add(ground);
  // paving of the agora's central square
  const pave = canvasTex(256, (ctx, w, h) => {
    ctx.fillStyle = '#d4c4a0'; ctx.fillRect(0, 0, w, h);
    for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) {
      const o = y % 2 ? 16 : 0; ctx.fillStyle = `hsl(40, ${18 + ((x * 7 + y * 3) % 9)}%, ${72 + ((x * 5 + y * 11) % 9)}%)`;
      ctx.fillRect(x * 32 + o + 1, y * 32 + 1, 30, 30);
    }
  }, { repeat: 8 });
  const paving = new THREE.Mesh(new THREE.PlaneGeometry(40, 44), new THREE.MeshStandardMaterial({ map: pave, color: 0xe0d0b0, roughness: 0.95 }));
  paving.rotation.x = -Math.PI / 2; paving.position.set(AX, AY + 0.02, AZ + 3); paving.receiveShadow = preset.shadows; area.add(paving);
  world.addZone(AX - HALF + 4, AX + HALF - 4, AZ - HALF + 4, AZ + HALF - 4);
  const baseHeight = world.heightAt;
  world.heightAt = (x, z) => (inside(x, z) ? AY + hill(x - AX, z - AZ) : baseHeight(x, z));

  const M = {
    marble: std({ color: 0xece6d8 }), stone: std({ color: 0xc8b898 }), roof: std({ color: 0xb8643a }), wood: std({ color: 0x8a6a42 }),
    dark: std({ color: 0x4a3a2a }), clay: std({ color: 0xb8683a }), awn1: std({ color: 0xc8a040 }), awn2: std({ color: 0x8a3a2a }), awn3: std({ color: 0x3a5a8a }),
    water: new THREE.MeshStandardMaterial({ color: 0x6aa8c0, roughness: 0.15, metalness: 0.1 }), leaf: std({ color: 0x6a7a44 }), bark: std({ color: 0x6a5a48 }),
    bronze: std({ color: 0x8a6a3a, metalness: 0.5, roughness: 0.45 }), fruit: std({ color: 0xc8a040 }),
  };
  const batch = new Batcher(), kit = new Kit(batch);
  kit.push(AX, 0, AZ);                                   // everything below is in agora coordinates
  const col = (lx, lz, r) => world.addCollider(AX + lx, AZ + lz, r);
  const boxCol = (lx, lz, w, d, rot = 0) => world.addBoxCollider(AX + lx, AZ + lz, w, d, rot);
  const column = (x, z, h = 4.2, r = 0.26) => {
    kit.put(cyl(r * 1.15, r * 1.15, 0.2, 10), M.marble, x, AY + 0.1, z);
    kit.put(cyl(r * 0.88, r, h, 12), M.marble, x, AY + 0.2 + h / 2, z);
    kit.put(box(r * 2.6, 0.18, r * 2.6), M.marble, x, AY + 0.29 + h, z);
  };

  // ---- the stoa (north): back wall, a row of columns, a sloping tiled roof
  {
    const z0 = -15, len = 26;
    kit.put(box(len + 1, 0.4, 6.2), M.stone, 0, AY + 0.2, z0);                          // the platform
    kit.put(box(len, 4.6, 0.5), M.stone, 0, AY + 2.7, z0 - 2.8);                        // back wall
    for (const sx of [-1, 1]) kit.put(box(0.5, 4.6, 5.6), M.stone, sx * len / 2, AY + 2.7, z0);
    for (let i = 0; i <= 11; i++) column(-len / 2 + 1 + i * (len - 2) / 11, z0 + 2.6, 4.1);
    kit.put(box(len + 0.6, 0.4, 6.4), M.marble, 0, AY + 5.0, z0);
    kit.put(box(len + 1.2, 0.2, 7.0), M.roof, 0, AY + 5.6, z0 - 0.2, 0, 0.18);
    boxCol(0, z0 - 2.8, len, 0.8); for (const sx of [-1, 1]) boxCol(sx * len / 2, z0, 0.8, 5.6);
    for (let i = 0; i <= 11; i++) col(-len / 2 + 1 + i * (len - 2) / 11, z0 + 2.6, 0.35);
  }
  // ---- the altar of the twelve gods (north-west): a stone altar inside a low fence, offerings on top
  {
    const a = { x: -10, z: -5 };
    kit.put(box(2.2, 0.3, 1.6), M.stone, a.x, AY + 0.15, a.z); kit.put(box(1.6, 0.9, 1.0), M.marble, a.x, AY + 0.75, a.z);
    kit.put(box(1.8, 0.12, 1.2), M.marble, a.x, AY + 1.25, a.z);
    kit.put(cyl(0.22, 0.14, 0.1, 10), M.clay, a.x - 0.3, AY + 1.36, a.z); for (let i = 0; i < 4; i++) kit.put(new THREE.SphereGeometry(0.07, 8, 6), M.fruit, a.x - 0.36 + i * 0.05, AY + 1.44, a.z + (i % 2) * 0.05);
    kit.put(box(0.3, 0.08, 0.2), M.fruit, a.x + 0.35, AY + 1.35, a.z);
    for (let i = 0; i < 14; i++) { const t = i / 14 * Math.PI * 2; kit.put(box(0.12, 0.6, 0.12), M.stone, a.x + Math.cos(t) * 2.4, AY + 0.3, a.z + Math.sin(t) * 1.9); }
    boxCol(a.x, a.z, 2.2, 1.6);
  }
  // ---- market stalls (east)
  {
    const AWN = [M.awn1, M.awn2, M.awn3, M.awn1];
    [[15, -8], [15, -3], [15, 2], [15, 7]].forEach(([x, z], i) => {
      kit.put(box(2.4, 0.08, 1.2), M.wood, x, AY + 0.85, z); kit.put(box(2.2, 0.8, 0.08), M.wood, x, AY + 0.42, z + 0.5);
      for (const [sx, sz] of [[-1.2, -0.7], [1.2, -0.7], [-1.2, 0.7], [1.2, 0.7]]) kit.put(cyl(0.05, 0.05, 2.3, 6), M.wood, x + sx, AY + 1.15, z + sz);
      kit.put(box(2.8, 0.06, 2.0), AWN[i], x, AY + 2.35, z, 0, 0.12);
      for (let k = 0; k < 3; k++) {                                         // amphorae and baskets on the table and on the ground
        kit.put(new THREE.SphereGeometry(0.16, 10, 8), M.clay, x - 0.7 + k * 0.7, AY + 1.08, z - 0.1, 0, 0, 0, 1, 1.4, 1);
        kit.put(cyl(0.05, 0.07, 0.12, 8), M.clay, x - 0.7 + k * 0.7, AY + 1.34, z - 0.1);
        kit.put(cyl(0.22, 0.16, 0.25, 10), M.wood, x - 0.8 + k * 0.8, AY + 0.13, z - 1.1);
        kit.put(new THREE.SphereGeometry(0.08, 8, 6), M.fruit, x - 0.8 + k * 0.8, AY + 0.3, z - 1.1);
      }
      boxCol(x, z, 2.6, 1.4);
    });
  }
  // ---- the fountain house (south-east): a basin under a small roof on four columns
  {
    const f = { x: 14, z: 16 };
    kit.put(box(5, 0.3, 4), M.stone, f.x, AY + 0.15, f.z);
    for (const [sx, sz] of [[-2, -1.5], [2, -1.5], [-2, 1.5], [2, 1.5]]) column(f.x + sx, f.z + sz, 3.0, 0.2);
    kit.put(box(5.2, 0.3, 4.2), M.marble, f.x, AY + 3.45, f.z); kit.put(prism(5.4, 0.9, 4.4), M.roof, f.x, AY + 3.6, f.z, Math.PI / 2);
    kit.put(box(3.2, 0.6, 1.4), M.marble, f.x, AY + 0.6, f.z); kit.put(box(3.0, 0.05, 1.2), M.water, f.x, AY + 0.88, f.z);
    boxCol(f.x, f.z, 5, 4);
  }
  // ---- the court (south-west): a low wall, rows of benches, the speaker's platform, urns and a water clock
  {
    const ct = { x: -14, z: 14 };
    for (const [x, z, w, d] of [[ct.x, ct.z + 6.5, 12, 0.4], [ct.x - 6, ct.z + 1.5, 0.4, 10], [ct.x + 6, ct.z + 1.5, 0.4, 10]]) { kit.put(box(w, 0.9, d), M.stone, x, AY + 0.45, z); boxCol(x - ct.x + ct.x, z, w, d); }
    for (let r = 0; r < 4; r++) for (const sx of [-3.2, 0, 3.2]) { kit.put(box(2.6, 0.12, 0.4), M.wood, ct.x + sx, AY + 0.45, ct.z + 1.8 + r * 1.1); kit.put(box(0.1, 0.42, 0.3), M.wood, ct.x + sx - 1.1, AY + 0.21, ct.z + 1.8 + r * 1.1); kit.put(box(0.1, 0.42, 0.3), M.wood, ct.x + sx + 1.1, AY + 0.21, ct.z + 1.8 + r * 1.1); }
    for (let r = 0; r < 4; r++) for (const sx of [-3.2, 0, 3.2]) boxCol(ct.x + sx, ct.z + 1.8 + r * 1.1, 2.6, 0.4);
    kit.put(box(2.0, 0.6, 1.4), M.stone, ct.x - 3.2, AY + 0.3, ct.z - 2.4); kit.put(box(1.6, 0.4, 1.0), M.stone, ct.x - 3.2, AY + 0.8, ct.z - 2.4); boxCol(ct.x - 3.2, ct.z - 2.4, 2.0, 1.4);
    kit.put(box(1.6, 0.08, 0.8), M.wood, ct.x + 2.6, AY + 0.8, ct.z - 2.4); for (const sx of [-0.7, 0.7]) kit.put(box(0.08, 0.8, 0.7), M.wood, ct.x + 2.6 + sx, AY + 0.4, ct.z - 2.4);
    for (const sx of [-0.4, 0.4]) { kit.put(new THREE.SphereGeometry(0.22, 12, 8), sx < 0 ? M.bronze : M.clay, ct.x + 2.6 + sx, AY + 1.08, ct.z - 2.4, 0, 0, 0, 1, 1.3, 1); kit.put(cyl(0.08, 0.1, 0.14, 8), sx < 0 ? M.bronze : M.clay, ct.x + 2.6 + sx, AY + 1.42, ct.z - 2.4); }
    boxCol(ct.x + 2.6, ct.z - 2.4, 1.6, 0.8);
    // the water clock: an upper pot on a stand that drips into a lower one – each speaker's time
    kit.put(box(0.6, 1.1, 0.6), M.stone, ct.x + 5.0, AY + 0.55, ct.z - 2.4); kit.put(cyl(0.24, 0.18, 0.4, 10), M.clay, ct.x + 5.0, AY + 1.3, ct.z - 2.4);
    kit.put(cyl(0.24, 0.18, 0.4, 10), M.clay, ct.x + 5.6, AY + 0.2, ct.z - 2.4); col(ct.x + 5.2, ct.z - 2.4, 0.5);
  }
  // ---- the prison (south-west corner): a plain stone house with a barred window and a heavy door
  {
    const p = { x: -25, z: 22 };
    kit.put(box(7, 3.4, 5), M.stone, p.x, AY + 1.7, p.z); kit.put(box(7.4, 0.3, 5.4), M.roof, p.x, AY + 3.5, p.z);
    kit.put(box(1.1, 2.0, 0.1), M.dark, p.x + 3.55, AY + 1.0, p.z + 0.4, Math.PI / 2);
    for (let i = 0; i < 4; i++) kit.put(box(0.05, 0.6, 0.05), M.dark, p.x + 3.52, AY + 2.4, p.z - 1.4 + i * 0.16);
    boxCol(p.x, p.z, 7, 5);
  }
  // ---- the boundary stone of the agora (south), where the way home is
  {
    const h = { x: 2, z: 24 };
    kit.put(box(0.5, 1.1, 0.3), M.marble, h.x, AY + 0.55, h.z, 0.2); col(h.x, h.z, 0.4);
  }
  // ---- plane and olive trees round the square
  for (const [x, z, s] of [[-5, 6, 1.2], [6, 6, 1.1], [-20, -2, 1.0], [22, -14, 0.9], [-22, 8, 0.9], [6, -24, 1.0], [24, 22, 0.8], [-4, 26, 0.9], [26, 0, 0.8]]) {
    kit.put(cyl(0.16 * s, 0.24 * s, 2.4 * s, 7), M.bark, x, AY + 1.2 * s, z, 0, 0.08, 0.05);
    for (const [dx, dy, dz, r] of [[0, 2.8, 0, 1.3], [0.8, 2.4, 0.4, 0.9], [-0.7, 2.5, -0.3, 1.0], [0.2, 3.3, -0.5, 0.8]])
      kit.put(new THREE.IcosahedronGeometry(r * s, 1), M.leaf, x + dx * s, AY + dy * s, z + dz * s, 0, 0, 0, 1, 0.75, 1);
    col(x, z, 0.4 * s);
  }
  // ---- the Acropolis: a rock to the south-east with a temple on top (scenery, out of reach)
  {
    const ac = { x: 46, z: 40 };
    kit.put(cyl(10, 15, 11, 9), M.stone, ac.x, AY + 5.5 + hill(ac.x, ac.z) * 0.5, ac.z);
    const ty = AY + 11 + hill(ac.x, ac.z) * 0.5;
    kit.put(box(9, 0.6, 4.4), M.marble, ac.x, ty + 0.3, ac.z, -0.6);
    kit.push(ac.x, ty, ac.z, -0.6);
    for (let i = 0; i < 8; i++) for (const sz of [-1.8, 1.8]) kit.put(cyl(0.22, 0.25, 3.2, 8), M.marble, -3.8 + i * (7.6 / 7), 2.2, sz);
    kit.put(box(9, 0.5, 4.4), M.marble, 0, 4.0, 0); kit.put(prism(4.6, 1.1, 9.2), M.marble, 0, 4.25, 0, Math.PI / 2);
    kit.pop();
  }
  kit.pop();
  batch.flush(area, preset.shadows);

  // ---- spots (world coordinates). The quests decide which of them matter at each step.
  const spots = {
    arrive: at(2, 20), horos: at(2, 23), stoa: at(0, -10.5), altar: at(-10, -2.6), lysis: at(-3, -9.6),
    court: at(-14, 9.4), jurors: at(-14, 16), prison: at(-20.6, 22.4), fountain: at(14, 13),
  };
  const sp = (id, p, r, label) => { village.spots[id] = { id, x: p.x, z: p.z, r, label }; };
  sp('athen_horos', spots.horos, 2.4, 'Grensesteinen');
  sp('athen_altar', spots.altar, 2.6, 'Alteret');
  sp('athen_domstol', spots.court, 3.0, 'Domstolen');
  sp('athen_fengsel', spots.prison, 2.6, 'Fengselet');
  G.athen = { at, spots, inside, A: at(0, 0) };

  // show the area only while the player is there
  const townUpdate = village.update;
  village.update = (dt, t, p) => {
    townUpdate(dt, t, p);
    const pp = G.player?.pos; if (pp) area.visible = inside(pp.x, pp.z);
  };
}
