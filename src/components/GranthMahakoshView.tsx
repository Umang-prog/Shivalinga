import { Suspense, lazy, memo, useCallback, useEffect, useMemo, useState } from 'react';
import { BookOpen, ChevronDown, ChevronUp, ScrollText, Search, X } from 'lucide-react';
import {
  type GranthaCatalogEntry,
  LEGACY_ARCHIVE_TO_GRANTHA_ID,
  SHAKTI_CATALOG,
  SHIVA_CATALOG,
  getPrimaryShaktiCatalogByRealm,
  getPrimaryShivaCatalogByRealm,
} from '../data/sanctumCatalog';
import {
  type LoadedShivaWitnesses,
  type ShaktiArchivalFolio,
  getCachedGrantha,
  getCachedShaktiArchivalFolios,
  getCachedShivaWitnesses,
  loadGranthaById,
  loadShaktiArchivalFolios,
  loadShivaWitnesses,
  prefetchGranthaById,
} from '../data/corpusLoader';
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
import { ErrorBoundary } from './ErrorBoundary';
import {
  type Grantha,
  type ManuscriptWitness,
  type ShaktiRealmId,
  type ShaivaRealmId,
  type UserPreferences,
} from '../types/shiva';
import { resonanceControl } from '../three/resonanceState';

const BookPageReader = lazy(() =>
  import('./BookPageReader').then((m) => ({ default: m.BookPageReader }))
);
const ManuscriptWitnessDetailView = lazy(() =>
  import('./ManuscriptWitnessDetailView').then((m) => ({
    default: m.ManuscriptWitnessDetailView,
  }))
);

function ReaderFallback() {
  return (
    <div
      className="max-w-4xl mx-auto px-4 sm:px-6 pt-8 pb-28 space-y-4 animate-pulse"
      aria-busy="true"
      aria-label="Opening folio"
    >
      <div className="h-8 w-44 rounded-lg bg-[var(--surface-elevated)] opacity-60" />
      <div className="h-[480px] w-full rounded-[24px] bg-[var(--surface-elevated)] opacity-45" />
    </div>
  );
}

interface GranthMahakoshViewProps {
  universe: 'shiva' | 'shakti';
  initialRealmId?: string;
  initialGranthaId?: string;
  initialArchiveRecordId?: string;
  initialTab?: 'shelves' | 'archival';
  onTabChange?: (tab: 'shelves' | 'archival') => void;
  onRealmChange?: (realmId: string) => void;
  bookmarks: string[];
  onToggleBookmark: (verseId: string) => void;
  readingProgress: Record<string, number>;
  onUpdateProgress: (granthaId: string, verseIdx: number) => void;
  onAddNote: (title: string, body: string, relatedRef?: string) => void;
  preferences: UserPreferences;
  onUpdatePreferences: (patch: Partial<UserPreferences>) => void;
  onOpenGlobalSearch: () => void;
}

function getGranthaStatus(g: GranthaCatalogEntry): {
  label: string;
  tone: 'complete' | 'partial' | 'pending';
} {
  if (g.verseCount === 0) {
    return { label: 'Pending Import / Bibliographic Only', tone: 'pending' };
  }
  if (g.fullTextStatus === 'Complete and Source Verified') {
    return { label: 'Complete', tone: 'complete' };
  }
  return { label: 'Partial', tone: 'partial' };
}

const FolioCornerOrnament = memo(function FolioCornerOrnament({ color }: { color: string }) {
  return (
    <svg
      viewBox="0 0 240 340"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-0 w-full h-full"
      aria-hidden="true"
    >
      <rect
        x="20"
        y="10"
        width="210"
        height="320"
        rx="4"
        fill="none"
        stroke={color}
        strokeOpacity="0.30"
        strokeWidth="0.9"
      />
      <rect
        x="24"
        y="14"
        width="202"
        height="312"
        rx="2"
        fill="none"
        stroke={color}
        strokeOpacity="0.16"
        strokeWidth="0.6"
      />
      <g stroke={color} strokeOpacity="0.72" strokeWidth="1.25" fill="none">
        <path d="M 20 26 L 20 10 L 36 10" />
        <path d="M 214 10 L 230 10 L 230 26" />
        <path d="M 20 314 L 20 330 L 36 330" />
        <path d="M 214 330 L 230 330 L 230 314" />
      </g>
    </svg>
  );
});

interface GranthaFolioCardProps {
  book: GranthaCatalogEntry;
  savedIdx: number | undefined;
  isLight: boolean;
  activeRealmAccentHex: string;
  onOpen: (id: string) => void;
  onPrefetch: (id: string) => void;
}

