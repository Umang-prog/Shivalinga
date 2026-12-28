import { type ScriptureVerse } from '../types/shiva';
import { VIJNANA_BHAIRAVA_PART_1 } from './vijnanaBhairavaPart1';
import { VIJNANA_BHAIRAVA_PART_2 } from './vijnanaBhairavaPart2';
import { VIJNANA_BHAIRAVA_PART_3 } from './vijnanaBhairavaPart3';

/**
 * Complete Vijñāna Bhairava Tantra (KSTS VIII / sa.wikisource.org edition):
 * - Upodghāta (vv. 1–23): 23 verses
 * - 112 Contemplative Dhāraṇās (vv. 24–137): 114 verses (with v. 138 summarizing the 112 methods)
 * - Paramārtha & Concluding Dialogue (vv. 138–160) + traditional colophon (161): 24 verses
 * Total = 161 verified entries (exact continuous progression with zero duplicates or placeholders).
 * Note: Printed editions cite 161–163 verses depending on whether half-verses at vv. 7, 23, and 158 are split.
 */
export const VIJNANA_BHAIRAVA_COMPLETE: ScriptureVerse[] = [
  ...VIJNANA_BHAIRAVA_PART_1,
  ...VIJNANA_BHAIRAVA_PART_2,
  ...VIJNANA_BHAIRAVA_PART_3,
];
