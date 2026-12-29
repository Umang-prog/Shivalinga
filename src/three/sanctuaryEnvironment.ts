import * as THREE from 'three';
import { type TattvaPBRSet } from './tattvaMaterials';
import { type AcousticNodePalette } from './resonanceState';

export interface SanctuaryEnvironmentAssembly {
  group: THREE.Group;
  update: (elapsed: number, pulse: number, audioActive: number) => void;
  setPalette: (palette: AcousticNodePalette) => void;
  dispose: () => void;
}

const FLAME_VERTEX_SHADER = `
uniform float uTime;
uniform float uSeed;
varying vec2 vUv;

void main() {
  vUv = uv;
  vec3 pos = position;
  float h = clamp(uv.y, 0.0, 1.0);
  float swayX = sin(uTime * 5.2 + uSeed * 17.0 + h * 3.0) * 0.008 * h * h;
  float swayZ = cos(uTime * 4.3 + uSeed * 11.0 + h * 2.5) * 0.006 * h * h;
  float stretch = 1.0 + sin(uTime * 7.1 + uSeed * 23.0) * 0.08 * h;
  pos.x += swayX;
  pos.z += swayZ;
  pos.y *= stretch;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
}
`;

const FLAME_FRAGMENT_SHADER = `
uniform float uTime;
uniform float uSeed;
uniform float uAudioActive;
varying vec2 vUv;

void main() {
  float h = clamp(vUv.y, 0.0, 1.0);
  float flicker = 0.88 + 0.12 * sin(uTime * 8.4 + uSeed * 19.0);
  vec3 coreCol = vec3(1.0, 0.90, 0.56);
  vec3 tipCol = vec3(0.98, 0.42, 0.08);
  vec3 col = mix(coreCol, tipCol, smoothstep(0.18, 0.92, h));
  float alpha = (1.0 - smoothstep(0.68, 1.0, h)) * flicker;
  col *= 1.35 + uAudioActive * 0.25;
  gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.96));
}
`;

const SANCTUARY_FLOOR_VERTEX = `
varying vec2 vFloorPos;
varying vec3 vNormalView;
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vFloorPos = wp.xz;
  vNormalView = normalize(normalMatrix * normal);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

const SANCTUARY_FLOOR_FRAGMENT = `
varying vec2 vFloorPos;
varying vec3 vNormalView;
uniform float uTime;
uniform float uPulse;
uniform vec3 uAmberColor;
uniform vec3 uSecondaryColor;

