import * as THREE from 'three';

export interface TattvaPBRSet {
  obsidianMap: THREE.CanvasTexture;
  obsidianNormal: THREE.CanvasTexture;
  obsidianRoughness: THREE.CanvasTexture;
  slateMap: THREE.CanvasTexture;
  slateNormal: THREE.CanvasTexture;
  slateRoughness: THREE.CanvasTexture;
  metalRoughness: THREE.CanvasTexture;
  metalNormal: THREE.CanvasTexture;
  tripundraMap: THREE.CanvasTexture;
  tripundraNormal: THREE.CanvasTexture;
  tripundraRoughness: THREE.CanvasTexture;
  binduMap: THREE.CanvasTexture;
  binduNormal: THREE.CanvasTexture;
  dispose: () => void;
}

function hash2d(x: number, y: number, seed = 17): number {
  const n = Math.sin(x * 127.1 + y * 311.7 + seed * 74.7) * 43758.5453123;
  return n - Math.floor(n);
}

/**
 * Tileable value noise in [0, 1] for seamless organic stone grain & weathering.
 */
function tileNoise(u: number, v: number, freq: number, seed: number): number {
  const fx = u * freq;
  const fy = v * freq;
  const x0 = Math.floor(fx);
  const y0 = Math.floor(fy);
  const tx = fx - x0;
  const ty = fy - y0;
  const sx = tx * tx * (3 - 2 * tx);
  const sy = ty * ty * (3 - 2 * ty);

  const w = (n: number) => ((n % freq) + freq) % freq;
  const a = hash2d(w(x0), w(y0), seed);
  const b = hash2d(w(x0 + 1), w(y0), seed);
  const c = hash2d(w(x0), w(y0 + 1), seed);
  const d = hash2d(w(x0 + 1), w(y0 + 1), seed);

  const top = a + (b - a) * sx;
  const bot = c + (d - c) * sx;
  return top + (bot - top) * sy;
}

function tileFbm(u: number, v: number, baseFreq: number, seed: number): number {
  let sum = 0;
  let amp = 0.52;
  let freq = baseFreq;
  for (let o = 0; o < 4; o++) {
    sum += tileNoise(u, v, freq, seed + o * 31) * amp;
    freq *= 2;
    amp *= 0.5;
  }
  return sum;
}

function buildNormalFromHeight(
  heightField: Float32Array,
  size: number,
  strength: number
): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const img = ctx.createImageData(size, size);
  const data = img.data;

  const sample = (x: number, y: number) => {
    const wx = ((x % size) + size) % size;
    const wy = ((y % size) + size) % size;
    return heightField[wy * size + wx];
  };

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const l = sample(x - 1, y);
      const r = sample(x + 1, y);
      const u = sample(x, y - 1);
      const d = sample(x, y + 1);

      const dx = (r - l) * strength;
      const dy = (d - u) * strength;
      const dz = 1.0;
      const invLen = 1.0 / Math.sqrt(dx * dx + dy * dy + dz * dz);

      const idx = (y * size + x) * 4;
      data[idx] = Math.round(((-dx * invLen) * 0.5 + 0.5) * 255);
      data[idx + 1] = Math.round(((-dy * invLen) * 0.5 + 0.5) * 255);
      data[idx + 2] = Math.round(((dz * invLen) * 0.5 + 0.5) * 255);
      data[idx + 3] = 255;
    }
  }

  ctx.putImageData(img, 0, 0);
  return canvas;
}

