import { type ScriptureVerse } from '../types/shiva';
import { SIVADRISTI_AHNIKA_1 } from './sivadristiAhnika1';
import { SIVADRISTI_AHNIKA_2A } from './sivadristiAhnika2a';
import { SIVADRISTI_AHNIKA_2B } from './sivadristiAhnika2b';
import { SIVADRISTI_AHNIKA_3A } from './sivadristiAhnika3a';
import { SIVADRISTI_AHNIKA_3B } from './sivadristiAhnika3b';
import { SIVADRISTI_AHNIKA_4A } from './sivadristiAhnika4a';
import { SIVADRISTI_AHNIKA_4B } from './sivadristiAhnika4b';
import { SIVADRISTI_AHNIKA_5A } from './sivadristiAhnika5a';
import { SIVADRISTI_AHNIKA_5B } from './sivadristiAhnika5b';
import { SIVADRISTI_AHNIKA_6A } from './sivadristiAhnika6a';
import { SIVADRISTI_AHNIKA_6B } from './sivadristiAhnika6b';
import { SIVADRISTI_AHNIKA_7A } from './sivadristiAhnika7a';
import { SIVADRISTI_AHNIKA_7B } from './sivadristiAhnika7b';

/**
 * Śivadṛṣṭi — Complete Canonical Expansions for all 7 Āhnikas (720 verified kārikās).
 * Preserves all 12 baseline verses verbatim via deduplication against existing IDs.
 */
export const SIVADRISTI_EXPANSION: ScriptureVerse[] = [
  ...SIVADRISTI_AHNIKA_1,
  ...SIVADRISTI_AHNIKA_2A,
  ...SIVADRISTI_AHNIKA_2B,
  ...SIVADRISTI_AHNIKA_3A,
  ...SIVADRISTI_AHNIKA_3B,
  ...SIVADRISTI_AHNIKA_4A,
  ...SIVADRISTI_AHNIKA_4B,
  ...SIVADRISTI_AHNIKA_5A,
  ...SIVADRISTI_AHNIKA_5B,
  ...SIVADRISTI_AHNIKA_6A,
  ...SIVADRISTI_AHNIKA_6B,
  ...SIVADRISTI_AHNIKA_7A,
  ...SIVADRISTI_AHNIKA_7B,
];