float hash21(vec2 p) {
  p = fract(p * vec2(127.1, 311.7));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

void main() {
  float r = length(vFloorPos);
  if (r > 6.5) discard;

  // Carved flagstone masonry radial & grid joints on deep dark obsidian slate
  vec2 tileUv = vFloorPos * 1.45;
  vec2 tileId = floor(tileUv);
  vec2 tileFrac = fract(tileUv);
  float jointX = smoothstep(0.0, 0.024, tileFrac.x) * (1.0 - smoothstep(0.976, 1.0, tileFrac.x));
  float jointY = smoothstep(0.0, 0.024, tileFrac.y) * (1.0 - smoothstep(0.976, 1.0, tileFrac.y));
  float tileMask = jointX * jointY;
  float tileShade = 0.84 + 0.16 * hash21(tileId);

  // Subtle concentric sanctum ring grooves around pedestal
  float ringGroove = smoothstep(0.92, 0.99, abs(sin(r * 7.5)));
  float crevice = mix(0.42, 1.0, tileMask) * mix(1.0, 0.65, ringGroove * (1.0 - smoothstep(0.8, 2.6, r)));

  // Localized warm Diya amber bounce on dark temple stone (no washed-out white floor)
  float diyaRingGlow = exp(-pow((r - 1.24) * 1.9, 2.0)) * (0.48 + uPulse * 0.16);
  float radialFade = 1.0 - smoothstep(2.2, 6.2, r);

  vec3 stoneBase = vec3(0.028, 0.032, 0.044) * tileShade * crevice;
  vec3 warmBounce = uAmberColor * diyaRingGlow * 0.68;
  vec3 coolEdge = uSecondaryColor * exp(-pow((r - 2.35) * 0.85, 2.0)) * 0.08;

  vec3 col = (stoneBase + warmBounce + coolEdge) * radialFade;
  gl_FragColor = vec4(col, radialFade * 0.95);
}
`;

/**
 * Far Sanctum Back Wall Shader:
 * Deep obsidian-indigo void with subtle luminous cosmic nebula drifting behind the carved arches.
 */
const SANCTUM_BACKWALL_VERTEX = `
varying vec2 vWorldXY;
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldXY = wp.xy;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

const SANCTUM_BACKWALL_FRAGMENT = `
varying vec2 vWorldXY;
uniform float uTime;
uniform float uPulse;
uniform float uAudioActive;
uniform vec3 uAmberColor;
uniform vec3 uSecondaryColor;
uniform vec3 uVoidColor;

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
  float s = 0.0;
  float a = 0.5;
  for (int i = 0; i < 3; i++) {
    s += a * vnoise(p);
    p *= 2.07;
    a *= 0.5;
  }
  return s;
}

void main() {
  vec2 p = vWorldXY - vec2(0.0, 0.14);
  float r = length(p);

  // Subtle luminous cosmic nebula clouds drifting deep behind the arches
  vec2 nebFlow = p * vec2(1.15, 1.35) + vec2(uTime * 0.015, -uTime * 0.010);
  float nebCloud = fbm(nebFlow + fbm(nebFlow + vec2(2.7, 5.1)) * 0.85);
  float nebVeil = smoothstep(0.30, 0.84, nebCloud) * exp(-r * r * 0.42);

  float warmFloorWash = exp(-pow((vWorldXY.y + 0.9) * 1.2, 2.0)) * exp(-pow(vWorldXY.x * 0.75, 2.0));

  vec3 voidBase = mix(uVoidColor, vec3(0.025, 0.032, 0.062), 0.55);
  vec3 nebIndigo = mix(uSecondaryColor, vec3(0.36, 0.24, 0.76), 0.48);
  vec3 warmTint = mix(uAmberColor, vec3(0.88, 0.48, 0.24), 0.35);

  vec3 col = voidBase;
  col += mix(nebIndigo, warmTint, nebCloud * 0.30) * nebVeil * (0.24 + 0.06 * uAudioActive + 0.08 * uPulse);
  col += warmTint * warmFloorWash * (0.06 + uPulse * 0.03);

  gl_FragColor = vec4(col, 1.0);
}
`;

/**
 * Creates a recessed carved stone temple wall with a wide, clean cusped arch opening.
 */
function createSanctuaryArchGeometry(
  outerW: number,
  outerH: number,
  innerHalfW: number,
  archSpringY: number,
  archPeakY: number,
  depth: number
): THREE.ExtrudeGeometry {
  const halfOuterW = outerW * 0.5;
  const wallShape = new THREE.Shape();
  wallShape.moveTo(-halfOuterW, -1.14);
  wallShape.lineTo(halfOuterW, -1.14);
  wallShape.lineTo(halfOuterW, outerH);
  wallShape.lineTo(-halfOuterW, outerH);
  wallShape.lineTo(-halfOuterW, -1.14);

  const hole = new THREE.Path();
  hole.moveTo(-innerHalfW, -1.14);
  hole.lineTo(-innerHalfW, archSpringY);
  hole.lineTo(-innerHalfW * 0.92, archSpringY + 0.08);
  hole.quadraticCurveTo(-innerHalfW * 0.84, archPeakY * 0.74, 0, archPeakY);
  hole.quadraticCurveTo(innerHalfW * 0.84, archPeakY * 0.74, innerHalfW * 0.92, archSpringY + 0.08);
  hole.lineTo(innerHalfW, archSpringY);
  hole.lineTo(innerHalfW, -1.14);
  hole.lineTo(-innerHalfW, -1.14);
  wallShape.holes.push(hole);

  const geo = new THREE.ExtrudeGeometry(wallShape, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.04,
    bevelSize: 0.035,
    bevelSegments: 2,
    curveSegments: 18,
  });
  geo.computeVertexNormals();
  return geo;
}

function createDiyaBowlGeometry(): THREE.LatheGeometry {
  const pts: THREE.Vector2[] = [
    new THREE.Vector2(0.001, 0.0),
    new THREE.Vector2(0.038, 0.0),
    new THREE.Vector2(0.062, 0.015),
    new THREE.Vector2(0.072, 0.032),
    new THREE.Vector2(0.064, 0.036),
    new THREE.Vector2(0.048, 0.018),
    new THREE.Vector2(0.001, 0.015),
  ];
  const geo = new THREE.LatheGeometry(pts, 20);
  geo.computeVertexNormals();
  return geo;
}

function createFlameGeometry(): THREE.LatheGeometry {
  const pts: THREE.Vector2[] = [];
  const segs = 14;
  for (let i = 0; i <= segs; i++) {
    const t = i / segs;
    const r = Math.sin(t * Math.PI) * Math.pow(1 - t, 0.55) * 0.022;
    const y = t * 0.082;
    pts.push(new THREE.Vector2(Math.max(0.0005, r), y));
  }
  return new THREE.LatheGeometry(pts, 12);
}

/**
 * Builds the Ancient Stone Sanctuary (Garbhagṛha):
 * - Deep charcoal-indigo stone archways receding cleanly into cosmic nebula depth (zero distracting side strips)
 * - Grounded dark flagstone floor catching warm amber pools from 7 clay Diyas
 */
