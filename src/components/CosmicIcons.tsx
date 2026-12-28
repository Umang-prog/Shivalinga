import { Suspense, lazy, memo } from 'react';
import { type UniverseId } from '../types/shiva';

const SanctumAtmosphereCanvas = lazy(() =>
  import('./SanctumAtmosphereCanvas').then((m) => ({ default: m.SanctumAtmosphereCanvas }))
);

/** Lightweight Shaiva / Shakta / Sangam cosmic emblems & universe-isolated backdrop */
export const ShaivaMatrixEmblem = memo(function ShaivaMatrixEmblem({
  className = 'w-9 h-9',
  universe = 'shiva',
}: {
  className?: string;
  universe?: UniverseId;
}) {
  if (universe === 'shakti') {
    return (
      <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
        <circle cx="32" cy="32" r="28" fill="none" stroke="var(--gold)" strokeOpacity="0.58" strokeWidth="1" />
        <circle
          cx="32"
          cy="32"
          r="22"
          fill="none"
          stroke="var(--saffron)"
          strokeOpacity="0.45"
          strokeWidth="0.75"
          strokeDasharray="2 2.5"
        />
        {/* Upward & Downward Sri Cakra Trikona Interlace */}
        <polygon points="32,14 47,41 17,41" fill="none" stroke="var(--gold)" strokeWidth="1.25" />
        <polygon points="32,49 46,23 18,23" fill="var(--saffron-soft)" stroke="var(--saffron)" strokeWidth="1.25" />
        <circle cx="32" cy="32" r="2.6" fill="var(--gold-bright)" />
      </svg>
    );
  }

  if (universe === 'sangam') {
    return (
      <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
        <circle cx="32" cy="32" r="28" fill="none" stroke="var(--gold)" strokeOpacity="0.55" strokeWidth="1" />
        <circle cx="32" cy="32" r="22" fill="none" stroke="var(--saffron)" strokeOpacity="0.42" strokeWidth="0.8" />
        {/* Shatkona union + central Bindu */}
        <polygon points="32,13 48,41 16,41" fill="none" stroke="var(--gold)" strokeWidth="1.3" />
        <polygon points="32,51 48,23 16,23" fill="none" stroke="var(--saffron)" strokeWidth="1.3" />
        <circle cx="32" cy="32" r="3" fill="var(--gold-bright)" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <circle cx="32" cy="32" r="28" fill="none" stroke="var(--gold)" strokeOpacity="0.54" strokeWidth="1" />
      <circle
        cx="32"
        cy="32"
        r="22"
        fill="none"
        stroke="var(--saffron)"
        strokeOpacity="0.36"
        strokeWidth="0.75"
        strokeDasharray="2 3"
      />
      {/* Subtle crescent crown */}
      <path
        d="M27.5 14.5a5.2 5.2 0 0 0 9 0 4.4 4.4 0 0 1-9 0Z"
        fill="var(--gold-bright)"
        fillOpacity="0.82"
      />
      {/* Monolithic Linga-Axis silhouette */}
      <path d="M27 38V24a5 5 0 0 1 10 0v14" fill="var(--gold-soft)" stroke="var(--gold)" strokeWidth="1.4" />
      <path d="M18 39h28M22 43h20" stroke="var(--gold)" strokeWidth="1.5" strokeLinecap="round" />
      {/* Tripundra hairline */}
      <path
        d="M29.5 27.5h5M29.2 29.8h5.6M29.5 32.1h5"
        stroke="var(--saffron)"
        strokeOpacity="0.85"
        strokeWidth="0.85"
        strokeLinecap="round"
      />
    </svg>
  );
});

const COSMIC_STARS: { cx: number; cy: number; r: number; o: number; alt?: boolean }[] = [
  { cx: 8, cy: 6, r: 0.9, o: 0.7 },
  { cx: 16, cy: 14, r: 0.65, o: 0.45 },
  { cx: 24, cy: 4, r: 1.05, o: 0.85, alt: true },
  { cx: 33, cy: 19, r: 0.7, o: 0.5 },
  { cx: 41, cy: 8, r: 0.8, o: 0.6 },
  { cx: 48, cy: 16, r: 1.15, o: 0.9 },
  { cx: 58, cy: 7, r: 0.75, o: 0.55 },
  { cx: 67, cy: 13, r: 0.9, o: 0.75, alt: true },
  { cx: 74, cy: 5, r: 0.6, o: 0.45 },
  { cx: 83, cy: 17, r: 1.05, o: 0.8 },
  { cx: 91, cy: 9, r: 0.8, o: 0.65 },
  { cx: 11, cy: 29, r: 0.75, o: 0.5 },
  { cx: 21, cy: 36, r: 0.95, o: 0.7, alt: true },
  { cx: 38, cy: 31, r: 0.65, o: 0.4 },
  { cx: 54, cy: 27, r: 0.85, o: 0.6 },
  { cx: 64, cy: 38, r: 0.7, o: 0.45 },
  { cx: 78, cy: 32, r: 1.1, o: 0.8, alt: true },
  { cx: 88, cy: 25, r: 0.65, o: 0.5 },
  { cx: 95, cy: 39, r: 0.85, o: 0.6 },
  { cx: 6, cy: 52, r: 0.9, o: 0.65 },
  { cx: 18, cy: 61, r: 0.6, o: 0.4 },
  { cx: 29, cy: 54, r: 1.0, o: 0.75, alt: true },
  { cx: 45, cy: 66, r: 0.7, o: 0.45 },
  { cx: 61, cy: 57, r: 0.85, o: 0.55 },
  { cx: 73, cy: 69, r: 1.05, o: 0.75 },
  { cx: 86, cy: 59, r: 0.7, o: 0.5, alt: true },
  { cx: 94, cy: 71, r: 0.9, o: 0.6 },
  { cx: 13, cy: 82, r: 0.85, o: 0.55 },
  { cx: 31, cy: 88, r: 0.7, o: 0.45 },
  { cx: 52, cy: 84, r: 0.95, o: 0.65, alt: true },
  { cx: 69, cy: 91, r: 0.65, o: 0.45 },
  { cx: 84, cy: 86, r: 0.9, o: 0.6 },
];

/** Cosmic Starfield, 3D Shivalinga Radial Aura, Particle Embers & Tactile Grain Backdrop */
export const StaticCosmicBackdrop = memo(function StaticCosmicBackdrop({
  mode = 'dark',
  universe = 'shiva',
  active = true,
}: {
  mode?: 'dark' | 'bhojpatra';
  universe?: UniverseId;
  active?: boolean;
}) {
  if (mode === 'bhojpatra') {
    const tintAccent =
      universe === 'shakti'
        ? 'rgba(224,83,60,0.09)'
        : universe === 'sangam'
          ? 'rgba(217,120,70,0.11)'
          : 'rgba(201,162,85,0.12)';
    return (
      <div
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden [contain:strict] [transform:translateZ(0)]"
        style={{
          background: `radial-gradient(ellipse 80% 50% at 50% 8%, rgba(255,251,242,0.78), transparent 72%), radial-gradient(ellipse 65% 45% at 85% 92%, ${tintAccent}, transparent 68%), linear-gradient(180deg, #F3E8D2 0%, #ECE0C6 55%, #E3D3B3 100%)`,
        }}
        aria-hidden="true"
      >
        {active && (
          <Suspense fallback={null}>
            <SanctumAtmosphereCanvas variant="sanctum" mode={mode} universe={universe} />
          </Suspense>
        )}
        <div className="sanctum-grain absolute inset-0" />
      </div>
    );
  }

  const bgGradient =
    universe === 'shakti'
      ? 'radial-gradient(ellipse 78% 45% at 50% 0%, rgba(224,83,60,0.14), transparent 68%), radial-gradient(ellipse 55% 42% at 15% 84%, rgba(230,194,122,0.08), transparent 70%), radial-gradient(ellipse 50% 38% at 88% 36%, rgba(168,72,118,0.10), transparent 72%), linear-gradient(180deg, #140912 0%, #1A0B17 55%, #0C050B 100%)'
      : universe === 'sangam'
        ? 'radial-gradient(ellipse 60% 42% at 22% 0%, rgba(201,162,85,0.13), transparent 68%), radial-gradient(ellipse 60% 42% at 78% 0%, rgba(224,83,60,0.12), transparent 68%), radial-gradient(ellipse 50% 38% at 50% 88%, rgba(145,108,185,0.07), transparent 72%), linear-gradient(180deg, #0F0B14 0%, #140F1B 55%, #09070D 100%)'
        : 'radial-gradient(ellipse 78% 45% at 50% 0%, rgba(201,162,85,0.11), transparent 68%), radial-gradient(ellipse 55% 42% at 15% 84%, rgba(217,130,43,0.06), transparent 70%), radial-gradient(ellipse 50% 38% at 88% 36%, rgba(120,145,215,0.06), transparent 72%), linear-gradient(180deg, #0B0D14 0%, #0E111B 55%, #07090F 100%)';

  const ringStroke1 = universe === 'shakti' ? '#E6C27A' : universe === 'sangam' ? '#D9B066' : '#C9A255';
  const ringStroke2 = universe === 'shakti' ? '#E0533C' : universe === 'sangam' ? '#DF6C47' : '#D9822B';

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden [contain:strict] [transform:translateZ(0)]"
      style={{ background: bgGradient }}
      aria-hidden="true"
    >
      {/* Subtle Celestial Starfield Constellation & Orbital Hairlines */}
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 w-full h-full starfield-breathe"
      >
        <circle cx="50" cy="18" r="34" fill="none" stroke={ringStroke1} strokeOpacity="0.065" strokeWidth="0.08" />
        <circle
          cx="50"
          cy="18"
          r="46"
          fill="none"
          stroke={ringStroke2}
          strokeOpacity="0.05"
          strokeWidth="0.08"
          strokeDasharray="0.5 1.1"
        />
        {COSMIC_STARS.map((s, idx) => (
          <circle
            key={idx}
            cx={s.cx}
            cy={s.cy}
            r={s.r * 0.16}
            fill={s.alt ? ringStroke1 : '#F4EDE0'}
            fillOpacity={s.o * 0.55}
          />
        ))}
      </svg>
      {active && (
        <Suspense fallback={null}>
          <SanctumAtmosphereCanvas variant="sanctum" mode={mode} universe={universe} />
        </Suspense>
      )}
      <div className="sanctum-grain absolute inset-0" />
    </div>
  );
});

