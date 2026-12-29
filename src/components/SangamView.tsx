import { Suspense, lazy, memo, useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  ChevronDown,
  ChevronUp,
  Layers,
  Sparkles,
} from 'lucide-react';
import { ShaivaMatrixEmblem } from './CosmicIcons';
import { CornerBrackets } from './CosmicOrnaments';
import { LotusScrollDivider } from './BookOrnaments';
import { TattvaEvolutionGraph } from './TattvaEvolutionGraph';
import { resonanceControl } from '../three/resonanceState';

const CosmologicalMonolithHero = lazy(() =>
  import('./CosmologicalMonolithHero').then((m) => ({ default: m.CosmologicalMonolithHero }))
);
import {
  SANGAM_36_TATTVA_BRIDGES,
  SANGAM_CONFLUENCE_LINKS,
  SANGAM_DOCTRINES,
} from '../data/sangamData';
import {
  type AppView,
  type ShaktiRealmId,
  type ShaivaRealmId,
  type TattvaDivision,
} from '../types/shiva';

export type SangamTabId = 'tattvas' | 'doctrines' | 'confluences';

interface SangamViewProps {
  mode: 'sanctum' | 'confluence';
  activeTab: SangamTabId;
  onChangeTab: (tab: SangamTabId) => void;
  defaultLanguage: 'hindi' | 'english';
  bookmarks: string[];
  onToggleBookmark: (id: string) => void;
  onNavigateLocal: (view: AppView) => void;
  onNavigateAcrossUniverse: (
    targetUniverse: 'shiva' | 'shakti',
    opts: {
      realmId?: ShaivaRealmId | ShaktiRealmId;
      granthaId?: string;
    }
  ) => void;
}

const TATTVA_TIERS: {
  id: 'all' | TattvaDivision;
  label: string;
  range: string;
}[] = [
  { id: 'all', label: 'All 36 Tattvas', range: '1–36' },
  { id: 'Śuddha (Pure)', label: 'Śuddha', range: '1–5' },
  { id: 'Śuddha-Aśuddha (Mixed)', label: 'Śuddha-Aśuddha', range: '6–12' },
  { id: 'Aśuddha (Manifest)', label: 'Aśuddha', range: '13–36' },
];

