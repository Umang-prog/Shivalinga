import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import { Moon, Search, Sun } from 'lucide-react';
import { sharedAudio } from './audio/sacredAudio';
import {
  NavArchiveIcon,
  NavMahakoshIcon,
  NavSadhanaIcon,
  NavSanctumIcon,
  ShaivaMatrixEmblem,
  StaticCosmicBackdrop,
} from './components/CosmicIcons';
import { CosmicSplash } from './components/CosmicSplash';
import { SanctumView } from './components/SanctumView';
import { ErrorBoundary } from './components/ErrorBoundary';
import type { SangamTabId } from './components/SangamView';
import {
  type AppView,
  type SacredFrequency,
  type SadhanaStats,
  type ShaktiRealmId,
  type ShaivaRealmId,
  type StudyNote,
  type UniverseId,
  type UserPreferences,
} from './types/shiva';

const AstralSearchModal = lazy(() =>
  import('./components/AstralSearchModal').then((m) => ({ default: m.AstralSearchModal }))
);
const GranthMahakoshView = lazy(() =>
  import('./components/GranthMahakoshView').then((m) => ({ default: m.GranthMahakoshView }))
);
const SangamView = lazy(() =>
  import('./components/SangamView').then((m) => ({ default: m.SangamView }))
);
const MeditateView = lazy(() =>
  import('./components/MeditateView').then((m) => ({ default: m.MeditateView }))
);
const MyArchiveView = lazy(() =>
  import('./components/MyArchiveView').then((m) => ({ default: m.MyArchiveView }))
);

function ChamberFallback() {
  return (
    <div
      className="max-w-5xl mx-auto px-4 sm:px-6 pt-8 pb-28 space-y-5 animate-pulse"
      aria-busy="true"
      aria-label="Loading chamber"
    >
      <div className="h-8 w-48 rounded-lg bg-[var(--surface-elevated)] opacity-60" />
      <div className="h-52 w-full rounded-[24px] bg-[var(--surface-elevated)] opacity-45" />
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="h-44 rounded-2xl bg-[var(--surface-elevated)] opacity-35" />
        <div className="h-44 rounded-2xl bg-[var(--surface-elevated)] opacity-35" />
        <div className="h-44 rounded-2xl bg-[var(--surface-elevated)] opacity-35 hidden sm:block" />
        <div className="h-44 rounded-2xl bg-[var(--surface-elevated)] opacity-35 hidden sm:block" />
      </div>
    </div>
  );
}
import {
  type ScopedFilterState,
  type ScopedUniverseArchive,
  createDefaultFilters,
  loadActiveUniverse,
  loadUniverseArchive,
  saveActiveUniverse,
  saveUniverseBookmarks,
  saveUniverseFilters,
  saveUniverseNotes,
  saveUniverseProgress,
  saveUniverseStats,
} from './utils/universeStorage';

const PREFS_STORAGE_KEY = 'shiv_universe_prefs_v1';

const DEFAULT_PREFS: UserPreferences = {
  fontScale: 'normal',
  showTransliteration: true,
  showHindi: true,
  showEnglish: true,
  showCommentary: true,
  showBhashya: true,
  showPadartha: true,
  readingTheme: 'dark',
  defaultLanguage: 'hindi',
  splashDismissed: false,
};

const NAV_ITEMS: { id: AppView; label: string }[] = [
  { id: 'sanctum', label: 'Sanctum' },
  { id: 'mahakosh', label: 'Mahakosh' },
  { id: 'sadhana', label: 'Sadhana' },
  { id: 'archive', label: 'My Archive' },
];

function prefetchChamber(view: AppView, universe: UniverseId): void {
  if (view === 'mahakosh') {
    if (universe === 'sangam') {
      void import('./components/SangamView');
    } else {
      void import('./components/GranthMahakoshView');
    }
  } else if (view === 'sadhana') {
    void import('./components/MeditateView');
  } else if (view === 'archive') {
    void import('./components/MyArchiveView');
  }
}