export function createSanctuaryEnvironment(
  pbr: TattvaPBRSet,
  initialPalette: AcousticNodePalette,
  enableMultiBayArches = true
): SanctuaryEnvironmentAssembly {
  const group = new THREE.Group();
  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];

  // Deep obsidian-slate stone material (stays moody dark indigo-charcoal, never washes out to bright grey)
  const archStoneMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#32394a'),
    map: pbr.slateMap,
    normalMap: pbr.slateNormal,
    normalScale: new THREE.Vector2(1.35, 1.35),
    roughnessMap: pbr.slateRoughness,
    roughness: 0.96,
    metalness: 0.02,
    envMapIntensity: 0.55,
  });
  materials.push(archStoneMat);

  // Wide, clean arch bays framing the nebula vista cleanly without intrusive side column strips
  const baySpecs = enableMultiBayArches
    ? [
        { z: -1.65, innerHalfW: 1.78, springY: 0.62, peakY: 1.56, depth: 0.24 },
        { z: -2.95, innerHalfW: 1.54, springY: 0.48, peakY: 1.34, depth: 0.26 },
        { z: -4.25, innerHalfW: 1.30, springY: 0.34, peakY: 1.12, depth: 0.28 },
      ]
    : [{ z: -1.75, innerHalfW: 1.74, springY: 0.58, peakY: 1.50, depth: 0.24 }];

  baySpecs.forEach((bay) => {
    const archGeo = createSanctuaryArchGeometry(
      12.5,
      3.4,
      bay.innerHalfW,
      bay.springY,
      bay.peakY,
      bay.depth
    );
    geometries.push(archGeo);

    const archMesh = new THREE.Mesh(archGeo, archStoneMat);
    archMesh.position.set(0, 0, bay.z);
    archMesh.receiveShadow = true;
    group.add(archMesh);
  });

  // Far cosmic nebula sanctum vista behind the innermost arch
  const backWallGeo = new THREE.PlaneGeometry(14, 6);
  geometries.push(backWallGeo);
  const backWallMat = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uPulse: { value: 0 },
      uAudioActive: { value: 0 },
      uAmberColor: { value: new THREE.Color(initialPalette.amberHex) },
      uSecondaryColor: { value: new THREE.Color(initialPalette.secondaryHex) },
      uVoidColor: { value: new THREE.Color(initialPalette.voidHex) },
    },
    vertexShader: SANCTUM_BACKWALL_VERTEX,
    fragmentShader: SANCTUM_BACKWALL_FRAGMENT,
  });
  materials.push(backWallMat);
  const backWall = new THREE.Mesh(backWallGeo, backWallMat);
  backWall.position.set(0, 0.35, -5.2);
  group.add(backWall);

  // Grounded Sanctuary Flagstone Floor
  const floorGeo = new THREE.CircleGeometry(6.5, 48);
  floorGeo.rotateX(-Math.PI * 0.5);
  geometries.push(floorGeo);

  const floorMat = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uPulse: { value: 0 },
      uAmberColor: { value: new THREE.Color(initialPalette.amberHex) },
      uSecondaryColor: { value: new THREE.Color(initialPalette.secondaryHex) },
    },
    vertexShader: SANCTUARY_FLOOR_VERTEX,
    fragmentShader: SANCTUARY_FLOOR_FRAGMENT,
    transparent: true,
    depthWrite: false,
  });
  materials.push(floorMat);
  const floorMesh = new THREE.Mesh(floorGeo, floorMat);
  floorMesh.position.set(0, -1.144, 0);
  floorMesh.renderOrder = 0;
  group.add(floorMesh);

  // Ring of 7 Sacred Glowing Oil Lamps (Diyas) Around the Base Plinth
  const diyaBowlGeo = createDiyaBowlGeometry();
  const flameGeo = createFlameGeometry();
  geometries.push(diyaBowlGeo, flameGeo);

  const haloCanvas = document.createElement('canvas');
  haloCanvas.width = 64;
  haloCanvas.height = 64;
  const hCtx = haloCanvas.getContext('2d');
  if (hCtx) {
    const grad = hCtx.createRadialGradient(32, 32, 0, 32, 32, 32);
    grad.addColorStop(0.0, 'rgba(255, 215, 130, 0.95)');
    grad.addColorStop(0.28, 'rgba(255, 152, 56, 0.48)');
    grad.addColorStop(0.65, 'rgba(218, 92, 24, 0.14)');
    grad.addColorStop(1.0, 'rgba(0, 0, 0, 0.0)');
    hCtx.fillStyle = grad;
    hCtx.fillRect(0, 0, 64, 64);
  }
  const haloTexture = new THREE.CanvasTexture(haloCanvas);

  const diyaVesselMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#4a2c1c'),
    roughness: 0.74,
    metalness: 0.08,
  });
  materials.push(diyaVesselMat);

  const flameMats: THREE.ShaderMaterial[] = [];
  const diyaHaloMats: THREE.SpriteMaterial[] = [];

  const diyaPlacements = [
    { angle: -2.42, radius: 1.18, seed: 1.1 },
    { angle: -1.70, radius: 1.16, seed: 2.3 },
    { angle: -0.95, radius: 1.18, seed: 3.7 },
    { angle: -0.32, radius: 1.22, seed: 4.9 },
    { angle: 0.46, radius: 1.24, seed: 6.2 },
    { angle: 1.04, radius: 1.42, seed: 7.4 },
    { angle: 2.16, radius: 1.32, seed: 8.8 },
  ];

  diyaPlacements.forEach((d) => {
    const x = Math.sin(d.angle) * d.radius;
    const z = Math.cos(d.angle) * d.radius;

    const bowl = new THREE.Mesh(diyaBowlGeo, diyaVesselMat);
    bowl.position.set(x, -1.14, z);
    bowl.castShadow = true;
    bowl.receiveShadow = true;
    group.add(bowl);

    const fMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uSeed: { value: d.seed },
        uAudioActive: { value: 0 },
      },
      vertexShader: FLAME_VERTEX_SHADER,
      fragmentShader: FLAME_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    materials.push(fMat);
    flameMats.push(fMat);

    const flame = new THREE.Mesh(flameGeo, fMat);
    flame.position.set(x, -1.116, z);
    flame.renderOrder = 5;
    group.add(flame);

    const haloMat = new THREE.SpriteMaterial({
      map: haloTexture,
      color: new THREE.Color('#ff9d3b'),
      transparent: true,
      opacity: 0.36,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    materials.push(haloMat);
    diyaHaloMats.push(haloMat);

    const halo = new THREE.Sprite(haloMat);
    halo.scale.set(0.32, 0.32, 1);
    halo.position.set(x, -1.072, z);
    halo.renderOrder = 5;
    group.add(halo);
  });

  // Practical Amber Diya Pool PointLights localized closely around the lower stone & plinth
  const diyaLights: { light: THREE.PointLight; baseIntensity: number; phase: number }[] = [
    { light: new THREE.PointLight('#ffa23a', 2.8, 3.8, 1.85), baseIntensity: 2.8, phase: 0.4 },
    { light: new THREE.PointLight('#ff922b', 2.6, 3.8, 1.85), baseIntensity: 2.6, phase: 2.1 },
    { light: new THREE.PointLight('#ffae48', 2.3, 3.8, 1.85), baseIntensity: 2.3, phase: 4.0 },
    { light: new THREE.PointLight('#ffb65c', 2.1, 3.6, 1.85), baseIntensity: 2.1, phase: 5.5 },
  ];
  diyaLights[0].light.position.set(-1.05, -0.82, 0.72);
  diyaLights[1].light.position.set(1.06, -0.82, 0.72);
  diyaLights[2].light.position.set(-0.08, -0.82, -1.08);
  diyaLights[3].light.position.set(0.06, -0.78, 1.18);
  diyaLights.forEach((entry) => group.add(entry.light));

  return {
    group,
    update: (elapsed, pulse, audioActive) => {
      floorMat.uniforms.uTime.value = elapsed;
      floorMat.uniforms.uPulse.value = pulse;

      backWallMat.uniforms.uTime.value = elapsed;
      backWallMat.uniforms.uPulse.value = pulse;
      backWallMat.uniforms.uAudioActive.value = audioActive;

      flameMats.forEach((fMat) => {
        fMat.uniforms.uTime.value = elapsed;
        fMat.uniforms.uAudioActive.value = audioActive;
      });

      diyaHaloMats.forEach((hMat, idx) => {
        hMat.opacity = 0.36 + 0.09 * Math.sin(elapsed * 6.5 + idx * 1.7) + audioActive * 0.08;
      });

      diyaLights.forEach((entry) => {
        const flicker =
          0.90 +
          0.10 * Math.sin(elapsed * 6.4 + entry.phase) +
          0.06 * Math.cos(elapsed * 11.8 + entry.phase * 1.3);
        entry.light.intensity = entry.baseIntensity * flicker * (1.0 + audioActive * 0.22 + pulse * 0.18);
      });
    },
    setPalette: (palette) => {
      floorMat.uniforms.uAmberColor.value.set(palette.amberHex);
      floorMat.uniforms.uSecondaryColor.value.set(palette.secondaryHex);
      backWallMat.uniforms.uAmberColor.value.set(palette.amberHex);
      backWallMat.uniforms.uSecondaryColor.value.set(palette.secondaryHex);
      backWallMat.uniforms.uVoidColor.value.set(palette.voidHex);
    },
    dispose: () => {
      haloTexture.dispose();
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
    },
  };
}
