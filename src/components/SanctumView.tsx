import { Suspense, lazy, memo, useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Compass,
  Pause,
  Play,
  RefreshCw,
} from 'lucide-react';
import {
  CelestialDivider,
  CornerBrackets,
} from './CosmicOrnaments';
import { LotusScrollDivider, OmCircleSeal } from './BookOrnaments';
import type { CosmicAtlasTab } from './CosmicAtlasDrawer';
import { ErrorBoundary } from './ErrorBoundary';
import { resonanceControl } from '../three/resonanceState';

const CosmicAtlasDrawer = lazy(() =>
  import('./CosmicAtlasDrawer').then((m) => ({ default: m.CosmicAtlasDrawer }))
);
const CosmologicalMonolithHero = lazy(() =>
  import('./CosmologicalMonolithHero').then((m) => ({ default: m.CosmologicalMonolithHero }))
);
import {
  SHAKTI_CATALOG,
  SHAKTI_LIVING_SHLOKAS,
  SHIVA_CATALOG,
  SHIVA_LIVING_SHLOKAS,
  getPrimaryShaktiCatalogByRealm,
  getPrimaryShivaCatalogByRealm,
  type GranthaCatalogEntry,
} from '../data/sanctumCatalog';
import { SHAIVA_REALMS } from '../data/matrixData';
import { SHAKTI_REALMS } from '../data/shaktiRealms';
import { getParamparaTheme } from '../data/paramparaTheme';
import {
  REALM_SCENE_ART,
  SHAKTI_REALM_SCENE_ART,
  SHAKTI_WORLD_SCENES,
  SHIVA_WORLD_SCENES,
  getGranthaEngraving,
} from '../data/shivaWorldArt';
import {
  type AppView,
  type ShaktiRealmId,
  type ShaivaRealmId,
} from '../types/shiva';

interface SanctumViewProps {
  universe: 'shiva' | 'shakti';
  readingProgress: Record<string, number>;
  defaultLanguage: 'hindi' | 'english';
  readingTheme: 'dark' | 'bhojpatra';
  audioPlaying: boolean;
  onToggleAudio: () => void;
  onNavigate: (
    view: AppView,
    opts?: {
      realmId?: ShaivaRealmId | ShaktiRealmId;
      granthaId?: string;
    }
  ) => void;
}

