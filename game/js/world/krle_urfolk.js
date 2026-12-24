// KRLE 10. trinn, akt 1 – Det hellige landskapet. The act's addon:
//  • the mountain area «Storfjellet» (world/storfjellet.js, read-only) in its summer/autumn look, with the walk
//    the pupil takes with Ánde and Elle: five stops marked by small cairns, a big boulder, and the viewpoint at
//    the end of the path. Beyond the viewpoint a row of old stones marks where the path ends; a ring of
//    colliders keeps the player out of the place Elle's family «always passes quietly». Nothing there is shown
//    or explained: it is ordinary lakeside heath (Sami consultant default: no sieidi is shown).
//  • in town: the travelling exhibition «Sápmi i dag» in the culture house (the unnamed house at 22, −13) with a
//    banner and the door spot «museum», and Biret's house (the unnamed house at −22, 17) with a name plate and
//    the door spot «biret_hus».
// API: G.urfolk = { stops: [{x, z}] (five walk stops), view {x, z}, place {x, z}, arrive {x, z},
//   onMountain(x, z), herd(lx, lz) }.
import * as THREE from 'three';
import { build as buildMountain, MX, MZ, HALF } from './storfjellet.js';
import { Batcher, Kit, box, cyl } from './kit.js';
import { canvasTex } from './terrain.js';

// (local coordinates; kept clear of Storfjellet's own props: the ATV at (−12, 6), the lakes at (−38, −18) and
// (28, −26). The wind mast, the road stakes and the fish farm belong to samfunnsfag and are left out here)
const STOPS = [[-6, 3], [-14, -4], [-29, -11], [-18, -15], [-24, -20]];
const VIEW = [-30, -26], PLACE = [-40, -28];
const HOUSES = {
  museum: { x: 22, z: -13, w: 6, d: 5, label: 'Kulturhuset – utstillingen «Sápmi i dag»' },
  biret_hus: { x: -22, z: 17, w: 5.5, d: 4.5, label: 'Hjemme hos Biret Sara' },
};

function signTex(lines, bg, fg) {
  return canvasTex(64, (ctx, w, h) => {
    ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = fg; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    lines.forEach(([t, size, y]) => {
      let n = size; do ctx.font = `bold ${n--}px system-ui, sans-serif`; while (ctx.measureText(t).width > w - 20 && n > 10);
      ctx.fillText(t, w / 2, h * y);
    });
  }, { w: 384 });
}

// signs stay readable on the shady side of a house
const signMat = t => new THREE.MeshStandardMaterial({ map: t, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: 0.55 });

