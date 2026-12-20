// Glowing blue time-glimpse stones (optional deep dives). The act decides where they stand
// and when they open; the stones are invisible until then.
// Each stone: a floating crystal on a small rock, a soft glow, a faint pillar of light that
// can be seen from far away, two spinning rune rings and a few rising sparks. All shared
// materials and geometries, additive blending, no extra lights – cheap on slow laptops.
import * as THREE from 'three';

let R = null;
function resources() {
  if (R) return R;
  const tex = (draw, w = 64, h = 64) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; };
  const glow = tex((x, w) => { const g = x.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2); g.addColorStop(0, 'rgba(200,235,255,1)'); g.addColorStop(0.3, 'rgba(110,190,255,.55)'); g.addColorStop(1, 'rgba(60,140,255,0)'); x.fillStyle = g; x.fillRect(0, 0, w, w); });
  const beam = tex((x, w, h) => { const g = x.createLinearGradient(0, h, 0, 0); g.addColorStop(0, 'rgba(110,190,255,.28)'); g.addColorStop(1, 'rgba(140,210,255,0)'); x.fillStyle = g; x.fillRect(0, 0, w, h); }, 4, 64);
  const ring = tex((x, w) => {
    x.strokeStyle = 'rgba(170,220,255,.9)'; x.lineWidth = 3;
    x.beginPath(); x.arc(w / 2, w / 2, w * 0.44, 0, Math.PI * 2); x.stroke();
    x.lineWidth = 2;
    for (let i = 0; i < 12; i++) {                                   // little rune ticks round the ring
      const a = i / 12 * Math.PI * 2, r = w * 0.37;
      x.save(); x.translate(w / 2 + Math.cos(a) * r, w / 2 + Math.sin(a) * r); x.rotate(a);
      x.beginPath(); x.moveTo(0, -4); x.lineTo(0, 4); if (i % 3 === 0) { x.moveTo(0, -4); x.lineTo(3, -1); } else if (i % 3 === 1) { x.moveTo(-3, 0); x.lineTo(3, 2); } x.stroke(); x.restore();
    }
  }, 128, 128);
  const add = map => ({ map, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
  R = {
    crystal: new THREE.MeshStandardMaterial({ color: 0x7fb8d8, emissive: 0x3a8ad8, emissiveIntensity: 0.9, flatShading: true, roughness: 0.3 }),
    rock: new THREE.MeshStandardMaterial({ color: 0x5f5b56, flatShading: true }),
    glow: new THREE.SpriteMaterial({ ...add(glow), fog: false }),
    spark: new THREE.PointsMaterial({ ...add(glow), size: 0.22, sizeAttenuation: true }),
    beam: new THREE.MeshBasicMaterial({ ...add(beam), side: THREE.DoubleSide }),
    ring: new THREE.MeshBasicMaterial({ ...add(ring), side: THREE.DoubleSide }),
    crystalGeo: new THREE.IcosahedronGeometry(0.5, 0),
    rockGeo: new THREE.DodecahedronGeometry(0.55, 0),
    beamGeo: new THREE.CylinderGeometry(0.35, 0.6, 14, 10, 1, true),
    ringGeo: new THREE.PlaneGeometry(1.8, 1.8),
  };
  return R;
}

export function addGlimpseStone(G, id, x, z, { indoor = false } = {}) {
  const r = resources();
  const g = new THREE.Group();
  const y = G.world.heightAt(x, z);
  g.position.set(x, y, z); g.visible = false;
  const rock = new THREE.Mesh(r.rockGeo, r.rock); rock.scale.set(1, 0.45, 0.9); rock.position.y = 0.15; g.add(rock);
  const crystal = new THREE.Mesh(r.crystalGeo, r.crystal); crystal.scale.set(0.7, 1.4, 0.6); crystal.position.y = 1.3; g.add(crystal);
  const glow = new THREE.Sprite(r.glow); glow.scale.set(2.6, 2.6, 1); glow.position.y = 1.3; g.add(glow);
  const beam = new THREE.Mesh(r.beamGeo, r.beam); beam.position.y = 7.2; beam.visible = !indoor; g.add(beam);
  const rings = [0, 1].map(i => { const m = new THREE.Mesh(r.ringGeo, r.ring); m.rotation.x = -Math.PI / 2; m.position.y = 0.5 + i * 0.9; m.scale.setScalar(1 - i * 0.3); g.add(m); return m; });
  // six rising sparks in one draw call
  const sparkGeo = new THREE.BufferGeometry(); sparkGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(18), 3));
  const sparkPts = new THREE.Points(sparkGeo, r.spark); sparkPts.frustumCulled = false; g.add(sparkPts);
  const sparks = Array.from({ length: 6 }, (_, i) => ({ l: i / 6, a: i * 1.7 }));
  g.userData = { crystal, glow, rings, sparks, sparkGeo, beam, t: Math.random() * 6 };
  G.scene.add(g);
  G.glimpses[id] = g;
  G.village.spots[id] = { id, x, z, r: 2.4, label: 'Tidsglimt' };
  G.world.addCollider(x, z, 0.6);
  G.world.addClear?.(x, z, 2);
  return g;
}

export function updateGlimpses(G, dt) {
  for (const g of Object.values(G.glimpses)) {
    if (!g.visible) continue;
    const u = g.userData; u.t += dt;
    const t = u.t;
    u.crystal.rotation.y += dt * 0.8;
    // the pillar of light is a beacon from afar; it fades away when you come close
    const p = G.player?.pos;
    if (p) u.beam.scale.x = u.beam.scale.z = Math.min(1, Math.max(0.001, (Math.hypot(p.x - g.position.x, p.z - g.position.z) - 4) / 10));
    u.crystal.position.y = 1.3 + Math.sin(t * 1.6) * 0.12;
    u.glow.position.y = u.crystal.position.y;
    const pulse = 0.5 + 0.5 * Math.sin(t * 2.4);
    u.glow.scale.setScalar(2.2 + pulse * 0.8);
    u.glow.material.opacity = 0.65 + pulse * 0.35;
    u.rings[0].rotation.z += dt * 0.6; u.rings[1].rotation.z -= dt * 0.9;
    u.rings[1].position.y = 1.2 + Math.sin(t * 1.1) * 0.35;
    const pos = u.sparkGeo.attributes.position;
    u.sparks.forEach((s, i) => {
      let l = s.l += dt * 0.35;
      if (l > 1) l = s.l -= 1;
      const a = s.a + t * 0.8, rad = 0.5 + l * 0.4;
      pos.setXYZ(i, Math.cos(a) * rad, 0.4 + l * 2.6, Math.sin(a) * rad);
    });
    pos.needsUpdate = true;
  }
  R && (R.crystal.emissiveIntensity = 0.8 + 0.4 * Math.sin(performance.now() / 420));
}
