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

const LINGA_BASE_Y = -0.45;
const LINGA_SHOULDER_Y = 0.31;
const LINGA_R = 0.326;
const DOME_SPLIT_T = 0.58;

/**
 * Evaluates a proportioned temple Śivaliṅga profile (r, y) for t in [0, 1].
 * Subtle natural stone entasis along the tall column flows smoothly
 * into a classic rounded Banalinga dome peaking cleanly at y = +0.70.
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
    // Gentle organic stone entasis (+1.4% mid swell, smooth transition into shoulder)
    const entasis = 1.0 + Math.sin(st * Math.PI) * 0.014 - st * st * 0.014;
    return { r: LINGA_R * entasis, y };
  }
  const dt = Math.min(1, (t - DOME_SPLIT_T) / (1 - DOME_SPLIT_T));
  const theta = dt * Math.PI * 0.5;
  const shoulderR = LINGA_R * 0.986;
  const domeHeight = 0.39;
  return {
    r: Math.max(0.001, shoulderR * Math.pow(Math.cos(theta), 0.96)),
    y: LINGA_SHOULDER_Y + domeHeight * Math.sin(theta),
  };
}

/**
 * Generates heavy carved Krishna-Śilā Lingam geometry.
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
 * Surface-conformal relief arc hugging the front sacred axis (+Z, phi = 0).
 */
function createConformalArcGeometry(
  radialOffset: number,
  tMin = 0.28,
  tMax = 0.55,
  phiMax = 0.45,
  cols = 42,
  rows = 32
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
 * Architectural stepped temple Adhiṣṭhāna Plinth & Viṣṇu-pīṭha Jaladhāri basin
 * with crisp stone chamfers and recessed throat (zero wooden-knob look).
 */
function createPithaAndBasinGeometry(radialSegs: number): THREE.LatheGeometry {
  const pts: THREE.Vector2[] = [
    new THREE.Vector2(0.002, -1.14),
    new THREE.Vector2(0.89, -1.14),
    new THREE.Vector2(0.89, -1.136),
    new THREE.Vector2(0.89, -1.046),
    new THREE.Vector2(0.884, -1.042),
    new THREE.Vector2(0.82, -1.015),
    new THREE.Vector2(0.816, -1.010),
    new THREE.Vector2(0.75, -0.96),
    new THREE.Vector2(0.56, -0.925),
    new THREE.Vector2(0.556, -0.918),
    new THREE.Vector2(0.535, -0.82),
    new THREE.Vector2(0.675, -0.77),
    new THREE.Vector2(0.675, -0.765),
    new THREE.Vector2(0.675, -0.702),
    new THREE.Vector2(0.670, -0.698),
    new THREE.Vector2(0.575, -0.655),
    new THREE.Vector2(0.77, -0.585),
    new THREE.Vector2(0.88, -0.505),
    new THREE.Vector2(0.895, -0.448),
    new THREE.Vector2(0.892, -0.442),
    new THREE.Vector2(0.855, -0.415),
    new THREE.Vector2(0.765, -0.418),
    new THREE.Vector2(0.71, -0.505),
    new THREE.Vector2(0.465, -0.512),
    new THREE.Vector2(0.388, -0.422), // Crisp stone collar clamping the Lingam
    new THREE.Vector2(0.382, -0.422),
    new THREE.Vector2(0.324, -0.424),
    new THREE.Vector2(0.002, -0.440),
  ];
  const geo = new THREE.LatheGeometry(pts, radialSegs);
  geo.computeVertexNormals();
  geo.computeTangents();
  return geo;
}

/**
 * Projecting carved stone Jaladhāri / Somāsūtra water spout along +X.
 */
function createJaladhariSpoutGeometry(): THREE.BufferGeometry {
  const lengthSegs = 22;
  const crossSegs = 16;
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  const sampleProfile = (tLen: number, theta: number): [number, number, number] => {
    const x = 0.54 + tLen * 0.86;
    const endCap = tLen > 0.88 ? Math.cos(((tLen - 0.88) / 0.12) * Math.PI * 0.5) : 1.0;
    const halfW = (0.26 - 0.145 * Math.pow(tLen, 0.85)) * (0.28 + 0.72 * endCap);
    const yRim = -0.418 - tLen * 0.025;
    const yBottom = -0.625 + tLen * 0.128;
    const depthChannel = 0.058 * (1.0 - 0.32 * tLen) * endCap;
    const wallThick = halfW * 0.34;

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
  positions.push(1.402, -0.472, 0);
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
 * Generates an extruded carved lotus petal geometry for temple Pīṭha / Padma collars.
 */
function createLotusPetalGeometry(width = 0.14, height = 0.14, depth = 0.036): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  shape.bezierCurveTo(width * 0.58, height * 0.18, width * 0.52, height * 0.72, 0, height);
  shape.bezierCurveTo(-width * 0.52, height * 0.72, -width * 0.58, height * 0.18, 0, 0);
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.012,
    bevelSize: 0.010,
    bevelSegments: 2,
    curveSegments: 10,
  });
  geo.center();
  geo.computeVertexNormals();
  return geo;
}

