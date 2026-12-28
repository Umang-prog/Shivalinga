import { type ShaktiRealmId, type ShaivaRealmId } from '../types/shiva';

export interface ParamparaThemeSpec {
  id: string;
  shortLabel: string;
  accentHex: string;
  accentHexLight: string;
  borderDark: string;
  borderLight: string;
  coverBgDark: string;
  coverBgLight: string;
  ornamentMotif: 'lotus' | 'trikona' | 'linga' | 'trishula' | 'mandala' | 'bell' | 'yogi' | 'arch';
}

export const PARAMPARA_THEME_MAP: Record<ShaivaRealmId, ParamparaThemeSpec> = {
  'vedic-shaiva': {
    id: 'vedic-shaiva',
    shortLabel: 'Vedic',
    accentHex: '#C9A255',
    accentHexLight: '#8E6822',
    borderDark: 'rgba(201, 162, 85, 0.44)',
    borderLight: 'rgba(142, 104, 34, 0.46)',
    coverBgDark:
      'radial-gradient(ellipse 85% 60% at 58% 18%, rgba(201, 162, 85, 0.22), transparent 72%), linear-gradient(162deg, #211D15 0%, #15141A 56%, #0D0F16 100%)',
    coverBgLight:
      'radial-gradient(ellipse 85% 60% at 58% 18%, rgba(201, 162, 85, 0.20), transparent 72%), linear-gradient(162deg, #FBF2DD 0%, #EFE0BE 60%, #E4CFA6 100%)',
    ornamentMotif: 'lotus',
  },
  'shaiva-puranas': {
    id: 'shaiva-puranas',
    shortLabel: 'Purāṇa',
    accentHex: '#D4883A',
    accentHexLight: '#9C5418',
    borderDark: 'rgba(212, 136, 58, 0.42)',
    borderLight: 'rgba(156, 84, 24, 0.44)',
    coverBgDark:
      'radial-gradient(ellipse 85% 60% at 58% 18%, rgba(212, 136, 58, 0.21), transparent 72%), linear-gradient(162deg, #221A14 0%, #171419 56%, #0E0F16 100%)',
    coverBgLight:
      'radial-gradient(ellipse 85% 60% at 58% 18%, rgba(212, 136, 58, 0.18), transparent 72%), linear-gradient(162deg, #FAEEE0 0%, #EDD8BF 60%, #E2C6A6 100%)',
    ornamentMotif: 'linga',
  },
  'kashmir-shaivism': {
    id: 'kashmir-shaivism',
    shortLabel: 'Trika · Kashmir',
    accentHex: '#C27352',
    accentHexLight: '#8E4326',
    borderDark: 'rgba(194, 115, 82, 0.44)',
    borderLight: 'rgba(142, 67, 38, 0.44)',
    coverBgDark:
      'radial-gradient(ellipse 85% 60% at 58% 18%, rgba(194, 115, 82, 0.22), transparent 72%), linear-gradient(162deg, #231819 0%, #17141D 56%, #0E0F17 100%)',
    coverBgLight:
      'radial-gradient(ellipse 85% 60% at 58% 18%, rgba(194, 115, 82, 0.17), transparent 72%), linear-gradient(162deg, #F9ECE5 0%, #ECD5C9 60%, #DFC1B2 100%)',
    ornamentMotif: 'trikona',
  },
  'tamil-shaiva': {
    id: 'tamil-shaiva',
    shortLabel: 'Tirumurai · Tamil',
    accentHex: '#5C9B94',
    accentHexLight: '#2E6B64',
    borderDark: 'rgba(92, 155, 148, 0.42)',
    borderLight: 'rgba(46, 107, 100, 0.44)',
    coverBgDark:
      'radial-gradient(ellipse 85% 60% at 58% 18%, rgba(92, 155, 148, 0.21), transparent 72%), linear-gradient(162deg, #132022 0%, #11181F 56%, #0B1017 100%)',
    coverBgLight:
      'radial-gradient(ellipse 85% 60% at 58% 18%, rgba(92, 155, 148, 0.17), transparent 72%), linear-gradient(162deg, #EFF5F2 0%, #DCE8E2 60%, #C9DBD3 100%)',
    ornamentMotif: 'arch',
  },
  'shaiva-siddhanta': {
    id: 'shaiva-siddhanta',
    shortLabel: 'Siddhānta',
    accentHex: '#73A189',
    accentHexLight: '#3B6D54',
    borderDark: 'rgba(115, 161, 137, 0.42)',
    borderLight: 'rgba(59, 109, 84, 0.44)',
    coverBgDark:
      'radial-gradient(ellipse 85% 60% at 58% 18%, rgba(115, 161, 137, 0.20), transparent 72%), linear-gradient(162deg, #15211D 0%, #12181E 56%, #0B1017 100%)',
    coverBgLight:
      'radial-gradient(ellipse 85% 60% at 58% 18%, rgba(115, 161, 137, 0.16), transparent 72%), linear-gradient(162deg, #F0F4EC 0%, #DFE7D8 60%, #CEDAC4 100%)',
    ornamentMotif: 'bell',
  },
  'agama-tantra': {
    id: 'agama-tantra',
    shortLabel: 'Āgama · Tantra',
    accentHex: '#A6B0BE',
    accentHexLight: '#525F70',
    borderDark: 'rgba(166, 176, 190, 0.40)',
    borderLight: 'rgba(82, 95, 112, 0.42)',
    coverBgDark:
      'radial-gradient(ellipse 85% 60% at 58% 18%, rgba(166, 176, 190, 0.20), transparent 72%), linear-gradient(162deg, #1A1E28 0%, #131620 56%, #0B0E15 100%)',
    coverBgLight:
      'radial-gradient(ellipse 85% 60% at 58% 18%, rgba(130, 142, 160, 0.16), transparent 72%), linear-gradient(162deg, #F2F1EE 0%, #E2E0DC 60%, #D3D0CA 100%)',
    ornamentMotif: 'mandala',
  },
  'nath-shaiva': {
    id: 'nath-shaiva',
    shortLabel: 'Nātha · Yoga',
    accentHex: '#B88B4A',
    accentHexLight: '#7D5720',
    borderDark: 'rgba(184, 139, 74, 0.42)',
    borderLight: 'rgba(125, 87, 32, 0.44)',
    coverBgDark:
      'radial-gradient(ellipse 85% 60% at 58% 18%, rgba(184, 139, 74, 0.20), transparent 72%), linear-gradient(162deg, #211C15 0%, #16151B 56%, #0D0F16 100%)',
    coverBgLight:
      'radial-gradient(ellipse 85% 60% at 58% 18%, rgba(184, 139, 74, 0.17), transparent 72%), linear-gradient(162deg, #F8F0E0 0%, #EAE0C7 60%, #DCD0B0 100%)',
    ornamentMotif: 'yogi',
  },
  pashupata: {
    id: 'pashupata',
    shortLabel: 'Pāśupata',
    accentHex: '#A67B46',
    accentHexLight: '#724E22',
    borderDark: 'rgba(166, 123, 70, 0.42)',
    borderLight: 'rgba(114, 78, 34, 0.44)',
    coverBgDark:
      'radial-gradient(ellipse 85% 60% at 58% 18%, rgba(166, 123, 70, 0.20), transparent 72%), linear-gradient(162deg, #1F1A14 0%, #15141A 56%, #0C0E15 100%)',
    coverBgLight:
      'radial-gradient(ellipse 85% 60% at 58% 18%, rgba(166, 123, 70, 0.16), transparent 72%), linear-gradient(162deg, #F6EFE2 0%, #E7DCC8 60%, #D9CAB1 100%)',
    ornamentMotif: 'trishula',
  },
};

