import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  Bookmark,
  BookOpen,
  CheckCircle2,
  Download,
  Plus,
  RotateCcw,
  Trash2,
  Upload,
} from 'lucide-react';
import { SmallDiamondRule } from './BookOrnaments';
import {
  type GranthaCatalogEntry,
  SHAKTI_CATALOG,
  SHIVA_CATALOG,
  resolveGranthaIdFromVerseId,
} from '../data/sanctumCatalog';
import {
  getCachedGrantha,
  loadGranthasByIds,
} from '../data/corpusLoader';
import { getReadableVerseText, isTranslatedFromTamil } from '../data/granthaTextUtils';
import { SANGAM_DOCTRINES } from '../data/sangamData';
import { getParamparaTheme } from '../data/paramparaTheme';
import {
  SANGAM_WORLD_SCENES,
  SHAKTI_WORLD_SCENES,
  SHIVA_WORLD_SCENES,
  getGranthaEngraving,
} from '../data/shivaWorldArt';
import { type Grantha } from '../types/shiva';
import {
  type AppView,
  type SadhanaStats,
  type StudyNote,
  type UniverseId,
  type UserPreferences,
} from '../types/shiva';

interface MyArchiveViewProps {
  universe: UniverseId;
  stats: SadhanaStats;
  bookmarks: string[];
  onToggleBookmark: (verseId: string) => void;
  readingProgress: Record<string, number>;
  notes: StudyNote[];
  onAddNote: (title: string, body: string) => void;
  onDeleteNote: (id: string) => void;
  preferences: UserPreferences;
  onUpdatePreferences: (patch: Partial<UserPreferences>) => void;
  onReplaySplash: () => void;
  onExportBackup: () => void;
  onImportBackup: (rawText: string) => { ok: boolean; message: string };
  onOpenGrantha: (granthaId: string) => void;
  onNavigate: (
    view: AppView,
    opts?: { sangamTab?: 'tattvas' | 'doctrines' | 'confluences' }
  ) => void;
}