export const SanctumView = memo(function SanctumView({
  universe,
  readingProgress,
  defaultLanguage,
  readingTheme,
  audioPlaying,
  onToggleAudio,
  onNavigate,
}: SanctumViewProps) {
  const [shlokaLang, setShlokaLang] = useState<'hindi' | 'english'>(defaultLanguage);
  const [atlasTab, setAtlasTab] = useState<CosmicAtlasTab | null>(null);

  const isShakti = universe === 'shakti';
  const corpus = isShakti ? SHAKTI_CATALOG : SHIVA_CATALOG;
  const curatedShlokas = isShakti ? SHAKTI_LIVING_SHLOKAS : SHIVA_LIVING_SHLOKAS;

  const [shlokaIdx, setShlokaIdx] = useState(() => {
    const day = new Date().getDate();
    return day % Math.max(1, curatedShlokas.length);
  });

  const activeLiving = curatedShlokas[shlokaIdx % Math.max(1, curatedShlokas.length)] ?? null;

  const continueList = useMemo(() => {
    const started = corpus.filter(
      (g) => typeof readingProgress[g.id] === 'number' && g.verseCount > 0
    );
    if (started.length > 0) {
      return {
        isResuming: true,
        books: started.slice(0, 4),
      };
    }
    const starterIds = isShakti
      ? ['saundarya-lahari', 'devi-mahatmyam', 'devi-upanishad', 'devi-suktam-rv']
      : ['shiva-sutras', 'shri-rudram', 'vijnana-bhairava', 'shiva-purana'];
    const starters = starterIds
      .map((id) => corpus.find((g) => g.id === id))
      .filter((g): g is GranthaCatalogEntry => Boolean(g));
    return {
      isResuming: false,
      books: starters,
    };
  }, [corpus, isShakti, readingProgress]);

  const primaryResumeBook = continueList.books[0] ?? null;
  const primaryResumeIdx = primaryResumeBook ? readingProgress[primaryResumeBook.id] : undefined;
  const primaryHasSaved =
    Boolean(primaryResumeBook) &&
    typeof primaryResumeIdx === 'number' &&
    (primaryResumeBook?.verseCount ?? 0) > 0;

  const isLight = readingTheme === 'bhojpatra';

  const garbhagrihaBackdrop = isShakti
    ? SHAKTI_WORLD_SCENES.kaliShrine
    : SHIVA_WORLD_SCENES.garbhagriha;

  const quickModules = isShakti
    ? [
        {
          key: 'sri-vidya',
          sanskrit: 'श्रीचक्रम्',
          title: 'Śrī Cakra',
          img: SHAKTI_WORLD_SCENES.sriYantra,
          imgPos: 'object-center',
          alt: 'Sacred Sri Chakra mandala glowing in gold and sindoor copper',
          onClick: () =>
            onNavigate('mahakosh', { realmId: 'sri-vidya', granthaId: 'saundarya-lahari' }),
        },
        {
          key: 'devi-puranas',
          sanskrit: 'सप्तशती',
          title: 'Devī 700',
          img: SHAKTI_WORLD_SCENES.shaktiHero,
          imgPos: 'object-center',
          alt: 'Illuminated stone Devi shrine with hibiscus flowers and bronze lamps',
          onClick: () =>
            onNavigate('mahakosh', { realmId: 'devi-puranas', granthaId: 'devi-mahatmyam' }),
        },
        {
          key: 'kali-kula',
          sanskrit: 'महाकाली',
          title: 'Kālī Kula',
          img: SHAKTI_WORLD_SCENES.kaliShrine,
          imgPos: 'object-center',
          alt: 'Mountain Devi shrine lit by golden earthen oil lamps at twilight',
          onClick: () => onNavigate('mahakosh', { realmId: 'kali-kula' }),
        },
      ]
    : [
        {
          key: 'tattvas',
          sanskrit: '३६ तत्त्व',
          title: '36 Tattvas',
          img: SHIVA_WORLD_SCENES.tattvasDescent,
          imgPos: 'object-[84%_center]',
          alt: 'Glowing golden and indigo cosmic strata representing the 36 Tattvas',
          onClick: () => setAtlasTab('tattvas'),
        },
        {
          key: 'jyotirlingas',
          sanskrit: '१२ ज्योतिर्लिङ्ग',
          title: 'Jyotirlingas',
          img: SHIVA_WORLD_SCENES.jyotirlinga,
          imgPos: 'object-center',
          alt: 'Radiant golden Anala-Stambha pillar rising above night-sky Himalayas',
          onClick: () => setAtlasTab('jyotirlingas'),
        },
        {
          key: 'panchakritya',
          sanskrit: 'पञ्चकृत्य',
          title: 'Pañcakṛtya',
          img: SHIVA_WORLD_SCENES.nataraja,
          imgPos: 'object-center',
          alt: 'Antique bronze Nataraja cosmic ring of fire suspended in starfield',
          onClick: () => setAtlasTab('panchakritya'),
        },
      ];

  return (
    <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-3 sm:pt-5 pb-[calc(6.25rem+env(safe-area-inset-bottom,0px))] space-y-4 sm:space-y-7">
      {!isShakti && atlasTab && (
        <ErrorBoundary label="Cosmic Atlas">
          <Suspense fallback={null}>
            <CosmicAtlasDrawer
              initialTab={atlasTab}
              defaultLanguage={defaultLanguage}
              onClose={() => setAtlasTab(null)}
              onExploreRealm={(realmId) => onNavigate('mahakosh', { realmId })}
            />
          </Suspense>
        </ErrorBoundary>
      )}

      {/* Sacred 3D Sanctum Hero Stage */}
      <section
        aria-label={isShakti ? 'Shakti Sanctum Shrine' : 'Kailasa Sanctum Shrine'}
        className={`relative rounded-[24px] overflow-hidden border shadow-[0_20px_52px_rgba(4,6,14,0.52)] ${
          isShakti
            ? 'border-[#E6C27A]/38 bg-[#08040C] text-[#F8EDE6]'
            : 'border-[#C9A255]/38 bg-[#04060E] text-[#F4EDE0]'
        }`}
      >
        {/* Subtle luminous cosmic nebula fallback & ambient aura behind WebGL canvas */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background: isShakti
              ? 'radial-gradient(ellipse 68% 58% at 62% 36%, rgba(168,54,132,0.18) 0%, rgba(92,38,148,0.10) 45%, transparent 78%), radial-gradient(ellipse 52% 46% at 38% 28%, rgba(232,126,72,0.10) 0%, transparent 72%)'
              : 'radial-gradient(ellipse 68% 58% at 62% 36%, rgba(68,108,204,0.18) 0%, rgba(82,56,168,0.10) 45%, transparent 78%), radial-gradient(ellipse 50% 44% at 40% 30%, rgba(217,130,43,0.10) 0%, transparent 72%)',
          }}
        />

        <div className="absolute inset-0">
          <Suspense fallback={null}>
            <CosmologicalMonolithHero universe={universe} variant="hero" interactive />
          </Suspense>
        </div>

        {/* Directional scrim preserving 3D Shivalinga clarity while grounding text contrast */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 md:hidden"
          style={{
            background: isShakti
              ? 'linear-gradient(180deg, rgba(10,5,14,0.52) 0%, rgba(10,5,14,0.08) 18%, transparent 50%, rgba(10,5,14,0.82) 72%, rgba(10,5,14,0.96) 100%)'
              : 'linear-gradient(180deg, rgba(5,7,14,0.52) 0%, rgba(5,7,14,0.08) 18%, transparent 50%, rgba(5,7,14,0.82) 72%, rgba(5,7,14,0.96) 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none hidden md:block absolute inset-0"
          style={{
            background: isShakti
              ? 'linear-gradient(90deg, rgba(10,5,14,0.90) 0%, rgba(10,5,14,0.68) 34%, rgba(10,5,14,0.22) 56%, transparent 78%)'
              : 'linear-gradient(90deg, rgba(5,7,14,0.90) 0%, rgba(5,7,14,0.68) 34%, rgba(5,7,14,0.22) 56%, transparent 78%)',
          }}
        />

        <div className="pointer-events-none relative z-10 grid grid-cols-1 md:grid-cols-12 min-h-[468px] sm:min-h-[488px] md:min-h-[460px] lg:min-h-[490px]">
          <div className="md:col-span-7 lg:col-span-6 xl:col-span-5 flex flex-col justify-between md:justify-center p-4 sm:p-7 lg:p-9 gap-6 min-w-0">
            {/* Mobile Quiet Top Bar (Leaves central 3D Shivalinga & Diyas unobstructed) */}
            <div className="flex md:hidden items-center justify-between gap-3 pointer-events-auto w-full min-w-0">
              <div className="flex items-center gap-2 text-xs leading-none drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)] min-w-0">
                <span className="font-devanagari text-[13px] leading-snug text-[#E6C27A] truncate">
                  {isShakti ? 'ॐ श्रीमात्रे नमः' : 'ॐ नमः शिवाय'}
                </span>
                <span aria-hidden="true" className="text-white/30 shrink-0">
                  ·
                </span>
                <span className="font-sans-ui font-medium text-[#D6CEC0] tabular-nums shrink-0">
                  {corpus.length} Granths
                </span>
              </div>

              <button
                type="button"
                onClick={onToggleAudio}
                aria-pressed={audioPlaying}
                className={`inline-flex items-center gap-1.5 min-h-[40px] px-3 rounded-xl border backdrop-blur-md text-xs font-sans-ui font-medium whitespace-nowrap transition-colors cursor-pointer active:scale-[0.97] shrink-0 ${
                  audioPlaying
                    ? 'border-[#E6C27A]/70 bg-[#C9A255]/24 text-[#FCEAC6]'
                    : 'border-white/15 bg-[#060913]/65 text-[#E6DFD2]'
                }`}
              >
                {audioPlaying ? (
                  <Pause className="w-3.5 h-3.5 text-[#E6C27A] shrink-0" />
                ) : (
                  <Play className="w-3.5 h-3.5 text-[#E6C27A] shrink-0" />
                )}
                <span>{audioPlaying ? 'Om On' : 'Om Nāda'}</span>
              </button>
            </div>

            {/* Unified Title, Subtitle & CTA Action Stack */}
            <div className="pointer-events-auto mt-auto md:mt-0 w-full max-w-[432px] flex flex-col items-start gap-4 md:gap-5 min-w-0">
              <div className="w-full flex flex-col gap-1.5 sm:gap-2">
                <div className="hidden md:flex items-center gap-2 text-xs leading-none">
                  <span className="font-devanagari text-[13px] leading-snug text-[#E6C27A] tracking-wide">
                    {isShakti ? 'ॐ श्रीमात्रे नमः' : 'ॐ नमः शिवाय'}
                  </span>
                  <span aria-hidden="true" className="text-white/30">
                    ·
                  </span>
                  <span className="font-sans-ui font-medium text-[#D6CEC0] tabular-nums">
                    {corpus.length} Granths
                  </span>
                </div>

                <h1 className="text-[24px] sm:text-[28px] lg:text-[32px] font-display font-semibold tracking-[0.02em] text-[#FCEAC6] leading-[1.14]">
                  {isShakti ? 'Śakti Sanctum' : 'Kailāsa Sanctum'}
                </h1>

                <p className="text-[13px] sm:text-sm font-sans-ui text-[#D4CBBC] leading-[1.55] max-w-[36ch]">
                  {isShakti
                    ? 'Śrī Vidyā scriptures, Devī traditions, and contemplative mantra study.'
                    : 'Sacred Śaiva scriptures, cosmic cosmology, and acoustic meditation.'}
                </p>
              </div>

              <div className="grid grid-cols-2 sm:inline-flex sm:flex-wrap items-center gap-2.5 sm:gap-3 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => {
                    resonanceControl.pulseNode({ universe, intensity: 1.0 });
                    onNavigate('mahakosh');
                  }}
                  className={`inline-flex items-center justify-center gap-1.5 sm:gap-2 min-h-[44px] px-2.5 sm:px-5 rounded-xl text-xs sm:text-[13px] font-sans-ui font-semibold whitespace-nowrap transition-opacity hover:opacity-92 cursor-pointer active:scale-[0.98] ${
                    isShakti ? 'bg-[#E0533C] text-[#FFF7F2]' : 'bg-[#D9822B] text-[#0B0D14]'
                  }`}
                >
                  <BookOpen className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                  Open Mahakosh
                </button>
                <button
                  type="button"
                  onClick={() => {
                    resonanceControl.pulseNode({
                      universe,
                      parampara: isShakti ? 'sri-vidya' : 'kashmir-shaivism',
                      intensity: 1.0,
                    });
                    if (isShakti) {
                      onNavigate('mahakosh', { granthaId: 'saundarya-lahari' });
                    } else {
                      setAtlasTab('panchakritya');
                    }
                  }}
                  className="inline-flex items-center justify-center gap-1.5 sm:gap-2 min-h-[44px] px-2.5 sm:px-4 rounded-xl border border-white/16 bg-white/[0.06] backdrop-blur-sm text-xs sm:text-[13px] font-sans-ui font-medium text-[#FCEAC6] hover:border-[#C9A255]/55 hover:bg-white/[0.10] transition-colors whitespace-nowrap cursor-pointer active:scale-[0.98]"
                >
                  <Compass className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#E6C27A] shrink-0" />
                  {isShakti ? 'Śrī Cakra' : 'Cosmic Atlas'}
                </button>
              </div>

              {/* Desktop Quiet Utility Row */}
              <div className="hidden md:flex w-full items-center justify-between gap-4 pt-4 border-t border-white/12">
                <button
                  type="button"
                  onClick={onToggleAudio}
                  aria-pressed={audioPlaying}
                  className="inline-flex items-center gap-2.5 min-h-[40px] pr-1 rounded-lg text-left transition-colors cursor-pointer group shrink-0"
                >
                  <span
                    className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors shrink-0 ${
                      audioPlaying
                        ? 'bg-[#D9822B] text-[#0B0D14]'
                        : 'bg-white/10 text-[#E6C27A] group-hover:bg-white/16'
                    }`}
                  >
                    {audioPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 ml-0.5" />}
                  </span>
                  <span>
                    <span className="block text-xs font-sans-ui font-semibold text-[#FCEAC6] leading-tight">
                      {audioPlaying ? 'Om Nāda On' : 'Om Nāda'}
                    </span>
                    <span className="block text-[11px] font-sans-ui text-[#A6B0BE] tabular-nums leading-tight mt-0.5">
                      136.1 Hz
                    </span>
                  </span>
                </button>

                {primaryResumeBook && (
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate('mahakosh', {
                        realmId: (primaryResumeBook.primaryRealmId ??
                          primaryResumeBook.realmId) as ShaivaRealmId | ShaktiRealmId,
                        granthaId: primaryResumeBook.id,
                      })
                    }
                    className="inline-flex items-center justify-end gap-1.5 min-h-[40px] text-right text-xs font-sans-ui text-[#E6C27A] hover:text-[#FCEAC6] transition-colors cursor-pointer min-w-0"
                  >
                    <span className="min-w-0 truncate">
                      <span className="text-[#A6B0BE] font-normal">
                        {primaryHasSaved
                          ? `Resume · v.${Math.min(primaryResumeIdx!, primaryResumeBook.verseCount - 1) + 1} · `
                          : 'Study · '}
                      </span>
                      <span className="font-medium text-[#F7E8C6]">{primaryResumeBook.title}</span>
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0 text-[#D9822B]" />
                  </button>
                )}
              </div>
            </div>
          </div>

          <div aria-hidden="true" className="hidden md:block md:col-span-5 lg:col-span-6 xl:col-span-7" />
        </div>
      </section>

      {/* Module 1: Quick Sacred Atlas / Chamber App Tiles */}
      <section aria-label="Quick Sacred Chambers" className="grid grid-cols-3 gap-2.5 sm:gap-3.5">
        {quickModules.map((tile) => (
          <button
            key={tile.key}
            type="button"
            onClick={tile.onClick}
            className={`group relative h-[92px] sm:h-[110px] rounded-2xl overflow-hidden border text-left cursor-pointer transition-colors active:scale-[0.98] ${
              isShakti
                ? 'border-[#E6C27A]/38 bg-[#140912] text-[#F8EDE6] hover:border-[#E0533C]'
                : 'border-[#C9A255]/38 bg-[#0B0D14] text-[#F4EDE0] hover:border-[#D9822B]'
            }`}
          >
            <img
              src={tile.img}
              alt={tile.alt}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className={`absolute inset-0 w-full h-full object-cover ${tile.imgPos} opacity-75 transition-transform duration-500 group-hover:scale-105`}
            />
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background: isShakti
                  ? 'linear-gradient(180deg, rgba(20,9,18,0.15) 0%, rgba(20,9,18,0.88) 100%)'
                  : 'linear-gradient(180deg, rgba(11,13,20,0.15) 0%, rgba(11,13,20,0.88) 100%)',
              }}
            />
            <div className="relative z-10 h-full p-2.5 sm:p-4 flex flex-col justify-end gap-0.5 min-w-0">
              <span className="font-devanagari text-[10.5px] sm:text-xs text-[#E6C27A] truncate">
                {tile.sanskrit}
              </span>
              <div className="flex items-center justify-between gap-1 min-w-0">
                <h2 className="text-xs sm:text-base font-display font-semibold text-[#FCEAC6] truncate leading-tight">
                  {tile.title}
                </h2>
                <ArrowRight className="hidden sm:block w-4 h-4 text-[#D9822B] shrink-0 transition-transform group-hover:translate-x-0.5" />
              </div>
            </div>
          </button>
        ))}
      </section>

      {/* Module 2: App Workspace Split — Continue Reading List + Daily Swādhyāya Sheet */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Native Reading List Panel */}
        <section aria-label="Continue Study" className="lg:col-span-5 space-y-3">
          <div className="flex items-center justify-between gap-2 px-0.5">
            <h2 className="text-lg sm:text-xl font-display font-semibold text-[var(--ink-primary)]">
              {continueList.isResuming ? 'Continue Reading' : 'Begin Sacred Study'}
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('mahakosh')}
              className="text-xs font-sans-ui font-medium text-[var(--gold)] hover:text-[var(--gold-bright)] whitespace-nowrap shrink-0 min-h-[36px] inline-flex items-center cursor-pointer"
            >
              All {corpus.length} →
            </button>
          </div>

          <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface)] divide-y divide-[var(--border-subtle)] overflow-hidden">
            {continueList.books.map((book) => {
              const total = book.verseCount;
              const idx = readingProgress[book.id];
              const hasSaved = typeof idx === 'number' && total > 0;
              const pct = hasSaved
                ? Math.round(((Math.min(idx, total - 1) + 1) / total) * 100)
                : 0;
              const realmKey = book.primaryRealmId ?? book.realmId;
              const themeSpec = getParamparaTheme(realmKey);
              const accent = isLight ? themeSpec.accentHexLight : themeSpec.accentHex;
              const coverBg = isLight ? themeSpec.coverBgLight : themeSpec.coverBgDark;
              const engraving = getGranthaEngraving(book, isLight);

              return (
                <button
                  key={book.id}
                  type="button"
                  onClick={() =>
                    onNavigate('mahakosh', {
                      realmId: (book.primaryRealmId ?? book.realmId) as ShaivaRealmId | ShaktiRealmId,
                      granthaId: book.id,
                    })
                  }
                  className="group w-full text-left px-3.5 py-3 flex items-center gap-3.5 hover:bg-[var(--surface-elevated)]/65 transition-colors cursor-pointer"
                >
                  <div
                    style={{
                      background: coverBg,
                      borderColor: isLight ? themeSpec.borderLight : themeSpec.borderDark,
                    }}
                    className="grantha-folio-cover shrink-0 w-[46px] h-[64px] flex items-center justify-center p-1 pl-2 overflow-hidden"
                  >
                    <img
                      src={engraving}
                      alt={`${book.title} engraving`}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className={`w-full h-full object-contain pointer-events-none ${
                        isLight ? 'mix-blend-multiply opacity-85' : 'mix-blend-screen opacity-90'
                      }`}
                    />
                  </div>

                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="flex items-center justify-between gap-2 text-[11px] font-sans-ui">
                      <span style={{ color: accent }} className="font-medium truncate">
                        {themeSpec.shortLabel}
                      </span>
                      <span className="text-[var(--saffron)] font-semibold tabular-nums shrink-0">
                        {hasSaved ? `${pct}%` : `${total} verses`}
                      </span>
                    </div>
                    <p className="font-devanagari text-sm font-semibold text-[var(--ink-primary)] truncate leading-snug">
                      {book.displaySanskritTitle}
                    </p>
                    <p className="text-xs font-display text-[var(--ink-secondary)] truncate">
                      {book.title}
                    </p>
                    {hasSaved && (
                      <div className="w-full h-1 rounded-full bg-[var(--border-subtle)] overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${Math.max(10, pct)}%`,
                            backgroundColor: 'var(--saffron)',
                          }}
                        />
                      </div>
                    )}
                  </div>

                  <ArrowRight className="w-4 h-4 text-[var(--gold)] shrink-0 transition-transform group-hover:translate-x-0.5" />
                </button>
              );
            })}
          </div>
        </section>

        {/* Daily Nitya Swadhyaya Verse Folio */}
        {activeLiving && (
          <section
            aria-label="Living Shloka"
            className={`lg:col-span-7 relative rounded-2xl overflow-hidden border shadow-[0_14px_34px_rgba(4,6,14,0.32)] ${
              isLight
                ? 'border-[var(--border-hairline)] bg-[#F6ECD9] text-[#261B10]'
                : isShakti
                  ? 'border-[#E6C27A]/40 bg-[#140912] text-[#F8EDE6]'
                  : 'border-[#C9A255]/40 bg-[#0B0D14] text-[#F4EDE0]'
            }`}
          >
            <img
              src={garbhagrihaBackdrop}
              alt={
                isShakti
                  ? 'Devi stone sanctum illuminated by warm oil lamps'
                  : 'Carved stone Shiva Garbhagriha sanctum with brass oil lamps'
              }
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className={`pointer-events-none absolute inset-0 w-full h-full object-cover object-center ${
                isLight ? 'opacity-[0.09] mix-blend-multiply' : 'opacity-[0.24]'
              }`}
            />
            {!isLight && (
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background: isShakti
                    ? 'radial-gradient(ellipse 75% 70% at 50% 42%, rgba(20,9,18,0.52) 0%, rgba(20,9,18,0.92) 78%, rgba(20,9,18,0.98) 100%)'
                    : 'radial-gradient(ellipse 75% 70% at 50% 42%, rgba(11,13,20,0.52) 0%, rgba(11,13,20,0.92) 78%, rgba(11,13,20,0.98) 100%)',
                }}
              />
            )}
            <CornerBrackets />

            <div className="relative z-10 p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-0.5 min-w-0">
                  <p className="text-xs font-sans-ui text-[var(--gold)] font-semibold tracking-wide">
                    {isShakti ? 'Śākta Daily Shloka · नित्य स्वाध्याय' : 'Daily Shloka · नित्य स्वाध्याय'}
                  </p>
                  <p className="text-xs font-sans-ui text-[var(--ink-muted)] truncate">
                    {activeLiving.granthaTitle} · {activeLiving.verseNumber}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <div
                    className="inline-flex items-center p-0.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface)]/90"
                    role="group"
                    aria-label="Living Shloka translation language"
                  >
                    <button
                      type="button"
                      onClick={() => setShlokaLang('hindi')}
                      className={`min-h-[36px] px-3 rounded-[9px] text-xs font-sans-ui font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                        shlokaLang === 'hindi'
                          ? 'bg-[var(--saffron)] text-[var(--saffron-ink)]'
                          : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                      }`}
                    >
                      हिन्दी
                    </button>
                    <button
                      type="button"
                      onClick={() => setShlokaLang('english')}
                      className={`min-h-[36px] px-3 rounded-[9px] text-xs font-sans-ui font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                        shlokaLang === 'english'
                          ? 'bg-[var(--saffron)] text-[var(--saffron-ink)]'
                          : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                      }`}
                    >
                      English
                    </button>
                  </div>

                  {curatedShlokas.length > 1 && (
                    <button
                      type="button"
                      onClick={() => setShlokaIdx((i) => (i + 1) % curatedShlokas.length)}
                      className="inline-flex items-center justify-center w-10 h-10 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface)]/80 text-[var(--gold)] hover:text-[var(--ink-primary)] transition-colors cursor-pointer"
                      aria-label="Next Living Shloka"
                      title="Next Living Shloka"
                    >
                      <RefreshCw className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>

              <div
                className="opacity-70"
                style={{ '--pb-ornament': 'var(--gold)', '--pb-ink-title': 'var(--gold-bright)' } as React.CSSProperties}
              >
                <OmCircleSeal />
              </div>

              <div className="space-y-2.5 text-center max-w-2xl mx-auto">
                <p className="font-devanagari text-lg sm:text-xl font-medium text-[var(--ink-primary)] leading-[1.82] whitespace-pre-line">
                  {activeLiving.readableSanskrit}
                </p>
                <p className="font-serif-editorial italic text-sm text-[var(--gold)] leading-relaxed">
                  {activeLiving.transliteration}
                </p>
              </div>

              <div className="opacity-60" style={{ '--pb-ornament': 'var(--gold)' } as React.CSSProperties}>
                <LotusScrollDivider wide />
              </div>

              <div className="space-y-3.5 max-w-2xl mx-auto text-center">
                {shlokaLang === 'hindi' ? (
                  <p className="font-devanagari text-sm text-[var(--ink-secondary)] leading-relaxed">
                    {activeLiving.hindi}
                  </p>
                ) : (
                  <p className="font-serif-editorial text-base text-[var(--ink-secondary)] leading-relaxed">
                    {activeLiving.english}
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-center sm:justify-between gap-3 pt-2.5 border-t border-[var(--border-subtle)]">
                  <span className="text-xs font-sans-ui text-[var(--ink-muted)]">
                    {activeLiving.sourceCitation}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate('mahakosh', {
                        realmId: activeLiving.primaryRealmId,
                        granthaId: activeLiving.granthaId,
                      })
                    }
                    className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-xl bg-[var(--gold)] text-[var(--gold-ink)] text-xs font-sans-ui font-semibold whitespace-nowrap shrink-0 hover:opacity-92 transition cursor-pointer"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    Open in Reader
                  </button>
                </div>
              </div>
            </div>
          </section>
        )}
      </div>

      <CelestialDivider label="परम्परा कोष · Sacred Traditions" />

      {/* Parampara Library Collections (Horizontal rail on mobile, clean grid on desktop) */}
      <section className="space-y-3.5">
        <div className="flex items-end justify-between gap-3">
          <div>
            <p className="text-xs font-devanagari text-[var(--gold)]">
              {isShakti
                ? 'षट्-शाक्त परम्परा · Śākta Libraries'
                : 'अष्ट-परम्परा द्वार · Parampara Libraries'}
            </p>
            <h2 className="text-xl sm:text-2xl font-display font-semibold text-gold-sculpted">
              Sacred Traditions
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('mahakosh')}
            className="text-xs font-sans-ui font-medium text-[var(--gold)] hover:text-[var(--gold-bright)] whitespace-nowrap shrink-0 min-h-[44px] inline-flex items-center cursor-pointer"
          >
            Enter Mahakosh →
          </button>
        </div>

        <div
          className={`flex gap-3.5 overflow-x-auto pb-2 snap-x no-scrollbar scroll-px-1 lg:grid lg:overflow-visible ${
            isShakti ? 'lg:grid-cols-3' : 'lg:grid-cols-4'
          }`}
        >
          {isShakti
            ? SHAKTI_REALMS.map((realm) => {
                const uniqueCount = getPrimaryShaktiCatalogByRealm(realm.id).length;
                const scene = SHAKTI_REALM_SCENE_ART[realm.id];
                return (
                  <button
                    key={realm.id}
                    type="button"
                    onClick={() => {
                      resonanceControl.pulseNode({ universe, parampara: realm.id, intensity: 1.0 });
                      onNavigate('mahakosh', { realmId: realm.id });
                    }}
                    className="group snap-start shrink-0 w-[238px] sm:w-[260px] lg:w-auto h-[196px] relative text-left rounded-2xl overflow-hidden border border-[#E6C27A]/38 bg-[#140912] text-[#F8EDE6] shadow-[0_10px_26px_rgba(4,6,14,0.32)] hover:border-[#E0533C] transition-colors cursor-pointer"
                  >
                    <img
                      src={scene.src}
                      alt={scene.alt}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="absolute inset-0 w-full h-full object-cover object-center opacity-80 transition-transform duration-500 group-hover:scale-105"
                    />
                    <div
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          'linear-gradient(180deg, rgba(20,9,18,0.22) 0%, rgba(20,9,18,0.62) 48%, rgba(20,9,18,0.96) 100%)',
                      }}
                    />

                    <div className="relative z-10 h-full p-4 flex flex-col justify-between">
                      <div className="flex items-center justify-between text-[11px] font-sans-ui">
                        <span className="text-[#E6C27A] font-medium truncate">{scene.atmosphere}</span>
                        <span className="text-[#FCEAC6] font-semibold tabular-nums shrink-0">
                          {uniqueCount} {uniqueCount === 1 ? 'Granth' : 'Granths'}
                        </span>
                      </div>

                      <div className="space-y-1">
                        <div>
                          <h3 className="text-base font-display font-semibold text-[#FCEAC6] leading-snug">
                            {realm.title}
                          </h3>
                          <p className="font-devanagari text-xs text-[#E0533C]">{realm.sanskrit}</p>
                        </div>
                        <div className="pt-1.5 border-t border-white/15 flex items-center justify-between text-[11px] font-sans-ui">
                          <span className="text-[#C89BA6] truncate">{realm.region}</span>
                          <span className="text-[#E6C27A] font-medium shrink-0">Open →</span>
                        </div>
                      </div>
                    </div>
                  </button>
                );
              })
            : SHAIVA_REALMS.map((realm) => {
                const uniqueCount = getPrimaryShivaCatalogByRealm(realm.id).length;
                const scene = REALM_SCENE_ART[realm.id];
                return (
                  <button
                    key={realm.id}
                    type="button"
                    onClick={() => {
                      resonanceControl.pulseNode({ universe, parampara: realm.id, intensity: 1.0 });
                      onNavigate('mahakosh', { realmId: realm.id });
                    }}
                    className="group snap-start shrink-0 w-[238px] sm:w-[260px] lg:w-auto h-[196px] relative text-left rounded-2xl overflow-hidden border border-[#C9A255]/38 bg-[#0B0D14] text-[#F4EDE0] shadow-[0_10px_26px_rgba(4,6,14,0.32)] hover:border-[#D9822B] transition-colors cursor-pointer"
                  >
                    <img
                      src={scene.src}
                      alt={scene.alt}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="absolute inset-0 w-full h-full object-cover object-center opacity-80 transition-transform duration-500 group-hover:scale-105"
                    />
                    <div
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          'linear-gradient(180deg, rgba(11,13,20,0.22) 0%, rgba(11,13,20,0.62) 48%, rgba(11,13,20,0.96) 100%)',
                      }}
                    />

                    <div className="relative z-10 h-full p-4 flex flex-col justify-between">
                      <div className="flex items-center justify-between text-[11px] font-sans-ui">
                        <span className="text-[#E5C784] font-medium truncate">{scene.atmosphere}</span>
                        <span className="text-[#F7E8C6] font-semibold tabular-nums shrink-0">
                          {uniqueCount} {uniqueCount === 1 ? 'Granth' : 'Granths'}
                        </span>
                      </div>

                      <div className="space-y-1">
                        <div>
                          <h3 className="text-base font-display font-semibold text-[#F7E8C6] leading-snug">
                            {realm.title}
                          </h3>
                          <p className="font-devanagari text-xs text-[#D9822B]">{realm.sanskrit}</p>
                        </div>
                        <div className="pt-1.5 border-t border-white/15 flex items-center justify-between text-[11px] font-sans-ui">
                          <span className="text-[#A6B0BE] truncate">{realm.region}</span>
                          <span className="text-[#E5C784] font-medium shrink-0">Open →</span>
                        </div>
                      </div>
                    </div>
                  </button>
                );
              })}
        </div>
      </section>
    </div>
  );
});