export const SangamView = memo(function SangamView({
  mode,
  activeTab,
  onChangeTab,
  defaultLanguage,
  bookmarks,
  onToggleBookmark,
  onNavigateLocal,
  onNavigateAcrossUniverse,
}: SangamViewProps) {
  const [tierFilter, setTierFilter] = useState<'all' | TattvaDivision>('all');
  const [expandedTattva, setExpandedTattva] = useState<number>(1);
  const [lang, setLang] = useState<'hindi' | 'english'>(defaultLanguage);
  const bookmarkSet = useMemo(() => new Set(bookmarks), [bookmarks]);

  useEffect(() => {
    setLang(defaultLanguage);
  }, [defaultLanguage]);

  const visibleTattvas = useMemo(() => {
    if (tierFilter === 'all') return SANGAM_36_TATTVA_BRIDGES;
    return SANGAM_36_TATTVA_BRIDGES.filter((t) => t.division === tierFilter);
  }, [tierFilter]);

  const activeGraphTattva = expandedTattva >= 1 && expandedTattva <= 36 ? expandedTattva : 1;

  const handleTierChange = (nextTier: 'all' | TattvaDivision) => {
    setTierFilter(nextTier);
    if (nextTier === 'Śuddha (Pure)' && (activeGraphTattva < 1 || activeGraphTattva > 5)) {
      setExpandedTattva(1);
    } else if (nextTier === 'Śuddha-Aśuddha (Mixed)' && (activeGraphTattva < 6 || activeGraphTattva > 12)) {
      setExpandedTattva(6);
    } else if (nextTier === 'Aśuddha (Manifest)' && activeGraphTattva < 13) {
      setExpandedTattva(13);
    }
  };

  return (
    <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-3 sm:pt-5 pb-[calc(6.25rem+env(safe-area-inset-bottom,0px))] space-y-5 sm:space-y-7">
      {/* Compact Confluence Bar (Confluence mode only; Sanctum mode shows integrated HUD) */}
      {mode !== 'sanctum' && (
        <header className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <ShaivaMatrixEmblem universe="sangam" className="w-8 h-8 shrink-0" />
            <div className="min-w-0">
              <span className="font-display text-base font-semibold tracking-[0.12em] text-gold-sculpted whitespace-nowrap block leading-tight">
                CONFLUENCE BRIDGE
              </span>
              <span className="text-[11px] font-sans-ui text-[var(--ink-muted)] block truncate">
                ३६ तत्व सेतु · Dual-Pole Study
              </span>
            </div>
          </div>

          <div
            className="inline-flex items-center p-0.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface)] shrink-0"
            role="group"
            aria-label="Sangam exposition language"
          >
            <button
              type="button"
              onClick={() => setLang('hindi')}
              className={`min-h-[36px] px-2.5 rounded-[9px] text-[11px] font-sans-ui font-medium whitespace-nowrap cursor-pointer transition-colors ${
                lang === 'hindi'
                  ? 'bg-[var(--saffron)] text-[var(--saffron-ink)] font-semibold'
                  : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
              }`}
            >
              हिन्दी
            </button>
            <button
              type="button"
              onClick={() => setLang('english')}
              className={`min-h-[36px] px-2.5 rounded-[9px] text-[11px] font-sans-ui font-medium whitespace-nowrap cursor-pointer transition-colors ${
                lang === 'english'
                  ? 'bg-[var(--saffron)] text-[var(--saffron-ink)] font-semibold'
                  : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
              }`}
            >
              EN
            </button>
          </div>
        </header>
      )}

      {/* Dual-Tone Native App Confluence Shrine */}
      {mode === 'sanctum' && (
        <section
          aria-label="Śiva-Śakti Sangam Shrine"
          className="relative rounded-[24px] overflow-hidden border border-[#D9B066]/38 bg-[#07050C] text-[#F6EEE4] shadow-[0_20px_52px_rgba(4,6,14,0.48)]"
        >
          <div className="absolute inset-0">
            <Suspense fallback={null}>
              <CosmologicalMonolithHero universe="sangam" variant="hero" interactive />
            </Suspense>
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 md:hidden"
            style={{
              background:
                'linear-gradient(180deg, rgba(8,6,14,0.52) 0%, rgba(8,6,14,0.08) 18%, transparent 50%, rgba(8,6,14,0.82) 72%, rgba(8,6,14,0.96) 100%)',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none hidden md:block absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, rgba(8,6,14,0.90) 0%, rgba(8,6,14,0.68) 34%, rgba(8,6,14,0.22) 56%, transparent 78%)',
            }}
          />

          <div className="pointer-events-none relative z-10 grid grid-cols-1 md:grid-cols-12 min-h-[468px] sm:min-h-[488px] md:min-h-[460px] lg:min-h-[490px]">
            <div className="md:col-span-7 lg:col-span-6 xl:col-span-5 flex flex-col justify-between md:justify-center p-4 sm:p-7 lg:p-9 gap-6 min-w-0">
              {/* Mobile Top Bar (Leaves central 3D dual-aspect Shivalinga open) */}
              <div className="flex md:hidden items-center justify-between gap-3 pointer-events-auto w-full min-w-0">
                <div className="flex items-center gap-2 text-xs leading-none drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)] min-w-0">
                  <span className="font-devanagari text-[13px] leading-snug text-[#F3D49B] truncate">
                    शिव-शक्त्योरभेदः
                  </span>
                  <span aria-hidden="true" className="text-white/30 shrink-0">
                    ·
                  </span>
                  <span className="font-sans-ui font-medium text-[#D4C5BC] tabular-nums shrink-0">
                    36 Tattvas
                  </span>
                </div>

                <div
                  className="inline-flex items-center p-0.5 rounded-xl border border-white/15 bg-[#0A0712]/72 backdrop-blur-md shrink-0"
                  role="group"
                  aria-label="Sangam exposition language"
                >
                  <button
                    type="button"
                    onClick={() => setLang('hindi')}
                    className={`min-h-[34px] px-2.5 rounded-[9px] text-[11px] font-sans-ui font-medium cursor-pointer transition-colors ${
                      lang === 'hindi' ? 'bg-[#DF6C47] text-[#FFF8F2] font-semibold' : 'text-[#D4C5BC]'
                    }`}
                  >
                    हिन्दी
                  </button>
                  <button
                    type="button"
                    onClick={() => setLang('english')}
                    className={`min-h-[34px] px-2.5 rounded-[9px] text-[11px] font-sans-ui font-medium cursor-pointer transition-colors ${
                      lang === 'english' ? 'bg-[#DF6C47] text-[#FFF8F2] font-semibold' : 'text-[#D4C5BC]'
                    }`}
                  >
                    EN
                  </button>
                </div>
              </div>

              {/* Unified Title, Subtitle & CTA Action Stack */}
              <div className="pointer-events-auto mt-auto md:mt-0 w-full max-w-[432px] flex flex-col items-start gap-4 md:gap-5 min-w-0">
                <div className="flex flex-col gap-1.5 sm:gap-2 w-full">
                  <div className="hidden md:flex items-center justify-between gap-3 w-full">
                    <div className="flex items-center gap-2 text-xs leading-none min-w-0">
                      <span className="font-devanagari text-[13px] leading-snug text-[#F3D49B] truncate">
                        प्रकाश-विमर्श सामरस्यम्
                      </span>
                      <span aria-hidden="true" className="text-white/30 shrink-0">
                        ·
                      </span>
                      <span className="font-sans-ui font-medium text-[#D4C5BC] tabular-nums shrink-0">
                        36 Tattvas
                      </span>
                    </div>

                    <div
                      className="inline-flex items-center p-0.5 rounded-xl border border-white/14 bg-white/[0.05] shrink-0"
                      role="group"
                      aria-label="Sangam exposition language"
                    >
                      <button
                        type="button"
                        onClick={() => setLang('hindi')}
                        className={`min-h-[30px] px-2.5 rounded-[8px] text-[11px] font-sans-ui font-medium cursor-pointer transition-colors ${
                          lang === 'hindi' ? 'bg-[#DF6C47] text-[#FFF8F2] font-semibold' : 'text-[#D4C5BC]'
                        }`}
                      >
                        हिन्दी
                      </button>
                      <button
                        type="button"
                        onClick={() => setLang('english')}
                        className={`min-h-[30px] px-2.5 rounded-[8px] text-[11px] font-sans-ui font-medium cursor-pointer transition-colors ${
                          lang === 'english' ? 'bg-[#DF6C47] text-[#FFF8F2] font-semibold' : 'text-[#D4C5BC]'
                        }`}
                      >
                        EN
                      </button>
                    </div>
                  </div>

                  <h1 className="text-[24px] sm:text-[28px] lg:text-[32px] font-display font-semibold tracking-[0.02em] text-[#FBF2E2] leading-[1.14]">
                    Śiva–Śakti Sangam
                  </h1>

                  <p className="text-[13px] sm:text-sm font-sans-ui text-[#D4C5BC] leading-[1.55] max-w-[36ch]">
                    Non-dual confluence of Prakāśa and Vimarśa across the 36 cosmic principles.
                  </p>
                </div>

                <div className="grid grid-cols-2 sm:inline-flex sm:flex-wrap items-center gap-2.5 sm:gap-3 w-full sm:w-auto">
                  <button
                    type="button"
                    onClick={() => {
                      resonanceControl.pulseNode({ universe: 'sangam', chapterIdx: 0, intensity: 1.0 });
                      onChangeTab('tattvas');
                    }}
                    className="inline-flex items-center justify-center gap-1.5 sm:gap-2 min-h-[44px] px-2.5 sm:px-5 rounded-xl bg-[#DF6C47] text-[#FFF8F2] text-xs sm:text-[13px] font-sans-ui font-semibold whitespace-nowrap transition-opacity hover:opacity-92 cursor-pointer active:scale-[0.98]"
                  >
                    <Layers className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                    36 Tattvas
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigateLocal('sadhana')}
                    className="inline-flex items-center justify-center gap-1.5 sm:gap-2 min-h-[44px] px-2.5 sm:px-4 rounded-xl border border-white/16 bg-white/[0.06] backdrop-blur-sm text-xs sm:text-[13px] font-sans-ui font-medium text-[#F3D49B] hover:border-[#D9B066]/55 hover:bg-white/[0.10] transition-colors whitespace-nowrap cursor-pointer active:scale-[0.98]"
                  >
                    <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                    Sadhana
                  </button>
                </div>
              </div>
            </div>

            <div aria-hidden="true" className="hidden md:block md:col-span-5 lg:col-span-6 xl:col-span-7" />
          </div>
        </section>
      )}

      {/* Three Sangam Chambers Switcher */}
      <div
        className="grid grid-cols-3 p-1 rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface)] gap-1"
        role="tablist"
        aria-label="Sangam exploration tabs"
      >
        {(
          [
            { id: 'tattvas', label: 'Tattvas (36)' },
            { id: 'doctrines', label: `Doctrines (${SANGAM_DOCTRINES.length})` },
            { id: 'confluences', label: `Links (${SANGAM_CONFLUENCE_LINKS.length})` },
          ] as const
        ).map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onChangeTab(tab.id)}
              className={`min-h-[40px] px-1.5 sm:px-3 rounded-xl text-[11px] sm:text-xs font-sans-ui font-medium whitespace-nowrap transition-colors cursor-pointer ${
                active
                  ? 'bg-[var(--saffron)] text-[var(--saffron-ink)] font-semibold'
                  : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* TAB 1: 36 TATTVAS DUAL-POLE BRIDGE MAPPING */}
      {activeTab === 'tattvas' && (
        <section className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <p className="text-xs font-devanagari text-[var(--gold)]">
                षट्त्रिंशत् तत्व समन्वयः · Śiva–Śakti Cosmology Map
              </p>
              <h2 className="text-xl sm:text-2xl font-display font-semibold text-gold-sculpted">
                36 Tattvas Bridge Mapping
              </h2>
            </div>
            <p className="text-[11px] font-sans-ui text-[var(--ink-muted)]">
              Tap any Tattva to compare Śiva Prakāśa &amp; Śakti Vimarśa
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {TATTVA_TIERS.map((tier) => {
              const active = tierFilter === tier.id;
              return (
                <button
                  key={tier.id}
                  type="button"
                  onClick={() => handleTierChange(tier.id)}
                  className={`min-h-[38px] px-3.5 rounded-xl text-xs font-sans-ui border transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'border-[var(--saffron)] bg-[var(--saffron-soft)] text-[var(--ink-primary)] font-semibold'
                      : 'border-[var(--border-subtle)] bg-[var(--surface-subtle)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  {tier.label} · {tier.range}
                </button>
              );
            })}
          </div>

          <TattvaEvolutionGraph
            selectedTattva={activeGraphTattva}
            onSelectTattva={(num) => {
              resonanceControl.pulseNode({ universe: 'sangam', chapterIdx: num, intensity: 0.9 });
              setExpandedTattva(num);
            }}
            tierFilter={tierFilter}
            lang={lang}
            onNavigateAcrossUniverse={onNavigateAcrossUniverse}
          />

          <div className="space-y-3">
            {visibleTattvas.map((t) => {
              const open = expandedTattva === t.number;
              return (
                <article
                  key={t.number}
                  className={`rounded-2xl transition-colors overflow-hidden border ${
                    open
                      ? 'matrix-panel border-[var(--gold)]'
                      : 'matrix-panel-subtle hover:border-[var(--border-hairline)]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => {
                      resonanceControl.pulseNode({ universe: 'sangam', chapterIdx: t.number, intensity: 0.85 });
                      setExpandedTattva(open ? -1 : t.number);
                    }}
                    className="w-full px-4 sm:px-5 py-3.5 flex items-center justify-between gap-3 text-left cursor-pointer"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-9 h-9 rounded-full node-medallion flex items-center justify-center text-xs font-display font-semibold text-[var(--gold-bright)] tabular-nums shrink-0">
                        {t.number}
                      </span>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-baseline gap-x-2">
                          <h3 className="text-sm sm:text-base font-display font-semibold text-[var(--ink-primary)]">
                            {t.name}
                          </h3>
                          <span className="font-devanagari text-xs sm:text-sm text-[var(--gold)]">
                            {t.sanskrit}
                          </span>
                        </div>
                        <p className="text-[11px] font-sans-ui text-[var(--ink-muted)] truncate">
                          {t.shivaPoleTitle} ↔ {t.shaktiPoleTitle}
                        </p>
                      </div>
                    </div>

                    <span className="text-[var(--gold)] shrink-0">
                      {open ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </span>
                  </button>

                  {open && (
                    <div className="px-4 sm:px-5 pb-5 pt-1 border-t border-[var(--border-subtle)] space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
                        {/* Shiv Pole */}
                        <div className="rounded-xl p-3.5 bg-[#0B0D14]/70 border border-[#C9A255]/35 text-[#F4EDE0] space-y-2">
                          <div className="flex items-baseline justify-between gap-2">
                            <span className="text-[10.5px] font-sans-ui uppercase tracking-wider text-[#C9A255] font-semibold">
                              Śiva · Prakāśa Pole
                            </span>
                            <span className="text-[10.5px] font-sans-ui text-[#A6B0BE]">
                              Still Witness
                            </span>
                          </div>
                          <h4 className="text-sm font-display font-semibold text-[#F7E8C6]">
                            {t.shivaPoleTitle}
                          </h4>
                          <p className="text-xs font-sans-ui text-[#CEC5B4] leading-relaxed">
                            {lang === 'hindi' ? t.shivaPoleHi : t.shivaPoleEn}
                          </p>
                          <button
                            type="button"
                            onClick={() =>
                              onNavigateAcrossUniverse('shiva', { granthaId: t.shivaGranthaId })
                            }
                            className="inline-flex items-center gap-1.5 min-h-[38px] text-xs font-sans-ui font-semibold text-[#E5C784] hover:text-white cursor-pointer"
                          >
                            Read in Shiv Universe →
                          </button>
                        </div>

                        {/* Shakti Pole */}
                        <div className="rounded-xl p-3.5 bg-[#140912]/75 border border-[#E0533C]/40 text-[#F8EDE6] space-y-2">
                          <div className="flex items-baseline justify-between gap-2">
                            <span className="text-[10.5px] font-sans-ui uppercase tracking-wider text-[#E0533C] font-semibold">
                              Śakti · Vimarśa Pole
                            </span>
                            <span className="text-[10.5px] font-sans-ui text-[#C89BA6]">
                              Living Energy
                            </span>
                          </div>
                          <h4 className="text-sm font-display font-semibold text-[#F6DC9D]">
                            {t.shaktiPoleTitle}
                          </h4>
                          <p className="text-xs font-sans-ui text-[#D9C3BE] leading-relaxed">
                            {lang === 'hindi' ? t.shaktiPoleHi : t.shaktiPoleEn}
                          </p>
                          <button
                            type="button"
                            onClick={() =>
                              onNavigateAcrossUniverse('shakti', { granthaId: t.shaktiGranthaId })
                            }
                            className="inline-flex items-center gap-1.5 min-h-[38px] text-xs font-sans-ui font-semibold text-[#E6C27A] hover:text-white cursor-pointer"
                          >
                            Read in Shakti Universe →
                          </button>
                        </div>
                      </div>

                      <div className="rounded-xl p-3.5 bg-[var(--surface-subtle)] border border-[var(--border-hairline)] space-y-1">
                        <p className="text-[11px] font-sans-ui font-semibold text-[var(--gold)]">
                          Sangam Synthesis · सामरस्य भाव
                        </p>
                        <p
                          className={`text-xs sm:text-sm leading-relaxed text-[var(--ink-primary)] ${
                            lang === 'hindi' ? 'font-devanagari' : 'font-serif-editorial'
                          }`}
                        >
                          {lang === 'hindi' ? t.sangamSynthesisHi : t.sangamSynthesisEn}
                        </p>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </section>
      )}

      {/* TAB 2: DOCTRINE NOTES (PRAKASHA-VIMARSHA, ABHEDA, ARDHANARISHVARA, KUNDALINI) */}
      {activeTab === 'doctrines' && (
        <section className="space-y-5">
          <div>
            <p className="text-xs font-devanagari text-[var(--gold)]">
              सिद्धान्त-विवेकः · Contemplative Treatises
            </p>
            <h2 className="text-xl sm:text-2xl font-display font-semibold text-gold-sculpted">
              Śiva–Śakti Doctrines
            </h2>
          </div>

          <div className="space-y-5">
            {SANGAM_DOCTRINES.map((doc) => {
              const bookmarkKey = `sangam-doc:${doc.id}`;
              const isBookmarked = bookmarkSet.has(bookmarkKey);
              return (
                <article
                  key={doc.id}
                  className="relative matrix-plaque rounded-[24px] p-5 sm:p-7 space-y-4 overflow-hidden"
                >
                  <CornerBrackets />
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-0.5 min-w-0">
                      <p className="font-devanagari text-xs text-[var(--gold)]">{doc.sanskrit}</p>
                      <h3 className="text-lg sm:text-xl font-display font-semibold text-[var(--ink-primary)]">
                        {doc.title}
                      </h3>
                      <p className="text-xs font-sans-ui text-[var(--ink-muted)]">{doc.subtitle}</p>
                    </div>

                    <button
                      type="button"
                      onClick={() => onToggleBookmark(bookmarkKey)}
                      className={`inline-flex items-center justify-center w-10 h-10 rounded-full border transition-colors shrink-0 cursor-pointer ${
                        isBookmarked
                          ? 'border-[var(--saffron)] bg-[var(--saffron-soft)] text-[var(--saffron)]'
                          : 'border-[var(--border-hairline)] text-[var(--gold)] hover:text-[var(--ink-primary)]'
                      }`}
                      aria-label={isBookmarked ? 'Remove doctrine bookmark' : 'Bookmark doctrine'}
                    >
                      {isBookmarked ? (
                        <BookmarkCheck className="w-4 h-4" />
                      ) : (
                        <Bookmark className="w-4 h-4" />
                      )}
                    </button>
                  </div>

                  <p
                    className={`text-sm font-medium text-[var(--gold-bright)] leading-relaxed ${
                      lang === 'hindi' ? 'font-devanagari' : 'font-serif-editorial italic text-base'
                    }`}
                  >
                    {lang === 'hindi' ? doc.summaryHi : doc.summaryEn}
                  </p>

                  <div className="opacity-65" style={{ '--pb-ornament': 'var(--gold)' } as React.CSSProperties}>
                    <LotusScrollDivider wide />
                  </div>

                  <p
                    className={`text-xs sm:text-sm text-[var(--ink-secondary)] leading-relaxed ${
                      lang === 'hindi' ? 'font-devanagari' : 'font-sans-ui'
                    }`}
                  >
                    {lang === 'hindi' ? doc.bodyHi : doc.bodyEn}
                  </p>

                  <div className="rounded-xl p-3.5 bg-[var(--surface-subtle)] border border-[var(--border-subtle)] space-y-1">
                    <p className="text-[11px] font-sans-ui font-semibold text-[var(--gold)]">
                      Contemplative Key
                    </p>
                    <p className="text-xs font-sans-ui text-[var(--ink-secondary)]">
                      {lang === 'hindi' ? doc.contemplationHi : doc.contemplationEn}
                    </p>
                  </div>

                  {/* Explicit User-Click Cross-Universe Links (Never Automatic) */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                    <button
                      type="button"
                      onClick={() =>
                        onNavigateAcrossUniverse('shiva', {
                          granthaId: doc.primarySourceShiva.granthaId,
                        })
                      }
                      className="flex items-center justify-between gap-2 min-h-[46px] px-4 py-2.5 rounded-xl border border-[#C9A255]/45 bg-[#0B0D14]/80 text-left text-[#F4EDE0] hover:border-[#D9822B] transition-colors cursor-pointer"
                    >
                      <div className="min-w-0">
                        <p className="text-[10px] font-sans-ui text-[#C9A255]">
                          Open in Shiv Universe
                        </p>
                        <p className="text-xs font-display font-semibold truncate">
                          {doc.primarySourceShiva.label} · {doc.primarySourceShiva.verseRef}
                        </p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-[#D9822B] shrink-0" />
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        onNavigateAcrossUniverse('shakti', {
                          granthaId: doc.primarySourceShakti.granthaId,
                        })
                      }
                      className="flex items-center justify-between gap-2 min-h-[46px] px-4 py-2.5 rounded-xl border border-[#E0533C]/45 bg-[#140912]/80 text-left text-[#F8EDE6] hover:border-[#E6C27A] transition-colors cursor-pointer"
                    >
                      <div className="min-w-0">
                        <p className="text-[10px] font-sans-ui text-[#E0533C]">
                          Open in Shakti Universe
                        </p>
                        <p className="text-xs font-display font-semibold truncate">
                          {doc.primarySourceShakti.label} · {doc.primarySourceShakti.verseRef}
                        </p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-[#E6C27A] shrink-0" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}

      {/* TAB 3: SACRED CONFLUENCE CROSS-LINKS */}
      {activeTab === 'confluences' && (
        <section className="space-y-5">
          <div>
            <p className="text-xs font-devanagari text-[var(--gold)]">
              शास्त्र-संगम सेतु · Parallel Primary Passages
            </p>
            <h2 className="text-xl sm:text-2xl font-display font-semibold text-gold-sculpted">
              Sacred Confluence Cross-Links
            </h2>
            <p className="text-xs font-sans-ui text-[var(--ink-muted)] mt-1">
              Side-by-side canonical dialogues uniting Shiv Granths and Shakti Granths without merging their independent libraries. Click either card to enter that universe directly.
            </p>
          </div>

          <div className="space-y-4">
            {SANGAM_CONFLUENCE_LINKS.map((link) => (
              <article key={link.id} className="matrix-panel rounded-2xl p-5 space-y-4">
                <div className="space-y-1">
                  <p className="font-devanagari text-xs text-[var(--gold)]">{link.sanskrit}</p>
                  <h3 className="text-base sm:text-lg font-display font-semibold text-[var(--ink-primary)]">
                    {link.theme}
                  </h3>
                  <p className="text-xs sm:text-sm font-sans-ui text-[var(--ink-secondary)] leading-relaxed">
                    {lang === 'hindi' ? link.dialogueHi : link.dialogueEn}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      onNavigateAcrossUniverse('shiva', {
                        realmId: link.shivaTarget.realmId,
                        granthaId: link.shivaTarget.granthaId,
                      })
                    }
                    className="group p-4 rounded-xl border border-[#C9A255]/45 bg-[#0B0D14]/88 text-left text-[#F4EDE0] hover:border-[#D9822B] transition-colors cursor-pointer space-y-1"
                  >
                    <p className="text-[10px] font-sans-ui text-[#C9A255] uppercase tracking-wider font-semibold">
                      Shiv Library Target · Click to Switch
                    </p>
                    <p className="font-devanagari text-sm font-semibold text-[#F7E8C6]">
                      {link.shivaTarget.sanskritTitle}
                    </p>
                    <p className="text-xs font-display text-[#E5C784]">{link.shivaTarget.title}</p>
                    <div className="pt-1 flex items-center justify-between text-[11px] font-sans-ui text-[#A6B0BE]">
                      <span className="truncate">{link.shivaTarget.anchorNote}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#D9822B] shrink-0 group-hover:translate-x-0.5 transition-transform" />
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      onNavigateAcrossUniverse('shakti', {
                        realmId: link.shaktiTarget.realmId,
                        granthaId: link.shaktiTarget.granthaId,
                      })
                    }
                    className="group p-4 rounded-xl border border-[#E0533C]/45 bg-[#140912]/88 text-left text-[#F8EDE6] hover:border-[#E6C27A] transition-colors cursor-pointer space-y-1"
                  >
                    <p className="text-[10px] font-sans-ui text-[#E0533C] uppercase tracking-wider font-semibold">
                      Shakti Library Target · Click to Switch
                    </p>
                    <p className="font-devanagari text-sm font-semibold text-[#F6DC9D]">
                      {link.shaktiTarget.sanskritTitle}
                    </p>
                    <p className="text-xs font-display text-[#E6C27A]">{link.shaktiTarget.title}</p>
                    <div className="pt-1 flex items-center justify-between text-[11px] font-sans-ui text-[#C89BA6]">
                      <span className="truncate">{link.shaktiTarget.anchorNote}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#E0533C] shrink-0 group-hover:translate-x-0.5 transition-transform" />
                    </div>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  );
});
