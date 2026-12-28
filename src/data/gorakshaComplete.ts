import { type ScriptureVerse } from '../types/shiva';
import { GORAKSHA_PART_1 } from './gorakshaPart1';
import { GORAKSHA_PART_2 } from './gorakshaPart2';

/**
 * Complete Gorakṣa Śatakam (Kaivalyadhama critical edition / GRETIL GorS₁)
 * 99 extant verified ślokas in the 101-verse critical numbering:
 *   Part 1: vv. 1–50 (50 verses)
 *   Part 2: vv. 51–80, 82–94, 96–101 (49 verses; indices 81 & 95 are absent lacunae in GorS₁)
 */
export const GORAKSHA_SHATAKAM_COMPLETE: ScriptureVerse[] = [
  ...GORAKSHA_PART_1,
  ...GORAKSHA_PART_2,
];
