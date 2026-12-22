// Lavpoly pastell: flat faces, pastel colours, no textures, no grass, few segments. The cheapest style:
// meant to run smoothly on weak school laptops, and to look deliberate rather than cheap.
import * as THREE from 'three';
import { materialSet, sunAndSky } from './felles.js';
import { makeBodyKit } from '../body.js';
import { chunkyHead } from '../heads.js';
import { makeTrees } from '../trees.js';
import { buildWater } from '../water.js';

const lam = (o = {}) => new THREE.MeshLambertMaterial({ flatShading: true, ...o });
const mat = materialSet({
  default: { color: 0x888888 },
  log: { color: 0xd8a878 }, logRed: { color: 0xe88a7a }, logEnd: { color: 0xf4d8b0 }, plank: { color: 0xe0b890 }, shingle: { color: 0x9a7a8a },
  greyWood: { color: 0xc8c0b8 }, stone: { color: 0xc4c4d0 }, rock: { color: 0xb8b8c8 }, turf: { color: 0xa8d88a }, grassTuft: { color: 0x98c878 },
  bark: { color: 0x9a7a6a }, frame: { color: 0xffffff }, door: { color: 0xa87a6a }, dark: { color: 0x6a5a6a }, iron: { color: 0x7a7a8a },
  window: { color: 0xa8d8f0 }, ember: { color: 0xffb870, emissive: 0xff8040 }, leather: { color: 0xb08a70 },
  waterDark: { color: 0x6a8ab0 }, boat: { color: 0xf0a888 }, boatInside: { color: 0xf8d8b8 }, soil: { color: 0xc89a7a }, crop: { color: 0x98d07a },
  hay: { color: 0xf8e0a0 }, pine: { color: 0x6ab89a }, birchBark: { color: 0xfaf6f0 }, birchLeaf: { color: 0xb8e08a }, bush: { color: 0x8ac88a },
}, d => lam({ color: d.color, emissive: d.emissive ?? 0 }));
const cloth = materialSet({ default: {} }, (d, kind) => {
  const k = kind.split('#')[0];
  if (k === 'shine') return new THREE.MeshBasicMaterial({ color: 0xffffff });
  const c = new THREE.Color(d.color); const hsl = {}; c.getHSL(hsl);
  c.setHSL(hsl.h, Math.min(0.55, hsl.s * 0.9), 0.35 + hsl.l * 0.55);       // pastel: lighter, a bit less saturated
  return lam({ color: k === 'eye' || k === 'lip' ? d.color : c, side: ['dress', 'linen', 'leather'].includes(k) ? THREE.DoubleSide : THREE.FrontSide });
});

export default {
  id: 'lavpoly', detail: 0, flat: true,
  mat,
  ground: {
    palette: { grassA: 0x9ad07a, grassB: 0xb0dc88, dry: 0xd8e0a0, dirt: 0xe8c8a0, soil: 0xd0a888, rock: 0xc0c0d0, sand: 0xf8e8c0, mud: 0xa8a8b0, snow: 0xffffff },
    material: () => lam({ vertexColors: true }),
  },
  trees: () => makeTrees('cone', mat),
  water: (scene, world, Q) => buildWater(scene, world, Q, { material: lam({ color: 0xffffff, transparent: true, opacity: 0.92 }), shallow: 0x9ae0e0, deep: 0x7aa8e0, foam: 0xffffff, foamAmt: 0.8, ripple: 0, vertexWaves: true, toonFoam: true }),
  grass: null,
  body: makeBodyKit({
    prop: 'chunky', seg: 7, flat: true,
    skin: look => { const c = new THREE.Color(look.skin ?? 0xe0b090); return lam({ color: c }); },
    cloth: (color, kind) => cloth(kind + '#' + color, color),
    head: (look, P, mats, K) => chunkyHead(look, P, mats, K, { face: 'dots', seg: 7, flat: true }),
  }),
  async setup({ renderer, scene, camera, Q }) {
    renderer.toneMapping = THREE.NoToneMapping;
    const s = await sunAndSky({ renderer, scene, Q, sky: 'gradient', grad: { top: '#a8c8f0', mid: '#fde2e4', bottom: '#f4e8f0' },
      sunI: 1.9, sunColor: 0xfff0e8, hemi: [0xf0e8ff, 0xb0a8a0, 1.4], fog: [0xf4e4ec, 0.008] });
    return { update: (dt, t, p) => s.follow(p), render: () => renderer.render(scene, camera) };
  },
};
