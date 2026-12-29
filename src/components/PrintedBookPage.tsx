import React, { useMemo } from 'react';
import {
  getDisplaySanskritTitle,
  getReadableVerseText,
  isTranslatedFromTamil,
} from '../data/granthaTextUtils';
import {
  IlluminatedInitialBackdropSVG,
  LotusScrollDivider,
  OmGarlandHeaderCrest,
  SmallDiamondRule,
} from './BookOrnaments';
import {
  type Grantha,
  type ScriptureVerse,
  type UserPreferences,
} from '../types/shiva';

export type ReaderMeaningLang = 'hindi' | 'english';

export const PARCHMENT_BG_ASSET = '/src/assets/images/opt/frame_parchment.webp';

type ShivaCoverPlate = 'nandi' | 'rudra' | 'shiva' | 'damaru' | 'lingam' | 'yoga' | 'temple';

const COVER_PLATE_ASSETS: Record<ShivaCoverPlate, string> = {
  nandi: '/src/assets/images/opt/nandi_sepia.webp',
  rudra: '/src/assets/images/opt/rudra_sepia.webp',
  shiva: '/src/assets/images/opt/shiva_sepia.webp',
  damaru: '/src/assets/images/opt/damaru_sepia.webp',
  lingam: '/src/assets/images/opt/lingam_sepia.webp',
  yoga: '/src/assets/images/opt/yoga_sepia.webp',
  temple: '/src/assets/images/opt/temple_sepia.webp',
};

interface CoverArtworkSpec {
  src: string;
  alt: string;
  caption: string;
}

