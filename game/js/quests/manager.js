// Quest manager. Quests are separate modules, imported only when they start
// (and prefetched while the previous quest is being played).
//
// A quest module exports default {
//   start(G, s)            – runs inside G.run when the quest begins or resumes (s = saved progress)
//   interact(G, id, s)     – return true if the quest handled the interaction (may be async)
//   wants(G, id, s)        – should a world spot be interactable right now?
//   label(G, id, s)        – optional prompt text for an id
//   objective(G, s)        – text for the objective panel
//   target(G, s)           – id or {x, z} the compass points to
//   markers(G, s)          – ids that get a «!» marker
//   update(G, dt, s)       – optional per-frame logic (timers, proximity triggers)
// }
import * as THREE from 'three';

export function createQuestManager(G) {
  const { state, ui, cast, village, player } = G;
  const QUESTS = G.act.quests, GLIMPSES = G.act.glimpses;
  let quest = null, s = null, busy = false, pending = false, loading = false;

  // ---------------------------------------------------------------- running scripts
  G.run = async fn => {
    if (busy) return false;
    busy = true; player.frozen = true;
    try { await fn(); }
    catch (e) { console.error(e); }
    finally { ui.close(); busy = false; player.frozen = false; G.save(); }
    return true;
  };
  G.busy = () => busy;
  G.complete = () => { state.quest++; G.save(); pending = true; };
  G.wait = ms => new Promise(r => setTimeout(r, ms));

  async function load() {
    loading = true;
    const i = state.quest;
    if (i >= QUESTS.length) { loading = false; return finale(); }
    const [id, imp] = QUESTS[i];
    let mod = null;
    while (!mod) {
      try { mod = (await imp()).default; }
      catch (e) {                        // the network dropped: say so and try again, instead of a game without a quest
        console.error(e); ui.toast('Får ikke lastet neste oppdrag. Sjekk nettet – prøver igjen …', 'bad');
        await G.wait(4000);
      }
    }
    while (busy) await G.wait(50);       // a scene is running (e.g. from a quest's update): start() must wait for it, never be skipped
    quest = mod; quest.id = id;
    s = state.q[id] ??= { step: 'start' };
    loading = false;
    await G.run(() => quest.start?.(G, s));
    const next = QUESTS[i + 1];
    if (next) (window.requestIdleCallback ?? setTimeout)(() => next[1]().catch(() => {}));   // prefetch
  }
  async function finale() {
    quest = null;
    if (!state.finished) { state.finished = true; G.save(); }
    const [{ showSummary }, codex] = await Promise.all([import('../ui/summary.js'), G.act.codex()]);
    ui.objective(`${G.act.title} er fullført! Trykk ☰ øverst til høyre for å gå videre.`);
    showSummary({ state, codexDefs: codex.default, goals: codex.GOALS, title: G.act.title, noScore: !!G.act.noScore, onRestart: G.restart, onStart: G.toStart,
      next: G.act.next, onNext: G.act.next ? () => G.gotoAct(G.act.next) : null });
  }
  G.showSummary = finale;

  // ---------------------------------------------------------------- markers
  const markerTex = (bg, fg, ch) => {
    const c = document.createElement('canvas'); c.width = c.height = 64;
    const x = c.getContext('2d');
    x.fillStyle = bg; x.beginPath(); x.arc(32, 32, 28, 0, Math.PI * 2); x.fill();
    x.lineWidth = 4; x.strokeStyle = '#1d2433'; x.stroke();
    x.fillStyle = fg; x.font = 'bold 42px system-ui, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(ch, 32, 35);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  };
  const MT = { quest: markerTex('#ffd23f', '#1d2433', '!'), glimpse: markerTex('#7fc4ff', '#1d2433', '?') };
  const markers = new Map();
  function marker(id, kind) {
    if (!markers.has(id)) {
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: MT[kind], depthTest: false }));
      sp.scale.set(0.5, 0.5, 1); sp.renderOrder = 10; G.scene.add(sp); markers.set(id, sp);
    }
    const sp = markers.get(id); sp.material.map = MT[kind]; return sp;
  }

  // ---------------------------------------------------------------- lookup
  const posOf = id => {
    const n = cast.get(id);
    if (n) return n.visible ? { x: n.root.position.x, z: n.root.position.z, y: n.root.position.y + n.c.height * (n.c.rig.scale.y) + 0.45 } : null;
    const sp = village.spots[id];
    return sp ? { x: sp.x, z: sp.z, y: G.world.heightAt(sp.x, sp.z) + 2.4 } : null;
  };
  G.posOf = posOf;
  const glimpseOpen = id => !!GLIMPSES[id]?.open(state);

  // From G.complete() until the next quest has started, nobody can be talked to and no door opened: the finished
  // quest would still answer (and could, for example, let the pupil back into a room the next quest has no exit from).
  const between = () => pending || loading;

  function focus() {
    if (busy || between()) return null;
    const p = player.pos, fx = -Math.sin(player.yaw), fz = -Math.cos(player.yaw);
    let best = null, bestScore = Infinity;
    const marked = new Set(quest?.markers?.(G, s) ?? []);
    const consider = (id, x, z, r, label, relevant = marked.has(id)) => {
      const dx = x - p.x, dz = z - p.z, d = Math.hypot(dx, dz);
      if (d > r) return;
      const dot = d < 0.8 ? 1 : (dx * fx + dz * fz) / d;
      if (dot < 0.35) return;
      const score = d - dot * 1.5 - (relevant ? 2 : 0);   // what the quest needs wins over small talk
      if (score < bestScore) { bestScore = score; best = { id, label }; }
    };
    for (const n of cast.npcs.values()) {
      if (!n.visible || n.mode === 'follow' || n.mode === 'walk') continue;
      consider(n.id, n.root.position.x, n.root.position.z, 2.8 + n.c.radius, quest?.label?.(G, n.id, s) ?? `Snakk med ${n.name}`);
    }
    for (const sp of Object.values(village.spots)) {
      const want = quest?.wants?.(G, sp.id, s) || glimpseOpen(sp.id);
      if (want) consider(sp.id, sp.x, sp.z, sp.r, quest?.label?.(G, sp.id, s) ?? sp.label, true);
    }
    return best;
  }

  async function defaultInteract(id) {
    const n = cast.get(id);
    if (n) { n.greet(); return ui.say(id, n.idleLine()); }
    if (glimpseOpen(id)) { const { runGlimpse } = await import('./tidsglimt.js'); return runGlimpse(G, id, GLIMPSES[id].key); }
  }

  G.interactWith = async id => !between() && G.run(async () => {
    const handled = quest && await quest.interact?.(G, id, s);
    if (!handled) await defaultInteract(id);
  });
  G.interact = () => { const f = focus(); if (f) G.interactWith(f.id); };

  // ---------------------------------------------------------------- per frame
  const bob = { t: 0 };
  function update(dt) {
    if (pending && !busy && !loading) { pending = false; load(); }
    quest?.update?.(G, dt, s);
    if (quest) ui.objective(quest.objective?.(G, s) ?? '');
    const f = focus();
    ui.prompt(f && !ui.isOpen() ? f.label : null);

    const t = quest?.target?.(G, s);
    const tp = typeof t === 'string' ? posOf(t) : t;
    if (tp && !busy) {
      const dx = tp.x - player.pos.x, dz = tp.z - player.pos.z;
      ui.compass(Math.atan2(-dx, -dz) - player.yaw, Math.hypot(dx, dz));
    } else ui.compass(null);

    bob.t += dt;
    const want = new Map((quest?.markers?.(G, s) ?? []).map(id => [id, 'quest']));
    for (const gid of Object.keys(GLIMPSES)) {
      const open = glimpseOpen(gid);
      if (G.glimpses[gid]) G.glimpses[gid].visible = open;
      if (open && !state.glimpses.includes(gid)) want.set(gid, 'glimpse');
    }
    for (const [id, m] of markers) if (!want.has(id)) m.visible = false;
    for (const [id, kind] of want) {
      const p = posOf(id); if (!p) continue;
      const m = marker(id, kind); m.visible = !busy;
      m.position.set(p.x, p.y + Math.sin(bob.t * 3) * 0.08, p.z);
    }
  }

  return { load: () => { pending = true; }, update, current: () => quest, step: () => s, focus };
}
