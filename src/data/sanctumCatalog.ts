import { type Grantha, type ShaktiRealmId, type ShaivaRealmId } from '../types/shiva';

export interface GranthaCatalogEntry {
  id: string;
  title: string;
  sanskritTitle: string;
  displaySanskritTitle: string;
  category: Grantha['category'];
  tradition: string;
  author?: string;
  sourceLanguage?: Grantha['sourceLanguage'];
  realmId?: ShaivaRealmId | ShaktiRealmId;
  primaryRealmId: ShaivaRealmId | ShaktiRealmId;
  secondaryRealmIds: (ShaivaRealmId | ShaktiRealmId)[];
  coverageStatus?: Grantha['coverageStatus'];
  fullTextStatus?: Grantha['fullTextStatus'];
  verseCount: number;
  pendingImport?: boolean;
}

export interface LivingShlokaItem {
  granthaId: string;
  granthaTitle: string;
  primaryRealmId: ShaivaRealmId | ShaktiRealmId;
  verseNumber: string;
  sourceCitation: string;
  readableSanskrit: string;
  transliteration: string;
  hindi: string;
  english: string;
}

export const LEGACY_ARCHIVE_TO_GRANTHA_ID: Record<string, string> = {
  "cat-tl": "tantraloka",
  "cat-sd": "sivadristi",
  "cat-sjs": "sivajnana-siddhiyar",
  "cat-uv": "unmai-vilakkam",
  "cat-tvp": "tiruvarutpayan",
  "cat-spr": "sivaprakasam",
  "cat-lp": "linga-purana",
  "cat-skp": "skanda-purana",
  "cat-vp": "vayu-purana",
  "cat-kp": "kurma-purana",
  "cat-kam": "kamika-agama",
  "cat-nih": "nihsvasa-tattva-samhita"
};

export const SHIVA_VERSE_PREFIX_TO_GRANTHA_ID: Record<string, string> = {
  "su": "svetasvatara-upanishad",
  "rud": "shri-rudram",
  "sp": "shiva-purana",
  "ss": "shiva-sutras",
  "ph": "pratyabhijnahrdayam",
  "vb": "vijnana-bhairava",
  "ra": "rudrashtakam",
  "la": "lingashtakam",
  "st": "shiva-tandava",
  "ns": "nirvana-shatkam",
  "spka": "spanda-karikas",
  "kau": "kaivalya-upanishad",
  "asu": "atharvashiras-upanishad",
  "ipk": "ishvara-pratyabhijna",
  "sjb": "shiva-jnana-bodham",
  "tm": "tirumantiram",
  "tev": "tevaram",
  "tvg": "tiruvacagam",
  "ps": "pashupata-sutra",
  "gs": "goraksha-shatakam",
  "ssp": "siddha-siddhanta-paddhati",
  "hyp": "hatha-yoga-pradipika",
  "kir": "kirana-agama",
  "tl": "tantraloka",
  "sd": "sivadristi",
  "sjs": "sivajnana-siddhiyar",
  "uv": "unmai-vilakkam",
  "tvp": "tiruvarutpayan",
  "spr": "sivaprakasam",
  "lp": "linga-purana",
  "skp": "skanda-purana",
  "vp": "vayu-purana",
  "kp": "kurma-purana",
  "kam": "kamika-agama"
};

export const SHAKTI_VERSE_PREFIX_TO_GRANTHA_ID: Record<string, string> = {
  "sl": "saundarya-lahari",
  "ls": "lalita-sahasranama",
  "kkv": "kamakalavilasa",
  "kap": "karpuradi-stotram",
  "adya": "adya-stotram",
  "dm": "devi-mahatmyam",
  "dg": "devi-gita",
  "du": "devi-upanishad",
  "kul": "kularnava-tantra",
  "vam": "vamakesvarimata",
  "mms": "mahishasuramardini-stotram",
  "dks": "devyaparadha-kshamapana",
  "ds": "devi-suktam-rv",
  "rat": "ratri-suktam-rv",
  "bu": "bahvrica-upanishad",
  "bhav": "bhavanopanishad",
  "ba": "bhavani-ashtakam",
  "ann": "annapurna-stotram",
  "kal": "kalika-ashtakam",
  "lpr": "lalita-pancharatnam",
  "dgs": "durga-suktam",
  "med": "medha-suktam",
  "mla": "mahalakshmi-ashtakam",
  "shs": "shraddha-suktam"
};

export function resolveGranthaIdFromVerseId(
  universe: 'shiva' | 'shakti',
  verseId: string
): string | null {
  const prefix = verseId.split('-')[0];
  if (!prefix) return null;
  return universe === 'shakti'
    ? SHAKTI_VERSE_PREFIX_TO_GRANTHA_ID[prefix] ?? null
    : SHIVA_VERSE_PREFIX_TO_GRANTHA_ID[prefix] ?? null;
}

