import * as THREE from 'three';
import { buildWorld, WATER_Y } from './world.js';
import { ROSTER, createCharacter, animate } from './characters.js';
import { Gallery } from './gallery.js';

const $ = id => document.getElementById(id);

// ---------------------------------------------------------------------------
// Renderer & scene
// ---------------------------------------------------------------------------
const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 0.6;
document.body.prepend(renderer.domElement);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(70, innerWidth / innerHeight, 0.1, 6000);
camera.rotation.order = 'YXZ';

const world = buildWorld(renderer, scene);
const { heightAt } = world;

// ---------------------------------------------------------------------------
// Characters in the world
// ---------------------------------------------------------------------------
// [id, x, z, facing (null = face the fire)]
const PLACEMENT = [
  ['knight', 4.5, 3.0], ['mage', -3.8, 4.4], ['ranger', -6.5, -1.2], ['dwarf', 6.2, -2.2],
  ['cleric', -1.8, -5.6], ['merchant', 10.8, 8.4, -0.7 + Math.PI / 2], ['rogue', -12.5, -9.5],
  ['goblin', -8, 9], ['orc', 13, -4], ['troll', 18, 12], ['skeleton', -16, 6],
  ['wolf', 7, 15], ['slime', -4, 12],
];
const npcs = PLACEMENT.map(([id, x, z, face]) => {
  const c = createCharacter(id);
  c.root.position.set(x, heightAt(x, z), z);
  c.root.rotation.y = face ?? Math.atan2(-x, -z);
  scene.add(c.root);
  return { c, home: new THREE.Vector2(x, z), target: null, wait: 1 + Math.random() * 3, greetT: 0, bubble: null };
});

// ---------------------------------------------------------------------------
// Player
// ---------------------------------------------------------------------------
const EYE = 1.7, R = 0.35, WALK = 4.2, RUN = 8.5, TURN = 2.2, GRAVITY = 22, JUMP = 7.5;
const player = { pos: new THREE.Vector3(0, 0, 13), yaw: 0, pitch: -0.05, vy: 0, grounded: true, bob: 0 };
player.pos.y = heightAt(player.pos.x, player.pos.z);

const npcBlocks = (x, z, self) => npcs.some(n => n !== self && Math.hypot(n.c.root.position.x - x, n.c.root.position.z - z) < n.c.radius + R);
const walkable = (x, z, self, r = R) => !world.blocked(x, z, r) && !npcBlocks(x, z, self) && heightAt(x, z) > WATER_Y - 0.6;

const keys = {};
let locked = false;
const gallery = new Gallery(renderer, world.env, {
  root: $('gallery'), name: $('g-name'), title: $('g-title'), desc: $('g-desc'), says: $('g-says'),
  count: $('g-count'), chips: $('g-chips'), prev: $('g-prev'), next: $('g-next'), hi: $('g-hi'),
});

addEventListener('keydown', e => {
  if (e.code.startsWith('Arrow') || e.code === 'Space') e.preventDefault();
  if (gallery.isOpen) {
    if (e.code === 'ArrowLeft' || e.code === 'KeyA') gallery.show(gallery.index - 1);
    if (e.code === 'ArrowRight' || e.code === 'KeyD') gallery.show(gallery.index + 1);
    if (e.code === 'KeyE' || e.code === 'Space' || e.code === 'Enter') gallery.greet();
    if (e.code === 'KeyG' || e.code === 'Escape') gallery.close();
    return;
  }
  keys[e.code] = true;
  if (e.code === 'KeyE' && !e.repeat) interact();
  if (e.code === 'KeyG' && !e.repeat) { document.exitPointerLock?.(); for (const k in keys) keys[k] = false; gallery.open(nearestIndex()); }
});
addEventListener('keyup', e => { keys[e.code] = false; });
addEventListener('blur', () => { for (const k in keys) keys[k] = false; });

