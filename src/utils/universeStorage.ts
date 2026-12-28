import {
  type AppView,
  type SadhanaStats,
  type StudyNote,
  type UniverseId,
} from '../types/shiva';

export interface ScopedFilterState {
  activeView: AppView;
  realmId?: string;
  mahakoshTab?: 'shelves' | 'archival';
  sangamTab?: 'tattvas' | 'doctrines' | 'confluences';
}

export interface ScopedUniverseArchive {
  bookmarks: string[];
  readingProgress: Record<string, number>;
  notes: StudyNote[];
  stats: SadhanaStats;
  filters: ScopedFilterState;
}

export const ACTIVE_UNIVERSE_STORAGE_KEY = 'shiv_universe_active_v1';

const LEGACY_KEYS = {
  bookmarks: 'shiv_universe_bookmarks_v1',
  progress: 'shiv_universe_progress_v1',
  notes: 'shiv_universe_notes_v1',
  stats: 'shiv_universe_stats_v1',
} as const;

export function universeStorageKey(universe: UniverseId, slot: string): string {
  return `${universe}:${slot}_v1`;
}

export function createDefaultStats(): SadhanaStats {
  return {
    totalBeads: 0,
    totalMalas: 0,
    todayBeads: 0,
    streakDays: 1,
    lastDate: new Date().toISOString().slice(0, 10),
    totalMeditationMinutes: 0,
  };
}

export function createDefaultFilters(universe: UniverseId): ScopedFilterState {
  if (universe === 'shakti') {
    return {
      activeView: 'sanctum',
      realmId: 'sri-vidya',
      mahakoshTab: 'shelves',
    };
  }
  if (universe === 'sangam') {
    return {
      activeView: 'sanctum',
      sangamTab: 'tattvas',
    };
  }
  return {
    activeView: 'sanctum',
    realmId: 'kashmir-shaivism',
    mahakoshTab: 'shelves',
  };
}

function safeParseJson<T>(raw: string | null, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

/**
 * One-time migration moving legacy unprefixed state strictly into `shiva:*`
 * so existing user Shiv data stays intact without ever leaking into `shakti:*` or `sangam:*`.
 */
function ensureShivaLegacyMigration(): void {
  try {
    const shivaFlag = 'shiva:legacy_migrated_v1';
    if (localStorage.getItem(shivaFlag) === '1') return;

    const pairs: [string, string][] = [
      [LEGACY_KEYS.bookmarks, universeStorageKey('shiva', 'bookmarks')],
      [LEGACY_KEYS.progress, universeStorageKey('shiva', 'progress')],
      [LEGACY_KEYS.notes, universeStorageKey('shiva', 'notes')],
      [LEGACY_KEYS.stats, universeStorageKey('shiva', 'stats')],
    ];

    for (const [oldKey, newKey] of pairs) {
      if (localStorage.getItem(newKey) === null) {
        const legacyVal = localStorage.getItem(oldKey);
        if (legacyVal !== null) {
          localStorage.setItem(newKey, legacyVal);
        }
      }
    }
    localStorage.setItem(shivaFlag, '1');
  } catch {
    // ignore storage errors
  }
}

export function loadActiveUniverse(): UniverseId {
  try {
    const saved = localStorage.getItem(ACTIVE_UNIVERSE_STORAGE_KEY);
    if (saved === 'shiva' || saved === 'shakti' || saved === 'sangam') {
      return saved;
    }
  } catch {
    // ignore storage errors
  }
  return 'shiva';
}

export function saveActiveUniverse(universe: UniverseId): void {
  try {
    localStorage.setItem(ACTIVE_UNIVERSE_STORAGE_KEY, universe);
  } catch {
    // ignore storage errors
  }
}

export function loadUniverseArchive(universe: UniverseId): ScopedUniverseArchive {
  if (universe === 'shiva') {
    ensureShivaLegacyMigration();
  }

  try {
    const today = new Date().toISOString().slice(0, 10);
    const bookmarks = safeParseJson<string[]>(
      localStorage.getItem(universeStorageKey(universe, 'bookmarks')),
      []
    );
    const readingProgress = safeParseJson<Record<string, number>>(
      localStorage.getItem(universeStorageKey(universe, 'progress')),
      {}
    );
    const notes = safeParseJson<StudyNote[]>(
      localStorage.getItem(universeStorageKey(universe, 'notes')),
      []
    );
    const defaultStats = createDefaultStats();
    const rawStats = safeParseJson<SadhanaStats | null>(
      localStorage.getItem(universeStorageKey(universe, 'stats')),
      defaultStats
    );
    const safeStats: SadhanaStats =
      rawStats && typeof rawStats === 'object' ? { ...defaultStats, ...rawStats } : defaultStats;
    const stats: SadhanaStats =
      safeStats.lastDate === today ? safeStats : { ...safeStats, todayBeads: 0 };

    const defaultFilters = createDefaultFilters(universe);
    const rawFilters = safeParseJson<ScopedFilterState | null>(
      localStorage.getItem(universeStorageKey(universe, 'filters')),
      defaultFilters
    );
    const candidateFilters: ScopedFilterState =
      rawFilters && typeof rawFilters === 'object'
        ? { ...defaultFilters, ...rawFilters }
        : defaultFilters;
    const validViews: AppView[] = ['sanctum', 'mahakosh', 'sadhana', 'archive'];
    const filters: ScopedFilterState = {
      ...candidateFilters,
      activeView: validViews.includes(candidateFilters.activeView)
        ? candidateFilters.activeView
        : defaultFilters.activeView,
    };

    return {
      bookmarks: Array.isArray(bookmarks) ? bookmarks : [],
      readingProgress:
        readingProgress && typeof readingProgress === 'object' && !Array.isArray(readingProgress)
          ? readingProgress
          : {},
      notes: Array.isArray(notes) ? notes : [],
      stats,
      filters,
    };
  } catch {
    return {
      bookmarks: [],
      readingProgress: {},
      notes: [],
      stats: createDefaultStats(),
      filters: createDefaultFilters(universe),
    };
  }
}

export function saveUniverseBookmarks(universe: UniverseId, bookmarks: string[]): void {
  try {
    localStorage.setItem(universeStorageKey(universe, 'bookmarks'), JSON.stringify(bookmarks));
  } catch {
    // ignore
  }
}

export function saveUniverseProgress(
  universe: UniverseId,
  progress: Record<string, number>
): void {
  try {
    localStorage.setItem(universeStorageKey(universe, 'progress'), JSON.stringify(progress));
  } catch {
    // ignore
  }
}

export function saveUniverseNotes(universe: UniverseId, notes: StudyNote[]): void {
  try {
    localStorage.setItem(universeStorageKey(universe, 'notes'), JSON.stringify(notes));
  } catch {
    // ignore
  }
}

export function saveUniverseStats(universe: UniverseId, stats: SadhanaStats): void {
  try {
    localStorage.setItem(universeStorageKey(universe, 'stats'), JSON.stringify(stats));
  } catch {
    // ignore
  }
}

export function saveUniverseFilters(universe: UniverseId, filters: ScopedFilterState): void {
  try {
    localStorage.setItem(universeStorageKey(universe, 'filters'), JSON.stringify(filters));
  } catch {
    // ignore
  }
}