export const SHIVA_CATALOG: GranthaCatalogEntry[] = [
  {
    "id": "svetasvatara-upanishad",
    "title": "Śvetāśvatara Upaniṣad",
    "sanskritTitle": "श्वेताश्वतर उपनिषद्",
    "displaySanskritTitle": "श्वेताश्वतर उपनिषद्",
    "category": "Upanishad",
    "tradition": "Vedānta & Primal Shaivism",
    "sourceLanguage": "Sanskrit",
    "realmId": "vedic-shaiva",
    "primaryRealmId": "vedic-shaiva",
    "secondaryRealmIds": [],
    "coverageStatus": "Complete Text",
    "fullTextStatus": "Complete and Source Verified",
    "verseCount": 114,
    "pendingImport": false
  },
  {
    "id": "shri-rudram",
    "title": "Śrī Rudram (Śatarudrīya)",
    "sanskritTitle": "श्री रुद्रम् (शतरुद्रीय)",
    "displaySanskritTitle": "श्री रुद्रम् (शतरुद्रीय)",
    "category": "Veda",
    "tradition": "Vedic Shaivism (Kṛṣṇa Yajurveda)",
    "sourceLanguage": "Sanskrit",
    "realmId": "vedic-shaiva",
    "primaryRealmId": "vedic-shaiva",
    "secondaryRealmIds": [
      "pashupata"
    ],
    "coverageStatus": "Complete Text",
    "fullTextStatus": "Complete and Source Verified",
    "verseCount": 22,
    "pendingImport": false
  },
  {
    "id": "shiva-purana",
    "title": "Śiva Purāṇa",
    "sanskritTitle": "शिव पुराण (विद्येश्वर संहिता)",
    "displaySanskritTitle": "शिव पुराण (विद्येश्वर संहिता)",
    "category": "Purana",
    "tradition": "Mahāpurāṇa · Jyotirlinga Canon",
    "sourceLanguage": "Sanskrit",
    "realmId": "shaiva-puranas",
    "primaryRealmId": "shaiva-puranas",
    "secondaryRealmIds": [
      "pashupata"
    ],
    "coverageStatus": "Selected Primary Passages",
    "fullTextStatus": "Original Text Partially Imported",
    "verseCount": 89,
    "pendingImport": false
  },
  {
    "id": "shiva-sutras",
    "title": "Śiva Sūtrāṇi",
    "sanskritTitle": "शिव सूत्राणि",
    "displaySanskritTitle": "शिव सूत्राणि",
    "category": "Sutra",
    "tradition": "Trika / Kashmir Shaivism",
    "sourceLanguage": "Sanskrit",
    "realmId": "kashmir-shaivism",
    "primaryRealmId": "kashmir-shaivism",
    "secondaryRealmIds": [],
    "coverageStatus": "Complete Text",
    "fullTextStatus": "Complete and Source Verified",
    "verseCount": 77,
    "pendingImport": false
  },
  {
    "id": "pratyabhijnahrdayam",
    "title": "Pratyabhijñāhṛdayam",
    "sanskritTitle": "प्रत्यभिज्ञा हृदयम्",
    "displaySanskritTitle": "प्रत्यभिज्ञा हृदयम्",
    "category": "Sutra",
    "tradition": "Trika / Pratyabhijñā Philosophy",
    "sourceLanguage": "Sanskrit",
    "realmId": "kashmir-shaivism",
    "primaryRealmId": "kashmir-shaivism",
    "secondaryRealmIds": [],
    "coverageStatus": "Complete Text",
    "fullTextStatus": "Complete and Source Verified",
    "verseCount": 20,
    "pendingImport": false
  },
  {
    "id": "vijnana-bhairava",
    "title": "Vijñāna Bhairava Tantra",
    "sanskritTitle": "विज्ञान भैरव तंत्र",
    "displaySanskritTitle": "विज्ञान भैरव तंत्र",
    "category": "Tantra",
    "tradition": "Rudrayāmala Tantra",
    "sourceLanguage": "Sanskrit",
    "realmId": "kashmir-shaivism",
    "primaryRealmId": "kashmir-shaivism",
    "secondaryRealmIds": [
      "agama-tantra"
    ],
    "coverageStatus": "Complete Text",
    "fullTextStatus": "Complete and Source Verified",
    "verseCount": 161,
    "pendingImport": false
  },
  {
    "id": "rudrashtakam",
    "title": "Śrī Rudrāṣṭakam",
    "sanskritTitle": "श्री रुद्राष्टकम्",
    "displaySanskritTitle": "श्री रुद्राष्टकम्",
    "category": "Stotra",
    "tradition": "Rāmacaritamānasa · Uttarakāṇḍa",
    "sourceLanguage": "Sanskrit",
    "realmId": "vedic-shaiva",
    "primaryRealmId": "vedic-shaiva",
    "secondaryRealmIds": [
      "shaiva-puranas"
    ],
    "coverageStatus": "Complete Text",
    "fullTextStatus": "Complete and Source Verified",
    "verseCount": 8,
    "pendingImport": false
  },
  {
    "id": "lingashtakam",
    "title": "Liṅgāṣṭakam",
    "sanskritTitle": "लिङ्गाष्टकम्",
    "displaySanskritTitle": "लिङ्गाष्टकम्",
    "category": "Stotra",
    "tradition": "Classical Shaiva Stotra",
    "sourceLanguage": "Sanskrit",
    "realmId": "shaiva-puranas",
    "primaryRealmId": "shaiva-puranas",
    "secondaryRealmIds": [],
    "coverageStatus": "Complete Text",
    "fullTextStatus": "Complete and Source Verified",
    "verseCount": 9,
    "pendingImport": false
  },
  {
    "id": "shiva-tandava",
    "title": "Śiva Tāṇḍava Stotram",
    "sanskritTitle": "शिव ताण्डव स्तोत्रम्",
    "displaySanskritTitle": "शिव ताण्डव स्तोत्रम्",
    "category": "Stotra",
    "tradition": "Classical Shaiva Kāvya & Rhythm",
    "sourceLanguage": "Sanskrit",
    "realmId": "shaiva-puranas",
    "primaryRealmId": "shaiva-puranas",
    "secondaryRealmIds": [],
    "coverageStatus": "Complete Text",
    "fullTextStatus": "Complete and Source Verified",
    "verseCount": 15,
    "pendingImport": false
  },
  {
    "id": "nirvana-shatkam",
    "title": "Nirvāṇa Ṣaṭkam",
    "sanskritTitle": "निर्वाण षट्कम्",
    "displaySanskritTitle": "निर्वाण षट्कम्",
    "category": "Stotra",
    "tradition": "Advaita Vedānta",
    "sourceLanguage": "Sanskrit",
    "realmId": "vedic-shaiva",
    "primaryRealmId": "vedic-shaiva",
    "secondaryRealmIds": [],
    "coverageStatus": "Complete Text",
    "fullTextStatus": "Complete and Source Verified",
    "verseCount": 6,
    "pendingImport": false
  },
  {
    "id": "spanda-karikas",
    "title": "Spanda Kārikās",
    "sanskritTitle": "स्पन्द कारिका",
    "displaySanskritTitle": "स्पन्द कारिका",
    "category": "Sutra",
    "tradition": "Trika / Spanda Philosophy",
    "sourceLanguage": "Sanskrit",
    "realmId": "kashmir-shaivism",
    "primaryRealmId": "kashmir-shaivism",
    "secondaryRealmIds": [],
    "coverageStatus": "Complete Text",
    "fullTextStatus": "Complete and Source Verified",
    "verseCount": 52,
    "pendingImport": false
  },
  {
    "id": "kaivalya-upanishad",
    "title": "Kaivalya Upaniṣad",
    "sanskritTitle": "कैवल्य उपनिषद्",
    "displaySanskritTitle": "कैवल्य उपनिषद्",
    "category": "Upanishad",
    "tradition": "Vedānta & Shaiva Upaniṣads",
    "sourceLanguage": "Sanskrit",
    "realmId": "vedic-shaiva",
    "primaryRealmId": "vedic-shaiva",
    "secondaryRealmIds": [],
    "coverageStatus": "Complete Text",
    "fullTextStatus": "Complete and Source Verified",
    "verseCount": 26,
    "pendingImport": false
  },
  {
    "id": "atharvashiras-upanishad",
    "title": "Atharvaśiras Upaniṣad",
    "sanskritTitle": "अथर्वशिरस् उपनिषद्",
    "displaySanskritTitle": "अथर्वशिरस् उपनिषद्",
    "category": "Upanishad",
    "tradition": "Atharvaveda & Pāśupata Roots",
    "sourceLanguage": "Sanskrit",
    "realmId": "vedic-shaiva",
    "primaryRealmId": "vedic-shaiva",
    "secondaryRealmIds": [
      "pashupata"
    ],
    "coverageStatus": "Complete Text",
    "fullTextStatus": "Complete and Source Verified",
    "verseCount": 21,
    "pendingImport": false
  },
  {
    "id": "ishvara-pratyabhijna",
    "title": "Īśvara Pratyabhijñā Kārikā",
    "sanskritTitle": "ईश्वर प्रत्यभिज्ञा कारिका",
    "displaySanskritTitle": "ईश्वर प्रत्यभिज्ञा कारिका",
    "category": "Sutra",
    "tradition": "Pratyabhijñā · Kashmir Shaivism",
    "author": "Ācārya Utpaladeva",
    "sourceLanguage": "Sanskrit",
    "realmId": "kashmir-shaivism",
    "primaryRealmId": "kashmir-shaivism",
    "secondaryRealmIds": [],
    "coverageStatus": "Complete Text",
    "fullTextStatus": "Complete and Source Verified",
    "verseCount": 180,
    "pendingImport": false
  },
  {
    "id": "shiva-jnana-bodham",
    "title": "Śiva Jñāna Bodham (Civañānapōtam)",
    "sanskritTitle": "शिव ज्ञान बोधम् · சிவஞானபோதம்",
    "displaySanskritTitle": "शिवज्ञानबोधम्",
    "category": "Sutra",
    "tradition": "Meykaṇḍa Śāstra · Shaiva Siddhanta",
    "author": "Meykaṇḍa Dēvar",
    "sourceLanguage": "Tamil",
    "realmId": "shaiva-siddhanta",
    "primaryRealmId": "shaiva-siddhanta",
    "secondaryRealmIds": [
      "tamil-shaiva",
      "agama-tantra"
    ],
    "coverageStatus": "Complete Text",
    "fullTextStatus": "Complete and Source Verified",
    "verseCount": 12,
    "pendingImport": false
  },
  {
    "id": "tirumantiram",
    "title": "Tirumantiram (Tirumurai 10)",
    "sanskritTitle": "திருமந்திரம் · तिरुमन्दिरम्",
    "displaySanskritTitle": "तिरुमन्दिरम् (दशम तिरुमुरै)",
    "category": "Tantra",
    "tradition": "Tirumurai 10 · Tamil Siddha & Siddhānta",
    "author": "Siddhar Tirumūlar",
    "sourceLanguage": "Tamil",
    "realmId": "tamil-shaiva",
    "primaryRealmId": "tamil-shaiva",
    "secondaryRealmIds": [
      "shaiva-siddhanta",
      "agama-tantra"
    ],
    "coverageStatus": "Selected Primary Passages",
    "fullTextStatus": "Original Text Partially Imported",
    "verseCount": 6,
    "pendingImport": false
  },
  {
    "id": "tevaram",
    "title": "Tēvāram (Tirumurai 1–7)",
    "sanskritTitle": "தேவாரம் · तेवारम्",
    "displaySanskritTitle": "तेवारम् (सप्त तिरुमुरै)",
    "category": "Stotra",
    "tradition": "Tirumurai 1–7 · Tamil Nāyanmār Canon",
    "author": "Tirujñānasambandar, Appar & Sundarar",
    "sourceLanguage": "Tamil",
    "realmId": "tamil-shaiva",
    "primaryRealmId": "tamil-shaiva",
    "secondaryRealmIds": [
      "shaiva-siddhanta"
    ],
    "coverageStatus": "Selected Primary Passages",
    "fullTextStatus": "Original Text Partially Imported",
    "verseCount": 96,
    "pendingImport": false
  },
  {
    "id": "tiruvacagam",
    "title": "Tiruvācagam (Tirumurai 8)",
    "sanskritTitle": "திருவாசகம் · तिरुवाचगम्",
    "displaySanskritTitle": "तिरुवाचगम् (अष्टम तिरुमुरै)",
    "category": "Stotra",
    "tradition": "Tirumurai 8 · Tamil Mystical Bhakti",
    "author": "Māṇikkavācakar",
    "sourceLanguage": "Tamil",
    "realmId": "tamil-shaiva",
    "primaryRealmId": "tamil-shaiva",
    "secondaryRealmIds": [
      "shaiva-siddhanta"
    ],
    "coverageStatus": "Selected Primary Passages",
    "fullTextStatus": "Original Text Partially Imported",
    "verseCount": 112,
    "pendingImport": false
  },
  {
    "id": "pashupata-sutra",
    "title": "Pāśupata Sūtra",
    "sanskritTitle": "पाशुपत सूत्रम्",
    "displaySanskritTitle": "पाशुपत सूत्रम्",
    "category": "Sutra",
    "tradition": "Pāśupata · Early Historical Shaivism",
    "author": "Ācārya Lakulīśa (commentary: Kauṇḍinya)",
    "sourceLanguage": "Sanskrit",
    "realmId": "pashupata",
    "primaryRealmId": "pashupata",
    "secondaryRealmIds": [],
    "coverageStatus": "Complete Text",
    "fullTextStatus": "Complete and Source Verified",
    "verseCount": 167,
    "pendingImport": false
  },
  {
    "id": "goraksha-shatakam",
    "title": "Gorakṣa Śatakam",
    "sanskritTitle": "गोरक्ष शतकम्",
    "displaySanskritTitle": "गोरक्ष शतकम्",
    "category": "Tantra",
    "tradition": "Nāth Siddha Yoga Tradition",
    "author": "Gorakṣanātha (attributed)",
    "sourceLanguage": "Sanskrit",
    "realmId": "nath-shaiva",
    "primaryRealmId": "nath-shaiva",
    "secondaryRealmIds": [],
    "coverageStatus": "Complete Text",
    "fullTextStatus": "Complete and Source Verified",
    "verseCount": 99,
    "pendingImport": false
  },
  {
    "id": "siddha-siddhanta-paddhati",
    "title": "Siddha Siddhānta Paddhati",
    "sanskritTitle": "सिद्ध सिद्धान्त पद्धतिः",
    "displaySanskritTitle": "सिद्ध सिद्धान्त पद्धतिः",
    "category": "Sutra",
    "tradition": "Nāth Siddha Philosophy",
    "author": "Gorakṣanātha",
    "sourceLanguage": "Sanskrit",
    "realmId": "nath-shaiva",
    "primaryRealmId": "nath-shaiva",
    "secondaryRealmIds": [],
    "coverageStatus": "Complete Text",
    "fullTextStatus": "Complete and Source Verified",
    "verseCount": 360,
    "pendingImport": false
  },
  {
    "id": "hatha-yoga-pradipika",
    "title": "Haṭha Yoga Pradīpikā",
    "sanskritTitle": "हठयोग प्रदीपिका",
    "displaySanskritTitle": "हठयोग प्रदीपिका",
    "category": "Tantra",
    "tradition": "Nāth Haṭha-Rāja Yoga",
    "author": "Yogī Svātmārāma",
    "sourceLanguage": "Sanskrit",
    "realmId": "nath-shaiva",
    "primaryRealmId": "nath-shaiva",
    "secondaryRealmIds": [],
    "coverageStatus": "Complete Text",
    "fullTextStatus": "Complete and Source Verified",
    "verseCount": 388,
    "pendingImport": false
  },
  {
    "id": "kirana-agama",
    "title": "Kiraṇa Āgama (Kiraṇatantra)",
    "sanskritTitle": "किरणागमः (विद्यापादः)",
    "displaySanskritTitle": "किरणागमः (विद्यापादः)",
    "category": "Agama",
    "tradition": "28 Śaiva Āgamas · Rudra Āgama Group",
    "author": "Classical Rudra Āgama Corpus",
    "sourceLanguage": "Sanskrit",
    "realmId": "agama-tantra",
    "primaryRealmId": "agama-tantra",
    "secondaryRealmIds": [
      "shaiva-siddhanta"
    ],
    "coverageStatus": "Selected Primary Passages",
    "fullTextStatus": "Original Text Partially Imported",
    "verseCount": 173,
    "pendingImport": false
  },
  {
    "id": "tantraloka",
    "title": "Tantrāloka",
    "sanskritTitle": "तन्त्रालोकः",
    "displaySanskritTitle": "तन्त्रालोकः",
    "category": "Tantra",
    "tradition": "Trika / Kashmir Shaivism",
    "author": "Ācārya Abhinavagupta",
    "sourceLanguage": "Sanskrit",
    "realmId": "kashmir-shaivism",
    "primaryRealmId": "kashmir-shaivism",
    "secondaryRealmIds": [
      "agama-tantra"
    ],
    "coverageStatus": "Complete Text",
    "fullTextStatus": "Complete and Source Verified",
    "verseCount": 5866,
    "pendingImport": false
  },
  {
    "id": "sivadristi",
    "title": "Śivadṛṣṭi",
    "sanskritTitle": "शिवदृष्टिः",
    "displaySanskritTitle": "शिवदृष्टिः",
    "category": "Sutra",
    "tradition": "Trika / Pratyabhijñā Philosophy",
    "author": "Ācārya Somānanda",
    "sourceLanguage": "Sanskrit",
    "realmId": "kashmir-shaivism",
    "primaryRealmId": "kashmir-shaivism",
    "secondaryRealmIds": [],
    "coverageStatus": "Complete Text",
    "fullTextStatus": "Complete and Source Verified",
    "verseCount": 732,
    "pendingImport": false
  },
  {
    "id": "sivajnana-siddhiyar",
    "title": "Śivajñāna Siddhiyār",
    "sanskritTitle": "शिवज्ञान सिद्धियार्",
    "displaySanskritTitle": "शिवज्ञान सिद्धियार्",
    "category": "Sutra",
    "tradition": "Shaiva Siddhanta (Meykaṇḍa Śāstra)",
    "author": "Aruḷnandi Śivācārya",
    "sourceLanguage": "Tamil",
    "realmId": "shaiva-siddhanta",
    "primaryRealmId": "shaiva-siddhanta",
    "secondaryRealmIds": [
      "tamil-shaiva"
    ],
    "coverageStatus": "Complete Text",
    "fullTextStatus": "Complete and Source Verified",
    "verseCount": 631,
    "pendingImport": false
  },
  {
    "id": "unmai-vilakkam",
    "title": "Unmai Vilakkam",
    "sanskritTitle": "उण्मै विलक्कम्",
    "displaySanskritTitle": "उण्मै विलक्कम्",
    "category": "Sutra",
    "tradition": "Shaiva Siddhanta (Meykaṇḍa Śāstra)",
    "author": "Manavācagam Kaḍandār",
    "sourceLanguage": "Tamil",
    "realmId": "shaiva-siddhanta",
    "primaryRealmId": "shaiva-siddhanta",
    "secondaryRealmIds": [
      "tamil-shaiva"
    ],
    "coverageStatus": "Complete Text",
    "fullTextStatus": "Complete and Source Verified",
    "verseCount": 55,
    "pendingImport": false
  },
  {
    "id": "tiruvarutpayan",
    "title": "Tiruvarutpayan",
    "sanskritTitle": "तिरुवरुट्पयन्",
    "displaySanskritTitle": "तिरुवरुट्पयन्",
    "category": "Sutra",
    "tradition": "Shaiva Siddhanta (Meykaṇḍa Śāstra)",
    "author": "Umāpati Śivācārya",
    "sourceLanguage": "Tamil",
    "realmId": "shaiva-siddhanta",
    "primaryRealmId": "shaiva-siddhanta",
    "secondaryRealmIds": [
      "tamil-shaiva"
    ],
    "coverageStatus": "Complete Text",
    "fullTextStatus": "Complete and Source Verified",
    "verseCount": 100,
    "pendingImport": false
  },
  {
    "id": "sivaprakasam",
    "title": "Śivaprakāśam",
    "sanskritTitle": "शिवप्रकाशम्",
    "displaySanskritTitle": "शिवप्रकाशम्",
    "category": "Sutra",
    "tradition": "Shaiva Siddhanta (Meykaṇḍa Śāstra)",
    "author": "Umāpati Śivācārya",
    "sourceLanguage": "Tamil",
    "realmId": "shaiva-siddhanta",
    "primaryRealmId": "shaiva-siddhanta",
    "secondaryRealmIds": [
      "tamil-shaiva"
    ],
    "coverageStatus": "Complete Text",
    "fullTextStatus": "Complete and Source Verified",
    "verseCount": 104,
    "pendingImport": false
  },
  {
    "id": "linga-purana",
    "title": "Liṅga Purāṇa",
    "sanskritTitle": "लिङ्ग पुराण",
    "displaySanskritTitle": "लिङ्ग पुराण",
    "category": "Purana",
    "tradition": "Mahāpurāṇa · Śaiva Purāṇa Canon",
    "author": "Traditional Corpus",
    "sourceLanguage": "Sanskrit",
    "realmId": "shaiva-puranas",
    "primaryRealmId": "shaiva-puranas",
    "secondaryRealmIds": [
      "pashupata"
    ],
    "coverageStatus": "Selected Primary Passages",
    "fullTextStatus": "Original Text Partially Imported",
    "verseCount": 114,
    "pendingImport": false
  },
  {
    "id": "skanda-purana",
    "title": "Skanda Purāṇa",
    "sanskritTitle": "स्कन्द पुराण",
    "displaySanskritTitle": "स्कन्द पुराण",
    "category": "Purana",
    "tradition": "Mahāpurāṇa · Śaiva Purāṇa Canon",
    "author": "Traditional Corpus",
    "sourceLanguage": "Sanskrit",
    "realmId": "shaiva-puranas",
    "primaryRealmId": "shaiva-puranas",
    "secondaryRealmIds": [],
    "coverageStatus": "Selected Primary Passages",
    "fullTextStatus": "Original Text Partially Imported",
    "verseCount": 116,
    "pendingImport": false
  },
  {
    "id": "vayu-purana",
    "title": "Vāyu Purāṇa",
    "sanskritTitle": "वायु पुराण",
    "displaySanskritTitle": "वायु पुराण",
    "category": "Purana",
    "tradition": "Mahāpurāṇa · Early Classical Canon",
    "author": "Traditional Corpus",
    "sourceLanguage": "Sanskrit",
    "realmId": "shaiva-puranas",
    "primaryRealmId": "shaiva-puranas",
    "secondaryRealmIds": [
      "pashupata"
    ],
    "coverageStatus": "Selected Primary Passages",
    "fullTextStatus": "Original Text Partially Imported",
    "verseCount": 187,
    "pendingImport": false
  },
  {
    "id": "kurma-purana",
    "title": "Kūrma Purāṇa",
    "sanskritTitle": "कूर्म पुराण",
    "displaySanskritTitle": "कूर्म पुराण",
    "category": "Purana",
    "tradition": "Mahāpurāṇa · Īśvara Gītā Canon",
    "author": "Traditional Corpus",
    "sourceLanguage": "Sanskrit",
    "realmId": "shaiva-puranas",
    "primaryRealmId": "shaiva-puranas",
    "secondaryRealmIds": [],
    "coverageStatus": "Selected Primary Passages",
    "fullTextStatus": "Original Text Partially Imported",
    "verseCount": 186,
    "pendingImport": false
  },
  {
    "id": "kamika-agama",
    "title": "Kāmika Āgama",
    "sanskritTitle": "कामिकागमः",
    "displaySanskritTitle": "कामिकागमः",
    "category": "Agama",
    "tradition": "28 Śaiva Siddhānta Āgamas",
    "author": "28 Śaiva Āgamas",
    "sourceLanguage": "Sanskrit",
    "realmId": "agama-tantra",
    "primaryRealmId": "agama-tantra",
    "secondaryRealmIds": [
      "shaiva-siddhanta"
    ],
    "coverageStatus": "Complete Text",
    "fullTextStatus": "Complete and Source Verified",
    "verseCount": 12462,
    "pendingImport": false
  },
  {
    "id": "nihsvasa-tattva-samhita",
    "title": "Niḥśvāsa Tattva Saṁhitā",
    "sanskritTitle": "निःश्वास तत्व संहिता",
    "displaySanskritTitle": "निःश्वास तत्व संहिता",
    "category": "Agama",
    "tradition": "Early Mantramārga / Śaiva Tantra",
    "author": "Earliest Extant Śaiva Tantra",
    "sourceLanguage": "Sanskrit",
    "realmId": "agama-tantra",
    "primaryRealmId": "agama-tantra",
    "secondaryRealmIds": [],
    "coverageStatus": "Selected Primary Passages",
    "fullTextStatus": "Original Text Partially Imported",
    "verseCount": 122,
    "pendingImport": false
  }
];