const GRANTHA_COVER_ART: Record<string, { plate: ShivaCoverPlate; caption: string; alt: string }> = {
  'shiva-sutras': {
    plate: 'nandi',
    caption: '॥ नन्दि-वृषभः · शिवसूत्राणि ॥',
    alt: 'Copperplate engraving of Nandi seated before the Trishul and Damaru',
  },
  'ishvara-pratyabhijna': {
    plate: 'nandi',
    caption: '॥ प्रत्यभिज्ञा-नन्दीश्वरः ॥',
    alt: 'Copperplate engraving of Nandi facing the sacred Trishul',
  },
  sivadristi: {
    plate: 'nandi',
    caption: '॥ शिवदृष्टि-वृषभः ॥',
    alt: 'Copperplate engraving of Nandi seated in contemplation',
  },
  'shri-rudram': {
    plate: 'rudra',
    caption: '॥ श्रीरुद्र-पिनाकत्रिशूलम् ॥',
    alt: 'Lord Rudra Pinaka bow, upright Trishula with Rudraksha mala, crescent moon, and sanctuary Ghanta',
  },
  'svetasvatara-upanishad': {
    plate: 'rudra',
    caption: '॥ श्वेताश्वतर-रुद्रचिह्नम् ॥',
    alt: 'Pinaka bow, upright Trishula, Rudraksha beads, Tripundra and temple bell of Lord Shiva',
  },
  'atharvashiras-upanishad': {
    plate: 'rudra',
    caption: '॥ आथर्वण-पशुपतिचिह्नम् ॥',
    alt: 'Trishula, Tripundra Tilak, crescent moon and Rudraksha rosary of Pashupati Shiva',
  },
  'kamika-agama': {
    plate: 'rudra',
    caption: '॥ कामिकागम-शिवपूजा ॥',
    alt: 'Ritual Trishula, bronze sanctuary bell Ghanta, Rudraksha mala and Tripundra over lotus petals',
  },
  'kirana-agama': {
    plate: 'rudra',
    caption: '॥ किरणागम-चन्द्रत्रिशूलम् ॥',
    alt: 'Sacred crescent moon, Trishula with Damaru, temple bell and Tripundra over lotus pedestal',
  },
  'shiva-tandava': {
    plate: 'damaru',
    caption: '॥ ताण्डव-डमरुनादः ॥',
    alt: 'Cosmic Shiva Tandava Damaru, crescent moon, and ring of flames',
  },
  rudrashtakam: {
    plate: 'damaru',
    caption: '॥ श्रीरुद्राष्टक-त्रिशूलम् ॥',
    alt: 'Trishul, Damaru, and sacred flame mandala on lotus plinth',
  },
  tevaram: {
    plate: 'damaru',
    caption: '॥ तेवार-संगीतडमरुः ॥',
    alt: 'Sacred Damaru and Trishul framed in devotional flames',
  },
  'vijnana-bhairava': {
    plate: 'shiva',
    caption: '॥ महादेव-भैरवध्यानम् ॥',
    alt: 'Mahadeva Shiva in serene Padmasana meditation with Ganga, crescent moon, Tripundra and Trishula',
  },
  pratyabhijnahrdayam: {
    plate: 'shiva',
    caption: '॥ चिदानन्द-शिवसमाधिः ॥',
    alt: 'Meditating Lord Shiva seated on a lotus dais with crescent moon and serene Trishula',
  },
  tantraloka: {
    plate: 'shiva',
    caption: '॥ महादेव-अद्वैतध्यानम् ॥',
    alt: 'Serene Lord Shiva seated in meditation crowned by the crescent moon and Ganga stream',
  },
  'spanda-karikas': {
    plate: 'shiva',
    caption: '॥ स्पन्द-शिवचैतन्यम् ॥',
    alt: 'Peaceful Mahadeva Shiva seated on lotus petals with serpent, Rudraksha and Trishula',
  },
  'kaivalya-upanishad': {
    plate: 'shiva',
    caption: '॥ कैवल्य-महेश्वरध्यानम् ॥',
    alt: 'Lord Shiva seated in silent meditation upon lotus petals with crescent moon and Trishula',
  },
  'shiva-purana': {
    plate: 'lingam',
    caption: '॥ कैलास-ज्योतिर्लिङ्गम् ॥',
    alt: 'Carved Shivalinga adorned with Bilva leaves beneath Mount Kailasa',
  },
  'linga-purana': {
    plate: 'lingam',
    caption: '॥ लिङ्गपुराण-पीठम् ॥',
    alt: 'Sacred Shivalinga on lotus pedestal with crescent moon',
  },
  lingashtakam: {
    plate: 'lingam',
    caption: '॥ बिल्वार्चित-शिवलिङ्गम् ॥',
    alt: 'Shivalinga wrapped in sacred Bilva sprigs beneath crescent moon',
  },
  'skanda-purana': {
    plate: 'lingam',
    caption: '॥ स्कन्द-कैलासतीर्थम् ॥',
    alt: 'Himalayan Mount Kailasa rising behind the sacred Shivalinga',
  },
  'vayu-purana': {
    plate: 'lingam',
    caption: '॥ वायु-कैलासशिखरम् ॥',
    alt: 'Ancient Himalayan peaks and Shivalinga engraving',
  },
  'kurma-purana': {
    plate: 'lingam',
    caption: '॥ ईश्वरगीता-शिवलिङ्गम् ॥',
    alt: 'Sacred Shivalinga on lotus pitham with Mount Kailasa backdrop',
  },
  'hatha-yoga-pradipika': {
    plate: 'yoga',
    caption: '॥ हठयोग-सहस्रारम् ॥',
    alt: 'Meditating Siddha Yogi on lotus dais with Yogadanda and Rudraksha',
  },
  'goraksha-shatakam': {
    plate: 'yoga',
    caption: '॥ गोरक्षनाथ-समाधिः ॥',
    alt: 'Siddha Yogi in deep Padmasana meditation with Kamandalu',
  },
  'siddha-siddhanta-paddhati': {
    plate: 'yoga',
    caption: '॥ सिद्धसिद्धान्त-योगपीठम् ॥',
    alt: 'Meditating ascetic beneath seven-petal Sahasrara halo',
  },
  'pashupata-sutra': {
    plate: 'yoga',
    caption: '॥ पाशुपत-योगसाधना ॥',
    alt: 'Ascetic Shaiva yogi with Bhasma marks seated in contemplation',
  },
  'nirvana-shatkam': {
    plate: 'yoga',
    caption: '॥ चिदानन्दरूप-समाधिः ॥',
    alt: 'Contemplative yogi seated beneath Sahasrara lotus halo',
  },
  tirumantiram: {
    plate: 'temple',
    caption: '॥ तिरुमन्तीर-ताडपत्रम् ॥',
    alt: 'South Indian Chola Shiva temple tower, Dipastambha lamp, and palm-leaf manuscripts',
  },
  tiruvacagam: {
    plate: 'temple',
    caption: '॥ तिरुवाचग-दीपस्तम्भः ॥',
    alt: 'Chidambaram Shiva temple Vimana and lit ceremonial brass lamp',
  },
  'shiva-jnana-bodham': {
    plate: 'temple',
    caption: '॥ शिवज्ञानबोध-विमानम् ॥',
    alt: 'Tamil Shiva temple Vimana tower beside ancient palm-leaf scripture bundle',
  },
  'sivajnana-siddhiyar': {
    plate: 'temple',
    caption: '॥ शैवसिद्धान्त-कोविल् ॥',
    alt: 'Dravidian Shiva temple sanctum and sacred palm-leaf texts',
  },
  'unmai-vilakkam': {
    plate: 'temple',
    caption: '॥ उण्मै-दीपप्रकाशः ॥',
    alt: 'Illuminated Chola brass Dipastambha beside palm-leaf folios',
  },
  tiruvarutpayan: {
    plate: 'temple',
    caption: '॥ तिरुवरुट्पयन्-कोविल् ॥',
    alt: 'South Indian Shiva shrine Vimana and ceremonial oil lamp',
  },
  sivaprakasam: {
    plate: 'temple',
    caption: '॥ शिवप्रकाश-ताडपत्रम् ॥',
    alt: 'Ancient Tamil palm-leaf scroll beside Chola temple sanctuary',
  },
  'nihsvasa-tattva-samhita': {
    plate: 'temple',
    caption: '॥ प्राचीन-ताडपत्रसंहिता ॥',
    alt: 'Ancient tied palm-leaf manuscript bundle beside sacred temple shrine',
  },
  // Shakti Universe Granths
  'saundarya-lahari': {
    plate: 'shiva',
    caption: '॥ श्रीविद्या-सौन्दर्यलहरी ॥',
    alt: 'Sacred copperplate engraving honoring Adi Shankara and Sri Vidya contemplation',
  },
  'lalita-sahasranama': {
    plate: 'temple',
    caption: '॥ श्रीमाता ललिताम्बिका ॥',
    alt: 'Illuminated sanctuary lamp and ancient temple shrine of Sri Lalita Tripurasundari',
  },
  kamakalavilasa: {
    plate: 'shiva',
    caption: '॥ प्रकाश-विमर्श दर्पणः ॥',
    alt: 'Serene meditation plate symbolizing Prakasha-Vimarsha unity',
  },
  'karpuradi-stotram': {
    plate: 'damaru',
    caption: '॥ श्रीदक्षिणकालिका स्तवराजः ॥',
    alt: 'Sacred Tantric copperplate engraving of crimson flame, crescent, and Damaru resonance',
  },
  'adya-stotram': {
    plate: 'damaru',
    caption: '॥ आद्या शक्तिः ब्रह्मयामले ॥',
    alt: 'Sacred devotional flame mandala and sound emblem',
  },
  'devi-mahatmyam': {
    plate: 'rudra',
    caption: '॥ चण्डी सप्तशती महामाया ॥',
    alt: 'Trishula, sacred lamp, and lotus emblem of Mahadevi Chamunda',
  },
  'devi-gita': {
    plate: 'lingam',
    caption: '॥ हिमालय-भुवनेश्वरी संवादः ॥',
    alt: 'Himalayan peaks and lotus shrine symbolizing Bhuvanesvari Devi Gita',
  },
  'devi-upanishad': {
    plate: 'rudra',
    caption: '॥ अहं ब्रह्मस्वरूपिणी ॥',
    alt: 'Vedic emblem of Non-Dual Mahadevi Atharvasirsa',
  },
  'bahvrica-upanishad': {
    plate: 'shiva',
    caption: '॥ सैषा परा देवतेति ॥',
    alt: 'Rigvedic Upanishadic emblem honoring Para Tripura',
  },
  'bhavana-upanishad': {
    plate: 'temple',
    caption: '॥ अन्तर्यजन-श्रीचक्रम् ॥',
    alt: 'Sacred inner temple Sri Chakra geometry and sanctuary lamp',
  },
  'kularnava-tantra': {
    plate: 'temple',
    caption: '॥ कौलमार्ग-कुलार्णवम् ॥',
    alt: 'Classical Agamic sanctuary tower and ceremonial oil lamp',
  },
  vamakesvarimata: {
    plate: 'shiva',
    caption: '॥ नित्याषोडशिकार्णवः ॥',
    alt: 'Sri Vidya Nityasodasikarnava meditative copperplate',
  },
  'devi-suktam-rv': {
    plate: 'rudra',
    caption: '॥ ऋग्वेदीय वागाम्भृणी सूक्तम् ॥',
    alt: 'Vedic Vak-Sakti lotus, bell, and flame emblem',
  },
  'ratri-suktam-rv': {
    plate: 'damaru',
    caption: '॥ ऋग्वेद रात्रिसूक्तम् (१०.१२७) ॥',
    alt: 'Calm starlit stillness emblem honoring Vedic Ratri',
  },
  'mahishasuramardini-stotram': {
    plate: 'rudra',
    caption: '॥ अयि गिरिनन्दिनि स्तोत्रम् ॥',
    alt: 'Sacred Trishula and lotus emblem of Girinandini Mahadevi',
  },
  'devyaparadha-kshamapana': {
    plate: 'damaru',
    caption: '॥ कुपुत्रो जायेत क्वचिदपि कुमाता न भवति ॥',
    alt: 'Devotional bell, flame, and lotus prayer plate',
  },
  'bhavani-ashtakam': {
    plate: 'damaru',
    caption: '॥ गतिस्त्वं गतिस्त्वं त्वमेका भवानि ॥',
    alt: 'Sacred bell, flame, and lotus emblem of single-pointed refuge in Bhavani',
  },
  'annapurna-stotram': {
    plate: 'temple',
    caption: '॥ काशीपुराधीश्वरी मातान्नपूर्णेश्वरी ॥',
    alt: 'Illuminated Kashi sanctuary tower and sacred ceremonial oil lamp honoring Annapurna Devi',
  },
  'kalika-ashtakam': {
    plate: 'damaru',
    caption: '॥ महाकालकामाकुला कालिकेयम् ॥',
    alt: 'Crimson flame, crescent moon, and sacred Damaru emblem honoring Dakshina Kalika',
  },
  'lalita-pancharatnam': {
    plate: 'shiva',
    caption: '॥ प्रातः स्मरामि ललितावदनारविन्दम् ॥',
    alt: 'Serene dawn meditation emblem of Sri Lalita Tripurasundari',
  },
  'durga-suktam': {
    plate: 'rudra',
    caption: '॥ दुर्गां देवीं शरणमहं प्रपद्ये ॥',
    alt: 'Vedic sacred fire flame, Trishula, and sanctuary lotus honoring Durga Suktam',
  },
  'medha-suktam': {
    plate: 'shiva',
    caption: '॥ मेधा देवी जुषमाणा न आगात् ॥',
    alt: 'Luminous wisdom emblem of Goddess Medha Sarasvati in serene contemplation',
  },
  'mahalakshmi-ashtakam': {
    plate: 'temple',
    caption: '॥ पद्मासनस्थिते देवि परब्रह्मस्वरूपिणि ॥',
    alt: 'Golden lotus sanctuary shrine and ceremonial lamp honoring Mahalakshmi Devi',
  },
  'shraddha-suktam': {
    plate: 'rudra',
    caption: '॥ श्रद्धयाग्निः समिध्यते ॥',
    alt: 'Rigvedic fire altar and sanctuary bell honoring Shraddha Devi',
  },
};