export const SHAKTI_PARAMPARA_THEME_MAP: Record<ShaktiRealmId, ParamparaThemeSpec> = {
  'sri-vidya': {
    id: 'sri-vidya',
    shortLabel: 'Śrī Vidyā',
    accentHex: '#E6C27A',
    accentHexLight: '#9E3E26',
    borderDark: 'rgba(230, 194, 122, 0.48)',
    borderLight: 'rgba(158, 62, 38, 0.44)',
    coverBgDark:
      'radial-gradient(ellipse 85% 60% at 58% 18%, rgba(224, 83, 60, 0.24), transparent 72%), linear-gradient(162deg, #2D1123 0%, #1B0A16 56%, #11060E 100%)',
    coverBgLight:
      'radial-gradient(ellipse 85% 60% at 58% 18%, rgba(224, 83, 60, 0.18), transparent 72%), linear-gradient(162deg, #FCEFE8 0%, #F1D9CE 60%, #E6C1B2 100%)',
    ornamentMotif: 'mandala',
  },
  'kali-kula': {
    id: 'kali-kula',
    shortLabel: 'Kālī Kula',
    accentHex: '#E0533C',
    accentHexLight: '#8E251B',
    borderDark: 'rgba(224, 83, 60, 0.48)',
    borderLight: 'rgba(142, 37, 27, 0.46)',
    coverBgDark:
      'radial-gradient(ellipse 85% 60% at 58% 18%, rgba(224, 83, 60, 0.26), transparent 72%), linear-gradient(162deg, #290D18 0%, #180812 56%, #0E050B 100%)',
    coverBgLight:
      'radial-gradient(ellipse 85% 60% at 58% 18%, rgba(179, 56, 40, 0.18), transparent 72%), linear-gradient(162deg, #FAECE8 0%, #ECD1CA 60%, #DFB7AE 100%)',
    ornamentMotif: 'trikona',
  },
  'devi-puranas': {
    id: 'devi-puranas',
    shortLabel: 'Devī Purāṇa',
    accentHex: '#DF7F4C',
    accentHexLight: '#9A431C',
    borderDark: 'rgba(223, 127, 76, 0.46)',
    borderLight: 'rgba(154, 67, 28, 0.44)',
    coverBgDark:
      'radial-gradient(ellipse 85% 60% at 58% 18%, rgba(223, 127, 76, 0.22), transparent 72%), linear-gradient(162deg, #2B131D 0%, #1C0B14 56%, #12060D 100%)',
    coverBgLight:
      'radial-gradient(ellipse 85% 60% at 58% 18%, rgba(223, 127, 76, 0.18), transparent 72%), linear-gradient(162deg, #FAF0E4 0%, #EEDAC5 60%, #E2C4A8 100%)',
    ornamentMotif: 'lotus',
  },
  'shakta-upanishads': {
    id: 'shakta-upanishads',
    shortLabel: 'Śākta Upaniṣad',
    accentHex: '#E6C27A',
    accentHexLight: '#8E6024',
    borderDark: 'rgba(230, 194, 122, 0.44)',
    borderLight: 'rgba(142, 96, 36, 0.44)',
    coverBgDark:
      'radial-gradient(ellipse 85% 60% at 58% 18%, rgba(230, 194, 122, 0.20), transparent 72%), linear-gradient(162deg, #28141E 0%, #190C15 56%, #11070E 100%)',
    coverBgLight:
      'radial-gradient(ellipse 85% 60% at 58% 18%, rgba(230, 194, 122, 0.18), transparent 72%), linear-gradient(162deg, #FBF2E2 0%, #EFE0C4 60%, #E2CCA5 100%)',
    ornamentMotif: 'lotus',
  },
  'shakta-tantra': {
    id: 'shakta-tantra',
    shortLabel: 'Śākta Tantra',
    accentHex: '#D17A8E',
    accentHexLight: '#7E3548',
    borderDark: 'rgba(209, 122, 142, 0.44)',
    borderLight: 'rgba(126, 53, 72, 0.44)',
    coverBgDark:
      'radial-gradient(ellipse 85% 60% at 58% 18%, rgba(209, 122, 142, 0.22), transparent 72%), linear-gradient(162deg, #291124 0%, #190A17 56%, #10060F 100%)',
    coverBgLight:
      'radial-gradient(ellipse 85% 60% at 58% 18%, rgba(209, 122, 142, 0.18), transparent 72%), linear-gradient(162deg, #F9ECF0 0%, #EAD4DC 60%, #DCBCC7 100%)',
    ornamentMotif: 'mandala',
  },
  'stotra-sadhana': {
    id: 'stotra-sadhana',
    shortLabel: 'Stotra · Sādhana',
    accentHex: '#EA9064',
    accentHexLight: '#9C4220',
    borderDark: 'rgba(234, 144, 100, 0.46)',
    borderLight: 'rgba(156, 66, 32, 0.44)',
    coverBgDark:
      'radial-gradient(ellipse 85% 60% at 58% 18%, rgba(234, 144, 100, 0.22), transparent 72%), linear-gradient(162deg, #2E131D 0%, #1C0B13 56%, #12060C 100%)',
    coverBgLight:
      'radial-gradient(ellipse 85% 60% at 58% 18%, rgba(234, 144, 100, 0.18), transparent 72%), linear-gradient(162deg, #FBEFE6 0%, #EFD8CA 60%, #E3C1AE 100%)',
    ornamentMotif: 'bell',
  },
};

export function getParamparaTheme(realmId?: string): ParamparaThemeSpec {
  if (!realmId) return PARAMPARA_THEME_MAP['vedic-shaiva'];
  if (realmId in SHAKTI_PARAMPARA_THEME_MAP) {
    return SHAKTI_PARAMPARA_THEME_MAP[realmId as ShaktiRealmId];
  }
  return PARAMPARA_THEME_MAP[realmId as ShaivaRealmId] ?? PARAMPARA_THEME_MAP['vedic-shaiva'];
}