export const NavSanctumIcon = memo(function NavSanctumIcon({ active }: { active?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className="w-[19px] h-[19px]" aria-hidden="true">
      <circle
        cx="12"
        cy="12"
        r="9"
        fill={active ? 'var(--saffron-soft)' : 'none'}
        stroke="currentColor"
        strokeWidth="1.35"
        strokeOpacity={active ? '1' : '0.72'}
      />
      <path
        d="M9.5 14.2V9.8a2.5 2.5 0 0 1 5 0v4.4M6.8 14.7h10.4M8.5 17h7"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
});

export const NavMahakoshIcon = memo(function NavMahakoshIcon({ active }: { active?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className="w-[19px] h-[19px]" aria-hidden="true">
      <path
        d="M3.5 6.5c3-.9 6-.3 8.5 1.5 2.5-1.8 5.5-2.4 8.5-1.5v11c-3-.9-6-.3-8.5 1.5-2.5-1.8-5.5-2.4-8.5-1.5v-11ZM12 8v11"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
        fill={active ? 'var(--saffron-soft)' : 'none'}
      />
    </svg>
  );
});

export const NavSadhanaIcon = memo(function NavSadhanaIcon({ active }: { active?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className="w-[19px] h-[19px]" aria-hidden="true">
      <circle
        cx="12"
        cy="12.5"
        r="7.5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeDasharray="1.8 2.2"
        fill={active ? 'var(--saffron-soft)' : 'none'}
      />
      <circle cx="12" cy="4.2" r="1.3" fill="currentColor" />
      <circle cx="12" cy="12.5" r="2.2" stroke="currentColor" strokeWidth="1.25" fill="none" />
    </svg>
  );
});

export const NavArchiveIcon = memo(function NavArchiveIcon({ active }: { active?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className="w-[19px] h-[19px]" aria-hidden="true">
      <path
        d="M6.5 4.5h11a1 1 0 0 1 1 1v14l-6.5-3.8L5.5 19.5v-14a1 1 0 0 1 1-1Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
        fill={active ? 'var(--saffron-soft)' : 'none'}
      />
    </svg>
  );
});