function resolveCoverPlate(grantha: Grantha): ShivaCoverPlate {
  const mapped = GRANTHA_COVER_ART[grantha.id];
  return (
    mapped?.plate ??
    (grantha.sourceLanguage === 'Tamil'
      ? 'temple'
      : grantha.category === 'Purana'
        ? 'lingam'
        : grantha.category === 'Tantra'
          ? 'shiva'
          : grantha.category === 'Agama' || grantha.category === 'Veda' || grantha.category === 'Upanishad'
            ? 'rudra'
            : grantha.category === 'Stotra'
              ? 'damaru'
              : 'nandi')
  );
}

const DECODED_IMAGE_CACHE = new Map<string, HTMLImageElement>();
let readerFontsWarmPromise: Promise<void> | null = null;

export function getCoverPreloadUrls(grantha: Grantha): string[] {
  return [
    PARCHMENT_BG_ASSET,
    COVER_PLATE_ASSETS[resolveCoverPlate(grantha)],
  ];
}

export function preloadReaderAssets(grantha: Grantha): void {
  if (typeof Image === 'undefined') return;
  const urls = getCoverPreloadUrls(grantha);
  for (const url of urls) {
    if (DECODED_IMAGE_CACHE.has(url)) continue;
    const img = new Image();
    img.decoding = 'async';
    img.src = url;
    DECODED_IMAGE_CACHE.set(url, img);
    if (typeof img.decode === 'function') {
      img.decode().catch(() => {});
    }
  }
}

export function ensureAllReaderFontsLoaded(): Promise<void> {
  if (typeof document === 'undefined' || !document.fonts?.load) {
    return Promise.resolve();
  }
  if (readerFontsWarmPromise) return readerFontsWarmPromise;

  const fontDescriptors = [
    ['400 16px "Noto Serif Devanagari"', 'ॐ शिवः'],
    ['600 16px "Noto Serif Devanagari"', 'ॐ शिवः'],
    ['700 22px "Noto Serif Devanagari"', 'ॐ शिवः'],
    ['500 16px "Cormorant Garamond"', 'Shiva Sutrani'],
    ['600 16px "Cormorant Garamond"', 'Shiva Sutrani'],
  ] as const;

  readerFontsWarmPromise = Promise.allSettled(
    fontDescriptors.map(([font, sample]) => document.fonts.load(font, sample))
  ).then(() => document.fonts.ready.then(() => undefined));

  return readerFontsWarmPromise;
}

function getCoverArtwork(grantha: Grantha): CoverArtworkSpec {
  const mapped = GRANTHA_COVER_ART[grantha.id];
  const plate = resolveCoverPlate(grantha);
  const caption = mapped?.caption ?? `॥ ${getDisplaySanskritTitle(grantha)} ॥`;
  const alt = mapped?.alt ?? `${grantha.title} copperplate engraving`;

  return {
    src: COVER_PLATE_ASSETS[plate],
    alt,
    caption,
  };
}

export interface PrintedTypographyProfile {
  fitScale: number;
  verseNumPx: number;
  sanskritPx: number;
  sanskritLh: number;
  hindiPx: number;
  hindiLh: number;
  englishPx: number;
  englishLh: number;
  stanzaGapPx: number;
  unitPadPx: number;
}

export interface PrintedPageModel {
  folioNumber: number;
  isCoverPage: boolean;
  chapterIdx: number;
  chapterTitle: string;
  isChapterStart: boolean;
  items: { verse: ScriptureVerse; idx: number }[];
  typography: PrintedTypographyProfile;
  requiresInnerScroll: boolean;
}

export interface PrintedVerseMetrics {
  verse: ScriptureVerse;
  idx: number;
  totalHeight: number;
  pageFirstHeight?: number;
  chapterFirstHeight?: number;
}

export const PRINTED_FIT_SCALE_STEPS = [1.0, 0.92, 0.85, 0.78, 0.72, 0.66, 0.60];
export const PRINTED_SEPARATOR_OUTER_HEIGHT = 18;

export function toDevanagariDigitsStr(text: string): string {
  const digits = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९'];
  return text.replace(/[0-9]/g, (d) => digits[Number(d)] ?? d);
}

export function toRomanChapter(num: number): string {
  const map: [number, string][] = [
    [10, 'X'],
    [9, 'IX'],
    [5, 'V'],
    [4, 'IV'],
    [1, 'I'],
  ];
  let n = Math.max(1, num);
  let out = '';
  for (const [val, sym] of map) {
    while (n >= val) {
      out += sym;
      n -= val;
    }
  }
  return out;
}

/**
 * Splits leading Sanskrit Devanagari akshara (including virama conjuncts and vowel matras)
 * or leading Latin character without ever breaking combining Devanagari ligatures.
 */
