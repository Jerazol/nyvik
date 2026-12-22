// Prototype 5: one walkaround, five graphics styles. ?stil=<id> picks the style; only that style's
// module (and what it needs) is loaded. Keys 1–5 switch style by reloading the page.
import * as THREE from 'three';
import { buildTerrain } from './terrain.js';
import { buildWorld } from './world.js';
import { buildPerson, animate } from './rig.js';
import { LOOKS, PLAYER_LOOK, PEOPLE, LINES, PLACES } from './cast.js';

export const STYLES = [
  { id: 'forfinet', name: 'Forfinet', info: 'Dagens stil, med mer detaljer: laftede hus, ansikter med øyne og munn, hender, gress og bølger.' },
  { id: 'anime', name: 'Anime', info: 'Halvrealistisk anime: celle-skygge, konturlinjer, store øyne, sterke farger og malt himmel.' },
  { id: 'realistisk', name: 'Realistisk', info: 'Realistiske proporsjoner, formede ansikter, fysisk lys og materialer, trær med nåler og blader.' },
  { id: 'akvarell', name: 'Akvarell', info: 'Som en tegnet bildebok: akvarellfilter med papirstruktur og blekkede kanter.' },
  { id: 'lavpoly', name: 'Lavpoly pastell', info: 'Flate flater og pastellfarger. Svært lett å kjøre – laget for svake skole-PC-er.' },
];
const QUALITY = {
  lav:  { label: 'Lav',  pixelRatio: 1, antialias: false, shadows: false, shadowSize: 1024, terrainSeg: 110, trees: 220, rocks: 60, grass: 2500, post: false, pointLights: false, far: 320 },
  hoy:  { label: 'Høy',  pixelRatio: 1.5, antialias: true, shadows: true, shadowSize: 2048, terrainSeg: 180, trees: 520, rocks: 150, grass: 16000, post: true, pointLights: true, far: 520 },
};
const params = new URLSearchParams(location.search);
const styleId = STYLES.some(s => s.id === params.get('stil')) ? params.get('stil') : (localStorage.getItem('nyvik-p5-stil') || 'forfinet');
localStorage.setItem('nyvik-p5-stil', styleId);
const qId = params.get('kvalitet') || localStorage.getItem('nyvik-p5-kvalitet') || guessQuality();
const Q = QUALITY[qId] ?? QUALITY.lav;

function guessQuality() {
  const cores = navigator.hardwareConcurrency || 4, mobile = /Android|iPhone|iPad/i.test(navigator.userAgent);
  let gpu = '';
  try { const gl = document.createElement('canvas').getContext('webgl'); const e = gl.getExtension('WEBGL_debug_renderer_info'); gpu = e ? gl.getParameter(e.UNMASKED_RENDERER_WEBGL) : ''; } catch { /* ignore */ }
  if (mobile || cores <= 4 || /intel.*(hd|uhd)|swiftshader|llvmpipe|mali|adreno/i.test(gpu)) return 'lav';
  return 'hoy';
}

const $ = id => document.getElementById(id);
const loading = $('loading');

