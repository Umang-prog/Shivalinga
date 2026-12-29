import * as THREE from 'three';
import { type AcousticNodePalette } from './resonanceState';

export interface ResonanceFieldOptions {
  moteCount: number;
  streakCount: number;
  pixelRatio: number;
  spanX?: number;
  spanY?: number;
  spanZ?: number;
  isLightMode?: boolean;
}

export interface ResonanceFieldAssembly {
  group: THREE.Group;
  update: (elapsed: number, pulse: number, pointerX: number, pointerY: number, scrollNorm: number) => void;
  setPalette: (palette: AcousticNodePalette, isLightMode?: boolean) => void;
  setPixelRatio: (pixelRatio: number) => void;
  dispose: () => void;
}

function seededRandom(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

const MOTE_VERTEX_SHADER = `
attribute float aSeed;
attribute float aOrbitRadius;
attribute float aSpeed;
attribute float aSize;
attribute float aHueMix;

varying float vAlpha;
varying float vHueMix;

uniform float uTime;
uniform float uPulse;
uniform float uPixelRatio;
uniform float uSpanY;
uniform vec2 uPointer;

void main() {
  vHueMix = aHueMix;

  float phase = uTime * aSpeed + aSeed * 62.83185;
  float waveHarmonic = sin(phase * 1.4 + position.y * 2.4) * (0.12 + uPulse * 0.22);

  // Orbital telemetry motion around central axis with subtle pointer drift
  float angle = phase * 0.45 + aSeed * 6.283185;
  vec3 pos = vec3(
    position.x + cos(angle) * aOrbitRadius * 0.24 + uPointer.x * 0.16 * aSeed,
    mod(position.y + uTime * (0.045 + aSpeed * 0.08) + uSpanY * 0.5, uSpanY) - uSpanY * 0.5,
    position.z + sin(angle) * aOrbitRadius * 0.24 + waveHarmonic + uPointer.y * 0.12 * aSeed
  );

  float normY = (pos.y + uSpanY * 0.5) / uSpanY;
  float verticalFade = smoothstep(0.0, 0.16, normY) * (1.0 - smoothstep(0.78, 1.0, normY));
  float twinkle = 0.65 + 0.35 * sin(uTime * (1.4 + aSeed * 1.6) + aSeed * 29.0);
  vAlpha = verticalFade * twinkle * (0.72 + uPulse * 0.45);

  vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
  float dist = max(1.3, -mvPos.z);
  gl_PointSize = clamp((aSize * uPixelRatio) / dist, 1.8, 26.0);
  gl_Position = projectionMatrix * mvPos;
}
`;

const MOTE_FRAGMENT_SHADER = `
varying float vAlpha;
varying float vHueMix;

uniform float uMasterAlpha;
uniform vec3 uAmberColor;
uniform vec3 uSecondaryColor;

void main() {
  vec2 cxy = 2.0 * gl_PointCoord - 1.0;
  float r = length(cxy);
  if (r > 1.0) discard;

  // Feathery dual-Gaussian cosmic dust falloff without sharp pin-prick edges
  float softCore = exp(-r * r * 7.2);
  float wideHalo = exp(-r * r * 2.2) * 0.48;
  float edgeFeather = 1.0 - smoothstep(0.55, 1.0, r);

  vec3 col = mix(uAmberColor, uSecondaryColor, vHueMix);
  col = mix(col, vec3(0.96, 0.98, 1.0), softCore * 0.30);

  float alpha = (softCore * 0.56 + wideHalo) * edgeFeather * vAlpha * uMasterAlpha;
  if (alpha < 0.004) discard;
  gl_FragColor = vec4(col, alpha);
}
`;

const STREAK_VERTEX_SHADER = `
attribute float aSeed;
attribute float aEnd;
attribute float aSpeed;
attribute float aHueMix;

varying float vAlpha;
varying float vHueMix;
varying float vEnd;

uniform float uTime;
uniform float uPulse;
uniform float uSpanY;
uniform vec2 uPointer;

void main() {
  vHueMix = aHueMix;
  vEnd = aEnd;

  float fallSpeed = 0.55 + aSpeed * 1.15 + uPulse * 0.35;
  float yHead = uSpanY * 0.5 - mod((uSpanY * 0.5 - position.y) + uTime * fallSpeed, uSpanY);
  float streakLen = (0.14 + aSeed * 0.24) * (1.0 + uPulse * 0.45);
  float y = mix(yHead, yHead - streakLen, aEnd);

  // Sound-wave telemetry micro-deflection
  float xSway = sin(uTime * 0.8 + aSeed * 19.0 + y * 1.6) * 0.035 + uPointer.x * 0.14;
  float zSway = cos(uTime * 0.65 + aSeed * 13.0) * 0.035 + uPointer.y * 0.09;

  vec3 animatedPos = vec3(position.x + xSway, y, position.z + zSway);

  float normY = (yHead + uSpanY * 0.5) / uSpanY;
  float env = smoothstep(0.02, 0.20, normY) * (1.0 - smoothstep(0.80, 0.98, normY));
  vAlpha = env * (0.22 + aSeed * 0.35 + uPulse * 0.28) * (1.0 - aEnd * 0.72);

  gl_Position = projectionMatrix * modelViewMatrix * vec4(animatedPos, 1.0);
}
`;

const STREAK_FRAGMENT_SHADER = `
varying float vAlpha;
varying float vHueMix;
varying float vEnd;

uniform float uMasterAlpha;
uniform vec3 uAmberColor;
uniform vec3 uSecondaryColor;

void main() {
  vec3 col = mix(uSecondaryColor, uAmberColor, vHueMix * 0.65);
  float alpha = vAlpha * uMasterAlpha;
  if (alpha < 0.004) discard;
  gl_FragColor = vec4(col, alpha);
}
`;

/**
 * Builds the procedural Resonance Field (directional rain micro-streaks + orbital dust motes
 * behaving like sound-wave telemetry). Lightweight and LOD-scaled for mobile WebView smoothness.
 */
export function createResonanceField(
  palette: AcousticNodePalette,
  options: ResonanceFieldOptions
): ResonanceFieldAssembly {
  const {
    moteCount,
    streakCount,
    pixelRatio,
    spanX = 5.4,
    spanY = 4.2,
    spanZ = 3.8,
    isLightMode = false,
  } = options;

  const group = new THREE.Group();
  const amberColor = new THREE.Color(palette.amberHex);
  const secondaryColor = new THREE.Color(palette.secondaryHex);

  // 1. Orbital Dust Motes
  const moteGeo = new THREE.BufferGeometry();
  const motePos = new Float32Array(moteCount * 3);
  const moteSeeds = new Float32Array(moteCount);
  const moteOrbitR = new Float32Array(moteCount);
  const moteSpeeds = new Float32Array(moteCount);
  const moteSizes = new Float32Array(moteCount);
  const moteHue = new Float32Array(moteCount);

  for (let i = 0; i < moteCount; i++) {
    const r1 = seededRandom(i * 5 + 1);
    const r2 = seededRandom(i * 5 + 2);
    const r3 = seededRandom(i * 5 + 3);
    const r4 = seededRandom(i * 5 + 4);
    const angle = r1 * Math.PI * 2;
    const rad = 0.65 + Math.pow(r2, 0.72) * (spanX * 0.45);
    motePos[i * 3] = Math.cos(angle) * rad;
    motePos[i * 3 + 1] = (r3 - 0.5) * spanY;
    motePos[i * 3 + 2] = Math.sin(angle) * rad * (spanZ / spanX);
    moteSeeds[i] = r4;
    moteOrbitR[i] = 0.35 + seededRandom(i * 9 + 2) * 0.9;
    moteSpeeds[i] = 0.18 + seededRandom(i * 11 + 5) * 0.35;
    moteSizes[i] = 10 + seededRandom(i * 13 + 7) * 16;
    moteHue[i] = seededRandom(i * 17 + 11);
  }

  moteGeo.setAttribute('position', new THREE.BufferAttribute(motePos, 3));
  moteGeo.setAttribute('aSeed', new THREE.BufferAttribute(moteSeeds, 1));
  moteGeo.setAttribute('aOrbitRadius', new THREE.BufferAttribute(moteOrbitR, 1));
  moteGeo.setAttribute('aSpeed', new THREE.BufferAttribute(moteSpeeds, 1));
  moteGeo.setAttribute('aSize', new THREE.BufferAttribute(moteSizes, 1));
  moteGeo.setAttribute('aHueMix', new THREE.BufferAttribute(moteHue, 1));

  const moteMat = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uPulse: { value: 0 },
      uPixelRatio: { value: pixelRatio },
      uSpanY: { value: spanY },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uMasterAlpha: { value: isLightMode ? 0.32 : 0.76 },
      uAmberColor: { value: amberColor },
      uSecondaryColor: { value: secondaryColor },
    },
    vertexShader: MOTE_VERTEX_SHADER,
    fragmentShader: MOTE_FRAGMENT_SHADER,
    transparent: true,
    depthWrite: false,
    blending: isLightMode ? THREE.NormalBlending : THREE.AdditiveBlending,
  });

  const motes = new THREE.Points(moteGeo, moteMat);
  motes.renderOrder = 4;
  group.add(motes);

  // 2. Directional Rain Micro-Streaks (omitted completely when streakCount <= 0)
  let streakGeo: THREE.BufferGeometry | null = null;
  let streakMat: THREE.ShaderMaterial | null = null;
  if (streakCount > 0) {
    streakGeo = new THREE.BufferGeometry();
    const sVerts = new Float32Array(streakCount * 2 * 3);
    const sSeeds = new Float32Array(streakCount * 2);
    const sEnds = new Float32Array(streakCount * 2);
    const sSpeeds = new Float32Array(streakCount * 2);
    const sHue = new Float32Array(streakCount * 2);

    for (let i = 0; i < streakCount; i++) {
      const rx = (seededRandom(i * 7 + 101) - 0.5) * spanX;
      const ry = (seededRandom(i * 7 + 102) - 0.5) * spanY;
      const rz = (seededRandom(i * 7 + 103) - 0.5) * spanZ;
      const seed = seededRandom(i * 7 + 104);
      const spd = seededRandom(i * 7 + 105);
      const hue = seededRandom(i * 7 + 106);

      for (let v = 0; v < 2; v++) {
        const idx = i * 2 + v;
        sVerts[idx * 3] = rx;
        sVerts[idx * 3 + 1] = ry;
        sVerts[idx * 3 + 2] = rz;
        sSeeds[idx] = seed;
        sEnds[idx] = v;
        sSpeeds[idx] = spd;
        sHue[idx] = hue;
      }
    }

    streakGeo.setAttribute('position', new THREE.BufferAttribute(sVerts, 3));
    streakGeo.setAttribute('aSeed', new THREE.BufferAttribute(sSeeds, 1));
    streakGeo.setAttribute('aEnd', new THREE.BufferAttribute(sEnds, 1));
    streakGeo.setAttribute('aSpeed', new THREE.BufferAttribute(sSpeeds, 1));
    streakGeo.setAttribute('aHueMix', new THREE.BufferAttribute(sHue, 1));

    streakMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uPulse: { value: 0 },
        uSpanY: { value: spanY },
        uPointer: { value: new THREE.Vector2(0, 0) },
        uMasterAlpha: { value: isLightMode ? 0.24 : 0.65 },
        uAmberColor: { value: amberColor },
        uSecondaryColor: { value: secondaryColor },
      },
      vertexShader: STREAK_VERTEX_SHADER,
      fragmentShader: STREAK_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: isLightMode ? THREE.NormalBlending : THREE.AdditiveBlending,
    });

    const streaks = new THREE.LineSegments(streakGeo, streakMat);
    streaks.renderOrder = 4;
    group.add(streaks);
  }

  return {
    group,
    update: (elapsed, pulse, pointerX, pointerY, scrollNorm) => {
      moteMat.uniforms.uTime.value = elapsed;
      moteMat.uniforms.uPulse.value = pulse;
      moteMat.uniforms.uPointer.value.set(pointerX, pointerY + (scrollNorm - 0.5) * 0.25);

      if (streakMat) {
        streakMat.uniforms.uTime.value = elapsed;
        streakMat.uniforms.uPulse.value = pulse;
        streakMat.uniforms.uPointer.value.set(pointerX, pointerY + (scrollNorm - 0.5) * 0.25);
      }
    },
    setPalette: (nextPalette, light = false) => {
      amberColor.set(nextPalette.amberHex);
      secondaryColor.set(nextPalette.secondaryHex);

      const nextBlend = light ? THREE.NormalBlending : THREE.AdditiveBlending;
      if (moteMat.blending !== nextBlend) {
        moteMat.blending = nextBlend;
        moteMat.needsUpdate = true;
      }
      if (streakMat) {
        if (streakMat.blending !== nextBlend) {
          streakMat.blending = nextBlend;
          streakMat.needsUpdate = true;
        }
        streakMat.uniforms.uMasterAlpha.value = light ? 0.24 : 0.65;
      }
      moteMat.uniforms.uMasterAlpha.value = light ? 0.32 : 0.76;
    },
    setPixelRatio: (pr) => {
      moteMat.uniforms.uPixelRatio.value = pr;
    },
    dispose: () => {
      moteGeo.dispose();
      moteMat.dispose();
      streakGeo?.dispose();
      streakMat?.dispose();
    },
  };
}
