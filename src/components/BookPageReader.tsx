import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowLeft,
  Bookmark,
  BookmarkCheck,
  BookOpenText,
  ChevronLeft,
  ChevronRight,
  List,
  Maximize2,
  Minimize2,
  X,
} from 'lucide-react';
import { getDisplaySanskritTitle, getReadableChapterTitle, getReadableVerseText } from '../data/granthaTextUtils';
import {
  PRINTED_FIT_SCALE_STEPS,
  PRINTED_SEPARATOR_OUTER_HEIGHT,
  PrintedBookPage,
  type PrintedPageModel,
  type PrintedVerseMetrics,
  type ReaderMeaningLang,
  buildPrintedTypographyProfile,
  ensureAllReaderFontsLoaded,
  getPrintedBasePx,
  measureChapterLayoutBatchWithDOM,
  measurePrintedVerseWithDOM,
  preloadReaderAssets,
  toRomanChapter,
} from './PrintedBookPage';
import {
  type Grantha,
  type ScriptureVerse,
  type UserPreferences,
} from '../types/shiva';
import { resonanceControl } from '../three/resonanceState';
import '../styles/printed-book.css';

interface BookPageReaderProps {
  grantha: Grantha;
  bookmarks: string[];
  onToggleBookmark: (verseId: string) => void;
  initialProgressVerseIdx?: number;
  onUpdateProgress: (granthaId: string, verseIdx: number) => void;
  preferences: UserPreferences;
  onUpdatePreferences: (patch: Partial<UserPreferences>) => void;
  onClose: () => void;
}

interface ChapterGroup {
  title: string;
  items: { verse: ScriptureVerse; idx: number }[];
}

interface SwipeGestureState {
  pointerId?: number;
  startX: number;
  startY: number;
  lastX: number;
  lastY: number;
  prevX: number;
  prevTime: number;
  startTime: number;
  peakVelocity: number;
  lockedHorizontal: boolean;
  aborted: boolean;
  triggered: boolean;
  baseIdx: number;
}

interface ActiveTurnState {
  dir: 'next' | 'prev';
  underPage: PrintedPageModel;
  turningPage: PrintedPageModel;
  targetPageIdx: number;
  committedTargetIdx: number | null;
}

const SWIPE_TRIGGER_DX_STATIC = 18;
const SWIPE_TRIGGER_DX_SCROLLABLE = 24;
const SWIPE_FLICK_MIN_DX = 11;
const SWIPE_FLICK_MIN_VELOCITY = 0.12;
const TAP_MAX_TRAVEL_PX = 6;
const LARGE_BOOK_PROGRESSIVE_THRESHOLD = 45;
const FRAME_LAYOUT_BUDGET_MS = 8;
const MAX_PAGE_LAYOUT_CACHE = 16;

const GLOBAL_PAGE_LAYOUT_CACHE = new Map<string, PrintedPageModel[]>();

function getCachedPageLayout(key: string): PrintedPageModel[] | undefined {
  const cached = GLOBAL_PAGE_LAYOUT_CACHE.get(key);
  if (!cached) return undefined;
  GLOBAL_PAGE_LAYOUT_CACHE.delete(key);
  GLOBAL_PAGE_LAYOUT_CACHE.set(key, cached);
  return cached;
}

function setCachedPageLayout(key: string, pages: PrintedPageModel[]): void {
  if (GLOBAL_PAGE_LAYOUT_CACHE.has(key)) {
    GLOBAL_PAGE_LAYOUT_CACHE.delete(key);
  }
  GLOBAL_PAGE_LAYOUT_CACHE.set(key, pages);
  if (GLOBAL_PAGE_LAYOUT_CACHE.size > MAX_PAGE_LAYOUT_CACHE) {
    const oldestKey = GLOBAL_PAGE_LAYOUT_CACHE.keys().next().value;
    if (oldestKey !== undefined) {
      GLOBAL_PAGE_LAYOUT_CACHE.delete(oldestKey);
    }
  }
}

let allReaderFontsReady = false;

function getClampedTargetIdx(baseIdx: number, dir: 'next' | 'prev', total: number): number {
  if (total <= 0) return 0;
  const clampedBase = Math.max(0, Math.min(total - 1, baseIdx));
  const delta = dir === 'next' ? 1 : -1;
  return Math.max(0, Math.min(total - 1, clampedBase + delta));
}

