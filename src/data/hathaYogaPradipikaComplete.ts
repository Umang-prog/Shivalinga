import { type ScriptureVerse } from '../types/shiva';
import { HYP_PART_1 } from './hathaYogaPradipikaPart1';
import { HYP_PART_2 } from './hathaYogaPradipikaPart2';
import { HYP_PART_3A } from './hathaYogaPradipikaPart3';
import { HYP_PART_3B } from './hathaYogaPradipikaPart3b';
import { HYP_PART_4A } from './hathaYogaPradipikaPart4';
import { HYP_PART_4B } from './hathaYogaPradipikaPart4b';

/**
 * Complete verified Haṭha Yoga Pradīpikā (Svātmārāma, 15th c. CE) — 388 distinct verified ślokas
 * across all 4 Upadeśas (`67 + 78 + 130 + 113`), collated from sa.wikisource.org & Kaivalyadhama / Jyotsnā.
 *
 * Audit reconciliation notes:
 * - Upadeśa 1 (`hyp-1-1..hyp-1-67`): 67 entries; `hyp-1-67` groups the 4 closing stanzas (`Yuvo vṛddho`, `Kriyāyuktasya`, `Na veṣadhāraṇaṁ`, `Pīṭhāni kumbhakāś citrā`).
 * - Upadeśa 2 (`hyp-2-1..hyp-2-78`): 78 verified ślokas (all Ṣaṭkarma & Prāṇāyāma verses verified verbatim).
 * - Upadeśa 3 (`hyp-3-1..hyp-3-130`): 130 verified ślokas (10 Mudrās, Bandhas & Kuṇḍalinī; OCR `ऊर्द्व्हास्यो → ऊर्ध्वास्यो` corrected).
 * - Upadeśa 4 (`hyp-4-1..hyp-4-113`): 113 distinct ślokas (Wikisource duplicate `प्रनष्टश्वासनिश्वासः` at WS 4.30/4.31 reconciled;
 *   legacy misnumbering of `hyp-4-2` [which was actually `4.5`] fixed; OCR `सूर्च्या→सूर्या`, `नैवोलभ्यते→नैवोपलभ्यते`,
 *   `परमातेति→परमात्मेति`, `दुन्धुभि→दुन्दुभि`, `यावद्विदुर्न→यावद्बिन्दुर्न` corrected).
 */
export const HATHA_YOGA_PRADIPIKA_COMPLETE: ScriptureVerse[] = [
  ...HYP_PART_1,
  ...HYP_PART_2,
  ...HYP_PART_3A,
  ...HYP_PART_3B,
  ...HYP_PART_4A,
  ...HYP_PART_4B,
];