renderer.domElement.addEventListener('click', () => { if (!gallery.isOpen && !locked) renderer.domElement.requestPointerLock(); });
document.addEventListener('pointerlockchange', () => {
  locked = document.pointerLockElement === renderer.domElement;
  document.body.classList.toggle('locked', locked);
});
addEventListener('mousemove', e => {
  if (!locked) return;
  player.yaw -= e.movementX * 0.0022;
  player.pitch = Math.max(-1.3, Math.min(1.3, player.pitch - e.movementY * 0.0022));
});
$('gallery-btn').onclick = () => gallery.open(nearestIndex());
$('g-close').onclick = () => gallery.close();

function updatePlayer(dt) {
  const p = player.pos;
  const turn = (keys.ArrowLeft || (!locked && keys.KeyA) ? 1 : 0) - (keys.ArrowRight || (!locked && keys.KeyD) ? 1 : 0);
  const fwd = (keys.ArrowUp || keys.KeyW ? 1 : 0) - (keys.ArrowDown || keys.KeyS ? 1 : 0);
  const strafe = locked ? (keys.KeyD ? 1 : 0) - (keys.KeyA ? 1 : 0) : 0;
  player.yaw += turn * TURN * dt;
  const speed = (keys.ShiftLeft || keys.ShiftRight) ? RUN : WALK;
  let mx = -Math.sin(player.yaw) * fwd + Math.cos(player.yaw) * strafe;
  let mz = -Math.cos(player.yaw) * fwd - Math.sin(player.yaw) * strafe;
  const len = Math.hypot(mx, mz);
  if (len > 0) { mx /= len; mz /= len; }
  const dx = mx * speed * dt, dz = mz * speed * dt;
  if (walkable(p.x + dx, p.z)) p.x += dx;
  if (walkable(p.x, p.z + dz)) p.z += dz;

  const ground = heightAt(p.x, p.z);
  if (keys.Space && player.grounded) { player.vy = JUMP; player.grounded = false; }
  if (!player.grounded) {
    player.vy -= GRAVITY * dt; p.y += player.vy * dt;
    if (p.y <= ground) { p.y = ground; player.grounded = true; player.vy = 0; }
  } else {
    p.y += (ground - p.y) * Math.min(1, dt * 18);
  }
  player.bob = len && player.grounded ? player.bob + dt * speed * 2.1 : player.bob * 0.9;

  camera.position.set(p.x, p.y + EYE + Math.sin(player.bob) * 0.045, p.z);
  camera.rotation.set(player.pitch, player.yaw, 0);
}

// ---------------------------------------------------------------------------
// NPC behaviour
// ---------------------------------------------------------------------------
const angleTo = (from, x, z) => Math.atan2(x - from.x, z - from.z);
const turnTowards = (obj, target, k, dt) => {
  const d = Math.atan2(Math.sin(target - obj.rotation.y), Math.cos(target - obj.rotation.y));
  obj.rotation.y += d * Math.min(1, k * dt);
};

function updateNPCs(dt, t) {
  for (const n of npcs) {
    const c = n.c, pos = c.root.position, def = c.def;
    const toPlayer = Math.hypot(player.pos.x - pos.x, player.pos.z - pos.z);
    let moving = false;
    n.greetT = Math.max(0, n.greetT - dt);

    if (n.greetT > 0 || toPlayer < 3.5) {
      turnTowards(c.root, angleTo(pos, player.pos.x, player.pos.z), 6, dt);
    } else if (def.wander) {
      if (!n.target) {
        n.wait -= dt;
        if (n.wait <= 0) {
          const a = Math.random() * Math.PI * 2, r = Math.random() * def.wander;
          const tx = n.home.x + Math.cos(a) * r, tz = n.home.y + Math.sin(a) * r;
          if (walkable(tx, tz, n, c.radius)) n.target = new THREE.Vector2(tx, tz);
        }
      } else {
        const dx = n.target.x - pos.x, dz = n.target.y - pos.z, d = Math.hypot(dx, dz);
        if (d < 0.3) { n.target = null; n.wait = 2 + Math.random() * 5; }
        else {
          const step = Math.min(d, def.speed * dt);
          const nx = pos.x + dx / d * step, nz = pos.z + dz / d * step;
          if (walkable(nx, nz, n, c.radius) && Math.hypot(player.pos.x - nx, player.pos.z - nz) > c.radius + R) {
            pos.x = nx; pos.z = nz; moving = true;
            turnTowards(c.root, Math.atan2(dx, dz), 5, dt);
          } else { n.target = null; n.wait = 1; }
        }
      }
    }
    pos.y += (heightAt(pos.x, pos.z) - pos.y) * Math.min(1, dt * 12);
    animate(c, dt, t, { moving, speed: def.speed ?? 1, greeting: n.greetT > 0 });
  }
}

