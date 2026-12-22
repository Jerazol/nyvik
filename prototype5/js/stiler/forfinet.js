// Forfinet: the game's look, but with more detail and less clunky.
// Laftede logs, real windows, turf with tufts, a face with eyes, brows and mouth, hands with a thumb,
// a physical sky, ACES tone mapping, grass and gentle waves.
import * as THREE from 'three';
import { materialSet, TEX, sunAndSky } from './felles.js';
import { makeBodyKit } from '../body.js';
import { chunkyHead } from '../heads.js';
import { makeTrees } from '../trees.js';
import { buildWater } from '../water.js';

const std = (o = {}) => new THREE.MeshStandardMaterial({ roughness: 0.85, ...o });
let tex;
const T = () => tex ??= { log: TEX.wood('#7a5a3c'), logRed: TEX.wood('#8a3a2a'), planks: TEX.planks(), stone: TEX.stone(), turf: TEX.turf(), birch: TEX.birch(), grey: TEX.wood('#8a8478'), weave: TEX.cloth('weave'), knit: TEX.cloth('knit') };

const mat = materialSet({
  default: { color: 0x888888 },
  log: { color: 0xffffff, map: 'log' }, logRed: { color: 0xffffff, map: 'logRed' }, logEnd: { color: 0xc8a070 },
  plank: { color: 0xffffff, map: 'planks' }, shingle: { color: 0x6a5040, map: 'planks' }, greyWood: { color: 0xffffff, map: 'grey' },
  stone: { color: 0xffffff, map: 'stone', flat: false }, rock: { color: 0xa09a90, map: 'stone' },
  turf: { color: 0xffffff, map: 'turf', rough: 1 }, grassTuft: { color: 0x5a7a2e, rough: 1 }, bark: { color: 0x3a2a1c },
  frame: { color: 0xe8e2d4 }, door: { color: 0x5a3a24, map: 'planks' }, dark: { color: 0x2e2218 }, iron: { color: 0x3c3c40, metal: 0.7, rough: 0.45 },
  window: { color: 0x2a3a44, rough: 0.08, metal: 0.4, emissive: 0xffb050, emissiveIntensity: 0.12 },
  ember: { color: 0xff7a2a, emissive: 0xff5a10, emissiveIntensity: 2.5 }, leather: { color: 0x5a3a22 },
  waterDark: { color: 0x10202a, rough: 0.1 }, boat: { color: 0xffffff, map: 'log' }, boatInside: { color: 0xb89a70, map: 'planks' },
  soil: { color: 0x4e3a28, rough: 1 }, crop: { color: 0x4a7a32 }, hay: { color: 0xc8a85a, rough: 1 },
  pine: { color: 0x2c4a2c }, birchBark: { color: 0xffffff, map: 'birch' }, birchLeaf: { color: 0x6a8e3a }, bush: { color: 0x4a6a30 },
}, d => std({
  color: d.color, map: d.map ? T()[d.map] : null, roughness: d.rough ?? 0.85, metalness: d.metal ?? 0,
  emissive: d.emissive ?? 0, emissiveIntensity: d.emissiveIntensity ?? 1, flatShading: !!d.flat,
}));

const cloth = materialSet({ default: {} }, (d, kind) => {
  const k = kind.split('#')[0];
  if (k === 'shine') return new THREE.MeshBasicMaterial({ color: 0xffffff });
  if (k === 'blush') return new THREE.MeshBasicMaterial({ color: d.color, transparent: true, opacity: 0.28, depthWrite: false });
  const o = { color: d.color, roughness: 0.9 };
  if (k === 'eye') Object.assign(o, { roughness: 0.15 });
  if (k === 'lip') o.roughness = 0.5;
  if (k === 'hair') Object.assign(o, { roughness: 0.65 });
  if (k === 'leather') Object.assign(o, { roughness: 0.6 });
  if (['top', 'bottom', 'dress', 'linen', 'scarf'].includes(k)) o.map = T().weave;
  if (['wool', 'knit'].includes(k)) o.map = T().knit;
  if (['dress', 'linen', 'leather'].includes(k)) o.side = THREE.DoubleSide;
  return std(o);
});

export default {
  id: 'forfinet', detail: 1,
  mat,
  ground: {
    palette: { grassA: 0x4f6e2a, grassB: 0x6a8434, dry: 0x7e7446, dirt: 0x6e573c, soil: 0x4e3c2a, rock: 0x6e6b66, sand: 0xa0907a, mud: 0x3e3a2e, snow: 0xeef2f4 },
    material: () => std({ vertexColors: true, map: TEX.ground(), roughness: 1 }),
  },
  trees: () => makeTrees('layered', mat),
  water: (scene, world, Q) => buildWater(scene, world, Q, {
    material: std({ color: 0xffffff, roughness: 0.08, metalness: 0.15, transparent: true, opacity: 0.92 }),
    shallow: 0x3e7e78, deep: 0x123444, foam: 0xe8f0f0, foamAmt: 0.55, ripple: 0.35,
  }),
  grass: { tex: () => TEX.grassTuft(36), material: tex => std({ map: tex, alphaTest: 0.45, side: THREE.DoubleSide, roughness: 1 }) },
  body: makeBodyKit({
    prop: 'chunky', seg: 16,
    skin: look => std({ color: look.skin ?? 0xe0b090, roughness: 0.55 }),
    cloth: (color, kind) => cloth(kind + '#' + color, color),
    head: (look, P, mats, K) => chunkyHead(look, P, mats, K, { face: 'full', seg: 18 }),
  }),
  async setup({ renderer, scene, camera, Q }) {
    renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 0.8;
    const sky = await sunAndSky({ renderer, scene, Q, sky: 'physical', sunI: 2.3, hemi: [0xc8dcff, 0x4a4630, 0.35], fog: [0xb4c6d2, 0.0055] });
    return { update: (dt, t, p) => sky.follow(p), render: () => renderer.render(scene, camera) };
  },
};