export const SHAKTI_CATALOG: GranthaCatalogEntry[] = [
  {
    "id": "saundarya-lahari",
    "title": "Saundarya Laharī",
    "sanskritTitle": "सौन्दर्य लहरी",
    "displaySanskritTitle": "सौन्दर्य लहरी",
    "category": "Stotra",
    "tradition": "Śrī Vidyā · Advaita Śākta",
    "author": "Ādi Śaṅkarācārya",
    "sourceLanguage": "Sanskrit",
    "primaryRealmId": "sri-vidya",
    "secondaryRealmIds": [
      "stotra-sadhana"
    ],
    "coverageStatus": "Complete Text",
    "fullTextStatus": "Complete and Source Verified",
    "verseCount": 100,
    "pendingImport": false
  },
  {
    "id": "lalita-sahasranama",
    "title": "Śrī Lalitā Sahasranāma Stotram",
    "sanskritTitle": "श्रीललिता सहस्रनाम स्तोत्रम्",
    "displaySanskritTitle": "श्रीललिता सहस्रनाम स्तोत्रम्",
    "category": "Stotra",
    "tradition": "Śrī Vidyā · Brahmāṇḍa Purāṇa",
    "author": "Vāgdevatās (Vaśinyādi) · Agastya–Hayagrīva Saṁvāda",
    "sourceLanguage": "Sanskrit",
    "primaryRealmId": "sri-vidya",
    "secondaryRealmIds": [
      "devi-puranas",
      "stotra-sadhana"
    ],
    "coverageStatus": "Complete Text",
    "fullTextStatus": "Complete and Source Verified",
    "verseCount": 184,
    "pendingImport": false
  },
  {
    "id": "kamakalavilasa",
    "title": "Kāmakalāvilāsa",
    "sanskritTitle": "कामकलाविलासः",
    "displaySanskritTitle": "कामकलाविलासः",
    "category": "Tantra",
    "tradition": "Śrī Vidyā Advaita",
    "author": "Puṇyānandanātha",
    "sourceLanguage": "Sanskrit",
    "primaryRealmId": "sri-vidya",
    "secondaryRealmIds": [
      "shakta-tantra"
    ],
    "coverageStatus": "Complete Text",
    "fullTextStatus": "Complete and Source Verified",
    "verseCount": 60,
    "pendingImport": false
  },
  {
    "id": "karpuradi-stotram",
    "title": "Karpūrādi Stotram",
    "sanskritTitle": "कर्पूरादि स्तोत्रम् (श्रीदक्षिणकालिका स्तवराजः)",
    "displaySanskritTitle": "कर्पूरादि स्तोत्रम् (श्रीदक्षिणकालिका स्तवराजः)",
    "category": "Stotra",
    "tradition": "Kālī Kula & Kaula Āgama",
    "author": "Attributed to Mahākāla Bhairava",
    "sourceLanguage": "Sanskrit",
    "primaryRealmId": "kali-kula",
    "secondaryRealmIds": [
      "stotra-sadhana",
      "shakta-tantra"
    ],
    "coverageStatus": "Complete Text",
    "fullTextStatus": "Complete and Source Verified",
    "verseCount": 22,
    "pendingImport": false
  },
  {
    "id": "adya-stotram",
    "title": "Ādyā Stotram",
    "sanskritTitle": "आद्या स्तोत्रम् (ब्रह्मयामलम्)",
    "displaySanskritTitle": "आद्या स्तोत्रम् (ब्रह्मयामलम्)",
    "category": "Tantra",
    "tradition": "Kālī Kula · Brahma Yāmala",
    "author": "Brahma Yāmala Tradition",
    "sourceLanguage": "Sanskrit",
    "primaryRealmId": "kali-kula",
    "secondaryRealmIds": [
      "stotra-sadhana"
    ],
    "coverageStatus": "Complete Text",
    "fullTextStatus": "Complete and Source Verified",
    "verseCount": 11,
    "pendingImport": false
  },
  {
    "id": "devi-mahatmyam",
    "title": "Devī Māhātmyam (Durgā Saptaśatī)",
    "sanskritTitle": "देवी माहात्म्यम् (श्रीदुर्गा सप्तशती)",
    "displaySanskritTitle": "देवी माहात्म्यम् (श्रीदुर्गा सप्तशती)",
    "category": "Purana",
    "tradition": "Mārkaṇḍeya Purāṇa · Pan-Śākta Canon",
    "author": "Mārkaṇḍeya Purāṇa Corpus",
    "sourceLanguage": "Sanskrit",
    "primaryRealmId": "devi-puranas",
    "secondaryRealmIds": [
      "kali-kula",
      "stotra-sadhana"
    ],
    "coverageStatus": "Complete Text",
    "fullTextStatus": "Complete and Source Verified",
    "verseCount": 588,
    "pendingImport": false
  },
  {
    "id": "devi-gita",
    "title": "Devī Gītā (Śrīmad Devī Bhāgavata)",
    "sanskritTitle": "देवी गीता (श्रीमद्देवीभागवतम् ७.३१–४०)",
    "displaySanskritTitle": "देवी गीता (श्रीमद्देवीभागवतम् ७.३१–४०)",
    "category": "Purana",
    "tradition": "Śākta Purāṇic & Advaita Yoga",
    "author": "Devī Bhāgavata Mahāpurāṇa Corpus",
    "sourceLanguage": "Sanskrit",
    "primaryRealmId": "devi-puranas",
    "secondaryRealmIds": [
      "sri-vidya"
    ],
    "coverageStatus": "Complete Text",
    "fullTextStatus": "Complete and Source Verified",
    "verseCount": 508,
    "pendingImport": false
  },
  {
    "id": "devi-upanishad",
    "title": "Devī Upaniṣad (Devī Atharvaśīrṣam)",
    "sanskritTitle": "देव्युपनिषद् (श्रीदेव्यथर्वशीर्षम्)",
    "displaySanskritTitle": "देव्युपनिषद् (श्रीदेव्यथर्वशीर्षम्)",
    "category": "Upanishad",
    "tradition": "Atharvaveda Śākta Canon",
    "author": "Atharvaveda Ṛṣis",
    "sourceLanguage": "Sanskrit",
    "primaryRealmId": "shakta-upanishads",
    "secondaryRealmIds": [
      "stotra-sadhana",
      "devi-puranas"
    ],
    "coverageStatus": "Complete Text",
    "fullTextStatus": "Complete and Source Verified",
    "verseCount": 15,
    "pendingImport": false
  },
  {
    "id": "kularnava-tantra",
    "title": "Kulārṇava Tantra",
    "sanskritTitle": "कुलार्णव तन्त्रम्",
    "displaySanskritTitle": "कुलार्णव तन्त्रम्",
    "category": "Tantra",
    "tradition": "Ūrdhvāmnāya Kaula Āgama",
    "author": "Ūrdhvāmnāya Kaula Tradition (Śiva–Pārvatī Dialogue)",
    "sourceLanguage": "Sanskrit",
    "primaryRealmId": "shakta-tantra",
    "secondaryRealmIds": [
      "sri-vidya",
      "kali-kula"
    ],
    "coverageStatus": "Complete Text",
    "fullTextStatus": "Complete and Source Verified",
    "verseCount": 2060,
    "pendingImport": false
  },
  {
    "id": "vamakesvarimata",
    "title": "Vāmakeśvarīmatam (Nityāṣoḍaśikārṇava)",
    "sanskritTitle": "वामकेश्वरीमतम् (नित्याषोडशिकार्णवः)",
    "displaySanskritTitle": "वामकेश्वरीमतम् (नित्याषोडशिकार्णवः)",
    "category": "Tantra",
    "tradition": "Śrī Vidyā Mūla Tantra",
    "author": "Vāmakeśvara Tantra · Commented by Jayaratha",
    "sourceLanguage": "Sanskrit",
    "primaryRealmId": "shakta-tantra",
    "secondaryRealmIds": [
      "sri-vidya"
    ],
    "coverageStatus": "Complete Text",
    "fullTextStatus": "Complete and Source Verified",
    "verseCount": 413,
    "pendingImport": false
  },
  {
    "id": "mahishasuramardini-stotram",
    "title": "Mahiṣāsuramardinī Stotram",
    "sanskritTitle": "महिषासुरमर्दिनी स्तोत्रम् (अयि गिरिनन्दिनि)",
    "displaySanskritTitle": "महिषासुरमर्दिनी स्तोत्रम् (अयि गिरिनन्दिनि)",
    "category": "Stotra",
    "tradition": "Pan-Indian Śākta Devotional",
    "author": "Traditional (Attributed variously to Rāmakṛṣṇa Kavi / Śaṅkara)",
    "sourceLanguage": "Sanskrit",
    "primaryRealmId": "stotra-sadhana",
    "secondaryRealmIds": [
      "devi-puranas"
    ],
    "coverageStatus": "Complete Text",
    "fullTextStatus": "Complete and Source Verified",
    "verseCount": 21,
    "pendingImport": false
  },
  {
    "id": "devyaparadha-kshamapana",
    "title": "Devyaparādha Kṣamāpana Stotram",
    "sanskritTitle": "देव्यपराधक्षमापन स्तोत्रम्",
    "displaySanskritTitle": "देव्यपराधक्षमापन स्तोत्रम्",
    "category": "Stotra",
    "tradition": "Advaita Bhaktimārga",
    "author": "Ādi Śaṅkarācārya",
    "sourceLanguage": "Sanskrit",
    "primaryRealmId": "stotra-sadhana",
    "secondaryRealmIds": [
      "sri-vidya"
    ],
    "coverageStatus": "Complete Text",
    "fullTextStatus": "Complete and Source Verified",
    "verseCount": 12,
    "pendingImport": false
  },
  {
    "id": "devi-suktam-rv",
    "title": "Vāgāmbhṛṇīya Devī Sūktam",
    "sanskritTitle": "वागाम्भृणीय देवी सूक्तम् (ऋग्वेद १०.१२५)",
    "displaySanskritTitle": "वागाम्भृणीय देवी सूक्तम् (ऋग्वेद १०.१२५)",
    "category": "Veda",
    "tradition": "Ṛgveda Śākta Brahmavidyā",
    "author": "Brahmavādinī Ṛṣikā Vāk Āmbhṛṇī",
    "sourceLanguage": "Sanskrit",
    "primaryRealmId": "stotra-sadhana",
    "secondaryRealmIds": [
      "shakta-upanishads",
      "devi-puranas"
    ],
    "coverageStatus": "Complete Text",
    "fullTextStatus": "Complete and Source Verified",
    "verseCount": 8,
    "pendingImport": false
  },
  {
    "id": "ratri-suktam-rv",
    "title": "Rātri Sūktam",
    "sanskritTitle": "रात्रि सूक्तम् (ऋग्वेद १०.१२७)",
    "displaySanskritTitle": "रात्रि सूक्तम् (ऋग्वेद १०.१२७)",
    "category": "Veda",
    "tradition": "Ṛgveda & Saptaśatī Tradition",
    "author": "Ṛṣi Kuśika / Rātri Bhāradvājī",
    "sourceLanguage": "Sanskrit",
    "primaryRealmId": "stotra-sadhana",
    "secondaryRealmIds": [
      "kali-kula",
      "devi-puranas"
    ],
    "coverageStatus": "Complete Text",
    "fullTextStatus": "Complete and Source Verified",
    "verseCount": 8,
    "pendingImport": false
  },
  {
    "id": "bahvrica-upanishad",
    "title": "Bahvṛcopaniṣad",
    "sanskritTitle": "बह्वृचोपनिषद् (ऋग्वेदीय शाक्तोपनिषद्)",
    "displaySanskritTitle": "बह्वृचोपनिषद् (ऋग्वेदीय शाक्तोपनिषद्)",
    "category": "Upanishad",
    "tradition": "Ṛgveda Śākta Brahmavidyā",
    "author": "Ṛgveda Tradition",
    "sourceLanguage": "Sanskrit",
    "primaryRealmId": "shakta-upanishads",
    "secondaryRealmIds": [
      "sri-vidya"
    ],
    "coverageStatus": "Complete Text",
    "fullTextStatus": "Complete and Source Verified",
    "verseCount": 5,
    "pendingImport": false
  },
  {
    "id": "bhavanopanishad",
    "title": "Bhāvanopaniṣad",
    "sanskritTitle": "भावोपनिषद् (श्रीचक्र-अन्तर्यागः)",
    "displaySanskritTitle": "भावोपनिषद् (श्रीचक्र-अन्तर्यागः)",
    "category": "Upanishad",
    "tradition": "Śrī Vidyā & Atharvaveda Upaniṣad",
    "author": "Atharvaveda · Commented by Bhāskararāya",
    "sourceLanguage": "Sanskrit",
    "primaryRealmId": "shakta-upanishads",
    "secondaryRealmIds": [
      "sri-vidya",
      "shakta-tantra"
    ],
    "coverageStatus": "Complete Text",
    "fullTextStatus": "Complete and Source Verified",
    "verseCount": 11,
    "pendingImport": false
  },
  {
    "id": "bhavani-ashtakam",
    "title": "Śrī Bhavānī Aṣṭakam",
    "sanskritTitle": "श्रीभवान्यष्टकम् (गतिस्त्वं गतिस्त्वं त्वमेका भवानि)",
    "displaySanskritTitle": "श्रीभवान्यष्टकम् (गतिस्त्वं गतिस्त्वं त्वमेका भवानि)",
    "category": "Stotra",
    "tradition": "Advaita Bhaktimārga · Śākta Stotra",
    "author": "Ādi Śaṅkarācārya",
    "sourceLanguage": "Sanskrit",
    "primaryRealmId": "stotra-sadhana",
    "secondaryRealmIds": [
      "sri-vidya"
    ],
    "coverageStatus": "Complete Text",
    "fullTextStatus": "Complete and Source Verified",
    "verseCount": 8,
    "pendingImport": false
  },
  {
    "id": "annapurna-stotram",
    "title": "Śrī Annapūrṇā Stotram",
    "sanskritTitle": "श्रीअन्नपूर्णास्तोत्रम् (नित्यानन्दकरी वराभयकरी)",
    "displaySanskritTitle": "श्रीअन्नपूर्णास्तोत्रम् (नित्यानन्दकरी वराभयकरी)",
    "category": "Stotra",
    "tradition": "Kāśī Śākta-Śaiva · Advaita Bhaktimārga",
    "author": "Ādi Śaṅkarācārya",
    "sourceLanguage": "Sanskrit",
    "primaryRealmId": "sri-vidya",
    "secondaryRealmIds": [
      "stotra-sadhana"
    ],
    "coverageStatus": "Complete Text",
    "fullTextStatus": "Complete and Source Verified",
    "verseCount": 12,
    "pendingImport": false
  },
  {
    "id": "kalika-ashtakam",
    "title": "Śrī Kālikāṣṭakam",
    "sanskritTitle": "श्रीकालिकाष्टकम् (गलद्रक्तमुण्डावलीकण्ठमाला)",
    "displaySanskritTitle": "श्रीकालिकाष्टकम् (गलद्रक्तमुण्डावलीकण्ठमाला)",
    "category": "Stotra",
    "tradition": "Kālī Kula & Advaita Śākta",
    "author": "Attributed to Ādi Śaṅkarācārya",
    "sourceLanguage": "Sanskrit",
    "primaryRealmId": "kali-kula",
    "secondaryRealmIds": [
      "stotra-sadhana"
    ],
    "coverageStatus": "Complete Text",
    "fullTextStatus": "Complete and Source Verified",
    "verseCount": 8,
    "pendingImport": false
  },
  {
    "id": "lalita-pancharatnam",
    "title": "Śrī Lalitā Pañcaratnam",
    "sanskritTitle": "श्रीललितापञ्चरत्नम् (प्रातः स्मरामि ललितावदनारविन्दम्)",
    "displaySanskritTitle": "श्रीललितापञ्चरत्नम् (प्रातः स्मरामि ललितावदनारविन्दम्)",
    "category": "Stotra",
    "tradition": "Śrī Vidyā · Advaita Bhaktimārga",
    "author": "Ādi Śaṅkarācārya",
    "sourceLanguage": "Sanskrit",
    "primaryRealmId": "sri-vidya",
    "secondaryRealmIds": [
      "stotra-sadhana"
    ],
    "coverageStatus": "Complete Text",
    "fullTextStatus": "Complete and Source Verified",
    "verseCount": 6,
    "pendingImport": false
  },
  {
    "id": "durga-suktam",
    "title": "Śrī Durgā Sūktam",
    "sanskritTitle": "श्रीदुर्गासूक्तम् (तैत्तिरीयारण्यकम् १०.२)",
    "displaySanskritTitle": "श्रीदुर्गासूक्तम् (तैत्तिरीयारण्यकम् १०.२)",
    "category": "Veda",
    "tradition": "Kṛṣṇa Yajurveda · Mahānārāyaṇa Upaniṣad",
    "author": "Kṛṣṇa Yajurveda · Taittirīya Śākhā",
    "sourceLanguage": "Sanskrit",
    "primaryRealmId": "shakta-upanishads",
    "secondaryRealmIds": [
      "devi-puranas",
      "stotra-sadhana"
    ],
    "coverageStatus": "Complete Text",
    "fullTextStatus": "Complete and Source Verified",
    "verseCount": 8,
    "pendingImport": false
  },
  {
    "id": "medha-suktam",
    "title": "Śrī Medhā Sūktam",
    "sanskritTitle": "श्रीमेधासूक्तम् (तैत्तिरीयारण्यकम् १०.४०–४२)",
    "displaySanskritTitle": "श्रीमेधासूक्तम् (तैत्तिरीयारण्यकम् १०.४०–४२)",
    "category": "Veda",
    "tradition": "Kṛṣṇa Yajurveda · Mahānārāyaṇa Upaniṣad",
    "author": "Kṛṣṇa Yajurveda · Taittirīya Śākhā",
    "sourceLanguage": "Sanskrit",
    "primaryRealmId": "shakta-upanishads",
    "secondaryRealmIds": [
      "stotra-sadhana"
    ],
    "coverageStatus": "Complete Text",
    "fullTextStatus": "Complete and Source Verified",
    "verseCount": 6,
    "pendingImport": false
  },
  {
    "id": "mahalakshmi-ashtakam",
    "title": "Śrī Mahālakṣmī Aṣṭakam",
    "sanskritTitle": "श्रीमहालक्ष्म्यष्टकम् (नमस्तेऽस्तु महामाये)",
    "displaySanskritTitle": "श्रीमहालक्ष्म्यष्टकम् (नमस्तेऽस्तु महामाये)",
    "category": "Purana",
    "tradition": "Padma Purāṇa · Śākta-Vaiṣṇava Stotra",
    "author": "Indra-kṛta · Padma Purāṇa Tradition",
    "sourceLanguage": "Sanskrit",
    "primaryRealmId": "devi-puranas",
    "secondaryRealmIds": [
      "stotra-sadhana",
      "sri-vidya"
    ],
    "coverageStatus": "Complete Text",
    "fullTextStatus": "Complete and Source Verified",
    "verseCount": 11,
    "pendingImport": false
  },
  {
    "id": "shraddha-suktam",
    "title": "Śraddhā Sūktam",
    "sanskritTitle": "श्रद्धा सूक्तम् (ऋग्वेद १०.१५१)",
    "displaySanskritTitle": "श्रद्धा सूक्तम् (ऋग्वेद १०.१५१)",
    "category": "Veda",
    "tradition": "Ṛgveda Brahmavidyā · Ṛṣikā Canon",
    "author": "Brahmavādinī Ṛṣikā Śraddhā Kāmāyanī",
    "sourceLanguage": "Sanskrit",
    "primaryRealmId": "stotra-sadhana",
    "secondaryRealmIds": [
      "shakta-upanishads"
    ],
    "coverageStatus": "Complete Text",
    "fullTextStatus": "Complete and Source Verified",
    "verseCount": 5,
    "pendingImport": false
  }
];