const GranthaFolioCard = memo(function GranthaFolioCard({
  book,
  savedIdx,
  isLight,
  activeRealmAccentHex,
  onOpen,
  onPrefetch,
}: GranthaFolioCardProps) {
  const total = book.verseCount;
  const hasProgress = typeof savedIdx === 'number' && total > 0;
  const pct = hasProgress ? Math.round(((Math.min(savedIdx, total - 1) + 1) / total) * 100) : 0;
  const realmKey = book.primaryRealmId ?? book.realmId;
  const themeSpec = getParamparaTheme(realmKey);
  const accent = isLight ? themeSpec.accentHexLight : themeSpec.accentHex;
  const borderCol = isLight ? themeSpec.borderLight : themeSpec.borderDark;
  const coverBg = isLight ? themeSpec.coverBgLight : themeSpec.coverBgDark;
  const status = getGranthaStatus(book);
  const engravingUrl = getGranthaEngraving(book, isLight);
  const displaySanskritTitle = book.displaySanskritTitle;
  const secondaryRealms = book.secondaryRealmIds;

  return (
    <button
      type="button"
      onClick={() => onOpen(book.id)}
      onPointerEnter={() => onPrefetch(book.id)}
      onFocus={() => onPrefetch(book.id)}
      style={
        {
          background: coverBg,
          '--folio-accent': accent,
          '--folio-accent-border': borderCol,
        } as React.CSSProperties
      }
      className="grantha-folio-cover group text-left p-3.5 pl-5 sm:p-5 sm:pl-7 min-h-[292px] sm:min-h-[328px] flex flex-col justify-between cursor-pointer overflow-hidden"
    >
      <span
        className="pointer-events-none absolute top-0 bottom-0 left-[11px] sm:left-[14px] w-[1px] opacity-35"
        style={{ backgroundColor: accent }}
        aria-hidden="true"
      />
      <FolioCornerOrnament color={accent} />

      {/* Unboxed Folio Metadata Line */}
      <div className="relative flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5 pt-0.5 text-[10px] font-sans-ui min-w-0">
        <span className="font-semibold tracking-[0.06em] truncate min-w-0" style={{ color: accent }}>
          {book.category}
        </span>
        <span
          className={`shrink-0 font-medium leading-tight ${
            status.tone === 'complete'
              ? 'text-[var(--gold-bright)]'
              : status.tone === 'pending'
                ? 'text-[var(--saffron)]'
                : 'text-[var(--ink-muted)]'
          }`}
        >
          {status.tone === 'pending' ? 'Pending' : status.label}
        </span>
      </div>

      {/* Engraving + Title */}
      <div className="relative flex-1 flex flex-col items-center justify-center py-2 text-center gap-2">
        <div className="w-[88px] h-[72px] sm:w-[116px] sm:h-[92px] flex items-center justify-center">
          <img
            src={engravingUrl}
            alt={`${book.title} sacred engraving`}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            className={`w-full h-full object-contain pointer-events-none select-none transition-transform duration-300 group-hover:scale-[1.06] ${
              isLight ? 'mix-blend-multiply opacity-85' : 'mix-blend-screen opacity-88'
            }`}
          />
        </div>

        <div className="w-full min-w-0 space-y-1.5 px-1 pt-0.5">
          <p className="font-devanagari text-[15px] sm:text-[18px] font-semibold text-[var(--ink-primary)] leading-[1.45] line-clamp-2 break-words [overflow-wrap:anywhere]">
            {displaySanskritTitle}
          </p>
          <h3 className="text-[11.5px] sm:text-xs font-display font-medium text-[var(--ink-secondary)] group-hover:text-[var(--ink-primary)] leading-snug line-clamp-2 break-words transition-colors">
            {book.title}
          </h3>
          {status.tone === 'pending' && (
            <p className="text-[9.5px] font-sans-ui text-[var(--saffron)] leading-snug pt-0.5 break-words">
              Pending Import / Bibliographic Only
            </p>
          )}
        </div>
      </div>

      {/* Bottom Spine Footnote + Progress */}
      <div className="relative space-y-2 pt-1.5">
        {secondaryRealms.length > 0 && (
          <p className="text-[9.5px] font-sans-ui text-[var(--ink-muted)] truncate text-center">
            Also in: {secondaryRealms.map((id) => getParamparaTheme(id).shortLabel).join(' · ')}
          </p>
        )}

        <div className="w-full h-1 rounded-full bg-[var(--border-subtle)] overflow-hidden">
          <div
            className="h-full rounded-full"
            style={{
              width: `${pct > 0 ? Math.max(12, pct) : 0}%`,
              backgroundColor: activeRealmAccentHex,
            }}
          />
        </div>

        <div className="flex items-center justify-between text-[11px] font-sans-ui">
          <span className="inline-flex items-center gap-1 font-medium tabular-nums" style={{ color: accent }}>
            <BookOpen className="w-3 h-3" />
            {total === 0 ? 'Bibliographic' : pct > 0 ? `Continue ${pct}%` : `${total} Verses`}
          </span>
          <span className="text-[var(--ink-muted)] group-hover:text-[var(--ink-primary)]">→</span>
        </div>
      </div>
    </button>
  );
});