export function MyArchiveView({
  universe,
  stats,
  bookmarks,
  onToggleBookmark,
  readingProgress,
  notes,
  onAddNote,
  onDeleteNote,
  preferences,
  onUpdatePreferences,
  onReplaySplash,
  onExportBackup,
  onImportBackup,
  onOpenGrantha,
  onNavigate,
}: MyArchiveViewProps) {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [backupNotice, setBackupNotice] = useState<{ ok: boolean; message: string } | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const text = await file.text();
      const result = onImportBackup(text);
      setBackupNotice(result);
    } catch {
      setBackupNotice({ ok: false, message: 'Unable to read the selected file.' });
    }
  };

  const bookmarkTargetGranthaIds = useMemo(() => {
    if (universe === 'sangam' || bookmarks.length === 0) return [];
    const ids = new Set<string>();
    for (const vId of bookmarks) {
      const resolved = resolveGranthaIdFromVerseId(universe, vId);
      if (resolved) ids.add(resolved);
    }
    return Array.from(ids);
  }, [universe, bookmarks]);

  const [bookmarkedGranthas, setBookmarkedGranthas] = useState<Grantha[]>(() => {
    if (universe === 'sangam') return [];
    return bookmarkTargetGranthaIds
      .map((id) => getCachedGrantha(universe, id))
      .filter((g): g is Grantha => g !== null);
  });

  useEffect(() => {
    if (universe === 'sangam' || bookmarkTargetGranthaIds.length === 0) {
      setBookmarkedGranthas([]);
      return;
    }
    let cancelled = false;
    void loadGranthasByIds(universe, bookmarkTargetGranthaIds).then((loaded) => {
      if (!cancelled) setBookmarkedGranthas(loaded);
    });
    return () => {
      cancelled = true;
    };
  }, [universe, bookmarkTargetGranthaIds]);

  const readingTheme = preferences.readingTheme ?? 'dark';
  const defaultLanguage = preferences.defaultLanguage ?? 'hindi';
  const isLight = readingTheme === 'bhojpatra';

  const universeCatalog: GranthaCatalogEntry[] = useMemo(
    () =>
      universe === 'shakti'
        ? SHAKTI_CATALOG
        : universe === 'shiva'
          ? SHIVA_CATALOG
          : [],
    [universe]
  );

  const bookmarkedEntries = useMemo(
    () =>
      universe === 'sangam'
        ? []
        : bookmarkedGranthas.flatMap((g) =>
            g.verses
              .filter((v) => bookmarks.includes(v.id))
              .map((v) => ({ granthaId: g.id, granthaTitle: g.title, verse: v }))
          ),
    [universe, bookmarkedGranthas, bookmarks]
  );

  const bookmarkedDoctrines = useMemo(
    () =>
      universe === 'sangam'
        ? SANGAM_DOCTRINES.filter((d) => bookmarks.includes(`sangam-doc:${d.id}`))
        : [],
    [universe, bookmarks]
  );

  const startedGranthas = useMemo(
    () =>
      universe === 'sangam'
        ? []
        : universeCatalog.filter((g) => readingProgress[g.id] !== undefined),
    [universe, universeCatalog, readingProgress]
  );

  const heroMeta =
    universe === 'shakti'
      ? {
          src: SHAKTI_WORLD_SCENES.kaliShrine,
          alt: 'Ancient Devi sanctuary lit by warm oil lamps',
          sanskrit: 'शाक्त व्यक्तिगत संग्रह एवं वरीयताएँ · Shakti Archive',
          title: 'Shakti Archive',
          desc: 'Scoped strictly to your Śākta study progress, Devi verse bookmarks, and personal notes.',
          darkLabel: 'Plum Cosmos',
          darkTag: 'ॐ ऐं ह्रीं क्लीं · Royal Plum-Noir',
          bhojTag: 'ॐ श्रीमात्रे नमः · Warm Birch Bark',
          darkCardBg: '#140912',
          darkBorder: '#E6C27A',
          darkAccent: '#E0533C',
          darkPreviewImg: SHAKTI_WORLD_SCENES.shaktiHero,
        }
      : universe === 'sangam'
        ? {
            src: SANGAM_WORLD_SCENES.confluenceHero,
            alt: 'Dual-tone Shiva-Shakti sacred Shatkona geometry',
            sanskrit: 'संगम व्यक्तिगत संग्रह एवं वरीयताएँ · Sangam Archive',
            title: 'Sangam Archive',
            desc: 'Scoped strictly to your Śiva–Śakti confluence doctrine bookmarks, japa stats, and study notes.',
            darkLabel: 'Confluence Dark',
            darkTag: 'शिव-शक्ति संगम · Obsidian-Plum',
            bhojTag: 'प्रकाश-विमर्श · Warm Birch Bark',
            darkCardBg: '#0F0B14',
            darkBorder: '#D9B066',
            darkAccent: '#DF6C47',
            darkPreviewImg: SANGAM_WORLD_SCENES.confluenceHero,
          }
        : {
            src: SHIVA_WORLD_SCENES.jyotirlinga,
            alt: 'Radiant golden Jyotirlinga pillar rising above Himalayan mountains into the starry cosmos',
            sanskrit: 'व्यक्तिगत संग्रह एवं वरीयताएँ · Shiv Archive',
            title: 'My Archive',
            desc: 'Scoped to Shiv Universe: appearance, default language, bookmarks, reading progress, and notes.',
            darkLabel: 'Dark Sanctum',
            darkTag: 'ॐ नमः शिवाय · Obsidian Cosmos',
            bhojTag: 'ॐ नमः शिवाय · Warm Birch Bark',
            darkCardBg: '#0B0D14',
            darkBorder: '#C9A255',
            darkAccent: '#D9822B',
            darkPreviewImg: SHIVA_WORLD_SCENES.kailasaHero,
          };

  const savedTotal = universe === 'sangam' ? bookmarkedDoctrines.length : bookmarkedEntries.length;

  return (
    <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-3 sm:pt-5 pb-[calc(6.25rem+env(safe-area-inset-bottom,0px))] space-y-7">
      {/* Atmospheric Personal Archive Header */}
      <header
        className="relative rounded-[24px] overflow-hidden border text-[#F4EDE0] shadow-[0_14px_36px_rgba(4,6,14,0.36)]"
        style={{
          backgroundColor: heroMeta.darkCardBg,
          borderColor: `${heroMeta.darkBorder}73`,
        }}
      >
        <img
          src={heroMeta.src}
          alt={heroMeta.alt}
          decoding="async"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-70"
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: `linear-gradient(180deg, ${heroMeta.darkCardBg}6B 0%, ${heroMeta.darkCardBg}E0 78%, ${heroMeta.darkCardBg}F5 100%)`,
          }}
        />

        <div className="relative z-10 p-5 sm:p-7 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs font-devanagari" style={{ color: heroMeta.darkBorder }}>
              {heroMeta.sanskrit}
            </p>
            <h1 className="text-2xl sm:text-3xl font-display font-semibold text-[#F7E8C6]">
              {heroMeta.title}
            </h1>
            <p className="text-xs font-sans-ui text-[#CEC5B4]">{heroMeta.desc}</p>
          </div>

          <div className="flex items-center gap-5 text-xs font-sans-ui text-[#CEC5B4] tabular-nums shrink-0">
            <div>
              <p className="text-[10px] tracking-wider" style={{ color: heroMeta.darkBorder }}>
                Beads
              </p>
              <p className="text-base font-display font-semibold text-[#F7E8C6]">
                {stats.totalBeads}
              </p>
            </div>
            <div>
              <p className="text-[10px] tracking-wider" style={{ color: heroMeta.darkBorder }}>
                Malas
              </p>
              <p className="text-base font-display font-semibold text-[#F7E8C6]">
                {stats.totalMalas}
              </p>
            </div>
            <div>
              <p className="text-[10px] tracking-wider" style={{ color: heroMeta.darkBorder }}>
                Saved
              </p>
              <p className="text-base font-display font-semibold text-[#F7E8C6]">{savedTotal}</p>
            </div>
          </div>
        </div>
      </header>

      {/* Visual Sanctum & Reader Settings */}
      <section className="matrix-plaque rounded-3xl p-5 sm:p-6 space-y-6">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-base sm:text-lg font-display font-semibold text-[var(--ink-primary)]">
            Sanctum &amp; Reader Settings
          </h2>
          <button
            type="button"
            onClick={onReplaySplash}
            className="inline-flex items-center gap-1.5 min-h-[38px] px-3 rounded-xl border border-[var(--border-subtle)] text-[11px] font-sans-ui text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] whitespace-nowrap cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" /> Welcome Portal
          </button>
        </div>

        {/* Visual Mini-Preview Theme Swatches */}
        <div className="space-y-2.5 pb-5 border-b border-[var(--border-subtle)]">
          <p className="text-sm font-sans-ui font-medium text-[var(--ink-primary)]">
            Sanctum Surface Theme
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => onUpdatePreferences({ readingTheme: 'dark' })}
              style={{
                backgroundColor: heroMeta.darkCardBg,
                borderColor:
                  readingTheme === 'dark' ? heroMeta.darkAccent : `${heroMeta.darkBorder}47`,
              }}
              className={`relative rounded-2xl p-4 text-left overflow-hidden border transition-all cursor-pointer text-[#F4EDE0] min-h-[96px] flex flex-col justify-between ${
                readingTheme === 'dark'
                  ? 'ring-1 ring-[var(--saffron)]'
                  : 'opacity-85 hover:opacity-100'
              }`}
            >
              <img
                src={heroMeta.darkPreviewImg}
                alt="Night Sanctum preview"
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-35"
              />
              <div className="relative z-10 flex items-center justify-between">
                <span className="font-display text-sm font-semibold text-[#F7E8C6]">
                  {heroMeta.darkLabel}
                </span>
                <span
                  className="text-[10.5px] font-sans-ui font-semibold"
                  style={{ color: readingTheme === 'dark' ? heroMeta.darkAccent : '#A6B0BE' }}
                >
                  {readingTheme === 'dark' ? 'Active' : 'Select'}
                </span>
              </div>
              <p className="relative z-10 font-devanagari text-xs" style={{ color: heroMeta.darkBorder }}>
                {heroMeta.darkTag}
              </p>
            </button>

            <button
              type="button"
              onClick={() => onUpdatePreferences({ readingTheme: 'bhojpatra' })}
              className={`relative rounded-2xl p-4 text-left overflow-hidden border transition-all cursor-pointer bg-[#F3E8D2] text-[#261B10] min-h-[96px] flex flex-col justify-between ${
                readingTheme === 'bhojpatra'
                  ? 'border-[#B85F14] ring-1 ring-[#B85F14]/55'
                  : 'border-[#9A7230]/36 opacity-88 hover:opacity-100'
              }`}
            >
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'radial-gradient(ellipse 80% 60% at 85% 20%, rgba(255,252,244,0.85), transparent 72%)',
                }}
              />
              <div className="relative z-10 flex items-center justify-between">
                <span className="font-display text-sm font-semibold text-[#261B10]">
                  Bhojpatra Ivory
                </span>
                <span
                  className={`text-[10.5px] font-sans-ui font-semibold ${
                    readingTheme === 'bhojpatra' ? 'text-[#B85F14]' : 'text-[#766146]'
                  }`}
                >
                  {readingTheme === 'bhojpatra' ? 'Active' : 'Select'}
                </span>
              </div>
              <p className="relative z-10 font-devanagari text-xs text-[#8A6021]">{heroMeta.bhojTag}</p>
            </button>
          </div>
        </div>

        {/* Default Language Switcher */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-[var(--border-subtle)]">
          <div>
            <p className="text-sm font-sans-ui font-medium text-[var(--ink-primary)]">
              Default Meaning Language
            </p>
            <p className="text-xs font-sans-ui text-[var(--ink-muted)]">
              Shown beneath Mool Shloka in Sanctum and Book Reader
            </p>
          </div>

          <div
            className="inline-flex items-center p-1 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-subtle)] self-start sm:self-center"
            role="group"
            aria-label="Default translation language"
          >
            <button
              type="button"
              onClick={() => onUpdatePreferences({ defaultLanguage: 'hindi' })}
              className={`min-h-[40px] px-4 rounded-lg text-xs font-sans-ui font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                defaultLanguage === 'hindi'
                  ? 'bg-[var(--saffron)] text-[var(--saffron-ink)] font-semibold'
                  : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
              }`}
            >
              Hindi (हिन्दी)
            </button>
            <button
              type="button"
              onClick={() => onUpdatePreferences({ defaultLanguage: 'english' })}
              className={`min-h-[40px] px-4 rounded-lg text-xs font-sans-ui font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                defaultLanguage === 'english'
                  ? 'bg-[var(--saffron)] text-[var(--saffron-ink)] font-semibold'
                  : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
              }`}
            >
              English
            </button>
          </div>
        </div>

        {/* Scripture Font Controls */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <p className="text-sm font-sans-ui font-medium text-[var(--ink-primary)]">
              Scripture Font Size
            </p>
            <p className="text-xs font-sans-ui text-[var(--ink-muted)]">
              Adjusts printed folio pagination &amp; verse readability
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {(
              [
                ['normal', 'Normal'],
                ['large', 'Large'],
                ['xlarge', 'Extra Large'],
              ] as const
            ).map(([val, label]) => (
              <button
                key={val}
                type="button"
                onClick={() => onUpdatePreferences({ fontScale: val })}
                className={`min-h-[40px] px-3.5 rounded-xl text-xs font-sans-ui border cursor-pointer transition-colors ${
                  preferences.fontScale === val
                    ? 'border-[var(--saffron)] bg-[var(--saffron-soft)] text-[var(--ink-primary)] font-semibold'
                    : 'border-[var(--border-subtle)] text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* One-Tap Scoped Local Backup Export & Import */}
        <div className="pt-5 border-t border-[var(--border-subtle)] space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <p className="text-sm font-sans-ui font-medium text-[var(--ink-primary)]">
                Device Backup &amp; Restore ({universe.toUpperCase()})
              </p>
              <p className="text-xs font-sans-ui text-[var(--ink-muted)]">
                Exports or restores bookmarks, notes, progress, and stats strictly for this universe.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => {
                  onExportBackup();
                  setBackupNotice({ ok: true, message: 'Scoped backup downloaded to your device.' });
                }}
                className="inline-flex items-center gap-1.5 min-h-[40px] px-4 rounded-xl bg-[var(--saffron)] text-[var(--saffron-ink)] text-xs font-sans-ui font-semibold cursor-pointer hover:opacity-92 transition"
              >
                <Download className="w-3.5 h-3.5" /> Export Backup
              </button>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 min-h-[40px] px-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-subtle)] text-xs font-sans-ui font-medium text-[var(--ink-primary)] hover:border-[var(--saffron)] cursor-pointer transition"
              >
                <Upload className="w-3.5 h-3.5" /> Import Backup
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="application/json,.json"
                onChange={handleFileChange}
                className="hidden"
                aria-label="Import backup JSON file"
              />
            </div>
          </div>

          {backupNotice && (
            <div
              role="status"
              className={`rounded-xl px-3.5 py-2.5 border text-xs font-sans-ui flex items-center gap-2 ${
                backupNotice.ok
                  ? 'border-[#73A189]/45 bg-[#73A189]/12 text-[var(--ink-primary)]'
                  : 'border-[#D9822B]/55 bg-[#D9822B]/14 text-[var(--ink-primary)]'
              }`}
            >
              {backupNotice.ok ? (
                <CheckCircle2 className="w-4 h-4 text-[#73A189] shrink-0" />
              ) : (
                <AlertCircle className="w-4 h-4 text-[#D9822B] shrink-0" />
              )}
              <span>{backupNotice.message}</span>
            </div>
          )}
        </div>
      </section>

      {/* Reading Progress (Shiv or Shakti Granths only; Sangam keeps Confluence saved doctrines) */}
      {universe !== 'sangam' && (
        <section className="space-y-3.5">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-display font-semibold text-[var(--ink-primary)]">
              Reading Progress
            </h2>
            <span className="text-xs font-sans-ui text-[var(--ink-muted)] tabular-nums">
              {startedGranthas.length} started
            </span>
          </div>

          {startedGranthas.length === 0 ? (
            <div className="matrix-panel-subtle rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4">
              <p className="text-xs font-sans-ui text-[var(--ink-secondary)]">
                Open any {universe === 'shakti' ? 'Shakti' : 'Shiv'} Granth in Mahakosh to save your page and verse progress.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('mahakosh')}
                className="min-h-[42px] px-4 rounded-full border border-[var(--border-hairline)] text-xs font-sans-ui font-medium text-[var(--gold)] whitespace-nowrap cursor-pointer"
              >
                Browse Mahakosh
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {startedGranthas.map((g) => {
                const total = g.verseCount;
                const idx = total > 0 ? Math.min(readingProgress[g.id] ?? 0, total - 1) : 0;
                const pct = total > 0 ? Math.round(((idx + 1) / total) * 100) : 0;
                const realmKey = g.primaryRealmId ?? g.realmId;
                const themeSpec = getParamparaTheme(realmKey);
                const coverBg = isLight ? themeSpec.coverBgLight : themeSpec.coverBgDark;
                const engraving = getGranthaEngraving(g, isLight);
                return (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => onOpenGrantha(g.id)}
                    className="text-left matrix-panel rounded-2xl p-3.5 flex items-center gap-3.5 hover:border-[var(--saffron)] cursor-pointer transition-colors"
                  >
                    <div
                      style={{
                        background: coverBg,
                        borderColor: isLight ? themeSpec.borderLight : themeSpec.borderDark,
                      }}
                      className="grantha-folio-cover shrink-0 w-[56px] h-[78px] flex items-center justify-center p-1 pl-2 overflow-hidden"
                    >
                      <img
                        src={engraving}
                        alt={`${g.title} engraving`}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className={`w-full h-full object-contain ${
                          isLight ? 'mix-blend-multiply opacity-85' : 'mix-blend-screen opacity-90'
                        }`}
                      />
                    </div>

                    <div className="flex-1 min-w-0 space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-devanagari text-sm font-semibold text-[var(--gold-bright)] truncate">
                          {g.displaySanskritTitle}
                        </span>
                        <span className="text-xs font-sans-ui font-semibold text-[var(--saffron)] tabular-nums shrink-0">
                          {pct}%
                        </span>
                      </div>
                      <p className="text-xs font-display font-medium text-[var(--ink-primary)] truncate">
                        {g.title}
                      </p>
                      <div className="h-1 w-full rounded-full bg-[var(--border-subtle)] overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{ width: `${pct}%`, backgroundColor: 'var(--saffron)' }}
                        />
                      </div>
                      <p className="text-[11px] font-sans-ui text-[var(--ink-muted)] tabular-nums">
                        Verse {idx + 1} of {total} · Resume →
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </section>
      )}

      {/* Saved Bookmarks Scoped Per Universe */}
      <section className="space-y-3.5">
        <h2 className="text-lg font-display font-semibold text-[var(--ink-primary)] flex items-center gap-2">
          <Bookmark className="w-4 h-4 text-[var(--gold)]" /> Saved Bookmarks ({savedTotal})
        </h2>

        {universe === 'sangam' ? (
          bookmarkedDoctrines.length === 0 ? (
            <div className="matrix-panel-subtle rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4">
              <p className="text-xs font-sans-ui text-[var(--ink-muted)]">
                No Sangam doctrines saved yet. Open Doctrines to bookmark contemplative treatises.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('sanctum', { sangamTab: 'doctrines' })}
                className="min-h-[40px] px-4 rounded-full border border-[var(--border-hairline)] text-xs font-sans-ui font-medium text-[var(--gold)] whitespace-nowrap cursor-pointer"
              >
                Explore Doctrines
              </button>
            </div>
          ) : (
            <div className="space-y-3.5">
              {bookmarkedDoctrines.map((doc) => (
                <div key={doc.id} className="matrix-panel rounded-2xl p-5 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => onNavigate('sanctum', { sangamTab: 'doctrines' })}
                      className="inline-flex items-center gap-1.5 min-h-[36px] text-xs font-sans-ui font-medium text-[var(--gold)] hover:underline cursor-pointer"
                    >
                      <BookOpen className="w-3.5 h-3.5" /> {doc.title}
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleBookmark(`sangam-doc:${doc.id}`)}
                      className="w-9 h-9 flex items-center justify-center rounded-full text-[var(--ink-muted)] hover:text-[var(--ink-primary)] cursor-pointer"
                      aria-label="Remove doctrine bookmark"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="font-devanagari text-sm text-[var(--gold-bright)]">{doc.sanskrit}</p>
                  <p className="text-xs sm:text-sm font-sans-ui text-[var(--ink-secondary)]">
                    {defaultLanguage === 'hindi' ? doc.summaryHi : doc.summaryEn}
                  </p>
                </div>
              ))}
            </div>
          )
        ) : bookmarkedEntries.length === 0 ? (
          <p className="text-xs font-sans-ui text-[var(--ink-muted)] matrix-panel-subtle rounded-2xl p-5">
            No {universe === 'shakti' ? 'Shakti' : 'Shiv'} verses bookmarked yet. Tap the bookmark icon inside the Book Reader to save passages here.
          </p>
        ) : (
          <div className="space-y-3.5">
            {bookmarkedEntries.map(({ granthaId, granthaTitle, verse }) => (
              <div key={verse.id} className="matrix-panel rounded-2xl p-5 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => onOpenGrantha(granthaId)}
                    className="inline-flex items-center gap-1.5 min-h-[36px] text-xs font-sans-ui font-medium text-[var(--gold)] hover:underline cursor-pointer"
                  >
                    <BookOpen className="w-3.5 h-3.5" /> {granthaTitle} · {verse.number}
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleBookmark(verse.id)}
                    className="w-9 h-9 flex items-center justify-center rounded-full text-[var(--ink-muted)] hover:text-[var(--ink-primary)] cursor-pointer"
                    aria-label="Remove bookmark"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                {universe === 'shiva' && isTranslatedFromTamil(verse) && (
                  <p className="text-[11px] font-sans-ui font-medium text-[var(--gold)]">
                    Sanskrit Translation (from Tamil):
                  </p>
                )}

                <p className="font-devanagari text-base sm:text-lg text-[var(--ink-primary)] leading-relaxed text-center whitespace-pre-line">
                  {universe === 'shiva' ? getReadableVerseText(verse) : verse.sanskrit}
                </p>

                <div
                  className="opacity-55"
                  style={{ '--pb-ornament': 'var(--gold)' } as React.CSSProperties}
                >
                  <SmallDiamondRule />
                </div>

                {defaultLanguage === 'hindi' ? (
                  <p className="font-devanagari text-xs sm:text-sm text-[var(--ink-secondary)] text-center">
                    {verse.hindi}
                  </p>
                ) : (
                  <p className="text-xs sm:text-sm font-serif-editorial text-[var(--ink-secondary)] text-center">
                    {verse.english}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Personal Study Notes Scoped Per Universe */}
      <section className="space-y-3.5">
        <h2 className="text-lg font-display font-semibold text-[var(--ink-primary)]">
          Study Notes ({notes.length})
        </h2>

        <div className="matrix-panel rounded-2xl p-4 sm:p-5 space-y-2.5">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Note heading (e.g. Prakāśa & Vimarśa)"
            className="w-full min-h-[42px] rounded-xl bg-[var(--surface-subtle)] border border-[var(--border-subtle)] px-3.5 py-2 text-xs font-sans-ui text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:outline-none focus:border-[var(--saffron)]"
          />
          <textarea
            value={body}
            onChange={(e) => setBody(e.target.value)}
            rows={2}
            placeholder={`Write a personal ${universe} reflection stored offline on this device...`}
            className="w-full rounded-xl bg-[var(--surface-subtle)] border border-[var(--border-subtle)] px-3.5 py-2.5 text-xs font-sans-ui text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:outline-none focus:border-[var(--saffron)]"
          />
          <button
            type="button"
            onClick={() => {
              if (title.trim() && body.trim()) {
                onAddNote(title.trim(), body.trim());
                setTitle('');
                setBody('');
              }
            }}
            className="inline-flex items-center gap-1.5 min-h-[42px] px-4 rounded-full bg-[var(--saffron)] text-[var(--saffron-ink)] text-xs font-sans-ui font-semibold cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" /> Add Note
          </button>
        </div>

        <div className="space-y-3">
          {notes.map((n) => (
            <div key={n.id} className="matrix-panel-subtle rounded-2xl p-4 space-y-1.5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-sm font-sans-ui font-semibold text-[var(--ink-primary)]">
                    {n.title}
                  </h3>
                  {n.relatedRef && (
                    <p className="text-[10px] font-sans-ui text-[var(--gold)]">{n.relatedRef}</p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => onDeleteNote(n.id)}
                  className="w-9 h-9 flex items-center justify-center rounded-full text-[var(--ink-muted)] hover:text-[var(--ink-primary)] cursor-pointer"
                  aria-label="Delete note"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <p className="text-xs font-sans-ui text-[var(--ink-secondary)] leading-relaxed whitespace-pre-wrap">
                {n.body}
              </p>
              <p className="text-[10px] font-sans-ui text-[var(--ink-muted)] tabular-nums">
                {new Date(n.updatedAt).toLocaleDateString()}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
