import { memo, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  RotateCcw,
} from 'lucide-react';
import { SANGAM_36_TATTVA_BRIDGES } from '../data/sangamData';
import { ALL_36_TATTVA_FOLIOS } from '../data/tattvaFolios';
import {
  type ShaktiRealmId,
  type ShaivaRealmId,
  type TattvaDivision,
} from '../types/shiva';

interface TattvaNodeLayout {
  number: number;
  x: number;
  y: number;
  shortLabel: string;
  parents: number[];
  children: number[];
}

const NODE_LAYOUTS: TattvaNodeLayout[] = [
  // Band 1: Śuddha Tattvas (1–5)
  { number: 1, x: 265, y: 66, shortLabel: 'Śiva', parents: [], children: [2, 3] },
  { number: 2, x: 415, y: 66, shortLabel: 'Śakti', parents: [1], children: [3, 4, 5, 6] },
  { number: 3, x: 190, y: 138, shortLabel: 'Sadāśiva', parents: [1, 2], children: [4] },
  { number: 4, x: 340, y: 138, shortLabel: 'Īśvara', parents: [2, 3], children: [5] },
  { number: 5, x: 490, y: 138, shortLabel: 'Śuddhavidyā', parents: [2, 4], children: [6] },

  // Band 2: Śuddha-Aśuddha Tattvas (6–12)
  { number: 6, x: 340, y: 206, shortLabel: 'Māyā', parents: [2, 5], children: [7, 8, 9, 10, 11, 13] },
  { number: 7, x: 132, y: 274, shortLabel: 'Kalā', parents: [6], children: [12] },
  { number: 8, x: 236, y: 274, shortLabel: 'Vidyā', parents: [6], children: [12] },
  { number: 9, x: 340, y: 274, shortLabel: 'Rāga', parents: [6], children: [12] },
  { number: 10, x: 444, y: 274, shortLabel: 'Kāla', parents: [6], children: [12] },
  { number: 11, x: 548, y: 274, shortLabel: 'Niyati', parents: [6], children: [12] },
  { number: 12, x: 255, y: 342, shortLabel: 'Puruṣa', parents: [7, 8, 9, 10, 11], children: [13, 14] },

  // Band 3: Aśuddha Tattvas (13–36)
  { number: 13, x: 425, y: 342, shortLabel: 'Prakṛti', parents: [6, 12], children: [14] },
  { number: 14, x: 210, y: 412, shortLabel: 'Buddhi', parents: [12, 13], children: [15] },
  { number: 15, x: 340, y: 412, shortLabel: 'Ahaṅkāra', parents: [14], children: [16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31] },
  { number: 16, x: 470, y: 412, shortLabel: 'Manas', parents: [15], children: [17, 18, 19, 20, 21, 22, 23, 24, 25, 26] },

  // 5 Jñānendriyas (17–21)
  { number: 17, x: 132, y: 488, shortLabel: 'Śrotra', parents: [15, 16, 27], children: [32] },
  { number: 18, x: 236, y: 488, shortLabel: 'Tvak', parents: [15, 16, 28], children: [33] },
  { number: 19, x: 340, y: 488, shortLabel: 'Cakṣu', parents: [15, 16, 29], children: [34] },
  { number: 20, x: 444, y: 488, shortLabel: 'Rasanā', parents: [15, 16, 30], children: [35] },
  { number: 21, x: 548, y: 488, shortLabel: 'Ghrāṇa', parents: [15, 16, 31], children: [36] },

  // 5 Karmendriyas (22–26)
  { number: 22, x: 132, y: 558, shortLabel: 'Vāk', parents: [15, 16], children: [32] },
  { number: 23, x: 236, y: 558, shortLabel: 'Pāṇi', parents: [15, 16], children: [33] },
  { number: 24, x: 340, y: 558, shortLabel: 'Pāda', parents: [15, 16], children: [34] },
  { number: 25, x: 444, y: 558, shortLabel: 'Pāyu', parents: [15, 16], children: [35] },
  { number: 26, x: 548, y: 558, shortLabel: 'Upastha', parents: [15, 16], children: [36] },

  // 5 Tanmātras (27–31)
  { number: 27, x: 132, y: 628, shortLabel: 'Śabda', parents: [15], children: [17, 32] },
  { number: 28, x: 236, y: 628, shortLabel: 'Sparśa', parents: [15, 27], children: [18, 33] },
  { number: 29, x: 340, y: 628, shortLabel: 'Rūpa', parents: [15, 28], children: [19, 34] },
  { number: 30, x: 444, y: 628, shortLabel: 'Rasa', parents: [15, 29], children: [20, 35] },
  { number: 31, x: 548, y: 628, shortLabel: 'Gandha', parents: [15, 30], children: [21, 36] },

  // 5 Mahābhūtas (32–36)
  { number: 32, x: 132, y: 704, shortLabel: 'Ākāśa', parents: [27, 17], children: [33] },
  { number: 33, x: 236, y: 704, shortLabel: 'Vāyu', parents: [28, 18, 32], children: [34] },
  { number: 34, x: 340, y: 704, shortLabel: 'Tejas', parents: [29, 19, 33], children: [35] },
  { number: 35, x: 444, y: 704, shortLabel: 'Āpas', parents: [30, 20, 34], children: [36] },
  { number: 36, x: 548, y: 704, shortLabel: 'Pṛthvī', parents: [31, 21, 35], children: [] },
];

