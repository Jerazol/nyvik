// Naturfag 10. trinn, akt 1 – Jorda. Adds to today's Nyvik:
//  • the library sign and the door to the exhibition room (world/bibliotek.js);
//  • a seismometer by the jetty, a laptop on the café table, the shore cliff with folded rock layers
//    (strandberget) and a bare rock slab with glacial striations by the law stone (svaberget);
//  • «Storfjellet»: a small low-poly plateau built far outside the town (like the interiors), with
//    three looks that share one ground mesh (vertex-colour palettes) and three small prop groups:
//      natt      – a star-filled night: telescope, a table with the balloon, the class bus, a seismometer;
//      kollisjon – Nyvik 400 million years ago: bare rock, a narrowing sea, jagged mountains rising;
//      is        – Nyvik 20 000 years ago: the ice sheet with a few peaks sticking up through it.
//    These are palettes and props on the same plateau – not a second terrain.
// The sky module has no night; while a look is on, it is applied over the sky every frame and the
// previous values are put back afterwards (see look() below). Everything is a few draw calls.
import * as THREE from 'three';
import { fbm, smooth, canvasTex } from './terrain.js';
import { Batcher, Kit, box, cyl } from './kit.js';
import { build as buildLibrary } from './bibliotek.js';

export const MX = 900, MZ = 0, HALF = 56, BASE = 30;

// plateau height in local coordinates: gentle heath, ridges at the edge
function plateau(lx, lz) {
  let h = BASE + fbm(lx * 0.03, lz * 0.03, 3, 23) * 3.5;
  const edge = Math.max(Math.abs(lx), Math.abs(lz));
  h += Math.pow(smooth(34, HALF, edge), 1.5) * 24 * (0.6 + 0.4 * fbm(lx * 0.05, lz * 0.05, 2, 7));
  return h;
}

const std = o => new THREE.MeshStandardMaterial({ roughness: 0.85, ...o });

// rock layers that have been squeezed into folds (the shore cliff, and an exhibit in the library)
export function foldTexture(w = 512, h = 256) {
  return canvasTex(h, (ctx, cw, ch) => {
    const cols = ['#6e6a64', '#8a8478', '#5a5a5e', '#a0968a', '#74706a', '#4e4c50', '#968c80'];
    ctx.fillStyle = cols[0]; ctx.fillRect(0, 0, cw, ch);
    const y = (i, x) => i * ch / 11 - 20 + Math.sin(x / cw * Math.PI * 3.2 + 0.6) * ch * 0.16 * (0.7 + 0.3 * Math.sin(i * 0.9))
      + Math.sin(x / cw * Math.PI * 9 + i) * 3;
    for (let i = 0; i < 14; i++) {
      ctx.beginPath();
      for (let x = 0; x <= cw; x += 4) ctx.lineTo(x, y(i, x));
      for (let x = cw; x >= 0; x -= 4) ctx.lineTo(x, y(i + 1, x));
      ctx.fillStyle = cols[i % cols.length]; ctx.fill();
    }
    // a white quartz vein and some grain
    ctx.strokeStyle = 'rgba(236,232,220,.8)'; ctx.lineWidth = 3; ctx.beginPath();
    for (let x = 0; x <= cw; x += 4) ctx.lineTo(x, y(6.5, x)); ctx.stroke();
    for (let i = 0; i < 1600; i++) { ctx.fillStyle = `rgba(${Math.random() < 0.5 ? '255,255,255' : '0,0,0'},.08)`; ctx.fillRect(Math.random() * cw, Math.random() * ch, 2, 2); }
  }, { w });
}
// bare rock with fine parallel scratches left by stones frozen into the bottom of the ice
export function striaTexture() {
  return canvasTex(256, (ctx, cw, ch) => {
    ctx.fillStyle = '#8a8780'; ctx.fillRect(0, 0, cw, ch);
    for (let i = 0; i < 1400; i++) { const v = 110 + Math.random() * 60 | 0; ctx.fillStyle = `rgba(${v},${v},${v - 6},.5)`; ctx.fillRect(Math.random() * cw, Math.random() * ch, 3, 3); }
    ctx.strokeStyle = 'rgba(230,228,220,.75)';
    for (let i = 0; i < 46; i++) {
      const x = Math.random() * cw, y = Math.random() * ch, l = 40 + Math.random() * 120;
      ctx.lineWidth = 0.8 + Math.random() * 1.4; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + l, y - l * 0.18); ctx.stroke();
    }
  }, { w: 512 });
}
// a seismometer station: a small box on a concrete pad, a solar panel and an antenna
function seismometer(kit, M) {
  kit.put(box(0.9, 0.12, 0.9), M.concrete, 0, 0.06, 0);
  kit.put(box(0.5, 0.42, 0.4), M.case, 0, 0.33, 0);
  kit.put(cyl(0.025, 0.025, 1.4, 5), M.metal, 0.32, 0.7, -0.3);
  kit.put(box(0.6, 0.03, 0.4), M.panel, 0.32, 1.25, -0.3, 0, -0.6);
  kit.put(cyl(0.01, 0.01, 0.8, 4), M.metal, -0.2, 0.9, 0.15);
}

