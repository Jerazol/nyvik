// Naturfag 8. trinn, akt 1 – Myrtjernet: the forest pond west of the town. The terrain already has
// the bowl and the bog (the act's `ponds`, see terrain.js); this adds the water, reeds with cattails,
// cotton grass on the bog, water lilies, a small jetty, a fallen log, the kommune's car-park sign,
// Ingvild's tool crate and the three 1×1 m squares for the field work.
import * as THREE from 'three';
import { canvasTex } from './terrain.js';
import { Batcher, Kit, box, cyl } from './kit.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { MAT } from './style.js';

// Where things are, relative to the pond's centre (the act's `ponds[0]`).
// The field-work squares (q1): the water square is reached from the end of the jetty (along +x).
const SQ = {
  ruta_strand: { dx: 4.8, dz: 6.4, label: 'Ruta ved strandkanten' },
  ruta_vatn:   { dx: 1.4, dz: 0, label: 'Ruta ute i vatnet', from: 2.6 },
  ruta_skog:   { dx: -11, dz: -5, label: 'Ruta i skogkanten' },
};
const CRATE = { dx: 8.4, dz: 2.6 }, SIGN = { dx: 9.4, dz: -5.4 };
const LOG_A = 2.2;                                       // the fallen log's direction from the centre
const WEED = { a: -1.2, d: 4.6, r: 2.0 };                // the waterweed mat (direction, distance, size)
const PLANTATION = { dx: -4, dz: -16, cols: 6, rows: 6, gap: 1.8 };

// The kommune's sign: a framed board with lines of text. Each line is shrunk until it fits inside the
// frame with a margin, so no text is ever cut off. lines = [[text, bold, max size px, y (0–1)], …]
function signTex(lines) {
  return canvasTex(400, (ctx, w, h) => {
    ctx.fillStyle = '#f4f1e8'; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#1a3a6a'; ctx.lineWidth = 16; ctx.strokeRect(12, 12, w - 24, h - 24);
    ctx.fillStyle = '#1a3a6a'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    for (const [text, bold, max, y] of lines) {
      let size = max;
      do ctx.font = `${bold ? 'bold ' : ''}${size--}px system-ui, sans-serif`; while (ctx.measureText(text).width > w - 90 && size > 10);
      ctx.fillText(text, w / 2, h * y);
    }
  }, { w: 800 });
}

