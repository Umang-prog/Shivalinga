import { LEGACY_ARCHIVE_TO_GRANTHA_ID } from './sanctumCatalog';
import { type LargeShivaGranthaId } from './shivaLargeGranthaMeta';
import { type ShaktiArchivalFolio } from './shaktiArchivalFolios';
import {
  type Grantha,
  type ManuscriptWitness,
  type ScriptureVerse,
} from '../types/shiva';

export type { ShaktiArchivalFolio };

const LARGE_SHIVA_SET = new Set<string>([
  'atharvashiras-upanishad',
  'tiruvarutpayan',
  'unmai-vilakkam',
  'shri-rudram',
  'svetasvatara-upanishad',
  'pashupata-sutra',
  'goraksha-shatakam',
  'vijnana-bhairava',
  'ishvara-pratyabhijna',
  'hatha-yoga-pradipika',
  'kirana-agama',
  'sivajnana-siddhiyar',
  'sivaprakasam',
  'tevaram',
  'tiruvacagam',
]);

// Bounded LRU cache keeps recently read books instant while bounding memory across large granthas
const MAX_GRANTHA_CACHE = 6;
const granthaLruCache = new Map<string, Grantha>();
const inFlightGranthaLoads = new Map<string, Promise<Grantha | null>>();

function cacheKey(universe: 'shiva' | 'shakti', granthaId: string): string {
  return `${universe}:${granthaId}`;
}

export function resolveGranthaId(universe: 'shiva' | 'shakti', rawId: string): string {
  if (universe === 'shiva') {
    return LEGACY_ARCHIVE_TO_GRANTHA_ID[rawId] ?? rawId;
  }
  return rawId;
}

export function getCachedGrantha(universe: 'shiva' | 'shakti', rawId: string): Grantha | null {
  const id = resolveGranthaId(universe, rawId);
  const key = cacheKey(universe, id);
  const hit = granthaLruCache.get(key);
  if (!hit) return null;
  // Refresh LRU recency
  granthaLruCache.delete(key);
  granthaLruCache.set(key, hit);
  return hit;
}

function setCachedGrantha(universe: 'shiva' | 'shakti', grantha: Grantha): void {
  const key = cacheKey(universe, grantha.id);
  if (granthaLruCache.has(key)) {
    granthaLruCache.delete(key);
  } else if (granthaLruCache.size >= MAX_GRANTHA_CACHE) {
    const oldestKey = granthaLruCache.keys().next().value;
    if (oldestKey !== undefined) {
      granthaLruCache.delete(oldestKey);
    }
  }
  granthaLruCache.set(key, grantha);
}

async function importLargeShivaVerses(id: LargeShivaGranthaId): Promise<ScriptureVerse[]> {
  switch (id) {
    case 'atharvashiras-upanishad':
      return (await import('./atharvashirasComplete')).ATHARVASHIRAS_COMPLETE;
    case 'tiruvarutpayan':
      return (await import('./tiruvarutpayanComplete')).TIRUVARUTPAYAN_COMPLETE;
    case 'unmai-vilakkam':
      return (await import('./unmaiVilakkamComplete')).UNMAI_VILAKKAM_COMPLETE;
    case 'shri-rudram':
      return (await import('./shriRudramComplete')).SHRI_RUDRAM_COMPLETE;
    case 'svetasvatara-upanishad':
      return (await import('./svetasvataraComplete')).SVETASVATARA_COMPLETE;
    case 'pashupata-sutra':
      return (await import('./pashupataComplete')).PASHUPATA_SUTRA_COMPLETE;
    case 'goraksha-shatakam':
      return (await import('./gorakshaComplete')).GORAKSHA_SHATAKAM_COMPLETE;
    case 'vijnana-bhairava':
      return (await import('./vijnanaBhairavaComplete')).VIJNANA_BHAIRAVA_COMPLETE;
    case 'ishvara-pratyabhijna':
      return (await import('./ishvaraPratyabhijnaComplete')).ISHVARA_PRATYABHIJNA_COMPLETE;
    case 'hatha-yoga-pradipika':
      return (await import('./hathaYogaPradipikaComplete')).HATHA_YOGA_PRADIPIKA_COMPLETE;
    case 'kirana-agama':
      return (await import('./kiranaAgamaComplete')).KIRANA_AGAMA_COMPLETE;
    case 'sivajnana-siddhiyar':
      return (await import('./sivajnanaSiddhiyarComplete')).SIVAJNANA_SIDDHIYAR_COMPLETE;
    case 'sivaprakasam':
      return (await import('./sivaprakasamComplete')).SIVAPRAKASAM_COMPLETE;
    case 'tevaram':
      return (await import('./tevaramComplete')).TEVARAM_COMPLETE;
    case 'tiruvacagam':
      return (await import('./tiruvacagamComplete')).TIRUVACAGAM_COMPLETE;
  }
}

