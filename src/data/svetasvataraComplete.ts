import { type ScriptureVerse } from '../types/shiva';
import { SVETASVATARA_PART_1 } from './svetasvataraPart1';
import { SVETASVATARA_PART_2 } from './svetasvataraPart2';
import { SVETASVATARA_PART_3 } from './svetasvataraPart3';

/**
 * Complete, source-verified Śvetāśvatara Upaniṣad — Śānti-pāṭha + 113/113 Mantras
 *   - Opening Śānti-pāṭha: `su-0` ("Oṁ saha nāvavatu...")
 *   - Adhyāya 1: 16 mantras (`su-1-1`..`su-1-16`)
 *   - Adhyāya 2: 17 mantras (`su-2-1`..`su-2-17`)
 *   - Adhyāya 3: 21 mantras (`su-3-1`..`su-3-21`)
 *   - Adhyāya 4: 22 mantras (`su-4-1`..`su-4-22`)
 *   - Adhyāya 5: 14 mantras (`su-5-1`..`su-5-14`)
 *   - Adhyāya 6: 23 mantras (`su-6-1`..`su-6-23`)
 *
 * Verified against Ānandāśrama Sanskrit Series Vol. 17, sa.wikisource.org,
 * upanishads.org.in, and vedapath.app.
 *
 * Audit corrections applied over online scans & prior excerpts:
 *  1. Corrected 3.5 `रुद्रा` → `रुद्र`, 3.6 `गिरिशतं` → `गिरिशन्त`, 3.12
 *     `सत्वस्यैष` → `सत्त्वस्यैष`.
 *  2. Corrected 4.17 `मनसामिप्लुतो` → `मनसाभिक्लृप्तो`, 4.19
 *     `न तस्य नाम महति` → `न तस्य प्रतिमा अस्ति`, 4.20 `मनसामिक्लुप्तो` →
 *     `हृदिस्थं मनसा य एनमेवं`, 4.21 `य ते` → `यत्ते`, 4.22 `सदम त्वा` →
 *     `सदमित्त्वा`.
 *  3. Corrected 6.13 `तत्कालं` → `तत्कारणं`, 6.19 `निष्कलऺ निष्क्रियमन्तं` →
 *     `निष्कलं निष्क्रियं शान्तं`, and 6.21 `तपःप्रभावाद्देवप्रसादाच्च...
 *     अत्याश्रमिभ्यः`.
 */
export const SVETASVATARA_COMPLETE: ScriptureVerse[] = [
  ...SVETASVATARA_PART_1,
  ...SVETASVATARA_PART_2,
  ...SVETASVATARA_PART_3,
];
