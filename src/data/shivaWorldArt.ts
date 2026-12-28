import { type Grantha, type ShaktiRealmId, type ShaivaRealmId } from '../types/shiva';

export type ShivaEngravingPlate =
  | 'nandi'
  | 'rudra'
  | 'shiva'
  | 'damaru'
  | 'lingam'
  | 'yoga'
  | 'temple';

export const SHIVA_WORLD_SCENES = {
  kailasaHero: '/src/assets/images/opt/scene_kailasa_hero.webp',
  garbhagriha: '/src/assets/images/opt/scene_garbhagriha.webp',
  tattvasDescent: '/src/assets/images/opt/scene_tattvas_descent.webp',
  nataraja: '/src/assets/images/opt/scene_nataraja.webp',
  jyotirlinga: '/src/assets/images/opt/scene_jyotirlinga.webp',
  kashmirLake: '/src/assets/images/opt/scene_kashmir_lake.webp',
  tamilVimana: '/src/assets/images/opt/scene_tamil_vimana.webp',
  nathCave: '/src/assets/images/opt/scene_nath_cave.webp',
  kashiGhats: '/src/assets/images/opt/scene_kashi_ghats.webp',
  rudraksha: '/src/assets/images/opt/scene_rudraksha.webp',
  astralScrolls: '/src/assets/images/opt/scene_astral_scrolls.webp',
  palmManuscript: '/src/assets/images/opt/scene_palm_manuscript.webp',
  agamaGeometry: '/src/assets/images/opt/scene_agama_geometry.webp',
  kailasaCosmos: '/src/assets/images/opt/scene_kailasa_cosmos.webp',
  shivlingCore: '/src/assets/images/opt/scene_shivling_core.webp',
} as const;

export const SHAKTI_WORLD_SCENES = {
  shaktiHero: '/src/assets/images/opt/scene_shakti_hero.webp',
  sriYantra: '/src/assets/images/opt/scene_sri_yantra.webp',
  kaliShrine: '/src/assets/images/opt/scene_kali_shrine.webp',
  astralScrolls: '/src/assets/images/opt/scene_astral_scrolls.webp',
  palmManuscript: '/src/assets/images/opt/scene_palm_manuscript.webp',
  kashiGhats: '/src/assets/images/opt/scene_kashi_ghats.webp',
} as const;

export const SANGAM_WORLD_SCENES = {
  confluenceHero: '/src/assets/images/opt/scene_confluence_hero.webp',
  tattvasDescent: '/src/assets/images/opt/scene_tattvas_descent.webp',
  sriYantra: '/src/assets/images/opt/scene_sri_yantra.webp',
} as const;

export const REALM_SCENE_ART: Record<
  ShaivaRealmId,
  { src: string; alt: string; atmosphere: string }
> = {
  'vedic-shaiva': {
    src: SHIVA_WORLD_SCENES.garbhagriha,
    alt: 'Ancient carved black stone Shiva Garbhagriha sanctum lit by brass oil lamps',
    atmosphere: 'Garbhagṛha Sanctum',
  },
  'shaiva-puranas': {
    src: SHIVA_WORLD_SCENES.kashiGhats,
    alt: 'Ancient Varanasi Kashi ghats glowing with floating oil lamps beside the Ganga',
    atmosphere: 'Kāśī Twilight Ghats',
  },
  'kashmir-shaivism': {
    src: SHIVA_WORLD_SCENES.kashmirLake,
    alt: 'Mirror-still Kashmir Himalayan lake reflecting the crescent moon under starry twilight',
    atmosphere: 'Kashmir Mirror Lake',
  },
  'tamil-shaiva': {
    src: SHIVA_WORLD_SCENES.tamilVimana,
    alt: 'Monumental Chola Shiva temple vimana glowing with rows of brass lamps beneath stars',
    atmosphere: 'Chola Vimāna Sanctum',
  },
  'shaiva-siddhanta': {
    src: SHIVA_WORLD_SCENES.jyotirlinga,
    alt: 'Towering golden-saffron pillar of cosmic light emerging above Himalayan peaks',
    atmosphere: 'Anala-Stambha Light',
  },
  'agama-tantra': {
    src: SHIVA_WORLD_SCENES.agamaGeometry,
    alt: 'Sacred golden Āgamic architectural geometry emerging from obsidian space',
    atmosphere: 'Āgama Maṇḍala',
  },
  'nath-shaiva': {
    src: SHIVA_WORLD_SCENES.nathCave,
    alt: 'Midnight Himalayan cave sanctuary with sacred dhuni fire and rudraksha mala',
    atmosphere: 'Siddha Cave Hearth',
  },
  pashupata: {
    src: SHIVA_WORLD_SCENES.kailasaCosmos,
    alt: 'Sacred Mount Kailasa beneath swirling cosmic nebula and starlight',
    atmosphere: 'Kailāsa Starfield',
  },
};

export const SHAKTI_REALM_SCENE_ART: Record<
  ShaktiRealmId,
  { src: string; alt: string; atmosphere: string }