// ---------------------------------------------------------------------------
// Interaction & speech bubbles
// ---------------------------------------------------------------------------
function focusNPC() {
  const fx = -Math.sin(player.yaw), fz = -Math.cos(player.yaw);
  let best = null, bestScore = Infinity;
  for (const n of npcs) {
    const dx = n.c.root.position.x - player.pos.x, dz = n.c.root.position.z - player.pos.z;
    const d = Math.hypot(dx, dz);
    if (d > 3.5 + n.c.radius) continue;
    const dot = (dx * fx + dz * fz) / (d || 1);
    if (dot < 0.4) continue;
    const score = d - dot * 2;
    if (score < bestScore) { best = n; bestScore = score; }
  }
  return best;
}
function nearestIndex() {
  const f = focusNPC();
  return f ? ROSTER.findIndex(d => d.id === f.c.def.id) : 0;
}

function interact() {
  const n = focusNPC();
  if (!n) return;
  n.greetT = 2.8;
  if (!n.bubble) {
    n.bubble = document.createElement('div'); n.bubble.className = 'bubble';
    document.body.appendChild(n.bubble);
  }
  n.bubble.textContent = n.c.def.hi;
}

const v = new THREE.Vector3();
function updateUI() {
  for (const n of npcs) {
    if (!n.bubble) continue;
    const show = n.greetT > 0;
    n.bubble.style.opacity = show ? Math.min(1, n.greetT * 3) : 0;
    if (!show) continue;
    v.copy(n.c.root.position); v.y += n.c.height + 0.35;
    v.project(camera);
    if (v.z > 1) { n.bubble.style.opacity = 0; continue; }
    n.bubble.style.transform = `translate(-50%, -100%) translate(${(v.x + 1) / 2 * innerWidth}px, ${(1 - v.y) / 2 * innerHeight}px)`;
  }
  const f = focusNPC();
  $('prompt').hidden = !f || gallery.isOpen;
  if (f) $('prompt-text').textContent = `Say hi to ${f.c.def.name} (${f.c.def.title})`;
}

// ---------------------------------------------------------------------------
// Loop
// ---------------------------------------------------------------------------
const clock = new THREE.Clock();
let fpsAcc = 0, fpsFrames = 0;
function loop() {
  const dt = Math.min(clock.getDelta(), 0.05), t = clock.elapsedTime;
  if (gallery.isOpen) {
    gallery.update(dt, t);
    gallery.render();
  } else {
    updatePlayer(dt);
    updateNPCs(dt, t);
    world.followShadow(player.pos);
    world.update(dt, t);
    renderer.render(scene, camera);
  }
  updateUI();
  fpsAcc += dt; fpsFrames++;
  if (fpsAcc > 0.5) { $('fps').textContent = Math.round(fpsFrames / fpsAcc) + ' fps'; fpsAcc = 0; fpsFrames = 0; }
  requestAnimationFrame(loop);
}
loop();
$('loading').remove();

addEventListener('resize', () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
});

// Handy for debugging in the console
window.__p3 = { player, camera, scene, npcs, gallery, renderer, world,
  snap(cam = camera, sc = scene) { renderer.render(sc, cam); return renderer.domElement.toDataURL('image/jpeg', 0.85); } };
