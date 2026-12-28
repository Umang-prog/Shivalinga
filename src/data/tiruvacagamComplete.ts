import { type ScriptureVerse } from '../types/shiva';
import { TIRUVACAGAM_PART1 } from './tiruvacagamPart1';
import { TIRUVACAGAM_PART2 } from './tiruvacagamPart2';
import { TIRUVACAGAM_PART3 } from './tiruvacagamPart3';

/**
 * Tiruvācagam (Tirumurai 8) — 8 Complete Core Hymns:
 * 1 (Śivapurāṇam, all 95 lines), 7 (Tiruvempāvai), 8 (Tiru Ammāṉai),
 * 20 (Tiruppaḷḷieḻucci), 21 (Kōyil Mūtta), 22 (Kōyil Tiruppatikam),
 * 37 (Piṭitta Pattu), and 51 (Accōppatikam).
 * Total: 39 + 40 + 33 = 112 entries (preserving all 4 baseline IDs verbatim).
 */
export const TIRUVACAGAM_COMPLETE: ScriptureVerse[] = [
  ...TIRUVACAGAM_PART1,
  ...TIRUVACAGAM_PART2,
  ...TIRUVACAGAM_PART3,
];
