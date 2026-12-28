import { type ScriptureVerse } from '../types/shiva';
import { SIDDHA_SIDDHANTA_PART_1 } from './siddhaSiddhantaPart1';
import { SIDDHA_SIDDHANTA_PART_2 } from './siddhaSiddhantaPart2';
import { SIDDHA_SIDDHANTA_PART_3 } from './siddhaSiddhantaPart3';

export const SIDDHA_SIDDHANTA_NEW: ScriptureVerse[] = [
  ...SIDDHA_SIDDHANTA_PART_1,
  ...SIDDHA_SIDDHANTA_PART_2,
  ...SIDDHA_SIDDHANTA_PART_3,
];
