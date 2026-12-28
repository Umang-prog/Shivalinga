import { type ScriptureVerse } from '../types/shiva';
import { SJS_PARAPAKKAM_1 } from './sivajnanaSiddhiyarParapakkam1';
import { SJS_PARAPAKKAM_2 } from './sivajnanaSiddhiyarParapakkam2';
import { SJS_SUPAKKAM_1 } from './sivajnanaSiddhiyarSupakkam1';
import { SJS_SUPAKKAM_2 } from './sivajnanaSiddhiyarSupakkam2';

export const SIVAJNANA_SIDDHIYAR_COMPLETE: ScriptureVerse[] = [
  ...SJS_PARAPAKKAM_1,
  ...SJS_PARAPAKKAM_2,
  ...SJS_SUPAKKAM_1,
  ...SJS_SUPAKKAM_2,
];
