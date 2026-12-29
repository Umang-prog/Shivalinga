import * as THREE from 'three';
import { type TattvaPBRSet } from './tattvaMaterials';
import { type AcousticNodePalette } from './resonanceState';
import { type UniverseId } from '../types/shiva';

export interface WaveMonolithAssembly {
  root: THREE.Group;
  monolithMesh: THREE.Mesh;
  basinMesh: THREE.Mesh;
  tripundraMesh: THREE.Mesh;
  binduMesh: THREE.Mesh;
  vaporBands: THREE.Mesh[];
  horizonPlane: THREE.Mesh;
  contactShadow: THREE.Mesh;
  updateUniforms: (
    elapsed: number,
    pulse: number,
    pointerX: number,
    pointerY: number,
    scrollNorm: number,
    audioActive?: number
  ) => void;
  setPalette: (palette: AcousticNodePalette) => void;
  setUniverse: (universe: UniverseId) => void;
  dispose: () => void;
}

const LINGA_BASE_Y = -0.46;
const LINGA_SHOULDER_Y = 0.34;
const LINGA_R = 0.395;
const DOME_SPLIT_T = 0.56;

/**
 * Evaluates an authentic rounded-hemisphere Śivaliṅga profile (r, y) for t in [0, 1].
 * Lower shaft (t <= 0.56) is a true straight vertical cylindrical stone column (zero cone taper);
 * upper crown (t > 0.56) is a circular-arc hemispherical dome with smooth tangent continuity.
 */
function evalLingaPoint(t: number): { r: number; y: number } {
  if (t < 0.03) {
    const bt = t / 0.03;
    return {
      r: 0.002 + Math.sin(bt * Math.PI * 0.5) * LINGA_R,
      y: LINGA_BASE_Y,
    };
  }
  if (t <= DOME_SPLIT_T) {
    const st = (t - 0.03) / (DOME_SPLIT_T - 0.03);
    const y = LINGA_BASE_Y + st * (LINGA_SHOULDER_Y - LINGA_BASE_Y);
    return { r: LINGA_R, y };
  }
  const dt = Math.min(1, (t - DOME_SPLIT_T) / (1 - DOME_SPLIT_T));
  const theta = dt * Math.PI * 0.5;
  return {
    r: Math.max(0.001, LINGA_R * Math.cos(theta)),
    y: LINGA_SHOULDER_Y + LINGA_R * Math.sin(theta),
  };
}

/**
 * Generates the heavy carved Rudra-bhāga stone Lingam with a true rounded hemispherical crown.
 */
function createLingaGeometry(radialSegs: number, heightSegs: number): THREE.LatheGeometry {
  const pts: THREE.Vector2[] = [];
  for (let i = 0; i <= heightSegs; i++) {
    const t = i / heightSegs;
    const { r, y } = evalLingaPoint(t);
    pts.push(new THREE.Vector2(r, y));
  }
  const geo = new THREE.LatheGeometry(pts, radialSegs);
  geo.computeVertexNormals();
  geo.computeTangents();
  return geo;
}

/**
 * Generates a surface-conformal relief arc hugging the front sacred axis (+Z, phi = 0)
 * across the upper shaft right below the hemispherical crown.
 */
function createConformalArcGeometry(
  radialOffset: number,
  tMin = 0.34,
  tMax = 0.61,
  phiMax = 0.80,
  cols = 48,
  rows = 36
): THREE.BufferGeometry {
  const vertCount = (cols + 1) * (rows + 1);
  const positions = new Float32Array(vertCount * 3);
  const uvs = new Float32Array(vertCount * 2);
  const indices: number[] = [];

  for (let r = 0; r <= rows; r++) {
    const v = r / rows;
    const t = tMin + v * (tMax - tMin);
    const pt = evalLingaPoint(t);
    const baseR = pt.r + radialOffset;

    for (let c = 0; c <= cols; c++) {
      const u = c / cols;
      const phi = (u - 0.5) * 2.0 * phiMax;

      const idx = r * (cols + 1) + c;
      positions[idx * 3] = baseR * Math.sin(phi);
      positions[idx * 3 + 1] = pt.y;
      positions[idx * 3 + 2] = baseR * Math.cos(phi);

      uvs[idx * 2] = u;
      uvs[idx * 2 + 1] = v;
    }
  }

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const a = r * (cols + 1) + c;
      const b = a + 1;
      const e = (r + 1) * (cols + 1) + c;
      const d = e + 1;
      indices.push(a, b, d, a, d, e);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  geo.computeTangents();
  return geo;
}

/**
 * Generates the heavy, wide carved temple Pīṭha & Jaladhāri basin (grounded Adhiṣṭhāna plinth + Viṣṇu-pīṭha bowl).
 */
