import { Suspense, lazy } from 'react';
import { SHAKTI_CATALOG, SHIVA_CATALOG } from '../data/sanctumCatalog';

const CosmologicalMonolithHero = lazy(() =>
  import('./CosmologicalMonolithHero').then((m) => ({ default: m.CosmologicalMonolithHero }))
);

interface CosmicSplashProps {
  onEnter: () => void;
}

export function CosmicSplash({ onEnter }: CosmicSplashProps) {
  const totalGranths = SHIVA_CATALOG.length + SHAKTI_CATALOG.length;

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-between px-6 py-8 sm:py-11 bg-[#03050C] text-[#F4EDE0] text-center overflow-hidden">
      {/* Deep Pitch-Indigo Void Backdrop + Unobstructed 3D Wave-Monolith Stage */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 72% 52% at 50% 34%, rgba(16,25,52,0.44) 0%, rgba(5,8,18,0.88) 64%, #020308 100%)',
        }}
        aria-hidden="true"
      />
      <div className="absolute inset-0">
        <Suspense fallback={null}>
          <CosmologicalMonolithHero universe="shiva" variant="splash" interactive />
        </Suspense>
      </div>
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-72 sm:h-80"
        style={{
          background:
            'linear-gradient(180deg, transparent 0%, rgba(3,5,12,0.72) 48%, rgba(2,3,8,0.96) 100%)',
        }}
        aria-hidden="true"
      />

      <p className="pointer-events-none relative z-10 text-[11px] font-sans-ui tracking-[0.26em] text-[#C9A255] uppercase">
        Kailāsa Resonance · Sacred Archive
      </p>

      {/* Bottom Typographic Stage (Leaves Upper-Center Monolith 100% Unobstructed) */}
      <div className="pointer-events-none relative z-10 flex flex-col items-center justify-end flex-1 pb-2 sm:pb-4 space-y-4 max-w-md">
        <div className="space-y-1.5">
          <h1 className="text-3xl sm:text-4xl font-display font-semibold tracking-[0.16em] text-[#F7E8C6] [text-wrap:balance]">
            SHIV UNIVERSE
          </h1>
          <p className="text-xs sm:text-sm font-sans-ui tracking-[0.18em] text-[#CEC5B4] uppercase">
            Cosmic Spanda &amp; Bhojpatra Granthālaya
          </p>
          <p className="font-devanagari text-lg text-[#D9822B] pt-0.5">
            शिव ज्ञान ब्रह्माण्ड · ॐ नमः शिवाय
          </p>
        </div>

        <button
          type="button"
          onClick={onEnter}
          className="pointer-events-auto mt-1 min-h-[46px] px-10 py-3 rounded-full border border-[#C9A255] bg-[#0B0F1C]/92 text-xs font-sans-ui font-semibold tracking-[0.18em] uppercase text-[#F4EDE0] hover:border-[#D9822B] hover:bg-[#D9822B] hover:text-[#0B0D14] transition-colors shadow-[0_8px_28px_rgba(201,162,85,0.22)] cursor-pointer"
        >
          Enter the Sanctum
        </button>
      </div>

      <p className="pointer-events-none relative z-10 text-[11px] font-sans-ui text-[#A6B0BE] tracking-wide tabular-nums">
        {totalGranths} Curated Granths · 36 Tattvas · 12 Jyotirlingas
      </p>
    </div>
  );
}