const LAYOUT_BY_NUMBER = new Map<number, TattvaNodeLayout>(
  NODE_LAYOUTS.map((n) => [n.number, n])
);

const BRIDGE_BY_NUMBER = new Map(SANGAM_36_TATTVA_BRIDGES.map((b) => [b.number, b]));
const FOLIO_BY_NUMBER = new Map(ALL_36_TATTVA_FOLIOS.map((f) => [f.number, f]));

/** Structural cosmic edges rendered cleanly without clutter */
const GRAPH_EDGES: { from: number; to: number; kind: 'spine' | 'kañcuka' | 'element' }[] = [
  // Pure triad (1–5)
  { from: 1, to: 2, kind: 'spine' },
  { from: 1, to: 3, kind: 'spine' },
  { from: 2, to: 3, kind: 'spine' },
  { from: 2, to: 4, kind: 'spine' },
  { from: 2, to: 5, kind: 'spine' },
  { from: 3, to: 4, kind: 'spine' },
  { from: 4, to: 5, kind: 'spine' },
  { from: 5, to: 6, kind: 'spine' },

  // Māyā to 5 Kañcukas -> Puruṣa & Prakṛti (6–13)
  { from: 6, to: 7, kind: 'kañcuka' },
  { from: 6, to: 8, kind: 'kañcuka' },
  { from: 6, to: 9, kind: 'kañcuka' },
  { from: 6, to: 10, kind: 'kañcuka' },
  { from: 6, to: 11, kind: 'kañcuka' },
  { from: 7, to: 12, kind: 'kañcuka' },
  { from: 8, to: 12, kind: 'kañcuka' },
  { from: 9, to: 12, kind: 'kañcuka' },
  { from: 10, to: 12, kind: 'kañcuka' },
  { from: 11, to: 12, kind: 'kañcuka' },
  { from: 6, to: 13, kind: 'spine' },
  { from: 12, to: 13, kind: 'spine' },

  // Antaḥkaraṇa (13–16)
  { from: 12, to: 14, kind: 'spine' },
  { from: 13, to: 14, kind: 'spine' },
  { from: 14, to: 15, kind: 'spine' },
  { from: 15, to: 16, kind: 'spine' },

  // Ahaṅkāra & Manas branching down to 5 columns (Senses & Tanmātras)
  { from: 15, to: 17, kind: 'element' },
  { from: 15, to: 18, kind: 'element' },
  { from: 15, to: 19, kind: 'element' },
  { from: 15, to: 20, kind: 'element' },
  { from: 15, to: 21, kind: 'element' },
  { from: 16, to: 26, kind: 'element' },

  // Column causal filaments: Jñānendriya -> Karmendriya -> Tanmātra -> Mahābhūta (32–36)
  { from: 17, to: 22, kind: 'element' },
  { from: 18, to: 23, kind: 'element' },
  { from: 19, to: 24, kind: 'element' },
  { from: 20, to: 25, kind: 'element' },
  { from: 21, to: 26, kind: 'element' },
  { from: 22, to: 27, kind: 'element' },
  { from: 23, to: 28, kind: 'element' },
  { from: 24, to: 29, kind: 'element' },
  { from: 25, to: 30, kind: 'element' },
  { from: 26, to: 31, kind: 'element' },
  { from: 27, to: 32, kind: 'element' },
  { from: 28, to: 33, kind: 'element' },
  { from: 29, to: 34, kind: 'element' },
  { from: 30, to: 35, kind: 'element' },
  { from: 31, to: 36, kind: 'element' },

  // Sequential element condensation (Ākāśa 32 -> Vāyu 33 -> Tejas 34 -> Āpas 35 -> Pṛthvī 36)
  { from: 32, to: 33, kind: 'spine' },
  { from: 33, to: 34, kind: 'spine' },
  { from: 34, to: 35, kind: 'spine' },
  { from: 35, to: 36, kind: 'spine' },
];

