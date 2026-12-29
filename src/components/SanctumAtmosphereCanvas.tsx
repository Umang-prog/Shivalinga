import { memo, useEffect, useRef } from 'react';
import * as THREE from 'three';
import { type UniverseId } from '../types/shiva';
import { createResonanceField } from '../three/resonanceField';
import {
  getAcousticPalette,
  getWebGLCapabilities,
  resonanceControl,
} from '../three/resonanceState';

export interface SanctumAtmosphereCanvasProps {
  mode?: 'dark' | 'bhojpatra';
  universe?: UniverseId;
  variant?: 'sanctum' | 'splash';
  className?: string;
}

const VOID_HORIZON_VERTEX = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const VOID_HORIZON_FRAGMENT = `
varying vec2 vUv;
uniform float uTime;
uniform float uPulse;
uniform float uAspect;
uniform float uIsLight;
uniform vec2 uTilt;
uniform vec3 uAmberColor;
uniform vec3 uSecondaryColor;
uniform vec3 uVoidColor;

void main() {
  vec2 p = vUv - vec2(0.5, 0.54 + uTilt.y * 0.045);
  p.x *= uAspect;
  p.x -= uTilt.x * 0.05;

  float r = length(p);
  float band = exp(-abs(p.y + 0.16 - uTilt.y * 0.05) * 7.2) * exp(-p.x * p.x * 0.48);
  float wave = sin(r * 18.0 - uTime * 0.62) * 0.5 + 0.5;
  float halo = exp(-r * r * 2.05) * (0.62 + 0.38 * wave);

  vec3 col = mix(uVoidColor, uSecondaryColor, 0.22 + 0.24 * band);
  col = mix(col, uAmberColor, smoothstep(0.18, 0.85, halo) * 0.38 + uPulse * 0.22);

  float alpha = (halo * 0.20 + band * 0.13) * (1.0 + uPulse * 0.42);
  if (uIsLight > 0.5) {
    alpha *= 0.16;
  }
  if (alpha < 0.004) discard;
  gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.30));
}
`;

/**
 * Interactive Pitch-Indigo Resonance Background:
 * - Zero temple silhouettes or heavy render targets
 * - Directional Resonance Field streaks + orbital dust motes + subtle interferometric horizon sheen
 * - Automatically pauses completely during BookPageReader viewing, verse swiping, background tab, or reduced motion
 */
