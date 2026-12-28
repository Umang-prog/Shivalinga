import { type ScriptureVerse } from '../types/shiva';
import { LALITA_SAHASRANAMA_PART_1 } from './lalitaSahasranamaPart1';
import { LALITA_SAHASRANAMA_PART_2 } from './lalitaSahasranamaPart2';

export const LALITA_SAHASRANAMA_NEW: ScriptureVerse[] = [
  ...LALITA_SAHASRANAMA_PART_1,
  ...LALITA_SAHASRANAMA_PART_2,
];
