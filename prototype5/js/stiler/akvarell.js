// Akvarell: a storybook in watercolour. The scene is lit softly and drawn with the refined game look, then a
// full-screen filter paints it: soft colour patches, pigment that gathers at the edges, ink lines, paper grain.
import * as THREE from 'three';
import { materialSet, TEX, sunAndSky } from './felles.js';
import { makeBodyKit } from '../body.js';
import { chunkyHead } from '../heads.js';
import { makeTrees } from '../trees.js';
import { buildWater } from '../water.js';
import { canvasTex } from '../terrain.js';

const lam = (o = {}) => new THREE.MeshLambertMaterial(o);
const mat = materialSet({
  default: { color: 0x888888 },
  log: { color: 0xb08a62 }, logRed: { color: 0xc0604a }, logEnd: { color: 0xe8cfa0 }, plank: { color: 0xc0a07a }, shingle: { color: 0x7a5a4a },
  greyWood: { color: 0xa8a090 }, stone: { color: 0xa8a49c }, rock: { color: 0x9a988e }, turf: { color: 0x8aa858 }, grassTuft: { color: 0x7a9a4a },
  bark: { color: 0x6a5240 }, frame: { color: 0xf4efe2 }, door: { color: 0x7a5238 }, dark: { color: 0x4a3a30 }, iron: { color: 0x5a5a62 },
  window: { color: 0x7a9ab0, emissive: 0x302010 }, ember: { color: 0xffa050, emissive: 0xff6a20 }, leather: { color: 0x7a5a3a },
  waterDark: { color: 0x3a5a6a }, boat: { color: 0xb08a62 }, boatInside: { color: 0xd8b88a }, soil: { color: 0x8a6a4a }, crop: { color: 0x7aa04a },
  hay: { color: 0xe0c880 }, pine: { color: 0x4a7a5a }, birchBark: { color: 0xf2eee4 }, birchLeaf: { color: 0xa8c870 }, bush: { color: 0x7aa05a },
}, d => lam({ color: d.color, emissive: d.emissive ?? 0 }));
const cloth = materialSet({ default: {} }, (d, kind) => {
  const k = kind.split('#')[0];
  if (k === 'shine') return new THREE.MeshBasicMaterial({ color: 0xffffff });
  if (k === 'blush') return new THREE.MeshBasicMaterial({ color: d.color, transparent: true, opacity: 0.35, depthWrite: false });
  return lam({ color: d.color, side: ['dress', 'linen', 'leather'].includes(k) ? THREE.DoubleSide : THREE.FrontSide });
});