function makeCanvasTexture(
  canvas: HTMLCanvasElement,
  isColor: boolean,
  anisotropy: number,
  repeatX = 1,
  repeatY = 1,
  clampEdge = false
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = clampEdge ? THREE.ClampToEdgeWrapping : THREE.RepeatWrapping;
  tex.wrapT = clampEdge ? THREE.ClampToEdgeWrapping : THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = anisotropy;
  if (isColor) {
    tex.colorSpace = THREE.SRGBColorSpace;
  }
  tex.needsUpdate = true;
  return tex;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

/**
 * Generates authentic stone-embedded Vibhūti (sacred Bhasma ash) Tripundra maps
 * with organic hand-brushed ash density, mineral break-up, and feathered ends,
 * plus matte Kumkuma/Roli Bindu pigment maps.
 */
function buildTripundraCanvases(size: number): {
  tripundraAlb: HTMLCanvasElement;
  tripundraRough: HTMLCanvasElement;
  tripundraNorm: HTMLCanvasElement;
  binduAlb: HTMLCanvasElement;
  binduNorm: HTMLCanvasElement;
} {
  const tripundraAlb = document.createElement('canvas');
  tripundraAlb.width = size;
  tripundraAlb.height = size;
  const triCtx = tripundraAlb.getContext('2d')!;
  const triImg = triCtx.createImageData(size, size);

  const tripundraRough = document.createElement('canvas');
  tripundraRough.width = size;
  tripundraRough.height = size;
  const triRoughCtx = tripundraRough.getContext('2d')!;
  const triRoughImg = triRoughCtx.createImageData(size, size);

  const binduAlb = document.createElement('canvas');
  binduAlb.width = size;
  binduAlb.height = size;
  const binCtx = binduAlb.getContext('2d')!;
  const binImg = binCtx.createImageData(size, size);

  const triHeight = new Float32Array(size * size);
  const binHeight = new Float32Array(size * size);

  const lineCenters = [0.28, 0.50, 0.72];
  const halfWidths = [0.37, 0.41, 0.35];

  for (let y = 0; y < size; y++) {
    const v = y / size;
    for (let x = 0; x < size; x++) {
      const u = x / size;
      const cx = u - 0.5;

      const noiseFine = hash2d(x, y, 103);
      const stonePore = tileFbm(u, v, 24, 151);
      const streak = Math.sin(v * 200 + Math.sin(u * 12) * 1.6) * 0.5 + 0.5;
      const horizontalSweep = (tileNoise(u, v, 14, 191) - 0.5) * 0.25;

      let bhasmaAlpha = 0;
      let ridgeHeight = 0;

      for (let l = 0; l < 3; l++) {
        const tipCurve = -0.022 * (cx * cx * 4.0);
        const lineY = lineCenters[l] + tipCurve + horizontalSweep * 0.005;
        const maxHalfW = halfWidths[l];
        const absX = Math.abs(cx);

        if (absX < maxHalfW) {
          const xNorm = absX / maxHalfW;
          const endTaper = 1.0 - smoothstep(0.52, 1.0, xNorm);
          const halfThick = 0.050 * (0.45 + 0.55 * Math.sqrt(endTaper));
          const dy = Math.abs(v - lineY);

          const grainEdge = (stonePore - 0.5) * 0.016 + (noiseFine - 0.5) * 0.008;
          const lineCov = 1.0 - smoothstep(halfThick * 0.42, halfThick + grainEdge, dy);
          // Mineral stone pores show slightly through thin Bhasma ash so it never looks like a vinyl sticker
          const poreMod = 0.68 + 0.32 * smoothstep(0.25, 0.78, stonePore);
          const powderyFade = endTaper * poreMod * (0.74 + 0.26 * streak);
          const cov = lineCov * powderyFade;
          if (cov > bhasmaAlpha) {
            bhasmaAlpha = cov;
            ridgeHeight = Math.max(ridgeHeight, lineCov * endTaper * (0.72 + noiseFine * 0.28));
          }
        }
      }

      // Natural muted chalky sacred Vibhūti ash (warm mineral ivory-gray, never blown-out pure white)
      const ashTone = 188 + Math.round((streak * 14 + (stonePore - 0.5) * 20 + (noiseFine - 0.5) * 18) * ridgeHeight);
      const r = Math.min(224, Math.max(152, ashTone + 4));
      const g = Math.min(218, Math.max(148, ashTone));
      const b = Math.min(208, Math.max(138, ashTone - 8));

      const idx = (y * size + x) * 4;
      triImg.data[idx] = r;
      triImg.data[idx + 1] = g;
      triImg.data[idx + 2] = b;
      triImg.data[idx + 3] = Math.round(Math.max(0, Math.min(1, bhasmaAlpha * 0.94)) * 255);
      triHeight[y * size + x] = ridgeHeight;

      // Very matte powdery ash roughness (0.88 - 0.97)
      const rByte = Math.round(Math.max(224, Math.min(250, 234 + (1 - streak) * 10 + (noiseFine - 0.5) * 10)));
      triRoughImg.data[idx] = rByte;
      triRoughImg.data[idx + 1] = rByte;
      triRoughImg.data[idx + 2] = rByte;
      triRoughImg.data[idx + 3] = 255;

      // Muted organic Kumkuma / Roli Bindu nested neatly on center line
      const dyBindu = (v - 0.5) * 1.12;
      const distBindu = Math.hypot(cx * 1.38, dyBindu);
      const coreCov = 1.0 - smoothstep(0.062, 0.082 + (noiseFine - 0.5) * 0.007, distBindu);
      const haldiRim =
        smoothstep(0.068, 0.080, distBindu) * (1.0 - smoothstep(0.084, 0.104, distBindu));

      const bAlpha = Math.max(coreCov, haldiRim * 0.72) * (0.82 + 0.18 * stonePore);
      const grain = (noiseFine - 0.5) * 16;
      const kumR = Math.round(Math.min(198, Math.max(105, 168 + grain)));
      const kumG = Math.round(Math.min(82, Math.max(14, 28 + grain * 0.35)));
      const kumB = Math.round(Math.min(54, Math.max(10, 18 + grain * 0.25)));

      const chanR = 186;
      const chanG = 118;
      const chanB = 34;

      const mixRim = coreCov > 0.35 ? 0 : haldiRim;
      binImg.data[idx] = Math.round(kumR * (1 - mixRim) + chanR * mixRim);
      binImg.data[idx + 1] = Math.round(kumG * (1 - mixRim) + chanG * mixRim);
      binImg.data[idx + 2] = Math.round(kumB * (1 - mixRim) + chanB * mixRim);
      binImg.data[idx + 3] = Math.round(Math.max(0, Math.min(1, bAlpha)) * 255);
      binHeight[y * size + x] = coreCov * 0.88 + haldiRim * 0.30;
    }
  }

  triCtx.putImageData(triImg, 0, 0);
  triRoughCtx.putImageData(triRoughImg, 0, 0);
  binCtx.putImageData(binImg, 0, 0);

  const tripundraNorm = buildNormalFromHeight(triHeight, size, 2.2);
  const binduNorm = buildNormalFromHeight(binHeight, size, 2.0);

  return { tripundraAlb, tripundraRough, tripundraNorm, binduAlb, binduNorm };
}

/**
 * Generates heavy, anti-toy multi-scale weathered stone PBR textures:
 * 1. Dark Krishna-Śilā Basalt Stone (multi-scale mineral FBM, micro-pitting, uneven roughness 0.55–0.88)
 * 2. Hand-Chiseled Temple Granite (roughness 0.65–0.92, granite crystal grain & subtle tool marks)
 * 3. Aged Oxidized Dark Bronze Accent Maps (matte patina roughness)
 * 4. Stone-Embedded Sacred Vibhūti Tripundra & Kumkuma Bindu
 */
export function createTattvaPBRSet(
  renderer: THREE.WebGLRenderer,
  size = 512
): TattvaPBRSet {
  const maxAniso = Math.min(8, renderer.capabilities.getMaxAnisotropy() || 1);

  // 1. Heavy Weathered Krishna-Śilā Basalt Stone (Lingam Body)
  const obsAlbCanvas = document.createElement('canvas');
  obsAlbCanvas.width = size;
  obsAlbCanvas.height = size;
  const obsAlbCtx = obsAlbCanvas.getContext('2d')!;
  const obsAlbImg = obsAlbCtx.createImageData(size, size);

  const obsRoughCanvas = document.createElement('canvas');
  obsRoughCanvas.width = size;
  obsRoughCanvas.height = size;
  const obsRoughCtx = obsRoughCanvas.getContext('2d')!;
  const obsRoughImg = obsRoughCtx.createImageData(size, size);

  const obsHeight = new Float32Array(size * size);

  for (let y = 0; y < size; y++) {
    const vNorm = y / size;
    for (let x = 0; x < size; x++) {
      const uNorm = x / size;

      // Multi-scale volcanic basalt FBM + subtle organic quartz veining + natural pitting
      const macroStone = tileFbm(uNorm, vNorm, 6, 19);
      const midGranite = tileFbm(uNorm, vNorm, 18, 43);
      const fineGrain = hash2d(x, y, 71);
      const pitChance = hash2d(Math.floor(x / 2), Math.floor(y / 2), 83);
      const microPit = pitChance > 0.945 ? -0.38 * (pitChance - 0.945) * 18.0 : 0.0;
      const mineralSpeck = fineGrain > 0.985 ? 0.24 : 0.0;

      // Height combines macro stone undulation, fine basalt crystals, and micro-pits
      const h =
        0.5 +
        (macroStone - 0.5) * 0.42 +
        (midGranite - 0.5) * 0.34 +
        (fineGrain - 0.5) * 0.14 +
        microPit * 0.45;
      obsHeight[y * size + x] = h;

      // Charcoal-slate mineral albedo with warm/cool mineral speck variation (readable, never pure black)
      const pitDarken = microPit < -0.05 ? microPit * 20 : 0;
      const baseVal =
        58 +
        Math.round((macroStone - 0.5) * 22 + (midGranite - 0.5) * 18 + mineralSpeck * 34 + pitDarken);
      const r = Math.max(32, Math.min(98, baseVal + 1));
      const g = Math.max(34, Math.min(100, baseVal + 2));
      const b = Math.max(38, Math.min(108, baseVal + 6));

      const idx = (y * size + x) * 4;
      obsAlbImg.data[idx] = r;
      obsAlbImg.data[idx + 1] = g;
      obsAlbImg.data[idx + 2] = b;
      obsAlbImg.data[idx + 3] = 255;

      // Balanced stone roughness (0.44 - 0.78) so crown polish highlights glide over matte mineral pores
      const wornSpot = smoothstep(0.42, 0.72, macroStone);
      const roughNorm = 0.62 - wornSpot * 0.16 + (midGranite - 0.5) * 0.14 + (microPit < -0.05 ? 0.12 : 0);
      const roughByte = Math.round(Math.max(112, Math.min(200, roughNorm * 255)));
      obsRoughImg.data[idx] = roughByte;
      obsRoughImg.data[idx + 1] = roughByte;
      obsRoughImg.data[idx + 2] = roughByte;
      obsRoughImg.data[idx + 3] = 255;
    }
  }
  obsAlbCtx.putImageData(obsAlbImg, 0, 0);
  obsRoughCtx.putImageData(obsRoughImg, 0, 0);
  const obsNormalCanvas = buildNormalFromHeight(obsHeight, size, 3.15);

  // 2. Hand-Chiseled Temple Granite (Pīṭha Base & Jaladhāri Spout)
  const slateAlbCanvas = document.createElement('canvas');
  slateAlbCanvas.width = size;
  slateAlbCanvas.height = size;
  const slateAlbCtx = slateAlbCanvas.getContext('2d')!;
  const slateAlbImg = slateAlbCtx.createImageData(size, size);

  const slateRoughCanvas = document.createElement('canvas');
  slateRoughCanvas.width = size;
  slateRoughCanvas.height = size;
  const slateRoughCtx = slateRoughCanvas.getContext('2d')!;
  const slateRoughImg = slateRoughCtx.createImageData(size, size);

  const slateHeight = new Float32Array(size * size);

  for (let y = 0; y < size; y++) {
    const vNorm = y / size;
    for (let x = 0; x < size; x++) {
      const uNorm = x / size;
      const blockTone = tileFbm(uNorm, vNorm, 8, 107);
      const graniteGrain = tileFbm(uNorm, vNorm, 28, 131);
      const chiselBand = Math.sin(vNorm * Math.PI * 24 + blockTone * 2.2) * 0.08;
      const pit = hash2d(Math.floor(x / 2), Math.floor(y / 2), 149) > 0.93 ? -0.28 : 0;

      const h = 0.5 + (blockTone - 0.5) * 0.35 + (graniteGrain - 0.5) * 0.38 + chiselBand + pit * 0.35;
      slateHeight[y * size + x] = h;

      const idx = (y * size + x) * 4;
      const shade =
        52 +
        Math.round((blockTone - 0.5) * 20 + (graniteGrain - 0.5) * 20 + (pit < 0 ? -9 : 0));
      slateAlbImg.data[idx] = Math.max(28, Math.min(92, shade + 2));
      slateAlbImg.data[idx + 1] = Math.max(29, Math.min(94, shade + 2));
      slateAlbImg.data[idx + 2] = Math.max(32, Math.min(98, shade + 5));
      slateAlbImg.data[idx + 3] = 255;

      // Chiseled temple granite roughness (0.50 - 0.83) leaving rims subtle & crevices matte
      const rNorm = 0.68 - smoothstep(0.4, 0.75, blockTone) * 0.14 + (graniteGrain - 0.5) * 0.14 + (pit < 0 ? 0.10 : 0);
      const roughByte = Math.round(Math.max(128, Math.min(212, rNorm * 255)));
      slateRoughImg.data[idx] = roughByte;
      slateRoughImg.data[idx + 1] = roughByte;
      slateRoughImg.data[idx + 2] = roughByte;
      slateRoughImg.data[idx + 3] = 255;
    }
  }
  slateAlbCtx.putImageData(slateAlbImg, 0, 0);
  slateRoughCtx.putImageData(slateRoughImg, 0, 0);
  const slateNormalCanvas = buildNormalFromHeight(slateHeight, size, 3.0);

  // 3. Weathered Dark Oxidized Bronze / Patina Grain
  const metalRoughCanvas = document.createElement('canvas');
  metalRoughCanvas.width = size;
  metalRoughCanvas.height = size;
  const metalRoughCtx = metalRoughCanvas.getContext('2d')!;
  const metalRoughImg = metalRoughCtx.createImageData(size, size);
  const metalHeight = new Float32Array(size * size);

  for (let y = 0; y < size; y++) {
    const band = (hash2d(7, y, 89) - 0.5) * 0.45;
    for (let x = 0; x < size; x++) {
      const patina = tileFbm(x / size, y / size, 12, 211);
      const h = 0.5 + (band + (patina - 0.5) * 0.55) * 0.35;
      metalHeight[y * size + x] = h;
      const idx = (y * size + x) * 4;
      const rByte = Math.round(Math.max(110, Math.min(205, 148 + (patina - 0.5) * 65 + band * 24)));
      metalRoughImg.data[idx] = rByte;
      metalRoughImg.data[idx + 1] = rByte;
      metalRoughImg.data[idx + 2] = rByte;
      metalRoughImg.data[idx + 3] = 255;
    }
  }
  metalRoughCtx.putImageData(metalRoughImg, 0, 0);
  const metalNormalCanvas = buildNormalFromHeight(metalHeight, size, 1.4);

  // 4. Sacred Vibhūti Tripundra & Kumkuma Maps
  const triCanvases = buildTripundraCanvases(size);

  const obsidianMap = makeCanvasTexture(obsAlbCanvas, true, maxAniso, 2, 2);
  const obsidianNormal = makeCanvasTexture(obsNormalCanvas, false, maxAniso, 2, 2);
  const obsidianRoughness = makeCanvasTexture(obsRoughCanvas, false, maxAniso, 2, 2);

  const slateMap = makeCanvasTexture(slateAlbCanvas, true, maxAniso, 3, 2);
  const slateNormal = makeCanvasTexture(slateNormalCanvas, false, maxAniso, 3, 2);
  const slateRoughness = makeCanvasTexture(slateRoughCanvas, false, maxAniso, 3, 2);

  const metalRoughness = makeCanvasTexture(metalRoughCanvas, false, maxAniso, 4, 1);
  const metalNormal = makeCanvasTexture(metalNormalCanvas, false, maxAniso, 4, 1);

  const tripundraMap = makeCanvasTexture(triCanvases.tripundraAlb, true, maxAniso, 1, 1, true);
  const tripundraNormal = makeCanvasTexture(triCanvases.tripundraNorm, false, maxAniso, 1, 1, true);
  const tripundraRoughness = makeCanvasTexture(triCanvases.tripundraRough, false, maxAniso, 1, 1, true);
  const binduMap = makeCanvasTexture(triCanvases.binduAlb, true, maxAniso, 1, 1, true);
  const binduNormal = makeCanvasTexture(triCanvases.binduNorm, false, maxAniso, 1, 1, true);

  return {
    obsidianMap,
    obsidianNormal,
    obsidianRoughness,
    slateMap,
    slateNormal,
    slateRoughness,
    metalRoughness,
    metalNormal,
    tripundraMap,
    tripundraNormal,
    tripundraRoughness,
    binduMap,
    binduNormal,
    dispose: () => {
      obsidianMap.dispose();
      obsidianNormal.dispose();
      obsidianRoughness.dispose();
      slateMap.dispose();
      slateNormal.dispose();
      slateRoughness.dispose();
      metalRoughness.dispose();
      metalNormal.dispose();
      tripundraMap.dispose();
      tripundraNormal.dispose();
      tripundraRoughness.dispose();
      binduMap.dispose();
      binduNormal.dispose();
    },
  };
}
