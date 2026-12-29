import { memo, useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { Reflector } from 'three/examples/jsm/objects/Reflector.js';
import { type UniverseId } from '../types/shiva';
import { createNightVoidEnvironment } from '../three/nightHdri';
import { createTattvaPBRSet } from '../three/tattvaMaterials';
import { createWaveMonolithAssembly } from '../three/waveMonolith';
import { createSanctuaryEnvironment } from '../three/sanctuaryEnvironment';
import { createResonanceField } from '../three/resonanceField';
import { createRearSanctumBackdrop } from '../three/rearSanctumBackdrop';
import {
  getAcousticPalette,
  getWebGLCapabilities,
  resonanceControl,
} from '../three/resonanceState';

const CinemaGradeShader = {
  uniforms: {
    tDiffuse: { value: null },
    uWarmHighlight: { value: new THREE.Color('#ffdca8') },
    uCoolShadow: { value: new THREE.Color('#141c32') },
    uVignetteStrength: { value: 0.20 },
  },
  vertexShader: `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    uniform sampler2D tDiffuse;
    uniform vec3 uWarmHighlight;
    uniform vec3 uCoolShadow;
    uniform float uVignetteStrength;
    varying vec2 vUv;
    void main() {
      vec4 texel = texture2D(tDiffuse, vUv);
      vec3 col = pow(max(texel.rgb, vec3(0.0)), vec3(0.95));
      float luma = dot(col, vec3(0.2126, 0.7152, 0.0722));
      // Gentle charcoal slate lift so stone texture never crushes into pure black
      col = mix(col, max(col, uCoolShadow), smoothstep(0.14, 0.0, luma) * 0.20);
      col = mix(col, col * uWarmHighlight, smoothstep(0.52, 1.05, luma) * 0.12);
      // Light edge vignette only
      vec2 d = vUv - 0.5;
      float vig = 1.0 - smoothstep(0.42, 0.92, length(d)) * uVignetteStrength;
      gl_FragColor = vec4(col * vig, texel.a);
    }
  `,
};

export interface CosmologicalMonolithHeroProps {
  universe: UniverseId;
  variant?: 'hero' | 'splash';
  paramparaKey?: string;
  className?: string;
  interactive?: boolean;
}

/**
 * Non-temple Sculpted Wave-Monolith 3D Hero:
 * - Brushed obsidian + micro-etched slate + anisotropic liquid-metal PBR materials
 * - Deep-void Night HDRI reflections with sharp edge separation
 * - Localized amber & cyan/violet practical node lights pulsing gently on Parampara/chapter changes
 * - Curved interferometric mercury-glass horizon sheen (+ planar Reflector on capable GPUs)
 * - Harmonic volumetric vapor bands & Resonance Field streaks/motes
 * - Selective micro-bloom & ACESFilmic grade, LOD-gated and auto-paused during reader/swiping
 */
export const CosmologicalMonolithHero = memo(function CosmologicalMonolithHero({
  universe,
  variant = 'hero',
  paramparaKey = '',
  className = 'absolute inset-0 w-full h-full',
  interactive = true,
}: CosmologicalMonolithHeroProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [hasOrbited, setHasOrbited] = useState(false);

  const controlsRef = useRef<{
    resetOrbit: () => void;
    updateUniverse: (u: UniverseId, p: string, chIdx: number) => void;
    renderOnce: () => void;
  } | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const caps = getWebGLCapabilities();
    if (!caps.supported) return;

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let prefersReducedMotion = reducedMotionQuery.matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !caps.isSoftwareGl,
        alpha: true,
        powerPreference: variant === 'splash' ? 'default' : 'high-performance',
        stencil: false,
      });
    } catch {
      return;
    }

    const width = Math.max(container.clientWidth, 1);
    const height = Math.max(container.clientHeight, 1);
    const pixelRatio = Math.min(window.devicePixelRatio || 1, caps.maxPixelRatio);

    renderer.setPixelRatio(pixelRatio);
    renderer.setSize(width, height, false);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.28;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.shadowMap.enabled = !caps.isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    renderer.domElement.setAttribute('aria-hidden', 'true');
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const initialSnap = resonanceControl.getSnapshot();
    const initialPalette = getAcousticPalette(
      universe,
      paramparaKey || initialSnap.activeParampara,
      initialSnap.activeChapterIdx
    );

    // Exponential sanctuary fog so recessed stone arch bays fade serenely into deep obsidian void
    const fog = new THREE.FogExp2(initialPalette.voidHex, 0.145);
    scene.fog = fog;

    const camera = new THREE.PerspectiveCamera(
      variant === 'splash' ? 37 : width < 768 ? 38 : 35,
      width / height,
      0.1,
      40
    );

    const computeHeroFrame = (w: number, h: number) => {
      const aspect = w / Math.max(1, h);
      if (variant === 'splash') {
        const zPull = aspect < 0.85 ? 4.45 / Math.max(0.68, aspect / 0.82) : 4.45;
        return {
          fov: 37,
          camX: 0,
          camY: 0.08,
          camZ: Math.min(5.45, zPull),
          targetX: 0,
          targetY: -0.28,
        };
      }
      if (w >= 768) {
        return {
          fov: 35,
          camX: -0.82,
          camY: 0.16,
          camZ: 4.45,
          targetX: -0.58,
          targetY: -0.16,
        };
      }
      // Mobile hero viewport: frame full dome, Tripundra, wide Jaladhāri, and Diyas centered cleanly above bottom HUD
      const mobileFov = 38;
      const tanHalfV = Math.tan(THREE.MathUtils.degToRad(mobileFov * 0.5));
      const safeAspect = Math.max(0.62, aspect);
      const mobileCamZ = THREE.MathUtils.clamp(1.52 / (tanHalfV * safeAspect), 5.15, 6.25);
      return {
        fov: mobileFov,
        camX: 0.06,
        camY: -0.06,
        camZ: mobileCamZ,
        targetX: 0.06,
        targetY: -0.54,
      };
    };

    const initFrame = computeHeroFrame(width, height);
    camera.fov = initFrame.fov;
    camera.updateProjectionMatrix();
    camera.position.set(initFrame.camX, initFrame.camY, initFrame.camZ);
    camera.lookAt(initFrame.targetX, initFrame.targetY, 0);

    // 1. Deep-Void Night HDRI Studio Environment
    const envMap = createNightVoidEnvironment(renderer, {
      amberColor: initialPalette.amberHex,
      coolColor: initialPalette.secondaryHex,
      voidColor: initialPalette.voidHex,
    });
    scene.environment = envMap;

    // 2. Sanctum Lighting Rig (Warm Ivory/Amber Front-Left Key + Cool-Blue/Silver Behind-Right Rim + Rich Fill)
    const ambientFill = new THREE.AmbientLight('#323c54', 0.44);
    scene.add(ambientFill);

    const hemiLight = new THREE.HemisphereLight('#9eb4ea', '#252b3c', 0.72);
    scene.add(hemiLight);

    const keyDir = new THREE.DirectionalLight('#ffe2b8', 2.85);
    keyDir.position.set(-2.6, 3.6, 3.4);
    if (!caps.isSoftwareGl) {
      keyDir.castShadow = true;
      keyDir.shadow.mapSize.set(512, 512);
      keyDir.shadow.camera.left = -2.4;
      keyDir.shadow.camera.right = 2.4;
      keyDir.shadow.camera.top = 2.4;
      keyDir.shadow.camera.bottom = -2.4;
      keyDir.shadow.camera.near = 0.8;
      keyDir.shadow.camera.far = 10;
      keyDir.shadow.bias = -0.0005;
      keyDir.shadow.normalBias = 0.02;
    }
    scene.add(keyDir);

    const rimSilverBase = new THREE.Color('#9ed2ff');
    const rimDir = new THREE.DirectionalLight('#9ed2ff', 2.55);
    rimDir.position.set(3.2, 2.8, -2.9);
    scene.add(rimDir);

    // Practical stone-edge fill & warm front-lower lamp bounce
    const amberNodeLight = new THREE.PointLight(initialPalette.amberHex, 1.85, 4.8, 1.85);
    amberNodeLight.position.set(-1.1, 0.35, 1.15);
    scene.add(amberNodeLight);

    const coolNodeLight = new THREE.PointLight(initialPalette.secondaryHex, 1.45, 4.6, 1.85);
    coolNodeLight.position.set(1.15, 0.25, -0.9);
    scene.add(coolNodeLight);

    // 3. Heavy Carved Basalt & Granite Shivalinga Assembly
    const pbr = createTattvaPBRSet(renderer, caps.textureSize);
    const monolith = createWaveMonolithAssembly(
      pbr,
      initialPalette,
      caps.latheRadialSegments,
      caps.latheHeightSegments,
      universe
    );
    scene.add(monolith.root);

    // 3a. Ancient Stone Sanctuary Arches, Carved Floor & Ring of Glowing Diyas
    const sanctuary = createSanctuaryEnvironment(
      pbr,
      initialPalette,
      variant === 'hero' && caps.tier !== 'low'
    );
    scene.add(sanctuary.group);

    // 3b. Multi-Layered Cinematic Rear Backdrop (Luminous Nebula, Diagonal God-Rays, Incense Smoke & Soft Celestial Dust)
    const rearBackdrop = createRearSanctumBackdrop(initialPalette, {
      dustCount: Math.max(36, Math.round(caps.moteCount * 1.15)),
      pixelRatio,
    });
    scene.add(rearBackdrop.group);

    // 4. Optional Planar Reflector layered cleanly beneath the grounded stone floor
    let reflector: Reflector | null = null;
    let reflectorGeo: THREE.BufferGeometry | null = null;
    if (caps.enablePlanarReflector) {
      reflectorGeo = new THREE.CircleGeometry(1.95, 48);
      reflector = new Reflector(reflectorGeo, {
        color: new THREE.Color('#090d16'),
        textureWidth: caps.reflectorSize,
        textureHeight: caps.reflectorSize,
        clipBias: 0.003,
        multisample: 0,
      });
      reflector.rotation.x = -Math.PI * 0.5;
      reflector.position.set(0, -1.158, 0);
      reflector.renderOrder = 0;
      scene.add(reflector);
    }

    // 5. Softer Celestial Particle Dust Motes (rain streaks disabled)
    const field = createResonanceField(initialPalette, {
      moteCount: Math.max(20, Math.round(caps.moteCount * 0.65)),
      streakCount: 0,
      pixelRatio,
      spanX: 4.8,
      spanY: 3.4,
      spanZ: 3.2,
    });
    scene.add(field.group);

    // 6. Controlled Cinema Color Grade & Restrained Micro-Bloom (diya flames & rim highlights only)
    let composer: EffectComposer | null = null;
    let bloomPass: UnrealBloomPass | null = null;
    if (caps.enableBloom) {
      composer = new EffectComposer(renderer);
      composer.setPixelRatio(pixelRatio);
      composer.setSize(width, height);
      const renderPass = new RenderPass(scene, camera);
      bloomPass = new UnrealBloomPass(new THREE.Vector2(width, height), 0.24, 0.30, 0.88);
      const outputPass = new OutputPass();
      const cinemaPass = new ShaderPass(CinemaGradeShader);
      composer.addPass(renderPass);
      composer.addPass(bloomPass);
      composer.addPass(outputPass);
      composer.addPass(cinemaPass);
    }

    if (!caps.isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Pre-allocated math objects outside animation loop
    const targetAmberColor = new THREE.Color(initialPalette.amberHex);
    const targetSecondaryColor = new THREE.Color(initialPalette.secondaryHex);
    const targetVoidColor = new THREE.Color(initialPalette.voidHex);
    const targetRimColor = new THREE.Color('#9ed2ff');
    const lookTarget = new THREE.Vector3();

    let disposed = false;
    let contextLost = false;
    let isIntersecting = true;
    let readerPaused = initialSnap.readerOpen || initialSnap.swiping;
    let rafId = 0;
    let timerId = 0;
    let elapsed = 0;
    let lastNow = performance.now();

    // Pointer / Orbit interaction state
    let pointerX = 0;
    let pointerY = 0;
    let userOrbitYaw = 0;
    let userOrbitPitch = 0;
    let targetOrbitYaw = 0;
    let targetOrbitPitch = 0;
    let isDragging = false;
    let dragStartX = 0;
    let dragStartY = 0;
    let dragTravel = 0;
    let pulseLevel = 0;
    let audioActiveLevel =
      initialSnap.audioPlaying || performance.now() < initialSnap.chantPulseUntil ? 1.0 : 0.0;
    let lastPulseStamp = initialSnap.pulseUpdatedAt;

    let viewportW = width;
    let viewportH = height;

    function computeCameraTargets(w: number, h: number) {
      const frame = computeHeroFrame(w, h);
      const aspect = w / Math.max(1, h);
      camera.fov = frame.fov;
      camera.aspect = aspect;
      camera.position.z = frame.camZ;
      camera.updateProjectionMatrix();
    }

    function syncSize() {
      if (!container || disposed) return;
      const w = Math.max(container.clientWidth, 1);
      const h = Math.max(container.clientHeight, 1);
      viewportW = w;
      viewportH = h;
      computeCameraTargets(w, h);
      renderer.setSize(w, h, false);
      if (composer) {
        composer.setSize(w, h);
      }
      if (bloomPass) {
        bloomPass.setSize(w, h);
      }
    }

    function renderFrame(dt: number) {
      if (disposed || contextLost) return;
      elapsed += dt;

      // Decay acoustic pulse smoothly
      pulseLevel = THREE.MathUtils.damp(pulseLevel, 0, 2.8, Math.max(dt, 0.001));

      // Damp user orbit & localized colors smoothly
      userOrbitYaw = THREE.MathUtils.damp(userOrbitYaw, targetOrbitYaw, 5.5, Math.max(dt, 0.016));
      userOrbitPitch = THREE.MathUtils.damp(userOrbitPitch, targetOrbitPitch, 5.5, Math.max(dt, 0.016));

      // Blend cool-blue/silver rim subtly toward active parampara hue while keeping strong edge separation
      targetRimColor.copy(rimSilverBase).lerp(targetSecondaryColor, 0.38);
      rimDir.color.lerp(targetRimColor, 0.08);
      amberNodeLight.color.lerp(targetAmberColor, 0.08);
      coolNodeLight.color.lerp(targetSecondaryColor, 0.08);
      fog.color.lerp(targetVoidColor, 0.06);

      const snap = resonanceControl.getSnapshot();
      const nowMs = performance.now();
      const isChantWindow = nowMs < snap.chantPulseUntil;
      const targetAudio = snap.audioPlaying
        ? 1.0
        : isChantWindow
          ? Math.min(1.0, (snap.chantPulseUntil - nowMs) / 1400)
          : 0.0;
      if (dt <= 0) {
        audioActiveLevel = targetAudio;
      } else {
        audioActiveLevel = THREE.MathUtils.damp(audioActiveLevel, targetAudio, 4.2, dt);
      }

      const practicalPulse =
        1.0 + pulseLevel * 0.50 + audioActiveLevel * 0.18 + Math.sin(elapsed * 1.6) * 0.10;
      amberNodeLight.intensity = 1.85 * practicalPulse;
      coolNodeLight.intensity = 1.45 * practicalPulse;

      // Gentle precession of practical lights around the carved stone Shivalinga
      amberNodeLight.position.set(
        -Math.cos(elapsed * 0.22) * 1.15,
        0.30 + Math.sin(elapsed * 0.36) * 0.10,
        Math.sin(elapsed * 0.22) * 0.75 + 0.65
      );
      coolNodeLight.position.set(
        Math.cos(elapsed * 0.22 + 0.6) * 1.18,
        0.22 - Math.sin(elapsed * 0.32) * 0.10,
        -Math.sin(elapsed * 0.22 + 0.6) * 0.75 - 0.55
      );

      const scrollNorm = snap.scrollNorm;
      const effPX = pointerX || snap.pointerX;
      const effPY = pointerY || snap.pointerY;

      const baseFacingYaw = variant === 'hero' ? -0.30 : -0.18;
      monolith.root.rotation.y =
        baseFacingYaw + Math.sin(elapsed * 0.18) * 0.14 + userOrbitYaw + effPX * 0.16;
      monolith.root.rotation.x = userOrbitPitch + effPY * 0.04;
      monolith.updateUniforms(elapsed, pulseLevel, effPX, effPY, scrollNorm, audioActiveLevel);
      sanctuary.update(elapsed, pulseLevel, audioActiveLevel);
      rearBackdrop.update(elapsed, pulseLevel, effPX, effPY, scrollNorm, audioActiveLevel);
      field.update(elapsed, pulseLevel, effPX, effPY, scrollNorm);

      const frame = computeHeroFrame(viewportW, viewportH);
      camera.position.x = frame.camX + Math.sin(elapsed * 0.22) * 0.04 + effPX * 0.07;
      camera.position.y = frame.camY + Math.cos(elapsed * 0.18) * 0.028 - effPY * 0.04;
      camera.position.z = frame.camZ;
      lookTarget.set(frame.targetX, frame.targetY, 0);
      camera.lookAt(lookTarget);

      if (composer) {
        composer.render();
      } else {
        renderer.render(scene, camera);
      }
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

    function shouldAnimate(): boolean {
      return (
        !disposed &&
        !contextLost &&
        isIntersecting &&
        !readerPaused &&
        !document.hidden &&
        !prefersReducedMotion
      );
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
        if (!shouldAnimate()) {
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
      if (!shouldAnimate()) return;
      const now = performance.now();
      const dt = Math.min((now - lastNow) / 1000, 0.08);
      lastNow = now;
      renderFrame(dt);

      if (caps.isSoftwareGl) {
        afterDraw(tick);
      } else {
        rafId = window.requestAnimationFrame(tick);
      }
    }

    function syncLoopState() {
      stopLoop();
      if (disposed || contextLost) return;
      if (prefersReducedMotion && isIntersecting && !readerPaused) {
        renderFrame(0);
        return;
      }
      if (shouldAnimate()) {
        lastNow = performance.now();
        tick();
      }
    }

    controlsRef.current = {
      resetOrbit: () => {
        targetOrbitYaw = 0;
        targetOrbitPitch = 0;
        setHasOrbited(false);
        if (prefersReducedMotion) renderFrame(0);
      },
      updateUniverse: (u, p, chIdx) => {
        const pal = getAcousticPalette(u, p, chIdx);
        targetAmberColor.set(pal.amberHex);
        targetSecondaryColor.set(pal.secondaryHex);
        targetVoidColor.set(pal.voidHex);
        monolith.setUniverse(u);
        monolith.setPalette(pal);
        sanctuary.setPalette(pal);
        rearBackdrop.setPalette(pal);
        field.setPalette(pal, false);
        pulseLevel = Math.max(pulseLevel, 0.85);
        if (prefersReducedMotion) renderFrame(0);
      },
      renderOnce: () => renderFrame(0),
    };

    const unsubResonance = resonanceControl.subscribe(() => {
      const snap = resonanceControl.getSnapshot();
      const nextPaused = snap.readerOpen || snap.swiping;
      if (snap.pulseUpdatedAt !== lastPulseStamp) {
        lastPulseStamp = snap.pulseUpdatedAt;
        pulseLevel = Math.max(pulseLevel, snap.pulseStrength);
        const activeUniv = snap.activeUniverse || universe;
        const pal = getAcousticPalette(
          activeUniv,
          snap.activeParampara || paramparaKey,
          snap.activeChapterIdx
        );
        targetAmberColor.set(pal.amberHex);
        targetSecondaryColor.set(pal.secondaryHex);
        targetVoidColor.set(pal.voidHex);
        monolith.setUniverse(activeUniv);
        monolith.setPalette(pal);
        sanctuary.setPalette(pal);
        rearBackdrop.setPalette(pal);
        field.setPalette(pal, false);
        if (prefersReducedMotion && isIntersecting && !readerPaused) {
          renderFrame(0);
        }
      }
      if (nextPaused !== readerPaused) {
        readerPaused = nextPaused;
        syncLoopState();
      }
    });

    // Pointer interaction for subtle tilt, orbital drag, and tap acoustic pulse
    const dom = renderer.domElement;
    const onPointerDown = (e: PointerEvent) => {
      if (!interactive) return;
      isDragging = true;
      dragStartX = e.clientX;
      dragStartY = e.clientY;
      dragTravel = 0;
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!interactive) return;
      const rect = dom.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        pointerX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        pointerY = ((e.clientY - rect.top) / rect.height) * 2 - 1;
        resonanceControl.setPointer(pointerX, pointerY);
      }
      if (isDragging) {
        const dx = e.clientX - dragStartX;
        const dy = e.clientY - dragStartY;
        dragStartX = e.clientX;
        dragStartY = e.clientY;
        dragTravel += Math.hypot(dx, dy);
        targetOrbitYaw += dx * 0.0085;
        targetOrbitPitch = Math.max(-0.24, Math.min(0.24, targetOrbitPitch + dy * 0.005));
        if (dragTravel > 6) setHasOrbited(true);
      }
    };
    const onPointerUp = () => {
      if (!interactive) return;
      if (isDragging && dragTravel < 6) {
        pulseLevel = 1.0;
        resonanceControl.pulseNode({ universe, parampara: paramparaKey, intensity: 1.0 });
        if (prefersReducedMotion) renderFrame(0);
      }
      isDragging = false;
    };

    if (interactive) {
      dom.addEventListener('pointerdown', onPointerDown, { passive: true });
      window.addEventListener('pointermove', onPointerMove, { passive: true });
      window.addEventListener('pointerup', onPointerUp, { passive: true });
    }

    const handleVisibility = () => syncLoopState();
    const handleReducedMotion = (e: MediaQueryListEvent) => {
      prefersReducedMotion = e.matches;
      syncLoopState();
    };
    const handleContextLost = (e: Event) => {
      e.preventDefault();
      contextLost = true;
      stopLoop();
    };
    const handleContextRestored = () => {
      contextLost = false;
      syncSize();
      syncLoopState();
    };

    let io: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== 'undefined') {
      io = new IntersectionObserver(
        (entries) => {
          const visible = entries.some((entry) => entry.isIntersecting);
          if (visible !== isIntersecting) {
            isIntersecting = visible;
            syncLoopState();
          }
        },
        { threshold: 0.02 }
      );
      io.observe(container);
    }

    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(() => {
        syncSize();
        if (prefersReducedMotion) renderFrame(0);
      });
      ro.observe(container);
    } else {
      window.addEventListener('resize', syncSize);
    }

    document.addEventListener('visibilitychange', handleVisibility);
    reducedMotionQuery.addEventListener('change', handleReducedMotion);
    dom.addEventListener('webglcontextlost', handleContextLost);
    dom.addEventListener('webglcontextrestored', handleContextRestored);

    syncLoopState();

    return () => {
      disposed = true;
      controlsRef.current = null;
      stopLoop();
      unsubResonance();
      io?.disconnect();
      ro?.disconnect();
      window.removeEventListener('resize', syncSize);
      document.removeEventListener('visibilitychange', handleVisibility);
      reducedMotionQuery.removeEventListener('change', handleReducedMotion);
      dom.removeEventListener('webglcontextlost', handleContextLost);
      dom.removeEventListener('webglcontextrestored', handleContextRestored);
      if (interactive) {
        dom.removeEventListener('pointerdown', onPointerDown);
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('pointerup', onPointerUp);
      }

      monolith.dispose();
      sanctuary.dispose();
      rearBackdrop.dispose();
      field.dispose();
      pbr.dispose();
      envMap.dispose();
      reflectorGeo?.dispose();
      reflector?.dispose();
      composer?.dispose();
      renderer.dispose();

      if (dom.parentNode === container) {
        container.removeChild(dom);
      }
    };
  }, [variant, interactive]);

  useEffect(() => {
    const snap = resonanceControl.getSnapshot();
    controlsRef.current?.updateUniverse(
      universe,
      paramparaKey || snap.activeParampara,
      snap.activeChapterIdx
    );
  }, [universe, paramparaKey]);

  return (
    <div className={className}>
      <div
        ref={mountRef}
        className={`w-full h-full ${interactive ? 'cursor-grab active:cursor-grabbing' : 'pointer-events-none'}`}
        aria-hidden="true"
      />
      {interactive && hasOrbited && (
        <button
          type="button"
          onClick={() => controlsRef.current?.resetOrbit()}
          className="absolute top-3 right-3 z-30 min-h-[36px] px-3 rounded-xl border border-white/15 bg-[#070A14]/75 backdrop-blur-md text-[11px] font-sans-ui font-medium text-[#E5C784] hover:text-white transition-colors cursor-pointer active:scale-[0.97]"
          aria-label="Reset 3D monolith view"
        >
          Reset View
        </button>
      )}
      {interactive && !hasOrbited && variant === 'hero' && (
        <span
          className="pointer-events-none hidden sm:inline-block absolute bottom-3 right-4 z-10 text-[10px] font-sans-ui tracking-wide text-[#94A3B8]/80"
          aria-hidden="true"
        >
          Drag to orbit · Tap to resonate
        </span>
      )}
    </div>
  );
});