function buildCurvedEdgePath(from: TattvaNodeLayout, to: TattvaNodeLayout): string {
  if (Math.abs(from.y - to.y) < 4) {
    return `M ${from.x} ${from.y} L ${to.x} ${to.y}`;
  }
  const midY = (from.y + to.y) / 2;
  return `M ${from.x} ${from.y} C ${from.x} ${midY}, ${to.x} ${midY}, ${to.x} ${to.y}`;
}

function getDivisionAccent(division: TattvaDivision): {
  stroke: string;
  label: string;
} {
  if (division === 'Śuddha (Pure)') {
    return { stroke: 'var(--gold)', label: 'Śuddha' };
  }
  if (division === 'Śuddha-Aśuddha (Mixed)') {
    return { stroke: 'var(--saffron)', label: 'Śuddha-Aśuddha' };
  }
  return { stroke: '#558B6E', label: 'Aśuddha' };
}

const StaticGraphBackdrop = memo(function StaticGraphBackdrop() {
  return (
    <>
      <defs>
        <linearGradient id="shiva-rail-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--gold-bright)" stopOpacity="0.95" />
          <stop offset="50%" stopColor="var(--gold)" stopOpacity="0.72" />
          <stop offset="100%" stopColor="var(--gold)" stopOpacity="0.35" />
        </linearGradient>
        <linearGradient id="shakti-rail-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--saffron)" stopOpacity="0.95" />
          <stop offset="50%" stopColor="var(--saffron)" stopOpacity="0.72" />
          <stop offset="100%" stopColor="var(--saffron)" stopOpacity="0.35" />
        </linearGradient>
        <linearGradient id="bridge-merge-grad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="var(--gold)" />
          <stop offset="50%" stopColor="var(--gold-bright)" />
          <stop offset="100%" stopColor="var(--saffron)" />
        </linearGradient>
      </defs>

      {/* Three Cosmological Bands Backdrop */}
      <rect
        x="56"
        y="16"
        width="568"
        height="156"
        rx="14"
        fill="rgba(201, 162, 85, 0.06)"
        stroke="var(--border-subtle)"
        strokeWidth="1"
      />
      <text
        x="70"
        y="33"
        fill="var(--gold-bright)"
        fontSize="10"
        fontFamily="Plus Jakarta Sans, sans-serif"
        fontWeight="600"
      >
        Śuddha Tattvas (1–5) · Pure Non-Dual Order
      </text>

      <rect
        x="56"
        y="180"
        width="568"
        height="182"
        rx="14"
        fill="rgba(223, 108, 71, 0.055)"
        stroke="var(--border-subtle)"
        strokeWidth="1"
      />
      <text
        x="70"
        y="197"
        fill="var(--saffron)"
        fontSize="10"
        fontFamily="Plus Jakarta Sans, sans-serif"
        fontWeight="600"
      >
        Śuddha-Aśuddha (6–12) · Māyā &amp; 5 Kañcukas
      </text>

      <rect
        x="56"
        y="370"
        width="568"
        height="368"
        rx="14"
        fill="rgba(85, 139, 110, 0.055)"
        stroke="var(--border-subtle)"
        strokeWidth="1"
      />
      <text
        x="70"
        y="387"
        fill="#558B6E"
        fontSize="10"
        fontFamily="Plus Jakarta Sans, sans-serif"
        fontWeight="600"
      >
        Aśuddha Tattvas (13–36) · Prakṛti, Senses, Tanmātras → Earth
      </text>

      {/* Left Rail: Śiva Prakāśa Vertical Pillar */}
      <line
        x1="30"
        y1="40"
        x2="30"
        y2="718"
        stroke="url(#shiva-rail-grad)"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle cx="30" cy="40" r="5" fill="var(--gold)" />
      <text
        x="30"
        y="26"
        textAnchor="middle"
        fill="var(--gold-bright)"
        fontSize="10"
        fontFamily="Cinzel, serif"
        fontWeight="600"
      >
        ŚIVA
      </text>

      {/* Right Rail: Śakti Vimarśa Vertical Pillar */}
      <line
        x1="650"
        y1="40"
        x2="650"
        y2="718"
        stroke="url(#shakti-rail-grad)"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle cx="650" cy="40" r="5" fill="var(--saffron)" />
      <text
        x="650"
        y="26"
        textAnchor="middle"
        fill="var(--saffron)"
        fontSize="10"
        fontFamily="Cinzel, serif"
        fontWeight="600"
      >
        ŚAKTI
      </text>
    </>
  );
});

