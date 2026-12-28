import {
  type Grantha,
  type GranthaChapterBatch,
  type GranthaPairModule,
  type ScriptureVerse,
  type UniverseId,
} from '../types/shiva';

/**
 * Modular Granth Corpus Loader
 * Supports:
 *   1. Importing complete short Granths in clean 2-at-a-time pairs (`pairModules`)
 *   2. Appending chapter/khanda batches onto large Puranas or Tantras (`chapterBatches`)
 *   3. Strict duplicate-ID prevention and single-primaryRealmId ownership
 */
export interface BuildUniverseCorpusOptions {
  universe: UniverseId;
  baseGranthas: Grantha[];
  pairModules?: GranthaPairModule[];
  chapterBatches?: GranthaChapterBatch[];
  validRealmIds?: readonly string[];
}

export interface CorpusDiagnostics {
  universe: UniverseId;
  totalGranthas: number;
  totalVerses: number;
  completeCount: number;
  partialCount: number;
  pendingCount: number;
  duplicateIds: string[];
  realmCounts: Record<string, number>;
}

function dedupeVerses(existing: ScriptureVerse[], incoming: ScriptureVerse[]): ScriptureVerse[] {
  const seen = new Set(existing.map((v) => v.id));
  const merged = [...existing];
  for (const v of incoming) {
    if (!seen.has(v.id)) {
      seen.add(v.id);
      merged.push(v);
    }
  }
  return merged;
}

export function buildModularGranthaCorpus({
  universe,
  baseGranthas,
  pairModules = [],
  chapterBatches = [],
}: BuildUniverseCorpusOptions): Grantha[] {
  const byId = new Map<string, Grantha>();
  const order: string[] = [];

  const registerOne = (raw: Grantha) => {
    const primaryRealm = raw.primaryRealmId ?? raw.realmId;
    const normalized: Grantha = {
      ...raw,
      universe,
      primaryRealmId: primaryRealm,
      secondaryRealmIds: raw.secondaryRealmIds ?? raw.additionalRealmIds ?? [],
    };
    const existing = byId.get(normalized.id);
    if (!existing) {
      byId.set(normalized.id, normalized);
      order.push(normalized.id);
    } else {
      byId.set(normalized.id, {
        ...existing,
        ...normalized,
        verses: dedupeVerses(existing.verses, normalized.verses),
      });
    }
  };

  for (const g of baseGranthas) {
    registerOne(g);
  }

  for (const pair of pairModules) {
    registerOne(pair[0]);
    registerOne(pair[1]);
  }

  for (const batch of chapterBatches) {
    const target = byId.get(batch.targetGranthaId);
    if (!target) continue;
    byId.set(target.id, {
      ...target,
      verses: dedupeVerses(target.verses, batch.verses),
      fullTextStatus: batch.markComplete
        ? 'Complete and Source Verified'
        : target.fullTextStatus,
    });
  }

  return order.map((id) => byId.get(id)!);
}

export function inspectCorpusDiagnostics(
  universe: UniverseId,
  granthas: Grantha[],
  realmOrder: readonly string[]
): CorpusDiagnostics {
  const seen = new Set<string>();
  const duplicateIds: string[] = [];
  const realmCounts: Record<string, number> = {};
  for (const r of realmOrder) realmCounts[r] = 0;

  let totalVerses = 0;
  let completeCount = 0;
  let partialCount = 0;
  let pendingCount = 0;

  for (const g of granthas) {
    if (seen.has(g.id)) duplicateIds.push(g.id);
    seen.add(g.id);

    const primary = g.primaryRealmId ?? g.realmId;
    if (primary) {
      realmCounts[primary] = (realmCounts[primary] ?? 0) + 1;
    }

    totalVerses += g.verses.length;
    if (g.verses.length === 0) {
      pendingCount += 1;
    } else if (g.fullTextStatus === 'Complete and Source Verified') {
      completeCount += 1;
    } else {
      partialCount += 1;
    }
  }

  return {
    universe,
    totalGranthas: granthas.length,
    totalVerses,
    completeCount,
    partialCount,
    pendingCount,
    duplicateIds,
    realmCounts,
  };
}