function createPithaAndBasinGeometry(radialSegs: number): THREE.LatheGeometry {
  const pts: THREE.Vector2[] = [
    new THREE.Vector2(0.002, -1.14),
    new THREE.Vector2(0.82, -1.14),
    new THREE.Vector2(0.87, -1.10),
    new THREE.Vector2(0.86, -1.03),
    new THREE.Vector2(0.76, -0.985),
    new THREE.Vector2(0.62, -0.935),
    new THREE.Vector2(0.60, -0.865),
    new THREE.Vector2(0.72, -0.80),
    new THREE.Vector2(0.63, -0.735),
    new THREE.Vector2(0.615, -0.675),
    new THREE.Vector2(0.82, -0.61),
    new THREE.Vector2(0.915, -0.53),
    new THREE.Vector2(0.94, -0.452),
    new THREE.Vector2(0.885, -0.414),
    new THREE.Vector2(0.79, -0.418),
    new THREE.Vector2(0.725, -0.498),
    new THREE.Vector2(0.525, -0.508),
    new THREE.Vector2(0.455, -0.422), // Heavy stone collar seating the cylindrical Lingam flush
    new THREE.Vector2(0.388, -0.424),
    new THREE.Vector2(0.002, -0.438),
  ];
  const geo = new THREE.LatheGeometry(pts, radialSegs);
  geo.computeVertexNormals();
  geo.computeTangents();
  return geo;
}

/**
 * Generates the projecting carved stone Jaladhāri / Somāsūtra water spout along +X.
 */
function createJaladhariSpoutGeometry(): THREE.BufferGeometry {
  const lengthSegs = 20;
  const crossSegs = 16;
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  const sampleProfile = (tLen: number, theta: number): [number, number, number] => {
    const x = 0.56 + tLen * 0.78;
    const endCap = tLen > 0.88 ? Math.cos(((tLen - 0.88) / 0.12) * Math.PI * 0.5) : 1.0;
    const halfW = (0.28 - 0.155 * Math.pow(tLen, 0.85)) * (0.28 + 0.72 * endCap);
    const yRim = -0.416 - tLen * 0.022;
    const yBottom = -0.635 + tLen * 0.132;
    const depthChannel = 0.056 * (1.0 - 0.35 * tLen) * endCap;
    const wallThick = halfW * 0.35;

    if (theta < 0.28) {
      const u = theta / 0.28;
      const z = -halfW + wallThick + u * 2.0 * (halfW - wallThick);
      const dip = Math.sin(u * Math.PI);
      return [x, yRim - depthChannel * dip, z];
    } else if (theta < 0.40) {
      const u = (theta - 0.28) / 0.12;
      const z = halfW - wallThick + u * wallThick;
      return [x, yRim - Math.sin(u * Math.PI * 0.5) * 0.012, z];
    } else if (theta < 0.78) {
      const u = (theta - 0.40) / 0.38;
      const ang = u * Math.PI;
      const z = Math.cos(ang) * halfW;
      const y = yRim - 0.012 - Math.sin(ang) * (yRim - yBottom);
      return [x, y, z];
    } else {
      const u = (theta - 0.78) / 0.22;
      const z = -halfW + u * wallThick;
      return [x, yRim - 0.012 + Math.sin(u * Math.PI * 0.5) * 0.012, z];
    }
  };

  for (let i = 0; i <= lengthSegs; i++) {
    const tLen = i / lengthSegs;
    for (let j = 0; j <= crossSegs; j++) {
      const theta = (j / crossSegs) % 1.0;
      const [px, py, pz] = sampleProfile(tLen, theta);
      positions.push(px, py, pz);
      uvs.push(tLen, j / crossSegs);
    }
  }

  for (let i = 0; i < lengthSegs; i++) {
    for (let j = 0; j < crossSegs; j++) {
      const a = i * (crossSegs + 1) + j;
      const b = a + 1;
      const c = (i + 1) * (crossSegs + 1) + j;
      const d = c + 1;
      indices.push(a, c, d, a, d, b);
    }
  }

  const tipRingStart = lengthSegs * (crossSegs + 1);
  const tipCenterIdx = positions.length / 3;
  positions.push(1.342, -0.468, 0);
  uvs.push(1, 0.5);
  for (let j = 0; j < crossSegs; j++) {
    indices.push(tipRingStart + j, tipCenterIdx, tipRingStart + j + 1);
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  geo.computeTangents();
  return geo;
}

/**
 * Generates an organic 3-leaflet Bilva Patra offering resting naturally on the damp Jaladhāri rim.
 */
function createBilvaPatraGroup(
  mat: THREE.MeshPhysicalMaterial,
  geometries: THREE.BufferGeometry[]
): THREE.Group {
  const leafGroup = new THREE.Group();

  const makeLeafletGeo = (len: number, width: number) => {
    const shape = new THREE.Shape();
    shape.moveTo(0, 0);
    shape.bezierCurveTo(width * 0.85, len * 0.25, width * 0.65, len * 0.72, 0, len);
    shape.bezierCurveTo(-width * 0.65, len * 0.72, -width * 0.85, len * 0.25, 0, 0);
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.004,
      bevelEnabled: true,
      bevelThickness: 0.002,
      bevelSize: 0.002,
      bevelSegments: 2,
      curveSegments: 12,
    });
    geo.rotateX(-Math.PI * 0.5);
    geometries.push(geo);
    return geo;
  };

  const centerGeo = makeLeafletGeo(0.18, 0.062);
  const sideGeo = makeLeafletGeo(0.132, 0.048);

  const centerLeaf = new THREE.Mesh(centerGeo, mat);
  centerLeaf.rotation.x = -0.07;
  leafGroup.add(centerLeaf);

  const leftLeaf = new THREE.Mesh(sideGeo, mat);
  leftLeaf.position.set(-0.012, 0.002, -0.01);
  leftLeaf.rotation.set(-0.04, 1.05, 0.05);
  leafGroup.add(leftLeaf);

  const rightLeaf = new THREE.Mesh(sideGeo, mat);
  rightLeaf.position.set(0.012, 0.002, -0.01);
  rightLeaf.rotation.set(-0.04, -1.05, -0.05);
  leafGroup.add(rightLeaf);

  const stemGeo = new THREE.CylinderGeometry(0.0028, 0.004, 0.058, 8);
  stemGeo.rotateX(Math.PI * 0.5);
  geometries.push(stemGeo);
  const stem = new THREE.Mesh(stemGeo, mat);
  stem.position.set(0, 0.002, -0.028);
  leafGroup.add(stem);

  return leafGroup;
}