export const SHIVA_LIVING_SHLOKAS: LivingShlokaItem[] = [
  {
    "granthaId": "shiva-sutras",
    "granthaTitle": "Śiva Sūtrāṇi",
    "primaryRealmId": "kashmir-shaivism",
    "verseNumber": "1.1",
    "sourceCitation": "Śiva Sūtrāṇi · Unmeṣa 1 (Śāmbhavopāya), Sūtra 1",
    "readableSanskrit": "चैतन्यमात्मा ॥१॥",
    "transliteration": "Caitanyam ātmā",
    "hindi": "शुद्ध, स्वतंत्र चैतन्य ही आत्मा (शिव) है।",
    "english": "Pure, unconstrained consciousness is the Self."
  },
  {
    "granthaId": "svetasvatara-upanishad",
    "granthaTitle": "Śvetāśvatara Upaniṣad",
    "primaryRealmId": "vedic-shaiva",
    "verseNumber": "3.11",
    "sourceCitation": "Śvetāśvatara Upaniṣad · Adhyāya 3, Mantra 11",
    "readableSanskrit": "सर्वाननशिरोग्रीवः सर्वभूतगुहाशयः ।\nसर्वव्यापी स भगवांस्तस्मात्सर्वगतः शिवः ॥ ११ ॥",
    "transliteration": "Sarvānana-śirogrīvaḥ sarvabhūta-guhāśayaḥ | sarvavyāpī sa bhagavāṁs tasmāt sarvagataḥ śivaḥ",
    "hindi": "वही सबके मुख, शिर और ग्रीवा हैं; वे सभी भूतों की हृदय-गुहा में निवास करते हैं। वे भगवान सर्वव्यापी हैं, इसी कारण सर्वत्र विद्यमान परम कल्याणकारी शिव कहलाते हैं।",
    "english": "All faces, heads, and necks are His; He abides inside the secret cave of every being’s heart. Because that Lord pervades all, He is called the omnipresent Śiva."
  },
  {
    "granthaId": "shri-rudram",
    "granthaTitle": "Śrī Rudram (Śatarudrīya)",
    "primaryRealmId": "vedic-shaiva",
    "verseNumber": "Namakam 1",
    "sourceCitation": "Kṛṣṇa Yajurveda · Taittirīya Saṁhitā 4.5.1",
    "readableSanskrit": "ॐ नमो भगवते रुद्राय ॥\nनमस्ते रुद्र मन्यव उतोत इषवे नमः । नमस्ते अस्तु धन्वने बाहुभ्यामुत ते नमः ॥ १ ॥\nया त इषुः शिवतमा शिवं बभूव ते धनुः । शिवा शरव्या या तव तया नो रुद्र मृडय ॥ २ ॥\nया ते रुद्र शिवा तनूरघोराऽपापकाशिनी । तया नस्तनुवा शन्तमया गिरिशन्ताभिचाकशीहि ॥ ३ ॥\nयामिषुं गिरिशन्त हस्ते बिभर्ष्यस्तवे । शिवां गिरित्र तां कुरु मा हिंसीः पुरुषं जगत् ॥ ४ ॥\nशिवेन वचसा त्वा गिरिशाच्छा वदामसि । यथा नः सर्वमिज्जगदयक्ष्मं सुमना असत् ॥ ५ ॥\nअध्यवोचदधिवक्ता प्रथमो दैव्यो भिषक् । अहींश्च सर्वाञ्जम्भयन्त्सर्वाश्च यातुधान्यः ॥ ६ ॥\nअसौ यस्ताम्रो अरुण उत बभ्रुः सुमङ्गलः । ये चेमाँ रुद्रा अभितो दिक्षु श्रिताः सहस्रशोऽवैषां हेड ईमहे ॥ ७ ॥\nअसौ योऽवसर्पति नीलग्रीवो विलोहितः । उतैनं गोपा अदृशन्नदृशन्नुदहार्यः ॥ ८ ॥\nउतैनं विश्वा भूतानि स दृष्टो मृडयाति नः ॥ ९ ॥\nनमो अस्तु नीलग्रीवाय सहस्राक्षाय मीढुषे । अथो ये अस्य सत्वानोऽहं तेभ्योऽकरं नमः ॥ १० ॥\nप्रमुञ्च धन्वनस्त्वमुभयोरार्त्नियोर्ज्याम् । याश्च ते हस्त इषवः परा ता भगवो वप ॥ ११ ॥\nअवतत्य धनुस्त्वं सहस्राक्ष शतेषुधे । निशीर्य शल्यानां मुखा शिवो नः सुमना भव ॥ १२ ॥\nविज्यं धनुः कपर्दिनो विशल्यो बाणवाँ उत । अनेशन्नस्येषव आभुरस्य निषङ्गथिः ॥ १३ ॥\nया ते हेतिर्मीढुष्टम हस्ते बभूव ते धनुः । तयाऽस्मान्विश्वतस्त्वमयक्ष्मया परिभुज ॥ १४ ॥\nनमस्ते अस्त्वायुधायानातताय धृष्णवे । उभाभ्यामुत ते नमो बाहुभ्यां तव धन्वने ॥ १५ ॥\nपरि ते धन्वनो हेतिरस्मान्वृणक्तु विश्वतः । अथो य इषुधिस्तवाऽरे अस्मन्निधेहि तम् ॥ १६ ॥",
    "transliteration": "Oṁ namo bhagavate rudrāya | namaste rudra manyava utota iṣave namaḥ | yā te rudra śivā tanūr aghorā’pāpakāśinī | adhyavocad adhivaktā prathamo daivyo bhiṣak | asau yas tāmro aruṇa uta babhruḥ sumaṅgalaḥ | namo astu nīlagrīvāya sahasrākṣāya mīḍhuṣe | pari te dhanvano hetir asmān vṛṇaktu viśvataḥ",
    "hindi": "प्रथम अनुवाक में रुद्र के तेज, धनुष, बाण और दोनों भुजाओं को नमन कर उनसे अपने सौम्य, अघोर और कल्याणकारी रूप में दृष्टिपात करने की प्रार्थना की जाती है। उन्हें प्रथम दिव्य वैद्य (भिषक्), उषाकालीन ताम्रवर्ण सूर्य तथा नीलग्रीव स्वामी कहकर रोग, भय और बाधाओं से जगत की रक्षा की कामना की जाती है।",
    "english": "Opening with reverence to Rudra’s fiery majesty, bow, arrow, and arms, this first anuvāka invokes His benign, non-terrifying, auspicious form. Honoring Him as the primal divine Healer, the crimson morning sun, and the blue-throated Lord, the hymn prays for His bow to be unstrung and for health and goodwill to fill the whole world."
  },
  {
    "granthaId": "shiva-purana",
    "granthaTitle": "Śiva Purāṇa",
    "primaryRealmId": "shaiva-puranas",
    "verseNumber": "9.30",
    "sourceCitation": "Śiva Purāṇa · Vidyeśvara Saṁhitā, Chapter 9, Shloka 30",
    "readableSanskrit": "सकलं निष्कलं चेति स्वरूपद्वयमस्ति मे । नान्यस्य कस्यचित्तस्मादन्यः सर्वोप्यनीश्वरः ॥३०॥",
    "transliteration": "Sakalaṁ niṣkalaṁ ceti svarūpa-dvayam asti me | nānyasya kasyacit tasmād anyaḥ sarvopy anīśvaraḥ",
    "hindi": "मेरे दो स्वरूप हैं—सकल (साकार, गुणयुक्त) और निष्कल (निराकार, निर्गुण)। मुझसे भिन्न किसी अन्य का ऐसा द्वैत-अतीत पूर्ण स्वरूप नहीं है।",
    "english": "I possess a twofold nature: Sakala (manifest with form and attributes) and Niṣkala (formless and indivisible). No other bears this supreme sovereignty."
  },
  {
    "granthaId": "vijnana-bhairava",
    "granthaTitle": "Vijñāna Bhairava Tantra",
    "primaryRealmId": "kashmir-shaivism",
    "verseNumber": "1",
    "sourceCitation": "Vijñāna Bhairava Tantra · Verse 1 (KSTS VIII / sa.wikisource.org)",
    "readableSanskrit": "श्रुतं देव मया सर्वं रुद्रयामलसम्भवम् ।\nत्रिकभेदमशेषेण सारात्सारविभागशः ॥१॥",
    "transliteration": "Śrutaṁ deva mayā sarvaṁ rudrayāmalasambhavam |\nTrikabhedam aśeṣeṇa sārātsāravibhāgaśaḥ ||",
    "hindi": "श्री देवी बोलीं—हे देव! मैंने रुद्रयामल तंत्र से उत्पन्न त्रिक-दर्शन के समस्त भेदों को सार-तत्त्व सहित पूरी तरह सुन लिया है।",
    "english": "Śrī Devī spoke: O Lord, I have heard all the teachings born of the Rudrayāmala, distinguishing the subtle divisions of Trika essence by essence."
  }
];