export function GranthMahakoshView({
  universe,
  initialRealmId,
  initialGranthaId,
  initialArchiveRecordId,
  initialTab,
  onTabChange,
  onRealmChange,
  bookmarks,
  onToggleBookmark,
  readingProgress,
  onUpdateProgress,
  preferences,
  onUpdatePreferences,
  onOpenGlobalSearch,
}: GranthMahakoshViewProps) {
  const isShakti = universe === 'shakti';
  const realms = isShakti ? SHAKTI_REALMS : SHAIVA_REALMS;
  const defaultRealmId = realms[0].id;
  const catalogCount = isShakti ? SHAKTI_CATALOG.length : SHIVA_CATALOG.length;

  const [shivaWitnessData, setShivaWitnessData] = useState<LoadedShivaWitnesses | null>(() =>
    getCachedShivaWitnesses()
  );
  const [shaktiFolioList, setShaktiFolioList] = useState<ShaktiArchivalFolio[] | null>(() =>
    getCachedShaktiArchivalFolios()
  );

  const [mahakoshTab, setMahakoshTab] = useState<'shelves' | 'archival'>(() => {
    if (!isShakti && initialArchiveRecordId && !LEGACY_ARCHIVE_TO_GRANTHA_ID[initialArchiveRecordId]) {
      return 'archival';
    }
    return initialTab ?? 'shelves';
  });

  const [selectedRealm, setSelectedRealm] = useState<string>(() =>
    initialRealmId && realms.some((r) => r.id === initialRealmId) ? initialRealmId : defaultRealmId
  );

  const [shelfSearch, setShelfSearch] = useState('');
  const [selectedWitness, setSelectedWitness] = useState<ManuscriptWitness | null>(() => {
    if (isShakti || !initialArchiveRecordId || !shivaWitnessData) return null;
    if (LEGACY_ARCHIVE_TO_GRANTHA_ID[initialArchiveRecordId]) return null;
    return shivaWitnessData.manuscriptWitnesses.find((w) => w.id === initialArchiveRecordId) ?? null;
  });

  const resolveInitialId = useCallback(
    (rawId?: string, archiveId?: string): string | null => {
      if (rawId) {
        return !isShakti ? LEGACY_ARCHIVE_TO_GRANTHA_ID[rawId] ?? rawId : rawId;
      }
      if (!isShakti && archiveId && LEGACY_ARCHIVE_TO_GRANTHA_ID[archiveId]) {
        return LEGACY_ARCHIVE_TO_GRANTHA_ID[archiveId];
      }
      return null;
    },
    [isShakti]
  );

  const [readerGranthaId, setReaderGranthaId] = useState<string | null>(() =>
    resolveInitialId(initialGranthaId, initialArchiveRecordId)
  );
  const [activeGrantha, setActiveGrantha] = useState<Grantha | null>(() => {
    const initId = resolveInitialId(initialGranthaId, initialArchiveRecordId);
    return initId ? getCachedGrantha(universe, initId) : null;
  });

  const [awaitingOpen, setAwaitingOpen] = useState(false);

  const isLight = preferences.readingTheme === 'bhojpatra';

  // Ensure active realm stays scoped when universe / initial props change
  useEffect(() => {
    const validRealm =
      initialRealmId && realms.some((r) => r.id === initialRealmId)
        ? initialRealmId
        : realms[0].id;
    setSelectedRealm(validRealm);
    setShelfSearch('');
    setSelectedWitness(null);
    const nextInit = resolveInitialId(initialGranthaId, initialArchiveRecordId);
    setReaderGranthaId(nextInit);
    setActiveGrantha(nextInit ? getCachedGrantha(universe, nextInit) : null);
    setMahakoshTab(initialTab ?? 'shelves');
  }, [universe, realms, initialRealmId, initialTab, initialGranthaId, initialArchiveRecordId, resolveInitialId]);

  useEffect(() => {
    if (initialRealmId && realms.some((r) => r.id === initialRealmId)) {
      setSelectedRealm(initialRealmId);
      setMahakoshTab('shelves');
    }
  }, [initialRealmId, realms]);

  // Lazy load archival witnesses ONLY when Archival Folios tab or deep-link witness record is needed
  const needsArchivalWitnesses =
    mahakoshTab === 'archival' ||
    (!isShakti && Boolean(initialArchiveRecordId) && !LEGACY_ARCHIVE_TO_GRANTHA_ID[initialArchiveRecordId!]);

  useEffect(() => {
    if (!needsArchivalWitnesses) return;
    let cancelled = false;
    if (isShakti) {
      if (!shaktiFolioList) {
        void loadShaktiArchivalFolios().then((loaded) => {
          if (!cancelled) setShaktiFolioList(loaded);
        });
      }
    } else if (!shivaWitnessData) {
      void loadShivaWitnesses().then((loaded) => {
        if (!cancelled) setShivaWitnessData(loaded);
      });
    }
    return () => {
      cancelled = true;
    };
  }, [needsArchivalWitnesses, isShakti, shaktiFolioList, shivaWitnessData]);

  useEffect(() => {
    if (!isShakti && initialArchiveRecordId) {
      const migratedId = LEGACY_ARCHIVE_TO_GRANTHA_ID[initialArchiveRecordId];
      if (migratedId) {
        setReaderGranthaId(migratedId);
        setSelectedWitness(null);
      } else if (shivaWitnessData) {
        const witness =
          shivaWitnessData.manuscriptWitnesses.find((w) => w.id === initialArchiveRecordId) ?? null;
        setSelectedWitness(witness);
        setReaderGranthaId(null);
        setMahakoshTab('archival');
      }
    }
  }, [isShakti, initialArchiveRecordId, shivaWitnessData]);

  // Lazy load ONLY the single requested Grantha chunk when opening in the reader
  useEffect(() => {
    if (!readerGranthaId) {
      setActiveGrantha(null);
      return;
    }
    const cached = getCachedGrantha(universe, readerGranthaId);
    if (cached) {
      setActiveGrantha(cached);
      return;
    }
    let cancelled = false;
    setActiveGrantha(null);
    void loadGranthaById(universe, readerGranthaId).then((loaded) => {
      if (!cancelled) {
        if (loaded) {
          setActiveGrantha(loaded);
        } else {
          setReaderGranthaId(null);
        }
      }
    });
    return () => {
      cancelled = true;
    };
  }, [universe, readerGranthaId]);

  const activeRealmObj = useMemo(
    () => realms.find((r) => r.id === selectedRealm) ?? realms[0],
    [realms, selectedRealm]
  );

  const activeRealmScene = isShakti
    ? SHAKTI_REALM_SCENE_ART[activeRealmObj.id as ShaktiRealmId] ?? SHAKTI_REALM_SCENE_ART['sri-vidya']
    : REALM_SCENE_ART[activeRealmObj.id as ShaivaRealmId] ?? REALM_SCENE_ART['kashmir-shaivism'];

  const activeRealmSpec = getParamparaTheme(activeRealmObj.id);

  // Instant shelf filtering backed directly by lightweight catalog entries (zero verse payload in memory)
  const shelfBooks = useMemo(() => {
    const primaryList = isShakti
      ? getPrimaryShaktiCatalogByRealm(activeRealmObj.id as ShaktiRealmId)
      : getPrimaryShivaCatalogByRealm(activeRealmObj.id as ShaivaRealmId);
    const q = shelfSearch.trim().toLowerCase();
    if (!q) return primaryList;
    return primaryList.filter(
      (g) =>
        g.title.toLowerCase().includes(q) ||
        g.sanskritTitle.includes(q) ||
        g.displaySanskritTitle.includes(q) ||
        g.category.toLowerCase().includes(q) ||
        (g.author?.toLowerCase().includes(q) ?? false)
    );
  }, [isShakti, activeRealmObj.id, shelfSearch]);

  const openBook = useCallback(
    (granthaId: string) => {
      const resolvedId = !isShakti ? LEGACY_ARCHIVE_TO_GRANTHA_ID[granthaId] ?? granthaId : granthaId;
      setReaderGranthaId(resolvedId);
      setSelectedWitness(null);
    },
    [isShakti]
  );

  const handlePrefetchBook = useCallback(
    (granthaId: string) => {
      prefetchGranthaById(universe, granthaId);
    },
    [universe]
  );

  const handleSelectTab = useCallback(
    (next: 'shelves' | 'archival') => {
      setMahakoshTab(next);
      onTabChange?.(next);
    },
    [onTabChange]
  );

  const handleSelectRealm = useCallback(
    (realmId: string) => {
      setSelectedRealm(realmId);
      setShelfSearch('');
      resonanceControl.pulseNode({ universe, parampara: realmId, intensity: 1.0 });
      onRealmChange?.(realmId);
    },
    [onRealmChange, universe]
  );

  if (!isShakti && selectedWitness) {
    return (
      <ErrorBoundary label="Manuscript Witness" resetKey={selectedWitness.id}>
        <Suspense fallback={<ReaderFallback />}>
          <ManuscriptWitnessDetailView
            witness={selectedWitness}
            onBack={() => setSelectedWitness(null)}
            onOpenGrantha={(id) => openBook(id)}
            onOpenTradition={(realmId) => {
              setSelectedWitness(null);
              handleSelectTab('shelves');
              handleSelectRealm(realmId);
            }}
          />
        </Suspense>
      </ErrorBoundary>
    );
  }

  if (readerGranthaId) {
    if (!activeGrantha) {
      return <ReaderFallback />;
    }
    return (
      <ErrorBoundary label="Book Reader" resetKey={activeGrantha.id}>
        <Suspense fallback={<ReaderFallback />}>
          <BookPageReader
            grantha={activeGrantha}
            bookmarks={bookmarks}
            onToggleBookmark={onToggleBookmark}
            initialProgressVerseIdx={readingProgress[activeGrantha.id]}
            onUpdateProgress={onUpdateProgress}
            preferences={preferences}
            onUpdatePreferences={onUpdatePreferences}
            onClose={() => {
              setReaderGranthaId(null);
              setActiveGrantha(null);
            }}
          />
        </Suspense>
      </ErrorBoundary>
    );
  }

  const shaktiFolios: ShaktiArchivalFolio[] = shaktiFolioList ?? [];
  const shivaWitnesses = shivaWitnessData?.manuscriptWitnesses ?? [];
  const awaitingWitnesses = shivaWitnessData?.awaitingWitnesses ?? [];
  const archivalReady = isShakti ? Boolean(shaktiFolioList) : Boolean(shivaWitnessData);
  const archivalCount = isShakti ? shaktiFolios.length || 3 : shivaWitnesses.length || 7;

  return (
    <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-3 sm:pt-5 pb-[calc(6.25rem+env(safe-area-inset-bottom,0px))] space-y-6">
      {/* Compact Library Masthead + Sub-Tab Switcher */}
      <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-0.5">
          <p className="text-xs font-devanagari text-[var(--gold)]">
            {isShakti
              ? 'शाक्त ग्रन्थ महाकोश · Sacred Śākta Archive'
              : 'ग्रन्थ महाकोश · Sacred Śaiva Archive'}
          </p>
          <h1 className="text-2xl sm:text-3xl font-display font-semibold text-gold-sculpted leading-tight">
            {isShakti ? 'Shakti Mahakosh' : 'Granth Mahakosh'}
          </h1>
          <p className="text-xs font-sans-ui text-[var(--ink-muted)] tabular-nums">
            {catalogCount} unique {isShakti ? 'Shakti' : 'Shiv'} Granths · {realms.length} Parampara sanctuaries
          </p>
        </div>

        <div
          className="inline-flex items-center p-1 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface)] self-start sm:self-end max-w-full"
          role="tablist"
          aria-label="Mahakosh library sections"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mahakoshTab === 'shelves'}
            onClick={() => handleSelectTab('shelves')}
            className={`min-h-[38px] px-3 sm:px-3.5 rounded-lg text-xs font-sans-ui font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              mahakoshTab === 'shelves'
                ? 'bg-[var(--saffron)] text-[var(--saffron-ink)] font-semibold'
                : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
            }`}
          >
            Parampara Shelves ({catalogCount})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mahakoshTab === 'archival'}
            onClick={() => handleSelectTab('archival')}
            className={`min-h-[38px] px-3 sm:px-3.5 rounded-lg text-xs font-sans-ui font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              mahakoshTab === 'archival'
                ? 'bg-[var(--saffron)] text-[var(--saffron-ink)] font-semibold'
                : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
            }`}
          >
            Archival Folios ({archivalCount})
          </button>
        </div>
      </header>

      {mahakoshTab === 'shelves' ? (
        <div className="space-y-6">
          {/* Illustrated Parampara Shelf Switcher Cards (Zero Right-Edge Clipping) */}
          <div className="flex gap-2.5 overflow-x-auto no-scrollbar pb-1 snap-x scroll-px-1">
            {realms.map((r) => {
              const count = isShakti
                ? getPrimaryShaktiCatalogByRealm(r.id as ShaktiRealmId).length
                : getPrimaryShivaCatalogByRealm(r.id as ShaivaRealmId).length;
              const active = activeRealmObj.id === r.id;
              const scene = isShakti
                ? SHAKTI_REALM_SCENE_ART[r.id as ShaktiRealmId]
                : REALM_SCENE_ART[r.id as ShaivaRealmId];
              return (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => handleSelectRealm(r.id)}
                  className={`relative snap-start shrink-0 w-[144px] sm:w-[162px] h-[68px] rounded-2xl overflow-hidden text-left border transition-all cursor-pointer ${
                    isShakti ? 'bg-[#140912]' : 'bg-[#0B0D14]'
                  } ${
                    active
                      ? isShakti
                        ? 'border-[#E0533C] ring-1 ring-[#E0533C]/55'
                        : 'border-[#D9822B] ring-1 ring-[#D9822B]/55'
                      : 'border-[var(--border-subtle)] hover:border-[var(--gold)] opacity-82 hover:opacity-100'
                  }`}
                >
                  <img
                    src={scene.src}
                    alt={scene.alt}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 w-full h-full object-cover object-center"
                  />
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background: isShakti
                        ? active
                          ? 'linear-gradient(180deg, rgba(20,9,18,0.34) 0%, rgba(20,9,18,0.88) 100%)'
                          : 'linear-gradient(180deg, rgba(20,9,18,0.52) 0%, rgba(20,9,18,0.92) 100%)'
                        : active
                          ? 'linear-gradient(180deg, rgba(11,13,20,0.34) 0%, rgba(11,13,20,0.88) 100%)'
                          : 'linear-gradient(180deg, rgba(11,13,20,0.52) 0%, rgba(11,13,20,0.92) 100%)',
                    }}
                  />
                  <div className="relative z-10 h-full px-3 py-2 flex flex-col justify-end">
                    <p
                      className={`text-[11.5px] font-display font-semibold truncate leading-tight ${
                        active ? 'text-[#FCEAC6]' : 'text-[#E8DFCE]'
                      }`}
                    >
                      {r.title}
                    </p>
                    <p
                      className={`text-[10px] font-sans-ui tabular-nums ${
                        active
                          ? isShakti
                            ? 'text-[#E0533C] font-semibold'
                            : 'text-[#D9822B] font-semibold'
                          : 'text-[#B8AF9E]'
                      }`}
                    >
                      {count} {count === 1 ? 'Granth' : 'Granths'}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Immersive Living Sanctuary Banner for Active Parampara Shelf */}
          <section
            aria-label={`${activeRealmObj.title} sanctuary`}
            className={`relative rounded-[24px] overflow-hidden border shadow-[0_14px_38px_rgba(4,6,14,0.38)] ${
              isShakti
                ? 'border-[#E6C27A]/45 bg-[#140912] text-[#F8EDE6]'
                : 'border-[#C9A255]/45 bg-[#0B0D14] text-[#F4EDE0]'
            }`}
          >
            <img
              src={activeRealmScene.src}
              alt={activeRealmScene.alt}
              decoding="async"
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover object-center opacity-82"
            />
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background: isShakti
                  ? 'linear-gradient(90deg, rgba(20,9,18,0.94) 0%, rgba(20,9,18,0.78) 56%, rgba(20,9,18,0.38) 100%)'
                  : 'linear-gradient(90deg, rgba(11,13,20,0.94) 0%, rgba(11,13,20,0.78) 56%, rgba(11,13,20,0.38) 100%)',
              }}
            />

            <div className="relative z-10 p-5 sm:p-7 flex flex-col lg:flex-row lg:items-end justify-between gap-5 min-h-[168px]">
              <div className="space-y-1.5 max-w-2xl">
                <p className="text-xs font-sans-ui text-[#E6C27A] tracking-wide">
                  {activeRealmScene.atmosphere} · {activeRealmObj.region} · {activeRealmObj.era}
                </p>
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
                  <h2 className="text-xl sm:text-3xl font-display font-semibold text-[#FCEAC6]">
                    {activeRealmObj.title}
                  </h2>
                  <span
                    className={`font-devanagari text-sm sm:text-base ${
                      isShakti ? 'text-[#E0533C]' : 'text-[#D9822B]'
                    }`}
                  >
                    {activeRealmObj.sanskrit}
                  </span>
                </div>
                <p className="text-xs sm:text-sm font-sans-ui text-[#D8C7C0] leading-relaxed">
                  {activeRealmObj.summaryEn}
                </p>
              </div>

              {/* Local Shelf Filter & Universe Search */}
              <div className="flex items-center gap-2 shrink-0 w-full sm:w-auto">
                <div
                  className={`flex-1 sm:flex-none rounded-xl px-3.5 py-2 flex items-center gap-2 min-h-[42px] sm:w-52 border ${
                    isShakti
                      ? 'bg-[#1E0E1B]/88 border-[#E6C27A]/40'
                      : 'bg-[#121520]/88 border-[#C9A255]/40'
                  }`}
                >
                  <Search className="w-3.5 h-3.5 text-[#E6C27A] shrink-0" />
                  <input
                    type="text"
                    value={shelfSearch}
                    onChange={(e) => setShelfSearch(e.target.value)}
                    placeholder="Filter this shelf..."
                    className="flex-1 bg-transparent text-xs font-sans-ui text-[#F4EDE0] placeholder:text-[#A09788] focus:outline-none min-w-0"
                  />
                  {shelfSearch && (
                    <button
                      type="button"
                      onClick={() => setShelfSearch('')}
                      className="text-[#CEC5B4] hover:text-white cursor-pointer"
                      aria-label="Clear shelf filter"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                <button
                  type="button"
                  onClick={onOpenGlobalSearch}
                  className={`min-h-[42px] px-4 rounded-xl border text-xs font-sans-ui font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                    isShakti
                      ? 'border-[#E6C27A]/55 bg-[#1E0E1B]/88 text-[#E6C27A] hover:border-[#E0533C] hover:text-white'
                      : 'border-[#C9A255]/55 bg-[#121520]/88 text-[#E5C784] hover:border-[#D9822B] hover:text-white'
                  }`}
                >
                  Search {catalogCount}
                </button>
              </div>
            </div>
          </section>

          {/* Vertical Engraved Folio Covers */}
          {shelfBooks.length === 0 ? (
            <div className="matrix-panel-subtle rounded-2xl p-8 text-center space-y-2">
              <p className="text-sm font-sans-ui text-[var(--ink-secondary)]">
                No Granths match “{shelfSearch}” on this shelf.
              </p>
              <button
                type="button"
                onClick={onOpenGlobalSearch}
                className="text-xs font-sans-ui font-medium text-[var(--gold)] hover:underline cursor-pointer"
              >
                Search across all {catalogCount} {isShakti ? 'Shakti' : 'Shiv'} Granths →
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-5">
              {shelfBooks.map((book) => (
                <GranthaFolioCard
                  key={book.id}
                  book={book}
                  savedIdx={readingProgress[book.id]}
                  isLight={isLight}
                  activeRealmAccentHex={activeRealmSpec.accentHex}
                  onOpen={openBook}
                  onPrefetch={handlePrefetchBook}
                />
              ))}
            </div>
          )}
        </div>
      ) : (
        /* Separate Archival Folios Vault Scoped Strictly Per Universe */
        <div className="space-y-6">
          <div
            className={`relative rounded-[22px] overflow-hidden border ${
              isShakti
                ? 'border-[#E6C27A]/40 bg-[#140912] text-[#F8EDE6]'
                : 'border-[#C9A255]/40 bg-[#0B0D14] text-[#F4EDE0]'
            }`}
          >
            <img
              src={
                isShakti
                  ? SHAKTI_WORLD_SCENES.palmManuscript
                  : SHIVA_WORLD_SCENES.palmManuscript
              }
              alt="Ancient palm-leaf manuscript archive illuminated in soft warm light"
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover object-center opacity-55"
            />
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background: isShakti
                  ? 'linear-gradient(90deg, rgba(20,9,18,0.92) 0%, rgba(20,9,18,0.72) 100%)'
                  : 'linear-gradient(90deg, rgba(11,13,20,0.92) 0%, rgba(11,13,20,0.72) 100%)',
              }}
            />
            <div className="relative z-10 p-5 sm:p-6 flex items-start gap-3.5 max-w-2xl">
              <ScrollText className="w-5 h-5 text-[#E6C27A] shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h2 className="text-lg font-display font-semibold text-[#FCEAC6]">
                  {isShakti
                    ? 'Śākta Archival Palm-Leaf Folios'
                    : 'Physical Handwritten Manuscript Witnesses'}
                </h2>
                <p className="text-xs font-sans-ui text-[#D8C7C0] leading-relaxed">
                  {isShakti
                    ? `Independent catalog of Himalayan, Nepalese Newari, and Southern Grantha palm-leaf witnesses separately indexed from the ${catalogCount} Shakti Granths.`
                    : `Institutional palm-leaf, birch-bark, and paper apograph records catalogued separately from the ${catalogCount} primary Shiv Granth volumes.`}
                </p>
              </div>
            </div>
          </div>

          {!archivalReady ? (
            <div className="matrix-panel rounded-2xl p-6 space-y-3 animate-pulse">
              <div className="h-5 w-2/3 rounded bg-[var(--surface-elevated)] opacity-55" />
              <div className="h-5 w-1/2 rounded bg-[var(--surface-elevated)] opacity-40" />
            </div>
          ) : isShakti ? (
            <div className="divide-y divide-[var(--border-subtle)] matrix-panel rounded-2xl px-5">
              {shaktiFolios.map((folio) => (
                <button
                  key={folio.id}
                  type="button"
                  onClick={() => openBook(folio.associatedGranthaId)}
                  className="w-full py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 text-left hover:bg-[var(--gold-soft)] px-2 -mx-2 rounded-lg transition-colors cursor-pointer"
                >
                  <div className="space-y-1 min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                      <h3 className="text-sm font-display font-semibold text-[var(--ink-primary)] break-words">
                        {folio.title}
                      </h3>
                      <span className="text-xs font-sans-ui text-[var(--gold)] break-words">
                        {folio.catalogueNumber}
                      </span>
                    </div>
                    <p className="text-xs font-sans-ui text-[var(--ink-secondary)] leading-relaxed break-words">
                      {folio.associatedGranthaTitle} · {folio.script} · {folio.material} ·{' '}
                      {folio.estimatedDate}
                    </p>
                    <p className="text-[11px] font-sans-ui text-[var(--ink-muted)] leading-snug break-words">
                      {folio.repository} — {folio.summary}
                    </p>
                  </div>
                  <span className="text-xs font-sans-ui shrink-0 text-[var(--saffron)] font-medium">
                    Open Folio →
                  </span>
                </button>
              ))}
            </div>
          ) : (
            <>
              <div className="divide-y divide-[var(--border-subtle)] matrix-panel rounded-2xl px-5">
                {shivaWitnesses.map((w) => (
                  <button
                    key={w.id}
                    type="button"
                    onClick={() => setSelectedWitness(w)}
                    className="w-full py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 text-left hover:bg-[var(--gold-soft)] px-2 -mx-2 rounded-lg transition-colors cursor-pointer"
                  >
                    <div className="space-y-1 min-w-0 flex-1">
                      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                        <h3 className="text-sm font-display font-semibold text-[var(--ink-primary)] break-words">
                          {w.title}
                        </h3>
                        <span className="text-xs font-sans-ui text-[var(--gold)] break-words">
                          {w.catalogueNumber}
                        </span>
                      </div>
                      <p className="text-xs font-sans-ui text-[var(--ink-secondary)] leading-relaxed break-words">
                        {w.associatedGranthaTitle} · {w.script} · {w.material} · {w.estimatedDate}
                      </p>
                      <p className="text-[11px] font-sans-ui text-[var(--ink-muted)] leading-snug break-words">
                        {w.repository}
                      </p>
                    </div>
                    <span className="text-xs font-sans-ui sm:max-w-[220px] sm:text-right leading-snug text-[var(--gold)] font-medium break-words">
                      {w.catalogueStatus} · {w.facsimileStatus} →
                    </span>
                  </button>
                ))}
              </div>

              <section className="matrix-panel-subtle rounded-2xl overflow-hidden">
                <button
                  type="button"
                  onClick={() => setAwaitingOpen((v) => !v)}
                  className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left hover:bg-[var(--gold-soft)] transition-colors cursor-pointer"
                >
                  <div>
                    <h3 className="text-sm font-display font-semibold text-[var(--ink-primary)]">
                      Granths awaiting verified physical manuscript shelfmarks ({awaitingWitnesses.length})
                    </h3>
                    <p className="text-xs font-sans-ui text-[var(--ink-muted)] mt-0.5">
                      Published critical editions verified without an embedded institutional siglum
                    </p>
                  </div>
                  <span className="text-[var(--gold)] shrink-0">
                    {awaitingOpen ? (
                      <ChevronUp className="w-5 h-5" />
                    ) : (
                      <ChevronDown className="w-5 h-5" />
                    )}
                  </span>
                </button>

                {awaitingOpen && (
                  <div className="border-t border-[var(--border-subtle)] px-5 py-3 divide-y divide-[var(--border-subtle)]">
                    {awaitingWitnesses.map((item) => (
                      <div key={item.granthaId} className="py-3 text-xs font-sans-ui space-y-0.5">
                        <button
                          type="button"
                          onClick={() => openBook(item.granthaId)}
                          className="font-semibold text-[var(--gold)] hover:underline cursor-pointer"
                        >
                          {item.granthaTitle} →
                        </button>
                        <p className="text-[11px] text-[var(--ink-muted)] leading-relaxed">
                          {item.note}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            </>
          )}
        </div>
      )}
    </div>
  );
}