async function start() {
  // --- UI: style bar ---
  const bar = $('styles');
  STYLES.forEach((s, i) => {
    const a = document.createElement('a');
    a.href = `?stil=${s.id}`; a.innerHTML = `<b>${i + 1}</b> ${s.name}`;
    if (s.id === styleId) a.className = 'on';
    bar.appendChild(a);
  });
  const st = STYLES.find(s => s.id === styleId);
  $('info').textContent = st.info;
  $('q').textContent = `Grafikk: ${Q.label}`;
  $('q').onclick = () => { localStorage.setItem('nyvik-p5-kvalitet', qId === 'hoy' ? 'lav' : 'hoy'); location.reload(); };

  loading.textContent = `Laster ${st.name} …`;
  const S = (await import(`./stiler/${styleId}.js`)).default;

  const renderer = new THREE.WebGLRenderer({ antialias: Q.antialias && !S.noAA, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(Q.pixelRatio, devicePixelRatio || 1));
  renderer.setSize(innerWidth, innerHeight);
  renderer.shadowMap.enabled = Q.shadows;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.info.autoReset = false;                     // count every pass, also with post-processing
  document.body.prepend(renderer.domElement);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, innerWidth / innerHeight, 0.05, Q.far);

  const world = buildTerrain(scene, S, Q);
  const village = buildWorld(scene, world, S, Q);
  const env = await S.setup({ renderer, scene, camera, Q, world });

  // --- people ---
  const npcs = [];
  for (const id of Object.keys(LOOKS)) {
    const c = buildPerson(LOOKS[id], S.body, { shadows: Q.shadows });
    scene.add(c.root);
    const n = { id, c, ...PEOPLE[id], place: PLACES[id], mode: 'idle', target: null, loopI: 0, mood: null, face: 0, near: false, talkT: 0 };
    let x, z;
    if (n.place.at) [x, z] = n.place.at;
    else if (n.place.forge) {
      const f = village.forge, rot = Math.atan2(-f.x, -f.z);
      x = f.x + 0.6 * Math.cos(rot) + 0.9 * Math.sin(rot); z = f.z - 0.6 * Math.sin(rot) + 0.9 * Math.cos(rot);
      n.face = rot + Math.PI; n.mood = 'smi';
      // hammer in the right hand
      const hm = new THREE.Group();
      const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.016, 0.32, 8), S.mat('log')); handle.position.y = -0.12; hm.add(handle);
      const headM = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, 0.14), S.mat('iron')); headM.position.set(0, -0.28, 0.02); hm.add(headM);
      hm.rotation.x = Math.PI / 2; hm.position.set(0, -0.06, 0.02);
      c.hands[1].add(hm);
      S.decorate?.(handle, 'person'); S.decorate?.(headM, 'person');
    } else if (n.place.loop) [x, z] = n.place.loop[0];
    else { [x, z] = [-6, 3]; }
    c.root.position.set(x, world.heightAt(x, z), z);
    npcs.push(n);
  }
  const byId = Object.fromEntries(npcs.map(n => [n.id, n]));
  byId.ingrid.face = Math.atan2(byId.tor.c.root.position.x - byId.ingrid.c.root.position.x, byId.tor.c.root.position.z - byId.ingrid.c.root.position.z);
  byId.tor.face = byId.ingrid.face + Math.PI;
  for (const n of npcs) n.c.root.rotation.y = n.face;

  const me = buildPerson(PLAYER_LOOK, S.body, { shadows: Q.shadows });
  scene.add(me.root);
  const player = { pos: new THREE.Vector3(2, 0, 12), yaw: Math.PI, bodyYaw: Math.PI, pitch: -0.12, dist: 4.2, first: false, vy: 0 };
  player.pos.y = world.heightAt(player.pos.x, player.pos.z);

  // --- input ---
  const keys = {};
  const look = { dx: 0, dy: 0 };
  let locked = false, drag = null, portrait = null;
  const canvas = renderer.domElement;
  addEventListener('keydown', e => {
    keys[e.code] = true;
    if (e.repeat) return;
    const n = +e.key;
    if (n >= 1 && n <= STYLES.length) location.search = `?stil=${STYLES[n - 1].id}`;
    if (e.code === 'KeyV') { player.first = !player.first; me.root.visible = !player.first; }
    if (e.code === 'KeyC') togglePortrait();
    if (e.code === 'Escape' && portrait) togglePortrait(true);
    if (e.code === 'KeyE') talk();
    if (e.code === 'KeyH') document.body.classList.toggle('nohud');
  });
  addEventListener('keyup', e => { keys[e.code] = false; });
  addEventListener('blur', () => { for (const k in keys) keys[k] = false; });
  canvas.addEventListener('click', () => { if (!locked && !matchMedia('(pointer: coarse)').matches) canvas.requestPointerLock?.(); });
  document.addEventListener('pointerlockchange', () => { locked = document.pointerLockElement === canvas; });
  addEventListener('mousemove', e => { if (locked) { look.dx += e.movementX; look.dy += e.movementY; } });
  addEventListener('wheel', e => { player.dist = Math.max(1.6, Math.min(9, player.dist * (1 + Math.sign(e.deltaY) * 0.1))); }, { passive: true });
  // touch: left half = move stick, right half = look
  const stick = { id: null, x0: 0, y0: 0, x: 0, y: 0 };
  canvas.addEventListener('touchstart', e => {
    for (const t of e.changedTouches) {
      if (t.clientX < innerWidth / 2 && stick.id === null) Object.assign(stick, { id: t.identifier, x0: t.clientX, y0: t.clientY, x: 0, y: 0 });
      else if (!drag) drag = { id: t.identifier, x: t.clientX, y: t.clientY };
    }
  }, { passive: true });
  canvas.addEventListener('touchmove', e => {
    for (const t of e.changedTouches) {
      if (t.identifier === stick.id) { stick.x = Math.max(-1, Math.min(1, (t.clientX - stick.x0) / 50)); stick.y = Math.max(-1, Math.min(1, (t.clientY - stick.y0) / 50)); }
      else if (drag && t.identifier === drag.id) { look.dx += (t.clientX - drag.x) * 1.6; look.dy += (t.clientY - drag.y) * 1.6; drag.x = t.clientX; drag.y = t.clientY; }
    }
  }, { passive: true });
  const endTouch = e => { for (const t of e.changedTouches) { if (t.identifier === stick.id) { stick.id = null; stick.x = stick.y = 0; } if (drag && t.identifier === drag.id) drag = null; } };
  canvas.addEventListener('touchend', endTouch); canvas.addEventListener('touchcancel', endTouch);
  $('btnC').onclick = () => togglePortrait(); $('btnE').onclick = () => talk(); $('btnV').onclick = () => { player.first = !player.first; me.root.visible = !player.first; };

  // --- talking and portraits ---
  const tag = $('tag'), bubble = $('bubble');
  let bubbleT = 0, bubbleN = null;
  function nearest(max) {
    let best = null, bd = max;
    for (const n of npcs) { const d = n.c.root.position.distanceTo(player.pos); if (d < bd) { bd = d; best = n; } }
    return best;
  }
  function talk() {
    const n = portrait ?? nearest(3.5);
    if (!n) return;
    const l = LINES[n.id];
    bubble.innerHTML = `<b>${n.name}</b>${l[Math.floor(Math.random() * l.length)]}`;
    bubble.style.display = 'block'; bubbleT = 4; bubbleN = n; n.talkT = 2.5;
  }
  function togglePortrait(off) {
    if (portrait && (off || npcs.indexOf(portrait) === npcs.length - 1)) { portrait = null; $('btnC').classList.remove('on'); return; }
    if (off) return;
    // the first time: the nearest person; then the next in the list
    portrait = portrait ? npcs[npcs.indexOf(portrait) + 1] : (nearest(1e9));
    $('btnC').classList.add('on');
  }

  // --- loop ---
  const clock = new THREE.Clock();
  const fpsEl = $('fps'); let fpsAcc = 0, fpsN = 0;
  const camTarget = new THREE.Vector3(), camPos = new THREE.Vector3(), tmp = new THREE.Vector3();
  const RUN = 7, WALK = 3.6;
  addEventListener('resize', () => {
    camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix();
    renderer.setSize(innerWidth, innerHeight); env.resize?.(innerWidth, innerHeight);
  });
  loading.remove();

  function frame() {
    const dt = Math.min(0.05, clock.getDelta()), t = clock.elapsedTime;
    renderer.info.reset();
    // player
    player.yaw -= look.dx * 0.0025; player.pitch = Math.max(-1.2, Math.min(0.9, player.pitch - look.dy * 0.0025));
    look.dx = look.dy = 0;
    let fwd = (keys.KeyW || keys.ArrowUp ? 1 : 0) - (keys.KeyS || keys.ArrowDown ? 1 : 0) - stick.y;
    let side = (keys.KeyD ? 1 : 0) - (keys.KeyA ? 1 : 0) + stick.x;
    if (!locked) { player.yaw += ((keys.ArrowLeft ? 1 : 0) - (keys.ArrowRight ? 1 : 0)) * 2.2 * dt; }
    else side += (keys.ArrowRight ? 1 : 0) - (keys.ArrowLeft ? 1 : 0);
    if (portrait) fwd = side = 0;
    const len = Math.hypot(fwd, side);
    let moving = false;
    if (len > 0.1) {
      const sp = (keys.ShiftLeft || keys.ShiftRight || len > 1.4 ? RUN : WALK) * Math.min(1, len);
      const fx = -Math.sin(player.yaw), fz = -Math.cos(player.yaw), rx = Math.cos(player.yaw), rz = -Math.sin(player.yaw);
      const mx = (fx * fwd + rx * side) / len, mz = (fz * fwd + rz * side) / len;
      const nx = player.pos.x + mx * sp * dt, nz = player.pos.z + mz * sp * dt;
      const ok = (x, z) => !world.blocked(x, z, 0.32) && world.heightAt(x, z) > world.WATER_Y - 0.3 && !npcs.some(n => Math.hypot(n.c.root.position.x - x, n.c.root.position.z - z) < 0.6);
      if (ok(nx, player.pos.z)) player.pos.x = nx;
      if (ok(player.pos.x, nz)) player.pos.z = nz;
      player.bodyYaw = player.bodyYaw + Math.atan2(Math.sin(Math.atan2(mx, mz) - player.bodyYaw), Math.cos(Math.atan2(mx, mz) - player.bodyYaw)) * Math.min(1, dt * 10);
      moving = true;
    }
    const gy = world.heightAt(player.pos.x, player.pos.z);
    if (keys.Space && player.pos.y <= gy + 0.01) player.vy = 6;
    player.vy -= 20 * dt; player.pos.y += player.vy * dt;
    if (player.pos.y < gy) { player.pos.y = gy; player.vy = 0; }
    me.root.position.copy(player.pos); me.root.rotation.y = player.bodyYaw;
    animate(me, dt, t, { moving, speed: (keys.ShiftLeft || keys.ShiftRight) ? 1.6 : 1 });

    // people
    for (const n of npcs) {
      const p = n.c.root.position, d = p.distanceTo(player.pos);
      n.near = d < 3.5 || portrait === n;
      let target = null, speed = 1.4;
      if (n.place.loop && !n.near) {
        const [tx, tz] = n.place.loop[n.loopI];
        if (Math.hypot(tx - p.x, tz - p.z) < 0.4) n.loopI = (n.loopI + 1) % n.place.loop.length;
        target = n.place.loop[n.loopI];
      }
      if (n.place.follow && !n.near) {
        const o = byId[n.place.follow].c.root, back = 1.4;
        const tx = o.position.x - Math.sin(o.rotation.y) * back + Math.cos(o.rotation.y) * 0.7, tz = o.position.z - Math.cos(o.rotation.y) * back - Math.sin(o.rotation.y) * 0.7;
        if (Math.hypot(tx - p.x, tz - p.z) > 0.6) { target = [tx, tz]; speed = 2.1; }
      }
      let walking = false;
      if (target) {
        const dx = target[0] - p.x, dz = target[1] - p.z, dl = Math.hypot(dx, dz);
        if (dl > 0.05) {
          p.x += dx / dl * speed * dt; p.z += dz / dl * speed * dt; walking = true;
          n.face = Math.atan2(dx, dz);
        }
      }
      p.y = world.heightAt(p.x, p.z);
      const want = n.near ? Math.atan2(player.pos.x - p.x, player.pos.z - p.z) : n.face;
      const r = n.c.root.rotation;
      if (!(n.near && n.place.forge)) r.y += Math.atan2(Math.sin(want - r.y), Math.cos(want - r.y)) * Math.min(1, dt * 5);
      // the head follows the player (or the camera in portrait mode)
      let lookYaw;
      if (n.near) {
        const src = portrait === n ? camera.position : player.pos;
        const a = Math.atan2(src.x - p.x, src.z - p.z) - r.y;
        lookYaw = Math.max(-1, Math.min(1, Math.atan2(Math.sin(a), Math.cos(a))));
      }
      n.c.lookYaw = lookYaw;
      n.talkT = Math.max(0, n.talkT - dt);
      const pratAuto = (n.id === 'ingrid' || n.id === 'tor') && !n.near && Math.sin(t * 0.5 + (n.id === 'tor' ? Math.PI : 0)) > 0;
      const mood = n.place.forge && !n.near ? 'smi' : (n.talkT > 0 || pratAuto) ? 'prat' : null;
      animate(n.c, dt, t, { moving: walking, speed: speed / 1.4, mood, greet: n.near && d > 2.2 && !portrait });
    }

    // camera
    if (portrait) {
      const h = portrait.c.head; h.getWorldPosition(camTarget);
      const r = portrait.c.root.rotation.y + 0.35;
      tmp.set(camTarget.x + Math.sin(r) * 0.95, camTarget.y + 0.02, camTarget.z + Math.cos(r) * 0.95);
      camPos.lerp(tmp, Math.min(1, dt * 4));
      camera.position.copy(camPos); camera.lookAt(camTarget);
    } else if (player.first) {
      camera.position.set(player.pos.x, player.pos.y + 1.5, player.pos.z);
      camera.rotation.set(player.pitch, player.yaw, 0, 'YXZ');
      camPos.copy(camera.position);
    } else {
      camTarget.set(player.pos.x, player.pos.y + 1.45, player.pos.z);
      const cp = Math.cos(player.pitch), sp = Math.sin(player.pitch);
      tmp.set(camTarget.x + Math.sin(player.yaw) * cp * player.dist, camTarget.y - sp * player.dist + 0.3, camTarget.z + Math.cos(player.yaw) * cp * player.dist);
      const gy2 = world.heightAt(tmp.x, tmp.z) + 0.35; if (tmp.y < gy2) tmp.y = gy2;
      camPos.lerp(tmp, Math.min(1, dt * 12));
      camera.position.copy(camPos); camera.lookAt(camTarget);
    }

    // name tag above the nearest person
    const nn = portrait ? null : nearest(3.5);
    if (nn) {
      nn.c.head.getWorldPosition(tmp); tmp.y += 0.38; tmp.project(camera);
      tag.style.display = tmp.z < 1 ? 'block' : 'none';
      tag.style.left = `${(tmp.x * 0.5 + 0.5) * innerWidth}px`; tag.style.top = `${(-tmp.y * 0.5 + 0.5) * innerHeight}px`;
      tag.innerHTML = `${nn.name} <small>${nn.title}</small><span>E – snakk</span>`;
    } else tag.style.display = 'none';
    if (bubbleT > 0) {
      bubbleT -= dt;
      if (bubbleT <= 0 || (bubbleN && bubbleN.c.root.position.distanceTo(player.pos) > 6 && portrait !== bubbleN)) { bubble.style.display = 'none'; bubbleT = 0; }
    }

    village.update(t);
    env.update?.(dt, t, player.pos);
    env.render ? env.render(dt, t) : renderer.render(scene, camera);
    fpsAcc += dt; fpsN++;
    if (fpsAcc > 0.5) { fpsEl.textContent = `${Math.round(fpsN / fpsAcc)} fps · ${renderer.info.render.calls} kall`; fpsAcc = 0; fpsN = 0; }
    requestAnimationFrame(frame);
  }
  camPos.set(player.pos.x, player.pos.y + 3, player.pos.z + 5);
  window.__p5 = { scene, camera, renderer, player, npcs, S };
  requestAnimationFrame(frame);
}

start().catch(e => { console.error(e); loading.textContent = 'Feil: ' + e.message; });