export const SHAKTI_LIVING_SHLOKAS: LivingShlokaItem[] = [
  {
    "granthaId": "saundarya-lahari",
    "granthaTitle": "Saundarya Laharī",
    "primaryRealmId": "sri-vidya",
    "verseNumber": "Śloka 1",
    "sourceCitation": "Saundarya Laharī · Verse 1",
    "readableSanskrit": "शिवः शक्त्या युक्तो यदि भवति शक्तः प्रभवितुं\nन चेदेवं देवो न खलु कुशलः स्पन्दितुमपि ।\nअतस्त्वामाराध्यां हरिहरविरिञ्चादिभिरपि\nप्रणन्तुं स्तोतुं वा कथमकृतपुण्यः प्रभवति ॥१॥",
    "transliteration": "Śivaḥ śaktyā yukto yadi bhavati śaktaḥ prabhavituṁ na ced evaṁ devo na khalu kuśalaḥ spanditum api | atas tvām ārādhyāṁ hari-hara-viriñcādibhir api praṇantuṁ stotuṁ vā katham akṛtapuṇyaḥ prabhavati",
    "hindi": "जब शिव शक्ति से युक्त होते हैं तभी सृष्टि रचने में समर्थ होते हैं; शक्ति के बिना तो वे देव किंचिन्मात्र स्पन्दन करने में भी समर्थ नहीं हैं। अतः हरि, हर और ब्रह्मा द्वारा भी आराध्या आपकी वन्दना बिना संचित पुण्य के कोई कैसे कर सकता है?",
    "english": "Only when united with Śakti does Śiva gain the power to manifest the cosmos; without Her, even the Lord cannot stir a ripple. How then can one without ripened grace ever truly bow before or praise You, adored even by Hari, Hara, and Brahmā?"
  },
  {
    "granthaId": "devi-mahatmyam",
    "granthaTitle": "Devī Māhātmyam (Durgā Saptaśatī)",
    "primaryRealmId": "devi-puranas",
    "verseNumber": "5.17–20",
    "sourceCitation": "Devī Māhātmyam 5.17–20",
    "readableSanskrit": "या देवी सर्वभूतेषु चेतनेत्यभिधीयते ।\nनमस्तस्यै नमस्तस्यै नमस्तस्यै नमो नमः ॥१७॥\nया देवी सर्वभूतेषु बुद्धिरूपेण संस्थिता ।\nनमस्तस्यै नमस्तस्यै नमस्तस्यै नमो नमः ॥२०॥",
    "transliteration": "Yā devī sarvabhūteṣu cetanety abhidhīyate... yā devī sarvabhūteṣu buddhirūpeṇa saṁsthitā | namas tasyai namas tasyai namas tasyai namo namaḥ",
    "hindi": "जो देवी समस्त प्राणियों में \"चेतना\" कही जाती हैं, और जो समस्त जीवों में \"बुद्धि\" के रूप में स्थित हैं—उन जगदम्बा को बारंबार नमस्कार है।",
    "english": "To that Goddess known in all beings as living Consciousness (Cetanā), and abiding in all beings in the form of discerning Intelligence (Buddhi)—salutations again and again."
  },
  {
    "granthaId": "devi-upanishad",
    "granthaTitle": "Devī Upaniṣad (Devī Atharvaśīrṣam)",
    "primaryRealmId": "shakta-upanishads",
    "verseNumber": "Mantra 1–2",
    "sourceCitation": "Devī Upaniṣad · Mantras 1–2",
    "readableSanskrit": "ॐ सर्वे वै देवा देवीमुपतस्थुः कासि त्वं महादेवीति ॥१॥\nसाब्रवीत्—अहं ब्रह्मस्वरूपिणी । मत्तः प्रकृतिपुरुषात्मकं जगत् शून्यं चाशून्यं च ॥२॥",
    "transliteration": "Oṁ sarve vai devā devīm upatasthuḥ kāsi tvaṁ mahādevīti | sābravīd ahaṁ brahmasvarūpiṇī | mattaḥ prakṛti-puruṣātmakaṁ jagat śūnyaṁ cāśūnyaṁ ca",
    "hindi": "सभी देवता देवी के पास जाकर पूछने लगे—\"हे महादेवी! आप कौन हैं?\" उन्होंने उत्तर दिया—\"मैं ब्रह्मस्वरूपिणी हूँ। मुझसे ही प्रकृति और पुरुष से युक्त यह सगुण और निर्गुण (शून्य और अशून्य) संपूर्ण जगत प्रकट होता है।\"",
    "english": "All the gods approached the Goddess and asked: “Who are You, O Mahādevī?” She answered: “I am the very essence of Brahman. From Me arise Prakṛti and Puruṣa, the entire universe—both the unmanifest void and all manifest forms.”"
  },
  {
    "granthaId": "devi-suktam-rv",
    "granthaTitle": "Vāgāmbhṛṇīya Devī Sūktam",
    "primaryRealmId": "stotra-sadhana",
    "verseNumber": "Mantra 1",
    "sourceCitation": "Ṛgveda Saṁhitā 10.125.1",
    "readableSanskrit": "अहं रुद्रेभिर्वसुभिश्चराम्यहमादित्यैरुत विश्वदेवैः ।\nअहं मित्रावरुणोभा बिभर्म्यहमिन्द्राग्नी अहमश्विनोभा ॥१॥",
    "transliteration": "Ahaṁ rudrebhir vasubhiś carāmy aham ādityair uta viśvadevaiḥ | ahaṁ mitrāvaruṇobhā bibharmy aham indrāgnī aham aśvinobhā",
    "hindi": "मैं ही ग्यारह रुद्रों और आठ वसुओं के साथ विचरण करती हूँ; मैं ही आदित्यों तथा विश्वेदेवों के रूप में संचरित होती हूँ। मैं ही मित्र और वरुण दोनों को धारण करती हूँ; मैं ही इन्द्र, अग्नि और दोनों अश्विनीकुमारों की आधार-शक्ति हूँ।",
    "english": "I move with the Rudras and the Vasus, with the Ādityas and the Viśvadevas; I uphold both Mitra and Varuṇa, I sustain Indra and Agni, and both the Aśvins."
  },
  {
    "granthaId": "lalita-sahasranama",
    "granthaTitle": "Śrī Lalitā Sahasranāma Stotram",
    "primaryRealmId": "sri-vidya",
    "verseNumber": "Śloka 1",
    "sourceCitation": "Śrī Lalitā Sahasranāma · Verse 1 (Names 1–4)",
    "readableSanskrit": "श्रीमाता श्रीमहाराज्ञी श्रीमत्सिंहासनेश्वरी ।\nचिदग्निकुण्डसम्भुता देवकार्यसमुद्यता ॥१॥",
    "transliteration": "Śrīmātā śrīmahārājñī śrīmat-siṁhāsaneśvarī | cidagni-kuṇḍa-sambhūtā devakārya-samudyatā",
    "hindi": "ॐ श्रीमाता (सबकी आदि जननी), श्रीमहाराज्ञी (समस्त लोकों की अधिष्ठात्री), श्रीमत्सिंहासनेश्वरी, चिदग्नि-कुण्ड (शुद्ध ज्ञान की अग्नि) से प्रकट होने वाली और देवताओं के कल्याण-कार्य में तत्पर ललिताम्बा को नमन।",
    "english": "Śrī Mātā (Supreme Mother), Śrī Mahārājñī (Sovereign Empress), Enthroned Lady, emerging out of the sacrificial fire of pure Consciousness (Cidagni-kuṇḍa), ever attentive to cosmic harmony."
  }
];

export function getPrimaryShivaCatalogByRealm(realmId: ShaivaRealmId): GranthaCatalogEntry[] {
  return SHIVA_CATALOG.filter((g) => g.primaryRealmId === realmId);
}

export function getPrimaryShaktiCatalogByRealm(realmId: ShaktiRealmId): GranthaCatalogEntry[] {
  return SHAKTI_CATALOG.filter((g) => g.primaryRealmId === realmId);
}
