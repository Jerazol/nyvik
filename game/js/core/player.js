// First-person controller: walking, running, jumping, terrain following, collision,
// and a «carried item» shown in the lower right of the view.
import * as THREE from 'three';

const EYE = 1.65, R = 0.35, WALK = 4.2, RUN = 8, TURN = 2.2, GRAVITY = 22, JUMP = 7;

export function createPlayer({ camera, scene, world, input, blockedByNpc }) {
  const p = {
    pos: new THREE.Vector3(0, 0, 0), yaw: 0, pitch: 0, vy: 0, grounded: true, bob: 0,
    frozen: false, carrying: null,
  };
  camera.rotation.order = 'YXZ';
  scene.add(camera);
  const hand = new THREE.Group(); hand.position.set(0.35, -0.38, -0.7); camera.add(hand);

  // If the player already overlaps someone or something (a person was placed on top of them, or a
  // scene moved them), any step is allowed until they are free again – otherwise they would be stuck.
  const hit = (x, z) => world.blocked(x, z, R) || blockedByNpc(x, z, R);
  const walkable = (x, z) => (!hit(x, z) || hit(p.pos.x, p.pos.z)) && world.heightAt(x, z) > world.WATER_Y - 0.5;

  p.place = (x, z, yaw = p.yaw) => { p.pos.set(x, world.heightAt(x, z), z); p.yaw = yaw; p.vy = 0; p.grounded = true; };
  p.carry = mesh => { hand.clear(); p.carrying = mesh ? mesh.name || 'ting' : null; if (mesh) hand.add(mesh); };

  p.update = dt => {
    const k = input.keys, pos = p.pos;
    p.yaw -= input.look.dx * 0.0022;
    p.pitch = Math.max(-1.3, Math.min(1.3, p.pitch - input.look.dy * 0.0022));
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
      }
      if (k.Space && p.grounded) { p.vy = JUMP; p.grounded = false; }
    }
    const ground = world.heightAt(pos.x, pos.z);
    if (!p.grounded) {
      p.vy -= GRAVITY * dt; pos.y += p.vy * dt;
      if (pos.y <= ground) { pos.y = ground; p.grounded = true; p.vy = 0; }
    } else pos.y += (ground - pos.y) * Math.min(1, dt * 18);
    if (!moving) p.bob *= 0.9;

    camera.position.set(pos.x, pos.y + EYE + Math.sin(p.bob) * 0.04, pos.z);
    camera.rotation.set(p.pitch, p.yaw, 0);
    hand.position.y = -0.38 + Math.sin(p.bob * 0.5) * 0.015;
  };
  return p;
}
