// 10. trinn, akt 3 – Storfjellet. Adds to today's Nyvik:
//  • a fish farm in the fjord (two net pens and a feed barge) and a sample tub on the jetty;
//  • the mountain area «Storfjellet», built far outside the town (like the interiors in Act III)
//    with its own low-poly plateau, two lakes, a wind-measuring mast, a reindeer fence and a herd.
//    The same plateau is dressed as summer/autumn (Storfjellet: calving land and the migration
//    route of the Sara family's siida) or as winter (the winter pasture inland on the vidda).
//  • the planned wind farm (hidden until the pupil is shown «what it would look like»).
// Everything is a handful of draw calls: the herd is one InstancedMesh, static props are batched.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { fbm, smooth } from './terrain.js';
import { Batcher, Kit, box, cyl } from './kit.js';

export const MX = 900, MZ = 0, HALF = 70, BASE = 30;   // the mountain area: centre and size
const LAKES = [{ x: -38, z: -18, r: 7 }, { x: 28, z: -26, r: 7 }];

// Height of the plateau in local coordinates: gentle heath, two lake hollows, ridges at the edge.
function plateau(lx, lz) {
  let h = BASE + fbm(lx * 0.025, lz * 0.025, 3, 41) * 4;
  const edge = Math.max(Math.abs(lx), Math.abs(lz));
  h += Math.pow(smooth(44, HALF, edge), 1.5) * 26 * (0.6 + 0.4 * fbm(lx * 0.05, lz * 0.05, 2, 9));
  for (const L of LAKES) h -= 2.6 * (1 - smooth(L.r * 0.5, L.r * 1.25, Math.hypot(lx - L.x, lz - L.z)));
  return h;
}
const lakeLevel = L => plateau(L.x, L.z) + 1.3;

// A reindeer with ≤ 120 triangles: body, neck, head, four legs and two antlers.
function reindeerGeo() {
  const parts = [], add = (g, x, y, z, rx = 0, rz = 0) => { g.rotateX(rx); g.rotateZ(rz); g.translate(x, y, z); parts.push(g); };
  add(box(0.42, 0.42, 1.05), 0, 0.95, 0);
  add(box(0.22, 0.5, 0.22), 0, 1.25, 0.5, -0.6);
  add(box(0.2, 0.22, 0.42), 0, 1.45, 0.72);
  for (const [x, z] of [[-0.14, 0.36], [0.14, 0.36], [-0.14, -0.38], [0.14, -0.38]]) add(box(0.1, 0.75, 0.1), x, 0.38, z);
  for (const s of [-1, 1]) add(box(0.05, 0.5, 0.05), s * 0.12, 1.75, 0.62, -0.3, s * 0.35);
  return mergeGeometries(parts.map(g => g.toNonIndexed()));
}