/**
 * Adds natural carved stone crevice Ambient Occlusion (AO), ground-skirt darkening,
 * and subtle exposed-edge weathering to heavy basalt/granite materials.
 */
function attachStoneWeatheringShader(
  mat: THREE.MeshPhysicalMaterial,
  kind: 'linga' | 'pitha'
) {
  mat.onBeforeCompile = (shader) => {
    shader.vertexShader =
      `
      varying vec3 vStoneLocalPos;
      varying vec3 vStoneLocalNorm;
      ` + shader.vertexShader;

    shader.vertexShader = shader.vertexShader.replace(
      '#include <begin_vertex>',
      `
      #include <begin_vertex>
      vStoneLocalPos = position;
      vStoneLocalNorm = normalize(normal);
      `
    );

    shader.fragmentShader =
      `
      varying vec3 vStoneLocalPos;
      varying vec3 vStoneLocalNorm;
      ` + shader.fragmentShader;

    if (kind === 'linga') {
      shader.fragmentShader = shader.fragmentShader.replace(
        '#include <color_fragment>',
        `
        #include <color_fragment>
        // Readable charcoal crevice AO where the cylindrical shaft seats into the Pīṭha collar
        float baseSocketAo = mix(0.58, 1.0, smoothstep(-0.44, -0.22, vStoneLocalPos.y));
        float domeWear = smoothstep(0.18, 0.72, vStoneLocalPos.y) * 0.085;
        diffuseColor.rgb *= baseSocketAo;
        diffuseColor.rgb += vec3(0.032, 0.035, 0.042) * domeWear;
        `
      );
      shader.fragmentShader = shader.fragmentShader.replace(
        '#include <roughnessmap_fragment>',
        `
        #include <roughnessmap_fragment>
        // Smoothly vary from anointed/wet crown polish (0.35-0.55) to matte collar crevices (0.70-0.85)
        float crownPolish = smoothstep(0.02, 0.56, vStoneLocalPos.y);
        float collarMatte = 1.0 - smoothstep(-0.44, -0.18, vStoneLocalPos.y);
        float variedRough = mix(roughnessFactor, 0.39, crownPolish * 0.65);
        variedRough = mix(variedRough, 0.79, collarMatte * 0.78);
        roughnessFactor = clamp(variedRough, 0.35, 0.85);
        `
      );
    } else {
      shader.fragmentShader = shader.fragmentShader.replace(
        '#include <color_fragment>',
        `
        #include <color_fragment>
        // Readable carved charcoal-slate grounding & undercuts (never pure black crush)
        float plinthGroundAo = mix(0.56, 1.0, smoothstep(-1.14, -0.96, vStoneLocalPos.y));
        float radXZ = length(vStoneLocalPos.xz);
        float collarSeamAo = mix(0.60, 1.0, smoothstep(0.39, 0.52, radXZ));
        float moatAo = (vStoneLocalPos.y < -0.44 && vStoneLocalPos.y > -0.54 && radXZ < 0.76) ? 0.74 : 1.0;
        float undercutAo = mix(0.68, 1.0, smoothstep(-0.55, 0.35, vStoneLocalNorm.y));
        float rimWear = smoothstep(0.65, 0.98, vStoneLocalNorm.y) * smoothstep(-0.46, -0.41, vStoneLocalPos.y);
        diffuseColor.rgb *= plinthGroundAo * mix(1.0, collarSeamAo, 0.65) * mix(1.0, moatAo, 0.62) * undercutAo;
        diffuseColor.rgb += vec3(0.036, 0.038, 0.044) * rimWear;
        `
      );
      shader.fragmentShader = shader.fragmentShader.replace(
        '#include <roughnessmap_fragment>',
        `
        #include <roughnessmap_fragment>
        // Wet/worn Jaladhari top rim edges ~0.38-0.54; carved side recesses & crevices matte 0.70-0.85
        float rimPolish = smoothstep(0.42, 0.95, vStoneLocalNorm.y) * smoothstep(-0.58, -0.40, vStoneLocalPos.y);
        float grooveMatte = 1.0 - smoothstep(-0.55, 0.25, vStoneLocalNorm.y);
        float pithaRough = mix(roughnessFactor, 0.43, rimPolish * 0.68);
        pithaRough = mix(pithaRough, 0.80, grooveMatte * 0.65);
        roughnessFactor = clamp(pithaRough, 0.38, 0.85);
        `
      );
    }
  };
}

