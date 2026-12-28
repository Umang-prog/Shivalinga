import { Suspense, lazy, memo, useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  RefreshCw,
} from 'lucide-react';
import { ShaivaMatrixEmblem } from './CosmicIcons';
import {
  CelestialDivider,
  CornerBrackets,
  SacredSanctumMandala,
} from './CosmicOrnaments';
import { LotusScrollDivider, OmCircleSeal } from './BookOrnaments';
import type { CosmicAtlasTab } from './CosmicAtlasDrawer';
import { ErrorBoundary } from './ErrorBoundary';

const CosmicAtlasDrawer = lazy(() =>
  import('./CosmicAtlasDrawer').then((m) => ({ default: m.CosmicAtlasDrawer }))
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
        books: started.slice(0, 6),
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

  const isLight = readingTheme === 'bhojpatra';

  const heroImage = isShakti ? SHAKTI_WORLD_SCENES.shaktiHero : SHIVA_WORLD_SCENES.kailasaHero;
  const garbhagrihaBackdrop = isShakti
    ? SHAKTI_WORLD_SCENES.kaliShrine
    : SHIVA_WORLD_SCENES.garbhagriha;

  return (
    <div className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-3 sm:pt-5 pb-[calc(6.25rem+env(safe-area-inset-bottom,0px))] space-y-8 sm:space-y-10">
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

      {/* Royal Universe Sanctum Identity Plaque */}
      <header className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <ShaivaMatrixEmblem universe={universe} className="w-9 h-9 shrink-0" />
          <div className="min-w-0">
            <span className="font-display text-base sm:text-lg font-semibold tracking-[0.14em] text-gold-sculpted whitespace-nowrap block leading-tight">
              {isShakti ? 'SHAKTI UNIVERSE' : 'SHIV UNIVERSE'}
            </span>
            <span className="text-[11px] font-sans-ui text-[var(--ink-muted)] tracking-[0.06em] block truncate">
              {isShakti
                ? 'शक्ति ब्रह्माण्ड · Śrī Vidyā & Devī Canon'
                : 'शिव ब्रह्माण्ड · Royal Sanctum'}
            </span>
          </div>
        </div>

        <span className="text-[11px] font-sans-ui text-[var(--gold)] font-medium tabular-nums whitespace-nowrap shrink-0">
          {corpus.length} Unique Granths
        </span>
      </header>

      {/* Cosmic Universe Hero Card */}
      <section
        aria-label={isShakti ? 'Shakti Cosmic Universe' : 'Kailasa Cosmic Universe'}
        className={`relative rounded-[26px] overflow-hidden border shadow-[0_18px_48px_rgba(4,6,14,0.45)] ${
          isShakti
            ? 'border-[#E6C27A]/45 bg-[#140912] text-[#F8EDE6]'
            : 'border-[#C9A255]/45 bg-[#0B0D14] text-[#F4EDE0]'
        }`}
      >
        <img
          src={heroImage}
          alt={
            isShakti
              ? 'Royal plum-noir Devi sanctum illuminated by bronze oil lamps and red hibiscus blossoms'
              : 'Mount Kailasa beneath a luminous crescent moon and golden cosmic orbital geometry'
          }
          decoding="async"
          fetchPriority="high"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-85"
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: isShakti
              ? 'linear-gradient(180deg, rgba(20,9,18,0.28) 0%, rgba(20,9,18,0.68) 52%, rgba(20,9,18,0.95) 100%)'
              : 'linear-gradient(180deg, rgba(11,13,20,0.28) 0%, rgba(11,13,20,0.68) 52%, rgba(11,13,20,0.95) 100%)',
          }}
        />
        <div
          className="pointer-events-none absolute -right-24 -top-24 w-88 h-88 sm:w-[26rem] sm:h-[26rem] rounded-full sanctum-aura-breathe"
          style={{
            background: isShakti
              ? 'radial-gradient(circle, rgba(224,83,60,0.20) 0%, rgba(230,194,122,0.09) 46%, transparent 72%)'
              : 'radial-gradient(circle, rgba(201,162,85,0.18) 0%, rgba(217,130,43,0.08) 46%, transparent 72%)',
          }}
          aria-hidden="true"
        />
        <div className="pointer-events-none absolute -right-14 -top-12 w-64 h-64 sm:w-80 sm:h-80 opacity-32 cosmos-orbit-slow">
          <SacredSanctumMandala />
        </div>

        <div className="relative z-10 p-5 sm:p-8 flex flex-col md:flex-row md:items-end justify-between gap-6 min-h-[245px] sm:min-h-[285px]">
          <div className="space-y-3 max-w-xl">
            <p className="font-devanagari text-xs sm:text-sm tracking-wide text-[#E6C27A]">
              {isShakti
                ? 'ॐ श्रीमात्रे नमः · पराशक्ति ब्रह्माण्ड'
                : 'ॐ नमः शिवाय · कैलास ब्रह्माण्ड'}
            </p>
            <h1 className="text-2xl sm:text-4xl font-display font-semibold tracking-[0.04em] leading-[1.15] text-[#FCEAC6]">
              {isShakti ? 'The Sovereign World of Śakti' : 'The Living World of Śiva'}
            </h1>
            <p className="text-xs sm:text-sm font-sans-ui text-[#D8C7C0] leading-relaxed">
              {isShakti
                ? 'Independent archive of Śrī Vidyā, Kālī Kula, Devī Māhātmyam, Śākta Upaniṣads, Kaula Tantras, and Vedic Devī Sūktas—17 dedicated Śākta Granths.'
                : 'Step into illuminated sanctuaries of Kashmir Shaivism, Vedic Rudra, Kāśī, and Tamil Tirumurai—35 curated Granths, 36 Tattvas, and 12 Jyotirlingas.'}
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('mahakosh')}
                className={`inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full text-xs font-sans-ui font-semibold whitespace-nowrap shrink-0 hover:opacity-92 transition cursor-pointer ${
                  isShakti ? 'bg-[#E0533C] text-[#FFF7F2]' : 'bg-[#D9822B] text-[#0B0D14]'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5" />
                Open Mahakosh ({corpus.length})
              </button>
              <button
                type="button"
                onClick={() =>
                  isShakti
                    ? onNavigate('mahakosh', { realmId: 'sri-vidya' })
                    : setAtlasTab('tattvas')
                }
                className={`inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full border text-xs font-sans-ui font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isShakti
                    ? 'border-[#E6C27A]/65 bg-[#1E0E1B]/85 text-[#F8EDE6] hover:border-[#E0533C] hover:text-[#F6DC9D]'
                    : 'border-[#C9A255]/65 bg-[#121520]/85 text-[#F4EDE0] hover:border-[#D9822B] hover:text-[#E5C784]'
                }`}
              >
                {isShakti ? 'Enter Śrī Vidyā Shelf' : 'Explore Shiva World'}
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              isShakti
                ? onNavigate('mahakosh', { granthaId: 'saundarya-lahari' })
                : setAtlasTab('panchakritya')
            }
            className="hidden sm:flex flex-col items-center gap-2 shrink-0 group cursor-pointer"
            aria-label={
              isShakti
                ? 'Open Saundarya Lahari in Book Reader'
                : 'Explore Nataraja Panchakritya Cosmic Dance'
            }
          >
            <div
              className={`relative w-28 h-28 rounded-full p-1 border transition-colors ${
                isShakti
                  ? 'border-[#E6C27A]/60 bg-[#140912]/85 shadow-[0_0_32px_rgba(224,83,60,0.28)] group-hover:border-[#E0533C]'
                  : 'border-[#C9A255]/60 bg-[#0B0D14]/85 shadow-[0_0_32px_rgba(201,162,85,0.28)] group-hover:border-[#D9822B]'
              }`}
            >
              <img
                src={isShakti ? SHAKTI_WORLD_SCENES.sriYantra : SHIVA_WORLD_SCENES.nataraja}
                alt={
                  isShakti
                    ? 'Sacred Sri Yantra mandala carved in stone glowing in gold and sindoor'
                    : 'Nataraja Cosmic Dance of Five Acts'
                }
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover rounded-full"
              />
            </div>
            <span className="text-[11px] font-sans-ui text-[#E6C27A] group-hover:text-white whitespace-nowrap">
              {isShakti ? 'Śrī Cakra →' : 'Pañcakṛtya →'}
            </span>
          </button>
        </div>
      </section>

      {/* 3 Full-Bleed Illustrated Universe Portals */}
      <section
        aria-label={isShakti ? 'Shakti World Portals' : 'Shiva World Chambers'}
        className="grid grid-cols-1 sm:grid-cols-3 gap-3.5"
      >
        {isShakti
          ? [
              {
                key: 'sri-vidya',
                sanskrit: 'नवरत्न श्रीचक्रम्',
                title: 'Śrī Cakra & Vimarśa',
                subtitle: 'Geometry of Lalitā Tripurasundarī',
                img: SHAKTI_WORLD_SCENES.sriYantra,
                imgPos: 'object-center',
                alt: 'Sacred Sri Chakra mandala glowing in gold and sindoor copper',
                onClick: () => onNavigate('mahakosh', { realmId: 'sri-vidya', granthaId: 'saundarya-lahari' }),
              },
              {
                key: 'devi-puranas',
                sanskrit: 'देवी माहात्म्यम्',
                title: 'Devī Saptaśatī · 700',
                subtitle: 'Cetanā & Buddhi in all beings',
                img: SHAKTI_WORLD_SCENES.shaktiHero,
                imgPos: 'object-center',
                alt: 'Illuminated stone Devi shrine with hibiscus flowers and bronze lamps',
                onClick: () => onNavigate('mahakosh', { realmId: 'devi-puranas', granthaId: 'devi-mahatmyam' }),
              },
              {
                key: 'kali-kula',
                sanskrit: 'आद्या महाकाली',
                title: 'Kālī Kula & Krama',
                subtitle: 'Fearless grace beyond time',
                img: SHAKTI_WORLD_SCENES.kaliShrine,
                imgPos: 'object-center',
                alt: 'Mountain Devi shrine lit by golden earthen oil lamps at twilight',
                onClick: () => onNavigate('mahakosh', { realmId: 'kali-kula' }),
              },
            ].map((portal) => (
              <button
                key={portal.key}
                type="button"
                onClick={portal.onClick}
                className="group relative h-[156px] sm:h-[172px] rounded-2xl overflow-hidden border border-[#E6C27A]/42 bg-[#140912] text-[#F8EDE6] text-left cursor-pointer shadow-[0_12px_28px_rgba(4,6,14,0.34)] hover:border-[#E0533C] transition-colors"
              >
                <img
                  src={portal.img}
                  alt={portal.alt}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className={`absolute inset-0 w-full h-full object-cover ${portal.imgPos} opacity-80 transition-transform duration-500 group-hover:scale-105`}
                />
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(20,9,18,0.18) 0%, rgba(20,9,18,0.72) 55%, rgba(20,9,18,0.95) 100%)',
                  }}
                />
                <div className="relative z-10 h-full p-4 flex flex-col justify-end gap-0.5">
                  <p className="font-devanagari text-xs text-[#E6C27A]">{portal.sanskrit}</p>
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-base sm:text-lg font-display font-semibold text-[#FCEAC6] leading-tight">
                      {portal.title}
                    </h2>
                    <ArrowRight className="w-4 h-4 text-[#E0533C] shrink-0 transition-transform group-hover:translate-x-0.5" />
                  </div>
                  <p className="text-[11px] font-sans-ui text-[#D8C7C0]">{portal.subtitle}</p>
                </div>
              </button>
            ))
          : (
              [
                {
                  tab: 'tattvas' as CosmicAtlasTab,
                  sanskrit: 'षट्त्रिंशत् तत्त्वानि',
                  title: '36 Cosmic Tattvas',
                  subtitle: 'Descent from Śiva to Earth',
                  img: SHIVA_WORLD_SCENES.tattvasDescent,
                  imgPos: 'object-[84%_center]',
                  alt: 'Glowing golden and indigo cosmic strata representing the 36 Tattvas',
                },
                {
                  tab: 'jyotirlingas' as CosmicAtlasTab,
                  sanskrit: 'द्वादश ज्योतिर्लिङ्ग',
                  title: '12 Jyotirlingas',
                  subtitle: 'Sacred Pillars of Light',
                  img: SHIVA_WORLD_SCENES.jyotirlinga,
                  imgPos: 'object-center',
                  alt: 'Radiant golden Anala-Stambha pillar rising above night-sky Himalayas',
                },
                {
                  tab: 'panchakritya' as CosmicAtlasTab,
                  sanskrit: 'नटराज पञ्चकृत्य',
                  title: 'Nataraja Pañcakṛtya',
                  subtitle: 'Five Cosmic Acts of Śiva',
                  img: SHIVA_WORLD_SCENES.nataraja,
                  imgPos: 'object-center',
                  alt: 'Antique bronze Nataraja cosmic ring of fire suspended in starfield',
                },
              ] as const
            ).map((portal) => (
              <button
                key={portal.tab}
                type="button"
                onClick={() => setAtlasTab(portal.tab)}
                className="group relative h-[156px] sm:h-[172px] rounded-2xl overflow-hidden border border-[#C9A255]/42 bg-[#0B0D14] text-[#F4EDE0] text-left cursor-pointer shadow-[0_12px_28px_rgba(4,6,14,0.34)] hover:border-[#D9822B] transition-colors"
              >
                <img
                  src={portal.img}
                  alt={portal.alt}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className={`absolute inset-0 w-full h-full object-cover ${portal.imgPos} opacity-80 transition-transform duration-500 group-hover:scale-105`}
                />
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(11,13,20,0.18) 0%, rgba(11,13,20,0.72) 55%, rgba(11,13,20,0.95) 100%)',
                  }}
                />
                <div className="relative z-10 h-full p-4 flex flex-col justify-end gap-0.5">
                  <p className="font-devanagari text-xs text-[#E5C784]">{portal.sanskrit}</p>
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-base sm:text-lg font-display font-semibold text-[#F7E8C6] leading-tight">
                      {portal.title}
                    </h2>
                    <ArrowRight className="w-4 h-4 text-[#D9822B] shrink-0 transition-transform group-hover:translate-x-0.5" />
                  </div>
                  <p className="text-[11px] font-sans-ui text-[#CEC5B4]">{portal.subtitle}</p>
                </div>
              </button>
            ))}
      </section>

      {/* Illuminated Garbhagṛha Shrine Folio: Living Shloka */}
      {activeLiving && (
        <section
          aria-label="Living Shloka"
          className={`relative rounded-[26px] overflow-hidden border shadow-[0_18px_42px_rgba(4,6,14,0.36)] ${
            isLight
              ? 'border-[var(--border-hairline)] bg-[#F6ECD9] text-[#261B10]'
              : isShakti
                ? 'border-[#E6C27A]/48 bg-[#140912] text-[#F8EDE6]'
                : 'border-[#C9A255]/48 bg-[#0B0D14] text-[#F4EDE0]'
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
              isLight ? 'opacity-[0.09] mix-blend-multiply' : 'opacity-[0.26]'
            }`}
          />
          {!isLight && (
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background: isShakti
                  ? 'radial-gradient(ellipse 75% 70% at 50% 42%, rgba(20,9,18,0.48) 0%, rgba(20,9,18,0.88) 76%, rgba(20,9,18,0.96) 100%)'
                  : 'radial-gradient(ellipse 75% 70% at 50% 42%, rgba(11,13,20,0.48) 0%, rgba(11,13,20,0.88) 76%, rgba(11,13,20,0.96) 100%)',
              }}
            />
          )}
          <CornerBrackets />

          <div className="relative z-10 p-5 sm:p-8 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="space-y-0.5 min-w-0">
                <p className="text-xs font-sans-ui text-[var(--gold)] font-semibold tracking-wide">
                  {isShakti ? 'Śākta Living Shloka · नित्य स्वाध्याय' : 'Living Shloka · नित्य स्वाध्याय'}
                </p>
                <p className="text-xs font-sans-ui text-[var(--ink-muted)] truncate">
                  {activeLiving.granthaTitle} · {activeLiving.verseNumber}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <div
                  className="inline-flex items-center p-0.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface)]/90"
                  role="group"
                  aria-label="Living Shloka translation language"
                >
                  <button
                    type="button"
                    onClick={() => setShlokaLang('hindi')}
                    className={`min-h-[34px] px-3 rounded-md text-xs font-sans-ui font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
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
                    className={`min-h-[34px] px-3 rounded-md text-xs font-sans-ui font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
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
                    className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface)]/80 text-[var(--gold)] hover:text-[var(--ink-primary)] transition-colors cursor-pointer"
                    aria-label="Next Living Shloka"
                    title="Next Living Shloka"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            <div
              className="opacity-75"
              style={{ '--pb-ornament': 'var(--gold)', '--pb-ink-title': 'var(--gold-bright)' } as React.CSSProperties}
            >
              <OmCircleSeal />
            </div>

            <div className="space-y-3 text-center max-w-2xl mx-auto py-1">
              <p className="font-devanagari text-xl sm:text-2xl font-medium text-[var(--ink-primary)] leading-[1.85] whitespace-pre-line">
                {activeLiving.readableSanskrit}
              </p>
              <p className="font-serif-editorial italic text-sm sm:text-base text-[var(--gold)] leading-relaxed">
                {activeLiving.transliteration}
              </p>
            </div>

            <div className="opacity-65" style={{ '--pb-ornament': 'var(--gold)' } as React.CSSProperties}>
              <LotusScrollDivider wide />
            </div>

            <div className="space-y-4 max-w-2xl mx-auto text-center">
              {shlokaLang === 'hindi' ? (
                <p className="font-devanagari text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed">
                  {activeLiving.hindi}
                </p>
              ) : (
                <p className="font-serif-editorial text-base sm:text-lg text-[var(--ink-secondary)] leading-relaxed">
                  {activeLiving.english}
                </p>
              )}

              <div className="flex flex-wrap items-center justify-center sm:justify-between gap-3 pt-2 border-t border-[var(--border-subtle)]">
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
                  className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2 rounded-full bg-[var(--gold)] text-[var(--gold-ink)] text-xs font-sans-ui font-semibold whitespace-nowrap shrink-0 hover:opacity-92 transition cursor-pointer"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  Open in Book Reader
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Illustrated Parampara Gateway Cards (Strict Single-Ownership Counts) */}
      <section className="space-y-4">
        <div className="flex items-end justify-between gap-3">
          <div>
            <p className="text-xs font-devanagari text-[var(--gold)]">
              {isShakti
                ? 'षट्-शाक्त परम्परा · Śākta Sanctuaries'
                : 'अष्ट-परम्परा द्वार · Parampara Sanctuaries'}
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

        <div className="flex gap-3.5 overflow-x-auto pb-2 snap-x no-scrollbar scroll-px-1">
          {isShakti
            ? SHAKTI_REALMS.map((realm) => {
                const uniqueCount = getPrimaryShaktiCatalogByRealm(realm.id).length;
                const scene = SHAKTI_REALM_SCENE_ART[realm.id];
                return (
                  <button
                    key={realm.id}
                    type="button"
                    onClick={() => onNavigate('mahakosh', { realmId: realm.id })}
                    className="group snap-start shrink-0 w-[248px] sm:w-[274px] h-[238px] relative text-left rounded-2xl overflow-hidden border border-[#E6C27A]/42 bg-[#140912] text-[#F8EDE6] shadow-[0_12px_28px_rgba(4,6,14,0.34)] hover:border-[#E0533C] transition-colors cursor-pointer"
                  >
                    <img
                      src={scene.src}
                      alt={scene.alt}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="absolute inset-0 w-full h-full object-cover object-center opacity-82 transition-transform duration-500 group-hover:scale-105"
                    />
                    <div
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          'linear-gradient(180deg, rgba(20,9,18,0.22) 0%, rgba(20,9,18,0.58) 46%, rgba(20,9,18,0.96) 100%)',
                      }}
                    />

                    <div className="relative z-10 h-full p-4 flex flex-col justify-between">
                      <div className="flex items-center justify-between text-[11px] font-sans-ui">
                        <span className="text-[#E6C27A] font-medium">{scene.atmosphere}</span>
                        <span className="text-[#FCEAC6] font-semibold tabular-nums">
                          {uniqueCount} {uniqueCount === 1 ? 'Granth' : 'Granths'}
                        </span>
                      </div>

                      <div className="space-y-1.5">
                        <div>
                          <h3 className="text-base sm:text-lg font-display font-semibold text-[#FCEAC6] leading-snug">
                            {realm.title}
                          </h3>
                          <p className="font-devanagari text-xs text-[#E0533C]">{realm.sanskrit}</p>
                        </div>
                        <p className="text-xs font-sans-ui text-[#D8C7C0] leading-relaxed line-clamp-2">
                          {realm.summaryEn}
                        </p>
                        <div className="pt-2 border-t border-white/15 flex items-center justify-between text-[11px] font-sans-ui">
                          <span className="text-[#C89BA6] truncate">{realm.region}</span>
                          <span className="text-[#E6C27A] font-medium shrink-0">Enter →</span>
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
                    onClick={() => onNavigate('mahakosh', { realmId: realm.id })}
                    className="group snap-start shrink-0 w-[248px] sm:w-[274px] h-[238px] relative text-left rounded-2xl overflow-hidden border border-[#C9A255]/42 bg-[#0B0D14] text-[#F4EDE0] shadow-[0_12px_28px_rgba(4,6,14,0.34)] hover:border-[#D9822B] transition-colors cursor-pointer"
                  >
                    <img
                      src={scene.src}
                      alt={scene.alt}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="absolute inset-0 w-full h-full object-cover object-center opacity-82 transition-transform duration-500 group-hover:scale-105"
                    />
                    <div
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          'linear-gradient(180deg, rgba(11,13,20,0.22) 0%, rgba(11,13,20,0.58) 46%, rgba(11,13,20,0.96) 100%)',
                      }}
                    />

                    <div className="relative z-10 h-full p-4 flex flex-col justify-between">
                      <div className="flex items-center justify-between text-[11px] font-sans-ui">
                        <span className="text-[#E5C784] font-medium">{scene.atmosphere}</span>
                        <span className="text-[#F7E8C6] font-semibold tabular-nums">
                          {uniqueCount} {uniqueCount === 1 ? 'Granth' : 'Granths'}
                        </span>
                      </div>

                      <div className="space-y-1.5">
                        <div>
                          <h3 className="text-base sm:text-lg font-display font-semibold text-[#F7E8C6] leading-snug">
                            {realm.title}
                          </h3>
                          <p className="font-devanagari text-xs text-[#D9822B]">{realm.sanskrit}</p>
                        </div>
                        <p className="text-xs font-sans-ui text-[#CEC5B4] leading-relaxed line-clamp-2">
                          {realm.summaryEn}
                        </p>
                        <div className="pt-2 border-t border-white/15 flex items-center justify-between text-[11px] font-sans-ui">
                          <span className="text-[#A6B0BE] truncate">{realm.region}</span>
                          <span className="text-[#E5C784] font-medium shrink-0">Enter →</span>
                        </div>
                      </div>
                    </div>
                  </button>
                );
              })}
        </div>
      </section>

      <CelestialDivider label="स्वाध्याय क्रम · Continue Study" />

      {/* Engraved Mini-Folio Reading Strip (Strictly Scoped to Active Universe) */}
      <section className="space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-lg sm:text-xl font-display font-semibold text-[var(--ink-primary)]">
            {continueList.isResuming ? 'Continue Reading' : 'Begin Sacred Study'}
          </h2>
          <span className="text-xs font-sans-ui text-[var(--ink-muted)] tabular-nums">
            {corpus.length} {isShakti ? 'Shakti' : 'Shiv'} Granths
          </span>
        </div>

        <div className="flex gap-3.5 overflow-x-auto pb-2 snap-x no-scrollbar scroll-px-1">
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
                className="group snap-start shrink-0 w-[256px] sm:w-[280px] text-left matrix-panel rounded-2xl p-3.5 flex items-center gap-3.5 hover:border-[var(--saffron)] transition-colors cursor-pointer"
              >
                <div
                  style={{
                    background: coverBg,
                    borderColor: isLight ? themeSpec.borderLight : themeSpec.borderDark,
                  }}
                  className="grantha-folio-cover shrink-0 w-[64px] h-[88px] flex items-center justify-center p-1.5 pl-2.5 overflow-hidden"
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

                <div className="flex-1 min-w-0 flex flex-col justify-between self-stretch py-0.5">
                  <div className="space-y-0.5">
                    <div className="flex items-center justify-between gap-2 text-[10.5px] font-sans-ui">
                      <span style={{ color: accent }} className="font-medium truncate">
                        {themeSpec.shortLabel}
                      </span>
                      <span className="text-[var(--saffron)] font-semibold tabular-nums shrink-0">
                        {hasSaved ? `${pct}%` : `${total}v`}
                      </span>
                    </div>
                    <p className="font-devanagari text-sm font-semibold text-[var(--ink-primary)] truncate leading-snug">
                      {book.displaySanskritTitle}
                    </p>
                    <h3 className="text-xs font-display font-medium text-[var(--ink-secondary)] truncate">
                      {book.title}
                    </h3>
                  </div>

                  <div className="space-y-1.5">
                    <div className="w-full h-1 rounded-full bg-[var(--border-subtle)] overflow-hidden">
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${hasSaved ? Math.max(12, pct) : 0}%`,
                          backgroundColor: 'var(--saffron)',
                        }}
                      />
                    </div>
                    <div className="flex items-center justify-between text-[10.5px] font-sans-ui text-[var(--ink-muted)]">
                      <span>
                        {hasSaved
                          ? `Verse ${Math.min(idx, total - 1) + 1} of ${total}`
                          : 'Open Folio'}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 text-[var(--gold)] transition-transform group-hover:translate-x-0.5" />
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
