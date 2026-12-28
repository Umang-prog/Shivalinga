import { Suspense, lazy } from 'react';

const SanctumAtmosphereCanvas = lazy(() =>
  import('./SanctumAtmosphereCanvas').then((m) => ({ default: m.SanctumAtmosphereCanvas }))
);

interface CosmicSplashProps {
  onEnter: () => void;
}

export function CosmicSplash({ onEnter }: CosmicSplashProps) {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-between px-6 py-10 sm:py-12 bg-[#0B0D14] text-[#F4EDE0] text-center overflow-hidden">
      {/* Immersive Kailasa Cosmic Nebula Panorama Backdrop + 3D Sanctum Embers */}
      <div className="pointer-events-none absolute inset-0">
        <img
          src="/src/assets/images/opt/scene_kailasa_hero.webp"
          alt="Celestial panorama of Mount Kailasa beneath cosmic nebula and crescent moon"
          decoding="async"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center opacity-45"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 42%, rgba(11,13,20,0.38) 0%, rgba(11,13,20,0.88) 72%, #07090F 100%)',
          }}
        />
        <Suspense fallback={null}>
          <SanctumAtmosphereCanvas variant="splash" mode="dark" universe="shiva" />
        </Suspense>
      </div>

      <p className="relative z-10 text-[11px] font-sans-ui tracking-[0.28em] text-[#C9A255] uppercase">
        Kailāsa Sanctum · Sacred Shaiva Archive
      </p>

      <div className="relative z-10 flex flex-col items-center space-y-6 max-w-md">
        {/* Orbiting Cosmic Ring & Radial Aura Framing the Shivalinga Core */}
        <div className="relative flex items-center justify-center w-64 h-64 sm:w-72 sm:h-72">
          <div
            className="pointer-events-none absolute -inset-12 rounded-full sanctum-aura-breathe"
            style={{
              background:
                'radial-gradient(circle, rgba(201,162,85,0.22) 0%, rgba(217,130,43,0.10) 42%, transparent 72%)',
            }}
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -inset-4 rounded-full border border-[#C9A255]/25 sanctum-aura-ripple"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -inset-4 rounded-full border border-[#D9822B]/20 sanctum-aura-ripple-delayed"
            aria-hidden="true"
          />

          <svg
            viewBox="0 0 280 280"
            className="pointer-events-none absolute inset-0 w-full h-full cosmos-orbit-slow"
            aria-hidden="true"
          >
            <circle
              cx="140"
              cy="140"
              r="134"
              fill="none"
              stroke="#C9A255"
              strokeOpacity="0.34"
              strokeWidth="0.9"
              strokeDasharray="3 5"
            />
            <circle cx="140" cy="6" r="2.4" fill="#D9822B" />
            <circle cx="274" cy="140" r="1.8" fill="#E5C784" />
            <circle cx="140" cy="274" r="2.2" fill="#C9A255" />
          </svg>

          <svg
            viewBox="0 0 280 280"
            className="pointer-events-none absolute inset-0 w-full h-full cosmos-orbit-reverse"
            aria-hidden="true"
          >
            <circle
              cx="140"
              cy="140"
              r="122"
              fill="none"
              stroke="#D9822B"
              strokeOpacity="0.28"
              strokeWidth="0.8"
            />
            <polygon
              points="140,16 144,24 136,24"
              fill="#C9A255"
              fillOpacity="0.7"
            />
          </svg>

          <div className="relative p-2 rounded-full border border-[#C9A255]/55 bg-[#0E111A]/90 shadow-[0_0_72px_rgba(201,162,85,0.28)]">
            <div className="relative w-48 h-48 sm:w-56 sm:h-56 rounded-full overflow-hidden border border-[#C9A255]/75 bg-[#0B0D14]">
              <img
                src="/src/assets/images/opt/scene_shivling_core.webp"
                alt="Monumental cosmic Shivalinga surrounded by astronomical orbits"
                loading="eager"
                decoding="async"
                fetchPriority="high"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover scale-105"
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'radial-gradient(circle, transparent 54%, rgba(11,13,20,0.88) 100%)',
                }}
              />
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <h1 className="text-3xl sm:text-4xl font-display font-semibold tracking-[0.16em] text-[#F7E8C6]">
            SHIV UNIVERSE
          </h1>
          <p className="text-xs sm:text-sm font-sans-ui tracking-[0.2em] text-[#CEC5B4] uppercase">
            Cosmic Garbhagṛha &amp; Bhojpatra Granthālaya
          </p>
          <p className="font-devanagari text-lg text-[#D9822B] pt-0.5">
            शिव ज्ञान ब्रह्माण्ड · ॐ नमः शिवाय
          </p>
        </div>

        <button
          type="button"
          onClick={onEnter}
          className="mt-2 min-h-[46px] px-10 py-3 rounded-full border border-[#C9A255] bg-[#161B29]/95 text-xs font-sans-ui font-semibold tracking-[0.18em] uppercase text-[#F4EDE0] hover:border-[#D9822B] hover:bg-[#D9822B] hover:text-[#0B0D14] transition-colors shadow-[0_8px_28px_rgba(201,162,85,0.22)] cursor-pointer"
        >
          Enter the Sanctum
        </button>
      </div>

      <p className="relative z-10 text-[11px] font-sans-ui text-[#A6B0BE] tracking-wide">
        35 Unique Granths · 36 Tattvas · 12 Jyotirlingas
      </p>
    </div>
  );
}