const UNIVERSE_OPTIONS: {
  id: UniverseId;
  label: string;
  titleAttr: string;
}[] = [
  { id: 'shiva', label: 'Shiv', titleAttr: 'Shiv Universe · 35 Shaiva Granths' },
  { id: 'shakti', label: 'Shakti', titleAttr: 'Shakti Universe · 17 Shakta Granths' },
  { id: 'sangam', label: 'Sangam', titleAttr: 'Shiva–Shakti Sangam · 36 Tattvas & Confluence' },
];

function getTodayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

function loadPrefs(): UserPreferences {
  try {
    const raw = localStorage.getItem(PREFS_STORAGE_KEY);
    if (!raw) return DEFAULT_PREFS;
    return {
      ...DEFAULT_PREFS,
      ...(JSON.parse(raw) as Partial<UserPreferences>),
    };
  } catch {
    return DEFAULT_PREFS;
  }
}

export default function App() {
  const [activeUniverse, setActiveUniverse] = useState<UniverseId>(loadActiveUniverse);
  const [archive, setArchive] = useState<ScopedUniverseArchive>(() =>
    loadUniverseArchive(loadActiveUniverse())
  );

  const [prefs, setPrefs] = useState<UserPreferences>(loadPrefs);
  const [searchOpen, setSearchOpen] = useState(false);

  // Deep-link / reader launch overrides within the active universe
  const [targetGranthaId, setTargetGranthaId] = useState<string | undefined>(undefined);
  const [targetArchiveRecordId, setTargetArchiveRecordId] = useState<string | undefined>(undefined);

  const [audioPlaying, setAudioPlaying] = useState(false);
  const [frequency, setFrequency] = useState<SacredFrequency>(136.1);
  const [currentBead, setCurrentBead] = useState(0);

  const readingTheme: 'dark' | 'bhojpatra' = prefs.readingTheme ?? 'dark';
  const defaultLanguage: 'hindi' | 'english' = prefs.defaultLanguage ?? 'hindi';

  const view: AppView = archive.filters.activeView;
  const targetRealmId = archive.filters.realmId;
  const mahakoshTab = archive.filters.mahakoshTab ?? 'shelves';
  const sangamTab: SangamTabId = archive.filters.sangamTab ?? 'tattvas';

  // Apply hard-isolated universe + Bhojpatra visual system to root HTML element
  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('universe-shiva', 'universe-shakti', 'universe-sangam');
    root.classList.add(`universe-${activeUniverse}`);

    if (readingTheme === 'bhojpatra') {
      root.classList.remove('dark');
      root.classList.add('theme-bhojpatra');
    } else {
      root.classList.remove('theme-bhojpatra');
      root.classList.add('dark');
    }

    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      if (readingTheme === 'bhojpatra') {
        meta.setAttribute('content', '#F3E8D2');
      } else if (activeUniverse === 'shakti') {
        meta.setAttribute('content', '#140912');
      } else if (activeUniverse === 'sangam') {
        meta.setAttribute('content', '#0F0B14');
      } else {
        meta.setAttribute('content', '#0B0D14');
      }
    }
  }, [activeUniverse, readingTheme]);

  useEffect(() => {
    try {
      localStorage.setItem(PREFS_STORAGE_KEY, JSON.stringify(prefs));
    } catch {
      // ignore storage quota errors
    }
  }, [prefs]);

  useEffect(() => {
    saveUniverseBookmarks(activeUniverse, archive.bookmarks);
  }, [activeUniverse, archive.bookmarks]);

  useEffect(() => {
    saveUniverseProgress(activeUniverse, archive.readingProgress);
  }, [activeUniverse, archive.readingProgress]);

  useEffect(() => {
    saveUniverseNotes(activeUniverse, archive.notes);
  }, [activeUniverse, archive.notes]);

  useEffect(() => {
    saveUniverseStats(activeUniverse, archive.stats);
  }, [activeUniverse, archive.stats]);

  useEffect(() => {
    saveUniverseFilters(activeUniverse, archive.filters);
  }, [activeUniverse, archive.filters]);

  useEffect(() => {
    sharedAudio.setFrequency(frequency);
  }, [frequency]);

  useEffect(() => {
    const idleCb = (
      window as Window & {
        requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
        cancelIdleCallback?: (id: number) => void;
      }
    ).requestIdleCallback;

    const preload = () => {
      if (activeUniverse === 'sangam') {
        void import('./components/SangamView');
      } else {
        void import('./components/GranthMahakoshView');
      }
    };

    if (idleCb) {
      const id = idleCb(preload, { timeout: 1800 });
      return () => (window as Window & { cancelIdleCallback?: (id: number) => void }).cancelIdleCallback?.(id);
    }
    const timer = window.setTimeout(preload, 900);
    return () => window.clearTimeout(timer);
  }, [activeUniverse]);

  useEffect(() => {
    return () => {
      sharedAudio.dispose();
    };
  }, []);

  const updateFilters = useCallback((patch: Partial<ScopedFilterState>) => {
    setArchive((prev) => ({
      ...prev,
      filters: {
        ...prev.filters,
        ...patch,
      },
    }));
  }, []);

  const handleSwitchUniverse = useCallback(
    (
      nextUniverse: UniverseId,
      overrideFilters?: Partial<ScopedFilterState>,
      launchOpts?: { granthaId?: string; archiveRecordId?: string }
    ) => {
      setSearchOpen(false);
      setTargetGranthaId(launchOpts?.granthaId);
      setTargetArchiveRecordId(launchOpts?.archiveRecordId);

      if (nextUniverse !== activeUniverse) {
        saveActiveUniverse(nextUniverse);
        const loaded = loadUniverseArchive(nextUniverse);
        const mergedFilters: ScopedFilterState = {
          ...createDefaultFilters(nextUniverse),
          ...loaded.filters,
          ...(overrideFilters ?? {}),
        };
        setActiveUniverse(nextUniverse);
        setArchive({
          ...loaded,
          filters: mergedFilters,
        });
      } else if (overrideFilters) {
        updateFilters(overrideFilters);
      }

      window.scrollTo({ top: 0, behavior: 'auto' });
    },
    [activeUniverse, updateFilters]
  );

  const handleNavigate = useCallback(
    (
      next: AppView,
      opts?: {
        realmId?: ShaivaRealmId | ShaktiRealmId | string;
        granthaId?: string;
        archiveRecordId?: string;
        sangamTab?: SangamTabId;
      }
    ) => {
      setTargetGranthaId(opts?.granthaId);
      setTargetArchiveRecordId(opts?.archiveRecordId);

      const filterPatch: Partial<ScopedFilterState> = {
        activeView: next,
      };
      if (opts?.realmId !== undefined) {
        filterPatch.realmId = opts.realmId;
        filterPatch.mahakoshTab = 'shelves';
      }
      if (opts?.archiveRecordId !== undefined) {
        filterPatch.mahakoshTab = 'archival';
      }
      if (opts?.sangamTab !== undefined) {
        filterPatch.sangamTab = opts.sangamTab;
      }

      updateFilters(filterPatch);
      window.scrollTo({ top: 0, behavior: 'auto' });
    },
    [updateFilters]
  );

  const handleNavigateAcrossUniverse = useCallback(
    (
      targetUniverse: 'shiva' | 'shakti',
      opts: {
        realmId?: ShaivaRealmId | ShaktiRealmId;
        granthaId?: string;
      }
    ) => {
      handleSwitchUniverse(
        targetUniverse,
        {
          activeView: 'mahakosh',
          realmId: opts.realmId,
          mahakoshTab: 'shelves',
        },
        {
          granthaId: opts.granthaId,
        }
      );
    },
    [handleSwitchUniverse]
  );

  const handleUpdatePrefs = useCallback((patch: Partial<UserPreferences>) => {
    setPrefs((prev) => ({ ...prev, ...patch }));
  }, []);

  const handleToggleBookmark = useCallback((verseId: string) => {
    setArchive((prev) => {
      const nextBookmarks = prev.bookmarks.includes(verseId)
        ? prev.bookmarks.filter((id) => id !== verseId)
        : [...prev.bookmarks, verseId];
      return {
        ...prev,
        bookmarks: nextBookmarks,
      };
    });
  }, []);

  const handleUpdateProgress = useCallback((granthaId: string, verseIdx: number) => {
    setArchive((prev) => {
      if (prev.readingProgress[granthaId] === verseIdx) return prev;
      return {
        ...prev,
        readingProgress: {
          ...prev.readingProgress,
          [granthaId]: verseIdx,
        },
      };
    });
  }, []);

  const handleAddNote = useCallback((title: string, body: string, relatedRef?: string) => {
    const entry: StudyNote = {
      id: `note-${Date.now()}`,
      title,
      body,
      relatedRef,
      updatedAt: new Date().toISOString(),
    };
    setArchive((prev) => ({
      ...prev,
      notes: [entry, ...prev.notes],
    }));
  }, []);

  const handleDeleteNote = useCallback((id: string) => {
    setArchive((prev) => ({
      ...prev,
      notes: prev.notes.filter((n) => n.id !== id),
    }));
  }, []);

  const handleToggleAudio = useCallback(() => {
    const next = sharedAudio.toggleDrone();
    setAudioPlaying(next);
  }, []);

  const handleFrequencyChange = useCallback((f: SacredFrequency) => {
    setFrequency(f);
    sharedAudio.setFrequency(f);
  }, []);

  const handleRingBell = useCallback(() => {
    sharedAudio.playBell();
  }, []);

  const currentBeadRef = useRef(currentBead);
  currentBeadRef.current = currentBead;

  const handleAdvanceBead = useCallback(() => {
    const next = currentBeadRef.current + 1;
    const isGuru = next >= 108;
    const settled = isGuru ? 0 : next;
    currentBeadRef.current = settled;
    setCurrentBead(settled);
    sharedAudio.playBeadClick(isGuru);
    const today = getTodayIso();
    setArchive((prev) => {
      const isNewDay = prev.stats.lastDate !== today;
      return {
        ...prev,
        stats: {
          ...prev.stats,
          totalBeads: prev.stats.totalBeads + 1,
          totalMalas: prev.stats.totalMalas + (isGuru ? 1 : 0),
          todayBeads: (isNewDay ? 0 : prev.stats.todayBeads) + 1,
          streakDays: isNewDay ? prev.stats.streakDays + 1 : Math.max(prev.stats.streakDays, 1),
          lastDate: today,
        },
      };
    });
  }, []);

  const handleRecordMinute = useCallback(() => {
    const today = getTodayIso();
    setArchive((prev) => ({
      ...prev,
      stats: {
        ...prev.stats,
        totalMeditationMinutes: prev.stats.totalMeditationMinutes + 1,
        streakDays:
          prev.stats.lastDate !== today
            ? prev.stats.streakDays + 1
            : Math.max(prev.stats.streakDays, 1),
        lastDate: today,
      },
    }));
  }, []);

  const handleExportBackup = useCallback(() => {
    const payload = {
      app: 'shivalinga-archive',
      universe: activeUniverse,
      version: 2,
      exportedAt: new Date().toISOString(),
      bookmarks: archive.bookmarks,
      readingProgress: archive.readingProgress,
      notes: archive.notes,
      stats: archive.stats,
      preferences: prefs,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${activeUniverse}-universe-backup-${getTodayIso()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, [activeUniverse, archive, prefs]);

  const handleImportBackup = useCallback(
    (rawText: string): { ok: boolean; message: string } => {
      try {
        const parsed = JSON.parse(rawText) as Record<string, unknown>;
        if (!parsed || typeof parsed !== 'object') {
          return { ok: false, message: 'Invalid backup file format.' };
        }
        const nextBookmarks = Array.isArray(parsed.bookmarks)
          ? parsed.bookmarks.filter((x): x is string => typeof x === 'string')
          : null;
        const nextProgress =
          parsed.readingProgress &&
          typeof parsed.readingProgress === 'object' &&
          !Array.isArray(parsed.readingProgress)
            ? (parsed.readingProgress as Record<string, number>)
            : null;
        const nextNotes = Array.isArray(parsed.notes)
          ? (parsed.notes as StudyNote[]).filter(
              (n) => n && typeof n.id === 'string' && typeof n.title === 'string' && typeof n.body === 'string'
            )
          : null;
        const nextStats =
          parsed.stats && typeof parsed.stats === 'object' && !Array.isArray(parsed.stats)
            ? (parsed.stats as Partial<SadhanaStats>)
            : null;
        const nextPrefs =
          parsed.preferences && typeof parsed.preferences === 'object' && !Array.isArray(parsed.preferences)
            ? (parsed.preferences as Partial<UserPreferences>)
            : null;

        if (!nextBookmarks && !nextProgress && !nextNotes && !nextStats && !nextPrefs) {
          return { ok: false, message: 'No recognizable archive data found in this file.' };
        }

        setArchive((prev) => ({
          ...prev,
          bookmarks: nextBookmarks ?? prev.bookmarks,
          readingProgress: nextProgress ?? prev.readingProgress,
          notes: nextNotes ?? prev.notes,
          stats: nextStats
            ? {
                totalBeads:
                  typeof nextStats.totalBeads === 'number'
                    ? nextStats.totalBeads
                    : prev.stats.totalBeads,
                totalMalas:
                  typeof nextStats.totalMalas === 'number'
                    ? nextStats.totalMalas
                    : prev.stats.totalMalas,
                todayBeads:
                  typeof nextStats.todayBeads === 'number'
                    ? nextStats.todayBeads
                    : prev.stats.todayBeads,
                streakDays:
                  typeof nextStats.streakDays === 'number'
                    ? nextStats.streakDays
                    : prev.stats.streakDays,
                lastDate:
                  typeof nextStats.lastDate === 'string'
                    ? nextStats.lastDate
                    : prev.stats.lastDate,
                totalMeditationMinutes:
                  typeof nextStats.totalMeditationMinutes === 'number'
                    ? nextStats.totalMeditationMinutes
                    : prev.stats.totalMeditationMinutes,
              }
            : prev.stats,
        }));

        if (nextPrefs) {
          setPrefs((prev) => ({ ...prev, ...nextPrefs }));
        }

        return {
          ok: true,
          message: `Restored ${nextBookmarks?.length ?? archive.bookmarks.length} bookmarks and ${
            nextNotes?.length ?? archive.notes.length
          } notes into this universe.`,
        };
      } catch {
        return { ok: false, message: 'Could not parse JSON backup file.' };
      }
    },
    [archive.bookmarks.length, archive.notes.length]
  );

  const renderIcon = (id: AppView, active: boolean) => {
    if (id === 'sanctum') return <NavSanctumIcon active={active} />;
    if (id === 'mahakosh') return <NavMahakoshIcon active={active} />;
    if (id === 'sadhana') return <NavSadhanaIcon active={active} />;
    return <NavArchiveIcon active={active} />;
  };

  const isLight = readingTheme === 'bhojpatra';

  return (
    <div className="relative min-h-screen flex flex-col text-[var(--ink-primary)]">
      <StaticCosmicBackdrop
        mode={readingTheme}
        universe={activeUniverse}
        active={prefs.splashDismissed}
      />

      {!prefs.splashDismissed && (
        <CosmicSplash onEnter={() => handleUpdatePrefs({ splashDismissed: true })} />
      )}

      {searchOpen && (
        <ErrorBoundary label="Search Modal">
          <Suspense fallback={null}>
            <AstralSearchModal
              universe={activeUniverse}
              onClose={() => setSearchOpen(false)}
              onNavigate={handleNavigate}
            />
          </Suspense>
        </ErrorBoundary>
      )}

      {/* Compact Native Frosted Top App Bar (Three-Way Isolation: Shiv | Shakti | Sangam) */}
      <header
        className="sticky top-0 z-30 border-b border-[var(--border-subtle)] bg-[var(--dock-bg)] backdrop-blur-xl"
        style={{ paddingTop: 'env(safe-area-inset-top, 0px)' }}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-1.5 flex items-center justify-between gap-2.5 min-h-[50px]">
          <div className="flex items-center gap-2 min-w-0 shrink-0">
            <ShaivaMatrixEmblem universe={activeUniverse} className="w-7 h-7 shrink-0" />
            <span className="hidden sm:inline font-display text-sm font-semibold tracking-[0.12em] text-gold-sculpted whitespace-nowrap">
              {activeUniverse === 'shakti'
                ? 'ŚAKTI KOSHA'
                : activeUniverse === 'sangam'
                  ? 'SANGAM'
                  : 'ŚIVA SANCTUM'}
            </span>
          </div>

          <div
            className="inline-flex items-center p-0.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface)]/90 min-w-0"
            role="tablist"
            aria-label="Sacred Universe Switcher"
          >
            {UNIVERSE_OPTIONS.map((opt) => {
              const active = activeUniverse === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  title={opt.titleAttr}
                  onClick={() => handleSwitchUniverse(opt.id)}
                  className={`min-h-[34px] px-3 sm:px-4 rounded-[10px] text-[12px] font-sans-ui font-medium whitespace-nowrap transition-all cursor-pointer active:scale-[0.97] ${
                    active
                      ? 'bg-[var(--saffron)] text-[var(--saffron-ink)] font-semibold shadow-sm'
                      : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() =>
                handleUpdatePrefs({
                  readingTheme: readingTheme === 'bhojpatra' ? 'dark' : 'bhojpatra',
                })
              }
              className="inline-flex items-center justify-center gap-1.5 min-w-[40px] min-h-[40px] px-2.5 sm:px-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface)]/90 text-xs font-sans-ui font-medium text-[var(--gold)] hover:text-[var(--ink-primary)] hover:border-[var(--gold)] transition-colors whitespace-nowrap shrink-0 cursor-pointer active:scale-[0.97]"
              aria-label={isLight ? 'Switch to Cosmic Night' : 'Switch to Bhojpatra Ivory'}
              title={isLight ? 'Switch to Cosmic Night' : 'Switch to Bhojpatra Ivory'}
            >
              {isLight ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
              <span className="hidden md:inline">{isLight ? 'Night' : 'Bhojpatra'}</span>
            </button>

            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="inline-flex items-center justify-center w-10 h-10 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface)]/90 text-[var(--gold)] hover:text-[var(--ink-primary)] hover:border-[var(--gold)] transition-colors shrink-0 cursor-pointer active:scale-[0.97]"
              aria-label="Search active universe"
              title="Search active universe"
            >
              <Search className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      <main className="relative z-10 flex-1">
        <ErrorBoundary label={`${activeUniverse} · ${view}`} resetKey={`${activeUniverse}:${view}`}>
          <Suspense fallback={<ChamberFallback />}>
            {view === 'sanctum' && activeUniverse === 'sangam' && (
              <SangamView
                mode="sanctum"
                activeTab={sangamTab}
                onChangeTab={(tab) => updateFilters({ sangamTab: tab })}
                defaultLanguage={defaultLanguage}
                bookmarks={archive.bookmarks}
                onToggleBookmark={handleToggleBookmark}
                onNavigateLocal={(nextView) => handleNavigate(nextView)}
                onNavigateAcrossUniverse={handleNavigateAcrossUniverse}
              />
            )}

            {view === 'sanctum' && activeUniverse !== 'sangam' && (
              <SanctumView
                universe={activeUniverse}
                readingProgress={archive.readingProgress}
                defaultLanguage={defaultLanguage}
                readingTheme={readingTheme}
                audioPlaying={audioPlaying}
                onToggleAudio={handleToggleAudio}
                onNavigate={handleNavigate}
              />
            )}

            {view === 'mahakosh' && activeUniverse === 'sangam' && (
              <SangamView
                mode="confluence"
                activeTab={sangamTab}
                onChangeTab={(tab) => updateFilters({ sangamTab: tab })}
                defaultLanguage={defaultLanguage}
                bookmarks={archive.bookmarks}
                onToggleBookmark={handleToggleBookmark}
                onNavigateLocal={(nextView) => handleNavigate(nextView)}
                onNavigateAcrossUniverse={handleNavigateAcrossUniverse}
              />
            )}

            {view === 'mahakosh' && activeUniverse !== 'sangam' && (
              <GranthMahakoshView
                universe={activeUniverse}
                initialRealmId={targetRealmId}
                initialGranthaId={targetGranthaId}
                initialArchiveRecordId={targetArchiveRecordId}
                initialTab={mahakoshTab}
                onTabChange={(tab) => updateFilters({ mahakoshTab: tab })}
                onRealmChange={(realmId) => updateFilters({ realmId })}
                bookmarks={archive.bookmarks}
                onToggleBookmark={handleToggleBookmark}
                readingProgress={archive.readingProgress}
                onUpdateProgress={handleUpdateProgress}
                onAddNote={handleAddNote}
                preferences={prefs}
                onUpdatePreferences={handleUpdatePrefs}
                onOpenGlobalSearch={() => setSearchOpen(true)}
              />
            )}

            {view === 'sadhana' && (
              <MeditateView
                universe={activeUniverse}
                stats={archive.stats}
                currentBead={currentBead}
                onAdvanceBead={handleAdvanceBead}
                onResetBead={() => setCurrentBead(0)}
                onRecordMeditationMinute={handleRecordMinute}
                audioPlaying={audioPlaying}
                onToggleAudio={handleToggleAudio}
                frequency={frequency}
                onFrequencyChange={handleFrequencyChange}
                onRingBell={handleRingBell}
              />
            )}

            {view === 'archive' && (
              <MyArchiveView
                universe={activeUniverse}
                stats={archive.stats}
                bookmarks={archive.bookmarks}
                onToggleBookmark={handleToggleBookmark}
                readingProgress={archive.readingProgress}
                notes={archive.notes}
                onAddNote={handleAddNote}
                onDeleteNote={handleDeleteNote}
                preferences={prefs}
                onUpdatePreferences={handleUpdatePrefs}
                onReplaySplash={() => handleUpdatePrefs({ splashDismissed: false })}
                onExportBackup={handleExportBackup}
                onImportBackup={handleImportBackup}
                onOpenGrantha={(id) => handleNavigate('mahakosh', { granthaId: id })}
                onNavigate={handleNavigate}
              />
            )}
          </Suspense>
        </ErrorBoundary>
      </main>

      {/* 4-Chamber Native Frosted Bottom Tab Bar */}
      <nav
        className="fixed bottom-0 inset-x-0 z-40 matrix-dock backdrop-blur-xl px-2 pt-1 pb-[calc(0.4rem+env(safe-area-inset-bottom,0px))]"
        aria-label="Primary Sanctum Navigation"
      >
        <div className="max-w-lg mx-auto grid grid-cols-4 items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const active = view === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onPointerEnter={() => prefetchChamber(item.id, activeUniverse)}
                onFocus={() => prefetchChamber(item.id, activeUniverse)}
                onClick={() => handleNavigate(item.id)}
                className={`relative flex flex-col items-center justify-center gap-0.5 min-h-[48px] py-1 px-1 rounded-xl transition-all cursor-pointer active:scale-[0.97] ${
                  active
                    ? 'text-[var(--saffron)] bg-[var(--saffron-soft)]'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                }`}
              >
                {active && (
                  <span
                    className="absolute top-0.5 w-6 h-[2px] rounded-full bg-[var(--saffron)]"
                    aria-hidden="true"
                  />
                )}
                {renderIcon(item.id, active)}
                <span className="text-[11px] font-sans-ui font-medium whitespace-nowrap leading-tight">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