export function build(G) {
  const { scene, world, village, preset } = G;
  buildLibrary(G);
  const J = G.jorda = { spots: {}, mode: null };
  const M = {
    concrete: std({ color: 0x9a9a94 }), case: std({ color: 0xd8d4c8 }), metal: std({ color: 0xa8acb0, metalness: 0.4, roughness: 0.5 }),
    panel: std({ color: 0x1e2a4a, roughness: 0.3, metalness: 0.3 }), dark: std({ color: 0x2a2e34 }), rock: std({ color: 0x77736c, flatShading: true }),
    wood: std({ color: 0x7a5a3a }), red: std({ color: 0xc83a32 }), yellow: std({ color: 0xd8a420 }), glass: std({ color: 0x2a3a4a, roughness: 0.2 }),
    lamp: new THREE.MeshStandardMaterial({ color: 0xffd890, emissive: 0xffc060, emissiveIntensity: 1.4 }),
  };

  // ------------------------------------------------------------------ in town
  {
    const batch = new Batcher(), kit = new Kit(batch);
    // the seismometer by the jetty, where Kristian reads the earthquake (q4)
    const s = { x: 9.6, z: 30.2 };
    kit.push(s.x, world.heightAt(s.x, s.z), s.z, 0.4); seismometer(kit, M); kit.pop();
    world.addCollider(s.x, s.z, 0.6);
    J.spots.kristianJetty = { x: 8.4, z: 28.8 }; J.spots.seismo = s;
    // a laptop on the café table (q6)
    const t = { x: -11.4, z: 9 }, ty = world.heightAt(t.x, t.z) + 0.78;
    kit.push(t.x, ty, t.z, 0.3);
    kit.put(box(0.36, 0.02, 0.26), M.dark, 0, 0.01, 0.05); kit.put(box(0.36, 0.24, 0.02), M.dark, 0, 0.13, -0.08, 0, -0.25);
    kit.pop();
    J.spots.kristianKafe = { x: -11.2, z: 10.4 };
    batch.flush(scene, preset.shadows);

    // the shore cliff east of the jetty: a block of rock with folded layers facing the town
    const c = { x: 34, z: 31.8 }, cy = world.heightAt(c.x, c.z), ry = -0.55;
    world.addClear(c.x, c.z, 7);
    const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(1, 1), M.rock);
    rock.scale.set(4.2, 2.4, 1.4); rock.position.set(c.x + Math.sin(ry) * 0.6, cy + 1.0, c.z + Math.cos(ry) * 0.6); rock.rotation.y = ry;
    rock.castShadow = preset.shadows; scene.add(rock);
    // the face points away from the afternoon sun, so it glows a little from its own texture to stay readable
    const ft = foldTexture();
    const face = new THREE.Mesh(new THREE.PlaneGeometry(6.2, 2.6), std({ map: ft, emissiveMap: ft, emissive: 0xffffff, emissiveIntensity: 0.45, roughness: 0.95 }));
    face.position.set(c.x - Math.sin(ry) * 0.95, cy + 1.25, c.z - Math.cos(ry) * 0.95); face.rotation.y = ry + Math.PI; scene.add(face);
    world.addBoxCollider(c.x, c.z, 7, 2.6, ry);
    const f = { x: c.x - Math.sin(ry) * 3.2, z: c.z - Math.cos(ry) * 3.2 };
    village.spots.strandberget = { id: 'strandberget', x: f.x, z: f.z, r: 2.8, label: 'Strandberget' };
    J.spots.cliff = { x: c.x, z: c.z, face: f };

    // the rock slab with glacial striations, just east of the law stone
    const l = { x: 0.4, z: -9.6 }, ly = world.heightAt(l.x, l.z);
    const slab = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.4, 0.3, 9), std({ map: striaTexture(), roughness: 0.9 }));
    slab.scale.z = 0.7; slab.position.set(l.x, ly + 0.08, l.z); slab.rotation.y = 0.3; slab.receiveShadow = preset.shadows; scene.add(slab);
    village.spots.svaberg = { id: 'svaberg', x: l.x + 0.6, z: l.z + 1.6, r: 2.2, label: 'Svaberget' };
  }

  // ------------------------------------------------------------------ Storfjellet: the plateau
  const area = new THREE.Group(); scene.add(area);
  const SEG = 44;
  const geo = new THREE.PlaneGeometry(HALF * 2, HALF * 2, SEG, SEG); geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) pos.setY(i, plateau(pos.getX(i), pos.getZ(i)));
  geo.computeVertexNormals();
  const nrm = geo.attributes.normal, col = new THREE.Color();
  const PAL = { natt: new Float32Array(pos.count * 3), kollisjon: new Float32Array(pos.count * 3), is: new Float32Array(pos.count * 3) };
  const C = { heath: new THREE.Color(0x5a5a34), moss: new THREE.Color(0x7a7a4a), lichen: new THREE.Color(0xb8b494), rock: new THREE.Color(0x6e6b66),
    red: new THREE.Color(0x8a5a44), dust: new THREE.Color(0xa88a6a), dark: new THREE.Color(0x4a4448),
    snow: new THREE.Color(0xf2f6fa), blue: new THREE.Color(0xc4d6ea) };
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), z = pos.getZ(i), y = pos.getY(i), slope = 1 - nrm.getY(i), n = fbm(x * 0.06, z * 0.06, 2, 5);
    col.copy(C.heath).lerp(C.moss, smooth(-0.2, 0.4, n)).lerp(C.lichen, smooth(0.2, 0.5, fbm(x * 0.09, z * 0.09, 2, 17)) * 0.6);
    col.lerp(C.rock, Math.max(smooth(0.18, 0.35, slope), smooth(BASE + 12, BASE + 20, y)));
    PAL.natt.set([col.r, col.g, col.b], i * 3);
    col.copy(C.red).lerp(C.dust, smooth(-0.3, 0.5, n)).lerp(C.dark, smooth(0.15, 0.4, slope));
    PAL.kollisjon.set([col.r, col.g, col.b], i * 3);
    col.copy(C.snow).lerp(C.blue, smooth(0.08, 0.35, slope) * 0.8 + n * 0.12);
    PAL.is.set([col.r, col.g, col.b], i * 3);
  }
  const colors = new THREE.BufferAttribute(PAL.natt.slice(), 3);
  geo.setAttribute('color', colors);
  const ground = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1 }));
  ground.position.set(MX, 0, MZ); ground.receiveShadow = preset.shadows; area.add(ground);
  world.addZone(MX - HALF + 6, MX + HALF - 6, MZ - HALF + 6, MZ + HALF - 6);
  const inArea = (x, z) => Math.abs(x - MX) < HALF && Math.abs(z - MZ) < HALF;
  const baseHeight = world.heightAt;
  world.heightAt = (x, z) => (inArea(x, z) ? plateau(x - MX, z - MZ) : baseHeight(x, z));
  const at = (lx, lz) => ({ x: MX + lx, z: MZ + lz, y: plateau(lx, lz) });
  J.at = at; J.area = area;

  // the three prop groups. The plateau is part of the «outdoor» world that is shown again when the
  // player leaves a room, so the groups that come and go live inside `area` and are switched there.
  const props = {};
  // natt: the class's evening on the mountain
  {
    const g = props.natt = new THREE.Group(); area.add(g);
    const batch = new Batcher(), kit = new Kit(batch);
    const tel = at(3, -3);
    kit.push(tel.x, tel.y, tel.z, 0.6);
    for (let k = 0; k < 3; k++) { const a = k / 3 * Math.PI * 2; kit.put(cyl(0.025, 0.025, 1.3, 4), M.metal, Math.cos(a) * 0.3, 0.6, Math.sin(a) * 0.3, 0, Math.sin(a) * 0.25, -Math.cos(a) * 0.25); }
    kit.put(cyl(0.11, 0.09, 1.1, 10), std({ color: 0xe8e8e8 }), 0, 1.45, 0.1, 0, -0.9); kit.pop();
    world.addCollider(tel.x, tel.z, 0.5);
    const tab = at(-3, -5);
    kit.push(tab.x, tab.y, tab.z, 0.2);
    kit.put(box(1.6, 0.05, 0.8), M.wood, 0, 0.75, 0);
    for (const [x, z] of [[-0.7, -0.33], [0.7, -0.33], [-0.7, 0.33], [0.7, 0.33]]) kit.put(cyl(0.02, 0.02, 0.75, 4), M.metal, x, 0.37, z);
    kit.put(new THREE.SphereGeometry(0.16, 12, 8), M.red, -0.3, 0.93, 0, 0, 0, 0, 1, 1.15, 1);
    kit.put(box(0.3, 0.01, 0.04), M.yellow, 0.2, 0.78, 0.1);
    kit.put(box(0.12, 0.18, 0.12), M.lamp, 0.55, 0.87, -0.2);
    kit.pop();
    world.addBoxCollider(tab.x, tab.z, 1.7, 0.9, 0.2);
    const bus = at(-16, 16);
    kit.push(bus.x, bus.y, bus.z, 0.9);
    kit.put(box(2.5, 2.6, 10), M.yellow, 0, 1.6, 0); kit.put(box(2.54, 0.9, 8.6), M.glass, 0, 2.2, -0.4);
    for (const z of [-3.4, 3.4]) for (const x of [-1.15, 1.15]) kit.put(cyl(0.5, 0.5, 0.3, 10), M.dark, x, 0.5, z, 0, 0, Math.PI / 2);
    kit.put(box(0.3, 0.2, 0.05), M.lamp, -0.8, 1.0, 5.0); kit.put(box(0.3, 0.2, 0.05), M.lamp, 0.8, 1.0, 5.0);
    kit.pop();
    world.addBoxCollider(bus.x, bus.z, 2.7, 10.2, 0.9);
    const sm = at(9, -11); kit.push(sm.x, sm.y, sm.z, 0.2); seismometer(kit, M); kit.pop();
    world.addCollider(sm.x, sm.z, 0.6);
    batch.flush(g, preset.shadows);
    J.spots.telescope = tel; J.spots.table = tab; J.spots.seismo = sm;
  }
  // kollisjon: bare rock, a sea that is closing, and mountains rising in the west
  {
    const g = props.kollisjon = new THREE.Group(); g.visible = false; area.add(g);
    const sea = new THREE.Mesh(new THREE.PlaneGeometry(26, 110), std({ color: 0x3a5a5a, roughness: 0.2 }));
    sea.rotation.x = -Math.PI / 2; sea.position.set(MX + 44, BASE + 3.5, MZ); g.add(sea);
    const peaks = new THREE.Group(); g.add(peaks);
    const batch = new Batcher(), kit = new Kit(batch);
    const dark = std({ color: 0x4a4246, flatShading: true }), red = std({ color: 0x7a5244, flatShading: true });
    for (let i = 0; i < 9; i++) {
      const lz = -48 + i * 12 + Math.sin(i * 2.1) * 4, lx = -52 - (i % 3) * 7, h = 34 + (i * 37 % 23);
      kit.put(new THREE.ConeGeometry(9 + (i % 4) * 2, h, 6, 1), i % 2 ? dark : red, MX + lx, BASE + h / 2 - 2, MZ + lz, i);
    }
    for (let i = 0; i < 14; i++) { const p = at(-30 + (i * 17 % 50), -36 + (i * 23 % 70)); kit.put(new THREE.DodecahedronGeometry(0.6 + (i % 3) * 0.4, 0), dark, p.x, p.y + 0.3, p.z, i); }
    batch.flush(peaks, preset.shadows);
    J.peaks = peaks;
  }
  // is: the ice sheet with peaks (nunataks) sticking up through it
  {
    const g = props.is = new THREE.Group(); g.visible = false; area.add(g);
    const batch = new Batcher(), kit = new Kit(batch);
    const rock = std({ color: 0x5a5a60, flatShading: true }), snow = std({ color: 0xf4f8fc, flatShading: true });
    for (const [lx, lz, h] of [[-46, -30, 30], [-50, 12, 24], [40, -44, 26], [48, 30, 22], [-20, -50, 18]]) {
      const p = at(lx, lz);
      kit.put(new THREE.ConeGeometry(h * 0.35, h, 6, 1), rock, p.x, p.y + h / 2 - 6, p.z, lx);
      kit.put(new THREE.ConeGeometry(h * 0.12, h * 0.34, 6, 1), snow, p.x, p.y + h - 6 - h * 0.17 + 0.2, p.z, lx);
    }
    // crevasses: thin dark-blue cuts in the ice
    const crack = std({ color: 0x3a5a7a });
    for (let i = 0; i < 7; i++) { const p = at(-24 + i * 7, 14 + Math.sin(i) * 6); kit.put(box(0.35, 0.06, 5 + (i % 3) * 2), crack, p.x, p.y + 0.03, p.z, 0.4 + i * 0.1); }
    batch.flush(g, preset.shadows);
  }

  // the stars: two Points clouds that follow the camera (bright stars, and the faint band of the Milky Way)
  // (inside an always-visible holder: rooms switch the outdoor objects' own visibility back on)
  const starHolder = new THREE.Group(); scene.add(starHolder);
  const stars = new THREE.Group(); stars.visible = false; starHolder.add(stars);
  {
    const R = Math.min(180, preset.far * 0.8);
    const cloud = (n, band, size, alpha) => {
      const p = new Float32Array(n * 3), c = new Float32Array(n * 3), v = new THREE.Vector3(), q = new THREE.Color();
      for (let i = 0; i < n; i++) {
        if (band) {      // around a tilted great circle
          const a = Math.random() * Math.PI * 2, off = (Math.random() + Math.random() - 1) * 0.16;
          v.set(Math.cos(a), off, Math.sin(a)).normalize().applyAxisAngle(new THREE.Vector3(1, 0, 0.4).normalize(), 1.0);
          if (v.y < -0.05) v.y = -v.y;
        } else { do v.set(Math.random() * 2 - 1, Math.random(), Math.random() * 2 - 1); while (v.lengthSq() > 1 || v.lengthSq() < 0.05); v.normalize(); }
        p.set([v.x * R, Math.max(v.y, 0.02) * R, v.z * R], i * 3);
        const t = Math.random(); q.setRGB(0.85 + t * 0.15, 0.85 + t * 0.1, 1 - t * 0.2).multiplyScalar(alpha * (0.4 + Math.random() * 0.6));
        c.set([q.r, q.g, q.b], i * 3);
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('color', new THREE.BufferAttribute(c, 3));
      const m = new THREE.PointsMaterial({ size, sizeAttenuation: false, vertexColors: true, fog: false, depthWrite: false, transparent: true });
      const pts = new THREE.Points(g, m); pts.frustumCulled = false; pts.renderOrder = -1; return pts;
    };
    stars.add(cloud(700, false, 2.2, 1), cloud(1600, true, 1.4, 0.55));
  }

  // ------------------------------------------------------------------ looks: night and the two time hops
  const bg = (top, mid, low) => canvasTex(256, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h); g.addColorStop(0, top); g.addColorStop(0.5, mid); g.addColorStop(1, low);
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  }, { w: 4 });
  const LOOK = {
    natt:      { bg: ['#02040c', '#0a1428', '#1a2436'], fog: 0x0c1220, density: 0.012, sun: 0x9ab4e8, sunI: 1.0, hemi: 0.55, stars: true, evening: 1, elev: 34 },
    kollisjon: { bg: ['#6a5a5a', '#c89a6a', '#d8b08a'], fog: 0xb08a68, density: 0.022, sun: 0xffd4a0, sunI: 2.0, hemi: 0.42, stars: false, evening: 0, elev: 26 },
    is:        { bg: ['#8aaed0', '#cfe0ee', '#eef4f8'], fog: 0xdce8f2, density: 0.026, sun: 0xffffff, sunI: 1.5, hemi: 0.55, stars: false, evening: 0, elev: 14 },
  };
  for (const L of Object.values(LOOK)) { L.tex = bg(...L.bg); L.tex.mapping = THREE.EquirectangularReflectionMapping; }
  const sunDir = new THREE.Vector3();
  let saved = null, risen = 0;
  const hemi = () => scene.children.find(o => o.isHemisphereLight);
  const skyMesh = () => scene.children.find(o => o.material?.uniforms?.sunPosition);

  // look(name): switch the plateau and the sky to a look – or back to today's normal sky (null)
  J.look = name => {
    const S = G.sky, h = hemi(), sky = skyMesh();
    if (name && !scene.fog) return;                 // inside a room: the outdoor looks wait until later
    if (name && !saved) saved = { bg: scene.background, env: scene.environment, fog: scene.fog.color.getHex(), density: scene.fog.density, sun: S.sun.color.getHex(), sunI: S.sun.intensity, hemi: h?.intensity, dir: S.sunDir.clone() };
    J.mode = name;
    if (!name) {
      stars.visible = false;
      if (saved) {
        scene.background = saved.bg; scene.environment = saved.env; scene.fog.color.setHex(saved.fog); scene.fog.density = saved.density;
        S.sun.color.setHex(saved.sun); S.sun.intensity = saved.sunI; if (h) h.intensity = saved.hemi; S.sunDir.copy(saved.dir);
        if (sky) sky.visible = true;
        village.setEvening(S.time === 'kveld' ? 1 : 0);
        saved = null;
      }
      colors.array.set(PAL.natt); colors.needsUpdate = true;
      for (const [k, g] of Object.entries(props)) g.visible = k === 'natt';
      return;
    }
    colors.array.set(PAL[name]); colors.needsUpdate = true;
    for (const [k, g] of Object.entries(props)) g.visible = k === name;
    if (name === 'kollisjon') risen = 0;
    village.setEvening(LOOK[name].evening);
    apply();
  };
  function apply() {
    const L = LOOK[J.mode], S = G.sky, h = hemi(), sky = skyMesh();
    if (!scene.fog) return;                       // inside a room
    scene.background = L.tex; scene.environment = null;
    if (sky) sky.visible = false;
    scene.fog.color.setHex(L.fog); scene.fog.density = L.density;
    S.sun.color.setHex(L.sun); S.sun.intensity = L.sunI; if (h) h.intensity = L.hemi;
    S.sunDir.setFromSphericalCoords(1, THREE.MathUtils.degToRad(90 - L.elev), THREE.MathUtils.degToRad(300));
    stars.visible = L.stars;
  }

  // a small shake of the camera (q4: the harmless earthquake)
  let shake = 0;
  J.shake = seconds => { shake = seconds; };

  // per frame (hooked onto the town's update): keep the look applied, raise the mountains, shake
  const townUpdate = village.update;
  village.update = (dt, t, p) => {
    townUpdate(dt, t, p);
    if (J.mode) {
      apply();
      stars.position.copy(G.camera.position);
      if (J.mode === 'kollisjon' && risen < 1) { risen = Math.min(1, risen + dt / 9); J.peaks.scale.y = 0.35 + 0.65 * smooth(0, 1, risen); J.peaks.position.y = (1 - J.peaks.scale.y) * BASE; }
    }
    if (shake > 0) {
      shake -= dt;
      const k = Math.min(1, shake) * 0.06;
      G.camera.position.x += (Math.random() - 0.5) * k; G.camera.position.y += (Math.random() - 0.5) * k; G.camera.position.z += (Math.random() - 0.5) * k;
    }
  };

  // The exhibition room is built anew after a reload. When it is entered and the pupil has written the
  // labels for the «Jorda» case (q7), fill the case again (G.roomHooks is set up by game.js before addons).
  G.roomHooks.push(async (name, room) => {
    const labels = G.state.q?.steinen?.labels;
    if (name === 'utstilling' && labels?.length) (await import('./jorda_montre.js')).fill(room, labels, 'Kvar kjem Nyvik frå?');
  });

  // where people stand on the plateau (local x, z), and where the player arrives
  Object.assign(J.spots, {
    arrive: at(-9, 9), kristian: at(4.6, -1.8), kaja: at(-1.4, -5.8), tiril: at(-4.6, -6.4), even: at(-2.6, -3.0), ingvild: at(-13.5, 12.5),
    hop: at(0, 6), hopKristian: at(1.6, 3.6),
  });
}