/**
 * Conformal Vibhūti Tripundra & Kumkuma Bindu shader:
 * Sits naturally inside the porous basalt stone relief (zero bright sticker look at rest)
 * and shimmers with a restrained, warm antique-gold sheen during active sacred audio/chants.
 */
function attachTripundraSheenShader(
  mat: THREE.MeshPhysicalMaterial,
  shaderState: { uTime: { value: number }; uPulse: { value: number }; uAudioActive: { value: number } },
  isBindu: boolean
) {
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = shaderState.uTime;
    shader.uniforms.uPulse = shaderState.uPulse;
    shader.uniforms.uAudioActive = shaderState.uAudioActive;

    shader.vertexShader =
      `
      varying vec2 vTriUv;
      varying vec3 vTriPos;
      ` + shader.vertexShader;

    shader.vertexShader = shader.vertexShader.replace(
      '#include <begin_vertex>',
      `
      #include <begin_vertex>
      vTriUv = uv;
      vTriPos = position;
      `
    );

    shader.fragmentShader =
      `
      uniform float uTime;
      uniform float uPulse;
      uniform float uAudioActive;
      varying vec2 vTriUv;
      varying vec3 vTriPos;
      ` + shader.fragmentShader;

    if (isBindu) {
      shader.fragmentShader = shader.fragmentShader.replace(
        '#include <emissivemap_fragment>',
        `
        #include <emissivemap_fragment>
        float bPulse = 0.5 + 0.5 * sin(uTime * 2.1);
        float chantGlow = clamp(uAudioActive + uPulse * 0.22, 0.0, 1.0);
        totalEmissiveRadiance += vec3(0.86, 0.48, 0.12) * diffuseColor.a * chantGlow * (0.08 + 0.16 * bPulse);
        `
      );
    } else {
      shader.fragmentShader = shader.fragmentShader.replace(
        '#include <color_fragment>',
        `
        #include <color_fragment>
        // Subtle basalt grain break-through so Tripundra stays crisp and organic on charcoal-slate stone
        float rockBreak = 0.90 + 0.10 * sin(vTriPos.x * 110.0 + cos(vTriPos.y * 95.0) * 2.5);
        diffuseColor.rgb *= rockBreak;
        diffuseColor.a *= 0.90 + 0.10 * rockBreak;

        float sweepPhase = sin(vTriUv.x * 3.14159265 - uTime * 1.25) * 0.5 + 0.5;
        float goldSweep = pow(sweepPhase, 5.5);
        float triBreath = 0.5 + 0.5 * sin(uTime * 2.1);
        float audioSheen = clamp(uAudioActive, 0.0, 1.0);
        diffuseColor.rgb = mix(
          diffuseColor.rgb,
          vec3(0.92, 0.76, 0.40),
          audioSheen * (0.14 + 0.28 * goldSweep + 0.08 * triBreath)
        );
        `
      );

      shader.fragmentShader = shader.fragmentShader.replace(
        '#include <roughnessmap_fragment>',
        `
        #include <roughnessmap_fragment>
        float sweepRough = pow(sin(vTriUv.x * 3.14159265 - uTime * 1.25) * 0.5 + 0.5, 5.5);
        roughnessFactor = clamp(mix(roughnessFactor, 0.42, clamp(uAudioActive, 0.0, 1.0) * sweepRough * 0.50), 0.38, 0.96);
        `
      );

      shader.fragmentShader = shader.fragmentShader.replace(
        '#include <emissivemap_fragment>',
        `
        #include <emissivemap_fragment>
        float breathWave = 0.5 + 0.5 * sin(uTime * 2.1);
        float sweepGlow = pow(sin(vTriUv.x * 3.14159265 - uTime * 1.25) * 0.5 + 0.5, 5.5);
        float streakHarmonic = 0.72 + 0.28 * cos(vTriUv.y * 14.0 - uTime * 2.2);
        float activeAudio = clamp(uAudioActive + uPulse * 0.12, 0.0, 1.0);
        vec3 goldSheenCol = vec3(0.88, 0.66, 0.24);
        totalEmissiveRadiance += goldSheenCol * diffuseColor.a * activeAudio * (0.10 + 0.16 * breathWave + 0.28 * sweepGlow * streakHarmonic);
        `
      );
    }
  };
}