/**
 * Generates an organic 3-leaflet Bilva Patra offering.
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

  const centerGeo = makeLeafletGeo(0.17, 0.058);
  const sideGeo = makeLeafletGeo(0.125, 0.045);

  const centerLeaf = new THREE.Mesh(centerGeo, mat);
  centerLeaf.rotation.x = -0.07;
  leafGroup.add(centerLeaf);

  const leftLeaf = new THREE.Mesh(sideGeo, mat);
  leftLeaf.position.set(-0.011, 0.002, -0.01);
  leftLeaf.rotation.set(-0.04, 1.05, 0.05);
  leafGroup.add(leftLeaf);

  const rightLeaf = new THREE.Mesh(sideGeo, mat);
  rightLeaf.position.set(0.011, 0.002, -0.01);
  rightLeaf.rotation.set(-0.04, -1.05, -0.05);
  leafGroup.add(rightLeaf);

  const stemGeo = new THREE.CylinderGeometry(0.0028, 0.004, 0.054, 8);
  stemGeo.rotateX(Math.PI * 0.5);
  geometries.push(stemGeo);
  const stem = new THREE.Mesh(stemGeo, mat);
  stem.position.set(0, 0.002, -0.026);
  leafGroup.add(stem);

  return leafGroup;
}

/**
 * Generates an equilateral star-triangle geometry for stepped 3D Śrī Meru Yantra tiers.
 */
function createTriangularYantraPlateGeometry(
  outerRadius: number,
  thickness: number
): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  for (let i = 0; i < 3; i++) {
    const a = (i * Math.PI * 2) / 3 - Math.PI * 0.5;
    const x = Math.cos(a) * outerRadius;
    const y = Math.sin(a) * outerRadius;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: thickness,
    bevelEnabled: true,
    bevelThickness: 0.018,
    bevelSize: 0.016,
    bevelSegments: 2,
  });
  geo.rotateX(Math.PI * 0.5);
  geo.computeVertexNormals();
  geo.computeTangents();
  return geo;
}

/**
 * Natural basalt weathering AO + wet crown polish shader.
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
        float baseSocketAo = mix(0.56, 1.0, smoothstep(-0.44, -0.20, vStoneLocalPos.y));
        float domeWear = smoothstep(0.14, 0.68, vStoneLocalPos.y) * 0.075;
        diffuseColor.rgb *= baseSocketAo;
        diffuseColor.rgb += vec3(0.028, 0.032, 0.040) * domeWear;
        `
      );
      shader.fragmentShader = shader.fragmentShader.replace(
        '#include <roughnessmap_fragment>',
        `
        #include <roughnessmap_fragment>
        // Anointed smooth wet stone crown (0.28 - 0.44), matte collar seam (0.72 - 0.84)
        float crownPolish = smoothstep(0.0, 0.52, vStoneLocalPos.y);
        float collarMatte = 1.0 - smoothstep(-0.44, -0.18, vStoneLocalPos.y);
        float variedRough = mix(roughnessFactor, 0.30, crownPolish * 0.72);
        variedRough = mix(variedRough, 0.78, collarMatte * 0.78);
        roughnessFactor = clamp(variedRough, 0.28, 0.84);
        `
      );
    } else {
      shader.fragmentShader = shader.fragmentShader.replace(
        '#include <color_fragment>',
        `
        #include <color_fragment>
        float plinthGroundAo = mix(0.54, 1.0, smoothstep(-1.14, -0.96, vStoneLocalPos.y));
        float radXZ = length(vStoneLocalPos.xz);
        float collarSeamAo = mix(0.58, 1.0, smoothstep(0.36, 0.50, radXZ));
        float moatAo = (vStoneLocalPos.y < -0.44 && vStoneLocalPos.y > -0.54 && radXZ < 0.74) ? 0.72 : 1.0;
        float undercutAo = mix(0.68, 1.0, smoothstep(-0.55, 0.35, vStoneLocalNorm.y));
        float rimWear = smoothstep(0.65, 0.98, vStoneLocalNorm.y) * smoothstep(-0.46, -0.41, vStoneLocalPos.y);
        diffuseColor.rgb *= plinthGroundAo * mix(1.0, collarSeamAo, 0.65) * mix(1.0, moatAo, 0.62) * undercutAo;
        diffuseColor.rgb += vec3(0.032, 0.035, 0.042) * rimWear;
        `
      );
      shader.fragmentShader = shader.fragmentShader.replace(
        '#include <roughnessmap_fragment>',
        `
        #include <roughnessmap_fragment>
        float rimPolish = smoothstep(0.42, 0.95, vStoneLocalNorm.y) * smoothstep(-0.58, -0.40, vStoneLocalPos.y);
        float grooveMatte = 1.0 - smoothstep(-0.55, 0.25, vStoneLocalNorm.y);
        float pithaRough = mix(roughnessFactor, 0.44, rimPolish * 0.66);
        pithaRough = mix(pithaRough, 0.82, grooveMatte * 0.65);
        roughnessFactor = clamp(pithaRough, 0.40, 0.86);
        `
      );
    }
  };
}

/**
 * Dual-Essence Ardhanārīśvara shader for Sangam:
 * Left half (-X) stays cool moonlit Krishna-Śilā basalt; Right half (+X) blends into warm Rakta-Candana crimson-copper stone,
 * united along the central meridian by a subtle golden Suṣumnā vein.
 */