export function build(G) {
  const { scene, world, village, preset } = G;
  buildMountain(G, { fishFarm: false, windPlans: false });
  const S = G.storfjellet; S.setSeason('sommar');
  const at = (lx, lz) => S.at(lx, lz);

  // ---- town: the culture house's banner and Biret's name plate
  for (const [id, h] of Object.entries(HOUSES)) {
    const rot = Math.atan2(-h.x, -h.z), c = Math.cos(rot), s = Math.sin(rot);
    const loc = (lx, lz) => ({ x: h.x + lx * c + lz * s, z: h.z - lx * s + lz * c });
    const y = world.heightAt(h.x, h.z) - 0.15;
    if (id === 'museum') {
      const p = loc(h.w * 0.12, h.d / 2 + 0.12);
      const m = new THREE.Mesh(new THREE.PlaneGeometry(4.0, 0.62), signMat(signTex([['KULTURHUSET · SÁPMI I DAG', 30, 0.55]], '#1a3a6a', '#f4d26a')));
      m.position.set(p.x, y + 2.95, p.z); m.rotation.y = rot; scene.add(m);
    } else {
      const p = loc(-h.w * 0.22 + 0.9, h.d / 2 + 0.11);
      const m = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.24), signMat(signTex([['SARA', 40, 0.55]], '#f4efe2', '#2a2a2a')));
      m.position.set(p.x, y + 1.7, p.z); m.rotation.y = rot; scene.add(m);
    }
    const door = loc(-h.w * 0.22, h.d / 2 + 1.2);
    village.spots[id] = { id, x: door.x, z: door.z, r: 2.6, label: h.label };
  }

  // ---- the mountain: cairns at the stops, the big boulder, the viewpoint and the old stone row
  const batch = new Batcher(), kit = new Kit(batch);
  const stone = new THREE.MeshStandardMaterial({ color: 0x8a8780, roughness: 0.95, flatShading: true });
  const lichen = new THREE.MeshStandardMaterial({ color: 0x9a9a72, roughness: 1, flatShading: true });
  const rock = (r, d = 0) => { const g = new THREE.DodecahedronGeometry(r, d); return g; };
  STOPS.forEach(([lx, lz], i) => {
    if (i === 4) return;                                            // the boulder stop
    const p = at(lx + 1.6, lz - 0.6);
    kit.push(p.x, p.y, p.z);
    kit.put(rock(0.42), stone, 0, 0.3, 0); kit.put(rock(0.3), lichen, 0.05, 0.75, 0.02); kit.put(rock(0.18), stone, -0.03, 1.05, 0);
    kit.pop();
    world.addCollider(p.x, p.z, 0.5);
  });
  {
    const [lx, lz] = STOPS[4], p = at(lx + 2.4, lz - 1.2);
    kit.push(p.x, p.y - 0.4, p.z);
    kit.put(rock(1.6, 1), stone, 0, 1.1, 0, 0.4, 0, 0, 1.3, 0.9, 1);
    kit.put(rock(0.7), lichen, 1.2, 0.5, 0.8);
    kit.pop();
    world.addCollider(p.x, p.z, 1.9);
  }
  // the old stone row across the end of the path, between the viewpoint and the place
  {
    const v = { x: VIEW[0], z: VIEW[1] }, q = { x: PLACE[0], z: PLACE[1] };
    const dx = q.x - v.x, dz = q.z - v.z, d = Math.hypot(dx, dz), ux = dx / d, uz = dz / d;
    const cx = v.x + ux * 2.4, cz = v.z + uz * 2.4;
    for (let k = -5; k <= 5; k++) {
      const lx = cx - uz * k * 0.75, lz = cz + ux * k * 0.75, p = at(lx, lz);
      kit.push(p.x, p.y, p.z); kit.put(rock(0.22 + (k * k % 3) * 0.04), stone, 0, 0.12, 0, k); kit.pop();
    }
    // keep the player out: a ring of colliders round the place, wider than the stone row
    const P = at(q.x, q.z);
    for (let i = 0; i < 40; i++) { const a = i / 40 * Math.PI * 2; world.addCollider(P.x + Math.cos(a) * 8.2, P.z + Math.sin(a) * 8.2, 0.75); }
  }
  batch.flush(S.area, preset.shadows);

  const wp = ([lx, lz]) => { const p = at(lx, lz); return { x: p.x, z: p.z }; };
  G.urfolk = {
    stops: STOPS.map(wp), view: wp(VIEW), place: wp(PLACE), arrive: { x: S.spots.arrive.x, z: S.spots.arrive.z },
    onMountain: (x, z) => Math.abs(x - MX) < HALF + 6 && Math.abs(z - MZ) < HALF + 6,
    herd: (lx, lz) => S.herdAt(lx, lz),
  };
  // the walk spots (markers for the quests)
  G.urfolk.stops.forEach((p, i) => { village.spots['tur_' + i] = { id: 'tur_' + i, x: p.x, z: p.z, r: 2.4, label: 'Stoppested på turen' }; });
  village.spots.utsikt = { id: 'utsikt', x: G.urfolk.view.x, z: G.urfolk.view.z, r: 2.6, label: 'Utsiktspunktet ved stien' };
  S.herdAt(-8, 22);
  // Storfjellet's consequence-card posts belong to samfunnsfag: no prompts for them here
  for (const id of Object.keys(village.spots)) if (id.startsWith('kort_')) delete village.spots[id];
}
