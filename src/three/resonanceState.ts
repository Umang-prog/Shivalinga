import { type UniverseId } from '../types/shiva';

export type WebGLPerformanceTier = 'high' | 'medium' | 'low';

export interface WebGLCapabilitiesProfile {
  supported: boolean;
  isSoftwareGl: boolean;
  tier: WebGLPerformanceTier;
  maxPixelRatio: number;
  textureSize: number;
  latheRadialSegments: number;
  latheHeightSegments: number;
  enableBloom: boolean;
  enablePlanarReflector: boolean;
  reflectorSize: number;
  moteCount: number;
  streakCount: number;
}

export interface AcousticNodePalette {
  amberHex: string;
  secondaryHex: string;
  rimHex: string;
  vaporHex: string;
  voidHex: string;
}

export interface ResonanceSnapshot {
  readerOpen: boolean;
  swiping: boolean;
  pulseStrength: number;
  pulseUpdatedAt: number;
  activeUniverse: UniverseId;
  activeParampara: string;
  activeChapterIdx: number;
  pointerX: number;
  pointerY: number;
  scrollNorm: number;
  audioPlaying: boolean;
  chantPulseUntil: number;
}

let cachedCaps: WebGLCapabilitiesProfile | null = null;

export function getWebGLCapabilities(): WebGLCapabilitiesProfile {
  if (cachedCaps) return cachedCaps;

  if (typeof window === 'undefined' || typeof document === 'undefined') {
    cachedCaps = {
      supported: false,
      isSoftwareGl: true,
      tier: 'low',
      maxPixelRatio: 1,
      textureSize: 256,
      latheRadialSegments: 48,
      latheHeightSegments: 64,
      enableBloom: false,
      enablePlanarReflector: false,
      reflectorSize: 256,
      moteCount: 36,
      streakCount: 14,
    };
    return cachedCaps;
  }

  let supported = false;
  let isSoftwareGl = false;

  try {
    const probe = document.createElement('canvas');
    const gl = probe.getContext('webgl2') || probe.getContext('webgl');
    if (gl) {
      supported = true;
      const ext = gl.getExtension('WEBGL_debug_renderer_info');
      const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
      const gpu = String(gl.getParameter(param) || '');
      isSoftwareGl = /swiftshader|llvmpipe|softpipe|software|mesa offscreen|microsoft basic render/i.test(gpu);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    }
  } catch {
    supported = false;
  }

  const cores = typeof navigator !== 'undefined' && navigator.hardwareConcurrency ? navigator.hardwareConcurrency : 4;
  const isSmallMobile = window.innerWidth < 640 || /Android|iPhone|iPad|Mobile/i.test(navigator.userAgent || '');

  let tier: WebGLPerformanceTier = 'high';
  if (isSoftwareGl || !supported || cores <= 2) {
    tier = 'low';
  } else if (isSmallMobile || cores <= 4) {
    tier = 'medium';
  }

  cachedCaps = {
    supported,
    isSoftwareGl,
    tier,
    maxPixelRatio: isSoftwareGl ? 1 : tier === 'low' ? 1.25 : tier === 'medium' ? 1.5 : 2,
    textureSize: tier === 'high' ? 512 : 256,
    latheRadialSegments: tier === 'high' ? 96 : tier === 'medium' ? 72 : 48,
    latheHeightSegments: tier === 'high' ? 128 : tier === 'medium' ? 88 : 56,
    enableBloom: !isSoftwareGl && tier !== 'low',
    enablePlanarReflector: !isSoftwareGl && tier !== 'low',
    reflectorSize: tier === 'high' ? 512 : 256,
    moteCount: tier === 'high' ? 110 : tier === 'medium' ? 72 : 38,
    streakCount: tier === 'high' ? 44 : tier === 'medium' ? 28 : 14,
  };

  return cachedCaps;
}