const StaticTierLabels = memo(function StaticTierLabels() {
  return (
    <>
      <text x="70" y="466" fill="var(--ink-muted)" fontSize="9" fontFamily="Plus Jakarta Sans, sans-serif">
        5 Jñānendriyas (17–21)
      </text>
      <text x="70" y="536" fill="var(--ink-muted)" fontSize="9" fontFamily="Plus Jakarta Sans, sans-serif">
        5 Karmendriyas (22–26)
      </text>
      <text x="70" y="606" fill="var(--ink-muted)" fontSize="9" fontFamily="Plus Jakarta Sans, sans-serif">
        5 Tanmātras (27–31)
      </text>
      <text x="70" y="682" fill="var(--ink-muted)" fontSize="9" fontFamily="Plus Jakarta Sans, sans-serif">
        5 Mahābhūtas · Ether → Earth (32–36)
      </text>
    </>
  );
});

interface TattvaEvolutionGraphProps {
  selectedTattva: number;
  onSelectTattva: (tattvaNumber: number) => void;
  tierFilter: 'all' | TattvaDivision;
  lang: 'hindi' | 'english';
  onNavigateAcrossUniverse: (
    targetUniverse: 'shiva' | 'shakti',
    opts: {
      realmId?: ShaivaRealmId | ShaktiRealmId;
      granthaId?: string;
    }
  ) => void;
}

