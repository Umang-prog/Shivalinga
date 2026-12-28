import { type ScriptureVerse } from '../types/shiva';
import { TEVARAM_SAMBANDAR } from './tevaramSambandar';
import { TEVARAM_APPAR } from './tevaramAppar';
import { TEVARAM_SUNDARAR } from './tevaramSundarar';

/**
 * Tēvāram — Complete 9 Canonical Pathikams across Sambandar (1.01, 1.02, 3.49),
 * Appar (4.01, 4.11, 6.98), and Sundarar (7.01, 7.02, 7.100).
 * Total: 35 + 30 + 31 = 96 entries (preserving all 5 baseline IDs verbatim).
 */
export const TEVARAM_COMPLETE: ScriptureVerse[] = [
  ...TEVARAM_SAMBANDAR,
  ...TEVARAM_APPAR,
  ...TEVARAM_SUNDARAR,
];
