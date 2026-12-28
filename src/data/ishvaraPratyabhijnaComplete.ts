import { type ScriptureVerse } from '../types/shiva';
import { IPK_PART_1 } from './ishvaraPratyabhijnaPart1';
import { IPK_PART_2 } from './ishvaraPratyabhijnaPart2';
import { IPK_PART_3 } from './ishvaraPratyabhijnaPart3';

/**
 * Complete Īśvarapratyabhijñā Kārikā of Ācārya Utpaladeva (180 distinct verified
 * kārikās across all 4 Adhikāras: Jñānādhikāra 83, Kriyādhikāra 49,
 * Āgamādhikāra 30, Tattvasaṅgrahādhikāra 18).
 * Verified verbatim against sa.wikisource.org / GRETIL / KSTS XXII–XXXIII.
 */
export const ISHVARA_PRATYABHIJNA_COMPLETE: ScriptureVerse[] = [
  ...IPK_PART_1,
  ...IPK_PART_2,
  ...IPK_PART_3,
];
