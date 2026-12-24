// The «Jorda» case in the library's exhibition room (world/nat10_rooms.js, section 'jorda'): three
// exhibits – an iron meteorite, the seismogram from the earthquake, and a folded rock from the shore cliff –
// and the pupil's labels on the board in front. Used by q7 when the labels are written, and again
// whenever the room is entered later (see the enterInterior hook in world/jorda_nyvik.js).
import * as THREE from 'three';
import { canvasTex } from './terrain.js';
import { foldTexture } from './jorda_nyvik.js';

const std = o => new THREE.MeshStandardMaterial({ roughness: 0.7, ...o });

function exhibits(g) {
  // an iron meteorite on a small stand
  const met = new THREE.Mesh(new THREE.DodecahedronGeometry(0.11, 1), std({ color: 0x4a4440, metalness: 0.7, roughness: 0.45, flatShading: true }));
  met.scale.set(1.3, 0.8, 1); met.position.set(-0.55, 0.12, 0); g.add(met);
  const st1 = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 0.04, 10), std({ color: 0x2a2a2e })); st1.position.set(-0.55, 0.02, 0); g.add(st1);
  // the seismogram: a paper strip on a tilted board
  const tex = canvasTex(64, (ctx, w, h) => {
    ctx.fillStyle = '#fbf8ef'; ctx.fillRect(0, 0, w, h); ctx.strokeStyle = '#1d2433'; ctx.lineWidth = 1.2; ctx.beginPath();
    for (let x = 0; x < w; x++) {
      const t = x / w, a = (t > 0.25 ? 6 * Math.exp(-(t - 0.25) * 8) : 0.6) + (t > 0.45 ? 22 * Math.exp(-(t - 0.45) * 6) : 0);
      ctx.lineTo(x, h / 2 + Math.sin(x * 1.7) * a * (0.6 + 0.4 * Math.sin(x * 0.37)));
    }
    ctx.stroke(); ctx.fillStyle = '#2a6ad8'; ctx.fillRect(w * 0.25, 4, 2, h - 8); ctx.fillStyle = '#d83a2a'; ctx.fillRect(w * 0.45, 4, 2, h - 8);
  }, { w: 256 });
  const paper = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.11), std({ map: tex }));
  paper.position.set(0, 0.1, 0.06); paper.rotation.x = -0.9; g.add(paper);
  const easel = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.15, 0.02), std({ color: 0x5a4a3a })); easel.position.set(0, 0.09, 0.05); easel.rotation.x = -0.9; g.add(easel);
  // a block of folded rock from the shore cliff
  const fold = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.2, 0.2), [std({ color: 0x6e6a64 }), std({ color: 0x6e6a64 }), std({ color: 0x77736c }), std({ color: 0x6e6a64 }), std({ map: foldTexture(256, 128) }), std({ color: 0x6e6a64 })]);
  fold.position.set(0.55, 0.1, 0); fold.rotation.y = 0.1; g.add(fold);
}

// labels = [{ name, text }]; the board shows each object with the start of the pupil's text
export function fill(room, labels, title) {
  const g = room.caseGroup.jorda;
  if (!g.userData.filled) { exhibits(g); g.userData.filled = true; }
  room.showCase('jorda', true);
  const cut = (t, n) => (t.length > n ? t.slice(0, n).replace(/\s+\S*$/, '') + ' …' : t);
  room.label('jorda', title, labels.map(l => `${l.name}: ${cut(l.text, 44)}`));
}
