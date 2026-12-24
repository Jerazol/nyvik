// Quality presets, hardware detection and dynamic resolution.
// Everything expensive in the game reads its budget from the active preset.

export const PRESETS = {
  lav: {
    label: 'Lav', pixelRatio: 1, antialias: false, shadows: false, shadowSize: 0, softShadows: false,
    terrainSeg: 90, trees: 200, rocks: 60, grass: 0, grain: 900, sky: 'simple', fog: 0.017, far: 230, animDist: 26, fireLight: false,
  },
  middels: {
    label: 'Middels', pixelRatio: 1.25, antialias: true, shadows: true, shadowSize: 1024, softShadows: false,
    terrainSeg: 128, trees: 420, rocks: 120, grass: 9000, grain: 2200, sky: 'physical', fog: 0.011, far: 420, animDist: 45, fireLight: true,
  },
  hoy: {
    label: 'Høy', pixelRatio: 1.75, antialias: true, shadows: true, shadowSize: 2048, softShadows: true,
    terrainSeg: 170, trees: 800, rocks: 200, grass: 24000, grain: 4500, sky: 'physical', fog: 0.008, far: 600, animDist: 70, fireLight: true,
  },
};

const KEY = 'nyvik-kvalitet';

// Rough guess from the GPU name, core count and memory. Errs on the low side:
// a game that runs smoothly on «Lav» is better than a pretty slideshow.
export function detectQuality() {
  const cores = navigator.hardwareConcurrency || 4;
  const mem = navigator.deviceMemory || 8;
  let gpu = '';
  try {
    const gl = document.createElement('canvas').getContext('webgl');
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    gpu = ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER);
    gl.getExtension('WEBGL_lose_context')?.loseContext();
  } catch { /* no WebGL info */ }
  const software = /swiftshader|llvmpipe|software|basic render/i.test(gpu);
  const discrete = /nvidia|geforce|rtx|gtx|radeon rx|radeon pro|arc a\d/i.test(gpu);
  const appleSilicon = /apple m\d/i.test(gpu);
  if (software || cores <= 2 || mem <= 2) return 'lav';
  if ((discrete && cores >= 6) || (appleSilicon && cores >= 8)) return 'hoy';
  if (/intel.*(hd|uhd) graphics/i.test(gpu) && cores <= 4) return 'lav';
  if (/mali|adreno|powervr/i.test(gpu)) return 'lav';
  return 'middels';
}

export const qualitySetting = () => { try { return localStorage.getItem(KEY) || 'auto'; } catch { return 'auto'; } };
export const setQualitySetting = v => { try { localStorage.setItem(KEY, v); } catch { /* storage blocked */ } };
export function activeQuality() {
  const s = qualitySetting();
  return PRESETS[s] ? s : detectQuality();
}

// Lowers the render resolution when the frame rate drops, and raises it again
// when there is headroom. Cheap and very effective on weak integrated GPUs.
export class DynamicResolution {
  constructor(renderer, max) {
    this.renderer = renderer;
    this.max = Math.min(max, window.devicePixelRatio || 1);
    this.min = 0.6;
    this.ratio = this.max;
    this.acc = 0; this.frames = 0; this.cool = 2;
    this.fps = 60;
    renderer.setPixelRatio(this.ratio);
  }
  update(dt) {
    this.acc += dt; this.frames++;
    if (this.acc < 1) return;
    this.fps = this.frames / this.acc;
    this.acc = 0; this.frames = 0;
    if ((this.cool -= 1) > 0) return;
    let next = this.ratio;
    if (this.fps < 28) next = Math.max(this.min, this.ratio - 0.15);
    else if (this.fps > 55) next = Math.min(this.max, this.ratio + 0.1);
    if (Math.abs(next - this.ratio) > 0.01) {
      this.ratio = next;
      this.renderer.setPixelRatio(next);
      this.cool = 3; // wait a few seconds before judging again
    }
  }
}
