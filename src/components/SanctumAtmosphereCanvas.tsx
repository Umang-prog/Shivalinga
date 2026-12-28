import { memo, useEffect, useRef } from 'react';
import * as THREE from 'three';
import { type UniverseId } from '../types/shiva';

export interface SanctumAtmosphereCanvasProps {
  mode?: 'dark' | 'bhojpatra';
  universe?: UniverseId;
  variant?: 'sanctum' | 'splash';
  className?: string;
}

interface PaletteSpec {
  primary: string;
  secondary: string;
  rim: string;
  auraAlpha: number;
  lingaAlpha: number;
  emberAlpha: number;
}

function getPalette(mode: 'dark' | 'bhojpatra', universe: UniverseId): PaletteSpec {
  if (mode === 'bhojpatra') {
    if (universe === 'shakti') {
      return {
        primary: '#9A5B2A',
        secondary: '#B33828',
        rim: '#7A321F',
        auraAlpha: 0.14,
        lingaAlpha: 0.08,
        emberAlpha: 0.34,
      };
    }
    if (universe === 'sangam') {
      return {
        primary: '#976628',
        secondary: '#B2462D',
        rim: '#743E1A',
        auraAlpha: 0.14,
        lingaAlpha: 0.08,
        emberAlpha: 0.34,
      };
    }
    return {
      primary: '#9A7230',
      secondary: '#B85F14',
      rim: '#6F4E1A',
      auraAlpha: 0.13,
      lingaAlpha: 0.08,
      emberAlpha: 0.32,
    };
  }

  if (universe === 'shakti') {
    return {
      primary: '#E6C27A',
      secondary: '#E0533C',
      rim: '#C8748D',
      auraAlpha: 0.36,
      lingaAlpha: 0.18,
      emberAlpha: 0.72,
    };
  }
  if (universe === 'sangam') {
    return {
      primary: '#D9B066',
      secondary: '#DF6C47',
      rim: '#B793C8',
      auraAlpha: 0.35,
      lingaAlpha: 0.18,
      emberAlpha: 0.72,
    };
  }
  return {
    primary: '#C9A255',
    secondary: '#D9822B',
    rim: '#8FA4D6',
    auraAlpha: 0.34,
    lingaAlpha: 0.19,
    emberAlpha: 0.72,
  };
}

function detectSoftwareWebGL(): boolean {
  try {
    const probeCanvas = document.createElement('canvas');
    const gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
    if (!gl) return false;
    const dbg = gl.getExtension('WEBGL_debug_renderer_info');
    if (!dbg) return false;
    const rendererStr = String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) || '');
    return /swiftshader|llvmpipe|softpipe|software|mesa offscreen|angle.*(swiftshader|warp)|microsoft basic render/i.test(
      rendererStr
    );
  } catch {
    return false;
  }
}

const AURA_VERTEX_SHADER = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const AURA_FRAGMENT_SHADER = `
varying vec2 vUv;
uniform float uTime;
uniform float uAspect;
uniform float uAuraAlpha;
uniform float uIsLight;
uniform vec2 uCenter;
uniform vec3 uPrimaryColor;
uniform vec3 uSecondaryColor;
uniform vec3 uRimColor;

void main() {
  vec2 p = vUv - uCenter;
  p.x *= uAspect;

  float r = length(p);
  float breathe = 0.96 + 0.045 * sin(uTime * 0.42);
  float rb = r / breathe;

  // Core soft Garbhagriha radiance
  float coreGlow = exp(-rb * rb * 7.2);
  float wideHalo = exp(-rb * rb * 2.15);

  // Subtle concentric outward-drifting aura ripples
  float waveA = sin(rb * 18.0 - uTime * 0.55);
  float waveB = sin(rb * 30.0 - uTime * 0.34 + 1.4);
  float ringEnv = smoothstep(0.08, 0.24, rb) * (1.0 - smoothstep(0.28, 0.92, rb));
  float ringBands = (smoothstep(0.62, 0.98, waveA) * 0.65 + smoothstep(0.72, 1.0, waveB) * 0.35) * ringEnv;

  // Gentle angular shimmer around the sacred axis
  float angle = atan(p.y, p.x);
  float corona = 0.88 + 0.12 * cos(angle * 8.0 + uTime * 0.16);

  vec3 col = mix(uPrimaryColor, uSecondaryColor, smoothstep(0.05, 0.48, rb));
  col = mix(col, uRimColor, smoothstep(0.38, 0.88, rb) * 0.45);

  float intensity = (coreGlow * 0.58 + wideHalo * 0.36 + ringBands * 0.22) * corona;
  float alpha = clamp(intensity * uAuraAlpha, 0.0, 0.55);

  // Keep subtle on light Bhojpatra parchment
  if (uIsLight > 0.5) {
    alpha *= 0.62;
  }

  if (alpha < 0.002) discard;
  gl_FragColor = vec4(col, alpha);
}
`;