export function splitIlluminatedAkshara(text: string): {
  prefix: string;
  initial: string;
  rest: string;
} {
  const trimmed = text.trimStart();
  const leadingSpaces = text.slice(0, text.length - trimmed.length);
  const punctMatch = trimmed.match(/^([॥।'"“‘(\s]+)/);
  const punct = punctMatch ? punctMatch[1] : '';
  const body = trimmed.slice(punct.length);

  if (!body) {
    return { prefix: leadingSpaces + punct, initial: '', rest: '' };
  }

  const devaAksharaMatch = body.match(
    /^[\u0904-\u0939\u0950\u0958-\u0961\u0972-\u097F][\u093C]?(?:\u094D[\u0915-\u0939\u0958-\u095F\u0979-\u097F][\u093C]?)*[\u0900-\u0903\u093A-\u094F\u0951-\u0957\u0962-\u0963]*/
  );

  if (devaAksharaMatch) {
    const initial = devaAksharaMatch[0];
    return {
      prefix: leadingSpaces + punct,
      initial,
      rest: body.slice(initial.length),
    };
  }

  const firstChar = Array.from(body)[0] ?? '';
  return {
    prefix: leadingSpaces + punct,
    initial: firstChar,
    rest: body.slice(firstChar.length),
  };
}

export function formatPrintedVerseHeading(g: Grantha, v: ScriptureVerse): string {
  const num = v.number.trim();
  if (g.sourceLanguage === 'Tamil') {
    if (num.startsWith('Sūtra ')) return `॥ सूत्र ${toDevanagariDigitsStr(num.slice(6))} ॥`;
    if (num === 'Verse 1 (Kāppu)') return '॥ श्लोक १ (मङ्गलाचरणम्) ॥';
    if (num === 'Verse 35 (36 incl. Kāppu)') return '॥ श्लोक ३५ ॥';
    if (num.startsWith('Verse ')) return `॥ श्लोक ${toDevanagariDigitsStr(num.slice(6))} ॥`;
    if (num.startsWith('Pāyiram')) return '॥ मङ्गलाचरणम् ॥';
    if (num.startsWith('Supakkam · Sūtra 1, Verse 1')) {
      return '॥ सुप्पक्कम् · सूत्र १, श्लोक १ ॥';
    }
    if (num.startsWith('Śivapurāṇam ')) {
      return `॥ शिवपुराणम् ${toDevanagariDigitsStr(num.slice(11))} ॥`;
    }
    if (/^\d+(\.\d+)*$/.test(num)) return `॥ पद्य ${toDevanagariDigitsStr(num)} ॥`;
    return `॥ ${toDevanagariDigitsStr(num)} ॥`;
  }
  if (/^phalaśruti$/i.test(num)) return '॥ फलश्रुति ॥';
  if (num === 'Mantra 6a') return '॥ मन्त्र ६ (क) ॥';
  if (num.startsWith('Sūtra ')) return `॥ सूत्र ${toDevanagariDigitsStr(num.slice(6))} ॥`;
  if (num.startsWith('Mantra ')) return `॥ मन्त्र ${toDevanagariDigitsStr(num.slice(7))} ॥`;
  if (num.startsWith('Kārikā ')) return `॥ कारिका ${toDevanagariDigitsStr(num.slice(7))} ॥`;
  if (num.startsWith('Verse ')) return `॥ श्लोक ${toDevanagariDigitsStr(num.slice(6))} ॥`;
  if (num.startsWith('Shloka ')) return `॥ श्लोक ${toDevanagariDigitsStr(num.slice(7))} ॥`;
  if (num.startsWith('Section ')) return `॥ पाठ ${toDevanagariDigitsStr(num.slice(8))} ॥`;
  if (/^\d+(\.\d+)*$/.test(num)) {
    if (g.category === 'Sutra') return `॥ सूत्र ${toDevanagariDigitsStr(num)} ॥`;
    if (g.category === 'Upanishad') return `॥ मन्त्र ${toDevanagariDigitsStr(num)} ॥`;
    return `॥ श्लोक ${toDevanagariDigitsStr(num)} ॥`;
  }
  return `॥ ${toDevanagariDigitsStr(num)} ॥`;
}

export function getPrintedBasePx(fontScale: UserPreferences['fontScale']): number {
  if (fontScale === 'xlarge') return 18.0;
  if (fontScale === 'large') return 16.0;
  return 14.5;
}

export function buildPrintedTypographyProfile(
  basePx: number,
  fitScale: number,
  isTamilTranslationBook: boolean
): PrintedTypographyProfile {
  const effective = Math.max(10.8, basePx * fitScale);
  return {
    fitScale,
    verseNumPx: Math.max(10.5, Number((effective * 0.79).toFixed(2))),
    sanskritPx: Math.max(
      12.6,
      Number((effective * (isTamilTranslationBook ? 1.07 : 1.22)).toFixed(2))
    ),
    sanskritLh: Number((1.48 + 0.28 * fitScale).toFixed(2)),
    hindiPx: Math.max(11.0, Number((effective * 0.94).toFixed(2))),
    hindiLh: Number((1.42 + 0.22 * fitScale).toFixed(2)),
    englishPx: Math.max(10.6, Number((effective * 0.88).toFixed(2))),
    englishLh: Number((1.38 + 0.20 * fitScale).toFixed(2)),
    stanzaGapPx: Math.max(4, Math.round(7 * fitScale)),
    unitPadPx: Math.max(4, Math.round(9 * fitScale)),
  };
}

function getCoverColophonLine(grantha: Grantha): string {
  if (grantha.sourceLanguage === 'Tamil') {
    return `॥ द्राविडमूलस्य संस्कृतानुवादः · ${grantha.tradition} ॥`;
  }
  const catLabel =
    grantha.category === 'Sutra'
      ? 'सूत्रग्रन्थः'
      : grantha.category === 'Upanishad'
        ? 'उपनिषद्'
        : grantha.category === 'Tantra'
          ? 'आगमग्रन्थः'
          : grantha.category === 'Purana'
            ? 'महापुराणम्'
            : grantha.category === 'Stotra'
              ? 'स्तोत्रग्रन्थः'
              : 'मूलग्रन्थः';
  return `॥ ${grantha.tradition} · ${catLabel} ॥`;
}

function buildPrintedHeaderElement(
  grantha: Grantha,
  chapterTitle: string,
  chapterIdx: number,
  isChapterStart: boolean
): HTMLDivElement {
  const wrap = document.createElement('div');
  wrap.className = 'text-center';
  wrap.style.paddingBottom = '6px';
  wrap.style.marginBottom = '4px';

  if (isChapterStart) {
    const crest = document.createElement('div');
    crest.style.height = '34px';
    crest.style.marginBottom = '2px';
    wrap.appendChild(crest);

    const title = document.createElement('p');
    title.className = 'pb-font-deva-display font-bold text-center';
    title.style.fontSize = '17.5px';
    title.style.lineHeight = '1.22';
    title.textContent = getDisplaySanskritTitle(grantha);
    wrap.appendChild(title);

    const topLotus = document.createElement('div');
    topLotus.style.height = '16px';
    topLotus.style.marginTop = '3px';
    wrap.appendChild(topLotus);

    const chFrame = document.createElement('div');
    chFrame.style.marginTop = '4px';

    const kicker = document.createElement('p');
    kicker.className = 'pb-font-deva-body text-center';
    kicker.style.fontSize = '10.5px';
    kicker.style.lineHeight = '1.3';
    kicker.style.marginBottom = '2px';
    const unitLabel =
      grantha.id === 'tantraloka' || grantha.id === 'sivadristi'
        ? 'आह्निक'
        : grantha.id === 'kamika-agama' || grantha.id === 'vamakesvarimata'
          ? 'पटल'
          : grantha.id === 'kularnava-tantra'
            ? 'उल्लास'
            : grantha.id === 'siddha-siddhanta-paddhati'
              ? 'उपदेश'
              : 'अध्याय';
    kicker.textContent = `✧ ${unitLabel} ${toDevanagariDigitsStr(String(chapterIdx + 1))} ✧`;
    chFrame.appendChild(kicker);

    const chTitle = document.createElement('h2');
    chTitle.className = 'pb-font-deva-display font-bold text-center';
    chTitle.style.fontSize = '16.5px';
    chTitle.style.lineHeight = '1.32';
    chTitle.textContent = chapterTitle;
    chFrame.appendChild(chTitle);

    if (grantha.sourceLanguage === 'Tamil' && chapterIdx === 0) {
      const sub = document.createElement('p');
      sub.className = 'pb-font-latin-body italic text-center';
      sub.style.fontSize = '10.5px';
      sub.style.lineHeight = '1.3';
      sub.style.marginTop = '2px';
      sub.textContent = 'Sanskrit prose rendering from the Tamil original';
      chFrame.appendChild(sub);
    }

    const botLotus = document.createElement('div');
    botLotus.style.height = '16px';
    botLotus.style.marginTop = '4px';
    chFrame.appendChild(botLotus);

    wrap.appendChild(chFrame);
  } else {
    // Serene, minimal single-line running header on continuation verse pages
    const strip = document.createElement('div');
    strip.className = 'flex items-baseline justify-between gap-2 pb-1.5 px-1';
    strip.style.borderBottom = '0.5px solid var(--pb-rule)';

    const leftSpan = document.createElement('span');
    leftSpan.className = 'pb-font-latin-body italic text-[11px] truncate min-w-0 flex-1';
    leftSpan.textContent = grantha.title;

    const rightSpan = document.createElement('span');
    rightSpan.className = 'pb-font-deva-body text-[10.5px] truncate max-w-[58%] text-right';
    rightSpan.textContent = chapterTitle;

    strip.appendChild(leftSpan);
    strip.appendChild(rightSpan);
    wrap.appendChild(strip);
  }

  return wrap;
}

/** Measures the exact header height inside the calm paper stage */
export function measurePrintedPageHeaderWithDOM(
  host: HTMLElement,
  grantha: Grantha,
  chapterTitle: string,
  chapterIdx: number,
  isChapterStart: boolean
): number {
  host.innerHTML = '';
  const wrap = buildPrintedHeaderElement(grantha, chapterTitle, chapterIdx, isChapterStart);
  host.appendChild(wrap);
  return wrap.getBoundingClientRect().height;
}

function buildPrintedVerseUnitElement(
  grantha: Grantha,
  verse: ScriptureVerse,
  profile: PrintedTypographyProfile,
  meaningLang: ReaderMeaningLang,
  opts: { isChapterFirstVerse?: boolean; isPageFirstVerse?: boolean } = {}
): HTMLDivElement {
  const isChapterFirst = Boolean(opts.isChapterFirstVerse);
  const isPageFirst = Boolean(opts.isPageFirstVerse);

  const unit = document.createElement('div');
  unit.className = 'px-1';
  unit.style.paddingTop = `${profile.unitPadPx}px`;
  unit.style.paddingBottom = `${profile.unitPadPx}px`;

  const heading = document.createElement('p');
  heading.className = 'pb-font-deva-body font-semibold text-center break-words';
  heading.style.fontSize = `${profile.verseNumPx}px`;
  heading.style.lineHeight = '1.32';
  heading.style.marginBottom = `${Math.max(3, Math.round(profile.stanzaGapPx * 0.75))}px`;
  heading.textContent = formatPrintedVerseHeading(grantha, verse);
  unit.appendChild(heading);

  const translated = isTranslatedFromTamil(verse);
  const rawSanskrit = getReadableVerseText(verse);
  const sanskritParts = splitIlluminatedAkshara(rawSanskrit);
  const useBoxDropCap =
    isChapterFirst &&
    sanskritParts.initial.length > 0 &&
    (translated || rawSanskrit.includes('\n') || rawSanskrit.length > 24);
  const useChapterInlineDropCap =
    isChapterFirst && sanskritParts.initial.length > 0 && !useBoxDropCap;
  const useInlineIlluminated =
    !isChapterFirst && isPageFirst && sanskritParts.initial.length > 0;

  const sanskritWrap = document.createElement('div');
  sanskritWrap.style.marginBottom = `${profile.stanzaGapPx}px`;
  if (translated) {
    const rubric = document.createElement('p');
    rubric.className = 'pb-font-latin-body italic';
    rubric.style.fontSize = `${Math.max(9.5, Number((profile.englishPx * 0.86).toFixed(2)))}px`;
    rubric.style.lineHeight = '1.3';
    rubric.style.marginBottom = '2px';
    rubric.textContent = 'Sanskrit Translation (from Tamil):';
    sanskritWrap.appendChild(rubric);
  }

  const sanskritP = document.createElement('p');
  sanskritP.className = `pb-font-deva-body font-medium whitespace-pre-line break-words [overflow-wrap:anywhere] ${
    useBoxDropCap ? 'flow-root text-left' : translated ? 'text-left' : 'text-center'
  }`;
  sanskritP.style.fontSize = `${profile.sanskritPx}px`;
  sanskritP.style.lineHeight = `${profile.sanskritLh}`;

  if (useBoxDropCap) {
    if (sanskritParts.prefix) {
      sanskritP.appendChild(document.createTextNode(sanskritParts.prefix));
    }
    const dropSpan = document.createElement('span');
    dropSpan.className = 'illuminated-dropcap-box pb-font-deva-display';
    dropSpan.textContent = sanskritParts.initial;
    sanskritP.appendChild(dropSpan);
    sanskritP.appendChild(document.createTextNode(sanskritParts.rest));
  } else if (useChapterInlineDropCap) {
    if (sanskritParts.prefix) {
      sanskritP.appendChild(document.createTextNode(sanskritParts.prefix));
    }
    const tileSpan = document.createElement('span');
    tileSpan.className = 'illuminated-dropcap-inline pb-font-deva-display';
    tileSpan.textContent = sanskritParts.initial;
    sanskritP.appendChild(tileSpan);
    sanskritP.appendChild(document.createTextNode(sanskritParts.rest));
  } else if (useInlineIlluminated) {
    if (sanskritParts.prefix) {
      sanskritP.appendChild(document.createTextNode(sanskritParts.prefix));
    }
    const inlineSpan = document.createElement('span');
    inlineSpan.className = 'illuminated-inline-initial pb-font-deva-display';
    inlineSpan.textContent = sanskritParts.initial;
    sanskritP.appendChild(inlineSpan);
    sanskritP.appendChild(document.createTextNode(sanskritParts.rest));
  } else {
    sanskritP.textContent = rawSanskrit;
  }

  sanskritWrap.appendChild(sanskritP);
  unit.appendChild(sanskritWrap);

  // Exact matching placeholder height for the inline Hindi/English toggle row directly underneath Mool Shloka
  const toggleRow = document.createElement('div');
  toggleRow.style.height = '28px';
  toggleRow.style.marginBottom = `${Math.max(4, Math.round(profile.stanzaGapPx * 0.85))}px`;
  unit.appendChild(toggleRow);

  const showEnDropCap =
    meaningLang === 'english' && isChapterFirst && verse.english.trim().length >= 20;
  const enParts = showEnDropCap ? splitIlluminatedAkshara(verse.english) : null;

  if (meaningLang === 'hindi') {
    const hiP = document.createElement('p');
    hiP.className = 'pb-font-deva-body text-left break-words';
    hiP.style.fontSize = `${profile.hindiPx}px`;
    hiP.style.lineHeight = `${profile.hindiLh}`;
    hiP.textContent = verse.hindi;
    unit.appendChild(hiP);
  } else {
    const enP = document.createElement('p');
    enP.className = `pb-font-latin-body text-left ${showEnDropCap ? 'flow-root' : ''}`;
    enP.style.fontSize = `${profile.englishPx}px`;
    enP.style.lineHeight = `${profile.englishLh}`;
    if (enParts && enParts.initial) {
      const cap = document.createElement('span');
      cap.className = 'illuminated-en-dropcap pb-font-latin-display';
      cap.textContent = enParts.initial;
      enP.appendChild(cap);
      enP.appendChild(document.createTextNode(enParts.rest));
    } else {
      enP.textContent = verse.english;
    }
    unit.appendChild(enP);
  }

  return unit;
}

/** Measures chapter headers and all verse height variants in ONE single DOM reflow per chapter */
export function measureChapterLayoutBatchWithDOM(
  host: HTMLElement,
  grantha: Grantha,
  chapterTitle: string,
  chapterIdx: number,
  items: { verse: ScriptureVerse; idx: number }[],
  profile: PrintedTypographyProfile,
  meaningLang: ReaderMeaningLang
): {
  chapterStartHeaderH: number;
  continuationHeaderH: number;
  metrics: PrintedVerseMetrics[];
} {
  host.innerHTML = '';
  const frag = document.createDocumentFragment();

  const chHeaderEl = buildPrintedHeaderElement(grantha, chapterTitle, chapterIdx, true);
  const contHeaderEl = buildPrintedHeaderElement(grantha, chapterTitle, chapterIdx, false);
  frag.appendChild(chHeaderEl);
  frag.appendChild(contHeaderEl);

  const normalUnits: HTMLDivElement[] = [];
  const pageFirstUnits: HTMLDivElement[] = [];

  for (let i = 0; i < items.length; i++) {
    const item = items[i];
    const normalUnit = buildPrintedVerseUnitElement(
      grantha,
      item.verse,
      profile,
      meaningLang
    );
    const pageFirstUnit = buildPrintedVerseUnitElement(
      grantha,
      item.verse,
      profile,
      meaningLang,
      {
        isChapterFirstVerse: false,
        isPageFirstVerse: true,
      }
    );
    normalUnits.push(normalUnit);
    pageFirstUnits.push(pageFirstUnit);
    frag.appendChild(normalUnit);
    frag.appendChild(pageFirstUnit);
  }

  const chapterFirstUnit =
    items.length > 0
      ? buildPrintedVerseUnitElement(grantha, items[0].verse, profile, meaningLang, {
          isChapterFirstVerse: true,
          isPageFirstVerse: true,
        })
      : null;
  if (chapterFirstUnit) {
    frag.appendChild(chapterFirstUnit);
  }

  host.appendChild(frag);

  const chapterStartHeaderH = chHeaderEl.getBoundingClientRect().height;
  const continuationHeaderH = contHeaderEl.getBoundingClientRect().height;
  const chapterFirstH = chapterFirstUnit ? chapterFirstUnit.getBoundingClientRect().height : 0;

  const metrics: PrintedVerseMetrics[] = items.map((item, pos) => {
    const sep = pos < items.length - 1 ? PRINTED_SEPARATOR_OUTER_HEIGHT : 0;
    return {
      verse: item.verse,
      idx: item.idx,
      totalHeight: normalUnits[pos].getBoundingClientRect().height + sep,
      pageFirstHeight: pageFirstUnits[pos].getBoundingClientRect().height + sep,
      chapterFirstHeight: pos === 0 ? chapterFirstH + sep : undefined,
    };
  });

  return {
    chapterStartHeaderH,
    continuationHeaderH,
    metrics,
  };
}

/** Measures all verses of a chapter in ONE batched DOM layout pass (eliminates N sequential reflows) */
export function measurePrintedVersesBatchWithDOM(
  host: HTMLElement,
  grantha: Grantha,
  items: { verse: ScriptureVerse; idx: number }[],
  profile: PrintedTypographyProfile,
  meaningLang: ReaderMeaningLang
): PrintedVerseMetrics[] {
  host.innerHTML = '';
  const frag = document.createDocumentFragment();
  const units: HTMLDivElement[] = items.map((item) => {
    const u = buildPrintedVerseUnitElement(grantha, item.verse, profile, meaningLang);
    frag.appendChild(u);
    return u;
  });
  host.appendChild(frag);

  return items.map((item, pos) => ({
    verse: item.verse,
    idx: item.idx,
    totalHeight:
      units[pos].getBoundingClientRect().height +
      (pos < items.length - 1 ? PRINTED_SEPARATOR_OUTER_HEIGHT : 0),
  }));
}

export function measurePrintedVerseWithDOM(
  host: HTMLElement,
  grantha: Grantha,
  verse: ScriptureVerse,
  idx: number,
  profile: PrintedTypographyProfile,
  includeSeparatorBelow: boolean,
  meaningLang: ReaderMeaningLang,
  opts: { isChapterFirstVerse?: boolean; isPageFirstVerse?: boolean } = {}
): PrintedVerseMetrics {
  host.innerHTML = '';
  const unit = buildPrintedVerseUnitElement(grantha, verse, profile, meaningLang, opts);
  host.appendChild(unit);

  const totalHeight =
    unit.getBoundingClientRect().height +
    (includeSeparatorBelow ? PRINTED_SEPARATOR_OUTER_HEIGHT : 0);

  return {
    verse,
    idx,
    totalHeight,
  };
}

const ParchmentFrameBackdrop = React.memo(function ParchmentFrameBackdrop() {
  return (
    <img
      src={PARCHMENT_BG_ASSET}
      alt=""
      aria-hidden="true"
      loading="lazy"
      decoding="async"
      draggable={false}
      referrerPolicy="no-referrer"
      className="printed-sheet-art"
    />
  );
});

const CoverPlateArtwork = React.memo(function CoverPlateArtwork({
  src,
  alt,
}: {
  src: string;
  alt: string;
}) {
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      draggable={false}
      referrerPolicy="no-referrer"
      className="w-full h-full object-contain pointer-events-none select-none cover-ink-plate-parchment"
    />
  );
});

interface PrintedBookPageProps {
  grantha: Grantha;
  meaningLang: ReaderMeaningLang;
  onChangeMeaningLang?: (lang: ReaderMeaningLang) => void;
  page: PrintedPageModel | null;
  totalFolioPages: number;
  firstChapterTitle: string;
  isOverlayLeaf?: boolean;
  isTurnCurlVisible?: boolean;
  stageRef?: React.RefObject<HTMLDivElement | null>;
  scrollPageRef?: React.RefObject<HTMLDivElement | null>;
}

export const PrintedBookPage = React.memo(function PrintedBookPage({
  grantha,
  meaningLang,
  onChangeMeaningLang,
  page,
  totalFolioPages,
  firstChapterTitle,
  isOverlayLeaf = false,
  isTurnCurlVisible,
  stageRef,
  scrollPageRef,
}: PrintedBookPageProps) {
  const coverArt = useMemo(() => getCoverArtwork(grantha), [grantha]);
  const coverColophon = useMemo(() => getCoverColophonLine(grantha), [grantha]);
  const displaySanskritTitle = useMemo(() => getDisplaySanskritTitle(grantha), [grantha]);
  const showTurnCurl = isTurnCurlVisible ?? isOverlayLeaf;

  return (
    <article className="printed-sheet printed-theme-parchment select-none">
      {/* Static GPU-cached Parchment manuscript frame with floral corner borders (zero re-render on page turns) */}
      <ParchmentFrameBackdrop />

      {/* Dynamic paper curl highlight & spine-crease shading while leaf turns in 3D */}
      {showTurnCurl && <div aria-hidden="true" className="printed-turn-leaf-curl" />}

      {/* Inner Typeset Content Area */}
      <div className="printed-sheet-content flex-1 min-h-0 relative overflow-hidden">
        <div ref={isOverlayLeaf ? undefined : stageRef} className="w-full h-full relative overflow-hidden">
          {page?.isCoverPage ? (
            /* ==================== 1ST PAGE: SERENE TITLE & CHAPTER I COVER ==================== */
            <div
              key="printed-cover"
              className="h-full w-full flex flex-col items-center justify-center gap-2.5 sm:gap-4 text-center py-1"
            >
              <div className="space-y-0.5 sm:space-y-1 w-full">
                <div
                  className="pb-font-deva-display text-[26px] sm:text-[34px] leading-none font-bold opacity-90"
                  style={{ color: 'var(--pb-ink-title)' }}
                >
                  ॐ
                </div>
                <div className="opacity-75">
                  <LotusScrollDivider />
                </div>

                <h1
                  className="pb-font-deva-display font-bold text-[20px] sm:text-[28px] leading-[1.18] pt-0.5 px-2 text-balance"
                  style={{ color: 'var(--pb-ink-title)' }}
                >
                  {displaySanskritTitle}
                </h1>

                <div
                  className="flex items-center justify-center gap-2 w-full max-w-[92%] mx-auto pt-0.5"
                  style={{ color: 'var(--pb-muted)' }}
                >
                  <span className="h-[0.5px] flex-1 min-w-[12px] bg-current opacity-45" />
                  <span className="pb-font-latin-display text-[10px] sm:text-[11.5px] tracking-[0.14em] uppercase font-semibold text-center leading-tight text-balance">
                    {grantha.title}
                  </span>
                  <span className="h-[0.5px] flex-1 min-w-[12px] bg-current opacity-45" />
                </div>

                <p
                  className="pb-font-deva-body text-[10px] sm:text-[11.5px] leading-snug px-2"
                  style={{ color: 'var(--pb-muted)' }}
                >
                  {coverColophon}
                </p>
              </div>

              <div className="w-full space-y-0.5 sm:space-y-1">
                <div className="opacity-70">
                  <LotusScrollDivider wide />
                </div>
                <p
                  className="pb-font-deva-body text-[10.5px] sm:text-[12px] pt-0.5"
                  style={{ color: 'var(--pb-ornament)' }}
                >
                  {grantha.id === 'tantraloka' || grantha.id === 'sivadristi'
                    ? '❖ प्रथम आह्निकम् ❖'
                    : grantha.id === 'kamika-agama' || grantha.id === 'vamakesvarimata'
                      ? '❖ प्रथमः पटलः ❖'
                      : grantha.id === 'kularnava-tantra'
                        ? '❖ प्रथम उल्लासः ❖'
                        : grantha.id === 'siddha-siddhanta-paddhati'
                          ? '❖ प्रथमोपदेशः ❖'
                          : '❖ प्रथम अध्यायः ❖'}
                </p>
                <h2
                  className="pb-font-deva-display font-semibold text-[15.5px] sm:text-[21px] leading-[1.24] px-2 text-balance"
                  style={{ color: 'var(--pb-ink-title)' }}
                >
                  {firstChapterTitle || displaySanskritTitle}
                </h2>
                <div className="opacity-55 pt-0.5">
                  <SmallDiamondRule />
                </div>
              </div>

              <div className="w-full flex flex-col items-center gap-1">
                <div className="w-full max-w-[180px] sm:max-w-[248px] h-[108px] sm:h-[156px] flex items-center justify-center">
                  <CoverPlateArtwork src={coverArt.src} alt={coverArt.alt} />
                </div>
                <p
                  className="pb-font-deva-body text-[9px] sm:text-[10.5px] tracking-wide opacity-80"
                  style={{ color: 'var(--pb-muted)' }}
                >
                  {coverArt.caption}
                </p>
              </div>
            </div>
          ) : grantha.verses.length === 0 ? (
            <div className="h-full flex flex-col justify-center items-center text-center px-3 space-y-3">
              <OmGarlandHeaderCrest />
              <p
                className="pb-font-latin-display text-[10px] tracking-[0.18em] uppercase font-semibold"
                style={{ color: 'var(--pb-ornament)' }}
              >
                Pending Import / Bibliographic Only
              </p>
              <h1
                className="pb-font-deva-display text-xl font-bold"
                style={{ color: 'var(--pb-ink-title)' }}
              >
                {displaySanskritTitle}
              </h1>
              <LotusScrollDivider />
              <p
                className="pb-font-latin-body text-sm leading-relaxed max-w-sm"
                style={{ color: 'var(--pb-muted)' }}
              >
                {grantha.summary}
              </p>
              {grantha.documentedTotalExtent && (
                <p
                  className="pb-font-latin-body italic text-xs"
                  style={{ color: 'var(--pb-ornament)' }}
                >
                  Catalogued Extent: {grantha.documentedTotalExtent}
                </p>
              )}
            </div>
          ) : page ? (
            /* ==================== INNER SCRIPTURE VERSE PAGES ==================== */
            <div
              key={`printed-folio-${page.folioNumber}`}
              ref={isOverlayLeaf ? undefined : scrollPageRef}
              className={`h-full w-full printed-scroll-area ${
                page.requiresInnerScroll && !isOverlayLeaf
                  ? 'overflow-y-auto overscroll-contain pb-2'
                  : 'overflow-hidden'
              }`}
            >
              {/* Parchment Chapter Header & Running Head */}
              {page.isChapterStart ? (
                <div className="pb-[6px] mb-[4px] px-3 sm:px-5 text-center">
                  <div className="h-[30px] mb-[2px] opacity-80">
                    <OmGarlandHeaderCrest />
                  </div>
                  <p
                    className="pb-font-deva-display font-bold text-[17px] leading-[1.22]"
                    style={{ color: 'var(--pb-ink-title)' }}
                  >
                    {displaySanskritTitle}
                  </p>
                  <div className="mt-[3px] opacity-75">
                    <LotusScrollDivider />
                  </div>
                  <div className="mt-[4px]">
                    <div
                      className="flex items-center justify-center gap-2 max-w-[220px] mx-auto mb-[2px]"
                      style={{ color: 'var(--pb-ornament)' }}
                    >
                      <span className="h-[0.6px] flex-1 bg-current opacity-55" />
                      <p className="pb-font-deva-body text-[10.5px] leading-[1.3] shrink-0">
                        ✧{' '}
                        {grantha.id === 'tantraloka' || grantha.id === 'sivadristi'
                          ? 'आह्निक'
                          : grantha.id === 'kamika-agama' || grantha.id === 'vamakesvarimata'
                            ? 'पटल'
                            : grantha.id === 'kularnava-tantra'
                              ? 'उल्लास'
                              : grantha.id === 'siddha-siddhanta-paddhati'
                                ? 'उपदेश'
                                : 'अध्याय'}{' '}
                        {toDevanagariDigitsStr(String(page.chapterIdx + 1))} ✧
                      </p>
                      <span className="h-[0.6px] flex-1 bg-current opacity-55" />
                    </div>
                    <h2
                      className="pb-font-deva-display font-bold text-[15.5px] leading-[1.32] text-center text-balance"
                      style={{ color: 'var(--pb-ink-title)' }}
                    >
                      {page.chapterTitle}
                    </h2>
                    {grantha.sourceLanguage === 'Tamil' && page.chapterIdx === 0 && (
                      <p
                        className="pb-font-latin-body italic text-[10.5px] leading-[1.3] mt-[2px]"
                        style={{ color: 'var(--pb-muted)' }}
                      >
                        Sanskrit prose rendering from the Tamil original
                      </p>
                    )}
                    <div className="mt-[4px] opacity-70">
                      <LotusScrollDivider />
                    </div>
                  </div>
                </div>
              ) : (
                /* Serene Continuation Running Head */
                <div className="pb-[6px] mb-[4px]">
                  <div
                    className="flex items-baseline justify-between gap-2 pb-1.5 px-1"
                    style={{ borderBottom: '0.5px solid var(--pb-rule)', color: 'var(--pb-muted)' }}
                  >
                    <span className="pb-font-latin-body italic text-[11px] truncate min-w-0 flex-1">
                      {grantha.title}
                    </span>
                    <span className="pb-font-deva-body text-[10.5px] truncate max-w-[58%] text-right">
                      {page.chapterTitle}
                    </span>
                  </div>
                </div>
              )}

              {/* Typeset Verse Units */}
              <div>
                {page.items.map(({ verse: v }, pos) => {
                  const t = page.typography;
                  const isLast = pos === page.items.length - 1;
                  const translated = isTranslatedFromTamil(v);
                  const isChapterFirstVerse = page.isChapterStart && pos === 0;
                  const isPageFirstVerse = pos === 0;

                  const rawSanskrit = getReadableVerseText(v);
                  const sanskritParts = splitIlluminatedAkshara(rawSanskrit);
                  const useBoxDropCap =
                    isChapterFirstVerse &&
                    sanskritParts.initial.length > 0 &&
                    (translated || rawSanskrit.includes('\n') || rawSanskrit.length > 24);
                  const useChapterInlineDropCap =
                    isChapterFirstVerse && sanskritParts.initial.length > 0 && !useBoxDropCap;
                  const useInlineIlluminated =
                    !isChapterFirstVerse && isPageFirstVerse && sanskritParts.initial.length > 0;

                  const showEnDropCap = isChapterFirstVerse && v.english.trim().length >= 20;
                  const enParts = showEnDropCap ? splitIlluminatedAkshara(v.english) : null;

                  return (
                    <React.Fragment key={v.id}>
                      <section
                        className="px-1"
                        style={{
                          paddingTop: `${t.unitPadPx}px`,
                          paddingBottom: `${t.unitPadPx}px`,
                        }}
                      >
                        <p
                          style={{
                            fontSize: `${t.verseNumPx}px`,
                            lineHeight: 1.32,
                            marginBottom: `${Math.max(3, Math.round(t.stanzaGapPx * 0.75))}px`,
                            color: 'var(--pb-ornament)',
                          }}
                          className="pb-font-deva-body font-semibold text-center break-words"
                        >
                          {formatPrintedVerseHeading(grantha, v)}
                        </p>

                        <div style={{ marginBottom: `${t.stanzaGapPx}px` }}>
                          {translated && (
                            <p
                              style={{
                                fontSize: `${Math.max(9.5, Number((t.englishPx * 0.86).toFixed(2)))}px`,
                                lineHeight: 1.3,
                                marginBottom: '2px',
                                color: 'var(--pb-muted)',
                              }}
                              className="pb-font-latin-body italic"
                            >
                              Sanskrit Translation (from Tamil):
                            </p>
                          )}
                          <p
                            style={{
                              fontSize: `${t.sanskritPx}px`,
                              lineHeight: t.sanskritLh,
                              color: 'var(--pb-ink)',
                            }}
                            className={`pb-font-deva-body font-medium whitespace-pre-line break-words ${
                              useBoxDropCap
                                ? 'flow-root text-left'
                                : translated
                                  ? 'text-left'
                                  : 'text-center'
                            }`}
                          >
                            {useBoxDropCap ? (
                              <>
                                {sanskritParts.prefix}
                                <span className="illuminated-dropcap-box pb-font-deva-display">
                                  <IlluminatedInitialBackdropSVG />
                                  <span className="relative z-[1]">{sanskritParts.initial}</span>
                                </span>
                                {sanskritParts.rest}
                              </>
                            ) : useChapterInlineDropCap ? (
                              <>
                                {sanskritParts.prefix}
                                <span className="illuminated-dropcap-inline pb-font-deva-display">
                                  <IlluminatedInitialBackdropSVG />
                                  <span className="relative z-[1]">{sanskritParts.initial}</span>
                                </span>
                                {sanskritParts.rest}
                              </>
                            ) : useInlineIlluminated ? (
                              <>
                                {sanskritParts.prefix}
                                <span className="illuminated-inline-initial pb-font-deva-display">
                                  {sanskritParts.initial}
                                </span>
                                {sanskritParts.rest}
                              </>
                            ) : (
                              rawSanskrit
                            )}
                          </p>
                        </div>

                        {/* Inline Hindi / English Meaning Toggle Directly Beneath Mool Shloka */}
                        <div
                          className="flex items-center justify-center"
                          style={{
                            height: '28px',
                            marginBottom: `${Math.max(4, Math.round(t.stanzaGapPx * 0.85))}px`,
                          }}
                        >
                          <div
                            className="printed-lang-toggle"
                            data-reader-control="lang-toggle"
                            role="group"
                            aria-label="Meaning language"
                            onPointerDown={(e) => e.stopPropagation()}
                            onTouchStart={(e) => e.stopPropagation()}
                            onClick={(e) => e.stopPropagation()}
                          >
                            <button
                              type="button"
                              onClick={() => onChangeMeaningLang?.('hindi')}
                              className={`printed-lang-btn pb-font-deva-body ${
                                meaningLang === 'hindi' ? 'printed-lang-btn-active' : ''
                              }`}
                            >
                              हिन्दी
                            </button>
                            <button
                              type="button"
                              onClick={() => onChangeMeaningLang?.('english')}
                              className={`printed-lang-btn pb-font-latin-body ${
                                meaningLang === 'english' ? 'printed-lang-btn-active' : ''
                              }`}
                            >
                              English
                            </button>
                          </div>
                        </div>

                        {meaningLang === 'hindi' ? (
                          <p
                            style={{
                              fontSize: `${t.hindiPx}px`,
                              lineHeight: t.hindiLh,
                              color: 'var(--pb-ink-body)',
                            }}
                            className="pb-font-deva-body text-left break-words"
                          >
                            {v.hindi}
                          </p>
                        ) : (
                          <p
                            style={{
                              fontSize: `${t.englishPx}px`,
                              lineHeight: t.englishLh,
                              color: 'var(--pb-ink-en)',
                            }}
                            className={`pb-font-latin-body text-left ${
                              showEnDropCap ? 'flow-root' : ''
                            }`}
                          >
                            {enParts && enParts.initial ? (
                              <>
                                <span className="illuminated-en-dropcap pb-font-latin-display">
                                  {enParts.initial}
                                </span>
                                {enParts.rest}
                              </>
                            ) : (
                              v.english
                            )}
                          </p>
                        )}
                      </section>

                      {!isLast && (
                        <div className="h-[18px] flex items-center justify-center opacity-75" aria-hidden="true">
                          <LotusScrollDivider />
                        </div>
                      )}
                    </React.Fragment>
                  );
                })}
              </div>
            </div>
          ) : null}
        </div>
      </div>

      {/* Constant-height bottom folio band sits cleanly above the centered bottom lotus medallion */}
      {!page?.isCoverPage && grantha.verses.length > 0 ? (
        <footer className="printed-sheet-content shrink-0 h-[24px] pt-1 flex items-center justify-center">
          <div
            className="flex items-center justify-center gap-3 text-[10.5px] tabular-nums"
            style={{ color: 'var(--pb-muted)' }}
          >
            <span className="h-[0.5px] w-6 bg-current opacity-45" />
            <span className="pb-font-latin-body">
              {totalFolioPages > 0 && page ? page.folioNumber : '…'}
            </span>
            <span className="h-[0.5px] w-6 bg-current opacity-45" />
          </div>
        </footer>
      ) : (
        <footer className="printed-sheet-content shrink-0 h-[24px]" aria-hidden="true" />
      )}
    </article>
  );
});
