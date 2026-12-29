// The people of Nyvik: appearance, starting positions and a small NPC controller
// (place, sit, walk to, follow the player, face, mood).
import * as THREE from 'three';
import { buildPerson, animate, setShadowCasting, setDetail } from './rig.js';
// The act's people come from content/<act>/folk.js: { PEOPLE, FAMILIES, IDLE, LOOKS, HOMES }.
export const langOfIn = folk => id => folk.FAMILIES[folk.PEOPLE[id]?.family]?.lang ?? null;

export function createCast(scene, world, preset, folk) {
  const { PEOPLE, IDLE, LOOKS, HOMES } = folk;
  const langOf = langOfIn(folk);
  setShadowCasting(preset.shadows);
  setDetail(preset.label === 'Lav' ? 'lav' : preset.label === 'Høy' ? 'hoy' : 'middels');
  const npcs = new Map();
  const q = new THREE.Quaternion();

  for (const id of Object.keys(LOOKS)) {
    const c = buildPerson(LOOKS[id]);
    scene.add(c.root);
    const p = PEOPLE[id];
    const n = {
      id, name: p.name, title: p.title, lang: langOf(id), c, root: c.root,
      mode: 'idle', target: null, resolve: null, speed: 1.7, mood: null, greetT: 0,
      followIndex: 0, faceAngle: 0, lookAtPlayer: true, visible: true, collider: { r: c.radius },
    };
    n.place = (x, z, face) => {
      // a usual spot where the person sits (HOMES[id][2] = { sit, face: [x, z] }): placing them there without
      // a direction (as the helpers that send everyone home do) seats them
      const h = HOMES[id];
      if (face === undefined && h?.[2] && x === h[0] && z === h[1]) { const [fx, fz] = h[2].face; return n.sit(x, z, Math.atan2(fx - x, fz - z), h[2].sit); }
      n.seated = false;
      c.root.position.set(x, world.heightAt(x, z), z);
      n.faceAngle = face ?? Math.atan2(-x, -z);
      c.root.rotation.y = n.faceAngle;
      n.mode = 'idle'; n.resolve?.(); n.resolve = null;
      n.show(true);
    };
    // sit on a chair whose seat centre is at (x, z), facing the yaw `face`; seatH: the seat height in metres
    // (leave out for an ordinary chair), or 'ground' (on the ground, knees drawn up). The person stays seated (and does not turn towards the player)
    // until stand(), walkTo(), follow() or place().
    n.sit = (x, z, face, seatH) => { n.place(x, z, face); n.seated = seatH ?? true; animate(c, 1, 0, { sit: n.seated }); };
    n.stand = () => { n.seated = false; };
    n.show = on => { n.visible = on; c.root.visible = on; if (!on) n.seated = false; };
    n.walkTo = (x, z, speed = 1.7) => new Promise(res => { n.resolve?.(); n.seated = false; n.mode = 'walk'; n.target = new THREE.Vector2(x, z); n.speed = speed; n.resolve = res; });
    n.follow = (on, index = 0) => { if (on) n.seated = false; n.mode = on ? 'follow' : 'idle'; n.followIndex = index; if (!on) n.faceAngle = c.root.rotation.y; };
    n.face = (x, z) => { n.faceAngle = Math.atan2(x - c.root.position.x, z - c.root.position.z); };
    n.greet = () => { n.greetT = 2.2; };
    n.idleLine = () => { const l = IDLE[id] || ['…']; return l[Math.floor(Math.random() * l.length)]; };
    const home = HOMES[id];
    if (home) n.place(home[0], home[1]); else { n.place(0, -200); n.show(false); }
    npcs.set(id, n);
  }

  const turn = (obj, target, k, dt) => {
    const d = Math.atan2(Math.sin(target - obj.rotation.y), Math.cos(target - obj.rotation.y));
    obj.rotation.y += d * Math.min(1, k * dt);
  };
  let frame = 0;

  function update(dt, t, player) {
    frame++;
    const pp = player.pos, fx = -Math.sin(player.yaw), fz = -Math.cos(player.yaw);
    for (const n of npcs.values()) {
      if (!n.visible) continue;
      const pos = n.root.position;
      let moving = false;
      n.greetT = Math.max(0, n.greetT - dt);
      if (n.mode === 'walk' || n.mode === 'follow') {
        let tx, tz, stop = 0.25;
        if (n.mode === 'walk') { tx = n.target.x; tz = n.target.y; }
        else {
          const back = 1.8 + n.followIndex * 1.3, side = (n.followIndex % 2 ? 1 : -1) * 0.7;
          tx = pp.x - fx * back - fz * side; tz = pp.z - fz * back + fx * side; stop = 0.5;
          if (Math.hypot(tx - pos.x, tz - pos.z) > 25) { pos.x = tx; pos.z = tz; }      // never lose a follower
        }
        const dx = tx - pos.x, dz = tz - pos.z, d = Math.hypot(dx, dz);
        if (d > stop) {
          const sp = (n.mode === 'follow' ? Math.min(d * 2.5, 8) : n.speed) * dt;
          pos.x += dx / d * Math.min(sp, d); pos.z += dz / d * Math.min(sp, d);
          turn(n.root, Math.atan2(dx, dz), 8, dt); moving = true;
        } else if (n.mode === 'walk') { n.mode = 'idle'; n.faceAngle = n.root.rotation.y; const r = n.resolve; n.resolve = null; r?.(); }
      }
      if (!moving && n.mode !== 'follow' && !n.seated) {
        const dp = Math.hypot(pp.x - pos.x, pp.z - pos.z);
        turn(n.root, n.lookAtPlayer && dp < 5 ? Math.atan2(pp.x - pos.x, pp.z - pos.z) : n.faceAngle, 5, dt);
      }
      pos.y += (world.heightAt(pos.x, pos.z) - pos.y) * Math.min(1, dt * 12);
      // Animation LOD: skip far-away people, animate mid-distance ones every other frame
      const dist = Math.hypot(pp.x - pos.x, pp.z - pos.z);
      const near = dist < 14;
      if (near !== n.c.fineOn) { n.c.fineOn = near; for (const m of n.c.fine) m.visible = near; }
      if (dist > preset.animDist) continue;
      if (dist > preset.animDist * 0.5 && (frame + n.id.length) % 2) continue;
      animate(n.c, dist > preset.animDist * 0.5 ? dt * 2 : dt, t, { moving, greet: n.greetT > 0, mood: n.mood, sit: n.seated || false });
    }
  }

  const blockedByNpc = (x, z, r) => {
    for (const n of npcs.values()) {
      if (!n.visible || n.mode === 'follow') continue;
      if (Math.hypot(n.root.position.x - x, n.root.position.z - z) < n.collider.r + r) return true;
    }
    return false;
  };

  return {
    npcs, update, blockedByNpc, langOf,
    get: id => npcs.get(id),
    info: id => ({ name: PEOPLE[id]?.name ?? id, role: PEOPLE[id]?.title, lang: langOf(id) }),
  };
}