export const SanctumAtmosphereCanvas = memo(function SanctumAtmosphereCanvas({
  mode = 'dark',
  universe = 'shiva',
  className = 'absolute inset-0 w-full h-full pointer-events-none',
}: SanctumAtmosphereCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  const controlsRef = useRef<{
    updatePalette: (u: UniverseId, light: boolean, p: string, chIdx: number) => void;
    renderOnce: () => void;
  } | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const caps = getWebGLCapabilities();
    if (!caps.supported) return;

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let prefersReducedMotion = reducedMotionQuery.matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: false,
        powerPreference: 'low-power',
        depth: false,
        stencil: false,
      });
    } catch {
      return;
    }

    const width = Math.max(container.clientWidth, 1);
    const height = Math.max(container.clientHeight, 1);
    const pixelRatio = Math.min(window.devicePixelRatio || 1, caps.isSoftwareGl ? 1 : 1.5);

    renderer.setPixelRatio(pixelRatio);
    renderer.setSize(width, height, false);
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    renderer.domElement.setAttribute('aria-hidden', 'true');
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const aspect = width / height;
    const camera = new THREE.PerspectiveCamera(42, aspect, 0.1, 30);
    camera.position.set(0, 0, 5.2);

    const initialSnap = resonanceControl.getSnapshot();
    const initialPalette = getAcousticPalette(
      universe,
      initialSnap.activeParampara,
      initialSnap.activeChapterIdx
    );

    const amberColor = new THREE.Color(initialPalette.amberHex);
    const secondaryColor = new THREE.Color(initialPalette.secondaryHex);
    const voidColor = new THREE.Color(initialPalette.voidHex);

    const horizonGeo = new THREE.PlaneGeometry(14, 10);
    const horizonMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uPulse: { value: 0 },
        uAspect: { value: aspect },
        uIsLight: { value: mode === 'bhojpatra' ? 1 : 0 },
        uTilt: { value: new THREE.Vector2(0, 0) },
        uAmberColor: { value: amberColor },
        uSecondaryColor: { value: secondaryColor },
        uVoidColor: { value: voidColor },
      },
      vertexShader: VOID_HORIZON_VERTEX,
      fragmentShader: VOID_HORIZON_FRAGMENT,
      transparent: true,
      depthWrite: false,
      blending: mode === 'bhojpatra' ? THREE.NormalBlending : THREE.AdditiveBlending,
    });

    const horizonPlane = new THREE.Mesh(horizonGeo, horizonMat);
    horizonPlane.position.set(0, 0, -2.5);
    scene.add(horizonPlane);

    const field = createResonanceField(initialPalette, {
      moteCount: Math.max(24, Math.round(caps.moteCount * 0.6)),
      streakCount: 0,
      pixelRatio,
      spanX: 6.4,
      spanY: 4.8,
      spanZ: 3.4,
      isLightMode: mode === 'bhojpatra',
    });
    scene.add(field.group);

    let disposed = false;
    let contextLost = false;
    let paused = initialSnap.readerOpen || initialSnap.swiping;
    let rafId = 0;
    let timerId = 0;
    let elapsed = 0;
    let lastNow = performance.now();
    let pulseLevel = 0;
    let lastPulseStamp = initialSnap.pulseUpdatedAt;

    function syncSize() {
      if (!container || disposed) return;
      const w = Math.max(container.clientWidth, 1);
      const h = Math.max(container.clientHeight, 1);
      const nextAspect = w / h;
      camera.aspect = nextAspect;
      camera.updateProjectionMatrix();
      horizonMat.uniforms.uAspect.value = nextAspect;
      renderer.setSize(w, h, false);
    }

    function renderFrame(dt: number) {
      if (disposed || contextLost) return;
      elapsed += dt;
      pulseLevel = THREE.MathUtils.damp(pulseLevel, 0, 2.5, Math.max(dt, 0.001));

      const snap = resonanceControl.getSnapshot();
      horizonMat.uniforms.uTime.value = elapsed;
      horizonMat.uniforms.uPulse.value = pulseLevel;
      horizonMat.uniforms.uTilt.value.set(
        snap.pointerX,
        snap.pointerY + (snap.scrollNorm - 0.5) * 0.6
      );

      field.update(elapsed, pulseLevel, snap.pointerX, snap.pointerY, snap.scrollNorm);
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

    function shouldRun(): boolean {
      return !disposed && !contextLost && !paused && !document.hidden && !prefersReducedMotion;
    }

    function afterDraw(fn: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync =
        typeof gl.fenceSync === 'function'
          ? gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0)
          : null;
      if (!sync) {
        timerId = window.setTimeout(fn, 90);
        return;
      }
      gl.flush();
      const poll = () => {
        if (!shouldRun()) {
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
          timerId = window.setTimeout(fn, 90);
        } else {
          timerId = window.setTimeout(poll, 16);
        }
      };
      poll();
    }

    function tick() {
      if (!shouldRun()) return;
      const now = performance.now();
      const dt = Math.min((now - lastNow) / 1000, 0.1);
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
      if (disposed || contextLost || paused) return;
      if (prefersReducedMotion) {
        renderFrame(0);
        return;
      }
      if (!document.hidden) {
        lastNow = performance.now();
        tick();
      }
    }

    controlsRef.current = {
      updatePalette: (u, isLight, p, chIdx) => {
        const pal = getAcousticPalette(u, p, chIdx);
        amberColor.set(pal.amberHex);
        secondaryColor.set(pal.secondaryHex);
        voidColor.set(pal.voidHex);
        horizonMat.uniforms.uIsLight.value = isLight ? 1 : 0;
        const nextBlend = isLight ? THREE.NormalBlending : THREE.AdditiveBlending;
        if (horizonMat.blending !== nextBlend) {
          horizonMat.blending = nextBlend;
          horizonMat.needsUpdate = true;
        }
        field.setPalette(pal, isLight);
        if (!paused) renderFrame(0);
      },
      renderOnce: () => renderFrame(0),
    };

    const unsub = resonanceControl.subscribe(() => {
      const snap = resonanceControl.getSnapshot();
      const nextPaused = snap.readerOpen || snap.swiping;
      if (snap.pulseUpdatedAt !== lastPulseStamp) {
        lastPulseStamp = snap.pulseUpdatedAt;
        pulseLevel = Math.max(pulseLevel, snap.pulseStrength);
        const pal = getAcousticPalette(
          snap.activeUniverse || universe,
          snap.activeParampara,
          snap.activeChapterIdx
        );
        amberColor.set(pal.amberHex);
        secondaryColor.set(pal.secondaryHex);
        voidColor.set(pal.voidHex);
        field.setPalette(pal, horizonMat.uniforms.uIsLight.value > 0.5);
      }
      if (nextPaused !== paused) {
        paused = nextPaused;
        syncLoopState();
      }
    });

    // Passive global pointer & scroll tilt tracking for subtle interferometric sheen
    let scrollRafPending = false;
    const onPointerMove = (e: PointerEvent) => {
      if (paused) return;
      const w = Math.max(window.innerWidth, 1);
      const h = Math.max(window.innerHeight, 1);
      resonanceControl.setPointer((e.clientX / w) * 2 - 1, (e.clientY / h) * 2 - 1);
    };
    const onScroll = () => {
      if (paused || scrollRafPending) return;
      scrollRafPending = true;
      window.requestAnimationFrame(() => {
        scrollRafPending = false;
        const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        resonanceControl.setScrollNorm(window.scrollY / maxScroll);
      });
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });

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

    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(() => {
        syncSize();
        if (prefersReducedMotion && !paused) renderFrame(0);
      });
      ro.observe(container);
    } else {
      window.addEventListener('resize', syncSize);
    }

    document.addEventListener('visibilitychange', handleVisibility);
    reducedMotionQuery.addEventListener('change', handleReducedMotion);
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored);

    syncLoopState();

    return () => {
      disposed = true;
      controlsRef.current = null;
      stopLoop();
      unsub();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
      ro?.disconnect();
      window.removeEventListener('resize', syncSize);
      document.removeEventListener('visibilitychange', handleVisibility);
      reducedMotionQuery.removeEventListener('change', handleReducedMotion);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);

      horizonGeo.dispose();
      horizonMat.dispose();
      field.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  useEffect(() => {
    const snap = resonanceControl.getSnapshot();
    controlsRef.current?.updatePalette(
      universe,
      mode === 'bhojpatra',
      snap.activeParampara,
      snap.activeChapterIdx
    );
  }, [mode, universe]);

  return <div ref={containerRef} className={className} aria-hidden="true" />;
});