async function fetchSingleGrantha(
  universe: 'shiva' | 'shakti',
  resolvedId: string
): Promise<Grantha | null> {
  if (universe === 'shakti') {
    const shaktiMod = await import('./shaktiGranthas');
    const found = shaktiMod.SHAKTI_GRANTHAS.find((g) => g.id === resolvedId) ?? null;
    if (found) setCachedGrantha('shakti', found);
    return found;
  }

  if (LARGE_SHIVA_SET.has(resolvedId)) {
    const largeId = resolvedId as LargeShivaGranthaId;
    const [metaMod, verses] = await Promise.all([
      import('./shivaLargeGranthaMeta'),
      importLargeShivaVerses(largeId),
    ]);
    const meta = metaMod.LARGE_SHIVA_GRANTHA_META[largeId];
    if (!meta) return null;
    const assembled = metaMod.assembleLargeGrantha(meta, verses);
    setCachedGrantha('shiva', assembled);
    return assembled;
  }

  const shortMod = await import('./granthas');
  const found = shortMod.GRANTHAS.find((g) => g.id === resolvedId) ?? null;
  if (found) setCachedGrantha('shiva', found);
  return found;
}

export function loadGranthaById(
  universe: 'shiva' | 'shakti',
  rawId: string
): Promise<Grantha | null> {
  const id = resolveGranthaId(universe, rawId);
  const cached = getCachedGrantha(universe, id);
  if (cached) return Promise.resolve(cached);

  const key = cacheKey(universe, id);
  const existing = inFlightGranthaLoads.get(key);
  if (existing) return existing;

  const promise = fetchSingleGrantha(universe, id)
    .finally(() => {
      inFlightGranthaLoads.delete(key);
    });
  inFlightGranthaLoads.set(key, promise);
  return promise;
}

export async function loadGranthasByIds(
  universe: 'shiva' | 'shakti',
  ids: string[]
): Promise<Grantha[]> {
  const uniqueIds = Array.from(new Set(ids.map((id) => resolveGranthaId(universe, id))));
  const loaded = await Promise.all(uniqueIds.map((id) => loadGranthaById(universe, id)));
  return loaded.filter((g): g is Grantha => g !== null);
}

export function prefetchGranthaById(universe: 'shiva' | 'shakti', rawId: string): void {
  const id = resolveGranthaId(universe, rawId);
  if (getCachedGrantha(universe, id)) return;
  void loadGranthaById(universe, id);
}

// ==================== LIGHTWEIGHT ARCHIVAL WITNESS LOADERS ====================

export interface LoadedShivaWitnesses {
  manuscriptWitnesses: ManuscriptWitness[];
  awaitingWitnesses: { granthaId: string; granthaTitle: string; note: string }[];
}

let cachedShivaWitnesses: LoadedShivaWitnesses | null = null;
let shivaWitnessPromise: Promise<LoadedShivaWitnesses> | null = null;

export function getCachedShivaWitnesses(): LoadedShivaWitnesses | null {
  return cachedShivaWitnesses;
}

export function loadShivaWitnesses(): Promise<LoadedShivaWitnesses> {
  if (cachedShivaWitnesses) return Promise.resolve(cachedShivaWitnesses);
  if (!shivaWitnessPromise) {
    shivaWitnessPromise = import('./manuscriptWitnesses')
      .then((mod) => {
        const loaded: LoadedShivaWitnesses = {
          manuscriptWitnesses: mod.MANUSCRIPT_WITNESSES,
          awaitingWitnesses: mod.GRANTHAS_AWAITING_MANUSCRIPT_WITNESSES,
        };
        cachedShivaWitnesses = loaded;
        return loaded;
      })
      .catch((err) => {
        shivaWitnessPromise = null;
        throw err;
      });
  }
  return shivaWitnessPromise;
}