export function build(G) {
  const { scene, village, world, preset } = G;
  const P = world.ponds[0], ground = (x, z) => world.groundAt(x, z);
  const lav = preset.label === 'Lav';
  const at = o => ({ x: P.x + o.dx, z: P.z + o.dz });
  const SQUARES = Object.fromEntries(Object.entries(SQ).map(([id, q]) => [id, { ...at(q), label: q.label, from: q.from && { x: P.x + q.from, z: P.z } }]));
  const crate = at(CRATE), signAt = at(SIGN);
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  const onJetty = (x, z) => x > P.x + 1.4 && Math.abs(z - P.z) < 1.0;

  // trees stay outside the bog, but the forest square needs a clearing too
  world.addClear(P.x, P.z, P.r + 1.5);
  world.addClear(SQUARES.ruta_skog.x, SQUARES.ruta_skog.z, 1.6);
  world.addClear(crate.x, crate.z, 2);
  world.addClear(signAt.x, signAt.z, 2);
  const weedShore = { x: P.x + Math.cos(WEED.a) * (P.r - 0.5), z: P.z + Math.sin(WEED.a) * (P.r - 0.5) };
  const plant = at(PLANTATION), plantR = (PLANTATION.cols / 2 + 1) * PLANTATION.gap;
  world.addClear(plant.x, plant.z, plantR);

  // ---- water: a still, dark forest pond (the terrain hides the edge)
  const water = new THREE.Mesh(new THREE.CircleGeometry(P.r + 0.8, 48),
    new THREE.MeshStandardMaterial({ color: 0x2c403a, roughness: 0.1, metalness: 0.25 }));
  water.rotation.x = -Math.PI / 2; water.position.set(P.x, P.level, P.z); water.receiveShadow = preset.shadows;
  scene.add(water);
  // you cannot walk into the pond (but you can walk out on the jetty)
  for (let x = -P.r; x <= P.r; x += 1.4) for (let z = -P.r; z <= P.r; z += 1.4) {
    if (Math.hypot(x, z) > P.r - 0.9 || onJetty(P.x + x, P.z + z)) continue;
    world.addCollider(P.x + x, P.z + z, 0.95);
  }

  // ---- water lilies on the far side
  {
    const n = 16, pads = new THREE.InstancedMesh(new THREE.CircleGeometry(0.28, 12, 0.35, Math.PI * 2 - 0.35).rotateX(-Math.PI / 2),
      new THREE.MeshStandardMaterial({ color: 0x3e6a2a, roughness: 0.7, side: THREE.DoubleSide }), n);
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3();
    for (let i = 0; i < n; i++) {
      const a = Math.PI * (0.55 + rnd() * 0.9), d = P.r * (0.35 + rnd() * 0.45), k = 0.7 + rnd() * 0.6;
      q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), rnd() * 6.28); s.set(k, 1, k);
      m.compose(new THREE.Vector3(P.x + Math.cos(a) * d, P.level + 0.012, P.z + Math.sin(a) * d), q, s);
      pads.setMatrixAt(i, m);
    }
    scene.add(pads);
  }

  // ---- reeds with cattails in clumps along the shore, cotton grass on the bog
  {
    const nReed = lav ? 150 : 340, reeds = [];
    for (let c = 0; c < (lav ? 9 : 14); c++) {
      const a = rnd() * Math.PI * 2, cx = P.x + Math.cos(a) * (P.r - 0.5), cz = P.z + Math.sin(a) * (P.r - 0.5);
      if (onJetty(cx, cz) || Math.hypot(cx - SQUARES.ruta_strand.x, cz - SQUARES.ruta_strand.z) < 2.2 || Math.hypot(cx - weedShore.x, cz - weedShore.z) < 3) continue;   // keep the view to the waterweed open
      for (let i = 0; i < nReed / 12; i++) reeds.push([cx + (rnd() - 0.5) * 2.4, cz + (rnd() - 0.5) * 2.4]);
    }
    const stem = new THREE.InstancedMesh(cyl(0.012, 0.022, 1, 3).translate(0, 0.5, 0), new THREE.MeshStandardMaterial({ color: 0x7a8a3a, roughness: 0.9 }), reeds.length);
    const heads = reeds.filter((_, i) => i % 4 === 0);
    const head = new THREE.InstancedMesh(cyl(0.035, 0.035, 0.22, 6), new THREE.MeshStandardMaterial({ color: 0x5a3a1e, roughness: 1 }), heads.length);
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), s = new THREE.Vector3(), v = new THREE.Vector3();
    reeds.forEach(([x, z], i) => {
      const h = 1.1 + rnd() * 0.8, y = Math.max(ground(x, z), P.level - 0.3);
      e.set((rnd() - 0.5) * 0.18, 0, (rnd() - 0.5) * 0.18); q.setFromEuler(e); s.set(1, h, 1);
      m.compose(v.set(x, y, z), q, s); stem.setMatrixAt(i, m);
      if (i % 4 === 0) { m.compose(v.set(x + e.z * -h, y + h * 0.88, z + e.x * h), q, s.set(1, 1, 1)); head.setMatrixAt(i / 4, m); }
    });
    stem.castShadow = preset.shadows; scene.add(stem, head);

    const nCot = lav ? 50 : 110;
    const cotStem = new THREE.InstancedMesh(cyl(0.006, 0.008, 0.4, 3).translate(0, 0.2, 0), stem.material, nCot);
    const cotHead = new THREE.InstancedMesh(new THREE.SphereGeometry(0.045, 6, 4), new THREE.MeshStandardMaterial({ color: 0xf4f2ea, roughness: 1 }), nCot);
    for (let i = 0; i < nCot; i++) {
      let a = rnd() * Math.PI * 2, d = P.r + 1 + rnd() * 5.5, x = P.x + Math.cos(a) * d, z = P.z + Math.sin(a) * d;
      if (Math.hypot(x - plant.x, z - plant.z) < plantR) { x = P.x + Math.cos(a + Math.PI) * d; z = P.z + Math.sin(a + Math.PI) * d; }
      const y = ground(x, z), h = 0.7 + rnd() * 0.6;
      m.compose(v.set(x, y, z), q.identity(), s.set(1, h, 1)); cotStem.setMatrixAt(i, m);
      m.compose(v.set(x, y + 0.4 * h, z), q, s.set(1, 1.3, 1)); cotHead.setMatrixAt(i, m);
    }
    scene.add(cotStem, cotHead);
  }

  // ---- static props, merged per material
  const batch = new Batcher(), kit = new Kit(batch);
  const grey = MAT('greyWood'), plank = MAT('plank'), bark = MAT('bark'), dark = MAT('dark');
  const white = new THREE.MeshStandardMaterial({ color: 0xf2f0ea, roughness: 0.8 });
  const orange = new THREE.MeshStandardMaterial({ color: 0xd8742a, roughness: 0.7 });

  // the jetty: from the east shore out into the pond
  const jx0 = P.x + 2.2, jx1 = P.x + P.r + 0.6, jy = P.level + 0.42;
  kit.push((jx0 + jx1) / 2, jy, P.z);
  kit.put(box(jx1 - jx0, 0.08, 1.2), grey, 0, 0, 0);
  for (let x = jx0 + 0.3; x < jx1; x += 1.4) for (const z of [-0.55, 0.55]) kit.put(cyl(0.07, 0.07, 1.6, 6), dark, x - (jx0 + jx1) / 2, -0.75, z);
  kit.pop();
  world.addPlatform(jx0, jx1, P.z - 0.6, P.z + 0.6, jy + 0.04);

  // the fallen log on the north shore, half in the water
  { const a = LOG_A, x = P.x + Math.cos(a) * (P.r + 0.6), z = P.z + Math.sin(a) * (P.r + 0.6);
    kit.push(x, ground(x, z) + 0.12, z, a + 0.3, 0, Math.PI / 2 - 0.06);
    kit.put(cyl(0.24, 0.3, 4.6, 9), bark, 0, 0, 0);
    kit.put(cyl(0.05, 0.07, 0.9, 5), bark, 0.2, 0.9, 0.25, 0, 0, -0.9);
    kit.pop();
    // bracket fungi on the dry end: the decomposers at work
    const fungus = new THREE.MeshStandardMaterial({ color: 0xc8a878, roughness: 0.9 });
    for (const [k, dy] of [[0.9, 0.1], [1.2, 0.2], [1.45, 0.05]]) kit.put(cyl(0.12, 0.14, 0.04, 8), fungus, x + Math.cos(a) * k, ground(x, z) + 0.3 + dy, z + Math.sin(a) * k);
    const sx = P.x + Math.cos(a) * (P.r + 2.2), sz = P.z + Math.sin(a) * (P.r + 2.2);
    village.spots.stokk = { id: 'stokk', x: sx, z: sz, r: 2.4, label: 'Den råtne stokken' }; }

  // the waterweed mat: dense green shoots just under the surface near the south shore
  { const cx = P.x + Math.cos(WEED.a) * WEED.d, cz = P.z + Math.sin(WEED.a) * WEED.d, n = lav ? 70 : 160;
    const weed = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.16, 0), new THREE.MeshStandardMaterial({ color: 0x5a9a32, roughness: 0.8 }), n);
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), v = new THREE.Vector3();
    for (let i = 0; i < n; i++) {
      const a = rnd() * Math.PI * 2, d = Math.sqrt(rnd()) * WEED.r, k = 0.6 + rnd() * 0.8;
      q.setFromAxisAngle(v.set(0, 1, 0), rnd() * 6);
      m.compose(v.set(cx + Math.cos(a) * d, P.level + 0.01, cz + Math.sin(a) * d * 0.7), q, s.set(k * 1.6, k * 0.22, k * 1.1));
      weed.setMatrixAt(i, m);
    }
    scene.add(weed);
    const sd = P.r + 1.6;
    village.spots.vasspest = { id: 'vasspest', x: P.x + Math.cos(WEED.a) * sd, z: P.z + Math.sin(WEED.a) * sd, r: 2.6, label: 'Vasspesten i tjernet' }; }

  // the spruce plantation: straight rows of same-aged spruce, a dark floor of needles, one square in the middle
  { const { cols, rows, gap } = PLANTATION, n = cols * rows - 4;
    // a planted spruce: a tall bare trunk (the lower branches die in the shade) and three tiers of crown
    const tiers = [[0.85, 1.7, 3.4], [0.65, 1.5, 4.3], [0.42, 1.3, 5.1]].map(([r, h, y]) => new THREE.ConeGeometry(r, h, 7).translate(0, y, 0));
    const crownGeo = mergeGeometries(tiers);
    const crown = new THREE.InstancedMesh(crownGeo, MAT('pine'), n);
    const trunk = new THREE.InstancedMesh(cyl(0.08, 0.13, 4.6, 5).translate(0, 2.3, 0), MAT('pineBark'), n);
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), v = new THREE.Vector3();
    let i = 0;
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      if ((r === 2 || r === 3) && (c === 2 || c === 3)) continue;             // the gap with the square
      const x = plant.x + (c - (cols - 1) / 2) * gap, z = plant.z + (r - (rows - 1) / 2) * gap, k = 0.9 + rnd() * 0.15;
      q.setFromAxisAngle(v.set(0, 1, 0), rnd() * 6);
      m.compose(v.set(x, ground(x, z) - 0.05, z), q, s.set(k, k, k));
      crown.setMatrixAt(i, m); trunk.setMatrixAt(i, m); i++;
      world.addCollider(x, z, 0.3);
    }
    crown.castShadow = trunk.castShadow = preset.shadows;
    scene.add(crown, trunk);
    const floor = new THREE.Mesh(new THREE.CircleGeometry(plantR - 0.6, 24), new THREE.MeshStandardMaterial({ color: 0x5a4430, roughness: 1 }));
    floor.rotation.x = -Math.PI / 2; floor.position.set(plant.x, ground(plant.x, plant.z) + 0.03, plant.z);
    floor.receiveShadow = preset.shadows; scene.add(floor);
    SQUARES.ruta_gran = { x: plant.x, z: plant.z, label: 'Ruta i granplantasjen' }; }

  // the kommune's sign: the car park that may come. In later acts the case is over, and the board is a
  // plain sign for the walking area.
  const sy = ground(signAt.x, signAt.z), srot = Math.atan2(-signAt.x, -signAt.z);   // faces the town
  kit.push(signAt.x, sy, signAt.z, srot);
  for (const lx of [-0.95, 0.95]) kit.put(cyl(0.05, 0.05, 2.2, 6), dark, lx, 1.1, -0.08);
  kit.put(box(2.38, 1.22, 0.05), grey, 0, 1.6, -0.035);          // the board itself; the text is on the front
  kit.pop();
  const board = new THREE.Mesh(new THREE.PlaneGeometry(2.3, 1.15), new THREE.MeshStandardMaterial({ map: signTex(G.act.id === 'nat8_tjernet'
    ? [['PLANLAGT', true, 130, 0.26], ['PARKERING', true, 130, 0.55], ['Nyvik kommune · Idrettshallen', false, 50, 0.82]]
    : [['MYRTJERNET', true, 110, 0.3], ['Turområde', false, 80, 0.58], ['Nyvik kommune · Ta med søpla heim', false, 46, 0.83]]) }));
  board.position.set(signAt.x, sy + 1.6, signAt.z); board.rotation.y = srot; scene.add(board);
  world.addCollider(signAt.x, signAt.z, 0.5);

  // Ingvild's crate with the field tools
  kit.push(crate.x, ground(crate.x, crate.z), crate.z, 0.4);
  kit.put(box(0.9, 0.42, 0.55), plank, 0, 0.21, 0);
  kit.put(cyl(0.03, 0.03, 0.5, 5), white, 0.2, 0.56, 0.05);                    // thermometer
  kit.put(box(0.16, 0.08, 0.1), orange, -0.2, 0.46, 0.08);                        // light meter
  kit.put(cyl(0.012, 0.012, 1.6, 4), dark, -0.25, 0.42, -0.1, 0, 0, Math.PI / 2 - 0.25); // dip net handle
  kit.pop();
  world.addCollider(crate.x, crate.z, 0.6);

  // the squares: white string between four sticks (the water square floats on two planks)
  for (const [id, q] of Object.entries(SQUARES)) {
    const water = id === 'ruta_vatn', y = water ? P.level + 0.02 : ground(q.x, q.z);
    kit.push(q.x, y, q.z, 0.3);
    for (const [sx, sz] of [[-0.5, -0.5], [0.5, -0.5], [0.5, 0.5], [-0.5, 0.5]]) kit.put(cyl(0.02, 0.02, water ? 0.12 : 0.4, 4), water ? orange : plank, sx, water ? 0.04 : 0.2, sz);
    for (const [sx, sz, w, d] of [[0, -0.5, 1, 0.02], [0, 0.5, 1, 0.02], [-0.5, 0, 0.02, 1], [0.5, 0, 0.02, 1]]) kit.put(box(w, water ? 0.05 : 0.015, d), water ? orange : white, sx, water ? 0.02 : 0.32, sz);
    kit.pop();
    const at = q.from ?? q;
    village.spots[id] = { id, x: at.x, z: at.z, r: 2.2, label: q.label };
  }
  batch.flush(scene, preset.shadows);

  village.spots.kasse = { id: 'kasse', x: crate.x, z: crate.z, r: 2.2, label: 'Kassa med feltutstyr' };
  village.spots.skilt = { id: 'skilt', x: signAt.x, z: signAt.z, r: 2.4, label: 'Skiltet' };
  if (village.spots.skole) village.spots.skole.label = 'Naturfagrommet på skolen';
}
