import { type ScriptureVerse } from '../types/shiva';
import { SHRI_RUDRAM_NAMAKAM } from './shriRudramNamakam';
import { SHRI_RUDRAM_CAMAKAM } from './shriRudramCamakam';

/**
 * Complete, source-verified Śrī Rudram (Śatarudrīya) — 22/22 Anuvākas
 *   - Namakam: Taittirīya Saṁhitā 4.5, Anuvākas 1–11 (`rud-1-1`..`rud-1-11`)
 *   - Camakam: Taittirīya Saṁhitā 4.7, Anuvākas 1–11 (`rud-2-1`..`rud-2-11`)
 *
 * Verified against Kṛṣṇa Yajurveda Taittirīya Saṁhitā (Ānandāśrama Vol. 42,
 * sa.wikisource.org, vignanam.org, vedapath.app). Plain Devanagari text is
 * shown without Vedic svara diacritics for crisp reader legibility.
 *
 * Audit corrections applied over prior partial excerpt imports:
 *  1. Replaced non-numeric ID `rud-cam-1-1` (which broke numeric sorting) with
 *     consistent `rud-1-1..rud-1-11` (Namakam) and `rud-2-1..rud-2-11` (Camakam).
 *  2. Fixed prior Anuvāka 1 mantra numbering (prior `1.2` and `1.5` were
 *     mantras 3 and 6 in TS 4.5.1).
 *  3. Expanded truncated excerpts (`rud-2-1` had only 2 lines; `rud-9-1` had 2
 *     lines) into complete verbatim Anuvākas and added all missing Namakam &
 *     Camakam Anuvākas (16 newly completed Anuvākas).
 *  4. Preserved TS 4.5.8 reading `नमः शङ्गाय च पशुपतये च` and corrected OCR
 *     errors spotted across online scans (सष्पिञ्जराय→सस्पिञ्जराय,
 *     तीक्ष्योषवे→तीक्ष्णेषवे, ररुत्याय→स्रुत्याय, सुधाय→सूद्याय,
 *     बब्लुशाय→बभ्लुशाय, शीघ्रिाय→शीघ्रियाय).
 */
export const SHRI_RUDRAM_COMPLETE: ScriptureVerse[] = [
  ...SHRI_RUDRAM_NAMAKAM,
  ...SHRI_RUDRAM_CAMAKAM,
];
