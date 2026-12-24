// Naturfag 10. trinn, akt 3 – Slektstreet. The act's addon:
//  • the library sign and door (world/bibliotek.js) – the exhibition room is loaded on first entry;
//  • the mountain area «Storfjellet» (world/storfjellet.js) with two looks of our own:
//      early winter – snow on the ridges and in patches, the heath still brown, and a handful of
//        mountain hares (one InstancedMesh) that have already turned white; Vilde's wildlife camera;
//      after the ice (~10 000 years ago) – bare grey rock, boulders, the last of the glacier on the
//        ridge and a meltwater river that joins the two lakes (palette and props only, same terrain);
//  • the planned dam at the shallow lake (stakes and a sign), shown only when the quest says so.
// Everything is a few draw calls and hidden until a quest asks for it (G.evo.setLook).
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { build as buildLibrary } from './bibliotek.js';
import { build as buildMountain, HALF } from './storfjellet.js';
import { Batcher, Kit, box, cyl } from './kit.js';
import { fbm, smooth, canvasTex } from './terrain.js';

// the two lakes of Storfjellet (local coordinates, as in storfjellet.js): the deep one and the shallow one
export const DEEP = { x: -38, z: -18 }, SHALLOW = { x: 28, z: -26 };

function hareGeo() {
  const parts = [], add = (g, x, y, z, rx = 0) => { g.rotateX(rx); g.translate(x, y, z); parts.push(g); };
  add(box(0.26, 0.24, 0.46), 0, 0.2, 0);
  add(box(0.2, 0.2, 0.22), 0, 0.34, 0.27);
  for (const s of [-1, 1]) add(box(0.05, 0.24, 0.08), s * 0.05, 0.54, 0.22, -0.25);
  for (const s of [-1, 1]) add(box(0.08, 0.12, 0.26), s * 0.1, 0.07, -0.12);
  add(box(0.08, 0.08, 0.06), 0, 0.26, -0.25);
  return mergeGeometries(parts.map(g => g.toNonIndexed()));
}

