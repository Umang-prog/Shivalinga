import {
  type ArchivePassage,
  type Grantha,
  type ScriptureVerse,
  type ShaivaRealmId,
} from '../types/shiva';
import { ARCHIVE_MANUSCRIPT_DETAILS } from './archiveManuscripts';

/**
 * Lossless migration descriptor mapping the 12 authored Granthas
 * formerly housed inside the Bibliographic Manuscript Archive into
 * the unified Granth Mahakosh.
 *
 * Original Sanskrit/Tamil passages, 112 Padārtha entries, Hindi/English
 * translations, 34 traditional Bhāṣya attributions, 48 chapter entries,
 * 14 commentary refs, and 21 edition refs are pulled directly from
 * ARCHIVE_MANUSCRIPT_DETAILS without regenerating or altering a single word.
 */
interface MigrationBlueprint {
  archiveId: string;
  granthaId: string;
  title: string;
  sanskritTitle: string;
  hindiTitle: string;
  category: Grantha['category'];
  tradition: string;
  realmId: ShaivaRealmId;
  additionalRealmIds?: ShaivaRealmId[];
  era: string;
  author: string;
  summary: string;
  summaryHi: string;
  relatedGranthaIds?: string[];
}

const MIGRATION_BLUEPRINTS: MigrationBlueprint[] = [
  {
    archiveId: 'cat-tl',
    granthaId: 'tantraloka',
    title: 'Tantrāloka',
    sanskritTitle: 'तन्त्रालोकः',
    hindiTitle: 'तन्त्रालोक (आचार्य अभिनवगुप्त)',
    category: 'Tantra',
    tradition: 'Trika / Kashmir Shaivism',
    realmId: 'kashmir-shaivism',
    additionalRealmIds: ['agama-tantra'],
    era: '10th–11th c. CE',
    author: 'Ācārya Abhinavagupta',
    summary: 'Encyclopedic 37-chapter synthesis of non-dual Śaiva philosophy, cosmology, and ritual.',
    summaryHi: '३७ आह्निकों में निबद्ध अद्वैत शैव दर्शन व तंत्र का विश्वकोश।',
    relatedGranthaIds: ['shiva-sutras', 'spanda-karikas', 'pratyabhijnahrdayam', 'ishvara-pratyabhijna', 'sivadristi'],
  },
  {
    archiveId: 'cat-sd',
    granthaId: 'sivadristi',
    title: 'Śivadṛṣṭi',
    sanskritTitle: 'शिवदृष्टिः',
    hindiTitle: 'शिवदृष्टि (आचार्य सोमानन्द)',
    category: 'Sutra',
    tradition: 'Trika / Pratyabhijñā Philosophy',
    realmId: 'kashmir-shaivism',
    era: '9th–10th c. CE',
    author: 'Ācārya Somānanda',
    summary: 'Early philosophical defense of non-dual Śaivism establishing the Pratyabhijñā lineage.',
    summaryHi: 'प्रत्यभिज्ञा संप्रदाय का प्रारंभिक तार्किक आधार ग्रंथ।',
    relatedGranthaIds: ['ishvara-pratyabhijna', 'pratyabhijnahrdayam', 'tantraloka'],
  },
  {
    archiveId: 'cat-sjs',
    granthaId: 'sivajnana-siddhiyar',
    title: 'Śivajñāna Siddhiyār',
    sanskritTitle: 'शिवज्ञान सिद्धियार्',
    hindiTitle: 'शिवज्ञान सिद्धियार् (அருள்நந்தி சிவாசாரியார்)',
    category: 'Sutra',
    tradition: 'Shaiva Siddhanta (Meykaṇḍa Śāstra)',
    realmId: 'shaiva-siddhanta',
    additionalRealmIds: ['tamil-shaiva'],
    era: '13th c. CE',
    author: 'Aruḷnandi Śivācārya',
    summary: 'Expansive Tamil verse exposition of the Śiva Jñāna Bodham.',
    summaryHi: 'शिवज्ञान बोधम् का विस्तृत दार्शनिक भाष्य।',
    relatedGranthaIds: ['shiva-jnana-bodham', 'unmai-vilakkam', 'sivaprakasam'],
  },
  {
    archiveId: 'cat-uv',
    granthaId: 'unmai-vilakkam',
    title: 'Unmai Vilakkam',
    sanskritTitle: 'उण्मै विलक्कम्',
    hindiTitle: 'उण्मै विलक्कम् (मनावाचगम कडन्दार)',
    category: 'Sutra',
    tradition: 'Shaiva Siddhanta (Meykaṇḍa Śāstra)',
    realmId: 'shaiva-siddhanta',
    additionalRealmIds: ['tamil-shaiva'],
    era: '13th c. CE',
    author: 'Manavācagam Kaḍandār',
    summary: 'Clear primer explaining the 36 Tattvas, Naṭarāja symbolism, and Pañcākṣara.',
    summaryHi: '३६ तत्वों और नटराज प्रतीकवाद की सरल व्याख्या।',
    relatedGranthaIds: ['shiva-jnana-bodham', 'sivajnana-siddhiyar', 'tiruvarutpayan'],
  },
  {
    archiveId: 'cat-tvp',
    granthaId: 'tiruvarutpayan',
    title: 'Tiruvarutpayan',
    sanskritTitle: 'तिरुवरुट्पयन्',
    hindiTitle: 'तिरुवरुट्पयन् (उमापति शिवाचार्य)',
    category: 'Sutra',
    tradition: 'Shaiva Siddhanta (Meykaṇḍa Śāstra)',
    realmId: 'shaiva-siddhanta',
    additionalRealmIds: ['tamil-shaiva'],
    era: '14th c. CE',
    author: 'Umāpati Śivācārya',
    summary: 'One hundred concise Tamil couplets examining divine grace (Aruḷ).',
    summaryHi: 'ईश्वरीय अनुग्रह (अरुल्) पर आधारित १०० तमिल सूत्र।',
    relatedGranthaIds: ['sivaprakasam', 'shiva-jnana-bodham', 'unmai-vilakkam'],
  },
  {
    archiveId: 'cat-spr',
    granthaId: 'sivaprakasam',
    title: 'Śivaprakāśam',
    sanskritTitle: 'शिवप्रकाशम्',
    hindiTitle: 'शिवप्रकाशम् (उमापति शिवाचार्य)',
    category: 'Sutra',
    tradition: 'Shaiva Siddhanta (Meykaṇḍa Śāstra)',
    realmId: 'shaiva-siddhanta',
    additionalRealmIds: ['tamil-shaiva'],
    era: '14th c. CE',
    author: 'Umāpati Śivācārya',
    summary: 'Systematic Tamil manual synthesizing Āgamic metaphysics and liberation.',
    summaryHi: 'शैव सिद्धांत के प्रमुख तत्वों का सुव्यवस्थित संग्रह।',
    relatedGranthaIds: ['tiruvarutpayan', 'sivajnana-siddhiyar', 'shiva-jnana-bodham'],
  },
  {
    archiveId: 'cat-lp',
    granthaId: 'linga-purana',
    title: 'Liṅga Purāṇa',
    sanskritTitle: 'लिङ्ग पुराण',
    hindiTitle: 'लिङ्ग महापुराण',
    category: 'Purana',
    tradition: 'Mahāpurāṇa · Śaiva Purāṇa Canon',
    realmId: 'shaiva-puranas',
    additionalRealmIds: ['pashupata'],
    era: 'Classical Canon',
    author: 'Traditional Corpus',
    summary: 'Expounds Liṅga symbolism, Pāśupata yoga, cosmology, and ritual worship.',
    summaryHi: 'शिवलिंग प्रतीकवाद, पाशुपत योग और ब्रह्मांड विज्ञान का पुराण।',
    relatedGranthaIds: ['shiva-purana', 'lingashtakam', 'pashupata-sutra'],
  },
  {
    archiveId: 'cat-skp',
    granthaId: 'skanda-purana',
    title: 'Skanda Purāṇa',
    sanskritTitle: 'स्कन्द पुराण',
    hindiTitle: 'स्कन्द महापुराण',
    category: 'Purana',
    tradition: 'Mahāpurāṇa · Śaiva Purāṇa Canon',
    realmId: 'shaiva-puranas',
    era: 'Classical–Medieval',
    author: 'Traditional Corpus',
    summary: 'Largest Mahāpurāṇa chronicling sacred geography, tīrthas, and Śaiva legends.',
    summaryHi: 'पवित्र तीर्थों, भूगोल और शैव परंपरा का सबसे विशाल पुराण।',
    relatedGranthaIds: ['shiva-purana', 'linga-purana', 'vayu-purana'],
  },
  {
    archiveId: 'cat-vp',
    granthaId: 'vayu-purana',
    title: 'Vāyu Purāṇa',
    sanskritTitle: 'वायु पुराण',
    hindiTitle: 'वायु महापुराण',
    category: 'Purana',
    tradition: 'Mahāpurāṇa · Early Classical Canon',
    realmId: 'shaiva-puranas',
    additionalRealmIds: ['pashupata'],
    era: 'Early Classical',
    author: 'Traditional Corpus',
    summary: 'Early Purāṇa detailing cosmic ages, royal genealogies, and early Pāśupata lore.',
    summaryHi: 'प्राचीन सृष्टि-चक्र और प्रारंभिक पाशुपत इतिहास का स्रोत।',
    relatedGranthaIds: ['pashupata-sutra', 'linga-purana', 'shiva-purana'],
  },
  {
    archiveId: 'cat-kp',
    granthaId: 'kurma-purana',
    title: 'Kūrma Purāṇa',
    sanskritTitle: 'कूर्म पुराण',
    hindiTitle: 'कूर्म महापुराण (ईश्वर गीता सहित)',
    category: 'Purana',
    tradition: 'Mahāpurāṇa · Īśvara Gītā Canon',
    realmId: 'shaiva-puranas',
    era: 'Classical Canon',
    author: 'Traditional Corpus',
    summary: 'Houses the celebrated Īśvara Gītā teaching non-dual Śaiva yoga and devotion.',
    summaryHi: 'जिसमें प्रसिद्ध ईश्वर गीता और अद्वैत शैव योग का उपदेश समाहित है।',
    relatedGranthaIds: ['svetasvatara-upanishad', 'shiva-purana', 'linga-purana'],
  },
  {
    archiveId: 'cat-kam',
    granthaId: 'kamika-agama',
    title: 'Kāmika Āgama',
    sanskritTitle: 'कामिकागमः',
    hindiTitle: 'कामिकागम (प्रथम मूल शैव आगम)',
    category: 'Agama',
    tradition: '28 Śaiva Siddhānta Āgamas',
    realmId: 'agama-tantra',
    additionalRealmIds: ['shaiva-siddhanta'],
    era: 'Early Medieval',
    author: '28 Śaiva Āgamas',
    summary: 'Primary Siddhānta Āgama governing temple architecture, Liṅga geometry, and rites.',
    summaryHi: 'मंदिर वास्तु, शिवलिंग ज्यामिति और अर्चन विधान का प्रथम आगम।',
    relatedGranthaIds: ['kirana-agama', 'nihsvasa-tattva-samhita', 'shiva-jnana-bodham'],
  },
  {
    archiveId: 'cat-nih',
    granthaId: 'nihsvasa-tattva-samhita',
    title: 'Niḥśvāsa Tattva Saṁhitā',
    sanskritTitle: 'निःश्वास तत्व संहिता',
    hindiTitle: 'निःश्वास तत्व संहिता (प्राचीनतम शैव तंत्र)',
    category: 'Agama',
    tradition: 'Early Mantramārga / Śaiva Tantra',
    realmId: 'agama-tantra',
    era: 'c. 5th–7th c. CE',
    author: 'Earliest Extant Śaiva Tantra',
    summary: 'Earliest surviving Śaiva tantric treatise, preserved in a unique 9th-century Nepalese palm-leaf codex (NAK 1-277).',
    summaryHi: 'शैव तंत्र के प्राचीनतम सुरक्षित ताड़पत्र ग्रंथों में प्रमुख (मूल ग्रंथ पाठ अभी डिजिटलीकृत नहीं है)।',
    relatedGranthaIds: ['kirana-agama', 'kamika-agama'],
  },
];

