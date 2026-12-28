import { useEffect, useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { SHAKTI_CATALOG, SHIVA_CATALOG } from '../data/sanctumCatalog';
import {
  getDisplaySanskritTitle,
  getReadableVerseText,
  isTranslatedFromTamil,
} from '../data/granthaTextUtils';
import {
  type LoadedShaktiCorpus,
  type LoadedShivaCorpus,
  getCachedFullShaktiCorpus,
  getCachedFullShivaCorpus,
  loadShaktiCorpus,
  loadShivaCorpus,
} from '../data/corpusLoader';
import { SHAKTI_CONCEPT_ARTICLES, SHAKTI_MANTRAS, SHAKTI_REALMS } from '../data/shaktiRealms';
import {
  SANGAM_36_TATTVA_BRIDGES,
  SANGAM_CONFLUENCE_LINKS,
  SANGAM_DOCTRINES,
  SANGAM_MANTRAS,
} from '../data/sangamData';
import { REALM_SCENE_ART, SHAKTI_REALM_SCENE_ART } from '../data/shivaWorldArt';
import { TWELVE_JYOTIRLINGAS, THIRTY_SIX_TATTVAS } from '../data/universeData';
import { TWENTY_EIGHT_AGAMAS } from '../data/agamaData';
import {
  ACHARYA_LINEAGES,
  MANTRA_VIDYA_LIST,
  SHAIVA_REALMS,
  SHIVA_CONCEPT_ARTICLES,
} from '../data/matrixData';
import {
  type AppView,
  type ShaktiRealmId,
  type ShaivaRealmId,
  type UniverseId,
} from '../types/shiva';

interface AstralSearchModalProps {
  universe: UniverseId;
  onClose: () => void;
  onNavigate: (
    view: AppView,
    opts?: {
      realmId?: ShaivaRealmId | ShaktiRealmId;
      granthaId?: string;
      archiveRecordId?: string;
      sangamTab?: 'tattvas' | 'doctrines' | 'confluences';
    }
  ) => void;
}

type SearchFilter =
  | 'All'
  | 'Granths'
  | 'Traditions'
  | 'Mantras'
  | 'Tattvas'
  | 'Acharyas'
  | 'Doctrines'
  | 'Cross-Links';

const SHIVA_DISCOVERY_REALMS: ShaivaRealmId[] = [
  'vedic-shaiva',
  'kashmir-shaivism',
  'shaiva-puranas',
  'tamil-shaiva',
  'nath-shaiva',
];

const SHAKTI_DISCOVERY_REALMS: ShaktiRealmId[] = [
  'sri-vidya',
  'kali-kula',
  'devi-puranas',
  'shakta-upanishads',
  'shakta-tantra',
];

export function AstralSearchModal({ universe, onClose, onNavigate }: AstralSearchModalProps) {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<SearchFilter>('All');
  const [shivaData, setShivaData] = useState<LoadedShivaCorpus | null>(() =>
    getCachedFullShivaCorpus()
  );
  const [shaktiData, setShaktiData] = useState<LoadedShaktiCorpus | null>(() =>
    getCachedFullShaktiCorpus()
  );

  const needsFullVerseSearch =
    query.trim().length >= 2 && (filter === 'All' || filter === 'Granths');

  useEffect(() => {
    if (!needsFullVerseSearch) return;
    let cancelled = false;
    if (universe === 'shiva' && !shivaData) {
      void loadShivaCorpus().then((loaded) => {
        if (!cancelled) setShivaData(loaded);
      });
    } else if (universe === 'shakti' && !shaktiData) {
      void loadShaktiCorpus().then((loaded) => {
        if (!cancelled) setShaktiData(loaded);
      });
    }
    return () => {
      cancelled = true;
    };
  }, [needsFullVerseSearch, universe, shivaData, shaktiData]);

  const filters: SearchFilter[] = useMemo(() => {
    if (universe === 'shakti') return ['All', 'Granths', 'Traditions', 'Mantras'];
    if (universe === 'sangam') return ['All', 'Tattvas', 'Doctrines', 'Cross-Links', 'Mantras'];
    return ['All', 'Granths', 'Traditions', 'Mantras', 'Tattvas', 'Acharyas'];
  }, [universe]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list: {
      id: string;
      group: SearchFilter;
      title: string;
      sanskrit: string;
      meta: string;
      go: () => void;
    }[] = [];

    if (universe === 'shiva') {
      if (filter === 'All' || filter === 'Granths') {
        if (shivaData) {
          for (const g of shivaData.granthas) {
            const readableTitle = getDisplaySanskritTitle(g);
            if (
              !q ||
              g.title.toLowerCase().includes(q) ||
              g.sanskritTitle.includes(q) ||
              readableTitle.includes(q) ||
              (g.author?.toLowerCase().includes(q) ?? false) ||
              g.tradition.toLowerCase().includes(q) ||
              g.summary.toLowerCase().includes(q)
            ) {
              list.push({
                id: g.id,
                group: 'Granths',
                title: g.title,
                sanskrit: readableTitle,
                meta: `${g.tradition} · ${
                  g.verses.length > 0 ? `${g.verses.length} passages` : 'Pending Import / Bibliographic Only'
                }`,
                go: () => onNavigate('mahakosh', { realmId: g.realmId, granthaId: g.id }),
              });
            }
          }
          for (const w of shivaData.manuscriptWitnesses) {
            if (
              q &&
              (w.title.toLowerCase().includes(q) ||
                w.catalogueNumber.toLowerCase().includes(q) ||
                w.repository.toLowerCase().includes(q) ||
                w.associatedGranthaTitle.toLowerCase().includes(q) ||
                w.script.toLowerCase().includes(q))
            ) {
              list.push({
                id: w.id,
                group: 'Granths',
                title: w.title,
                sanskrit: w.catalogueNumber,
                meta: `Archival Folio · ${w.repository}`,
                go: () => onNavigate('mahakosh', { realmId: w.realmId, archiveRecordId: w.id }),
              });
            }
          }
          if (q) {
            for (const g of shivaData.granthas) {
              for (const v of g.verses) {
                if (
                  v.sanskrit.includes(q) ||
                  (v.sanskritTranslation?.includes(q) ?? false) ||
                  v.hindi.includes(q) ||
                  v.english.toLowerCase().includes(q)
                ) {
                  list.push({
                    id: v.id,
                    group: 'Granths',
                    title: `${g.title} · ${v.number}`,
                    sanskrit: getReadableVerseText(v).slice(0, 48),
                    meta: isTranslatedFromTamil(v)
                      ? 'Sanskrit Translation (from Tamil)'
                      : 'Original Verse',
                    go: () => onNavigate('mahakosh', { realmId: g.realmId, granthaId: g.id }),
                  });
                }
              }
            }
          }
        } else {
          for (const g of SHIVA_CATALOG) {
            if (
              !q ||
              g.title.toLowerCase().includes(q) ||
              g.sanskritTitle.includes(q) ||
              g.displaySanskritTitle.includes(q) ||
              g.tradition.toLowerCase().includes(q) ||
              (g.author?.toLowerCase().includes(q) ?? false) ||
              g.category.toLowerCase().includes(q)
            ) {
              list.push({
                id: g.id,
                group: 'Granths',
                title: g.title,
                sanskrit: g.displaySanskritTitle,
                meta: `${g.tradition} · ${
                  g.verseCount > 0 ? `${g.verseCount} passages` : 'Pending Import / Bibliographic Only'
                }`,
                go: () => onNavigate('mahakosh', { realmId: g.primaryRealmId as ShaivaRealmId, granthaId: g.id }),
              });
            }
          }
        }
      }

      if (filter === 'All' || filter === 'Traditions') {
        for (const r of SHAIVA_REALMS) {
          if (!q || r.title.toLowerCase().includes(q) || r.sanskrit.includes(q) || r.summaryEn.toLowerCase().includes(q)) {
            list.push({
              id: r.id,
              group: 'Traditions',
              title: r.title,
              sanskrit: r.sanskrit,
              meta: `${r.region} · ${r.era}`,
              go: () => onNavigate('mahakosh', { realmId: r.id }),
            });
          }
        }
        for (const art of SHIVA_CONCEPT_ARTICLES) {
          if (q && (art.title.toLowerCase().includes(q) || art.sanskrit.includes(q) || art.summaryEn.toLowerCase().includes(q))) {
            list.push({
              id: art.id,
              group: 'Traditions',
              title: art.title,
              sanskrit: art.sanskrit,
              meta: `${art.domain} · Kashmir Shaivism`,
              go: () => onNavigate('mahakosh', { realmId: 'kashmir-shaivism', granthaId: 'pratyabhijnahrdayam' }),
            });
          }
        }
        for (const ag of TWENTY_EIGHT_AGAMAS) {
          if (q && (ag.name.toLowerCase().includes(q) || ag.sanskrit.includes(q) || ag.focus.toLowerCase().includes(q))) {
            list.push({
              id: `ag-${ag.id}`,
              group: 'Traditions',
              title: `${ag.name} Āgama`,
              sanskrit: ag.sanskrit,
              meta: `${ag.group} · Āgama Shelf`,
              go: () => onNavigate('mahakosh', { realmId: 'agama-tantra' }),
            });
          }
        }
        for (const j of TWELVE_JYOTIRLINGAS) {
          if (q && (j.name.toLowerCase().includes(q) || j.sanskrit.includes(q) || j.state.toLowerCase().includes(q))) {
            list.push({
              id: `j-${j.id}`,
              group: 'Traditions',
              title: j.name,
              sanskrit: j.sanskrit,
              meta: `Jyotirlinga · ${j.state}`,
              go: () => onNavigate('mahakosh', { realmId: 'shaiva-puranas', granthaId: 'shiva-purana' }),
            });
          }
        }
      }

      if (filter === 'All' || filter === 'Tattvas') {
        for (const t of THIRTY_SIX_TATTVAS) {
          if (!q || t.name.toLowerCase().includes(q) || t.sanskrit.includes(q) || t.meaningEn.toLowerCase().includes(q)) {
            list.push({
              id: `t-${t.number}`,
              group: 'Tattvas',
              title: `${t.number}. ${t.name}`,
              sanskrit: t.sanskrit,
              meta: `${t.division} · Tantrāloka Shelf`,
              go: () => onNavigate('mahakosh', { realmId: 'kashmir-shaivism', granthaId: 'tantraloka' }),
            });
          }
        }
      }

      if (filter === 'All' || filter === 'Acharyas') {
        for (const a of ACHARYA_LINEAGES) {
          if (!q || a.name.toLowerCase().includes(q) || a.sanskrit.includes(q) || a.tradition.toLowerCase().includes(q)) {
            list.push({
              id: a.id,
              group: 'Acharyas',
              title: a.name,
              sanskrit: a.sanskrit,
              meta: `${a.tradition} · ${a.era}`,
              go: () => onNavigate('mahakosh', { realmId: 'kashmir-shaivism' }),
            });
          }
        }
      }

      if (filter === 'All' || filter === 'Mantras') {
        for (const m of MANTRA_VIDYA_LIST) {
          if (!q || m.name.toLowerCase().includes(q) || m.sanskrit.includes(q) || m.meaningEn.toLowerCase().includes(q)) {
            list.push({
              id: m.id,
              group: 'Mantras',
              title: m.name,
              sanskrit: m.sanskrit,
              meta: `${m.source} · Sadhana`,
              go: () => onNavigate('sadhana'),
            });
          }
        }
      }
    } else if (universe === 'shakti') {
      if (filter === 'All' || filter === 'Granths') {
        if (shaktiData) {
          for (const g of shaktiData.granthas) {
            const realmId = (g.primaryRealmId ?? 'sri-vidya') as ShaktiRealmId;
            if (
              !q ||
              g.title.toLowerCase().includes(q) ||
              g.sanskritTitle.includes(q) ||
              (g.author?.toLowerCase().includes(q) ?? false) ||
              g.tradition.toLowerCase().includes(q) ||
              g.summary.toLowerCase().includes(q)
            ) {
              list.push({
                id: g.id,
                group: 'Granths',
                title: g.title,
                sanskrit: g.sanskritTitle,
                meta: `${g.tradition} · ${
                  g.verses.length > 0 ? `${g.verses.length} passages` : 'Pending Import / Bibliographic Only'
                }`,
                go: () => onNavigate('mahakosh', { realmId, granthaId: g.id }),
              });
            }
          }
          for (const f of shaktiData.archivalFolios) {
            if (
              q &&
              (f.title.toLowerCase().includes(q) ||
                f.catalogueNumber.toLowerCase().includes(q) ||
                f.repository.toLowerCase().includes(q) ||
                f.associatedGranthaTitle.toLowerCase().includes(q))
            ) {
              list.push({
                id: f.id,
                group: 'Granths',
                title: f.title,
                sanskrit: f.catalogueNumber,
                meta: `Shakta Archival Folio · ${f.repository}`,
                go: () => onNavigate('mahakosh', { granthaId: f.associatedGranthaId }),
              });
            }
          }
          if (q) {
            for (const g of shaktiData.granthas) {
              const realmId = (g.primaryRealmId ?? 'sri-vidya') as ShaktiRealmId;
              for (const v of g.verses) {
                if (
                  v.sanskrit.includes(q) ||
                  v.hindi.includes(q) ||
                  v.english.toLowerCase().includes(q)
                ) {
                  list.push({
                    id: v.id,
                    group: 'Granths',
                    title: `${g.title} · ${v.number}`,
                    sanskrit: v.sanskrit.slice(0, 48),
                    meta: g.tradition,
                    go: () => onNavigate('mahakosh', { realmId, granthaId: g.id }),
                  });
                }
              }
            }
          }
        } else {
          for (const g of SHAKTI_CATALOG) {
            if (
              !q ||
              g.title.toLowerCase().includes(q) ||
              g.sanskritTitle.includes(q) ||
              g.tradition.toLowerCase().includes(q) ||
              (g.author?.toLowerCase().includes(q) ?? false) ||
              g.category.toLowerCase().includes(q)
            ) {
              list.push({
                id: g.id,
                group: 'Granths',
                title: g.title,
                sanskrit: g.sanskritTitle,
                meta: `${g.tradition} · ${
                  g.verseCount > 0 ? `${g.verseCount} passages` : 'Pending Import / Bibliographic Only'
                }`,
                go: () => onNavigate('mahakosh', { realmId: g.primaryRealmId as ShaktiRealmId, granthaId: g.id }),
              });
            }
          }
        }
      }

      if (filter === 'All' || filter === 'Traditions') {
        for (const r of SHAKTI_REALMS) {
          if (!q || r.title.toLowerCase().includes(q) || r.sanskrit.includes(q) || r.summaryEn.toLowerCase().includes(q)) {
            list.push({
              id: r.id,
              group: 'Traditions',
              title: r.title,
              sanskrit: r.sanskrit,
              meta: `${r.region} · ${r.era}`,
              go: () => onNavigate('mahakosh', { realmId: r.id }),
            });
          }
        }
        for (const art of SHAKTI_CONCEPT_ARTICLES) {
          if (q && (art.title.toLowerCase().includes(q) || art.sanskrit.includes(q) || art.summaryEn.toLowerCase().includes(q))) {
            list.push({
              id: art.id,
              group: 'Traditions',
              title: art.title,
              sanskrit: art.sanskrit,
              meta: `${art.domain} · Śākta Canon`,
              go: () => onNavigate('mahakosh', { realmId: 'sri-vidya' }),
            });
          }
        }
      }

      if (filter === 'All' || filter === 'Mantras') {
        for (const m of SHAKTI_MANTRAS) {
          if (!q || m.name.toLowerCase().includes(q) || m.sanskrit.includes(q) || m.meaningEn.toLowerCase().includes(q)) {
            list.push({
              id: m.id,
              group: 'Mantras',
              title: m.name,
              sanskrit: m.sanskrit,
              meta: `${m.source} · Śākta Sadhana`,
              go: () => onNavigate('sadhana'),
            });
          }
        }
      }
    } else {
      // Sangam scoped search
      if (filter === 'All' || filter === 'Tattvas') {
        for (const t of SANGAM_36_TATTVA_BRIDGES) {
          if (
            !q ||
            t.name.toLowerCase().includes(q) ||
            t.sanskrit.includes(q) ||
            t.shivaPoleTitle.toLowerCase().includes(q) ||
            t.shaktiPoleTitle.toLowerCase().includes(q) ||
            t.sangamSynthesisEn.toLowerCase().includes(q)
          ) {
            list.push({
              id: `sg-t-${t.number}`,
              group: 'Tattvas',
              title: `${t.number}. ${t.name}`,
              sanskrit: t.sanskrit,
              meta: `${t.shivaPoleTitle} ↔ ${t.shaktiPoleTitle}`,
              go: () => onNavigate('sanctum', { sangamTab: 'tattvas' }),
            });
          }
        }
      }

      if (filter === 'All' || filter === 'Doctrines') {
        for (const d of SANGAM_DOCTRINES) {
          if (
            !q ||
            d.title.toLowerCase().includes(q) ||
            d.sanskrit.includes(q) ||
            d.summaryEn.toLowerCase().includes(q) ||
            d.bodyEn.toLowerCase().includes(q)
          ) {
            list.push({
              id: `sg-d-${d.id}`,
              group: 'Doctrines',
              title: d.title,
              sanskrit: d.sanskrit,
              meta: d.subtitle,
              go: () => onNavigate('sanctum', { sangamTab: 'doctrines' }),
            });
          }
        }
      }

      if (filter === 'All' || filter === 'Cross-Links') {
        for (const c of SANGAM_CONFLUENCE_LINKS) {
          if (
            !q ||
            c.theme.toLowerCase().includes(q) ||
            c.sanskrit.includes(q) ||
            c.dialogueEn.toLowerCase().includes(q)
          ) {
            list.push({
              id: `sg-c-${c.id}`,
              group: 'Cross-Links',
              title: c.theme,
              sanskrit: c.sanskrit,
              meta: `${c.shivaTarget.title} ↔ ${c.shaktiTarget.title}`,
              go: () => onNavigate('mahakosh', { sangamTab: 'confluences' }),
            });
          }
        }
      }

      if (filter === 'All' || filter === 'Mantras') {
        for (const m of SANGAM_MANTRAS) {
          if (!q || m.name.toLowerCase().includes(q) || m.sanskrit.includes(q) || m.meaningEn.toLowerCase().includes(q)) {
            list.push({
              id: m.id,
              group: 'Mantras',
              title: m.name,
              sanskrit: m.sanskrit,
              meta: `${m.source} · Sangam Sadhana`,
              go: () => onNavigate('sadhana'),
            });
          }
        }
      }
    }

    return list.slice(0, 40);
  }, [query, filter, universe, shivaData, shaktiData, onNavigate]);

  const headerScopeLabel =
    universe === 'shakti'
      ? `Shakti Index · ${SHAKTI_CATALOG.length} Granths`
      : universe === 'sangam'
        ? 'Sangam Index · 36 Tattvas & Doctrines'
        : `Shiv Index · ${SHIVA_CATALOG.length} Granths`;

  return (
    <div className="fixed inset-0 z-50 bg-[var(--canvas)]/98 backdrop-blur-md flex flex-col">
      <div className="max-w-4xl w-full mx-auto px-4 sm:px-6 pt-5 pb-3 space-y-4 border-b border-[var(--border-subtle)]">
        <div className="flex items-center justify-between gap-3">
          <p className="text-xs font-sans-ui text-[var(--gold)] font-semibold tracking-[0.14em]">
            {headerScopeLabel}
          </p>
          <button
            type="button"
            onClick={onClose}
            className="w-11 h-11 rounded-full border border-[var(--border-subtle)] flex items-center justify-center text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] cursor-pointer"
            aria-label="Close search"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="matrix-panel rounded-full px-4 py-2.5 flex items-center gap-3 min-h-[46px]">
          <Search className="w-4 h-4 text-[var(--gold)] shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              universe === 'shakti'
                ? 'Search Shakti Granths, Śrī Vidyā, Mantras...'
                : universe === 'sangam'
                  ? 'Search 36 Tattva bridges, Prakāśa–Vimarśa doctrines...'
                  : 'Search Shiv Granths, Sanskrit terms, Acharyas, Mantras...'
            }
            className="flex-1 bg-transparent text-sm font-sans-ui text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:outline-none min-w-0"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="min-w-[32px] min-h-[32px] flex items-center justify-center text-[var(--ink-muted)] hover:text-[var(--ink-primary)] cursor-pointer"
              aria-label="Clear search query"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Clean wrapping chips — zero right-edge horizontal clipping */}
        <div className="flex flex-wrap gap-2 pb-1">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`min-h-[36px] px-3.5 py-1 rounded-full text-xs font-sans-ui whitespace-nowrap shrink-0 border cursor-pointer transition-colors ${
                filter === f
                  ? 'border-[var(--saffron)] bg-[var(--saffron-soft)] text-[var(--ink-primary)] font-semibold'
                  : 'border-[var(--border-subtle)] text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-4 space-y-6">
          {/* Quick Universe Portals when idle */}
          {!query.trim() && filter === 'All' && universe === 'shiva' && (
            <div className="space-y-2.5">
              <p className="text-[11px] font-sans-ui text-[var(--ink-muted)]">
                Jump directly into a Shiva Parampara Sanctuary
              </p>
              <div className="flex gap-2.5 overflow-x-auto no-scrollbar pb-1 pr-4">
                {SHIVA_DISCOVERY_REALMS.map((realmId) => {
                  const realm = SHAIVA_REALMS.find((r) => r.id === realmId);
                  if (!realm) return null;
                  const scene = REALM_SCENE_ART[realmId];
                  return (
                    <button
                      key={realmId}
                      type="button"
                      onClick={() => {
                        onClose();
                        onNavigate('mahakosh', { realmId });
                      }}
                      className="relative shrink-0 w-[166px] h-[88px] rounded-2xl overflow-hidden border border-[#C9A255]/35 bg-[#0B0D14] text-left cursor-pointer hover:border-[#D9822B] transition-colors"
                    >
                      <img
                        src={scene.src}
                        alt={scene.alt}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="absolute inset-0 w-full h-full object-cover opacity-75"
                      />
                      <div
                        className="pointer-events-none absolute inset-0"
                        style={{
                          background:
                            'linear-gradient(180deg, rgba(11,13,20,0.22) 0%, rgba(11,13,20,0.92) 100%)',
                        }}
                      />
                      <div className="relative z-10 h-full p-3 flex flex-col justify-end">
                        <p className="text-xs font-display font-semibold text-[#F7E8C6] truncate">
                          {realm.title}
                        </p>
                        <p className="text-[10px] font-sans-ui text-[#E5C784] truncate">
                          {scene.atmosphere}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {!query.trim() && filter === 'All' && universe === 'shakti' && (
            <div className="space-y-2.5">
              <p className="text-[11px] font-sans-ui text-[var(--ink-muted)]">
                Jump directly into a Śākta Parampara Sanctuary
              </p>
              <div className="flex gap-2.5 overflow-x-auto no-scrollbar pb-1 pr-4">
                {SHAKTI_DISCOVERY_REALMS.map((realmId) => {
                  const realm = SHAKTI_REALMS.find((r) => r.id === realmId);
                  if (!realm) return null;
                  const scene = SHAKTI_REALM_SCENE_ART[realmId];
                  return (
                    <button
                      key={realmId}
                      type="button"
                      onClick={() => {
                        onClose();
                        onNavigate('mahakosh', { realmId });
                      }}
                      className="relative shrink-0 w-[166px] h-[88px] rounded-2xl overflow-hidden border border-[#E6C27A]/35 bg-[#140912] text-left cursor-pointer hover:border-[#E0533C] transition-colors"
                    >
                      <img
                        src={scene.src}
                        alt={scene.alt}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="absolute inset-0 w-full h-full object-cover opacity-75"
                      />
                      <div
                        className="pointer-events-none absolute inset-0"
                        style={{
                          background:
                            'linear-gradient(180deg, rgba(20,9,18,0.22) 0%, rgba(20,9,18,0.92) 100%)',
                        }}
                      />
                      <div className="relative z-10 h-full p-3 flex flex-col justify-end">
                        <p className="text-xs font-display font-semibold text-[#F6DC9D] truncate">
                          {realm.title}
                        </p>
                        <p className="text-[10px] font-sans-ui text-[#E0533C] truncate">
                          {scene.atmosphere}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <div className="divide-y divide-[var(--border-subtle)]">
            {results.length === 0 ? (
              <p className="py-12 text-center text-sm font-sans-ui text-[var(--ink-muted)]">
                No matching records found inside this universe.
              </p>
            ) : (
              results.map((r) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => {
                    onClose();
                    r.go();
                  }}
                  className="w-full py-3.5 flex items-start justify-between gap-4 text-left hover:bg-[var(--gold-soft)] px-2 -mx-2 rounded-lg transition-colors cursor-pointer"
                >
                  <div className="min-w-0 space-y-0.5">
                    <p className="text-sm font-sans-ui font-medium text-[var(--ink-primary)]">
                      {r.title}
                    </p>
                    <p className="font-devanagari text-xs sm:text-sm text-[var(--gold)] truncate">
                      {r.sanskrit}
                    </p>
                    <p className="text-[11px] font-sans-ui text-[var(--ink-muted)]">
                      {r.meta}
                    </p>
                  </div>
                  <span className="text-[10.5px] font-sans-ui text-[var(--ink-muted)] shrink-0 pt-1">
                    {r.group}
                  </span>
                </button>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