const PAINT = {
  uniforms: { tColor: { value: null }, tPaper: { value: null }, uRes: { value: new THREE.Vector2() }, uStrong: { value: 1 } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
  fragmentShader: `uniform sampler2D tColor; uniform sampler2D tPaper; uniform vec2 uRes; uniform float uStrong; varying vec2 vUv;
    float lum(vec3 c) { return dot(c, vec3(0.299, 0.587, 0.114)); }
    void main() {
      vec2 px = 1.0 / uRes;
      vec3 paper = texture2D(tPaper, vUv * uRes / 512.0).rgb;
      vec2 uv = vUv + (paper.rg - 0.5) * px * 3.0;                 // the paper makes the paint wobble
      // soft patches: average of a small cross, then a gentle posterisation
      vec3 c = texture2D(tColor, uv).rgb * 0.4;
      vec3 blur = vec3(0.0);
      for (int i = 0; i < 8; i++) {
        float a = float(i) * 0.785398;
        blur += texture2D(tColor, uv + vec2(cos(a), sin(a)) * px * 3.5).rgb;
      }
      blur /= 8.0; c += blur * 0.6;
      c = mix(vec3(lum(c)), c, 1.35);                              // richer pigment
      vec3 post = floor(c * 6.0 + 0.5) / 6.0; c = mix(c, post, 0.38 * uStrong);
      // pigment gathers at the edge of a wash: darker where the colour is darker than its neighbourhood
      float wet = clamp((lum(blur) - lum(c)) * 4.0, 0.0, 1.0);
      c *= 1.0 - wet * 0.25;
      // ink lines from a Sobel filter on the brightness
      float tl = lum(texture2D(tColor, uv + px * vec2(-1, 1)).rgb), t = lum(texture2D(tColor, uv + px * vec2(0, 1)).rgb), tr = lum(texture2D(tColor, uv + px * vec2(1, 1)).rgb);
      float l = lum(texture2D(tColor, uv + px * vec2(-1, 0)).rgb), r = lum(texture2D(tColor, uv + px * vec2(1, 0)).rgb);
      float bl = lum(texture2D(tColor, uv + px * vec2(-1, -1)).rgb), b = lum(texture2D(tColor, uv + px * vec2(0, -1)).rgb), br = lum(texture2D(tColor, uv + px * vec2(1, -1)).rgb);
      float gx = -tl - 2.0 * l - bl + tr + 2.0 * r + br, gy = -tl - 2.0 * t - tr + bl + 2.0 * b + br;
      float edge = smoothstep(0.06, 0.3, sqrt(gx * gx + gy * gy));
      c = mix(c, c * vec3(0.42, 0.36, 0.34), edge * 0.7 * uStrong);
      // granulation and paper
      c *= mix(1.0, paper.b * 1.15, 0.35);
      c = mix(c, vec3(0.97, 0.95, 0.9), 0.05);                     // watercolour is transparent: the paper shines through
      float vig = smoothstep(0.95, 0.35, length(vUv - 0.5));
      c *= mix(0.86, 1.0, vig);
      gl_FragColor = vec4(c, 1.0);
      #include <colorspace_fragment>
    }`,
};

export default {
  id: 'akvarell', detail: 1, noAA: false,
  mat,
  ground: {
    palette: { grassA: 0x8aaa5a, grassB: 0xa8bc6a, dry: 0xc8c088, dirt: 0xc8a880, soil: 0x9a7a58, rock: 0xa8a49a, sand: 0xe8d8b0, mud: 0x8a8070, snow: 0xffffff },
    material: () => lam({ vertexColors: true }),
  },
  trees: () => makeTrees('layered', mat),
  water: (scene, world, Q) => buildWater(scene, world, Q, { material: lam({ color: 0xffffff }), shallow: 0x9ad0c8, deep: 0x4a8aaa, foam: 0xffffff, foamAmt: 0.7, ripple: 0.15 }),
  grass: { tex: () => TEX.grassTuft(30, 1.4), material: t => lam({ map: t, alphaTest: 0.5, side: THREE.DoubleSide }) },
  body: makeBodyKit({
    prop: 'chunky', seg: 14,
    // skin is lit almost flat: a strong light/shade split on a face turns into two washes and an ink line,
    // which reads as a mask
    skin: look => { const c = new THREE.Color(look.skin ?? 0xe0b090); return lam({ color: c.clone().multiplyScalar(0.5), emissive: c.clone().multiplyScalar(0.5) }); },
    cloth: (color, kind) => cloth(kind + '#' + color, color),
    head: (look, P, mats, K) => chunkyHead(look, P, mats, K, { face: 'full', seg: 14 }),
  }),
  async setup({ renderer, scene, camera, Q }) {
    renderer.toneMapping = THREE.NoToneMapping;
    const s = await sunAndSky({ renderer, scene, Q, sky: 'gradient', grad: { top: '#9cc4e4', mid: '#f4ead8', bottom: '#e8e0cc' },
      sunI: 2.4, sunColor: 0xfff2dc, hemi: [0xdde8f4, 0x8a8060, 1.0], fog: [0xece4d4, 0.0045] });
    const paper = canvasTex(512, (ctx, w, h) => {
      const img = ctx.createImageData(w, h);
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
        const i = (y * w + x) * 4;
        const fib = Math.sin(x * 0.9 + Math.sin(y * 0.13) * 3) * 0.5 + 0.5;
        const n = Math.random();
        img.data[i] = 110 + Math.random() * 40 | 0; img.data[i + 1] = 110 + Math.random() * 40 | 0;
        img.data[i + 2] = 200 + (n * 0.6 + fib * 0.4) * 55 | 0; img.data[i + 3] = 255;
      }
      ctx.putImageData(img, 0, 0);
      // blur a little so the grain has soft blobs
      ctx.filter = 'blur(1.2px)'; ctx.drawImage(ctx.canvas, 0, 0); ctx.filter = 'none';
    }, { srgb: false });
    const size = new THREE.Vector2(); renderer.getDrawingBufferSize(size);
    const rt = new THREE.WebGLRenderTarget(size.x, size.y, { samples: Q.antialias ? 4 : 0 });
    const quadMat = new THREE.ShaderMaterial({ ...PAINT, uniforms: THREE.UniformsUtils.clone(PAINT.uniforms), depthTest: false, depthWrite: false });
    quadMat.uniforms.tColor.value = rt.texture; quadMat.uniforms.tPaper.value = paper; quadMat.uniforms.uRes.value.copy(size);
    const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), quadMat); quad.frustumCulled = false;
    const post = new THREE.Scene(); post.add(quad);
    const ortho = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    return {
      update: (dt, t, p) => s.follow(p),
      render() {
        renderer.setRenderTarget(rt); renderer.render(scene, camera);
        renderer.setRenderTarget(null); renderer.render(post, ortho);
      },
      resize() { renderer.getDrawingBufferSize(size); rt.setSize(size.x, size.y); quadMat.uniforms.uRes.value.copy(size); },
    };
  },
};