export function build(G) {
  const { scene, world, preset } = G;
  buildLibrary(G);
  buildMountain(G, { fishFarm: false, windPlans: false });
  const S = G.storfjellet, at = S.at;
  const E = G.evo = { look: 'today' };
  const root = new THREE.Group(); scene.add(root);         // added now, so it hides indoors with the rest

  // ---- the ground's colours: early winter and after the ice, computed from the summer colours
  const ground = S.area.children.find(o => o.isMesh && o.geometry.attributes.color);
  const gpos = ground.geometry.attributes.position, gcol = ground.geometry.attributes.color, gnrm = ground.geometry.attributes.normal;
  const summer = gcol.array.slice(), early = new Float32Array(summer.length), bare = new Float32Array(summer.length);
  {
    const c = new THREE.Color(), snow = new THREE.Color(0xeef2f6), rock = new THREE.Color(0x8a8780), dark = new THREE.Color(0x5e5c58),
      gravel = new THREE.Color(0xa49c8a), lichen = new THREE.Color(0x9a9a7a);
    for (let i = 0; i < gpos.count; i++) {
      const x = gpos.getX(i), y = gpos.getY(i), z = gpos.getZ(i), slope = 1 - gnrm.getY(i);
      c.setRGB(summer[i * 3], summer[i * 3 + 1], summer[i * 3 + 2]);
      // snow on the high ground and in hollows the wind fills, the heath bare and brown in between
      const k = Math.max(smooth(34, 40, y), smooth(0.1, 0.38, fbm(x * 0.07, z * 0.07, 2, 23)) * 0.95);
      c.lerp(snow, k * (1 - smooth(0.3, 0.5, slope) * 0.6));
      early.set([c.r, c.g, c.b], i * 3);
      // after the ice: rock and gravel, a little lichen in the hollows
      c.copy(rock).lerp(gravel, smooth(-0.1, 0.4, fbm(x * 0.05, z * 0.05, 2, 7)));
      c.lerp(dark, smooth(0.15, 0.4, slope));
      c.lerp(lichen, smooth(0.3, 0.55, fbm(x * 0.11, z * 0.11, 2, 31)) * 0.35);
      c.lerp(snow, smooth(42, 50, y) * 0.9);
      bare.set([c.r, c.g, c.b], i * 3);
    }
  }
  const setGround = arr => { gcol.array.set(arr); gcol.needsUpdate = true; };

  // ---- early winter: hares and the wildlife camera
  const winter = new THREE.Group(); winter.visible = false; root.add(winter);
  const HARES = [[-12, 4, 1], [-15, 9, 1], [-9, 14, 1], [-3, 12, 1], [2, 6, 0], [-19, 2, 1], [-7, 20, 1], [5, 15, 1], [-22, 12, 0], [8, 2, 1], [-1, 22, 1], [-14, 18, 1]];
  const hareMesh = new THREE.InstancedMesh(hareGeo(), new THREE.MeshStandardMaterial({ roughness: 0.9 }), HARES.length);
  hareMesh.castShadow = preset.shadows;
  const white = new THREE.Color(0xf4f4f0), brown = new THREE.Color(0x7a6650);
  const hares = HARES.map(([lx, lz, w], i) => {
    hareMesh.setColorAt(i, w ? white : brown);
    return { lx, lz, yaw: i * 2.1, hop: 0, t: 2 + (i % 5) };
  });
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), one = new THREE.Vector3(1, 1, 1), v = new THREE.Vector3();
  const drawHares = () => {
    hares.forEach((h, i) => {
      const p = at(h.lx, h.lz); q.setFromAxisAngle(up, h.yaw);
      m4.compose(v.set(p.x, p.y + Math.sin(Math.min(1, h.hop) * Math.PI) * 0.25, p.z), q, one); hareMesh.setMatrixAt(i, m4);
    });
    hareMesh.instanceMatrix.needsUpdate = true;
  };
  drawHares(); winter.add(hareMesh);
  {
    const batch = new Batcher(), kit = new Kit(batch);
    const wood = new THREE.MeshStandardMaterial({ color: 0x6a5440, roughness: 0.95 });
    const cam = new THREE.MeshStandardMaterial({ color: 0x4a5a3a, roughness: 0.8 });
    const p = at(-8, 6);
    kit.push(p.x, p.y, p.z, 0.8); kit.put(cyl(0.06, 0.07, 1.4, 6), wood, 0, 0.7, 0); kit.put(box(0.18, 0.26, 0.14), cam, 0, 1.2, 0.08); kit.pop();
    world.addCollider(p.x, p.z, 0.3);
    batch.flush(winter, preset.shadows);
    E.cameraSpot = { x: p.x, z: p.z };
  }

  // ---- after the ice: boulders, the glacier's last tongue on the ridge, a meltwater river between the lakes
  const past = new THREE.Group(); past.visible = false; root.add(past);
  {
    const N = 46, rocks = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 0), new THREE.MeshStandardMaterial({ color: 0x8a8680, roughness: 1, flatShading: true }), N);
    let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
    for (let i = 0; i < N; i++) {
      const lx = (rnd() - 0.5) * HALF * 1.6, lz = (rnd() - 0.5) * HALF * 1.6, p = at(lx, lz), s = 0.4 + rnd() * rnd() * 2.2;
      if (Math.hypot(lx - DEEP.x, lz - DEEP.z) < 10 || Math.hypot(lx - SHALLOW.x, lz - SHALLOW.z) < 10 || Math.hypot(lx + 6, lz - 10) < 5) { i--; continue; }
      q.setFromAxisAngle(up, rnd() * 6);
      m4.compose(new THREE.Vector3(p.x, p.y + s * 0.3, p.z), q, new THREE.Vector3(s, s * 0.7, s * 1.1));
      rocks.setMatrixAt(i, m4);
    }
    rocks.castShadow = preset.shadows; past.add(rocks);
    const ice = new THREE.MeshStandardMaterial({ color: 0xe4eef4, roughness: 0.4, flatShading: true });
    const batch = new Batcher(), kit = new Kit(batch);
    for (const [lx, lz, sx, sz] of [[-30, -60, 30, 9], [0, -63, 26, 8], [30, -60, 28, 9], [55, -50, 10, 16]]) {
      const p = at(lx, lz); kit.put(new THREE.IcosahedronGeometry(1, 1), ice, p.x, p.y + 1, p.z, 0.3, 0, 0, sx, 6, sz);
    }
    batch.flush(past, preset.shadows);
    // the river: a ribbon that follows the ground from the deep lake to the shallow one
    const pts = [], steps = 40, w = 2.6;
    for (let i = 0; i <= steps; i++) {
      const t0 = 8.3 / Math.hypot(SHALLOW.x - DEEP.x, SHALLOW.z - DEEP.z), t = t0 + (1 - 2 * t0) * i / steps, lx = DEEP.x + (SHALLOW.x - DEEP.x) * t, lz = DEEP.z + (SHALLOW.z - DEEP.z) * t + Math.sin(t * Math.PI * 3) * 3;
      pts.push([lx, lz]);
    }
    const verts = [], idx = [];
    pts.forEach(([lx, lz], i) => {
      const [nx, nz] = pts[Math.min(i + 1, steps)], [px, pz] = pts[Math.max(i - 1, 0)];
      const dx = nx - px, dz = nz - pz, d = Math.hypot(dx, dz), ox = -dz / d * w, oz = dx / d * w;
      for (const s of [-1, 1]) { const p = at(lx + ox * s, lz + oz * s); verts.push(p.x, p.y + 0.12, p.z); }
      if (i) { const a = (i - 1) * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }
    });
    const rg = new THREE.BufferGeometry(); rg.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3)); rg.setIndex(idx); rg.computeVertexNormals();
    const lakeMat = S.area.children.find(o => o.isMesh && o.geometry.type === 'CircleGeometry')?.material;
    const river = new THREE.Mesh(rg, lakeMat ?? new THREE.MeshStandardMaterial({ color: 0x2a4652, roughness: 0.15, metalness: 0.1 }));
    past.add(river); E.river = river;
  }

  // ---- the planned dam at the shallow lake: survey stakes across the outlet and a sign
  const dam = new THREE.Group(); dam.visible = false; root.add(dam);
  {
    const batch = new Batcher(), kit = new Kit(batch);
    const wood = new THREE.MeshStandardMaterial({ color: 0x7a5a3a, roughness: 0.95 });
    const orange = new THREE.MeshStandardMaterial({ color: 0xe06a20, roughness: 0.6 });
    // stakes along the shore by the outlet (polar around the lake: radius, angle), the sign behind them
    const polar = (r, a) => at(SHALLOW.x + Math.cos(a) * r, SHALLOW.z + Math.sin(a) * r);
    for (let i = 0; i < 7; i++) { const p = polar(9.6, 1.85 + i * 0.16); kit.push(p.x, p.y, p.z); kit.put(cyl(0.05, 0.05, 1.3, 5), wood, 0, 0.65, 0); kit.put(box(0.12, 0.22, 0.12), orange, 0, 1.35, 0); kit.pop(); }
    const s = polar(11.6, 2.7), you = polar(14.5, 2.35);
    const ry = Math.atan2(you.x - s.x, you.z - s.z);
    kit.push(s.x, s.y, s.z, ry); for (const dx of [-0.6, 0.6]) kit.put(cyl(0.05, 0.05, 1.8, 5), wood, dx, 0.9, -0.02); kit.pop();
    batch.flush(dam, preset.shadows);
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 0.75), new THREE.MeshStandardMaterial({ map: canvasTex(128, (ctx, cw, ch) => {
      ctx.fillStyle = '#f4efe2'; ctx.fillRect(0, 0, cw, ch); ctx.strokeStyle = '#e06a20'; ctx.lineWidth = 8; ctx.strokeRect(4, 4, cw - 8, ch - 8);
      ctx.fillStyle = '#1d2433'; ctx.textAlign = 'center';
      const fit = (t, w, n, y) => { do ctx.font = `${w} ${n--}px system-ui, sans-serif`; while (ctx.measureText(t).width > cw - 36 && n > 10); ctx.fillText(t, cw / 2, y); };
      fit('PLANLAGT DAM', 'bold', 34, 56); fit('Småkraftverk Grunnvatnet', '', 22, 94);
    }, { w: 256 }) }));
    sign.position.set(s.x, s.y + 1.45, s.z); sign.rotation.y = ry; dam.add(sign);
    const back = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 0.75), new THREE.MeshStandardMaterial({ color: 0x7a5a3a }));
    back.position.copy(sign.position); back.rotation.y = ry + Math.PI; dam.add(back);
    world.addCollider(s.x, s.z, 0.7);
    E.damSpot = { x: s.x + Math.sin(ry) * 1.2, z: s.z + Math.cos(ry) * 1.2 };
    E.damView = you;
  }

  // ---- API for the quests
  const hidden = [];
  let fog0 = null;
  Object.assign(E, {
    at, root, DEEP: at(DEEP.x, DEEP.z), SHALLOW: at(SHALLOW.x, SHALLOW.z),
    spots: { arrive: at(-6, 10), vilde: at(-4, 2), mari: at(-30, -6), shore: at(-28, -8), ice: at(-6, -4), dam: E.damView },
    // 'today' (summer/autumn as in Storfjellet), 'early' (early winter with hares) or 'past' (after the ice)
    setLook(name) {
      if (name === E.look) return;
      if (E.look === 'past') {
        for (const o of hidden) o.visible = true; hidden.length = 0;
        if (fog0 && G.scene.fog) { G.scene.fog.density = fog0.d; } fog0 = null;
      }
      S.setSeason('sommar'); setGround(summer);
      winter.visible = name === 'early'; past.visible = name === 'past';
      if (name === 'early') setGround(early);
      if (name === 'past') {
        setGround(bare);
        for (const o of S.area.children) if (o !== ground && !(o.isMesh && o.geometry.type === 'CircleGeometry') && o.visible) { o.visible = false; hidden.push(o); }
        if (G.scene.fog) { fog0 = { d: G.scene.fog.density }; G.scene.fog.density = Math.max(fog0.d, 0.012); }
      }
      E.look = name;
    },
    showDam(on) { dam.visible = on; },
    // hares hop now and then; the herd and the turbines move only when Storfjellet does
    update(dt) {
      if (!winter.visible) return;
      let moved = false;
      for (const h of hares) {
        if (h.hop > 0) { h.hop += dt * 2.6; h.lx += Math.sin(h.yaw) * dt * 2.2; h.lz += Math.cos(h.yaw) * dt * 2.2; moved = true; if (h.hop >= 1) h.hop = 0; }
        else if ((h.t -= dt) < 0) { h.t = 1.5 + Math.random() * 4; h.yaw += (Math.random() - 0.5) * 2; h.hop = 0.01; }
        if (Math.abs(h.lx + 6) > 20 || Math.abs(h.lz - 11) > 14) h.yaw = Math.atan2(-6 - h.lx, 11 - h.lz);
      }
      if (moved) drawHares();
    },
  });
}