export const LEGACY_ARCHIVE_TO_GRANTHA_ID: Record<string, string> = Object.fromEntries(
  MIGRATION_BLUEPRINTS.map((bp) => [bp.archiveId, bp.granthaId])
);

function mapPassageToVerse(passage: ArchivePassage): ScriptureVerse {
  return {
    id: passage.id,
    number: passage.ref,
    chapter: passage.chapterTitle,
    sourceCitation: passage.sourceCitation,
    sanskrit: passage.originalText,
    transliteration: passage.transliteration,
    hindi: passage.hindi,
    english: passage.english,
    wordMeanings: passage.wordMeanings,
    commentaryHi: passage.explanationHi,
    commentaryEn: passage.explanationEn,
    bhashyaTitle: passage.bhashyaTitle,
    bhashyaAuthor: passage.bhashyaAuthor,
    bhashyaEra: passage.bhashyaEra,
    bhashyaNoteHi: passage.bhashyaNoteHi,
    bhashyaNoteEn: passage.bhashyaNoteEn,
    practiceNote: '',
  };
}

function mapCoverageStatus(
  status: 'Full Original Text Available' | 'Partial Original Text Available' | 'Bibliographic Information Only'
): Grantha['coverageStatus'] {
  if (status === 'Full Original Text Available') return 'Complete Text';
  if (status === 'Bibliographic Information Only') return 'Bibliographic Information Only';
  return 'Selected Primary Passages';
}