const LINGA_VERTEX_SHADER = `
varying vec3 vNormalView;
varying vec3 vViewPos;
varying vec2 vUv;

void main() {
  vUv = uv;
  vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
  vViewPos = -mvPos.xyz;
  vNormalView = normalize(normalMatrix * normal);
  gl_Position = projectionMatrix * mvPos;
}
`;

const LINGA_FRAGMENT_SHADER = `
varying vec3 vNormalView;
varying vec3 vViewPos;
varying vec2 vUv;

uniform float uTime;
uniform float uLingaAlpha;
uniform vec3 uPrimaryColor;
uniform vec3 uSecondaryColor;

void main() {
  vec3 viewDir = normalize(vViewPos);
  float ndotv = clamp(abs(dot(normalize(vNormalView), viewDir)), 0.0, 1.0);
  float fresnel = pow(1.0 - ndotv, 2.35);

  float pulse = 0.88 + 0.12 * sin(uTime * 0.55 + vUv.y * 3.14159);
  float verticalFade = smoothstep(0.0, 0.18, vUv.y) * (0.65 + 0.35 * smoothstep(0.35, 0.95, vUv.y));

  vec3 col = mix(uPrimaryColor, uSecondaryColor, fresnel * 0.55);
  float alpha = (fresnel * 0.85 + 0.12 * verticalFade) * pulse * uLingaAlpha;

  if (alpha < 0.002) discard;
  gl_FragColor = vec4(col, alpha);
}
`;

const EMBER_VERTEX_SHADER = `
attribute float aSeed;
attribute float aSpeed;
attribute float aSize;
attribute float aHueMix;

varying float vLifeAlpha;
varying float vHueMix;
varying float vTwinkle;

uniform float uTime;
uniform float uPixelRatio;
uniform float uSpanY;

void main() {
  vHueMix = aHueMix;

  float halfY = uSpanY * 0.5;
  float yOffset = mod((position.y + halfY) + uTime * aSpeed, uSpanY) - halfY;
  float normY = (yOffset + halfY) / uSpanY;

  // Smooth fade-in from hearth and fade-out into cosmos
  vLifeAlpha = smoothstep(0.0, 0.18, normY) * (1.0 - smoothstep(0.70, 1.0, normY));

  float swayPhase = uTime * (0.35 + aSpeed * 0.8) + aSeed * 62.83185;
  vec3 animatedPos = vec3(
    position.x + sin(swayPhase) * (0.14 + 0.18 * aSeed),
    yOffset,
    position.z + cos(swayPhase * 0.82) * (0.12 + 0.16 * aSeed)
  );

  vTwinkle = 0.72 + 0.28 * sin(uTime * (1.35 + aSeed * 1.4) + aSeed * 41.0);

  vec4 mvPosition = modelViewMatrix * vec4(animatedPos, 1.0);
  float dist = max(1.2, -mvPosition.z);
  gl_PointSize = clamp((aSize * uPixelRatio) / dist, 1.5, 42.0);
  gl_Position = projectionMatrix * mvPosition;
}
`;

const EMBER_FRAGMENT_SHADER = `
varying float vLifeAlpha;
varying float vHueMix;
varying float vTwinkle;

uniform float uEmberAlpha;
uniform vec3 uPrimaryColor;
uniform vec3 uSecondaryColor;

void main() {
  vec2 cxy = 2.0 * gl_PointCoord - 1.0;
  float r = length(cxy);
  if (r > 1.0) discard;

  // Bright warm ember kernel with soft radial falloff
  float core = smoothstep(0.36, 0.0, r);
  float halo = exp(-r * r * 4.4) * 0.65;

  vec3 baseCol = mix(uPrimaryColor, uSecondaryColor, vHueMix);
  vec3 col = mix(baseCol, vec3(1.0, 0.95, 0.84), core * 0.45);

  float alpha = (core * 0.82 + halo) * vLifeAlpha * vTwinkle * uEmberAlpha;
  if (alpha < 0.004) discard;
  gl_FragColor = vec4(col, alpha);
}
`;

