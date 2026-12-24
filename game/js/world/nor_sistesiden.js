// Norsk 8. trinn, Akt 4 «Den siste siden»: today's Nyvik in December, the town library just renovated and
// about to reopen, plus the story world of «Lykta» one last time (Nyvik around 1920 by the boathouse).
// Reuses Akt 2's addon (world/nor_manuset.js, read-only) for the library sign and the story world
// (G.manus.story(on), spots hanna/naust/fjorden/arrive), then:
//   – removes Akt 2's yellow «STENGT» notice and adds a «Gjenopning» banner and a lit Christmas tree by the door
//     (both in G.manus.today, so they hide in the story world);
//   – the door spot «bibliotek» now leads to the main hall (world/nor_sistesiden_rom.js, room «festsal»);
//   – a rowboat with a lantern and a figure for the ending the pupil writes.
// API: G.slutt = { sail(mode), reset() } – mode 'lukket': the boat glides in to the slipway and the lantern
//   lights the figure; 'apen': the boat stops out in the fog, the figure a dark shape.
import * as THREE from 'three';
import { build as buildManus } from './nor_manuset.js';
import { canvasTex } from './terrain.js';
import { Batcher, Kit, box, cyl } from './kit.js';

const LIB = { x: -5, z: 22, w: 6, d: 5 };
const NAUST = { x: -8.5, z: 30.4 };

export function build(G) {
  const { village, world, preset } = G;
  buildManus(G);
  const today = G.manus.today;
  const notice = today.children.find(o => o.geometry?.parameters?.width === 0.9);
  if (notice) today.remove(notice);

  const h = LIB, rot = Math.atan2(-h.x, -h.z), c = Math.cos(rot), s = Math.sin(rot);
  const loc = (lx, lz) => ({ x: h.x + lx * c + lz * s, z: h.z - lx * s + lz * c });
  const y = world.heightAt(h.x, h.z) - 0.15;
  { const q = loc(-h.w * 0.22 - 1.05, h.d / 2 + 0.14);
    const tex = canvasTex(132, (ctx, cw, ch) => {
      ctx.fillStyle = '#2a5a6a'; ctx.fillRect(0, 0, cw, ch); ctx.fillStyle = '#f4e8c8'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.font = 'bold 30px system-ui, sans-serif'; ctx.fillText('GJENOPNING', cw / 2, ch * 0.3);
      ctx.font = '20px system-ui, sans-serif'; ctx.fillText('Nytt bibliotek', cw / 2, ch * 0.58); ctx.fillText('før jul', cw / 2, ch * 0.8);
    }, { w: 192 });
    const banner = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.62), new THREE.MeshStandardMaterial({ map: tex }));
    banner.position.set(q.x, y + 1.55, q.z); banner.rotation.y = rot; today.add(banner); }
  { const t = loc(h.w * 0.5 + 0.9, h.d / 2 + 1.0), ty = world.heightAt(t.x, t.z);
    const tb = new Batcher(), tk = new Kit(tb);
    const green = new THREE.MeshStandardMaterial({ color: 0x2a5a32, roughness: 0.9 }), trunk = new THREE.MeshStandardMaterial({ color: 0x5a3a2a });
    tk.put(cyl(0.1, 0.12, 0.5, 6), trunk, t.x, ty + 0.25, t.z);
    [[0.9, 1.0, 0.85], [0.7, 0.9, 1.5], [0.45, 0.8, 2.1]].forEach(([r, hh, yy]) => tk.put(new THREE.ConeGeometry(r, hh, 8), green, t.x, ty + yy, t.z));
    tb.flush(today, preset.shadows);
    const lamps = new THREE.InstancedMesh(new THREE.SphereGeometry(0.06, 6, 4), new THREE.MeshStandardMaterial({ color: 0xffe0a0, emissive: 0xffc060, emissiveIntensity: 2 }), 12);
    const m4 = new THREE.Matrix4();
    for (let i = 0; i < 12; i++) { const a = i * 2.3, yy = 0.6 + i * 0.14, r = 0.85 - i * 0.055; m4.makeTranslation(t.x + Math.cos(a) * r, ty + yy, t.z + Math.sin(a) * r); lamps.setMatrixAt(i, m4); }
    today.add(lamps);
    world.addCollider(t.x, t.z, 0.9); }
  const door = loc(-h.w * 0.22, h.d / 2 + 1.2);
  village.spots.bibliotek = { id: 'bibliotek', x: door.x, z: door.z, r: 2.6, label: 'Nyvik bibliotek' };

  // ---- the rowboat for the ending (in the story world only)
  const boat = new THREE.Group(); boat.visible = false; G.manus.past.add(boat);
  { const wood = new THREE.MeshStandardMaterial({ color: 0x5a4a3a, roughness: 0.9 }), dark = new THREE.MeshStandardMaterial({ color: 0x1e1c1a, roughness: 1 });
    const hull = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 6, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), wood); hull.scale.set(0.7, 0.4, 2.0); boat.add(hull);
    const seat = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.05, 0.25), wood); seat.position.set(0, -0.05, 0.3); boat.add(seat);
    const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.22, 0.7, 4, 8), dark); body.position.set(0, 0.55, 0.9); boat.add(body);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 8), dark); head.position.set(0, 1.18, 0.9); boat.add(head);
    const hat = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.14, 10), dark); hat.position.set(0, 1.33, 0.9); boat.add(hat);
    const glow = new THREE.MeshStandardMaterial({ color: 0xffd890, emissive: 0xffb040, emissiveIntensity: 2.2 });
    const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.2, 0.14), glow); lamp.position.set(0.3, 0.75, 1.25); boat.add(lamp);
    const light = new THREE.PointLight(0xffc070, 0, 6, 1.6); light.position.set(0.2, 1.1, 1.5); boat.add(light);
    boat.userData = { light, head, body }; }
  // the boat comes in from the fjord towards the boathouse slipway (the ground is below the water from about z + 5)
  const START = { x: NAUST.x + 13, z: NAUST.z + 24 }, END = { x: NAUST.x + 1.5, z: NAUST.z + 7.2 }, MID = { x: NAUST.x + 6, z: NAUST.z + 14 };
  let run = null;
  const place = (p, k) => { boat.position.set(p.x, world.WATER_Y + 0.12 + Math.sin(k * 7) * 0.04, p.z); boat.rotation.y = Math.atan2(END.x - START.x, END.z - START.z); };   // local +z (the figure, in the bow) towards land
  G.slutt = {
    sail(mode) {
      boat.visible = true; run = { t0: performance.now(), t: 0, mode, to: mode === 'lukket' ? END : MID };
      boat.userData.light.intensity = 0; place(START, 0);
    },
    reset() { boat.visible = false; run = null; },
  };
  const baseUpdate = village.update;
  village.update = (dt, t, playerPos) => {
    baseUpdate(dt, t, playerPos);
    if (!run || !boat.visible) return;
    run.t = Math.min(1, (performance.now() - run.t0) / 6000);
    const k = run.t * run.t * (3 - 2 * run.t);
    place({ x: START.x + (run.to.x - START.x) * k, z: START.z + (run.to.z - START.z) * k }, t);
    boat.rotation.z = Math.sin(t * 1.8) * 0.06;
    if (run.mode === 'lukket') boat.userData.light.intensity = 4 * k;
  };
}