export function BookPageReader({
  grantha,
  bookmarks,
  onToggleBookmark,
  initialProgressVerseIdx,
  onUpdateProgress,
  preferences,
  onUpdatePreferences,
  onClose,
}: BookPageReaderProps) {
  const isTamilBook = grantha.sourceLanguage === 'Tamil';

  const [meaningLang, setMeaningLang] = useState<ReaderMeaningLang>(
    preferences.defaultLanguage ?? 'hindi'
  );

  const selectMeaningLang = useCallback(
    (next: ReaderMeaningLang) => {
      setMeaningLang(next);
      onUpdatePreferences({ defaultLanguage: next });
    },
    [onUpdatePreferences]
  );

  const chapterGroups = useMemo<ChapterGroup[]>(() => {
    const groups: ChapterGroup[] = [];
    const indexMap = new Map<string, number>();
    grantha.verses.forEach((v, idx) => {
      const title = getReadableChapterTitle(v);
      const existing = indexMap.get(title);
      if (existing !== undefined) {
        groups[existing].items.push({ verse: v, idx });
      } else {
        indexMap.set(title, groups.length);
        groups.push({ title, items: [{ verse: v, idx }] });
      }
    });
    return groups;
  }, [grantha]);

  const firstChapterTitle = chapterGroups[0]?.title ?? getDisplaySanskritTitle(grantha);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const measureHostRef = useRef<HTMLDivElement | null>(null);
  const scrollPageRef = useRef<HTMLDivElement | null>(null);
  const spreadRef = useRef<HTMLDivElement | null>(null);

  const [stageSize, setStageSize] = useState<{ width: number; height: number }>({
    width: 0,
    height: 0,
  });
  const [fontsLoadedTick, setFontsLoadedTick] = useState(() => (allReaderFontsReady ? 1 : 0));
  const [pages, setPages] = useState<PrintedPageModel[]>([]);
  const [pageIdx, setPageIdxState] = useState(0);
  const latestPageIdxRef = useRef(0);
  const setPageIdx = useCallback((next: number) => {
    const total = pagesRef.current.length;
    const clamped = total > 0 ? Math.max(0, Math.min(total - 1, next)) : Math.max(0, next);
    latestPageIdxRef.current = clamped;
    setPageIdxState(clamped);
  }, []);

  const [tocOpen, setTocOpen] = useState(false);
  const [studyOpen, setStudyOpen] = useState(false);
  const [studyLang, setStudyLang] = useState<'hindi' | 'english'>(
    preferences.defaultLanguage ?? 'hindi'
  );
  const [deskBarVisible, setDeskBarVisible] = useState(true);
  const [tugDragging, setTugDragging] = useState(false);
  const [activeTurn, setActiveTurn] = useState<ActiveTurnState | null>(null);

  const anchorVerseIdRef = useRef<string | null>(
    typeof initialProgressVerseIdx === 'number' && initialProgressVerseIdx > 0
      ? grantha.verses[Math.min(initialProgressVerseIdx, Math.max(0, grantha.verses.length - 1))]?.id ?? null
      : null
  );

  // Retain decoded WebP bitmaps & preload Parchment reader fonts immediately on mount
  useEffect(() => {
    preloadReaderAssets(grantha);
  }, [grantha]);

  useEffect(() => {
    if (allReaderFontsReady) return;
    let cancelled = false;
    ensureAllReaderFontsLoaded().then(() => {
      allReaderFontsReady = true;
      if (!cancelled) {
        setFontsLoadedTick((t) => (t === 0 ? 1 : t));
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  // Measure the interior type area inside the Parchment sheet borders
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const update = () => {
      const w = Math.floor(el.clientWidth);
      const h = Math.floor(el.clientHeight);
      if (w > 0 && h > 0) {
        setStageSize((prev) => (prev.width === w && prev.height === h ? prev : { width: w, height: h }));
      }
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [deskBarVisible]);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    resonanceControl.setReaderOpen(true);
    return () => {
      document.body.style.overflow = prevOverflow;
      resonanceControl.setSwiping(false);
      resonanceControl.setReaderOpen(false);
    };
  }, []);

  useEffect(() => {
    const initialVerse =
      typeof initialProgressVerseIdx === 'number' && initialProgressVerseIdx > 0
        ? grantha.verses[Math.min(initialProgressVerseIdx, Math.max(0, grantha.verses.length - 1))]
        : null;
    anchorVerseIdRef.current = initialVerse?.id ?? null;
    setActiveTurn(null);
    latestPageIdxRef.current = 0;
    setPageIdxState(0);
    setTocOpen(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [grantha.id]);

  const paginateSingleChapter = useCallback(
    (
      chIdx: number,
      targetLang: ReaderMeaningLang,
      host: HTMLElement,
      basePx: number,
      defaultProfile: ReturnType<typeof buildPrintedTypographyProfile>,
      usableHeight: number,
      folioCounterRef: { value: number }
    ): PrintedPageModel[] => {
      const group = chapterGroups[chIdx];
      const {
        chapterStartHeaderH,
        continuationHeaderH,
        metrics: baseMetrics,
      } = measureChapterLayoutBatchWithDOM(
        host,
        grantha,
        group.title,
        chIdx,
        group.items,
        defaultProfile,
        targetLang
      );

      const chapterPages: PrintedPageModel[] = [];
      let cursor = 0;
      let isFirstPageOfChapter = true;

      while (cursor < baseMetrics.length) {
        const headerBudget = isFirstPageOfChapter ? chapterStartHeaderH : continuationHeaderH;
        const remainingBudget = usableHeight - headerBudget;
        const firstVerse: PrintedVerseMetrics = baseMetrics[cursor];
        const hasNextVerse = cursor < baseMetrics.length - 1;
        const sepPx = hasNextVerse ? PRINTED_SEPARATOR_OUTER_HEIGHT : 0;

        const firstWithSepH = isFirstPageOfChapter
          ? firstVerse.chapterFirstHeight ?? firstVerse.pageFirstHeight ?? firstVerse.totalHeight
          : firstVerse.pageFirstHeight ?? firstVerse.totalHeight;
        const firstNoSepH = Math.max(0, firstWithSepH - sepPx);

        if (firstNoSepH > remainingBudget) {
          const firstVerseOpts = {
            isChapterFirstVerse: isFirstPageOfChapter,
            isPageFirstVerse: true,
          };
          let chosenProfile = defaultProfile;
          let fitsCleanly = false;

          for (let s = 1; s < PRINTED_FIT_SCALE_STEPS.length; s++) {
            const candidate = buildPrintedTypographyProfile(
              basePx,
              PRINTED_FIT_SCALE_STEPS[s],
              isTamilBook
            );
            const m = measurePrintedVerseWithDOM(
              host,
              grantha,
              firstVerse.verse,
              firstVerse.idx,
              candidate,
              false,
              targetLang,
              firstVerseOpts
            );
            chosenProfile = candidate;
            if (m.totalHeight <= remainingBudget) {
              fitsCleanly = true;
              break;
            }
          }

          folioCounterRef.value += 1;
          chapterPages.push({
            folioNumber: folioCounterRef.value,
            isCoverPage: false,
            chapterIdx: chIdx,
            chapterTitle: group.title,
            isChapterStart: isFirstPageOfChapter,
            items: [{ verse: firstVerse.verse, idx: firstVerse.idx }],
            typography: chosenProfile,
            requiresInnerScroll: !fitsCleanly,
          });
          cursor += 1;
          isFirstPageOfChapter = false;
          continue;
        }

        let used = 0;
        const packed: { verse: ScriptureVerse; idx: number }[] = [];

        while (cursor < baseMetrics.length) {
          const candidate = baseMetrics[cursor];
          const h = packed.length === 0 ? firstWithSepH : candidate.totalHeight;
          if (used + h <= remainingBudget) {
            packed.push({ verse: candidate.verse, idx: candidate.idx });
            used += h;
            cursor += 1;
          } else {
            break;
          }
        }

        if (packed.length === 0) {
          packed.push({ verse: firstVerse.verse, idx: firstVerse.idx });
          cursor += 1;
        }

        folioCounterRef.value += 1;
        chapterPages.push({
          folioNumber: folioCounterRef.value,
          isCoverPage: false,
          chapterIdx: chIdx,
          chapterTitle: group.title,
          isChapterStart: isFirstPageOfChapter,
          items: packed,
          typography: defaultProfile,
          requiresInnerScroll: false,
        });
        isFirstPageOfChapter = false;
      }

      return chapterPages;
    },
    [grantha, chapterGroups, isTamilBook]
  );

  // Real-DOM dynamic pagination inside Parchment fonts & borders (time-sliced across frames for large scriptures)
  useLayoutEffect(() => {
    const host = measureHostRef.current;
    if (!host || stageSize.width <= 0 || stageSize.height <= 0) return;

    const cacheKey = `${grantha.id}|parchment|${meaningLang}|${preferences.fontScale}|${stageSize.width}|${stageSize.height}|${fontsLoadedTick}`;
    const basePx = getPrintedBasePx(preferences.fontScale);
    const defaultProfile = buildPrintedTypographyProfile(basePx, 1.0, isTamilBook);

    const resetTurnState = () => {
      if (animRef.current?.rafId) {
        cancelAnimationFrame(animRef.current.rafId);
      }
      if (flipSafetyTimerRef.current !== null) {
        window.clearTimeout(flipSafetyTimerRef.current);
        flipSafetyTimerRef.current = null;
      }
      animRef.current = null;
      isFlippingRef.current = false;
      setActiveTurn(null);
      clearTurnStyles();
    };

    const applyAnchorPage = (list: PrintedPageModel[], fallbackToExisting: boolean) => {
      if (list.length === 0) return;
      const anchor = anchorVerseIdRef.current;
      if (anchor) {
        const matchIdx = list.findIndex((p) => p.items.some((item) => item.verse.id === anchor));
        if (matchIdx >= 0) {
          setPageIdx(matchIdx);
          return;
        }
      }
      if (fallbackToExisting) {
        setPageIdx(Math.max(0, Math.min(list.length - 1, latestPageIdxRef.current)));
      }
    };

    const cached = getCachedPageLayout(cacheKey);
    if (cached) {
      resetTurnState();
      pagesRef.current = cached;
      setPages(cached);
      applyAnchorPage(cached, true);
      return;
    }

    host.className = 'printed-theme-parchment';
    const coverPage: PrintedPageModel = {
      folioNumber: 0,
      isCoverPage: true,
      chapterIdx: 0,
      chapterTitle: firstChapterTitle,
      isChapterStart: true,
      items: [],
      typography: defaultProfile,
      requiresInnerScroll: false,
    };

    if (grantha.verses.length === 0) {
      const single = [coverPage];
      setCachedPageLayout(cacheKey, single);
      resetTurnState();
      pagesRef.current = single;
      setPages(single);
      setPageIdx(0);
      return;
    }

    const safetyBufferPx = 8;
    const usableHeight = Math.max(165, stageSize.height - safetyBufferPx);
    const builtPages: PrintedPageModel[] = [coverPage];
    const folioCounterRef = { value: 0 };

    const anchorId = anchorVerseIdRef.current;
    const anchorChapterIdx = anchorId
      ? Math.max(
          0,
          chapterGroups.findIndex((g) => g.items.some((item) => item.verse.id === anchorId))
        )
      : 0;
    const syncChapterLimit =
      grantha.verses.length <= LARGE_BOOK_PROGRESSIVE_THRESHOLD || chapterGroups.length <= 1
        ? chapterGroups.length - 1
        : anchorChapterIdx;

    let chIdx = 0;
    while (chIdx <= syncChapterLimit && chIdx < chapterGroups.length) {
      const chapterPages = paginateSingleChapter(
        chIdx,
        meaningLang,
        host,
        basePx,
        defaultProfile,
        usableHeight,
        folioCounterRef
      );
      builtPages.push(...chapterPages);
      chIdx += 1;
    }

    if (chIdx >= chapterGroups.length) {
      host.innerHTML = '';
      setCachedPageLayout(cacheKey, builtPages);
      resetTurnState();
      pagesRef.current = builtPages;
      setPages(builtPages);
      applyAnchorPage(builtPages, true);
      return;
    }

    // Commit initial chapters immediately (including any resumed chapter), then slice remaining chapters cleanly across rAF frames
    resetTurnState();
    const initialSnapshot = [...builtPages];
    pagesRef.current = initialSnapshot;
    setPages(initialSnapshot);
    applyAnchorPage(initialSnapshot, true);

    let cancelled = false;
    let rafId = 0;

    const runBatch = () => {
      if (cancelled) return;
      const batchHost = measureHostRef.current;
      if (!batchHost) return;
      batchHost.className = 'printed-theme-parchment';

      const frameStart = performance.now();
      while (chIdx < chapterGroups.length) {
        const chapterPages = paginateSingleChapter(
          chIdx,
          meaningLang,
          batchHost,
          basePx,
          defaultProfile,
          usableHeight,
          folioCounterRef
        );
        builtPages.push(...chapterPages);
        chIdx += 1;
        if (performance.now() - frameStart >= FRAME_LAYOUT_BUDGET_MS) {
          break;
        }
      }

      if (chIdx >= chapterGroups.length) {
        batchHost.innerHTML = '';
        const finalPages = [...builtPages];
        setCachedPageLayout(cacheKey, finalPages);
        pagesRef.current = finalPages;
        setPages(finalPages);
        return;
      }

      const progressSnapshot = [...builtPages];
      pagesRef.current = progressSnapshot;
      setPages(progressSnapshot);
      rafId = requestAnimationFrame(runBatch);
    };

    rafId = requestAnimationFrame(runBatch);
    return () => {
      cancelled = true;
      if (rafId) cancelAnimationFrame(rafId);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    grantha,
    chapterGroups,
    firstChapterTitle,
    meaningLang,
    stageSize.width,
    stageSize.height,
    preferences.fontScale,
    isTamilBook,
    fontsLoadedTick,
    paginateSingleChapter,
  ]);

  // Staggered time-sliced pre-warm of opposite meaning language on Parchment
  useEffect(() => {
    const host = measureHostRef.current;
    if (
      !host ||
      stageSize.width <= 0 ||
      stageSize.height <= 0 ||
      fontsLoadedTick === 0 ||
      grantha.verses.length === 0 ||
      grantha.verses.length > 300
    ) {
      return;
    }

    const otherLang: ReaderMeaningLang = meaningLang === 'hindi' ? 'english' : 'hindi';
    const otherKey = `${grantha.id}|parchment|${otherLang}|${preferences.fontScale}|${stageSize.width}|${stageSize.height}|${fontsLoadedTick}`;
    if (getCachedPageLayout(otherKey)) return;

    let cancelled = false;
    let rafId = 0;

    const timer = window.setTimeout(() => {
      if (cancelled || getCachedPageLayout(otherKey)) return;
      const basePx = getPrintedBasePx(preferences.fontScale);
      const defaultProfile = buildPrintedTypographyProfile(basePx, 1.0, isTamilBook);
      const usableHeight = Math.max(165, stageSize.height - 8);
      const builtPages: PrintedPageModel[] = [
        {
          folioNumber: 0,
          isCoverPage: true,
          chapterIdx: 0,
          chapterTitle: firstChapterTitle,
          isChapterStart: true,
          items: [],
          typography: defaultProfile,
          requiresInnerScroll: false,
        },
      ];
      const folioCounterRef = { value: 0 };
      let chIdx = 0;

      const stepPrewarm = () => {
        if (cancelled) return;
        const warmHost = measureHostRef.current;
        if (!warmHost) return;
        warmHost.className = 'printed-theme-parchment';

        const frameStart = performance.now();
        while (chIdx < chapterGroups.length) {
          const chapterPages = paginateSingleChapter(
            chIdx,
            otherLang,
            warmHost,
            basePx,
            defaultProfile,
            usableHeight,
            folioCounterRef
          );
          builtPages.push(...chapterPages);
          chIdx += 1;
          if (performance.now() - frameStart >= 6) {
            break;
          }
        }

        if (chIdx >= chapterGroups.length) {
          warmHost.innerHTML = '';
          setCachedPageLayout(otherKey, builtPages);
          return;
        }
        rafId = requestAnimationFrame(stepPrewarm);
      };

      rafId = requestAnimationFrame(stepPrewarm);
    }, 180);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [
    grantha,
    chapterGroups,
    firstChapterTitle,
    meaningLang,
    stageSize.width,
    stageSize.height,
    preferences.fontScale,
    isTamilBook,
    fontsLoadedTick,
    paginateSingleChapter,
  ]);

  const totalPages = pages.length;
  const totalFolioPages = Math.max(0, totalPages - 1);
  const safePageIdx = totalPages > 0 ? Math.max(0, Math.min(totalPages - 1, pageIdx)) : 0;
  const currentPage = totalPages > 0 ? pages[safePageIdx] : null;
  const displayPageIdx =
    activeTurn?.committedTargetIdx !== null && activeTurn?.committedTargetIdx !== undefined
      ? activeTurn.committedTargetIdx
      : safePageIdx;
  const displayPage = totalPages > 0 ? pages[displayPageIdx] ?? currentPage : currentPage;

  const pagesRef = useRef(pages);
  pagesRef.current = pages;
  const totalPagesRef = useRef(totalPages);
  totalPagesRef.current = totalPages;
  const currentPageRef = useRef(currentPage);
  currentPageRef.current = currentPage;

  const isFlippingRef = useRef(false);
  const flipSafetyTimerRef = useRef<number | null>(null);
  const animRef = useRef<{
    rafId: number | null;
    dir: 'next' | 'prev';
    targetPageIdx: number;
    willCommit: boolean;
    progress: number;
  } | null>(null);

  const applyTurnStyles = useCallback((dir: 'next' | 'prev', rawP: number) => {
    const el = spreadRef.current;
    if (!el) return;
    const p = Math.max(0, Math.min(1, rawP));
    const arc = Math.sin(p * Math.PI);
    const inv = 1 - p;

    const angleP = dir === 'next' ? p : inv;
    const deg = -angleP * 96;
    const tiltX = arc * 1.1;
    const tiltZ = -arc * 0.7;
    const leafOpacity =
      dir === 'prev'
        ? Math.min(1, 0.25 + p * 0.95)
        : angleP <= 0.78
          ? 1
          : Math.max(0.08, 1 - (angleP - 0.78) / 0.22);
    const curlOpacity = Math.min(1, arc * 0.85 + angleP * 0.14);

    const underShadowOpacity =
      dir === 'next'
        ? Math.max(0, Math.min(0.85, (1 - p) * 0.82))
        : Math.max(0, Math.min(0.82, p * 0.8));
    const underShadowMid =
      dir === 'next' ? Math.round(52 - p * 34) : Math.round(18 + p * 34);
    const underShadowEdge =
      dir === 'next' ? Math.round(88 - p * 54) : Math.round(34 + p * 54);

    el.style.setProperty('--turn-deg', deg.toFixed(3));
    el.style.setProperty('--turn-tilt-x', tiltX.toFixed(3));
    el.style.setProperty('--turn-tilt-z', tiltZ.toFixed(3));
    el.style.setProperty('--turn-arc', arc.toFixed(3));
    el.style.setProperty('--turn-opacity', leafOpacity.toFixed(3));
    el.style.setProperty('--turn-curl-opacity', curlOpacity.toFixed(3));
    el.style.setProperty('--under-shadow-opacity', underShadowOpacity.toFixed(3));
    el.style.setProperty('--under-shadow-mid', `${underShadowMid}%`);
    el.style.setProperty('--under-shadow-edge', `${underShadowEdge}%`);
  }, []);

  const clearTurnStyles = useCallback(() => {
    const el = spreadRef.current;
    if (!el) return;
    el.style.setProperty('--turn-deg', '0');
    el.style.setProperty('--turn-tilt-x', '0');
    el.style.setProperty('--turn-tilt-z', '0');
    el.style.setProperty('--turn-arc', '0');
    el.style.setProperty('--turn-opacity', '1');
    el.style.setProperty('--turn-curl-opacity', '0');
    el.style.setProperty('--under-shadow-opacity', '0');
    el.style.setProperty('--tug-deg', '0');
  }, []);

  const clearFlipSafetyTimer = useCallback(() => {
    if (flipSafetyTimerRef.current !== null) {
      window.clearTimeout(flipSafetyTimerRef.current);
      flipSafetyTimerRef.current = null;
    }
  }, []);

  const boundaryResetTimerRef = useRef<number | null>(null);
  const clearBoundaryResetTimer = useCallback(() => {
    if (boundaryResetTimerRef.current !== null) {
      window.clearTimeout(boundaryResetTimerRef.current);
      boundaryResetTimerRef.current = null;
    }
  }, []);

  const cancelOngoingTurn = useCallback(
    (commitIfPending: boolean): number => {
      clearFlipSafetyTimer();
      const active = animRef.current;
      let resolvedIdx = latestPageIdxRef.current;
      if (active) {
        if (active.rafId !== null) {
          cancelAnimationFrame(active.rafId);
        }
        if (commitIfPending && active.willCommit) {
          resolvedIdx = active.targetPageIdx;
          setPageIdx(resolvedIdx);
        }
        animRef.current = null;
      }
      isFlippingRef.current = false;
      setActiveTurn(null);
      clearTurnStyles();
      return resolvedIdx;
    },
    [clearFlipSafetyTimer, clearTurnStyles, setPageIdx]
  );

  useEffect(() => {
    if (!currentPage) return;
    resonanceControl.pulseNode({ chapterIdx: currentPage.chapterIdx, intensity: 0.65 });
    if (currentPage.isCoverPage) {
      anchorVerseIdRef.current = null;
      return;
    }
    if (currentPage.items.length > 0) {
      anchorVerseIdRef.current = currentPage.items[0].verse.id;
      onUpdateProgress(grantha.id, currentPage.items[0].idx);
    }
    if (scrollPageRef.current) {
      scrollPageRef.current.scrollTop = 0;
    }
  }, [grantha.id, currentPage, onUpdateProgress]);

  const animateTurn = useCallback(
    (
      dir: 'next' | 'prev',
      fromP: number,
      toP: number,
      willCommit: boolean,
      baseIdx: number,
      targetIdx: number
    ) => {
      const list = pagesRef.current;
      const clampedTarget = getClampedTargetIdx(baseIdx, dir, list.length);
      if (list.length === 0 || targetIdx !== clampedTarget || clampedTarget === baseIdx) {
        isFlippingRef.current = false;
        setActiveTurn(null);
        clearTurnStyles();
        return;
      }

      const prefersReducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (prefersReducedMotion) {
        clearFlipSafetyTimer();
        if (animRef.current?.rafId) cancelAnimationFrame(animRef.current.rafId);
        animRef.current = null;
        isFlippingRef.current = false;
        setActiveTurn(null);
        clearTurnStyles();
        if (willCommit) setPageIdx(clampedTarget);
        return;
      }

      const underPage = dir === 'next' ? list[clampedTarget] : list[baseIdx];
      const turningPage = dir === 'next' ? list[baseIdx] : list[clampedTarget];
      if (!underPage || !turningPage) {
        isFlippingRef.current = false;
        setActiveTurn(null);
        clearTurnStyles();
        return;
      }

      clearFlipSafetyTimer();
      if (animRef.current?.rafId) {
        cancelAnimationFrame(animRef.current.rafId);
      }

      isFlippingRef.current = true;
      resonanceControl.setSwiping(true);
      setActiveTurn({
        dir,
        underPage,
        turningPage,
        targetPageIdx: clampedTarget,
        committedTargetIdx: willCommit ? clampedTarget : null,
      });
      applyTurnStyles(dir, fromP);

      const distance = Math.abs(toP - fromP);
      const durationMs = willCommit
        ? Math.max(150, Math.round(215 * Math.max(0.4, distance)))
        : Math.max(110, Math.round(150 * Math.max(0.4, distance)));
      const startTime = performance.now();

      const state = {
        rafId: null as number | null,
        dir,
        targetPageIdx: clampedTarget,
        willCommit,
        progress: fromP,
      };
      animRef.current = state;

      const finalizeTurn = () => {
        if (animRef.current !== state) return;
        clearFlipSafetyTimer();
        if (state.rafId !== null) {
          cancelAnimationFrame(state.rafId);
        }
        animRef.current = null;
        isFlippingRef.current = false;
        if (willCommit) {
          setPageIdx(clampedTarget);
        }
        setActiveTurn(null);
        clearTurnStyles();
        resonanceControl.setSwiping(false);
      };

      const step = (now: number) => {
        if (animRef.current !== state) return;
        const elapsed = Math.max(0, now - startTime);
        const t = Math.min(1, elapsed / durationMs);
        const eased = 1 - Math.pow(1 - t, 3);
        const curP = fromP + (toP - fromP) * eased;
        state.progress = curP;
        applyTurnStyles(dir, curP);

        if (t < 1) {
          state.rafId = requestAnimationFrame(step);
        } else {
          finalizeTurn();
        }
      };

      flipSafetyTimerRef.current = window.setTimeout(finalizeTurn, durationMs + 160);
      state.rafId = requestAnimationFrame(step);
    },
    [applyTurnStyles, clearFlipSafetyTimer, clearTurnStyles, setPageIdx]
  );

  // Decisive single-gesture navigation (boundary pulses gently and springs right back without stalling)
  const triggerStepWithFeedback = useCallback(
    (dir: 'next' | 'prev', explicitBaseIdx?: number) => {
      const baseIdx = explicitBaseIdx ?? cancelOngoingTurn(true);
      const count = totalPagesRef.current;
      const targetIdx = getClampedTargetIdx(baseIdx, dir, count);
      if (targetIdx === baseIdx) {
        clearBoundaryResetTimer();
        setTugDragging(false);
        spreadRef.current?.style.setProperty('--tug-deg', dir === 'next' ? '-4.5' : '4.5');
        boundaryResetTimerRef.current = window.setTimeout(() => {
          spreadRef.current?.style.setProperty('--tug-deg', '0');
          boundaryResetTimerRef.current = null;
        }, 150);
        return;
      }
      animateTurn(dir, 0, 1, true, baseIdx, targetIdx);
    },
    [cancelOngoingTurn, animateTurn, clearBoundaryResetTimer]
  );

  const navigateStep = useCallback(
    (dir: 'next' | 'prev') => triggerStepWithFeedback(dir),
    [triggerStepWithFeedback]
  );

  const goToNextPage = useCallback(() => navigateStep('next'), [navigateStep]);
  const goToPrevPage = useCallback(() => navigateStep('prev'), [navigateStep]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' && !studyOpen && !tocOpen) goToNextPage();
      else if (e.key === 'ArrowLeft' && !studyOpen && !tocOpen) goToPrevPage();
      else if (e.key === 'Escape') {
        if (studyOpen) setStudyOpen(false);
        else if (tocOpen) setTocOpen(false);
        else if (!deskBarVisible) setDeskBarVisible(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [goToNextPage, goToPrevPage, tocOpen, studyOpen, deskBarVisible]);

  // Unified single-gesture swipe turning for mobile Touch & desktop Mouse/Pen
  const touchStateRef = useRef<SwipeGestureState | null>(null);
  const mouseSwipeRef = useRef<SwipeGestureState | null>(null);
  const windowPointerCleanupRef = useRef<(() => void) | null>(null);
  const lastTouchEndedAtRef = useRef(0);
  const lastPointerTravelRef = useRef(0);

  useEffect(() => {
    return () => {
      windowPointerCleanupRef.current?.();
      windowPointerCleanupRef.current = null;
      if (animRef.current?.rafId !== null && animRef.current?.rafId !== undefined) {
        cancelAnimationFrame(animRef.current.rafId);
      }
      clearFlipSafetyTimer();
      clearBoundaryResetTimer();
    };
  }, [clearFlipSafetyTimer, clearBoundaryResetTimer]);

  const evaluateSwipeMove = useCallback(
    (st: SwipeGestureState, dx: number, dy: number): boolean => {
      if (st.aborted || st.triggered) return st.lockedHorizontal;
      const isScrollable = Boolean(currentPageRef.current?.requiresInnerScroll);

      if (isScrollable && Math.abs(dy) > 16 && Math.abs(dy) > Math.abs(dx) * 1.35) {
        st.aborted = true;
        return false;
      }

      const minDx = isScrollable ? SWIPE_TRIGGER_DX_SCROLLABLE : SWIPE_TRIGGER_DX_STATIC;
      const isFastFlick = Math.abs(dx) >= SWIPE_FLICK_MIN_DX && st.peakVelocity >= SWIPE_FLICK_MIN_VELOCITY;
      const ratioOk = Math.abs(dx) > Math.abs(dy) * (isScrollable ? 1.15 : 0.9);

      if ((Math.abs(dx) >= minDx || isFastFlick) && ratioOk) {
        st.lockedHorizontal = true;
        st.triggered = true;
        window.getSelection()?.removeAllRanges?.();
        const dir: 'next' | 'prev' = dx < 0 ? 'next' : 'prev';
        triggerStepWithFeedback(dir, st.baseIdx);
        return true;
      }

      return false;
    },
    [triggerStepWithFeedback]
  );

  const evaluateSwipeEnd = useCallback(
    (st: SwipeGestureState | null, clientX: number | undefined, isCancel = false) => {
      if (!st || st.aborted || st.triggered) return;
      const now = performance.now();
      const endX = clientX ?? st.lastX;
      const dx = endX - st.startX;
      const dy = st.lastY - st.startY;
      const dt = Math.max(1, now - st.startTime);
      const velocity = Math.max(Math.abs(dx) / dt, st.peakVelocity);

      const isScrollable = Boolean(currentPageRef.current?.requiresInnerScroll);
      const minDx = isScrollable ? SWIPE_TRIGGER_DX_SCROLLABLE : SWIPE_TRIGGER_DX_STATIC;
      const ratioOk = Math.abs(dx) > Math.abs(dy) * 0.85;

      // Commit cleanly even on cancel if horizontal flick intent was unambiguous
      if (
        ratioOk &&
        ((!isCancel && (Math.abs(dx) >= minDx || (Math.abs(dx) >= SWIPE_FLICK_MIN_DX && velocity >= SWIPE_FLICK_MIN_VELOCITY))) ||
          (isCancel && Math.abs(dx) >= 20))
      ) {
        st.triggered = true;
        const dir: 'next' | 'prev' = dx < 0 ? 'next' : 'prev';
        triggerStepWithFeedback(dir, st.baseIdx);
      }
    },
    [triggerStepWithFeedback]
  );

  const isCurrentPageScrollable = Boolean(currentPage?.requiresInnerScroll);

  useEffect(() => {
    const el = spreadRef.current;
    if (!el) return;

    const onNativeTouchStart = (e: TouchEvent) => {
      if ((e.target as HTMLElement | null)?.closest('button, [data-reader-control]')) {
        touchStateRef.current = null;
        return;
      }
      if (e.touches.length !== 1) {
        touchStateRef.current = null;
        return;
      }
      window.getSelection()?.removeAllRanges?.();
      resonanceControl.setSwiping(true);
      const resolvedBase = animRef.current ? cancelOngoingTurn(true) : latestPageIdxRef.current;
      const touch = e.touches[0];
      const now = performance.now();
      lastPointerTravelRef.current = 0;
      touchStateRef.current = {
        startX: touch.clientX,
        startY: touch.clientY,
        lastX: touch.clientX,
        lastY: touch.clientY,
        prevX: touch.clientX,
        prevTime: now,
        startTime: now,
        peakVelocity: 0,
        lockedHorizontal: false,
        aborted: false,
        triggered: false,
        baseIdx: resolvedBase,
      };
    };

    const onNativeTouchMove = (e: TouchEvent) => {
      const st = touchStateRef.current;
      if (!st || st.aborted || e.touches.length !== 1) return;
      const touch = e.touches[0];
      const now = performance.now();
      const dx = touch.clientX - st.startX;
      const dy = touch.clientY - st.startY;
      const dtStep = now - st.prevTime;
      const stepDx = touch.clientX - st.prevX;
      if (dtStep > 0 && ((dx <= 0 && stepDx < 0) || (dx >= 0 && stepDx > 0))) {
        st.peakVelocity = Math.max(st.peakVelocity, Math.abs(stepDx) / dtStep);
      }
      st.prevX = touch.clientX;
      st.prevTime = now;
      st.lastX = touch.clientX;
      st.lastY = touch.clientY;
      lastPointerTravelRef.current = Math.max(lastPointerTravelRef.current, Math.hypot(dx, dy));

      const didTrigger = evaluateSwipeMove(st, dx, dy);
      if (!isCurrentPageScrollable && (didTrigger || st.lockedHorizontal) && e.cancelable) {
        e.preventDefault();
      }
    };

    const onNativeTouchEnd = (e: TouchEvent) => {
      const st = touchStateRef.current;
      touchStateRef.current = null;
      lastTouchEndedAtRef.current = performance.now();
      evaluateSwipeEnd(st, e.changedTouches[0]?.clientX, false);
      if (!isFlippingRef.current) {
        resonanceControl.setSwiping(false);
      }
    };

    const onNativeTouchCancel = () => {
      const st = touchStateRef.current;
      touchStateRef.current = null;
      lastTouchEndedAtRef.current = performance.now();
      evaluateSwipeEnd(st, st?.lastX, true);
      if (!isFlippingRef.current) {
        resonanceControl.setSwiping(false);
      }
    };

    el.addEventListener('touchstart', onNativeTouchStart, { passive: true });
    el.addEventListener('touchmove', onNativeTouchMove, { passive: isCurrentPageScrollable });
    el.addEventListener('touchend', onNativeTouchEnd, { passive: true });
    el.addEventListener('touchcancel', onNativeTouchCancel, { passive: true });
    return () => {
      el.removeEventListener('touchstart', onNativeTouchStart);
      el.removeEventListener('touchmove', onNativeTouchMove);
      el.removeEventListener('touchend', onNativeTouchEnd);
      el.removeEventListener('touchcancel', onNativeTouchCancel);
    };
  }, [cancelOngoingTurn, evaluateSwipeMove, evaluateSwipeEnd, isCurrentPageScrollable]);

  const handlePointerDown = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType === 'touch' || e.button !== 0) return;
    if ((e.target as HTMLElement | null)?.closest('button, [data-reader-control]')) return;
    windowPointerCleanupRef.current?.();
    window.getSelection()?.removeAllRanges?.();

    const resolvedBase = animRef.current ? cancelOngoingTurn(true) : latestPageIdxRef.current;
    const now = performance.now();
    lastPointerTravelRef.current = 0;

    const st: SwipeGestureState = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      lastX: e.clientX,
      lastY: e.clientY,
      prevX: e.clientX,
      prevTime: now,
      startTime: now,
      peakVelocity: 0,
      lockedHorizontal: false,
      aborted: false,
      triggered: false,
      baseIdx: resolvedBase,
    };
    mouseSwipeRef.current = st;

    const onWinPointerMove = (ev: PointerEvent) => {
      if (mouseSwipeRef.current !== st || ev.pointerId !== st.pointerId || st.aborted) return;
      const moveNow = performance.now();
      const dx = ev.clientX - st.startX;
      const dy = ev.clientY - st.startY;
      const dtStep = moveNow - st.prevTime;
      const stepDx = ev.clientX - st.prevX;
      if (dtStep > 0 && ((dx <= 0 && stepDx < 0) || (dx >= 0 && stepDx > 0))) {
        st.peakVelocity = Math.max(st.peakVelocity, Math.abs(stepDx) / dtStep);
      }
      st.prevX = ev.clientX;
      st.prevTime = moveNow;
      st.lastX = ev.clientX;
      st.lastY = ev.clientY;
      lastPointerTravelRef.current = Math.max(lastPointerTravelRef.current, Math.hypot(dx, dy));
      evaluateSwipeMove(st, dx, dy);
    };

    const onWinPointerFinish = (ev: PointerEvent) => {
      if (mouseSwipeRef.current !== st || ev.pointerId !== st.pointerId) return;
      mouseSwipeRef.current = null;
      windowPointerCleanupRef.current?.();
      windowPointerCleanupRef.current = null;
      evaluateSwipeEnd(st, ev.clientX, ev.type === 'pointercancel');
    };

    window.addEventListener('pointermove', onWinPointerMove);
    window.addEventListener('pointerup', onWinPointerFinish);
    window.addEventListener('pointercancel', onWinPointerFinish);
    windowPointerCleanupRef.current = () => {
      window.removeEventListener('pointermove', onWinPointerMove);
      window.removeEventListener('pointerup', onWinPointerFinish);
      window.removeEventListener('pointercancel', onWinPointerFinish);
    };
  };

  const handleClickPage = (e: React.MouseEvent<HTMLElement>) => {
    if ((e.target as HTMLElement | null)?.closest('button, [data-reader-control]')) return;
    if (lastPointerTravelRef.current >= TAP_MAX_TRAVEL_PX) return;
    if (performance.now() - lastTouchEndedAtRef.current < 260 && lastPointerTravelRef.current >= 4) {
      return;
    }

    const rect = e.currentTarget.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / Math.max(1, rect.width);

    if (relX <= 0.2) {
      goToPrevPage();
    } else if (relX >= 0.8) {
      goToNextPage();
    } else {
      setDeskBarVisible((v) => !v);
    }
  };

  const chapterStartPages = useMemo(() => {
    return chapterGroups.map((group, chIdx) => {
      const idx = pages.findIndex((p) => !p.isCoverPage && p.chapterIdx === chIdx);
      return {
        chIdx,
        title: group.title,
        startPageIdx: idx >= 0 ? idx : 1,
        folioNumber: idx >= 0 ? pages[idx].folioNumber : 1,
      };
    });
  }, [chapterGroups, pages]);

  const primaryVerse = displayPage?.items[0]?.verse ?? null;
  const isPrimaryBookmarked = primaryVerse ? bookmarks.includes(primaryVerse.id) : false;

  const tocPalette = {
    bg: 'bg-[#f4ebd9] text-[#241911] border border-[#9e7b56]',
    sub: 'text-[#705843]',
    border: 'border-[#d3c1a5]',
    active: 'bg-[#e8d9be] font-semibold text-[#5d361d]',
    idle: 'text-[#322419] hover:bg-[#eee2cb]',
  };

  const readerPortal = (
    <div
      className="printed-reader-desk"
      style={{
        paddingTop: 'env(safe-area-inset-top, 0px)',
        paddingBottom: 'env(safe-area-inset-bottom, 0px)',
      }}
    >
      {/* ==================== OUTER CONTROLS (OUTSIDE THE BOOK PAGE) ==================== */}
      {deskBarVisible ? (
        <header className="printed-desk-bar">
          <div className="max-w-[740px] mx-auto px-2.5 sm:px-3 py-1.5 flex flex-wrap items-center justify-between gap-y-1.5 gap-x-2">
            <div className="flex items-center gap-2 min-w-0">
              <button
                type="button"
                onClick={onClose}
                className="printed-desk-btn shrink-0"
                aria-label="Return to Granth Mahakosh"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span className="hidden xs:inline sm:inline">Library</span>
              </button>
              <div className="min-w-0 leading-tight">
                <p className="text-[11.5px] font-semibold truncate text-[#f0e7d8] max-w-[165px] sm:max-w-[260px]">
                  {grantha.title}
                </p>
                {displayPage && (
                  <p className="text-[10px] text-[#b4a48e] tabular-nums truncate max-w-[165px] sm:max-w-[280px]">
                    {displayPage.isCoverPage
                      ? grantha.verses.length === 0
                        ? 'Pending Import / Bibliographic Only'
                        : `Cover Page · ${totalFolioPages} Folios`
                      : `p. ${displayPage.folioNumber}/${totalFolioPages} · ${
                          grantha.id === 'tantraloka' || grantha.id === 'sivadristi'
                            ? 'Āhnika'
                            : grantha.id === 'kamika-agama' || grantha.id === 'vamakesvarimata'
                              ? 'Paṭala'
                              : grantha.id === 'kularnava-tantra'
                                ? 'Ullāsa'
                                : grantha.id === 'siddha-siddhanta-paddhati'
                                  ? 'Upadeśa'
                                  : 'Ch.'
                        } ${toRomanChapter(
                          displayPage.chapterIdx + 1
                        )} · ${displayPage.chapterTitle}`}
                  </p>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-1 min-w-0 max-w-full">
              {totalPages > 1 && (
                <div className="hidden sm:flex items-center gap-1">
                  <button
                    type="button"
                    disabled={displayPageIdx === 0}
                    onClick={goToPrevPage}
                    className="printed-desk-btn disabled:opacity-30"
                    aria-label="Previous page"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={displayPageIdx >= totalPages - 1}
                    onClick={goToNextPage}
                    className="printed-desk-btn disabled:opacity-30"
                    aria-label="Next page"
                  >
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}

              {primaryVerse && (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      setTocOpen(false);
                      setStudyLang(meaningLang);
                      setStudyOpen((v) => !v);
                    }}
                    className={`printed-desk-btn !px-1.5 shrink-0 ${studyOpen ? 'printed-desk-btn-active' : ''}`}
                    aria-label="Open word-by-word meanings and bhashya"
                    title="Padārtha & Bhāṣya"
                  >
                    <BookOpenText className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleBookmark(primaryVerse.id)}
                    className={`printed-desk-btn !px-1.5 shrink-0 ${isPrimaryBookmarked ? 'printed-desk-btn-active' : ''}`}
                    aria-label={isPrimaryBookmarked ? 'Remove bookmark' : 'Bookmark page'}
                    title={isPrimaryBookmarked ? 'Bookmarked' : 'Bookmark current verse'}
                  >
                    {isPrimaryBookmarked ? (
                      <BookmarkCheck className="w-3.5 h-3.5" />
                    ) : (
                      <Bookmark className="w-3.5 h-3.5" />
                    )}
                  </button>
                </>
              )}

              {chapterGroups.length > 0 && (
                <button
                  type="button"
                  onClick={() => setTocOpen((v) => !v)}
                  className={`printed-desk-btn !px-1.5 shrink-0 ${tocOpen ? 'printed-desk-btn-active' : ''}`}
                  aria-label="Open table of contents"
                >
                  <List className="w-3.5 h-3.5" />
                </button>
              )}

              <div className="flex rounded overflow-hidden border border-[rgba(226,200,152,0.18)] shrink-0">
                {(['normal', 'large', 'xlarge'] as const).map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => onUpdatePreferences({ fontScale: sz })}
                    className={`min-h-[28px] px-1.5 text-[10px] sm:text-[10.5px] cursor-pointer transition-colors ${
                      preferences.fontScale === sz
                        ? 'bg-[#e6cfa4] text-[#1f140c] font-semibold'
                        : 'text-[#c4b6a1] hover:text-[#f8efe0]'
                    }`}
                    aria-label={`Text size ${sz}`}
                  >
                    {sz === 'normal' ? 'A' : sz === 'large' ? 'A+' : 'A++'}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setDeskBarVisible(false)}
                className="printed-desk-btn !px-1.5 shrink-0"
                title="Hide controls (tap center of page to show)"
                aria-label="Hide reader controls"
              >
                <Maximize2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </header>
      ) : (
        <div
          className="fixed right-2 z-[130] flex items-center gap-1.5"
          style={{ top: 'calc(env(safe-area-inset-top, 0px) + 8px)' }}
        >
          <button
            type="button"
            onClick={() => setDeskBarVisible(true)}
            className="h-8 px-2.5 rounded bg-[#18120d]/85 text-[#f0e5d1] border border-white/15 text-[11px] inline-flex items-center gap-1 cursor-pointer opacity-80 hover:opacity-100"
            aria-label="Show reader controls"
          >
            <Minimize2 className="w-3 h-3" />
            <span>Menu</span>
          </button>
        </div>
      )}

      {/* ==================== DETACHED TABLE OF CONTENTS DRAWER ==================== */}
      {tocOpen && (
        <div className="printed-toc-backdrop" onClick={() => setTocOpen(false)}>
          <nav
            aria-label="Book Contents"
            onClick={(e) => e.stopPropagation()}
            className={`printed-toc-sheet space-y-3 ${tocPalette.bg}`}
          >
            <div className={`flex items-start justify-between gap-3 pb-2.5 border-b ${tocPalette.border}`}>
              <div>
                <p className={`text-[10px] uppercase tracking-[0.2em] ${tocPalette.sub}`}>
                  Table of Contents
                </p>
                <h2 className="text-base font-semibold mt-0.5">{grantha.title}</h2>
                <p className={`pb-font-deva-body text-xs ${tocPalette.sub}`}>
                  {getDisplaySanskritTitle(grantha)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setTocOpen(false)}
                className="p-1 opacity-75 hover:opacity-100 cursor-pointer"
                aria-label="Close table of contents"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="overflow-y-auto space-y-1 pr-1">
              <button
                type="button"
                onClick={() => {
                  cancelOngoingTurn(false);
                  setPageIdx(0);
                  setTocOpen(false);
                }}
                className={`w-full text-left px-2.5 py-2 border-b ${tocPalette.border} text-xs flex items-baseline justify-between gap-3 cursor-pointer transition-colors ${
                  displayPage?.isCoverPage ? tocPalette.active : tocPalette.idle
                }`}
              >
                <span className="pb-font-deva-body leading-snug">
                  ॐ · मुख्यपृष्ठम् (Opening Cover)
                </span>
                <span className={`shrink-0 text-[11px] italic ${tocPalette.sub}`}>Cover</span>
              </button>

              {chapterStartPages.map((ch) => {
                const isActive = !displayPage?.isCoverPage && displayPage?.chapterIdx === ch.chIdx;
                return (
                  <button
                    key={`${ch.title}-${ch.chIdx}`}
                    type="button"
                    onClick={() => {
                      cancelOngoingTurn(false);
                      setPageIdx(ch.startPageIdx);
                      setTocOpen(false);
                    }}
                    className={`w-full text-left px-2.5 py-2 border-b ${tocPalette.border} text-xs flex items-baseline justify-between gap-3 cursor-pointer transition-colors ${
                      isActive ? tocPalette.active : tocPalette.idle
                    }`}
                  >
                    <span className="pb-font-deva-body leading-snug">{ch.title}</span>
                    {totalFolioPages > 0 && (
                      <span className={`shrink-0 tabular-nums text-[11px] ${tocPalette.sub}`}>
                        {ch.folioNumber}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </nav>
        </div>
      )}

      {/* ==================== WORD-BY-WORD PADĀRTHA & BHĀṢYA STUDY DRAWER ==================== */}
      {studyOpen && displayPage && displayPage.items.length > 0 && (
        <div className="printed-toc-backdrop" onClick={() => setStudyOpen(false)}>
          <aside
            role="dialog"
            aria-modal="true"
            aria-label="Word-by-word meaning and Bhashya"
            onClick={(e) => e.stopPropagation()}
            className={`printed-toc-sheet printed-study-sheet space-y-4 ${tocPalette.bg}`}
          >
            <div className={`flex flex-wrap sm:flex-nowrap items-start justify-between gap-3 pb-3 border-b ${tocPalette.border}`}>
              <div className="min-w-0 flex-1">
                <p className={`text-[10px] uppercase tracking-[0.16em] ${tocPalette.sub}`}>
                  Padārtha &amp; Bhāṣya · Study Sheet
                </p>
                <h2 className="text-base font-semibold mt-0.5 leading-snug break-words">
                  {grantha.title}
                </h2>
                <p className={`pb-font-deva-body text-xs leading-snug ${tocPalette.sub}`}>
                  शब्दार्थ एवं पारम्परिक भाष्य · Page {displayPage.folioNumber}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <div className={`inline-flex rounded-md overflow-hidden border ${tocPalette.border}`}>
                  <button
                    type="button"
                    onClick={() => setStudyLang('hindi')}
                    className={`min-h-[30px] px-2.5 text-[11px] cursor-pointer ${
                      studyLang === 'hindi' ? tocPalette.active : tocPalette.idle
                    }`}
                  >
                    हिन्दी
                  </button>
                  <button
                    type="button"
                    onClick={() => setStudyLang('english')}
                    className={`min-h-[30px] px-2.5 text-[11px] cursor-pointer ${
                      studyLang === 'english' ? tocPalette.active : tocPalette.idle
                    }`}
                  >
                    EN
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => setStudyOpen(false)}
                  className="p-1.5 opacity-75 hover:opacity-100 cursor-pointer"
                  aria-label="Close study drawer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="overflow-y-auto printed-scroll-area space-y-6 pr-0.5 pb-2 max-h-[68vh]">
              {displayPage.items.map(({ verse }) => (
                <article key={verse.id} className={`space-y-3.5 pb-5 border-b last:border-b-0 ${tocPalette.border}`}>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                    <span className="text-xs font-semibold tracking-wide shrink-0">
                      {verse.number}
                    </span>
                    {verse.sourceCitation && (
                      <span className={`text-[10.5px] ${tocPalette.sub} text-left sm:text-right min-w-0 break-words leading-snug`}>
                        {verse.sourceCitation}
                      </span>
                    )}
                  </div>

                  <p className="pb-font-deva-body text-[14.5px] sm:text-[15px] leading-[1.85] whitespace-pre-line font-medium break-words [overflow-wrap:anywhere]">
                    {getReadableVerseText(verse)}
                  </p>

                  {verse.transliteration && (
                    <p className={`text-xs italic leading-relaxed break-words [overflow-wrap:anywhere] ${tocPalette.sub}`}>
                      {verse.transliteration}
                    </p>
                  )}

                  {/* Word-by-word Padārtha breakdown */}
                  <div className={`pt-3 border-t ${tocPalette.border} space-y-2`}>
                    <p className={`text-[10.5px] uppercase tracking-[0.14em] font-semibold ${tocPalette.sub}`}>
                      पदार्थ · Word-by-Word
                    </p>
                    {verse.wordMeanings && verse.wordMeanings.length > 0 ? (
                      <dl className={`divide-y ${tocPalette.border} text-xs`}>
                        {verse.wordMeanings.map((wm, idx) => (
                          <div
                            key={`${verse.id}-wm-${idx}`}
                            className="py-2.5 grid grid-cols-1 sm:grid-cols-[minmax(120px,38%)_1fr] gap-x-4 gap-y-1 items-baseline"
                          >
                            <dt className="pb-font-deva-body font-semibold min-w-0 break-words [overflow-wrap:anywhere] leading-snug">
                              {wm.term}
                              {wm.transliteration && (
                                <span className={`block text-[10.5px] italic font-normal mt-0.5 break-words ${tocPalette.sub}`}>
                                  {wm.transliteration}
                                </span>
                              )}
                            </dt>
                            <dd className="min-w-0 leading-relaxed break-words [overflow-wrap:anywhere]">
                              <span className={studyLang === 'hindi' ? 'pb-font-deva-body text-[12.5px]' : ''}>
                                {studyLang === 'hindi' ? wm.meaningHi || wm.meaning : wm.meaning}
                              </span>
                              {studyLang === 'hindi' && wm.meaningHi && wm.meaning && (
                                <span className={`block text-[11px] mt-0.5 leading-snug ${tocPalette.sub}`}>
                                  {wm.meaning}
                                </span>
                              )}
                              {wm.grammarNote && (
                                <span className={`block text-[10.5px] mt-0.5 leading-snug ${tocPalette.sub}`}>
                                  {wm.grammarNote}
                                </span>
                              )}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    ) : (
                      <p className={`text-xs leading-relaxed break-words ${tocPalette.sub}`}>
                        {studyLang === 'hindi' ? verse.hindi : verse.english}
                      </p>
                    )}
                  </div>

                  {/* Classical Bhāṣya & Commentary */}
                  {(verse.bhashyaTitle || verse.commentaryHi || verse.commentaryEn) && (
                    <div className={`pt-3 border-t ${tocPalette.border} space-y-2.5`}>
                      <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-baseline justify-between gap-x-3 gap-y-0.5">
                        <p className={`text-[10.5px] uppercase tracking-[0.14em] font-semibold shrink-0 ${tocPalette.sub}`}>
                          भाष्य एवं टीका · Commentary
                        </p>
                        {verse.bhashyaTitle && (
                          <span className={`text-[11px] font-medium leading-snug break-words min-w-0 ${tocPalette.sub}`}>
                            {verse.bhashyaTitle}
                            {verse.bhashyaAuthor ? ` — ${verse.bhashyaAuthor}` : ''}
                            {verse.bhashyaEra ? ` (${verse.bhashyaEra})` : ''}
                          </span>
                        )}
                      </div>

                      {verse.bhashyaSanskrit && (
                        <blockquote className={`pb-font-deva-body text-[12.5px] leading-[1.8] pl-3.5 py-0.5 border-l-2 ${tocPalette.border} opacity-95 break-words [overflow-wrap:anywhere]`}>
                          {verse.bhashyaSanskrit}
                        </blockquote>
                      )}

                      <p className={`text-xs sm:text-[13px] leading-[1.7] break-words ${studyLang === 'hindi' ? 'pb-font-deva-body' : ''}`}>
                        {studyLang === 'hindi'
                          ? verse.commentaryHi || verse.commentaryEn
                          : verse.commentaryEn || verse.commentaryHi}
                      </p>

                      {studyLang === 'hindi' && verse.bhashyaNoteHi && (
                        <p className={`pb-font-deva-body text-xs leading-relaxed break-words ${tocPalette.sub}`}>
                          {verse.bhashyaNoteHi}
                        </p>
                      )}
                      {studyLang === 'english' && verse.bhashyaNoteEn && (
                        <p className={`text-xs leading-relaxed break-words ${tocPalette.sub}`}>
                          {verse.bhashyaNoteEn}
                        </p>
                      )}
                    </div>
                  )}

                  {/* Contemplative Practice Note */}
                  {verse.practiceNote && (
                    <div className={`pt-2.5 border-t ${tocPalette.border} space-y-1`}>
                      <p className={`text-[10.5px] uppercase tracking-[0.14em] font-semibold ${tocPalette.sub}`}>
                        साधना-संकेत · Contemplation
                      </p>
                      <p className="text-xs italic leading-relaxed opacity-90 break-words">
                        {verse.practiceNote}
                      </p>
                    </div>
                  )}
                </article>
              ))}
            </div>
          </aside>
        </div>
      )}

      {/* ==================== AI-TEXTURED PHYSICAL PRINTED SCRIPTURE SHEET ==================== */}
      <main className="printed-stage">
        <div
          ref={spreadRef}
          onPointerDown={handlePointerDown}
          onDragStart={(e) => e.preventDefault()}
          onClick={handleClickPage}
          className={`printed-book-3d-spread ${
            !currentPage?.requiresInnerScroll ? 'printed-book-spread-locked' : ''
          } ${tugDragging ? 'printed-sheet-tug-dragging' : 'printed-sheet-tug'}`}
        >
          {/* 1. Under-page ONLY mounted behind current sheet during forward turn */}
          {activeTurn?.dir === 'next' && (
            <div aria-hidden="true" className="absolute inset-0 z-[1] pointer-events-none">
              <PrintedBookPage
                grantha={grantha}
                meaningLang={meaningLang}
                page={activeTurn.underPage}
                totalFolioPages={totalFolioPages}
                firstChapterTitle={firstChapterTitle}
                isOverlayLeaf
              />
            </div>
          )}

          {/* 2. Tactile cast shadow between turning leaf & underlying sheet */}
          {activeTurn && <div aria-hidden="true" className="printed-turn-under-shadow" />}

          {/* 3. Permanent Current Sheet Slot — NEVER unmounts touch/pointer target mid-gesture */}
          <div
            className={
              activeTurn?.dir === 'next' ? 'printed-turn-leaf-pivot' : 'relative w-full h-full z-[4]'
            }
          >
            <div className={activeTurn?.dir === 'next' ? 'printed-turn-leaf-front' : 'w-full h-full'}>
              <PrintedBookPage
                grantha={grantha}
                meaningLang={meaningLang}
                onChangeMeaningLang={selectMeaningLang}
                page={currentPage}
                totalFolioPages={totalFolioPages}
                firstChapterTitle={firstChapterTitle}
                isTurnCurlVisible={activeTurn?.dir === 'next'}
                stageRef={stageRef}
                scrollPageRef={scrollPageRef}
              />
            </div>
            {activeTurn?.dir === 'next' && (
              <div className="printed-turn-leaf-back printed-theme-parchment" />
            )}
          </div>

          {/* 4. Incoming Previous Leaf ONLY mounted above current sheet during reverse turn */}
          {activeTurn?.dir === 'prev' && (
            <div aria-hidden="true" className="printed-turn-leaf-pivot">
              <div className="printed-turn-leaf-front">
                <PrintedBookPage
                  grantha={grantha}
                  meaningLang={meaningLang}
                  page={activeTurn.turningPage}
                  totalFolioPages={totalFolioPages}
                  firstChapterTitle={firstChapterTitle}
                  isOverlayLeaf
                />
              </div>
              <div className="printed-turn-leaf-back printed-theme-parchment" />
            </div>
          )}
        </div>
      </main>

      {/* Off-screen DOM Measurement Host inheriting Parchment theme fonts */}
      <div
        ref={measureHostRef}
        aria-hidden="true"
        className="printed-theme-parchment"
        style={{
          position: 'fixed',
          left: '-10000px',
          top: 0,
          padding: 0,
          width: stageSize.width > 0 ? `${stageSize.width}px` : '300px',
          visibility: 'hidden',
          pointerEvents: 'none',
          zIndex: -1,
        }}
      />
    </div>
  );

  if (typeof document === 'undefined') return null;
  return createPortal(readerPortal, document.body);
}