function createShivalingaGeometry(): THREE.LatheGeometry {
  // Classical Bana-Linga dome profile
  const pts: THREE.Vector2[] = [
    new THREE.Vector2(0.001, -0.58),
    new THREE.Vector2(0.34, -0.58),
    new THREE.Vector2(0.355, -0.22),
    new THREE.Vector2(0.355, 0.14),
    new THREE.Vector2(0.342, 0.36),
    new THREE.Vector2(0.295, 0.56),
    new THREE.Vector2(0.21, 0.72),
    new THREE.Vector2(0.11, 0.82),
    new THREE.Vector2(0.001, 0.85),
  ];
  return new THREE.LatheGeometry(pts, 40);
}

function createPithaGeometry(): THREE.LatheGeometry {
  // Stepped Bhadrapitha pedestal base
  const pts: THREE.Vector2[] = [
    new THREE.Vector2(0.001, -0.92),
    new THREE.Vector2(0.84, -0.92),
    new THREE.Vector2(0.86, -0.82),
    new THREE.Vector2(0.72, -0.78),
    new THREE.Vector2(0.68, -0.68),
    new THREE.Vector2(0.58, -0.64),
    new THREE.Vector2(0.52, -0.56),
    new THREE.Vector2(0.36, -0.56),
    new THREE.Vector2(0.001, -0.56),
  ];
  return new THREE.LatheGeometry(pts, 40);
}

