import { type ScriptureVerse } from '../types/shiva';
import { DEVI_GITA_PART1 } from './deviGitaPart1';
import { DEVI_GITA_PART2 } from './deviGitaPart2';
import { DEVI_GITA_PART3 } from './deviGitaPart3';

/**
 * Complete, Source-Verified Devī Gītā (Śrīmad Devī Bhāgavata Mahāpurāṇa, Skandha 7, Adhyāyas 31–40).
 * All 508 canonical ślokas preserved in sequential order (74 + 50 + 56 + 50 + 63 + 30 + 45 + 49 + 47 + 44),
 * preserving existing verse `dg-32-2` verbatim.
 */
export const DEVI_GITA_COMPLETE_VERSES: ScriptureVerse[] = [
  ...DEVI_GITA_PART1,
  ...DEVI_GITA_PART2,
  ...DEVI_GITA_PART3,
];