// Other acts borrow the mountain without the samfunnsfag case: { fishFarm: false, windPlans: false } leaves out
// the fish farm in the fjord, and the wind-measuring mast, the road stakes, the card posts and the wind farm.
export function build(G, { fishFarm = true, windPlans = true } = {}) {
  const { scene, world, village, preset } = G;
  const S = G.storfjellet = { spots: {} };

  // ------------------------------------------------------------------ the fish farm in the fjord
  if (fishFarm) {
    const batch = new Batcher(), kit = new Kit(batch);
    const ring = new THREE.MeshStandardMaterial({ color: 0x2a2a2e, roughness: 0.6 });
    const net = new THREE.MeshStandardMaterial({ color: 0x3a4a44, roughness: 0.9, transparent: true, opacity: 0.55 });
    const barge = new THREE.MeshStandardMaterial({ color: 0x3a6a8a, roughness: 0.7 });
    const white = new THREE.MeshStandardMaterial({ color: 0xe8e8e2, roughness: 0.7 });
    const y = world.WATER_Y;
    for (const [x, z] of [[18, 66], [32, 70]]) {
      const torus = new THREE.TorusGeometry(6, 0.22, 6, 28); torus.rotateX(Math.PI / 2);
      kit.push(x, y + 0.15, z); kit.put(torus, ring); kit.put(cyl(6, 6, 0.6, 28), net, 0, -0.2, 0);
      for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; kit.put(cyl(0.08, 0.08, 1.1, 5), ring, Math.cos(a) * 6, 0.5, Math.sin(a) * 6); }
      kit.pop();
    }
    kit.push(44, y, 60);
    kit.put(box(9, 1.6, 5), barge, 0, 0.6, 0); kit.put(box(5, 2.4, 3.6), white, -1, 2.6, 0); kit.put(box(1.2, 0.8, 1.2), barge, 2.6, 1.8, 0);
    kit.pop();
    batch.flush(scene, preset.shadows);
    // a sample tub and a crate on the jetty
    const jet = village.spots.jetty;
    const tub = new THREE.Mesh(cyl(0.5, 0.42, 0.55, 12), new THREE.MeshStandardMaterial({ color: 0x2a6aa8, roughness: 0.6 }));
    const tx = jet.x + 1.0, tz = jet.z + 10;
    tub.position.set(tx, world.heightAt(tx, tz) + 0.28, tz); scene.add(tub);
    village.spots.merd = { id: 'merd', x: tx, z: tz, r: 2.4, label: 'Fiskeprøvene frå merda' };
    S.mariSpot = { x: tx - 1.4, z: tz + 0.6 };
  }

  // ------------------------------------------------------------------ the mountain area
  const area = new THREE.Group(); scene.add(area);
  const SEG = preset.terrainSeg > 100 ? 70 : 48;
  const geo = new THREE.PlaneGeometry(HALF * 2, HALF * 2, SEG, SEG); geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) pos.setY(i, plateau(pos.getX(i), pos.getZ(i)));
  geo.computeVertexNormals();
  const nrm = geo.attributes.normal, c = new THREE.Color();
  const summer = new Float32Array(pos.count * 3), winter = new Float32Array(pos.count * 3);
  const C = { heath: new THREE.Color(0x6a6a3a), moss: new THREE.Color(0x8a8a5a), lichen: new THREE.Color(0xc8c4a0), rock: new THREE.Color(0x6e6b66),
    snow: new THREE.Color(0xeef2f6), shade: new THREE.Color(0xc6d2e0) };
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), z = pos.getZ(i), y = pos.getY(i), slope = 1 - nrm.getY(i);
    c.copy(C.heath).lerp(C.moss, smooth(-0.2, 0.4, fbm(x * 0.06, z * 0.06, 2, 5)));
    c.lerp(C.lichen, smooth(0.15, 0.45, fbm(x * 0.09, z * 0.09, 2, 17)) * 0.7);
    c.lerp(C.rock, Math.max(smooth(0.18, 0.35, slope), smooth(BASE + 14, BASE + 22, y)));
    summer.set([c.r, c.g, c.b], i * 3);
    c.copy(C.snow).lerp(C.shade, smooth(0.1, 0.4, slope) * 0.7 + fbm(x * 0.05, z * 0.05, 2, 3) * 0.15);
    winter.set([c.r, c.g, c.b], i * 3);
  }
  const colors = new THREE.BufferAttribute(summer.slice(), 3);
  geo.setAttribute('color', colors);
  const ground = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1 }));
  ground.position.set(MX, 0, MZ); ground.receiveShadow = preset.shadows; area.add(ground);

  const water = new THREE.MeshStandardMaterial({ color: 0x2a4652, roughness: 0.15, metalness: 0.1 });
  const ice = new THREE.MeshStandardMaterial({ color: 0xdfe8ee, roughness: 0.5 });
  const lakes = LAKES.map(L => {
    const m = new THREE.Mesh(new THREE.CircleGeometry(L.r * 1.15, 24), water); m.rotation.x = -Math.PI / 2;
    m.position.set(MX + L.x, lakeLevel(L), MZ + L.z); area.add(m);
    world.addCollider(MX + L.x, MZ + L.z, L.r * 0.85);
    return m;
  });

  // walkable: a zone (outside the normal world limit) and the plateau height
  world.addZone(MX - HALF + 6, MX + HALF - 6, MZ - HALF + 6, MZ + HALF - 6);
  const inArea = (x, z) => Math.abs(x - MX) < HALF && Math.abs(z - MZ) < HALF;
  const baseHeight = world.heightAt;
  world.heightAt = (x, z) => (inArea(x, z) ? plateau(x - MX, z - MZ) : baseHeight(x, z));
  const at = (lx, lz) => ({ x: MX + lx, z: MZ + lz, y: plateau(lx, lz) });

  // summer/autumn props: the wind-measuring mast, road stakes, the reindeer fence, an ATV
  const summerProps = new THREE.Group(); area.add(summerProps);
  {
    const batch = new Batcher(), kit = new Kit(batch);
    const metal = new THREE.MeshStandardMaterial({ color: 0xb8bcc0, roughness: 0.5, metalness: 0.4 });
    const red = new THREE.MeshStandardMaterial({ color: 0xc8302a, roughness: 0.7 });
    const wood = new THREE.MeshStandardMaterial({ color: 0x6a5440, roughness: 0.95 });
    const wire = new THREE.MeshStandardMaterial({ color: 0x8a8a86, roughness: 0.8 });
    const dark = new THREE.MeshStandardMaterial({ color: 0x2a2e34, roughness: 0.7 });
    if (windPlans) {
      const mast = at(6, -8);
      kit.push(mast.x, mast.y, mast.z);
      kit.put(cyl(0.12, 0.2, 40, 5), metal, 0, 20, 0);
      for (const h of [12, 24, 36]) kit.put(box(1.4, 0.05, 0.05), metal, 0, h, 0);
      kit.pop();
      world.addCollider(mast.x, mast.z, 0.6);
      S.spots.mast = { x: mast.x + 1.8, z: mast.z + 1.2 };
      // the planned road: a line of red-topped stakes
      for (let i = 0; i < 9; i++) { const p = at(-40 + i * 6, -40 + i * 4); kit.push(p.x, p.y, p.z); kit.put(cyl(0.05, 0.05, 1.3, 5), wood, 0, 0.65, 0); kit.put(box(0.12, 0.2, 0.12), red, 0, 1.35, 0); kit.pop(); }
    }
    // the reindeer fence along the north side of the calving land
    for (let i = 0; i <= 18; i++) {
      const p = at(-46 + i * 4, 34 + Math.sin(i * 0.7) * 1.5); kit.push(p.x, p.y, p.z);
      kit.put(cyl(0.07, 0.07, 1.6, 5), wood, 0, 0.8, 0); kit.put(box(4, 0.04, 0.04), wire, 2, 0.6, 0); kit.put(box(4, 0.04, 0.04), wire, 2, 1.3, 0);
      kit.pop();
    }
    // an ATV (herders today use ATVs, snowmobiles, GPS collars and phones)
    const atv = at(-12, 6); kit.push(atv.x, atv.y, atv.z, 0.6);
    kit.put(box(1.1, 0.4, 1.8), red, 0, 0.75, 0); kit.put(box(0.6, 0.25, 0.6), dark, 0, 1.05, -0.2);
    for (const [x, z] of [[-0.6, 0.6], [0.6, 0.6], [-0.6, -0.6], [0.6, -0.6]]) kit.put(cyl(0.3, 0.3, 0.25, 10), dark, x, 0.3, z, 0, 0, Math.PI / 2);
    kit.pop();
    world.addCollider(atv.x, atv.z, 1.0);
    batch.flush(summerProps, preset.shadows);
    // posts for the consequence cards: small signs on stakes
    const CARD_AT = { kort_jobb: [4, -4], kort_veg: [-22, -26], kort_fugl: [-4, 22], kort_straum: [18, 2], kort_stoy: [20, -12], kort_skatt: [10, -18], kort_beite: [-14, 26] };
    const sign = new THREE.MeshStandardMaterial({ color: 0xf2ead4, roughness: 0.8 });
    const sb = new Batcher(), sk = new Kit(sb);
    if (windPlans) for (const [id, [lx, lz]] of Object.entries(CARD_AT)) {
      const p = at(lx, lz); sk.push(p.x, p.y, p.z); sk.put(cyl(0.04, 0.04, 1.1, 5), wood, 0, 0.55, 0); sk.put(box(0.5, 0.36, 0.04), sign, 0, 1.15, 0); sk.pop();
      village.spots[id] = { id, x: p.x, z: p.z, r: 2.4, label: 'Konsekvenskort' };
    }
    sb.flush(summerProps, preset.shadows);
  }

  // winter props: snowmobile with a sled, a herders' cabin, and three places to dig in the snow
  const winterProps = new THREE.Group(); winterProps.visible = false; area.add(winterProps);
  {
    const batch = new Batcher(), kit = new Kit(batch);
    const yellow = new THREE.MeshStandardMaterial({ color: 0xe0b020, roughness: 0.6 });
    const dark = new THREE.MeshStandardMaterial({ color: 0x2a2e34, roughness: 0.7 });
    const wood = new THREE.MeshStandardMaterial({ color: 0x7a5a3a, roughness: 0.95 });
    const roof = new THREE.MeshStandardMaterial({ color: 0x3a3a3a, roughness: 0.9 });
    const sm = at(-10, 4); kit.push(sm.x, sm.y, sm.z, 0.4);
    kit.put(box(0.9, 0.5, 2.2), yellow, 0, 0.55, 0); kit.put(box(0.6, 0.3, 0.6), dark, 0, 0.95, 0.2); kit.put(box(1.0, 0.08, 2.6), dark, 0, 0.12, -0.1);
    kit.put(box(1.0, 0.35, 2.0), wood, 0, 0.3, -2.6);
    kit.pop();
    world.addCollider(sm.x, sm.z, 1.2);
    const hut = at(-30, -6); kit.push(hut.x, hut.y, hut.z, 0.3);
    kit.put(box(4, 2.4, 3.4), wood, 0, 1.2, 0); kit.put(box(4.4, 0.15, 2.2), roof, 0, 2.75, 0.85, 0, 0.5); kit.put(box(4.4, 0.15, 2.2), roof, 0, 2.75, -0.85, 0, -0.5);
    kit.pop();
    world.addBoxCollider(hut.x, hut.z, 4, 3.4, 0.3);
    const dug = new THREE.MeshStandardMaterial({ color: 0xa8b8c8, roughness: 0.6 });
    for (const [id, lx, lz, label] of [['grav_a', -6, -18, 'Snøen ved den store steinen'], ['grav_b', 16, 12, 'Snøen nede i dalsøkket'], ['grav_c', -34, 30, 'Snøen oppe på rabben']]) {
      const p = at(lx, lz); kit.push(p.x, p.y, p.z); kit.put(cyl(0.7, 0.9, 0.12, 10), dug, 0, 0.04, 0); kit.pop();
      village.spots[id] = { id, x: p.x, z: p.z, r: 2.4, label };
    }
    batch.flush(winterProps, preset.shadows);
  }

  // the planned wind farm (only shown when the pupil looks into the future)
  const farm = new THREE.Group(); farm.visible = false; area.add(farm);
  const rotors = [];
  {
    const white = new THREE.MeshStandardMaterial({ color: 0xeceeee, roughness: 0.5 });
    const batch = new Batcher(), kit = new Kit(batch);
    if (windPlans) for (const [lx, lz] of [[-30, -30], [0, -34], [30, -40], [-36, 2], [34, 8], [-8, 40], [24, 34]]) {
      const p = at(lx, lz);
      kit.push(p.x, p.y, p.z); kit.put(cyl(0.6, 1.1, 32, 10), white, 0, 16, 0); kit.put(box(1.4, 1.4, 3.6), white, 0, 32.4, -0.6); kit.pop();
      const rot = new THREE.Group(); rot.position.set(p.x, p.y + 32.4, p.z + 1.4);
      for (let i = 0; i < 3; i++) { const b = new THREE.Mesh(box(0.9, 15, 0.25), white); b.geometry.translate(0, 7.5, 0); b.rotation.z = i * Math.PI * 2 / 3; rot.add(b); }
      rot.rotation.z = Math.random() * 3; farm.add(rot); rotors.push(rot);
      world.addCollider(p.x, p.z, 1.3);
    }
    batch.flush(farm, preset.shadows);
  }

  // the herd: one InstancedMesh, each reindeer follows a point with its own offset
  const N = 24;
  const deer = new THREE.InstancedMesh(reindeerGeo(), new THREE.MeshStandardMaterial({ color: 0x6a5a48, roughness: 0.9 }), N);
  deer.castShadow = preset.shadows; area.add(deer);
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), one = new THREE.Vector3(1, 1, 1);
  const herd = [];
  for (let i = 0; i < N; i++) {
    const a = i * 2.399, r = 1.6 + Math.sqrt(i) * 1.3;
    herd.push({ x: 0, z: 0, yaw: Math.random() * 6, ox: Math.cos(a) * r, oz: Math.sin(a) * r, speed: 3.6 + (i % 5) * 0.35, graze: Math.random() * 10, s: 0.9 + (i % 4) * 0.06 });
  }
  const draw = () => {
    herd.forEach((d, i) => {
      q.setFromAxisAngle(up, d.yaw);
      m4.compose(new THREE.Vector3(d.x, world.heightAt(d.x, d.z), d.z), q, one.clone().multiplyScalar(d.s));
      deer.setMatrixAt(i, m4);
    });
    deer.instanceMatrix.needsUpdate = true;
  };
  const dry = d => {
    for (const L of LAKES) {
      const dx = d.x - (MX + L.x), dz = d.z - (MZ + L.z), dist = Math.hypot(dx, dz), min = L.r * 1.3;
      if (dist < min) { const k = min / Math.max(dist, 0.01); d.x = MX + L.x + dx * k; d.z = MZ + L.z + dz * k; }
    }
  };
  const herdAt = (lx, lz) => { const p = at(lx, lz); herd.forEach(d => { d.x = p.x + d.ox * 1.6; d.z = p.z + d.oz * 1.6; dry(d); }); draw(); };
  herdAt(-22, 28);

  // ------------------------------------------------------------------ API for the quests
  let season = 'sommar', follow = null, t = 0;
  Object.assign(S, {
    at, area, farm, MX, MZ,
    get season() { return season; },
    setSeason(name) {
      season = name;
      colors.array.set(name === 'vinter' ? winter : summer); colors.needsUpdate = true;
      for (const l of lakes) l.material = name === 'vinter' ? ice : water;
      summerProps.visible = name !== 'vinter'; winterProps.visible = name === 'vinter';
    },
    showFarm(on) { farm.visible = on; },
    herdAt,
    // follow = a target {x, z} (usually the player) – or null to let the herd graze where it stands
    herdFollow(target) { follow = target; },
    herdCentre() { let x = 0, z = 0; herd.forEach(d => { x += d.x; z += d.z; }); return { x: x / N, z: z / N }; },
    update(dt) {
      t += dt;
      for (const r of rotors) if (farm.visible) r.rotation.z += dt * 0.9;
      let moved = false;
      for (const d of herd) {
        if (follow) {
          const tx = follow.x + d.ox * 1.1, tz = follow.z + d.oz * 1.1 + 3;
          const dx = tx - d.x, dz = tz - d.z, dist = Math.hypot(dx, dz);
          if (dist > 0.6) {
            const step = Math.min(dist, d.speed * dt * (dist > 12 ? 1.8 : 1));
            d.x += dx / dist * step; d.z += dz / dist * step; d.yaw = Math.atan2(dx, dz); dry(d); moved = true;
          }
        } else if ((d.graze -= dt) < -2) { d.graze = 3 + Math.random() * 6; d.yaw += (Math.random() - 0.5) * 1.2; moved = true; }
      }
      if (moved) draw();
    },
    // snap stragglers to the target (used when the pupil has reached the pasture)
    gather(x, z) { herd.forEach(d => { d.x = x + d.ox * 1.4; d.z = z + d.oz * 1.4; dry(d); }); draw(); },
    // where to stand to see the whole planned wind farm
    view: { from: [52, 48], to: [-6, -8] },
  });

  // ground-level spots in the mountain area for people (set by the quests)
  S.spots.ande = at(-4, 2); S.spots.terje = at(4, -6); S.spots.vilde = at(-2, -4); S.spots.elle = at(-12, 8);
  S.spots.arrive = at(-6, 10);
  S.spots.pasture = at(-34, 30);
}