function attachSangamDualStoneShader(
  mat: THREE.MeshPhysicalMaterial,
  shaderState: { uTime: { value: number }; uPulse: { value: number }; uAudioActive: { value: number } },
  kind: 'linga' | 'pitha'
) {
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = shaderState.uTime;
    shader.uniforms.uPulse = shaderState.uPulse;
    shader.uniforms.uAudioActive = shaderState.uAudioActive;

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
      uniform float uTime;
      uniform float uPulse;
      uniform float uAudioActive;
      varying vec3 vStoneLocalPos;
      varying vec3 vStoneLocalNorm;
      ` + shader.fragmentShader;

    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <color_fragment>',
      `
      #include <color_fragment>
      // Clear Ardhanārīśvara dual-stone split: Left (-X) cool moonlit charcoal-indigo, Right (+X) warm Rakta-Candana crimson stone
      float waveOffset = sin(vStoneLocalPos.y * 6.5 + vStoneLocalPos.z * 2.5) * 0.018;
      float rightBlend = smoothstep(-0.048, 0.048, vStoneLocalPos.x + waveOffset);
      float meridianVein = exp(-pow((vStoneLocalPos.x + waveOffset) * 34.0, 2.0));

      vec3 shivaCool = diffuseColor.rgb * vec3(0.76, 0.88, 1.14);
      vec3 shaktiWarm = mix(diffuseColor.rgb * vec3(1.68, 0.72, 0.50), vec3(0.44, 0.14, 0.11), 0.36);
      diffuseColor.rgb = mix(shivaCool, shaktiWarm, rightBlend);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.84, 0.62, 0.24), meridianVein * 0.62);
      ${
        kind === 'linga'
          ? 'diffuseColor.rgb *= mix(0.56, 1.0, smoothstep(-0.44, -0.20, vStoneLocalPos.y));'
          : 'diffuseColor.rgb *= mix(0.54, 1.0, smoothstep(-1.14, -0.96, vStoneLocalPos.y));'
      }
      `
    );

    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <emissivemap_fragment>',
      `
      #include <emissivemap_fragment>
      float veinWave = sin(vStoneLocalPos.y * 6.5 + vStoneLocalPos.z * 2.5) * 0.018;
      float goldSeam = exp(-pow((vStoneLocalPos.x + veinWave) * 34.0, 2.0));
      float seamBreath = 0.32 + 0.34 * (0.5 + 0.5 * sin(uTime * 1.8 - vStoneLocalPos.y * 3.0)) + clamp(uAudioActive + uPulse * 0.35, 0.0, 1.0) * 0.65;
      totalEmissiveRadiance += vec3(0.88, 0.60, 0.22) * goldSeam * seamBreath * 0.28;
      `
    );

    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <roughnessmap_fragment>',
      `
      #include <roughnessmap_fragment>
      ${
        kind === 'linga'
          ? 'roughnessFactor = clamp(mix(roughnessFactor, 0.29, smoothstep(0.0, 0.52, vStoneLocalPos.y) * 0.72), 0.28, 0.82);'
          : 'roughnessFactor = clamp(roughnessFactor, 0.42, 0.84);'
      }
      `
    );
  };
}

/**
 * Conformal Vibhūti Tripundra & Kumkuma Bindu shader (organic mineral finish, no neon sticker bar).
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
        float bPulse = 0.5 + 0.5 * sin(uTime * 2.0);
        float chantGlow = clamp(uAudioActive * 0.7 + uPulse * 0.2, 0.0, 1.0);
        totalEmissiveRadiance += vec3(0.68, 0.28, 0.08) * diffuseColor.a * chantGlow * (0.06 + 0.10 * bPulse);
        `
      );
    } else {
      shader.fragmentShader = shader.fragmentShader.replace(
        '#include <color_fragment>',
        `
        #include <color_fragment>
        float rockBreak = 0.90 + 0.10 * sin(vTriPos.x * 115.0 + cos(vTriPos.y * 98.0) * 2.5);
        diffuseColor.rgb *= rockBreak;
        diffuseColor.a *= 0.90 + 0.10 * rockBreak;

        float sweepPhase = sin(vTriUv.x * 3.14159265 - uTime * 1.2) * 0.5 + 0.5;
        float goldSweep = pow(sweepPhase, 5.5);
        float audioSheen = clamp(uAudioActive, 0.0, 1.0);
        diffuseColor.rgb = mix(
          diffuseColor.rgb,
          vec3(0.92, 0.78, 0.44),
          audioSheen * (0.10 + 0.24 * goldSweep)
        );
        `
      );

      shader.fragmentShader = shader.fragmentShader.replace(
        '#include <emissivemap_fragment>',
        `
        #include <emissivemap_fragment>
        float sweepGlow = pow(sin(vTriUv.x * 3.14159265 - uTime * 1.2) * 0.5 + 0.5, 5.5);
        float activeAudio = clamp(uAudioActive + uPulse * 0.10, 0.0, 1.0);
        totalEmissiveRadiance += vec3(0.84, 0.64, 0.24) * diffuseColor.a * activeAudio * (0.06 + 0.20 * sweepGlow);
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

  // Shared sculpted stone geometries
  const lingaGeo = createLingaGeometry(radialSegs, heightSegs);
  const basinGeo = createPithaAndBasinGeometry(radialSegs);
  const spoutGeo = createJaladhariSpoutGeometry();
  const tripundraGeo = createConformalArcGeometry(0.0018, 0.32, 0.56, 0.43, 42, 32);
  const binduGeo = createConformalArcGeometry(0.0028, 0.32, 0.56, 0.43, 42, 32);
  const petalGeo = createLotusPetalGeometry(0.145, 0.145, 0.036);
  const moatWaterGeo = new THREE.RingGeometry(0.388, 0.71, Math.max(56, radialSegs));
  moatWaterGeo.rotateX(-Math.PI * 0.5);
  const spoutWaterGeo = new THREE.PlaneGeometry(0.70, 0.105, 16, 4);
  spoutWaterGeo.rotateX(-Math.PI * 0.5);
  geometries.push(
    lingaGeo,
    basinGeo,
    spoutGeo,
    tripundraGeo,
    binduGeo,
    petalGeo,
    moatWaterGeo,
    spoutWaterGeo
  );

  // Flowing water shaders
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
        float edgeMask = smoothstep(0.415, 0.455, r) * (1.0 - smoothstep(0.675, 0.710, r));
        if (edgeMask < 0.004) discard;

        float angle = atan(vLocalPos.z, vLocalPos.x);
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

  // ============================================================================
  // UNIVERSE 1: SHIVA — Kailāsa Krishna-Śilā Śivaliṅga & Padma-Pīṭha
  // ============================================================================
  const shivaGroup = new THREE.Group();
  shivaGroup.visible = initialUniverse === 'shiva';
  root.add(shivaGroup);

  const lingaMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#c8d2e2'),
    map: pbr.obsidianMap,
    normalMap: pbr.obsidianNormal,
    normalScale: new THREE.Vector2(1.55, 1.55),
    roughnessMap: pbr.obsidianRoughness,
    roughness: 1.0,
    metalness: 0.0,
    clearcoat: 0.0,
    specularIntensity: 0.50,
    envMapIntensity: 1.02,
  });
  attachStoneWeatheringShader(lingaMat, 'linga');

  const pithaMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#c2cbdc'),
    map: pbr.slateMap,
    normalMap: pbr.slateNormal,
    normalScale: new THREE.Vector2(1.55, 1.55),
    roughnessMap: pbr.slateRoughness,
    roughness: 1.0,
    metalness: 0.0,
    clearcoat: 0.0,
    specularIntensity: 0.38,
    envMapIntensity: 0.88,
  });
  attachStoneWeatheringShader(pithaMat, 'pitha');

  const tripundraMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#f0eadb'),
    map: pbr.tripundraMap,
    normalMap: pbr.tripundraNormal,
    normalScale: new THREE.Vector2(1.35, 1.35),
    roughnessMap: pbr.tripundraRoughness,
    roughness: 0.94,
    metalness: 0.0,
    sheen: 0.14,
    sheenRoughness: 0.88,
    sheenColor: new THREE.Color('#f4ede0'),
    emissive: new THREE.Color('#14100b'),
    emissiveIntensity: 0.08,
    transparent: true,
    alphaTest: 0.03,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -2,
  });
  attachTripundraSheenShader(tripundraMat, shaderState, false);

  const binduMat = new THREE.MeshPhysicalMaterial({
    map: pbr.binduMap,
    normalMap: pbr.binduNormal,
    normalScale: new THREE.Vector2(1.2, 1.2),
    roughness: 0.86,
    metalness: 0.0,
    emissive: new THREE.Color('#2c0905'),
    emissiveIntensity: 0.08,
    transparent: true,
    alphaTest: 0.03,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -3,
    polygonOffsetUnits: -3,
  });
  attachTripundraSheenShader(binduMat, shaderState, true);

  const bilvaMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#1c3c24'),
    roughness: 0.78,
    metalness: 0.0,
    sheen: 0.16,
    sheenRoughness: 0.82,
    sheenColor: new THREE.Color('#3b6544'),
    clearcoat: 0.04,
  });
  materials.push(lingaMat, pithaMat, tripundraMat, binduMat, bilvaMat);

  const monolithMesh = new THREE.Mesh(lingaGeo, lingaMat);
  monolithMesh.castShadow = true;
  monolithMesh.receiveShadow = true;
  shivaGroup.add(monolithMesh);

  const tripundraMesh = new THREE.Mesh(tripundraGeo, tripundraMat);
  tripundraMesh.renderOrder = 2;
  shivaGroup.add(tripundraMesh);

  const binduMesh = new THREE.Mesh(binduGeo, binduMat);
  binduMesh.renderOrder = 3;
  shivaGroup.add(binduMesh);

  const basinMesh = new THREE.Mesh(basinGeo, pithaMat);
  basinMesh.castShadow = true;
  basinMesh.receiveShadow = true;
  shivaGroup.add(basinMesh);

  const spoutMesh = new THREE.Mesh(spoutGeo, pithaMat);
  spoutMesh.castShadow = true;
  spoutMesh.receiveShadow = true;
  shivaGroup.add(spoutMesh);

  // Carved 16-petal granite Padma lotus collar around Pīṭha waist
  const shivaPetals = new THREE.InstancedMesh(petalGeo, pithaMat, 16);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < 16; i++) {
    const a = (i * Math.PI * 2) / 16;
    dummy.position.set(Math.sin(a) * 0.65, -0.71, Math.cos(a) * 0.65);
    dummy.rotation.set(0.38, a, 0);
    dummy.scale.set(1, 0.92, 1);
    dummy.updateMatrix();
    shivaPetals.setMatrixAt(i, dummy.matrix);
  }
  shivaPetals.instanceMatrix.needsUpdate = true;
  shivaPetals.computeBoundingSphere();
  shivaPetals.castShadow = true;
  shivaPetals.receiveShadow = true;
  shivaGroup.add(shivaPetals);

  const shivaMoatWater = new THREE.Mesh(moatWaterGeo, moatWaterMat);
  shivaMoatWater.position.set(0, -0.474, 0);
  shivaMoatWater.renderOrder = 2;
  shivaGroup.add(shivaMoatWater);

  const shivaSpoutWater = new THREE.Mesh(spoutWaterGeo, spoutWaterMat);
  shivaSpoutWater.position.set(0.95, -0.461, 0);
  shivaSpoutWater.rotation.z = -0.025;
  shivaSpoutWater.renderOrder = 2;
  shivaGroup.add(shivaSpoutWater);

  const bilvaGroup = createBilvaPatraGroup(bilvaMat, geometries);
  bilvaGroup.position.set(-0.62, -0.415, 0.22);
  bilvaGroup.rotation.set(0.05, -0.58, 0.06);
  shivaGroup.add(bilvaGroup);

  // ============================================================================
  // UNIVERSE 2: SHAKTI — Sacred 3D Śrī Meru Chakra on Padma-Pīṭha Lotus Throne
  // ============================================================================
  const shaktiGroup = new THREE.Group();
  shaktiGroup.visible = initialUniverse === 'shakti';
  root.add(shaktiGroup);

  const shaktiStoneMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#a64656'),
    map: pbr.slateMap,
    normalMap: pbr.slateNormal,
    normalScale: new THREE.Vector2(1.45, 1.45),
    roughnessMap: pbr.slateRoughness,
    roughness: 0.74,
    metalness: 0.04,
    specularIntensity: 0.48,
    envMapIntensity: 0.96,
  });

  const shaktiBronzeMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#dfab58'),
    roughnessMap: pbr.metalRoughness,
    normalMap: pbr.metalNormal,
    normalScale: new THREE.Vector2(0.85, 0.85),
    roughness: 0.28,
    metalness: 0.88,
    envMapIntensity: 1.18,
  });

  const binduCoreMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#e0533c'),
    roughness: 0.24,
    metalness: 0.12,
    emissive: new THREE.Color('#d84a2b'),
    emissiveIntensity: 0.32,
    clearcoat: 0.6,
  });
  materials.push(shaktiStoneMat, shaktiBronzeMat, binduCoreMat);

  // Stepped octagonal Bhūpura Stone Plinth (grounded flush at y = -1.14)
  const bhupuraBaseGeo = new THREE.CylinderGeometry(0.96, 1.02, 0.14, 8);
  const bhupuraStepGeo = new THREE.CylinderGeometry(0.82, 0.88, 0.11, 8);
  const lotusDeckGeo = new THREE.CylinderGeometry(0.74, 0.64, 0.12, 32);
  const meruDrumGeo = new THREE.CylinderGeometry(0.55, 0.63, 0.12, 24);
  const brassTrimRingGeo = new THREE.TorusGeometry(0.75, 0.020, 12, 64);
  brassTrimRingGeo.rotateX(Math.PI * 0.5);
  geometries.push(bhupuraBaseGeo, bhupuraStepGeo, lotusDeckGeo, meruDrumGeo, brassTrimRingGeo);

  const bhupuraBase = new THREE.Mesh(bhupuraBaseGeo, shaktiStoneMat);
  bhupuraBase.position.y = -1.07;
  bhupuraBase.rotation.y = Math.PI / 8;
  bhupuraBase.castShadow = true;
  bhupuraBase.receiveShadow = true;
  shaktiGroup.add(bhupuraBase);

  const bhupuraStep = new THREE.Mesh(bhupuraStepGeo, shaktiStoneMat);
  bhupuraStep.position.y = -0.945;
  bhupuraStep.rotation.y = Math.PI / 8;
  bhupuraStep.castShadow = true;
  bhupuraStep.receiveShadow = true;
  shaktiGroup.add(bhupuraStep);

  const lotusDeck = new THREE.Mesh(lotusDeckGeo, shaktiStoneMat);
  lotusDeck.position.y = -0.83;
  lotusDeck.castShadow = true;
  lotusDeck.receiveShadow = true;
  shaktiGroup.add(lotusDeck);

  const meruDrum = new THREE.Mesh(meruDrumGeo, shaktiStoneMat);
  meruDrum.position.y = -0.715;
  meruDrum.castShadow = true;
  meruDrum.receiveShadow = true;
  shaktiGroup.add(meruDrum);

  const brassTrimRing = new THREE.Mesh(brassTrimRingGeo, shaktiBronzeMat);
  brassTrimRing.position.y = -0.77;
  shaktiGroup.add(brassTrimRing);

  // 16-Petal Padma Throne Ring in burnished temple bronze
  const shaktiOuterPetals = new THREE.InstancedMesh(petalGeo, shaktiBronzeMat, 16);
  for (let i = 0; i < 16; i++) {
    const a = (i * Math.PI * 2) / 16;
    dummy.position.set(Math.sin(a) * 0.72, -0.74, Math.cos(a) * 0.72);
    dummy.rotation.set(0.68, a, 0);
    dummy.scale.set(1.12, 1.05, 0.9);
    dummy.updateMatrix();
    shaktiOuterPetals.setMatrixAt(i, dummy.matrix);
  }
  shaktiOuterPetals.instanceMatrix.needsUpdate = true;
  shaktiOuterPetals.computeBoundingSphere();
  shaktiOuterPetals.castShadow = true;
  shaktiGroup.add(shaktiOuterPetals);

  // 8-Petal Inner Lotus Collar cradling the Navāvaraṇa Tiers
  const shaktiInnerPetals = new THREE.InstancedMesh(petalGeo, shaktiStoneMat, 8);
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI * 2) / 8 + Math.PI / 8;
    dummy.position.set(Math.sin(a) * 0.56, -0.64, Math.cos(a) * 0.56);
    dummy.rotation.set(0.45, a, 0);
    dummy.scale.set(1.22, 1.12, 1.0);
    dummy.updateMatrix();
    shaktiInnerPetals.setMatrixAt(i, dummy.matrix);
  }
  shaktiInnerPetals.instanceMatrix.needsUpdate = true;
  shaktiInnerPetals.computeBoundingSphere();
  shaktiInnerPetals.castShadow = true;
  shaktiGroup.add(shaktiInnerPetals);

  // 4 Stepped Concentric Sacred Meru Prastāra Interlaced Trikoṇa Tiers
  const tierSpecs = [
    { radius: 0.62, thickness: 0.11, y: -0.56 },
    { radius: 0.50, thickness: 0.11, y: -0.40 },
    { radius: 0.38, thickness: 0.11, y: -0.24 },
    { radius: 0.27, thickness: 0.10, y: -0.09 },
  ];
  tierSpecs.forEach((tier, idx) => {
    const triA = createTriangularYantraPlateGeometry(tier.radius, tier.thickness);
    const triB = createTriangularYantraPlateGeometry(tier.radius * 0.94, tier.thickness * 0.85);
    geometries.push(triA, triB);

    const meshA = new THREE.Mesh(triA, shaktiStoneMat);
    meshA.position.y = tier.y;
    meshA.rotation.y = (idx * Math.PI) / 12;
    meshA.castShadow = true;
    meshA.receiveShadow = true;
    shaktiGroup.add(meshA);

    const meshB = new THREE.Mesh(triB, shaktiBronzeMat);
    meshB.position.y = tier.y + 0.042;
    meshB.rotation.y = (idx * Math.PI) / 12 + Math.PI / 3;
    meshB.castShadow = true;
    meshB.receiveShadow = true;
    shaktiGroup.add(meshB);
  });

  // Elevated Golden Kalaśa / Mahābindu Apex Spire (seated flush into tierSpecs[3])
  const apexBaseGeo = new THREE.ConeGeometry(0.185, 0.34, 6);
  const apexRingGeo = new THREE.TorusGeometry(0.18, 0.016, 12, 36);
  apexRingGeo.rotateX(Math.PI * 0.5);
  const apexNeckGeo = new THREE.CylinderGeometry(0.055, 0.088, 0.14, 24);
  const mahaBinduGeo = new THREE.SphereGeometry(0.095, 28, 28);
  const spireTipGeo = new THREE.ConeGeometry(0.036, 0.16, 16);
  geometries.push(apexBaseGeo, apexRingGeo, apexNeckGeo, mahaBinduGeo, spireTipGeo);

  const apexBase = new THREE.Mesh(apexBaseGeo, shaktiStoneMat);
  apexBase.position.y = 0.12;
  apexBase.castShadow = true;
  shaktiGroup.add(apexBase);

  const apexRing = new THREE.Mesh(apexRingGeo, shaktiBronzeMat);
  apexRing.position.y = -0.025;
  shaktiGroup.add(apexRing);

  const apexNeck = new THREE.Mesh(apexNeckGeo, shaktiBronzeMat);
  apexNeck.position.y = 0.31;
  shaktiGroup.add(apexNeck);

  const mahaBindu = new THREE.Mesh(mahaBinduGeo, binduCoreMat);
  mahaBindu.position.y = 0.45;
  shaktiGroup.add(mahaBindu);

  const spireTip = new THREE.Mesh(spireTipGeo, shaktiBronzeMat);
  spireTip.position.y = 0.60;
  shaktiGroup.add(spireTip);

  // ============================================================================
  // UNIVERSE 3: SANGAM — Ardhanārīśvara Samarasya Liṅga & Golden Lotus Ring
  // ============================================================================
  const sangamGroup = new THREE.Group();
  sangamGroup.visible = initialUniverse === 'sangam';
  root.add(sangamGroup);

  const sangamLingaMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#c6cfe0'),
    map: pbr.obsidianMap,
    normalMap: pbr.obsidianNormal,
    normalScale: new THREE.Vector2(1.55, 1.55),
    roughnessMap: pbr.obsidianRoughness,
    roughness: 1.0,
    metalness: 0.0,
    clearcoat: 0.0,
    specularIntensity: 0.52,
    envMapIntensity: 1.04,
  });
  attachSangamDualStoneShader(sangamLingaMat, shaderState, 'linga');

  const sangamPithaMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#c0cadc'),
    map: pbr.slateMap,
    normalMap: pbr.slateNormal,
    normalScale: new THREE.Vector2(1.55, 1.55),
    roughnessMap: pbr.slateRoughness,
    roughness: 1.0,
    metalness: 0.0,
    clearcoat: 0.0,
    specularIntensity: 0.40,
    envMapIntensity: 0.90,
  });
  attachSangamDualStoneShader(sangamPithaMat, shaderState, 'pitha');

  const sangamGoldMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#d8a654'),
    roughnessMap: pbr.metalRoughness,
    normalMap: pbr.metalNormal,
    normalScale: new THREE.Vector2(0.8, 0.8),
    roughness: 0.28,
    metalness: 0.90,
    envMapIntensity: 1.18,
  });
  materials.push(sangamLingaMat, sangamPithaMat, sangamGoldMat);

  const sangamLinga = new THREE.Mesh(lingaGeo, sangamLingaMat);
  sangamLinga.castShadow = true;
  sangamLinga.receiveShadow = true;
  sangamGroup.add(sangamLinga);

  const sangamBindu = new THREE.Mesh(binduGeo, binduMat);
  sangamBindu.renderOrder = 3;
  sangamGroup.add(sangamBindu);

  const sangamBasin = new THREE.Mesh(basinGeo, sangamPithaMat);
  sangamBasin.castShadow = true;
  sangamBasin.receiveShadow = true;
  sangamGroup.add(sangamBasin);

  const sangamSpout = new THREE.Mesh(spoutGeo, sangamPithaMat);
  sangamSpout.castShadow = true;
  sangamSpout.receiveShadow = true;
  sangamGroup.add(sangamSpout);

  // Brass Suṣumnā collar ring + base trim + 12 burnished bronze Padma petals uniting Śiva & Śakti
  const sangamCollarGeo = new THREE.TorusGeometry(0.392, 0.022, 14, 64);
  sangamCollarGeo.rotateX(Math.PI * 0.5);
  const sangamBaseRingGeo = new THREE.TorusGeometry(0.88, 0.018, 12, 64);
  sangamBaseRingGeo.rotateX(Math.PI * 0.5);
  geometries.push(sangamCollarGeo, sangamBaseRingGeo);

  const sangamCollar = new THREE.Mesh(sangamCollarGeo, sangamGoldMat);
  sangamCollar.position.y = -0.416;
  sangamGroup.add(sangamCollar);

  const sangamBaseRing = new THREE.Mesh(sangamBaseRingGeo, sangamGoldMat);
  sangamBaseRing.position.y = -1.045;
  sangamGroup.add(sangamBaseRing);

  const sangamPetals = new THREE.InstancedMesh(petalGeo, sangamGoldMat, 12);
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI * 2) / 12;
    dummy.position.set(Math.sin(a) * 0.65, -0.71, Math.cos(a) * 0.65);
    dummy.rotation.set(0.38, a, 0);
    dummy.scale.set(1.04, 0.94, 0.95);
    dummy.updateMatrix();
    sangamPetals.setMatrixAt(i, dummy.matrix);
  }
  sangamPetals.instanceMatrix.needsUpdate = true;
  sangamPetals.computeBoundingSphere();
  sangamPetals.castShadow = true;
  sangamGroup.add(sangamPetals);

  const sangamMoatWater = new THREE.Mesh(moatWaterGeo, moatWaterMat);
  sangamMoatWater.position.set(0, -0.474, 0);
  sangamMoatWater.renderOrder = 2;
  sangamGroup.add(sangamMoatWater);

  const sangamSpoutWater = new THREE.Mesh(spoutWaterGeo, spoutWaterMat);
  sangamSpoutWater.position.set(0.95, -0.461, 0);
  sangamSpoutWater.rotation.z = -0.025;
  sangamSpoutWater.renderOrder = 2;
  sangamGroup.add(sangamSpoutWater);

  // ============================================================================
  // SHARED SANCTUARY ATMOSPHERE: Incense Mist + Ground Contact Shadow + Floor Sheen
  // ============================================================================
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

      if (shaktiGroup.visible) {
        binduCoreMat.emissiveIntensity =
          0.26 + Math.sin(elapsed * 2.2) * 0.08 + audioActive * 0.25 + pulse * 0.24;
      }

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
      shivaGroup.visible = universe === 'shiva';
      shaktiGroup.visible = universe === 'shakti';
      sangamGroup.visible = universe === 'sangam';
    },
    dispose: () => {
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
    },
  };
}
