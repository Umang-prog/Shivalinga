import { memo } from 'react';

/** Crisp static SVG sacred geometry, Bhūpura sanctum mandala, and astronomical ornaments — zero runtime animation overhead */

const OUTER_PETALS = Array.from({ length: 16 }, (_, i) => i * 22.5);
const INNER_PETALS = Array.from({ length: 8 }, (_, i) => i * 45);
const MANDALA_TICKS = Array.from({ length: 72 }, (_, i) => {
  const angle = (i * 5 * Math.PI) / 180;
  const major = i % 6 === 0;
  const r1 = major ? 182 : 188;
  const r2 = 194;
  return {
    x1: 240 + Math.cos(angle) * r1,
    y1: 240 + Math.sin(angle) * r1,
    x2: 240 + Math.cos(angle) * r2,
    y2: 240 + Math.sin(angle) * r2,
    major,
  };
});

const ASTROLABE_TICKS = Array.from({ length: 72 }, (_, i) => {
  const angle = (i * 5 * Math.PI) / 180;
  const major = i % 6 === 0;
  const r1 = major ? 156 : 162;
  const r2 = 169;
  return {
    x1: 300 + Math.cos(angle) * r1,
    y1: 215 + Math.sin(angle) * r1,
    x2: 300 + Math.cos(angle) * r2,
    y2: 215 + Math.sin(angle) * r2,
    major,
  };
});

const BHUPURA_OUTER_PATH =
  'M 52 52 H 196 V 34 H 208 V 22 H 272 V 34 H 284 V 52 H 428 V 196 H 446 V 208 H 458 V 272 H 446 V 284 H 428 V 428 H 284 V 446 H 272 V 458 H 208 V 446 H 196 V 428 H 52 V 284 H 34 V 272 H 22 V 208 H 34 V 196 H 52 Z';

export const CornerBrackets = memo(function CornerBrackets() {
  return (
    <>
      <span
        className="pointer-events-none absolute top-2.5 left-2.5 w-2.5 h-2.5 border-t border-l border-[var(--border-hairline)] rounded-tl-[2px]"
        aria-hidden="true"
      />
      <span
        className="pointer-events-none absolute top-2.5 right-2.5 w-2.5 h-2.5 border-t border-r border-[var(--border-hairline)] rounded-tr-[2px]"
        aria-hidden="true"
      />
      <span
        className="pointer-events-none absolute bottom-2.5 left-2.5 w-2.5 h-2.5 border-b border-l border-[var(--border-hairline)] rounded-bl-[2px]"
        aria-hidden="true"
      />
      <span
        className="pointer-events-none absolute bottom-2.5 right-2.5 w-2.5 h-2.5 border-b border-r border-[var(--border-hairline)] rounded-br-[2px]"
        aria-hidden="true"
      />
    </>
  );
});

/** Ornamental horizontal divider with centered classical label or diamond star */
export const CelestialDivider = memo(function CelestialDivider({ label }: { label?: string }) {
  return (
    <div className="flex items-center gap-3 w-full" aria-hidden="true">
      <span className="flex-1 h-px bg-gradient-to-r from-transparent via-[var(--border-hairline)] to-[var(--border-subtle)]" />
      {label ? (
        <span className="text-[11px] font-sans-ui tracking-[0.14em] text-[var(--gold)] whitespace-nowrap">
          {label}
        </span>
      ) : (
        <svg viewBox="0 0 18 18" className="w-3.5 h-3.5 shrink-0 text-[var(--gold)]">
          <path
            d="M9 1 L11 7 L17 9 L11 11 L9 17 L7 11 L1 9 L7 7 Z"
            fill="currentColor"
            fillOpacity="0.82"
          />
        </svg>
      )}
      <span className="flex-1 h-px bg-gradient-to-l from-transparent via-[var(--border-hairline)] to-[var(--border-subtle)]" />
    </div>
  );
});

/**
 * Authentic Static Sacred Geometry Sanctum Mandala framing the Cosmic Shivalinga:
 * - Outer Bhūpura (four-gated garbhagṛha square sanctuary enclosure)
 * - 72-tick astronomical calibration ring
 * - 16-petal (Ṣoḍaśa-dala) & 8-petal (Aṣṭa-dala) engraved lotus geometry
 * - Interlocking Śiva–Śakti Ṣaṭkoṇa triangles
 */