const VAPOR_VERTEX_SHADER = `
varying vec2 vUv;
varying vec3 vNormalView;
varying vec3 vViewPos;
uniform float uTime;
uniform float uDriftSpeed;

void main() {
  vUv = uv;
  vec3 pos = position;
  float angle = uv.x * 6.2831853;
  float breath = sin(angle * 3.0 + uTime * uDriftSpeed) * 0.028 + cos(pos.y * 8.0 - uTime * 0.68) * 0.012;
  vec2 radialDir = normalize(vec2(pos.x, pos.z) + vec2(0.0001));
  pos.x += radialDir.x * breath;
  pos.z += radialDir.y * breath;
  vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
  vViewPos = -mvPos.xyz;
  vNormalView = normalize(normalMatrix * normal);
  gl_Position = projectionMatrix * mvPos;
}
`;

const VAPOR_FRAGMENT_SHADER = `
varying vec2 vUv;
varying vec3 vNormalView;
varying vec3 vViewPos;
uniform float uTime;
uniform float uDriftSpeed;
uniform float uPulse;
uniform vec3 uMistColor;
uniform vec3 uAccentColor;

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

void main() {
  vec3 viewDir = normalize(vViewPos);
  float ndotv = abs(dot(normalize(vNormalView), viewDir));
  float edgeFade = pow(1.0 - ndotv, 1.25) * smoothstep(0.02, 0.38, ndotv);
  float vFade = smoothstep(0.0, 0.36, vUv.y) * (1.0 - smoothstep(0.64, 1.0, vUv.y));

  vec2 flowUv = vec2(vUv.x * 6.0 - uTime * uDriftSpeed * 0.25, vUv.y * 2.2);
  float n1 = noise(flowUv);
  float n2 = noise(flowUv * 2.2 + vec2(uTime * 0.14, 1.7));
  float wisp = smoothstep(0.28, 0.86, n1 * 0.62 + n2 * 0.38);

  float alpha = vFade * (0.24 + 0.76 * wisp) * (0.09 + 0.16 * edgeFade) * (1.0 + uPulse * 0.35);
  vec3 col = mix(uMistColor, uAccentColor, 0.20 + 0.24 * uPulse + 0.20 * wisp);
  if (alpha < 0.003) discard;
  gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.21));
}
`;

const INTERFEROMETRIC_VERTEX_SHADER = `
varying vec2 vUv;
varying vec3 vViewPos;
void main() {
  vUv = uv;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vec4 mv = viewMatrix * wp;
  vViewPos = -mv.xyz;
  gl_Position = projectionMatrix * mv;
}
`;

const INTERFEROMETRIC_FRAGMENT_SHADER = `
varying vec2 vUv;
varying vec3 vViewPos;
uniform float uTime;
uniform float uPulse;
uniform vec2 uTilt;
uniform vec3 uAmberColor;
uniform vec3 uSecondaryColor;
uniform vec3 uVoidColor;

void main() {
  vec2 centered = (vUv - 0.5) * 2.0;
  float r = length(centered);
  if (r > 1.0) discard;

  float radialFade = (1.0 - smoothstep(0.20, 0.96, r));
  float wave = sin(r * 30.0 - uTime * 0.95 + (centered.x * uTilt.x + centered.y * uTilt.y) * 2.2);
  float rings = smoothstep(0.64, 0.98, wave) * (1.0 - smoothstep(0.16, 0.88, r));
  float rippleBand = exp(-pow((r - (1.0 - uPulse) * 0.72) * 8.5, 2.0)) * uPulse;

  vec3 viewDir = normalize(vViewPos);
  float fresnel = pow(1.0 - clamp(abs(viewDir.y), 0.0, 1.0), 2.15);

  float angle = atan(centered.y, centered.x);
  float warmMask = smoothstep(-0.25, 0.85, cos(angle - 0.65));
  vec3 sheenCol = mix(uSecondaryColor, uAmberColor, warmMask);

  vec3 col = mix(uVoidColor * 1.15, sheenCol, 0.16 + 0.28 * fresnel + 0.18 * rings + 0.34 * rippleBand);
  float alpha = radialFade * (0.20 + 0.26 * fresnel + 0.10 * rings + 0.22 * rippleBand);
  if (alpha < 0.004) discard;
  gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.48));
}
`;

const CONTACT_SHADOW_VERTEX = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const CONTACT_SHADOW_FRAGMENT = `
varying vec2 vUv;
void main() {
  float r = length((vUv - 0.5) * 2.0);
  if (r > 1.0) discard;
  float shadow = exp(-r * r * 3.8) * 0.88;
  gl_FragColor = vec4(0.008, 0.012, 0.022, shadow);
}
`;