> = {
  'sri-vidya': {
    src: SHAKTI_WORLD_SCENES.sriYantra,
    alt: 'Sacred Sri Yantra mandala carved in obsidian stone glowing in champagne gold and sindoor-copper',
    atmosphere: 'Śrī Cakra Bindu',
  },
  'kali-kula': {
    src: SHAKTI_WORLD_SCENES.kaliShrine,
    alt: 'Ancient stone Devi shrine beneath twilight mountain peaks reflecting earthen oil lamps',
    atmosphere: 'Śyāmā Pīṭha',
  },
  'devi-puranas': {
    src: SHAKTI_WORLD_SCENES.shaktiHero,
    alt: 'Deep plum Himalayan Devi sanctuary lit by bronze lamps and red hibiscus blossoms',
    atmosphere: 'Devī Garbhagṛha',
  },
  'shakta-upanishads': {
    src: SHAKTI_WORLD_SCENES.sriYantra,
    alt: 'Sixteen-petal lotus and nine-triangle Sri Chakra engraved on volcanic basalt',
    atmosphere: 'Brahmavidyā',
  },
  'shakta-tantra': {
    src: SHAKTI_WORLD_SCENES.kaliShrine,
    alt: 'Midnight mountain Devi sanctum illuminated by silent lamp flames',
    atmosphere: 'Kaula Āgama',
  },
  'stotra-sadhana': {
    src: SHAKTI_WORLD_SCENES.shaktiHero,
    alt: 'Devotional Devi shrine adorned with marigold, hibiscus, and copper oil lamps',
    atmosphere: 'Upāsanā Sanctum',
  },
};

const ENGRAVING_ASSETS: Record<ShivaEngravingPlate, { sepia: string; gold: string }> = {
  nandi: {
    sepia: '/src/assets/images/opt/nandi_sepia.webp',
    gold: '/src/assets/images/opt/nandi_gold.webp',
  },
  rudra: {
    sepia: '/src/assets/images/opt/rudra_sepia.webp',
    gold: '/src/assets/images/opt/rudra_gold.webp',
  },
  shiva: {
    sepia: '/src/assets/images/opt/shiva_sepia.webp',
    gold: '/src/assets/images/opt/shiva_gold.webp',
  },
  damaru: {
    sepia: '/src/assets/images/opt/damaru_sepia.webp',
    gold: '/src/assets/images/opt/damaru_gold.webp',
  },
  lingam: {
    sepia: '/src/assets/images/opt/lingam_sepia.webp',
    gold: '/src/assets/images/opt/lingam_gold.webp',
  },
  yoga: {
    sepia: '/src/assets/images/opt/yoga_sepia.webp',
    gold: '/src/assets/images/opt/yoga_gold.webp',
  },
  temple: {
    sepia: '/src/assets/images/opt/temple_sepia.webp',
    gold: '/src/assets/images/opt/temple_gold.webp',
  },
};

const GRANTHA_PLATE_MAP: Record<string, ShivaEngravingPlate> = {
  'shiva-sutras': 'nandi',
  'ishvara-pratyabhijna': 'nandi',
  sivadristi: 'nandi',
  'shri-rudram': 'rudra',
  'svetasvatara-upanishad': 'rudra',
  'atharvashiras-upanishad': 'rudra',
  'kamika-agama': 'rudra',
  'kirana-agama': 'rudra',
  'shiva-tandava': 'damaru',
  rudrashtakam: 'damaru',
  tevaram: 'damaru',
  'vijnana-bhairava': 'shiva',
  pratyabhijnahrdayam: 'shiva',
  tantraloka: 'shiva',
  'spanda-karikas': 'shiva',
  'kaivalya-upanishad': 'shiva',
  'shiva-purana': 'lingam',
  'linga-purana': 'lingam',
  lingashtakam: 'lingam',
  'skanda-purana': 'lingam',
  'vayu-purana': 'lingam',
  'kurma-purana': 'lingam',
  'hatha-yoga-pradipika': 'yoga',
  'goraksha-shatakam': 'yoga',
  'siddha-siddhanta-paddhati': 'yoga',
  'pashupata-sutra': 'yoga',
  'nirvana-shatkam': 'yoga',
  tirumantiram: 'temple',
  tiruvacagam: 'temple',
  'shiva-jnana-bodham': 'temple',
  'sivajnana-siddhiyar': 'temple',
  'unmai-vilakkam': 'temple',
  tiruvarutpayan: 'temple',
  sivaprakasam: 'temple',
  'nihsvasa-tattva-samhita': 'temple',
};

export function getGranthaEngraving(
  grantha: Pick<Grantha, 'id' | 'sourceLanguage' | 'category'>,
  isLight: boolean
): string {
  const plate: ShivaEngravingPlate =
    GRANTHA_PLATE_MAP[grantha.id] ??
    (grantha.sourceLanguage === 'Tamil'
      ? 'temple'
      : grantha.category === 'Purana'
        ? 'lingam'
        : grantha.category === 'Tantra'
          ? 'shiva'
          : grantha.category === 'Agama' ||
              grantha.category === 'Veda' ||
              grantha.category === 'Upanishad'
            ? 'rudra'
            : grantha.category === 'Stotra'
              ? 'damaru'
              : 'nandi');
  return isLight ? ENGRAVING_ASSETS[plate].sepia : ENGRAVING_ASSETS[plate].gold;
}