export const SacredSanctumMandala = memo(function SacredSanctumMandala({
  className = 'w-full h-full',
}: {
  className?: string;
}) {
  return (
    <svg viewBox="0 0 480 480" className={className} aria-hidden="true">
      {/* Soft radial sanctum halo */}
      <defs>
        <radialGradient id="sanctumHalo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="var(--sanctum-ring-alt)" stopOpacity="0.22" />
          <stop offset="56%" stopColor="var(--sanctum-ring)" stopOpacity="0.09" />
          <stop offset="100%" stopColor="var(--sanctum-ring)" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="240" cy="240" r="228" fill="url(#sanctumHalo)" />

      {/* Outer Bhūpura Sanctuary Enclosure (4-gate Garbhagṛha geometry) */}
      <path
        d={BHUPURA_OUTER_PATH}
        fill="none"
        stroke="var(--sanctum-ring)"
        strokeOpacity="0.32"
        strokeWidth="1.2"
      />
      <rect
        x="62"
        y="62"
        width="356"
        height="356"
        fill="none"
        stroke="var(--sanctum-ring)"
        strokeOpacity="0.16"
        strokeWidth="0.9"
      />

      {/* Cardinal gate axis ticks */}
      <line x1="240" y1="14" x2="240" y2="52" stroke="var(--sanctum-ring)" strokeOpacity="0.55" strokeWidth="1.2" />
      <line x1="240" y1="428" x2="240" y2="466" stroke="var(--sanctum-ring)" strokeOpacity="0.55" strokeWidth="1.2" />
      <line x1="14" y1="240" x2="52" y2="240" stroke="var(--sanctum-ring)" strokeOpacity="0.55" strokeWidth="1.2" />
      <line x1="428" y1="240" x2="466" y2="240" stroke="var(--sanctum-ring)" strokeOpacity="0.55" strokeWidth="1.2" />

      {/* Outer 72-tick astronomical calibration ring */}
      <circle cx="240" cy="240" r="196" fill="none" stroke="var(--sanctum-ring)" strokeOpacity="0.28" strokeWidth="1" />
      <circle cx="240" cy="240" r="179" fill="none" stroke="var(--sanctum-ring-alt)" strokeOpacity="0.22" strokeWidth="0.85" />
      {MANDALA_TICKS.map((t, i) => (
        <line
          key={i}
          x1={t.x1}
          y1={t.y1}
          x2={t.x2}
          y2={t.y2}
          stroke={t.major ? 'var(--sanctum-ring)' : 'var(--sanctum-ring-alt)'}
          strokeOpacity={t.major ? 0.62 : 0.28}
          strokeWidth={t.major ? 1.25 : 0.75}
        />
      ))}

      {/* 16-Petal Lotus Ring (Ṣoḍaśa-dala Padma) */}
      <g opacity="0.34">
        {OUTER_PETALS.map((deg) => (
          <path
            key={deg}
            d="M 240 62 C 254 78, 255 95, 240 104 C 225 95, 226 78, 240 62 Z"
            fill="none"
            stroke="var(--sanctum-ring)"
            strokeWidth="0.95"
            transform={`rotate(${deg} 240 240)`}
          />
        ))}
      </g>

      {/* 8-Petal Lotus Ring (Aṣṭa-dala Padma) */}
      <g opacity="0.4">
        {INNER_PETALS.map((deg) => (
          <path
            key={deg}
            d="M 240 76 C 261 98, 263 118, 240 130 C 217 118, 219 98, 240 76 Z"
            fill="none"
            stroke="var(--sanctum-ring-alt)"
            strokeWidth="0.95"
            transform={`rotate(${deg} 240 240)`}
          />
        ))}
      </g>

      {/* Interlocking Śiva (Upward) & Śakti (Downward) Ṣaṭkoṇa Triangles */}
      <g fill="none" stroke="var(--sanctum-ring)" strokeOpacity="0.38" strokeWidth="1.05">
        <polygon points="240,86 373,317 107,317" />
        <polygon points="240,394 373,163 107,163" stroke="var(--sanctum-ring-alt)" strokeOpacity="0.34" />
      </g>

      {/* Subtle dotted inner meridian ring hugging the Shivalinga frame */}
      <circle
        cx="240"
        cy="240"
        r="145"
        fill="none"
        stroke="var(--sanctum-ring)"
        strokeOpacity="0.45"
        strokeWidth="1"
        strokeDasharray="2 5"
      />
    </svg>
  );
});

