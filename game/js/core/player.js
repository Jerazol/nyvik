// Player controller: walking, running, jumping, terrain following, collision, and a «carried item».
// Two views (key V): first person (the carried item in the lower right of the view) and third person
// (the player's own body, built on first use by setView, with the camera behind it; the camera stops
// before walls and colliders, and under the ceiling indoors – `ceiling` is set by G.enterInterior).
import * as THREE from 'three';

const EYE = 1.65, R = 0.35, WALK = 4.2, RUN = 8, TURN = 2.2, GRAVITY = 22, JUMP = 7;

export function createPlayer({ camera, scene, world, input, blockedByNpc, animate }) {
  const p = {
    pos: new THREE.Vector3(0, 0, 0), yaw: 0, pitch: 0, vy: 0, grounded: true, bob: 0,
    frozen: false, carrying: null,
    third: false, avatar: null, bodyYaw: 0, dist: 3.4, ceiling: null, t: 0,
  };
  camera.rotation.order = 'YXZ';
  scene.add(camera);
  const hand = new THREE.Group(); hand.position.set(0.35, -0.38, -0.7); camera.add(hand);

  // If the player already overlaps someone or something (a person was placed on top of them, or a
  // scene moved them), any step is allowed until they are free again – otherwise they would be stuck.
  const hit = (x, z) => world.blocked(x, z, R) || blockedByNpc(x, z, R);
  const walkable = (x, z) => (!hit(x, z) || hit(p.pos.x, p.pos.z)) && world.heightAt(x, z) > world.WATER_Y - 0.5;

  const cam = new THREE.Vector3(), aim = new THREE.Vector3(), want = new THREE.Vector3();
  let snap = true;   // the third-person camera jumps (instead of gliding) after a teleport
  p.place = (x, z, yaw = p.yaw) => { p.pos.set(x, world.heightAt(x, z), z); p.yaw = yaw; p.bodyYaw = yaw + Math.PI; p.vy = 0; p.grounded = true; snap = true; };
  // third person on/off; `avatar` = { root, hands, height, … } from chars/rig.js (needed the first time)
  p.setView = (third, avatar) => {
    if (avatar && !p.avatar) { p.avatar = avatar; scene.add(avatar.root); }
    p.third = third && !!p.avatar;
    if (p.avatar) p.avatar.root.visible = p.third;
    if (p.third) { p.avatar.hands[0].add(hand); hand.position.set(0, -0.06, 0.08); hand.rotation.set(0, 0, 0); }
    else { camera.add(hand); hand.position.set(0.35, -0.38, -0.7); }
    p.pitch = Math.max(p.third ? -1.0 : -1.3, Math.min(p.third ? 0.5 : 1.3, p.pitch));
    snap = true;
  };
  p.carry = mesh => { hand.clear(); p.carrying = mesh ? mesh.name || 'ting' : null; if (mesh) hand.add(mesh); };

  p.update = dt => {
    const k = input.keys, pos = p.pos;
    p.yaw -= input.look.dx * 0.0022;
    p.pitch = Math.max(p.third ? -1.0 : -1.3, Math.min(p.third ? 0.5 : 1.3, p.pitch - input.look.dy * 0.0022));
    input.look.dx = input.look.dy = 0;

    let moving = false;
    if (!p.frozen) {
      const locked = input.locked;
      const turn = (k.ArrowLeft || (!locked && k.KeyA) ? 1 : 0) - (k.ArrowRight || (!locked && k.KeyD) ? 1 : 0);
      const fwd = (k.ArrowUp || k.KeyW ? 1 : 0) - (k.ArrowDown || k.KeyS ? 1 : 0);
      const strafe = locked ? (k.KeyD ? 1 : 0) - (k.KeyA ? 1 : 0) : 0;
      const m = input.move;
      p.yaw += (turn - m.x * 0.85) * TURN * dt;
      const ahead = fwd || m.y;
      let speed = (k.ShiftLeft || k.ShiftRight || m.run) ? RUN : WALK;
      if (!fwd && m.y && !m.run) speed *= Math.min(1, Math.max(0.4, Math.abs(m.y) / 0.8));   // a gentle push walks slowly
      let mx = -Math.sin(p.yaw) * ahead + Math.cos(p.yaw) * strafe;
      let mz = -Math.cos(p.yaw) * ahead - Math.sin(p.yaw) * strafe;
      const len = Math.hypot(mx, mz);
      if (len > 0) {
        mx /= len; mz /= len; moving = true;
        const dx = mx * speed * dt, dz = mz * speed * dt;
        if (walkable(pos.x + dx, pos.z)) pos.x += dx;
        if (walkable(pos.x, pos.z + dz)) pos.z += dz;
        p.bob += dt * speed * 2.1;
        if (p.third) { const d = Math.atan2(mx, mz) - p.bodyYaw; p.bodyYaw += Math.atan2(Math.sin(d), Math.cos(d)) * Math.min(1, dt * 10); }
      }
      p.speed = moving ? speed : 0;
      if (k.Space && p.grounded) { p.vy = JUMP; p.grounded = false; }
    }
    const ground = world.heightAt(pos.x, pos.z);
    if (!p.grounded) {
      p.vy -= GRAVITY * dt; pos.y += p.vy * dt;
      if (pos.y <= ground) { pos.y = ground; p.grounded = true; p.vy = 0; }
    } else pos.y += (ground - pos.y) * Math.min(1, dt * 18);
    if (!moving) p.bob *= 0.9;

    p.t += dt;
    if (p.third) return thirdPerson(dt, moving);
    camera.position.set(pos.x, pos.y + EYE + Math.sin(p.bob) * 0.04, pos.z);
    camera.rotation.set(p.pitch, p.yaw, 0);
    hand.position.y = -0.38 + Math.sin(p.bob * 0.5) * 0.015;
  };

  function thirdPerson(dt, moving) {
    const a = p.avatar, pos = p.pos;
    a.root.position.copy(pos); a.root.rotation.y = p.bodyYaw;
    animate(a, dt, p.t, { moving, speed: (p.speed || WALK) / WALK * 1.2 });
    aim.set(pos.x, pos.y + a.height * 0.88, pos.z);
    const cp = Math.cos(p.pitch), sp = Math.sin(p.pitch);
    const dx = Math.sin(p.yaw) * cp, dz = Math.cos(p.yaw) * cp;
    // walk out from the head towards the wanted spot; stop before anything solid
    let d = 0;
    while (d < p.dist) { const n = d + 0.2; if (world.blocked(aim.x + dx * n, aim.z + dz * n, 0.18)) break; d = n; }
    want.set(aim.x + dx * d, aim.y - sp * d + 0.3, aim.z + dz * d);
    want.y = Math.max(want.y, world.heightAt(want.x, want.z) + 0.3);
    if (p.ceiling) want.y = Math.min(want.y, pos.y + p.ceiling - 0.3);
    if (snap || d < p.dist - 0.01) cam.copy(want); else cam.lerp(want, Math.min(1, dt * 12));
    snap = false;
    camera.position.copy(cam); camera.lookAt(aim);
    a.root.visible = cam.distanceTo(aim) > 0.6;          // never look out from inside the head
  }
  return p;
}
