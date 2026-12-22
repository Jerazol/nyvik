// A humanoid rig shared by all styles. The skeleton (hips, legs, knees, torso, arms, elbows, head)
// and the animation are the same as in the game; the style's body kit K decides proportions,
// geometry, materials, hands, feet and the whole head (face, hair, headwear).
//
// K = { P(look), skin(look), cloth(color, kind), limb(r0, r1, len, kind), torso(look, P),
//       hand(P, skinMat, side), foot(P, mat), head(look, P, mats) -> { group, update(dt, t) },
//       decorate?(mesh) }
import * as THREE from 'three';

export function buildPerson(look, K, { shadows = true } = {}) {
  const P = K.P(look);
  const root = new THREE.Group();
  const rig = new THREE.Group(); rig.scale.setScalar(look.scale ?? 1); root.add(rig);
  const meshes = [];
  const part = (geo, mat, x = 0, y = 0, z = 0, parent) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z); m.castShadow = shadows;
    parent.add(m); meshes.push(m); return m;
  };
  const group = (parent, x = 0, y = 0, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g); return g; };
  const skin = K.skin(look), top = K.cloth(look.top ?? 0x8a7a60, 'top'), bottom = K.cloth(look.bottom ?? 0x4a4038, 'bottom');
  const shoe = K.cloth(look.boots ?? 0x3a2818, 'leather');

  const hips = group(rig, 0, P.hipY, 0);
  const legs = [1, -1].map(side => {
    const p = group(hips, side * P.hipW, 0, 0);
    part(K.limb(P.legR, P.legR * 0.78, P.thigh, 'thigh'), look.dress ? skin : bottom, 0, 0, 0, p);
    const knee = group(p, 0, -P.thigh, 0);
    part(K.limb(P.legR * 0.74, P.legR * 0.5, P.shin, 'shin'), look.dress ? (look.socks ? K.cloth(look.socks, 'knit') : skin) : bottom, 0, 0, 0, knee);
    const foot = K.foot(P, shoe); foot.position.y = -P.shin; knee.add(foot);
    foot.traverse(o => { if (o.isMesh) { o.castShadow = shadows; meshes.push(o); } });
    p.userData.knee = knee;
    return p;
  });

  const torso = group(hips);
  const chest = part(K.torso(look, P), top, 0, 0, 0, torso);
  chest.userData.torso = true;
  const arms = [1, -1].map(side => {
    const p = group(torso, side * P.shoulderW, P.torsoH - P.armR * 1.3, 0);
    part(K.limb(P.armR, P.armR * 0.82, P.ua, 'upperArm'), top, 0, 0, 0, p);
    const elbow = group(p, 0, -P.ua, 0); elbow.rotation.x = -0.15;
    const sleeveEnd = look.rolledSleeves ? 0.25 : 0.88;
    const fa1 = part(K.limb(P.armR * 0.8, P.armR * 0.62, P.fa * sleeveEnd, 'foreArm'), top, 0, 0, 0, elbow);
    if (sleeveEnd < 1) {
      const fa2 = part(K.limb(P.armR * 0.66, P.armR * 0.5, P.fa * (1 - sleeveEnd) + 0.01, 'foreArm'), skin, 0, -P.fa * sleeveEnd + 0.005, 0, elbow);
      void fa2;
    }
    if (look.rolledSleeves) part(K.limb(P.armR * 0.95, P.armR * 0.9, 0.05, 'cuff'), top, 0, -P.fa * 0.25 + 0.03, 0, elbow);
    const hand = K.hand(P, skin, side); hand.position.y = -P.fa; elbow.add(hand);
    hand.traverse(o => { if (o.isMesh) { o.castShadow = shadows; meshes.push(o); } });
    p.userData = { hand, elbow };
    p.rotation.z = side * 0.08;
    return p;
  });
  part(K.limb(P.neckR, P.neckR * 1.1, P.neck + 0.04, 'neck'), skin, 0, P.torsoH + P.neck, 0, torso);
  const head = group(torso, 0, P.torsoH + P.neck + P.headLift, 0);
  const H = K.head(look, P, { skin });
  head.add(H.group);
  H.group.traverse(o => { if (o.isMesh) { o.castShadow = shadows && !o.userData.noShadow; meshes.push(o); } });

  // --- clothing ---
  if (look.dress) {
    const len = P.hipY - 0.08;
    const sk = part(K.skirt(P, len), K.cloth(look.dress, 'dress'), 0, 0.06, 0, hips);
    sk.castShadow = shadows;
  }
  if (look.apron) {
    const ap = part(K.apron(P, look), K.cloth(look.apron, look.leatherApron ? 'leather' : 'linen'), 0, 0, 0, torso);
    ap.castShadow = shadows;
  }
  if (look.vest) {
    const v = part(K.torso(look, P, 'vest'), K.cloth(look.vest, 'wool'), 0, 0, 0, torso);
    v.scale.set(1.06, 0.97, 1.07);
  }
  if (look.belt) part(K.belt(P), K.cloth(look.belt, 'leather'), 0, P.torsoH * 0.12, 0, torso);
  if (K.extras) K.extras(look, P, { torso, hips, head, part });

  for (const m of meshes) K.decorate?.(m);
  root.updateMatrixWorld(true);
  const bb = new THREE.Box3().setFromObject(root);
  return {
    root, rig, hips, torso, legs, arms, head, H,
    knees: legs.map(l => l.userData.knee), elbows: arms.map(a => a.userData.elbow), hands: arms.map(a => a.userData.hand),
    height: bb.max.y, radius: 0.35 * (look.scale ?? 1),
    phase: Math.random() * 10, mb: 0, seed: Math.random() * 100,
  };
}

