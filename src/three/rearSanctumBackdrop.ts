import * as THREE from 'three';
import { type AcousticNodePalette } from './resonanceState';

export interface RearSanctumBackdropAssembly {
  group: THREE.Group;
  update: (
    elapsed: number,
    pulse: number,
    pointerX: number,
    pointerY: number,
    scrollNorm: number,
    audioActive: number
  ) => void;
  setPalette: (palette: AcousticNodePalette) => void;
  setPixelRatio: (pixelRatio: number) => void;
  dispose: () => void;
}

function seededRand(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

const GLSL_NOISE_HELPERS = `
float hash21(vec2 p) {
  p = fract(p * vec2(127.1, 311.7));
  p += dot(p, p + 34.45);
  return fract(p.x * p.y);
}

float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
    mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm(vec2 p) {
  float sum = 0.0;
  float amp = 0.52;
  mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
  for (int i = 0; i < 4; i++) {
    sum += amp * vnoise(p);
    p = rot * p * 2.03 + vec2(7.3, 11.1);
    amp *= 0.5;
  }
  return sum;
}
`;

/**
 * Layer A Shader:
 * - Luminous domain-warped cosmic nebula glow fanning softly behind the Shivalinga
 * - Soft diagonal sanctuary clerestory light-shafts streaming from upper right
 * - Organic crown silhouette separation glow + gossamer Spanda harmonic ripples
 */
const RAYS_RIPPLES_VERTEX = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const RAYS_RIPPLES_FRAGMENT = `
varying vec2 vUv;
uniform float uTime;
uniform float uPulse;
uniform float uAudioActive;
uniform vec2 uParallax;
uniform vec3 uAmberColor;
uniform vec3 uSecondaryColor;
uniform vec3 uVoidColor;

${GLSL_NOISE_HELPERS}

void main() {
  vec2 p = (vUv - 0.5) * 2.0;
  float edgeMask = 1.0 - smoothstep(0.40, 1.0, length(p * vec2(0.84, 0.96)));
  if (edgeMask < 0.002) discard;

  vec2 crownCenter = vec2(uParallax.x * 0.055, 0.14 + uParallax.y * 0.04);
  vec2 d = p - crownCenter;
  float r = length(d);

  // 1. Luminous Cosmic Nebula Glow (multi-octave domain-warped cloud veils behind crown)
  vec2 nebUv = d * vec2(1.35, 1.55) + vec2(uTime * 0.018, -uTime * 0.012);
  float nWarpX = fbm(nebUv + vec2(2.4, 5.1)) - 0.5;
  float nWarpY = fbm(nebUv + vec2(8.7, 1.9)) - 0.5;
  float nebCloudA = fbm(nebUv + vec2(nWarpX, nWarpY) * 1.45);
  float nebCloudB = fbm(nebUv * 1.85 - vec2(nWarpY, nWarpX) * 1.15 + vec2(uTime * 0.014, 3.2));

  float nebEnvelope = exp(-dot(d * vec2(0.92, 1.12), d * vec2(0.92, 1.12)) * 1.18);
  float nebVeil = smoothstep(0.24, 0.84, nebCloudA * 0.65 + nebCloudB * 0.45) * nebEnvelope;
  float nebCore = exp(-r * r * 3.1) * (0.30 + 0.12 * nebCloudB) * (1.0 + 0.18 * uAudioActive + 0.22 * uPulse);
  float nebulaIntensity = nebVeil * (0.48 + 0.16 * uAudioActive + 0.18 * uPulse) + nebCore;

  // 2. Diagonal Sanctuary Clerestory Light-Shafts streaming gracefully from upper-right
  vec2 rayOrigin = vec2(0.66 + uParallax.x * 0.04, 1.08 + uParallax.y * 0.03);
  vec2 rayVec = p - rayOrigin;
  float rayDist = length(rayVec);
  float cA = cos(0.54);
  float sA = sin(0.54);
  vec2 slant = vec2(cA * rayVec.x - sA * rayVec.y, sA * rayVec.x + cA * rayVec.y);

  float shaftPrimary = vnoise(vec2(slant.x * 4.6 + uTime * 0.042, slant.y * 0.85 - uTime * 0.028));
  float shaftSecondary = vnoise(vec2(slant.x * 9.8 - uTime * 0.062, slant.y * 1.35));
  float beamStrength = pow(clamp(shaftPrimary * 0.64 + shaftSecondary * 0.42, 0.0, 1.0), 2.15);
  float beamCone = smoothstep(-1.25, 0.42, -slant.x * 0.65 + 0.42) * exp(-rayDist * 0.66);
  float diagonalRays = beamStrength * beamCone * (0.30 + 0.11 * uAudioActive + 0.13 * uPulse);

  // 3. Organic Crown Backlight Haze + Upper Sanctum Twilight Mist (zero hard edges)
  float crownCoreGlow = exp(-r * r * 5.2) * (0.24 + 0.09 * uAudioActive + 0.13 * uPulse);
  float upperTwilightMist = exp(-pow(p.x * 1.05, 2.0)) * exp(-pow((p.y - 0.34) * 1.35, 2.0)) * 0.22;

  // 4. Whisper-soft concentric Spanda harmonic swells (strictly subordinate to nebula & mist)
  float waveSpeed = 0.78 + uAudioActive * 0.30;
  float rippleWave = 0.5 + 0.5 * sin(r * 21.0 - uTime * waveSpeed);
  float rippleCrests = pow(rippleWave, 3.4) * smoothstep(0.20, 0.44, r) * exp(-r * 2.6);
  float rippleVis = rippleCrests * (0.03 + 0.07 * uAudioActive + 0.075 * uPulse);

  float totalAlpha = (nebulaIntensity * 0.48 + diagonalRays * 0.55 + crownCoreGlow * 0.58 + upperTwilightMist * 0.42 + rippleVis) * edgeMask;
  if (totalAlpha < 0.003) discard;

  // Saturated deep cosmic nebula palette (rich violet-indigo, celestial cyan & warm saffron—no white blowout)
  vec3 rayGold = mix(uAmberColor, vec3(0.92, 0.68, 0.34), 0.30);
  vec3 nebulaIndigo = mix(uVoidColor, vec3(0.18, 0.16, 0.48), 0.62);
  vec3 nebulaLuminous = mix(nebulaIndigo, uSecondaryColor * 0.85, smoothstep(0.28, 0.80, nebCloudB));
  vec3 nebulaCol = mix(nebulaLuminous, rayGold, clamp(nebCore * 1.15 + nebCloudA * 0.18, 0.0, 0.62));

  vec3 col = mix(nebulaCol, rayGold, clamp(diagonalRays * 1.45 + crownCoreGlow * 1.25, 0.0, 0.72));
  col = mix(col, uSecondaryColor * 0.82, clamp(upperTwilightMist + rippleVis * 1.5, 0.0, 0.48));

  gl_FragColor = vec4(col, clamp(totalAlpha, 0.0, 0.28));
}
`;

/**
 * Layer B Shader: Graceful curling sandalwood & loban incense plumes drifting across depth planes.
 */
const PLUME_VERTEX = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const PLUME_FRAGMENT = `
varying vec2 vUv;
uniform float uTime;
uniform float uPulse;
uniform float uAudioActive;
uniform float uSeed;
uniform float uSpeed;
uniform vec2 uParallax;
uniform vec3 uMistColor;
uniform vec3 uAmberColor;
uniform vec3 uSecondaryColor;

${GLSL_NOISE_HELPERS}

void main() {
  vec2 centered = (vUv - 0.5) * 2.0;
  float radialFade = 1.0 - smoothstep(0.28, 0.96, length(centered * vec2(0.86, 1.0)));
  if (radialFade < 0.002) discard;

  float ribbonCurve = sin(vUv.y * 4.4 - uTime * uSpeed * 2.2 + uSeed * 3.7) * 0.14;
  vec2 uvFlow = vec2(vUv.x + ribbonCurve, vUv.y) * vec2(2.4, 2.0)
              + vec2(uParallax.x * 0.08, -uTime * uSpeed + uParallax.y * 0.05);

  float warpX = fbm(uvFlow + vec2(uSeed * 3.1, uTime * 0.028)) - 0.5;
  float warpY = fbm(uvFlow + vec2(4.7, uSeed * 5.3 - uTime * 0.022)) - 0.5;
  float smokeDensity = fbm(uvFlow + vec2(warpX, warpY) * 1.25);

  float wisp = smoothstep(0.32, 0.84, smokeDensity);
  float verticalBias = smoothstep(0.02, 0.34, vUv.y) * (1.0 - smoothstep(0.66, 1.0, vUv.y));

  float lowerLampBounce = exp(-pow(centered.y + 0.48, 2.0) * 2.5) * exp(-centered.x * centered.x * 1.1);
  vec3 tint = mix(uMistColor * 0.65, uSecondaryColor * 0.72, 0.24 + 0.18 * wisp);
  tint = mix(tint, uAmberColor, lowerLampBounce * (0.24 + 0.10 * uAudioActive + 0.12 * uPulse));

  float alpha = radialFade * verticalBias * wisp * (0.11 + 0.04 * uAudioActive + 0.05 * uPulse);
  if (alpha < 0.003) discard;
  gl_FragColor = vec4(tint, clamp(alpha, 0.0, 0.15));
}
`;

/**
 * Layer C Shader: Softer celestial particle dust & luminous nebula motes with depth parallax.
 */
const DUST_VERTEX = `
attribute float aSeed;
attribute float aSpeed;
attribute float aSize;
attribute float aHueMix;
attribute float aDepth;

varying float vAlpha;
varying float vHueMix;

uniform float uTime;
uniform float uPulse;
uniform float uAudioActive;
uniform float uPixelRatio;
uniform float uSpanY;
uniform vec2 uParallax;

void main() {
  vHueMix = aHueMix;
  float rise = mod((position.y + uSpanY * 0.5) + uTime * (0.048 + aSpeed * 0.085), uSpanY) - uSpanY * 0.5;
  float curlX = sin(uTime * (0.28 + aSpeed * 0.32) + aSeed * 31.4 + rise * 1.6) * 0.14;
  float curlZ = cos(uTime * (0.22 + aSpeed * 0.28) + aSeed * 19.7 + rise * 1.4) * 0.10;

  vec2 pShift = uParallax * mix(0.04, 0.20, aDepth);
  vec3 pos = vec3(position.x + curlX + pShift.x, rise + pShift.y * 0.65, position.z + curlZ);

  float normY = (rise + uSpanY * 0.5) / uSpanY;
  float vFade = smoothstep(0.0, 0.20, normY) * (1.0 - smoothstep(0.74, 1.0, normY));
  float radialXFade = 1.0 - smoothstep(1.30, 2.45, abs(pos.x));
  float shimmer = 0.48 + 0.52 * sin(uTime * (0.85 + aSeed * 1.15) + aSeed * 43.0);

  vAlpha = vFade * radialXFade * shimmer * (0.44 + 0.22 * uAudioActive + 0.24 * uPulse);

  vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
  float dist = max(1.2, -mvPos.z);
  gl_PointSize = clamp((aSize * uPixelRatio) / dist, 1.6, 17.0);
  gl_Position = projectionMatrix * mvPos;
}
`;

const DUST_FRAGMENT = `
varying float vAlpha;
varying float vHueMix;

uniform vec3 uGoldColor;
uniform vec3 uAshColor;
uniform vec3 uNebulaColor;

void main() {
  vec2 cxy = 2.0 * gl_PointCoord - 1.0;
  float r = length(cxy);
  if (r > 1.0) discard;

  // Dual-Gaussian velvety bokeh falloff with zero harsh inner edge
  float softCore = exp(-r * r * 6.8);
  float wideHalo = exp(-r * r * 2.3) * 0.46;
  float edgeFeather = 1.0 - smoothstep(0.55, 1.0, r);

  vec3 baseCol = mix(uAshColor, uNebulaColor, smoothstep(0.20, 0.65, vHueMix));
  vec3 col = mix(baseCol, uGoldColor, smoothstep(0.55, 0.98, vHueMix));
  col = mix(col, vec3(0.98, 0.97, 1.0), softCore * 0.28);

  float alpha = (softCore * 0.52 + wideHalo) * edgeFeather * vAlpha;
  if (alpha < 0.004) discard;
  gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.58));
}
`;

export function createRearSanctumBackdrop(
  initialPalette: AcousticNodePalette,
  options: { dustCount: number; pixelRatio: number }
): RearSanctumBackdropAssembly {
  const group = new THREE.Group();
  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];

  const amberColor = new THREE.Color(initialPalette.amberHex);
  const secondaryColor = new THREE.Color(initialPalette.secondaryHex);
  const mistColor = new THREE.Color(initialPalette.vaporHex);
  const voidColor = new THREE.Color(initialPalette.voidHex);

  // Layer A: Luminous Nebula Glow + Diagonal Light-Shafts + Crown Backlight Scatter
  const raysGeo = new THREE.PlaneGeometry(5.6, 4.3);
  geometries.push(raysGeo);
  const raysMat = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uPulse: { value: 0 },
      uAudioActive: { value: 0 },
      uParallax: { value: new THREE.Vector2(0, 0) },
      uAmberColor: { value: amberColor },
      uSecondaryColor: { value: secondaryColor },
      uVoidColor: { value: voidColor },
    },
    vertexShader: RAYS_RIPPLES_VERTEX,
    fragmentShader: RAYS_RIPPLES_FRAGMENT,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  materials.push(raysMat);
  const raysMesh = new THREE.Mesh(raysGeo, raysMat);
  raysMesh.position.set(0, 0.22, -1.24);
  raysMesh.renderOrder = 2;
  group.add(raysMesh);

  // Layer B: Three Depth-Parallax Volumetric Incense Smoke Planes Across Sanctuary Arches
  const plumeConfigs = [
    { w: 5.4, h: 3.6, x: -0.15, y: 0.12, z: -2.25, seed: 2.9, speed: 0.036, depthMult: 0.35 },
    { w: 4.4, h: 3.1, x: 0.05, y: -0.04, z: -1.18, seed: 1.7, speed: 0.052, depthMult: 0.72 },
    { w: 3.6, h: 2.5, x: 0.14, y: -0.18, z: -0.45, seed: 4.3, speed: 0.072, depthMult: 1.15 },
  ];
  const plumeMats: { mat: THREE.ShaderMaterial; depthMult: number }[] = [];
  plumeConfigs.forEach((cfg) => {
    const pGeo = new THREE.PlaneGeometry(cfg.w, cfg.h);
    geometries.push(pGeo);
    const pMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uPulse: { value: 0 },
        uAudioActive: { value: 0 },
        uSeed: { value: cfg.seed },
        uSpeed: { value: cfg.speed },
        uParallax: { value: new THREE.Vector2(0, 0) },
        uMistColor: { value: mistColor },
        uAmberColor: { value: amberColor },
        uSecondaryColor: { value: secondaryColor },
      },
      vertexShader: PLUME_VERTEX,
      fragmentShader: PLUME_FRAGMENT,
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
    });
    materials.push(pMat);
    plumeMats.push({ mat: pMat, depthMult: cfg.depthMult });

    const mesh = new THREE.Mesh(pGeo, pMat);
    mesh.position.set(cfg.x, cfg.y, cfg.z);
    mesh.renderOrder = 3;
    group.add(mesh);
  });

  // Layer C: Softer Celestial Particle Dust & Luminous Embers with Depth Parallax
  const dustCount = Math.max(24, options.dustCount);
  const spanX = 4.1;
  const spanY = 3.2;
  const dustGeo = new THREE.BufferGeometry();
  const dPos = new Float32Array(dustCount * 3);
  const dSeed = new Float32Array(dustCount);
  const dSpeed = new Float32Array(dustCount);
  const dSize = new Float32Array(dustCount);
  const dHue = new Float32Array(dustCount);
  const dDepth = new Float32Array(dustCount);

  for (let i = 0; i < dustCount; i++) {
    const rx = (seededRand(i * 7 + 1) - 0.5) * spanX;
    const ry = (seededRand(i * 7 + 2) - 0.5) * spanY;
    const depthNorm = seededRand(i * 7 + 3);
    const rz = -1.78 + depthNorm * 2.02;

    dPos[i * 3] = rx;
    dPos[i * 3 + 1] = ry;
    dPos[i * 3 + 2] = rz;
    dSeed[i] = seededRand(i * 7 + 4);
    dSpeed[i] = seededRand(i * 7 + 5);
    dSize[i] = 6.8 + seededRand(i * 7 + 6) * 10.6;
    dHue[i] = seededRand(i * 7 + 7);
    dDepth[i] = depthNorm;
  }

  dustGeo.setAttribute('position', new THREE.BufferAttribute(dPos, 3));
  dustGeo.setAttribute('aSeed', new THREE.BufferAttribute(dSeed, 1));
  dustGeo.setAttribute('aSpeed', new THREE.BufferAttribute(dSpeed, 1));
  dustGeo.setAttribute('aSize', new THREE.BufferAttribute(dSize, 1));
  dustGeo.setAttribute('aHueMix', new THREE.BufferAttribute(dHue, 1));
  dustGeo.setAttribute('aDepth', new THREE.BufferAttribute(dDepth, 1));
  geometries.push(dustGeo);

  const dustMat = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uPulse: { value: 0 },
      uAudioActive: { value: 0 },
      uPixelRatio: { value: options.pixelRatio },
      uSpanY: { value: spanY },
      uParallax: { value: new THREE.Vector2(0, 0) },
      uGoldColor: { value: new THREE.Color('#ffcb78') },
      uAshColor: { value: new THREE.Color('#dce4f4') },
      uNebulaColor: { value: secondaryColor },
    },
    vertexShader: DUST_VERTEX,
    fragmentShader: DUST_FRAGMENT,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  materials.push(dustMat);

  const dustPoints = new THREE.Points(dustGeo, dustMat);
  dustPoints.renderOrder = 5;
  group.add(dustPoints);

  return {
    group,
    update: (elapsed, pulse, pointerX, pointerY, scrollNorm, audioActive) => {
      const py = pointerY + (scrollNorm - 0.5) * 0.25;
      raysMat.uniforms.uTime.value = elapsed;
      raysMat.uniforms.uPulse.value = pulse;
      raysMat.uniforms.uAudioActive.value = audioActive;
      raysMat.uniforms.uParallax.value.set(pointerX, py);

      plumeMats.forEach(({ mat: pMat, depthMult }) => {
        pMat.uniforms.uTime.value = elapsed;
        pMat.uniforms.uPulse.value = pulse;
        pMat.uniforms.uAudioActive.value = audioActive;
        pMat.uniforms.uParallax.value.set(pointerX * depthMult, py * depthMult);
      });

      dustMat.uniforms.uTime.value = elapsed;
      dustMat.uniforms.uPulse.value = pulse;
      dustMat.uniforms.uAudioActive.value = audioActive;
      dustMat.uniforms.uParallax.value.set(pointerX, py);
    },
    setPalette: (nextPalette) => {
      amberColor.set(nextPalette.amberHex);
      secondaryColor.set(nextPalette.secondaryHex);
      mistColor.set(nextPalette.vaporHex);
      voidColor.set(nextPalette.voidHex);
    },
    setPixelRatio: (pr) => {
      dustMat.uniforms.uPixelRatio.value = pr;
    },
    dispose: () => {
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
    },
  };
}