export function createWaveMonolithAssembly(
  pbr: TattvaPBRSet,
  initialPalette: AcousticNodePalette,
  radialSegs: number,
  heightSegs: number,
  initialUniverse: UniverseId = 'shiva'
): WaveMonolithAssembly {
  const root = new THREE.Group();
  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];

  const shaderState = {
    uTime: { value: 0 },
    uPulse: { value: 0 },
    uAudioActive: { value: 0 },
  };

  // 1. Heavy Weathered Krishna-Śilā Basalt Lingam (True Rounded Hemispherical Dome, Zero Plastic Gloss)
  const lingaGeo = createLingaGeometry(radialSegs, heightSegs);
  geometries.push(lingaGeo);

  const lingaMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#c8d0de'),
    map: pbr.obsidianMap,
    normalMap: pbr.obsidianNormal,
    normalScale: new THREE.Vector2(1.6, 1.6),
    roughnessMap: pbr.obsidianRoughness,
    roughness: 1.0,
    metalness: 0.0,
    clearcoat: 0.0,
    specularIntensity: 0.44,
    envMapIntensity: 0.96,
  });
  attachStoneWeatheringShader(lingaMat, 'linga');
  materials.push(lingaMat);

  const monolithMesh = new THREE.Mesh(lingaGeo, lingaMat);
  monolithMesh.castShadow = true;
  monolithMesh.receiveShadow = true;
  root.add(monolithMesh);

  // 1b. Stone-Embedded Sacred Vibhūti Tripundra (crisp & legible against charcoal-slate stone + golden chant sheen)
  const tripundraGeo = createConformalArcGeometry(0.0028, 0.26, 0.54, 0.76, 48, 36);
  geometries.push(tripundraGeo);

  const tripundraMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#efe9da'),
    map: pbr.tripundraMap,
    normalMap: pbr.tripundraNormal,
    normalScale: new THREE.Vector2(1.45, 1.45),
    roughnessMap: pbr.tripundraRoughness,
    roughness: 0.94,
    metalness: 0.0,
    sheen: 0.16,
    sheenRoughness: 0.88,
    sheenColor: new THREE.Color('#f4ede0'),
    emissive: new THREE.Color('#18140e'),
    emissiveIntensity: 0.10,
    transparent: true,
    alphaTest: 0.03,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -2,
  });
  attachTripundraSheenShader(tripundraMat, shaderState, false);
  materials.push(tripundraMat);

  const tripundraMesh = new THREE.Mesh(tripundraGeo, tripundraMat);
  tripundraMesh.visible = initialUniverse !== 'shakti';
  tripundraMesh.renderOrder = 2;
  root.add(tripundraMesh);

  // 1c. Central Matte Kumkuma / Roli Bindu seated cleanly inside stone relief
  const binduGeo = createConformalArcGeometry(0.0042, 0.26, 0.54, 0.76, 48, 36);
  geometries.push(binduGeo);

  const binduMat = new THREE.MeshPhysicalMaterial({
    map: pbr.binduMap,
    normalMap: pbr.binduNormal,
    normalScale: new THREE.Vector2(1.3, 1.3),
    roughness: 0.84,
    metalness: 0.0,
    emissive: new THREE.Color('#4a1008'),
    emissiveIntensity: 0.16,
    transparent: true,
    alphaTest: 0.03,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -3,
    polygonOffsetUnits: -3,
  });
  attachTripundraSheenShader(binduMat, shaderState, true);
  materials.push(binduMat);

  const binduMesh = new THREE.Mesh(binduGeo, binduMat);
  binduMesh.renderOrder = 3;
  root.add(binduMesh);

  // 2. Hand-Chiseled Temple Granite Pīṭha + Wide Jaladhāri Basin + Projecting Somāsūtra Spout (+X)
  const pithaMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#b8c0cf'),
    map: pbr.slateMap,
    normalMap: pbr.slateNormal,
    normalScale: new THREE.Vector2(1.6, 1.6),
    roughnessMap: pbr.slateRoughness,
    roughness: 1.0,
    metalness: 0.0,
    clearcoat: 0.0,
    specularIntensity: 0.36,
    envMapIntensity: 0.88,
  });
  attachStoneWeatheringShader(pithaMat, 'pitha');
  materials.push(pithaMat);

  const basinGeo = createPithaAndBasinGeometry(radialSegs);
  const spoutGeo = createJaladhariSpoutGeometry();
  geometries.push(basinGeo, spoutGeo);

  const basinMesh = new THREE.Mesh(basinGeo, pithaMat);
  basinMesh.castShadow = true;
  basinMesh.receiveShadow = true;
  root.add(basinMesh);

  const spoutMesh = new THREE.Mesh(spoutGeo, pithaMat);
  spoutMesh.castShadow = true;
  spoutMesh.receiveShadow = true;
  root.add(spoutMesh);

  // 2b. Quiet Flowing Sacred Water inside Jaladhāri moat & Somāsūtra spout
  const moatWaterMat = new THREE.ShaderMaterial({
    uniforms: {
      uTime: shaderState.uTime,
      uPulse: shaderState.uPulse,
      uAudioActive: shaderState.uAudioActive,
      uAmberColor: { value: new THREE.Color(initialPalette.amberHex) },
      uSecondaryColor: { value: new THREE.Color(initialPalette.secondaryHex) },
    },
    vertexShader: `
      varying vec3 vLocalPos;
      void main() {
        vLocalPos = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      varying vec3 vLocalPos;
      uniform float uTime;
      uniform float uPulse;
      uniform float uAudioActive;
      uniform vec3 uAmberColor;
      uniform vec3 uSecondaryColor;

      void main() {
        float r = length(vLocalPos.xz);
        float edgeMask = smoothstep(0.454, 0.488, r) * (1.0 - smoothstep(0.684, 0.722, r));
        if (edgeMask < 0.004) discard;

        float angle = atan(vLocalPos.z, vLocalPos.x);
        // Subtle flow drifting around shaft and exiting toward +X spout (angle = 0)
        float concentric = sin(r * 78.0 - uTime * (2.2 + uAudioActive * 0.9));
        float spiralFlow = sin(angle * 4.0 + r * 36.0 - uTime * 1.45);
        float ripple = clamp(concentric * 0.55 + spiralFlow * 0.45, -1.0, 1.0);
        float glint = pow(max(0.0, ripple), 5.0);

        vec3 deepWater = vec3(0.022, 0.032, 0.052);
        vec3 rimReflect = mix(uSecondaryColor, uAmberColor, 0.48 + 0.32 * cos(angle - 0.3));
        vec3 col = deepWater + rimReflect * (0.09 + glint * (0.28 + 0.22 * uAudioActive + 0.25 * uPulse));
        float alpha = edgeMask * (0.58 + glint * 0.26);
        gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.86));
      }
    `,
    transparent: true,
    depthWrite: false,
  });

  const spoutWaterMat = new THREE.ShaderMaterial({
    uniforms: {
      uTime: shaderState.uTime,
      uPulse: shaderState.uPulse,
      uAudioActive: shaderState.uAudioActive,
      uAmberColor: { value: new THREE.Color(initialPalette.amberHex) },
      uSecondaryColor: { value: new THREE.Color(initialPalette.secondaryHex) },
    },
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      varying vec2 vUv;
      uniform float uTime;
      uniform float uPulse;
      uniform float uAudioActive;
      uniform vec3 uAmberColor;
      uniform vec3 uSecondaryColor;

      void main() {
        float channelEdge = smoothstep(0.0, 0.22, vUv.y) * (1.0 - smoothstep(0.78, 1.0, vUv.y));
        float endFade = smoothstep(0.0, 0.12, vUv.x) * (1.0 - smoothstep(0.86, 1.0, vUv.x));
        float mask = channelEdge * endFade;
        if (mask < 0.004) discard;

        // Smooth linear stream velocity flowing outward along +X spout
        float streamWave = sin(vUv.x * 26.0 - uTime * (3.6 + uAudioActive * 1.1) + sin(vUv.y * 9.0) * 0.5);
        float centerHighlight = exp(-pow((vUv.y - 0.5) * 3.8, 2.0));
        float glint = pow(max(0.0, streamWave), 4.0) * centerHighlight;

        vec3 baseCol = vec3(0.024, 0.036, 0.056);
        vec3 shimmerCol = mix(uSecondaryColor, uAmberColor, 0.58);
        vec3 col = baseCol + shimmerCol * (0.11 * centerHighlight + glint * (0.34 + 0.24 * uAudioActive + 0.25 * uPulse));
        float alpha = mask * (0.54 + glint * 0.30);
        gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.84));
      }
    `,
    transparent: true,
    depthWrite: false,
  });
  materials.push(moatWaterMat, spoutWaterMat);

  const moatWaterGeo = new THREE.RingGeometry(0.454, 0.722, Math.max(56, radialSegs));
  moatWaterGeo.rotateX(-Math.PI * 0.5);
  const spoutWaterGeo = new THREE.PlaneGeometry(0.66, 0.11, 16, 4);
  spoutWaterGeo.rotateX(-Math.PI * 0.5);
  geometries.push(moatWaterGeo, spoutWaterGeo);

  const moatWater = new THREE.Mesh(moatWaterGeo, moatWaterMat);
  moatWater.position.set(0, -0.474, 0);
  moatWater.renderOrder = 2;
  root.add(moatWater);

  const spoutWater = new THREE.Mesh(spoutWaterGeo, spoutWaterMat);
  spoutWater.position.set(0.95, -0.459, 0);
  spoutWater.rotation.z = -0.025;
  spoutWater.renderOrder = 2;
  root.add(spoutWater);

  // 3. Natural Muted Botanical Bilva Patra Offering on Left Jaladhāri Rim
  const bilvaMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#1a3922'),
    roughness: 0.78,
    metalness: 0.0,
    sheen: 0.16,
    sheenRoughness: 0.82,
    sheenColor: new THREE.Color('#396342'),
    clearcoat: 0.04,
  });
  materials.push(bilvaMat);
  const bilvaGroup = createBilvaPatraGroup(bilvaMat, geometries);
  bilvaGroup.position.set(-0.67, -0.415, 0.18);
  bilvaGroup.rotation.set(0.05, -0.62, 0.07);
  root.add(bilvaGroup);

  // 4. Slow Incense Mist Curling around the Pīṭha & Jaladhāri Waist
  const vaporBands: THREE.Mesh[] = [];
  const vaporConfigs = [
    { radius: 0.56, height: 0.34, y: -0.34, speed: 0.52 },
    { radius: 0.80, height: 0.28, y: -0.54, speed: -0.38 },
  ];
  vaporConfigs.forEach((cfg) => {
    const vGeo = new THREE.CylinderGeometry(
      cfg.radius,
      cfg.radius * 1.12,
      cfg.height,
      Math.max(40, Math.round(radialSegs / 2)),
      1,
      true
    );
    geometries.push(vGeo);
    const vMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uDriftSpeed: { value: cfg.speed },
        uPulse: { value: 0 },
        uMistColor: { value: new THREE.Color(initialPalette.vaporHex) },
        uAccentColor: { value: new THREE.Color(initialPalette.secondaryHex) },
      },
      vertexShader: VAPOR_VERTEX_SHADER,
      fragmentShader: VAPOR_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
    });
    materials.push(vMat);
    const band = new THREE.Mesh(vGeo, vMat);
    band.position.y = cfg.y;
    band.renderOrder = 4;
    root.add(band);
    vaporBands.push(band);
  });

  // 5. Soft Grounded Contact Shadow beneath Adhiṣṭhāna Stone Plinth
  const shadowGeo = new THREE.PlaneGeometry(2.6, 2.6);
  shadowGeo.rotateX(-Math.PI * 0.5);
  geometries.push(shadowGeo);
  const shadowMat = new THREE.ShaderMaterial({
    vertexShader: CONTACT_SHADOW_VERTEX,
    fragmentShader: CONTACT_SHADOW_FRAGMENT,
    transparent: true,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1,
  });
  materials.push(shadowMat);
  const contactShadow = new THREE.Mesh(shadowGeo, shadowMat);
  contactShadow.position.set(0, -1.142, 0);
  contactShadow.renderOrder = 1;
  root.add(contactShadow);

  // 6. Subtle Dark Stone Floor Horizon Sheen (grounded level inside temple bay)
  const horizonGeo = new THREE.CircleGeometry(3.4, Math.max(48, radialSegs));
  horizonGeo.rotateX(-Math.PI * 0.5);
  geometries.push(horizonGeo);

  const horizonMat = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uPulse: { value: 0 },
      uTilt: { value: new THREE.Vector2(0, 0) },
      uAmberColor: { value: new THREE.Color(initialPalette.amberHex) },
      uSecondaryColor: { value: new THREE.Color(initialPalette.secondaryHex) },
      uVoidColor: { value: new THREE.Color(initialPalette.voidHex) },
    },
    vertexShader: INTERFEROMETRIC_VERTEX_SHADER,
    fragmentShader: INTERFEROMETRIC_FRAGMENT_SHADER,
    transparent: true,
    depthWrite: false,
  });
  materials.push(horizonMat);

  const horizonPlane = new THREE.Mesh(horizonGeo, horizonMat);
  horizonPlane.position.set(0, -1.148, 0);
  horizonPlane.renderOrder = 1;
  root.add(horizonPlane);

  return {
    root,
    monolithMesh,
    basinMesh,
    tripundraMesh,
    binduMesh,
    vaporBands,
    horizonPlane,
    contactShadow,
    updateUniforms: (elapsed, pulse, pointerX, pointerY, scrollNorm, audioActive = 0) => {
      shaderState.uTime.value = elapsed;
      shaderState.uPulse.value = pulse;
      shaderState.uAudioActive.value = audioActive;

      vaporBands.forEach((b) => {
        const mat = b.material as THREE.ShaderMaterial;
        mat.uniforms.uTime.value = elapsed;
        mat.uniforms.uPulse.value = pulse + audioActive * 0.25;
      });

      horizonMat.uniforms.uTime.value = elapsed;
      horizonMat.uniforms.uPulse.value = pulse + audioActive * 0.16;
      horizonMat.uniforms.uTilt.value.set(pointerX, pointerY + scrollNorm * 0.35);
    },
    setPalette: (palette) => {
      moatWaterMat.uniforms.uAmberColor.value.set(palette.amberHex);
      moatWaterMat.uniforms.uSecondaryColor.value.set(palette.secondaryHex);
      spoutWaterMat.uniforms.uAmberColor.value.set(palette.amberHex);
      spoutWaterMat.uniforms.uSecondaryColor.value.set(palette.secondaryHex);
      vaporBands.forEach((b) => {
        const mat = b.material as THREE.ShaderMaterial;
        mat.uniforms.uMistColor.value.set(palette.vaporHex);
        mat.uniforms.uAccentColor.value.set(palette.secondaryHex);
      });
      horizonMat.uniforms.uAmberColor.value.set(palette.amberHex);
      horizonMat.uniforms.uSecondaryColor.value.set(palette.secondaryHex);
      horizonMat.uniforms.uVoidColor.value.set(palette.voidHex);
    },
    setUniverse: (universe) => {
      tripundraMesh.visible = universe !== 'shakti';
      binduMesh.visible = true;
    },
    dispose: () => {
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
    },
  };
}