const damp = (c, t, k, dt) => c + (t - c) * Math.min(1, k * dt);
// moving: walking; greet: waving; mood: 'prat' (talking), 'lei' (sad), 'glad', 'sint', 'smi' (hammering)
export function animate(c, dt, t, { moving = false, speed = 1, greet = false, mood = null } = {}) {
  c.mb = damp(c.mb, moving ? 1 : 0, 6, dt);
  c.phase += dt * speed * 5.5 * c.mb;
  const mb = c.mb, sw = Math.sin(c.phase) * 0.55 * mb;
  c.legs[0].rotation.x = sw; c.legs[1].rotation.x = -sw;
  c.knees.forEach((k, i) => { k.rotation.x = Math.max(0, Math.sin(c.phase + (i ? Math.PI : 0) + 1.3)) * 0.85 * mb; });
  const bounce = mood === 'glad' ? Math.abs(Math.sin(t * 6)) * 0.05 : 0;
  c.rig.position.y = Math.abs(Math.cos(c.phase)) * 0.035 * mb + bounce;
  c.torso.rotation.x = (mood === 'lei' ? 0.12 : mood === 'smi' ? 0.15 : 0) + Math.sin(t * 1.6 + c.seed) * 0.015;
  c.torso.rotation.y = Math.sin(c.phase) * 0.08 * mb;
  c.arms.forEach((a, i) => {
    const side = i === 0 ? 1 : -1;
    let tx = (i === 0 ? -sw : sw) * 0.9 + Math.sin(t * 1.6 + c.seed + i) * 0.03, tz = side * 0.08, te = -0.15 - Math.abs(sw) * 0.4;
    if (greet && i === 1) { tx = -0.2; tz = side * (2.5 + Math.sin(t * 11) * 0.35); te = -0.7 + Math.sin(t * 11) * 0.15; }
    if (mood === 'prat' && i === 0 && !moving) { tx = -0.5 + Math.sin(t * 3 + c.seed) * 0.2; te = -0.9 + Math.sin(t * 2.3) * 0.2; }
    if (mood === 'smi' && i === 0) { const k = Math.max(0, Math.sin(t * 4)); tx = -0.6 - k * 1.2; te = -1.2 + k * 0.6; }
    if (mood === 'smi' && i === 1) { tx = -0.7; te = -1.1; tz = side * 0.3; }
    a.rotation.x = damp(a.rotation.x, tx, mood === 'smi' ? 30 : 10, dt); a.rotation.z = damp(a.rotation.z, tz, 10, dt);
    c.elbows[i].rotation.x = damp(c.elbows[i].rotation.x, te, mood === 'smi' ? 30 : 10, dt);
  });
  const headX = mood === 'lei' ? 0.35 : mood === 'smi' ? 0.3 : greet ? Math.sin(t * 5) * 0.12 : 0;
  c.head.rotation.x = damp(c.head.rotation.x, headX, 6, dt);
  if (c.lookYaw !== undefined) c.head.rotation.y = damp(c.head.rotation.y, c.lookYaw, 5, dt);
  else c.head.rotation.y = Math.sin(t * 0.4 + c.seed) * 0.15 * (1 - mb);
  c.H.update?.(dt, t, mood === 'prat');
}