/** Unique restrained sacred-geometry mini emblem for each of the 8 Shaiva Realms */
export const RealmGeometryGlyph = memo(function RealmGeometryGlyph({
  id,
  color,
}: {
  id: string;
  color: string;
}) {
  return (
    <svg viewBox="0 0 36 36" className="w-8 h-8 shrink-0" aria-hidden="true">
      <circle cx="18" cy="18" r="15.5" fill="var(--surface-elevated)" stroke={color} strokeOpacity="0.65" strokeWidth="1" />
      {id === 'kashmir-shaivism' && (
        <g stroke={color} fill="none" strokeWidth="1.1">
          <polygon points="18,7 28,24 8,24" />
          <polygon points="18,29 28,12 8,12" strokeOpacity="0.7" />
          <circle cx="18" cy="18" r="1.8" fill={color} />
        </g>
      )}
      {id === 'shaiva-siddhanta' && (
        <g stroke={color} fill="none" strokeWidth="1.15">
          <circle cx="18" cy="18" r="9.5" strokeDasharray="2 2" />
          <circle cx="18" cy="18" r="5" />
          <circle cx="18" cy="18" r="1.6" fill={color} />
        </g>
      )}
      {id === 'shaiva-puranas' && (
        <g stroke={color} fill="none" strokeWidth="1.15">
          <path d="M15 24V14a3 3 0 0 1 6 0v10M10 24h16M12.5 27h11" strokeLinecap="round" />
          <circle cx="18" cy="8.5" r="1.2" fill={color} />
        </g>
      )}
      {id === 'vedic-shaiva' && (
        <g stroke={color} fill="none" strokeWidth="1.15">
          <path d="M18 6v24M6 18h24M10.5 10.5l15 15M25.5 10.5l-15 15" strokeOpacity="0.75" />
          <circle cx="18" cy="18" r="3" fill={color} />
        </g>
      )}
      {id === 'agama-tantra' && (
        <g stroke={color} fill="none" strokeWidth="1.1">
          <rect x="10.5" y="10.5" width="15" height="15" />
          <rect x="10.5" y="10.5" width="15" height="15" transform="rotate(45 18 18)" strokeOpacity="0.7" />
          <circle cx="18" cy="18" r="2" fill={color} />
        </g>
      )}
      {id === 'pashupata' && (
        <g stroke={color} fill="none" strokeWidth="1.2" strokeLinecap="round">
          <path d="M18 7v22M13 12c0 3.2 2.2 5 5 5s5-1.8 5-5M15 21h6" />
        </g>
      )}
      {id === 'nath-shaiva' && (
        <g stroke={color} fill="none" strokeWidth="1.15">
          <path d="M18 6c4.5 5 4.5 19 0 24c-4.5-5-4.5-19 0-24Z" />
          <line x1="8" y1="18" x2="28" y2="18" strokeOpacity="0.65" />
          <circle cx="18" cy="18" r="1.8" fill={color} />
        </g>
      )}
      {id === 'tamil-shaiva' && (
        <g stroke={color} fill="none" strokeWidth="1.15">
          <path d="M18 7a11 11 0 1 0 10.2 6.8" strokeLinecap="round" />
          <path d="M18 12l4.5 9h-9L18 12Z" />
          <circle cx="18" cy="18" r="1.3" fill={color} />
        </g>
      )}
    </svg>
  );
});

/** Static engraved astronomical degree ring */
export const AstrolabeDegreeRing = memo(function AstrolabeDegreeRing() {
  return (
    <g aria-hidden="true">
      <circle cx="300" cy="215" r="170" fill="none" stroke="var(--sanctum-ring)" strokeOpacity="0.22" strokeWidth="0.8" />
      <circle cx="300" cy="215" r="154" fill="none" stroke="var(--sanctum-ring-alt)" strokeOpacity="0.18" strokeWidth="0.8" />
      {ASTROLABE_TICKS.map((t, idx) => (
        <line
          key={idx}
          x1={t.x1}
          y1={t.y1}
          x2={t.x2}
          y2={t.y2}
          stroke={t.major ? 'var(--sanctum-ring)' : 'var(--sanctum-ring-alt)'}
          strokeOpacity={t.major ? 0.55 : 0.28}
          strokeWidth={t.major ? 1.25 : 0.7}
        />
      ))}
    </g>
  );
});