function seededRandom(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

export const SanctumAtmosphereCanvas = memo(function SanctumAtmosphereCanvas({
  mode = 'dark',
  universe = 'shiva',
  variant = 'sanctum',
  className = 'absolute inset-0 w-full h-full pointer-events-none',
}: SanctumAtmosphereCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  const uniformsRef = useRef<{
    primary: THREE.Color;
    secondary: THREE.Color;
    rim: THREE.Color;
    auraAlpha: number;
    lingaAlpha: number;
    emberAlpha: number;
    isLight: number;
    renderOnce: () => void;
    setBlending: (isLight: boolean) => void;
  } | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const initialPalette = getPalette(mode, universe);
    const isSoftwareGl = detectSoftwareWebGL();
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let prefersReducedMotion = reducedMotionQuery.matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: !isSoftwareGl,
        powerPreference: 'low-power',
        depth: true,
        stencil: false,
      });
    } catch {
      return;
    }

    const pixelRatio = isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(pixelRatio);
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    renderer.domElement.setAttribute('aria-hidden', 'true');
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const width = Math.max(container.clientWidth, 1);
    const height = Math.max(container.clientHeight, 1);
    const aspect = width / height;

    const camera = new THREE.PerspectiveCamera(44, aspect, 0.1, 40);
    camera.position.set(0, variant === 'splash' ? 0.0 : 0.05, 6.2);
    renderer.setSize(width, height, false);

    const primaryColor = new THREE.Color(initialPalette.primary);
    const secondaryColor = new THREE.Color(initialPalette.secondary);
    const rimColor = new THREE.Color(initialPalette.rim);
    const auraCenter = new THREE.Vector2(0.5, variant === 'splash' ? 0.56 : 0.54);

    // 1. Radial Aura Backdrop Plane
    const auraGeo = new THREE.PlaneGeometry(16, 12);
    const auraMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uAspect: { value: aspect },
        uAuraAlpha: { value: initialPalette.auraAlpha },
        uIsLight: { value: mode === 'bhojpatra' ? 1 : 0 },
        uCenter: { value: auraCenter },
        uPrimaryColor: { value: primaryColor },
        uSecondaryColor: { value: secondaryColor },
        uRimColor: { value: rimColor },
      },
      vertexShader: AURA_VERTEX_SHADER,
      fragmentShader: AURA_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: mode === 'bhojpatra' ? THREE.NormalBlending : THREE.AdditiveBlending,
    });
    const auraMesh = new THREE.Mesh(auraGeo, auraMat);
    auraMesh.position.set(0, 0, -3.2);
    scene.add(auraMesh);

    // 2. Subtle 3D Shivalinga & Pitha Depth Silhouette (sanctum variant frames behind UI)
    const lingaGroup = new THREE.Group();
    const lingaGeo = createShivalingaGeometry();
    const pithaGeo = createPithaGeometry();
    const lingaMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uLingaAlpha: {
          value: variant === 'splash' ? 0.0 : initialPalette.lingaAlpha,
        },
        uPrimaryColor: { value: primaryColor },
        uSecondaryColor: { value: secondaryColor },
      },
      vertexShader: LINGA_VERTEX_SHADER,
      fragmentShader: LINGA_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: mode === 'bhojpatra' ? THREE.NormalBlending : THREE.AdditiveBlending,
    });

    const lingaMesh = new THREE.Mesh(lingaGeo, lingaMat);
    const pithaMesh = new THREE.Mesh(pithaGeo, lingaMat);
    lingaGroup.add(lingaMesh);
    lingaGroup.add(pithaMesh);
    lingaGroup.position.set(0, 0.18, -1.4);
    lingaGroup.scale.setScalar(1.38);
    lingaGroup.visible = variant === 'sanctum';
    scene.add(lingaGroup);

    // 3. Sacred Particle Embers
    const EMBER_COUNT = variant === 'splash' ? 140 : 120;
    const SPAN_Y = 7.6;
    const emberGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(EMBER_COUNT * 3);
    const seeds = new Float32Array(EMBER_COUNT);
    const speeds = new Float32Array(EMBER_COUNT);
    const sizes = new Float32Array(EMBER_COUNT);
    const hueMixes = new Float32Array(EMBER_COUNT);

    for (let i = 0; i < EMBER_COUNT; i++) {
      const r1 = seededRandom(i * 3 + 1);
      const r2 = seededRandom(i * 3 + 2);
      const r3 = seededRandom(i * 3 + 3);
      const r4 = seededRandom(i * 3 + 4);
      const r5 = seededRandom(i * 3 + 5);

      // Gentle radial concentration around central sanctum axis with wide cosmic wings
      const angle = r1 * Math.PI * 2;
      const radius = Math.pow(r2, 0.72) * 4.8;
      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = (r3 - 0.5) * SPAN_Y;
      positions[i * 3 + 2] = (r4 - 0.5) * 3.8;

      seeds[i] = r5;
      speeds[i] = 0.11 + seededRandom(i * 7 + 9) * 0.24;
      sizes[i] = 18 + seededRandom(i * 11 + 3) * 32;
      hueMixes[i] = seededRandom(i * 13 + 6);
    }

    emberGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    emberGeo.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 1));
    emberGeo.setAttribute('aSpeed', new THREE.BufferAttribute(speeds, 1));
    emberGeo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    emberGeo.setAttribute('aHueMix', new THREE.BufferAttribute(hueMixes, 1));

    const emberMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: pixelRatio },
        uSpanY: { value: SPAN_Y },
        uEmberAlpha: { value: initialPalette.emberAlpha },
        uPrimaryColor: { value: primaryColor },
        uSecondaryColor: { value: secondaryColor },
      },
      vertexShader: EMBER_VERTEX_SHADER,
      fragmentShader: EMBER_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: mode === 'bhojpatra' ? THREE.NormalBlending : THREE.AdditiveBlending,
    });

    const embers = new THREE.Points(emberGeo, emberMat);
    scene.add(embers);

    let disposed = false;
    let contextLost = false;
    let rafId = 0;
    let timerId = 0;
    let elapsed = 0;
    let lastNow = performance.now();

    function syncCameraAspect() {
      if (!container || disposed) return;
      const w = Math.max(container.clientWidth, 1);
      const h = Math.max(container.clientHeight, 1);
      const nextAspect = w / h;
      camera.aspect = nextAspect;
      camera.updateProjectionMatrix();
      auraMat.uniforms.uAspect.value = nextAspect;
      renderer.setSize(w, h, false);
    }

    function renderFrame(dt: number) {
      if (disposed || contextLost) return;
      elapsed += dt;

      auraMat.uniforms.uTime.value = elapsed;
      lingaMat.uniforms.uTime.value = elapsed;
      emberMat.uniforms.uTime.value = elapsed;

      // Subtle breathing depth motion on 3D Shivalinga & camera
      lingaGroup.rotation.y = elapsed * 0.06;
      camera.position.x = Math.sin(elapsed * 0.16) * 0.08;
      camera.position.y = (variant === 'splash' ? 0.0 : 0.05) + Math.cos(elapsed * 0.13) * 0.05;
      camera.lookAt(0, 0, -1.2);

      renderer.render(scene, camera);
    }

    function stopLoop() {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      if (timerId) {
        window.clearTimeout(timerId);
        timerId = 0;
      }
    }

    function afterDraw(fn: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync =
        typeof gl.fenceSync === 'function'
          ? gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0)
          : null;
      if (!sync) {
        timerId = window.setTimeout(fn, 80);
        return;
      }
      gl.flush();
      const poll = () => {
        if (disposed || contextLost || document.hidden || prefersReducedMotion) {
          gl.deleteSync(sync);
          return;
        }
        const status = gl.clientWaitSync(sync, 0, 0);
        if (
          status === gl.ALREADY_SIGNALED ||
          status === gl.CONDITION_SATISFIED ||
          status === gl.WAIT_FAILED
        ) {
          gl.deleteSync(sync);
          timerId = window.setTimeout(fn, 80);
        } else {
          timerId = window.setTimeout(poll, 16);
        }
      };
      poll();
    }

    function tick() {
      if (disposed || contextLost || document.hidden || prefersReducedMotion) return;
      const now = performance.now();
      const dt = Math.min((now - lastNow) / 1000, 0.1);
      lastNow = now;

      renderFrame(dt);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        rafId = window.requestAnimationFrame(tick);
      }
    }

    function startOrRenderStill() {
      stopLoop();
      if (disposed || contextLost) return;
      if (prefersReducedMotion) {
        renderFrame(0);
        return;
      }
      if (!document.hidden) {
        lastNow = performance.now();
        tick();
      }
    }

    uniformsRef.current = {
      primary: primaryColor,
      secondary: secondaryColor,
      rim: rimColor,
      auraAlpha: initialPalette.auraAlpha,
      lingaAlpha: initialPalette.lingaAlpha,
      emberAlpha: initialPalette.emberAlpha,
      isLight: mode === 'bhojpatra' ? 1 : 0,
      renderOnce: () => renderFrame(0),
      setBlending: (isLight: boolean) => {
        const nextBlend = isLight ? THREE.NormalBlending : THREE.AdditiveBlending;
        if (auraMat.blending !== nextBlend) {
          auraMat.blending = nextBlend;
          auraMat.needsUpdate = true;
        }
        if (lingaMat.blending !== nextBlend) {
          lingaMat.blending = nextBlend;
          lingaMat.needsUpdate = true;
        }
        if (emberMat.blending !== nextBlend) {
          emberMat.blending = nextBlend;
          emberMat.needsUpdate = true;
        }
        auraMat.uniforms.uIsLight.value = isLight ? 1 : 0;
        auraMat.uniforms.uAuraAlpha.value = uniformsRef.current?.auraAlpha ?? initialPalette.auraAlpha;
        lingaMat.uniforms.uLingaAlpha.value =
          variant === 'splash' ? 0 : (uniformsRef.current?.lingaAlpha ?? initialPalette.lingaAlpha);
        emberMat.uniforms.uEmberAlpha.value = uniformsRef.current?.emberAlpha ?? initialPalette.emberAlpha;
      },
    };

    const handleVisibility = () => {
      if (document.hidden) {
        stopLoop();
      } else {
        startOrRenderStill();
      }
    };

    const handleReducedMotion = (e: MediaQueryListEvent) => {
      prefersReducedMotion = e.matches;
      startOrRenderStill();
    };

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      contextLost = true;
      stopLoop();
    };

    const handleContextRestored = () => {
      contextLost = false;
      syncCameraAspect();
      startOrRenderStill();
    };

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(() => {
        syncCameraAspect();
        if (prefersReducedMotion) renderFrame(0);
      });
      resizeObserver.observe(container);
    } else {
      window.addEventListener('resize', syncCameraAspect);
    }

    document.addEventListener('visibilitychange', handleVisibility);
    reducedMotionQuery.addEventListener('change', handleReducedMotion);
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored);

    startOrRenderStill();

    return () => {
      disposed = true;
      uniformsRef.current = null;
      stopLoop();

      resizeObserver?.disconnect();
      window.removeEventListener('resize', syncCameraAspect);
      document.removeEventListener('visibilitychange', handleVisibility);
      reducedMotionQuery.removeEventListener('change', handleReducedMotion);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);

      auraGeo.dispose();
      auraMat.dispose();
      lingaGeo.dispose();
      pithaGeo.dispose();
      lingaMat.dispose();
      emberGeo.dispose();
      emberMat.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [variant]);

  // Update universe / Bhojpatra palette uniforms in-place without recreating WebGLRenderer
  useEffect(() => {
    const state = uniformsRef.current;
    if (!state) return;
    const palette = getPalette(mode, universe);
    state.primary.set(palette.primary);
    state.secondary.set(palette.secondary);
    state.rim.set(palette.rim);
    state.auraAlpha = palette.auraAlpha;
    state.lingaAlpha = palette.lingaAlpha;
    state.emberAlpha = palette.emberAlpha;
    state.setBlending(mode === 'bhojpatra');
    state.renderOnce();
  }, [mode, universe]);

  return <div ref={containerRef} className={className} aria-hidden="true" />;
});