export function getAcousticPalette(
  universe: UniverseId,
  parampara?: string,
  chapterIdx = 0
): AcousticNodePalette {
  const key = (parampara || '').toLowerCase();

  // Localized warm-amber & cool-cyan/violet node accents shifted subtly by Parampara & chapter
  if (universe === 'shakti') {
    const cyanShift = key.includes('vidya') || key.includes('tantra') ? '#38BDF8' : '#A78BFA';
    return {
      amberHex: '#E59A4B',
      secondaryHex: chapterIdx % 2 === 1 ? '#38BDF8' : cyanShift,
      rimHex: '#C084FC',
      vaporHex: '#4C335E',
      voidHex: '#0A050B',
    };
  }

  if (universe === 'sangam') {
    return {
      amberHex: '#E6A756',
      secondaryHex: chapterIdx % 2 === 1 ? '#22D3EE' : '#A78BFA',
      rimHex: '#7DD3FC',
      vaporHex: '#3B2F54',
      voidHex: '#08060D',
    };
  }

  // Shiva Universe: warm amber + cool cyan/violet accents tuned by Parampara
  let secondaryHex = '#38BDF8';
  if (key.includes('kashmir') || key.includes('pratyabhijna')) {
    secondaryHex = '#67E8F9';
  } else if (key.includes('agama') || key.includes('siddhanta')) {
    secondaryHex = '#818CF8';
  } else if (key.includes('purana') || key.includes('vedic')) {
    secondaryHex = '#38BDF8';
  } else if (key.includes('nath') || key.includes('siddha')) {
    secondaryHex = '#A78BFA';
  }

  return {
    amberHex: '#D9822B',
    secondaryHex,
    rimHex: '#93C5FD',
    vaporHex: '#253252',
    voidHex: '#060810',
  };
}

const snapshot: ResonanceSnapshot = {
  readerOpen: false,
  swiping: false,
  pulseStrength: 0,
  pulseUpdatedAt: 0,
  activeUniverse: 'shiva',
  activeParampara: '',
  activeChapterIdx: 0,
  pointerX: 0,
  pointerY: 0,
  scrollNorm: 0,
  audioPlaying: false,
  chantPulseUntil: 0,
};

type Listener = () => void;
const listeners = new Set<Listener>();
let swipeReleaseTimer: number | null = null;

function emit() {
  listeners.forEach((fn) => fn());
}

export const resonanceControl = {
  getSnapshot(): ResonanceSnapshot {
    return snapshot;
  },

  subscribe(listener: Listener): () => void {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  },

  setReaderOpen(open: boolean): void {
    if (snapshot.readerOpen === open) return;
    snapshot.readerOpen = open;
    if (!open) {
      snapshot.swiping = false;
    }
    emit();
  },

  setSwiping(active: boolean): void {
    if (swipeReleaseTimer !== null && typeof window !== 'undefined') {
      window.clearTimeout(swipeReleaseTimer);
      swipeReleaseTimer = null;
    }
    if (active) {
      if (!snapshot.swiping) {
        snapshot.swiping = true;
        emit();
      }
      return;
    }
    if (typeof window !== 'undefined') {
      swipeReleaseTimer = window.setTimeout(() => {
        swipeReleaseTimer = null;
        if (snapshot.swiping) {
          snapshot.swiping = false;
          emit();
        }
      }, 240);
    } else {
      snapshot.swiping = false;
      emit();
    }
  },

  pulseNode(opts: { universe?: UniverseId; parampara?: string; chapterIdx?: number; intensity?: number }): void {
    if (opts.universe) snapshot.activeUniverse = opts.universe;
    if (opts.parampara !== undefined) snapshot.activeParampara = opts.parampara;
    if (opts.chapterIdx !== undefined) snapshot.activeChapterIdx = opts.chapterIdx;
    snapshot.pulseStrength = Math.max(snapshot.pulseStrength, opts.intensity ?? 1.0);
    snapshot.pulseUpdatedAt = typeof performance !== 'undefined' ? performance.now() : Date.now();
    emit();
  },

  setPointer(x: number, y: number): void {
    snapshot.pointerX = Math.max(-1, Math.min(1, x));
    snapshot.pointerY = Math.max(-1, Math.min(1, y));
  },

  setScrollNorm(scrollNorm: number): void {
    snapshot.scrollNorm = Math.max(0, Math.min(1, scrollNorm));
  },

  setAudioPlaying(playing: boolean): void {
    if (snapshot.audioPlaying === playing) return;
    snapshot.audioPlaying = playing;
    snapshot.pulseUpdatedAt = typeof performance !== 'undefined' ? performance.now() : Date.now();
    if (playing) {
      snapshot.pulseStrength = Math.max(snapshot.pulseStrength, 0.72);
    }
    emit();
  },

  triggerChantPulse(durationSec = 4.5, intensity = 0.9): void {
    const now = typeof performance !== 'undefined' ? performance.now() : Date.now();
    snapshot.chantPulseUntil = Math.max(snapshot.chantPulseUntil, now + durationSec * 1000);
    snapshot.pulseStrength = Math.max(snapshot.pulseStrength, intensity);
    snapshot.pulseUpdatedAt = now;
    emit();
  },
};
