// The game engine: builds the world of one act step by step (with progress),
// wires up player, people, UI and quests, and runs the main loop.
// Everything act-specific (world, people, text, quests) is imported on demand.
import * as THREE from 'three';
import { PRESETS, DynamicResolution } from './core/quality.js';
import { saveState, clearSave, peekSave } from './core/save.js';
import { createInput } from './core/input.js';
import { createPlayer } from './core/player.js';
import { createUI } from './ui/ui.js';
import { buildTerrain } from './world/terrain.js';
import { buildNature } from './world/nature.js';
import { buildSky } from './world/sky.js';
import { addGlimpseStone, updateGlimpses } from './world/glimpses.js';
import { createCast } from './chars/cast.js';
import { buildPerson, animate } from './chars/rig.js';
import { createQuestManager } from './quests/manager.js';
import { ACTS, ACT_ORDER } from './acts.js';

const nextFrame = () => new Promise(r => requestAnimationFrame(() => r()));

export async function boot({ actId, state, quality, progress, checkLang }) {
  const act = ACTS[actId];
  if (act.locked) {          // the teacher lock (js/core/laas.js): a locked act does not start until the teacher opens it
    const laas = await import('./core/laas.js'); laas.applyUrl();
    if (laas.isLocked(act)) { progress(1, '🔒 ' + laas.LOCKED_TEXT); return new Promise(() => {}); }
  }
  const preset = PRESETS[quality];
  const step = async (f, text) => { progress(f, text); await nextFrame(); };

  // ---------------------------------------------------------------- renderer
  await step(0.1, 'Gjør klar grafikken …');
  const canvas = document.getElementById('c');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: preset.antialias, powerPreference: 'high-performance' });
  renderer.setSize(innerWidth, innerHeight);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.8;
  renderer.shadowMap.enabled = preset.shadows;
  renderer.shadowMap.type = preset.softShadows ? THREE.PCFSoftShadowMap : THREE.PCFShadowMap;
  const dynres = new DynamicResolution(renderer, preset.pixelRatio);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(70, innerWidth / innerHeight, 0.1, preset.far);
  const G = { THREE, scene, camera, renderer, state, preset, quality, act, glimpses: {}, rooms: {} };

  // ---------------------------------------------------------------- world
  await step(0.18, 'Former landskapet …');
  const [folk, codex] = await Promise.all([act.folk(), act.codex()]);
  const world = G.world = buildTerrain(scene, preset, { era: act.era, ponds: act.ponds });
  await step(0.32, { by: 'Bygger Nyvik sentrum …', leir: 'Slår opp leiren …' }[act.era] ?? 'Bygger Nyvik …');
  if (act.era === 'by') { const { buildTown } = await import('./world/town.js'); G.village = buildTown(scene, world, preset); }
  else if (act.era === 'leir') { const { buildCamp } = await import('./world/camp.js'); G.village = buildCamp(scene, world, preset); }
  else { const { buildVillage } = await import('./world/village.js'); G.village = buildVillage(scene, world, preset); }
  const village = G.village;
  G.roomHooks = [];      // addons and quests can react when a room is entered (e.g. refill a display case after a reload)
  if (act.addon) { await step(0.42, 'Reiser nye bygninger …'); (await act.addon()).build(G); }
  for (const [id, g] of Object.entries(act.glimpses)) if (!g.interior) addGlimpseStone(G, id, g.x, g.z);
  await step(0.5, 'Planter skogen …');
  buildNature(scene, world, preset);
  let grass = null;
  if (preset.grass > 0) {
    await step(0.58, 'Lar gresset gro …');
    const { buildGrass } = await import('./world/grass.js');
    grass = buildGrass(scene, world, preset);
  }
  await step(0.66, 'Tenner sola …');
  const sky = G.sky = await buildSky(scene, renderer, preset);
  if (state.day && state.day !== 'dag') sky.setTime(state.day, 0.01);
  const outdoor = scene.children.filter(o => !o.isLight);   // hidden while the player is inside a building

  // ---------------------------------------------------------------- people, player, UI
  await step(0.78, 'Vekker folket …');
  const input = G.input = createInput(canvas);
  let cast = null;
  const player = G.player = createPlayer({ camera, scene, world, input, animate, blockedByNpc: (x, z, r) => cast?.blockedByNpc(x, z, r) });
  cast = G.cast = createCast(scene, world, preset, folk);
  // First or third person (key V or the 🎥 button); the choice is remembered on this device.
  // The player's body is built the first time third person is used: the act's LOOKS.du, else one per era.
  const VIEW_KEY = 'nyvik-visning';
  const playerLook = () => folk.LOOKS?.du ?? {
    scale: (act.grade ?? 8) >= 10 ? 0.98 : 0.93, skin: 0xeec4a2, eyes: 0x6a5a3a, hair: 0x6a4428,
    ...(act.era === 'by' ? { top: 0x3a5a8a, hood: 0x3a5a8a, bottom: 0x2a3448, boots: 0xf0f0f0 }
      : { top: 0x6a7a4a, bottom: 0x5a4a38, belt: 0x3a2a1a, boots: 0x3a2818 }),
  };
  G.setView = third => {
    player.setView(third, third && !player.avatar ? buildPerson(playerLook()) : null);
    try { localStorage.setItem(VIEW_KEY, third ? 'tredje' : 'forste'); } catch { /* blocked */ }
    document.getElementById('viewlabel').textContent = third ? ' 3. person' : ' 1. person';
  };
  G.toggleView = () => G.setView(!player.third);
  document.getElementById('viewbtn').onclick = e => { e.currentTarget.blur(); G.toggleView(); };
  let savedView = null; try { savedView = localStorage.getItem(VIEW_KEY); } catch { /* blocked */ }
  G.setView(savedView === 'tredje');
  G.save = () => { state.player = { x: player.pos.x, z: player.pos.z, yaw: player.yaw }; saveState(state); };
  G.restart = () => { clearSave(act.id); location.href = `?akt=${act.id}&autostart=ny`; };
  // Back to the start page (index.html) – or to the plain act list on game.html if the pupil came from there.
  G.toStart = () => {
    if (!G.busy()) G.save();
    let home = null; try { home = localStorage.getItem('nyvik-startside'); } catch { /* blocked */ }
    location.href = home === 'aktliste' ? location.pathname : new URL('./', location.href).pathname;
  };
  G.gotoAct = id => { G.save(); location.href = `?akt=${id}&autostart=fortsett`; };
  G.peek = peekSave;
  const ui = G.ui = createUI({ input, state, save: () => G.save() });
  ui.setSpeakers(id => cast.info(id));
  ui.setCodex(codex.default);
  ui.score(state.score);
  document.title = `Nyvik – ${act.title}`;

  // ---------------------------------------------------------------- roles
  const ROLES = folk.ROLES ?? {};
  const refreshRoles = () => ui.roles(state.roles.map(id => ({ id, ...ROLES[id] })), state.activeRole, G.setRole);
  G.role = () => state.activeRole;
  G.roleName = () => ROLES[state.activeRole]?.name ?? 'ingen';
  G.addRole = (id, activate = false) => {
    if (!state.roles.includes(id)) { state.roles.push(id); ui.toast(`🎭 Ny rolle: ${ROLES[id].name}`, 'role'); }
    if (activate || !state.activeRole) state.activeRole = id;
    refreshRoles(); G.save();
  };
  G.setRole = id => {
    if (!state.roles.includes(id) || state.activeRole === id) return;
    state.activeRole = id; refreshRoles(); G.save();
    ui.toast(`Du er nå: ${ROLES[id].name}`, 'role');
  };
  refreshRoles();

  // ---------------------------------------------------------------- small helpers for quests
  G.sanction = x => { if (!state.sanctions.some(s => s.text === x.text)) state.sanctions.push({ ...x }); };
  G.bonus = (n, msg) => { state.score += n; ui.score(state.score); ui.toast(`+${n} poeng${msg ? ' – ' + msg : ''}`); };
  const carryMesh = kind => {
    const g = new THREE.Group();
    const std = o => new THREE.MeshStandardMaterial({ roughness: 0.8, ...o });
    if (kind === 'wood') {
      for (let i = 0; i < 3; i++) {
        const c = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.5, 7), std({ color: 0x8a6440 }));
        c.rotation.z = Math.PI / 2; c.rotation.y = 0.3; c.position.set(0, i * 0.1, (i % 2) * 0.08); g.add(c);
      }
    } else if (kind === 'fish') {
      const c = new THREE.Mesh(new THREE.SphereGeometry(0.1, 10, 8), std({ color: 0xa8b4c0, metalness: 0.5, roughness: 0.35 }));
      c.scale.set(3, 0.9, 1); g.add(c);
    } else if (kind === 'key') {
      const m = std({ color: 0xc8a040, metalness: 0.8, roughness: 0.3 });
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.02, 6, 14), m);
      const shaft = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.25, 0.03), m); shaft.position.y = -0.17;
      const bit = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.04, 0.03), m); bit.position.set(0.04, -0.27, 0);
      g.add(ring, shaft, bit); g.rotation.z = 0.6;
    } else if (kind === 'box') {
      const b = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.3, 0.3), std({ color: 0x6e5034 })); b.position.set(-0.1, -0.05, 0); g.add(b);
    } else if (kind === 'paper') {
      const p = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.3, 0.01), std({ color: 0xf2ead8 })); p.rotation.x = -0.5; g.add(p);
    }
    return g;
  };
  G.carryItem = (label, kind) => {
    if (!label) { player.carry(null); ui.carry(null); return; }
    const m = carryMesh(kind); m.name = label; player.carry(m); ui.carry(label);
  };

  // ---------------------------------------------------------------- interiors (Act III)
  // Rooms are built far outside the landscape the first time they are entered.
  G.inside = () => state.interior;
  G.enterInterior = async (name, at) => {
    // an act can bring its own rooms (act.rooms: name → module with buildInterior); the rest are Act III's
    const { buildInterior } = await (act.rooms?.[name]?.() ?? import('./world/interiors.js'));
    const room = G.rooms[name] ??= buildInterior(G, name);
    for (const o of outdoor) o.visible = false;
    sky.indoor(true);
    for (const r of Object.values(G.rooms)) r.group.visible = r === room;
    for (const n of cast.npcs.values()) n.root.visible = n.visible && room.contains(n.root.position.x, n.root.position.z);
    state.interior = name;
    const p = at ?? room.spawn; player.place(p.x, p.z, p.yaw ?? 0); player.pitch = 0;
    player.ceiling = room.height ?? 3.4;
    for (const h of G.roomHooks) await h(name, room);
    G.save();
    return room;
  };
  G.exitInterior = (at) => {
    for (const o of outdoor) o.visible = true;
    sky.indoor(false);
    for (const r of Object.values(G.rooms)) r.group.visible = false;
    for (const n of cast.npcs.values()) n.root.visible = n.visible;
    state.interior = null; player.ceiling = null;
    if (at) player.place(at.x, at.z, at.yaw ?? player.yaw);
    G.save();
  };

  // ---------------------------------------------------------------- phone (Act IV)
  if (act.era === 'by') { const { createPhone } = await import('./ui/phone.js'); G.phone = createPhone(G); }

  // ---------------------------------------------------------------- quests
  await step(0.9, 'Finner fram oppdragene …');
  const quests = G.quests = createQuestManager(G);

  // ---------------------------------------------------------------- notebook (N)
  // Loaded the first time it is opened. Keys typed in it must not reach the mini-games that listen on the
  // whole window (Space in the forge, Enter in Kildelupen …): this listener is added before any of them.
  let notebook = null, nbLoading = null;
  G.toggleNotebook = async () => {
    if (!notebook) notebook = await (nbLoading ??= import('./ui/notebook.js').then(m => m.createNotebook({
      input, context: () => ({
        act: act.title, quest: state.quest + 1, objective: document.getElementById('objtext').textContent.trim(),
        collected: [...Object.values(state.choices), ...state.sanctions.map(s => `${s.formal ? 'Formell' : 'Uformell'} sanksjon: ${s.text}`)],
      }),
    })));
    notebook.toggle();
  };
  addEventListener('keydown', e => {
    if (e.target.closest?.('#notebook')) {
      e.stopImmediatePropagation();
      if (e.code === 'Escape') { e.preventDefault(); notebook?.toggle(false); }
      return;
    }
    if (e.code !== 'KeyN' || e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.target.closest?.('textarea, input, select, [contenteditable]') || document.querySelector('.screen.summary')) return;
    e.preventDefault(); e.stopImmediatePropagation(); G.toggleNotebook();
  }, true);
  document.getElementById('notebookbtn').onclick = () => G.toggleNotebook();
  ui.setNotebook(() => G.toggleNotebook());

  input.gameHandlers.push(e => {
    if (e.code === 'KeyE') G.interact();
    else if (e.code === 'KeyB') ui.toggleCodex();
    else if (e.code === 'KeyM' && G.phone) G.phone.toggle();
    else if (e.code === 'KeyV') G.toggleView();
    else {
      const m = e.code.match(/^Digit([1-4])$/);
      if (m && state.roles[+m[1] - 1]) G.setRole(state.roles[+m[1] - 1]);
    }
  });

  if (state.interior) {
    const at = state.player;
    await G.enterInterior(state.interior, at ? { x: at.x, z: at.z, yaw: at.yaw } : null);
  } else if (state.player) player.place(state.player.x, state.player.z, state.player.yaw);
  else { const s = act.start; player.place(s.x, s.z, Math.atan2(-(s.face[0] - s.x), -(s.face[1] - s.z))); }

  // ---------------------------------------------------------------- game menu (☰)
  // Always reachable: back to the start page, and – once the act is finished – the summary and
  // the next act, so «Utforsk videre» never strands the pupil.
  const gm = document.getElementById('gamemenu');
  // In the middle of a conversation the dialogue keeps the keyboard; the menu then only adds buttons.
  let menuBlocks = false;
  const closeMenu = () => {
    if (gm.hidden) return; gm.hidden = true;
    if (menuBlocks) { menuBlocks = false; input.block(false); input.uiHandler = null; }
  };
  const openMenu = () => {
    if (!document.getElementById('codex').hidden || document.body.classList.contains('phone-open')) return;
    const btn = (label, fn, cls) => { const b = document.createElement('button'); b.textContent = label; if (cls) b.className = cls; b.onclick = () => { closeMenu(); fn(); }; return b; };
    const h = document.createElement('h3'); h.textContent = act.title;
    gm.replaceChildren(h);
    if (state.finished) {
      if (ACTS[act.next]) gm.append(btn(`Videre til ${ACTS[act.next].title} ▸`, () => G.gotoAct(act.next)));
      gm.append(btn('Vis oppsummeringen', () => G.showSummary(), 'secondary'));
    }
    gm.append(btn('📝 Notatboka (N)', () => G.toggleNotebook(), 'secondary'));
    gm.append(btn('Øv til prøven', () => { if (!G.busy()) G.save(); location.href = `${location.pathname}?ove=${act.id}`; }, 'secondary'));
    gm.append(btn('Til startsiden', () => G.toStart(), 'secondary'), btn('Lukk', () => {}, 'secondary'));
    gm.hidden = false;
    if (!input.blocked) { menuBlocks = true; input.block(true); input.uiHandler = e => { if (e.code === 'Escape') closeMenu(); }; }
  };
  document.getElementById('menubtn').onclick = () => (gm.hidden ? openMenu() : closeMenu());

  // touch controls: right away on a phone/tablet, or on the first touch (touch-screen laptops)
  const loadTouch = () => import('./core/touch.js').then(m => m.enableTouch(G));
  if (document.body.classList.contains('touch')) loadTouch();
  else addEventListener('touchstart', loadTouch, { once: true, passive: true });

  if (checkLang) runLanguageCheck(ui);

  addEventListener('resize', () => {
    camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix();
    renderer.setSize(innerWidth, innerHeight);
  });
  addEventListener('beforeunload', () => G.save());
  setInterval(() => { if (!G.busy()) G.save(); }, 5000);

  // ---------------------------------------------------------------- loop
  await step(0.97, 'Klar!');
  renderer.compile(scene, camera);
  const clock = new THREE.Clock();
  let t = 0;
  renderer.shadowMap.autoUpdate = false;     // the shadow pass costs up to half the draw calls: every other frame is enough
  let oddFrame = false;
  G.frame = () => {
    if ((oddFrame = !oddFrame)) renderer.shadowMap.needsUpdate = true;
    const dt = Math.min(0.05, clock.getDelta()); t += dt;
    player.update(dt);
    cast.update(dt, t, player);
    village.update(dt, t, player.pos);
    for (const r of Object.values(G.rooms)) if (r.group.visible) r.update?.(dt, t);
    updateGlimpses(G, dt);
    grass?.update(t);
    world.water.userData.update?.(t);
    sky.update(dt, player.pos, village);
    quests.update(dt);
    renderer.render(scene, camera);
    dynres.update(dt);
  };
  renderer.setAnimationLoop(() => { if (!document.hidden) G.frame(); });
  window.__G = G;            // used by automated tests and handy in the console
  quests.load();
  return G;
}

// ?sjekk=1 in the address: check every line of dialogue in every act against the speaker's written standard.
export async function runLanguageCheck(ui) {
  const { lintContent } = await import('./core/lang.js');
  const { langOfIn } = await import('./chars/cast.js');
  const problems = [];
  for (const id of ACT_ORDER) {
    const act = ACTS[id];
    const langOf = langOfIn(await act.folk());
    for (const f of act.contentFiles) {
      const mod = await import(`../content/${act.dir ?? id}/${f}.js`);
      problems.push(...lintContent(f === 'folk' ? mod.IDLE : mod.default, langOf, `${id}/${f}`));
    }
  }
  window.__langProblems = problems;
  if (problems.length) { console.warn('Språksjekk:\n' + problems.join('\n')); ui?.toast(`Språksjekk: ${problems.length} mulige feil (se konsollen)`, 'bad'); }
  else { console.info('Språksjekk: ingen problemer funnet.'); ui?.toast('Språksjekk: alt ser riktig ut ✓'); }
  return problems;
}