export const MIGRATED_ARCHIVE_GRANTHAS: Grantha[] = MIGRATION_BLUEPRINTS.map((bp) => {
  const detail = ARCHIVE_MANUSCRIPT_DETAILS[bp.archiveId];
  if (!detail) {
    throw new Error(`Missing ARCHIVE_MANUSCRIPT_DETAILS entry for migrated Grantha ${bp.archiveId}`);
  }
  return {
    id: bp.granthaId,
    title: bp.title,
    sanskritTitle: bp.sanskritTitle,
    hindiTitle: bp.hindiTitle,
    category: bp.category,
    tradition: bp.tradition,
    realmId: bp.realmId,
    additionalRealmIds: bp.additionalRealmIds,
    sourceLanguage: detail.sourceLanguage,
    coverageStatus: mapCoverageStatus(detail.digitizationStatus),
    coverageNote: detail.statusNote,
    extentNote: detail.extentNote,
    hindiTranslationAvailable: detail.hindiTranslationAvailable,
    philosophicalOverviewEn: detail.philosophicalOverviewEn,
    philosophicalOverviewHi: detail.philosophicalOverviewHi,
    chapterStructure: detail.chapters,
    commentaryRefs: detail.commentaries,
    editionRefs: detail.editions,
    relatedWorkTitles: detail.relatedWorks,
    relatedGranthaIds: bp.relatedGranthaIds,
    migratedFromArchiveId: bp.archiveId,
    era: bp.era,
    author: bp.author,
    summary: bp.summary,
    summaryHi: bp.summaryHi,
    verses: detail.passages.map(mapPassageToVerse),
  };
});