export function TattvaEvolutionGraph({
  selectedTattva,
  onSelectTattva,
  tierFilter,
  lang,
  onNavigateAcrossUniverse,
}: TattvaEvolutionGraphProps) {
  const [hoveredTattva, setHoveredTattva] = useState<number | null>(null);
  const [flowMode, setFlowMode] = useState<'descent' | 'ascent'>('descent');
  const [isPlaying, setIsPlaying] = useState(false);

  const activeNumber = hoveredTattva ?? selectedTattva;

  const activeBridge = useMemo(
    () => BRIDGE_BY_NUMBER.get(activeNumber) ?? SANGAM_36_TATTVA_BRIDGES[0],
    [activeNumber]
  );

  const activeFolio = useMemo(
    () => FOLIO_BY_NUMBER.get(activeNumber) ?? ALL_36_TATTVA_FOLIOS[0],
    [activeNumber]
  );

  const activeLayout = useMemo(
    () => LAYOUT_BY_NUMBER.get(activeNumber) ?? NODE_LAYOUTS[0],
    [activeNumber]
  );

  const connectedNumbers = useMemo(() => {
    const set = new Set<number>([activeNumber]);
    for (const p of activeLayout.parents) set.add(p);
    for (const c of activeLayout.children) set.add(c);
    return set;
  }, [activeNumber, activeLayout]);

  const selectedRef = useRef(selectedTattva);
  const flowModeRef = useRef(flowMode);
  const onSelectRef = useRef(onSelectTattva);
  selectedRef.current = selectedTattva;
  flowModeRef.current = flowMode;
  onSelectRef.current = onSelectTattva;

  // Animated cosmic step playback without interval churn
  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      const curr = selectedRef.current;
      const next =
        flowModeRef.current === 'descent'
          ? curr >= 36
            ? 1
            : curr + 1
          : curr <= 1
            ? 36
            : curr - 1;
      selectedRef.current = next;
      onSelectRef.current(next);
    }, 950);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const handleStep = (delta: -1 | 1) => {
    setIsPlaying(false);
    const next = Math.max(1, Math.min(36, selectedTattva + delta));
    onSelectTattva(next);
  };

  const handleReset = () => {
    setIsPlaying(false);
    onSelectTattva(flowMode === 'descent' ? 1 : 36);
  };

  const handleToggleFlow = (nextMode: 'descent' | 'ascent') => {
    setFlowMode(nextMode);
    if (nextMode === 'ascent' && selectedTattva === 1) {
      onSelectTattva(36);
    } else if (nextMode === 'descent' && selectedTattva === 36) {
      onSelectTattva(1);
    }
  };

  const parentLayouts = activeLayout.parents
    .map((n) => LAYOUT_BY_NUMBER.get(n))
    .filter((x): x is TattvaNodeLayout => Boolean(x));

  const childLayouts = activeLayout.children
    .map((n) => LAYOUT_BY_NUMBER.get(n))
    .filter((x): x is TattvaNodeLayout => Boolean(x));

  return (
    <div className="matrix-plaque rounded-[24px] p-4 sm:p-6 space-y-5 overflow-hidden">
      {/* Control Toolbar: Plain-English Interactive Controls */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
        <div className="space-y-0.5">
          <p className="text-xs font-devanagari text-[var(--gold)]">
            षट्त्रिंशत् तत्व विकास-चक्रम् · Cosmic Evolution Graph
          </p>
          <p className="text-xs font-sans-ui text-[var(--ink-secondary)]">
            Inspect how Pure Consciousness (1 Śiva ↔ 2 Śakti) unfolds step-by-step down to Earth (36 Pṛthvī), or trace awakening back to the Source.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {/* Direction Segmented Control */}
          <div
            className="inline-flex items-center p-0.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-subtle)]"
            role="group"
            aria-label="Cosmic evolution direction"
          >
            <button
              type="button"
              onClick={() => handleToggleFlow('descent')}
              className={`inline-flex items-center gap-1 min-h-[36px] px-2.5 rounded-lg text-[11px] font-sans-ui font-medium whitespace-nowrap cursor-pointer transition-colors ${
                flowMode === 'descent'
                  ? 'bg-[var(--saffron)] text-[var(--saffron-ink)] font-semibold'
                  : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
              }`}
            >
              <ArrowDown className="w-3 h-3" />
              Descent (1 → 36)
            </button>
            <button
              type="button"
              onClick={() => handleToggleFlow('ascent')}
              className={`inline-flex items-center gap-1 min-h-[36px] px-2.5 rounded-lg text-[11px] font-sans-ui font-medium whitespace-nowrap cursor-pointer transition-colors ${
                flowMode === 'ascent'
                  ? 'bg-[var(--saffron)] text-[var(--saffron-ink)] font-semibold'
                  : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
              }`}
            >
              <ArrowUp className="w-3 h-3" />
              Ascent (36 → 1)
            </button>
          </div>

          {/* Step & Play Controls */}
          <div className="inline-flex items-center gap-1">
            <button
              type="button"
              onClick={() => handleStep(-1)}
              disabled={selectedTattva <= 1}
              aria-label="Step Back"
              className="inline-flex items-center justify-center w-9 h-9 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface)] text-[var(--ink-primary)] disabled:opacity-35 hover:border-[var(--gold)] transition-colors cursor-pointer disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              className="inline-flex items-center gap-1.5 min-h-[36px] px-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface)] text-xs font-sans-ui font-semibold text-[var(--gold-bright)] hover:border-[var(--saffron)] transition-colors whitespace-nowrap cursor-pointer"
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              {isPlaying ? 'Pause' : 'Play'}
            </button>

            <button
              type="button"
              onClick={() => handleStep(1)}
              disabled={selectedTattva >= 36}
              aria-label="Step Forward"
              className="inline-flex items-center justify-center w-9 h-9 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface)] text-[var(--ink-primary)] disabled:opacity-35 hover:border-[var(--gold)] transition-colors cursor-pointer disabled:cursor-not-allowed"
            >
              <ChevronRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={handleReset}
              aria-label="Reset"
              title="Reset to origin"
              className="inline-flex items-center justify-center w-9 h-9 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-subtle)] text-[var(--ink-muted)] hover:text-[var(--ink-primary)] hover:border-[var(--border-hairline)] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Explicit Labeled Tattva Slider */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 px-1">
        <label
          htmlFor="tattva-cosmic-slider"
          className="text-xs font-sans-ui font-medium text-[var(--ink-secondary)] whitespace-nowrap tabular-nums"
        >
          Evolution Stage: Tattva {String(selectedTattva).padStart(2, '0')} / 36 · {activeFolio.name}
        </label>
        <input
          id="tattva-cosmic-slider"
          type="range"
          min={1}
          max={36}
          step={1}
          value={selectedTattva}
          onChange={(e) => {
            setIsPlaying(false);
            onSelectTattva(Number(e.target.value));
          }}
          className="w-full accent-[var(--saffron)] cursor-pointer"
        />
      </div>

      {/* Two-Zone Sandbox Layout: Interactive SVG Cosmic Graph + Live Dual-Pole Inspector Deck */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* LEFT / TOP ZONE: Interactive 36 Tattvas Cosmic Evolution Canvas */}
        <div className="lg:col-span-7 rounded-2xl border border-[var(--border-hairline)] bg-[var(--canvas-deep)]/65 p-2.5 sm:p-4 overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2 px-1 text-[11px] font-sans-ui text-[var(--ink-muted)]">
            <span>Śiva Axis (Prakāśa · Stillness)</span>
            <span className="tabular-nums">
              {flowMode === 'descent' ? 'Sṛṣṭi Descent 1 → 36' : 'Pratyabhijñā Ascent 36 → 1'}
            </span>
            <span>Śakti Axis (Vimarśa · Power)</span>
          </div>

          <svg
            viewBox="0 0 680 755"
            role="group"
            aria-label="Interactive 36 Tattvas Cosmic Evolution Graph connecting Shiva and Shakti from Pure Consciousness to Earth"
            className="w-full h-auto select-none block"
          >
            <StaticGraphBackdrop />

            {/* Live Dual-Pole Confluence Filaments to Active Node */}
            <path
              d={`M 30 ${activeLayout.y} Q ${(30 + activeLayout.x) / 2} ${activeLayout.y - 16} ${activeLayout.x} ${activeLayout.y}`}
              fill="none"
              stroke="var(--gold)"
              strokeWidth="2.2"
              strokeDasharray="4 3"
              opacity="0.92"
            />
            <circle cx="30" cy={activeLayout.y} r="4.5" fill="var(--gold)" />
            <path
              d={`M 650 ${activeLayout.y} Q ${(650 + activeLayout.x) / 2} ${activeLayout.y - 16} ${activeLayout.x} ${activeLayout.y}`}
              fill="none"
              stroke="var(--saffron)"
              strokeWidth="2.2"
              strokeDasharray="4 3"
              opacity="0.92"
            />
            <circle cx="650" cy={activeLayout.y} r="4.5" fill="var(--saffron)" />

            {/* Graph Evolutionary Edges */}
            {GRAPH_EDGES.map((edge) => {
              const fromNode = LAYOUT_BY_NUMBER.get(edge.from);
              const toNode = LAYOUT_BY_NUMBER.get(edge.to);
              if (!fromNode || !toNode) return null;

              const isConnected =
                (edge.from === activeNumber && connectedNumbers.has(edge.to)) ||
                (edge.to === activeNumber && connectedNumbers.has(edge.from));

              const edgeColor =
                edge.from === 1 && edge.to === 2
                  ? 'url(#bridge-merge-grad)'
                  : isConnected
                    ? 'var(--gold-bright)'
                    : 'var(--border-hairline)';

              return (
                <path
                  key={`${edge.from}-${edge.to}`}
                  d={buildCurvedEdgePath(fromNode, toNode)}
                  fill="none"
                  stroke={edgeColor}
                  strokeWidth={edge.from === 1 && edge.to === 2 ? 3 : isConnected ? 2.4 : 1.1}
                  opacity={isConnected || (edge.from === 1 && edge.to === 2) ? 0.96 : 0.65}
                />
              );
            })}

            <StaticTierLabels />

            {/* All 36 Interactive Tattva Nodes */}
            {NODE_LAYOUTS.map((node) => {
              const bridge = BRIDGE_BY_NUMBER.get(node.number);
              if (!bridge) return null;
              const divStyle = getDivisionAccent(bridge.division);
              const isSelected = node.number === selectedTattva;
              const isHovered = node.number === hoveredTattva;
              const isNeighbor = connectedNumbers.has(node.number);
              const inFilter = tierFilter === 'all' || bridge.division === tierFilter;
              const radius = node.number <= 2 || node.number === 6 || node.number === 36 ? 17 : 14.5;

              return (
                <g
                  key={node.number}
                  role="button"
                  tabIndex={0}
                  aria-label={`Tattva ${node.number}: ${bridge.name} (${bridge.division})`}
                  aria-pressed={isSelected}
                  onClick={() => {
                    setIsPlaying(false);
                    onSelectTattva(node.number);
                  }}
                  onMouseEnter={() => setHoveredTattva(node.number)}
                  onMouseLeave={() => setHoveredTattva(null)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setIsPlaying(false);
                      onSelectTattva(node.number);
                    }
                  }}
                  className="cursor-pointer focus:outline-none"
                  opacity={inFilter ? 1 : 0.34}
                >
                  {(isSelected || isHovered) && (
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={radius + 5}
                      fill="none"
                      stroke={isSelected ? 'var(--saffron)' : divStyle.stroke}
                      strokeWidth={isSelected ? 2 : 1.2}
                      opacity={0.92}
                    />
                  )}

                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={radius}
                    fill={
                      isSelected
                        ? 'var(--saffron)'
                        : isNeighbor
                          ? 'var(--surface-elevated)'
                          : 'var(--surface)'
                    }
                    stroke={isSelected ? '#FFF8F2' : divStyle.stroke}
                    strokeWidth={isSelected || isNeighbor ? 2 : 1.25}
                  />

                  <text
                    x={node.x}
                    y={node.y + 4}
                    textAnchor="middle"
                    fill={isSelected ? 'var(--saffron-ink)' : 'var(--ink-primary)'}
                    fontSize="11"
                    fontFamily="Cinzel, serif"
                    fontWeight="700"
                  >
                    {node.number}
                  </text>

                  <text
                    x={node.x}
                    y={node.y + radius + 12}
                    textAnchor="middle"
                    fill={isSelected ? 'var(--gold-bright)' : 'var(--ink-secondary)'}
                    fontSize="10"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                    fontWeight={isSelected ? '700' : '500'}
                  >
                    {node.shortLabel}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* RIGHT / BOTTOM ZONE: Active Tattva Concept & Dual-Pole Inspector Deck */}
        <aside
          aria-live="polite"
          className="lg:col-span-5 rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface)] p-4 sm:p-5 space-y-4"
        >
          {/* Header & Unboxed Metadata */}
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-1.5 text-xs font-sans-ui text-[var(--ink-muted)] tabular-nums">
              <span>Tattva {String(activeBridge.number).padStart(2, '0')} of 36</span>
              <span aria-hidden="true">·</span>
              <span>{activeBridge.division}</span>
              <span aria-hidden="true">·</span>
              <span>{activeFolio.subGroup}</span>
            </div>

            <div className="flex items-baseline justify-between gap-2 pt-0.5">
              <h3 className="text-xl sm:text-2xl font-display font-semibold text-gold-sculpted">
                {activeBridge.name}
              </h3>
              <span className="font-devanagari text-base text-[var(--gold)] shrink-0">
                {activeBridge.sanskrit}
              </span>
            </div>

            <p className="text-xs font-sans-ui text-[var(--ink-secondary)]">
              {lang === 'hindi' ? activeFolio.meaningHi : activeFolio.meaningEn}
            </p>
          </div>

          <div className="gold-rule" />

          {/* Causal Evolution Lineage Navigation */}
          <div className="space-y-2">
            {parentLayouts.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5 text-xs font-sans-ui">
                <span className="text-[var(--ink-muted)] mr-1">Emerges from:</span>
                {parentLayouts.slice(0, 4).map((p) => (
                  <button
                    key={p.number}
                    type="button"
                    onClick={() => {
                      setIsPlaying(false);
                      onSelectTattva(p.number);
                    }}
                    className="px-2 py-0.5 rounded-md border border-[var(--border-subtle)] bg-[var(--surface-subtle)] text-[var(--ink-primary)] hover:border-[var(--gold)] transition-colors cursor-pointer tabular-nums"
                  >
                    {p.number}. {p.shortLabel}
                  </button>
                ))}
              </div>
            )}

            {childLayouts.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5 text-xs font-sans-ui">
                <span className="text-[var(--ink-muted)] mr-1">Unfolds into:</span>
                {childLayouts.slice(0, 5).map((c) => (
                  <button
                    key={c.number}
                    type="button"
                    onClick={() => {
                      setIsPlaying(false);
                      onSelectTattva(c.number);
                    }}
                    className="px-2 py-0.5 rounded-md border border-[var(--border-subtle)] bg-[var(--surface-subtle)] text-[var(--ink-primary)] hover:border-[var(--saffron)] transition-colors cursor-pointer tabular-nums"
                  >
                    {c.number}. {c.shortLabel}
                  </button>
                ))}
                {childLayouts.length > 5 && (
                  <span className="text-[11px] text-[var(--ink-muted)]">
                    +{childLayouts.length - 5} subtle branches
                  </span>
                )}
              </div>
            )}
          </div>

          {/* Dual-Pole Śiva Prakāśa & Śakti Vimarśa Comparison */}
          <div className="space-y-2.5">
            <div className="rounded-xl p-3.5 bg-[#0B0D14]/88 border border-[#C9A255]/40 text-[#F4EDE0] space-y-1.5">
              <div className="flex items-baseline justify-between gap-2 text-[11px] font-sans-ui">
                <span className="font-semibold text-[#C9A255]">Śiva · Prakāśa Pole</span>
                <span className="text-[#A6B0BE]">Still Witness</span>
              </div>
              <p className="text-sm font-display font-semibold text-[#F7E8C6]">
                {activeBridge.shivaPoleTitle}
              </p>
              <p className="text-xs font-sans-ui text-[#CEC5B4] leading-relaxed">
                {lang === 'hindi' ? activeBridge.shivaPoleHi : activeBridge.shivaPoleEn}
              </p>
              <button
                type="button"
                onClick={() =>
                  onNavigateAcrossUniverse('shiva', { granthaId: activeBridge.shivaGranthaId })
                }
                className="inline-flex items-center gap-1 pt-0.5 text-xs font-sans-ui font-semibold text-[#E5C784] hover:text-white cursor-pointer"
              >
                Open in Shiv Universe
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="rounded-xl p-3.5 bg-[#140912]/88 border border-[#E0533C]/40 text-[#F8EDE6] space-y-1.5">
              <div className="flex items-baseline justify-between gap-2 text-[11px] font-sans-ui">
                <span className="font-semibold text-[#E0533C]">Śakti · Vimarśa Pole</span>
                <span className="text-[#C89BA6]">Living Energy</span>
              </div>
              <p className="text-sm font-display font-semibold text-[#F6DC9D]">
                {activeBridge.shaktiPoleTitle}
              </p>
              <p className="text-xs font-sans-ui text-[#D9C3BE] leading-relaxed">
                {lang === 'hindi' ? activeBridge.shaktiPoleHi : activeBridge.shaktiPoleEn}
              </p>
              <button
                type="button"
                onClick={() =>
                  onNavigateAcrossUniverse('shakti', { granthaId: activeBridge.shaktiGranthaId })
                }
                className="inline-flex items-center gap-1 pt-0.5 text-xs font-sans-ui font-semibold text-[#E6C27A] hover:text-white cursor-pointer"
              >
                Open in Shakti Universe
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Sangam Synthesis & Contemplative Insight */}
          <div className="rounded-xl p-3.5 bg-[var(--surface-subtle)] border border-[var(--border-hairline)] space-y-2">
            <p className="text-xs font-sans-ui font-semibold text-[var(--gold)]">
              Sangam Synthesis · सामरस्य भाव
            </p>
            <p
              className={`text-xs sm:text-sm leading-relaxed text-[var(--ink-primary)] ${
                lang === 'hindi' ? 'font-devanagari' : 'font-serif-editorial'
              }`}
            >
              {lang === 'hindi' ? activeBridge.sangamSynthesisHi : activeBridge.sangamSynthesisEn}
            </p>
            <p className="text-xs font-sans-ui text-[var(--ink-secondary)] leading-relaxed pt-1 border-t border-[var(--border-subtle)]">
              {lang === 'hindi' ? activeFolio.practiceHi : activeFolio.practiceEn}
            </p>
            <p className="text-[11px] font-sans-ui text-[var(--ink-muted)]">
              Source · {activeFolio.sourceText}
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
