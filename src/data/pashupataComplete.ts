import { type ScriptureVerse } from '../types/shiva';
import { PASHUPATA_PART_1 } from './pashupataPart1';
import { PASHUPATA_PART_2 } from './pashupataPart2';
import { PASHUPATA_PART_3 } from './pashupataPart3';

/**
 * Complete Pāśupata Sūtra (TSS 143 / GRETIL) — 167 extant verified sūtras across 5 Adhyāyas:
 *   Adhyāya 1: 1.1–1.44 (44 sūtras)
 *   Adhyāya 2: 2.1–2.27 (27 sūtras)
 *   Adhyāya 3: 3.1–3.26 (26 sūtras)
 *   Adhyāya 4: 4.1–4.24 (24 sūtras)
 *   Adhyāya 5: 5.1–5.28, 5.30–5.47 (46 sūtras; index 5.29 skipped in GRETIL/TSS 143)
 */
export const PASHUPATA_SUTRA_COMPLETE: ScriptureVerse[] = [
  ...PASHUPATA_PART_1,
  ...PASHUPATA_PART_2,
  ...PASHUPATA_PART_3,
];
