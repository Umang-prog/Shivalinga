import { type Grantha, type ScriptureVerse } from '../types/shiva';

export function getDisplaySanskritTitle(
  g: Pick<Grantha, 'sanskritTitle'> & { sanskritTitleDisplay?: string }
): string {
  if (g.sanskritTitleDisplay) return g.sanskritTitleDisplay;
  return g.sanskritTitle
    .replace(/[\u0B80-\u0BFF]+/g, '')
    .replace(/\s*·\s*$/, '')
    .replace(/^\s*·\s*/, '')
    .trim();
}

export function getReadableVerseText(
  v: Pick<ScriptureVerse, 'sanskrit' | 'sanskritTranslation'>
): string {
  return v.sanskritTranslation ?? v.sanskrit;
}

export function getReadableChapterTitle(
  v: Pick<ScriptureVerse, 'displayChapter' | 'chapter'>
): string {
  return v.displayChapter ?? v.chapter ?? 'मूल पाठ · Selected Verses';
}

export function isTranslatedFromTamil(
  v: Pick<ScriptureVerse, 'isSanskritTranslationOfTamil' | 'sanskritTranslation'>
): boolean {
  return Boolean(v.isSanskritTranslationOfTamil && v.sanskritTranslation);
}