let cachedShaktiFolios: ShaktiArchivalFolio[] | null = null;
let shaktiFoliosPromise: Promise<ShaktiArchivalFolio[]> | null = null;

export function getCachedShaktiArchivalFolios(): ShaktiArchivalFolio[] | null {
  return cachedShaktiFolios;
}

export function loadShaktiArchivalFolios(): Promise<ShaktiArchivalFolio[]> {
  if (cachedShaktiFolios) return Promise.resolve(cachedShaktiFolios);
  if (!shaktiFoliosPromise) {
    shaktiFoliosPromise = import('./shaktiArchivalFolios')
      .then((mod) => {
        cachedShaktiFolios = mod.SHAKTI_ARCHIVAL_FOLIOS;
        return mod.SHAKTI_ARCHIVAL_FOLIOS;
      })
      .catch((err) => {
        shaktiFoliosPromise = null;
        throw err;
      });
  }
  return shaktiFoliosPromise;
}

// ==================== ON-DEMAND SEARCH INDEX CORPUS LOADERS ====================

export interface SearchableVerseItem {
  id: string;
  number: string;
  sanskrit: string;
  readableText: string;
  isTranslated: boolean;
  hindi: string;
  english: string;
}

export interface SearchableGranthaRecord {
  id: string;
  title: string;
  sanskritTitle: string;
  readableTitle: string;
  author?: string;
  tradition: string;
  summary: string;
  realmId?: string;
  verses: SearchableVerseItem[];
}

export interface LoadedShivaCorpus {
  granthas: Grantha[];
  manuscriptWitnesses: ManuscriptWitness[];
}

export interface LoadedShaktiCorpus {
  granthas: Grantha[];
  archivalFolios: ShaktiArchivalFolio[];
}

let cachedSearchShiva: LoadedShivaCorpus | null = null;
let searchShivaPromise: Promise<LoadedShivaCorpus> | null = null;

let cachedSearchShakti: LoadedShaktiCorpus | null = null;
let searchShaktiPromise: Promise<LoadedShaktiCorpus> | null = null;

export function getCachedFullShivaCorpus(): LoadedShivaCorpus | null {
  return cachedSearchShiva;
}

export function getCachedFullShaktiCorpus(): LoadedShaktiCorpus | null {
  return cachedSearchShakti;
}

export function loadShivaCorpus(): Promise<LoadedShivaCorpus> {
  if (cachedSearchShiva) return Promise.resolve(cachedSearchShiva);
  if (!searchShivaPromise) {
    const largeIds = Array.from(LARGE_SHIVA_SET) as LargeShivaGranthaId[];
    searchShivaPromise = Promise.all([
      import('./granthas'),
      loadShivaWitnesses(),
      import('./shivaLargeGranthaMeta'),
      ...largeIds.map((id) => importLargeShivaVerses(id).then((verses) => ({ id, verses }))),
    ])
      .then(([shortMod, witnessesMod, metaMod, ...largeEntries]) => {
        const largeGranthas: Grantha[] = largeEntries.map(({ id, verses }) =>
          metaMod.assembleLargeGrantha(metaMod.LARGE_SHIVA_GRANTHA_META[id], verses)
        );
        const byId = new Map<string, Grantha>();
        for (const g of shortMod.GRANTHAS) byId.set(g.id, g);
        for (const g of largeGranthas) byId.set(g.id, g);
        const loaded: LoadedShivaCorpus = {
          granthas: Array.from(byId.values()),
          manuscriptWitnesses: witnessesMod.manuscriptWitnesses,
        };
        cachedSearchShiva = loaded;
        return loaded;
      })
      .catch((err) => {
        searchShivaPromise = null;
        throw err;
      });
  }
  return searchShivaPromise;
}

export function loadShaktiCorpus(): Promise<LoadedShaktiCorpus> {
  if (cachedSearchShakti) return Promise.resolve(cachedSearchShakti);
  if (!searchShaktiPromise) {
    searchShaktiPromise = Promise.all([import('./shaktiGranthas'), loadShaktiArchivalFolios()])
      .then(([shaktiMod, folios]) => {
        const loaded: LoadedShaktiCorpus = {
          granthas: shaktiMod.SHAKTI_GRANTHAS,
          archivalFolios: folios,
        };
        cachedSearchShakti = loaded;
        return loaded;
      })
      .catch((err) => {
        searchShaktiPromise = null;
        throw err;
      });
  }
  return searchShaktiPromise;
}
