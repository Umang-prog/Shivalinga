import { type Grantha, type ScriptureVerse, type ShaivaRealmId } from '../types/shiva';
import {
  VERIFIED_ADDITIONAL_VERSES,
  VERIFIED_NEW_GRANTHAS,
} from './additionalMoolGranthas';
import {
  EXPANDED_SHIVA_SUTRAS,
  EXPANDED_SPANDA_KARIKAS,
  VERIFIED_BHASHYA_BY_ID,
} from './bhashyaEnrichment';
import {
  VBT_BHASHYA_BY_ID,
  VERIFIED_PADARTHA_BY_ID,
} from './padarthaEnrichment';
import { TRADITION_PRIMARY_TEXTS } from './traditionPrimaryTexts';
import { MIGRATED_ARCHIVE_GRANTHAS } from './migratedArchiveGranthas';
import { BATCH_1_SEQUENTIAL_VERSES } from './batch1VerifiedExpansions';
import { BATCH_2_SEQUENTIAL_VERSES } from './batch2VerifiedExpansions';
import { BATCH_3_VERIFIED_EXPANSIONS } from './batch3VerifiedExpansions';
import {
  BATCH_4_AUTHENTIC_VERSES,
  VERSE_PADARTHA_BHASHYA_PATCHES,
} from './batch4AuthenticEnrichment';
import { BATCH_5_AUTHENTIC_VERSES } from './batch5AuthenticVerses';
import {
  BATCH_5_PADARTHA_BHASHYA_PATCHES,
  type ExtendedPadarthaBhashyaPatch,
} from './batch5PadarthaBhashyaPatches';
import {
  BATCH_6_AUTHENTIC_VERSES,
  BATCH_6_PADARTHA_BHASHYA_PATCHES,
} from './batch6DeepScholarlyEnrichment';
import { SHIVA_SUTRAS_COMPLETE_3_28_TO_45 } from './shivaSutrasComplete';
import { SPANDA_KARIKAS_COMPLETE_REMAINING } from './spandaKarikasComplete';
import { SIDDHA_SIDDHANTA_NEW } from './siddhaSiddhantaComplete';
import { KAMIKA_PATALA_1_FULL } from './kamikaPatala1';
import { KAMIKA_PATALA_2A } from './kamikaPatala2a';
import { KAMIKA_PATALA_2B } from './kamikaPatala2b';
import { KAMIKA_PATALA_2C } from './kamikaPatala2c';
import { KAMIKA_PATALA_3A } from './kamikaPatala3a';
import { KAMIKA_PATALA_3B } from './kamikaPatala3b';
import { KAMIKA_PATALA_4A } from './kamikaPatala4a';
import { KAMIKA_PATALA_4B } from './kamikaPatala4b';
import { KAMIKA_PATALA_4C } from './kamikaPatala4c';
import { KAMIKA_PATALA_4D } from './kamikaPatala4d';
import { KAMIKA_PATALA_4E } from './kamikaPatala4e';
import { KAMIKA_PATALA_4F } from './kamikaPatala4f';
import { KAMIKA_PATALA_4G } from './kamikaPatala4g';
import { KAMIKA_PATALA_4H } from './kamikaPatala4h';
import { KAMIKA_PATALA_5 } from './kamikaPatala5';
import { KAMIKA_PATALA_6 } from './kamikaPatala6';
import { KAMIKA_PATALA_7 } from './kamikaPatala7';
import { KAMIKA_PATALA_8A } from './kamikaPatala8a';
import { KAMIKA_PATALA_8B } from './kamikaPatala8b';
import { KAMIKA_PATALA_9_10 } from './kamikaPatala9_10';
import { KAMIKA_PATALA_11 } from './kamikaPatala11';
import { KAMIKA_PATALA_12_13 } from './kamikaPatala12_13';
import { KAMIKA_PATALA_14 } from './kamikaPatala14';
import { KAMIKA_PATALA_15 } from './kamikaPatala15';
import { KAMIKA_PATALA_16 } from './kamikaPatala16';
import { KAMIKA_PATALA_17A } from './kamikaPatala17a';
import { KAMIKA_PATALA_17B } from './kamikaPatala17b';
import { KAMIKA_PATALA_18 } from './kamikaPatala18';
import { KAMIKA_PATALA_19 } from './kamikaPatala19';
import { KAMIKA_PATALA_20_22 } from './kamikaPatala20_22';
import { KAMIKA_PATALA_23_26 } from './kamikaPatala23_26';
import { KAMIKA_PATALA_27_30 } from './kamikaPatala27_30';
import { KAMIKA_PATALA_31A } from './kamikaPatala31a';
import { KAMIKA_PATALA_31B } from './kamikaPatala31b';
import { KAMIKA_PATALA_32A } from './kamikaPatala32a';
import { KAMIKA_PATALA_32B } from './kamikaPatala32b';
import { KAMIKA_PATALA_33_34 } from './kamikaPatala33_34';
import { KAMIKA_PATALA_35A } from './kamikaPatala35a';
import { KAMIKA_PATALA_35B } from './kamikaPatala35b';
import { KAMIKA_PATALA_35C } from './kamikaPatala35c';
import { KAMIKA_PATALA_36_37 } from './kamikaPatala36_37';
import { KAMIKA_PATALA_38_39 } from './kamikaPatala38_39';
import { KAMIKA_PATALA_40_42 } from './kamikaPatala40_42';
import { KAMIKA_PATALA_43_44 } from './kamikaPatala43_44';
import { KAMIKA_PATALA_45_47 } from './kamikaPatala45_47';
import { KAMIKA_PATALA_48A } from './kamikaPatala48a';
import { KAMIKA_PATALA_48B } from './kamikaPatala48b';
import { KAMIKA_PATALA_49A } from './kamikaPatala49a';
import { KAMIKA_PATALA_49B } from './kamikaPatala49b';
import { KAMIKA_PATALA_50A } from './kamikaPatala50a';
import { KAMIKA_PATALA_50B } from './kamikaPatala50b';
import { KAMIKA_PATALA_51 } from './kamikaPatala51';
import { KAMIKA_PATALA_52A } from './kamikaPatala52a';
import { KAMIKA_PATALA_52B } from './kamikaPatala52b';
import { KAMIKA_PATALA_53 } from './kamikaPatala53';
import { KAMIKA_PATALA_54 } from './kamikaPatala54';
import { KAMIKA_PATALA_55A } from './kamikaPatala55a';
import { KAMIKA_PATALA_55B } from './kamikaPatala55b';
import { KAMIKA_PATALA_55C } from './kamikaPatala55c';
import { KAMIKA_PATALA_56_59 } from './kamikaPatala56_59';
import { KAMIKA_PATALA_60A } from './kamikaPatala60a';
import { KAMIKA_PATALA_60B } from './kamikaPatala60b';
import { KAMIKA_PATALA_60C } from './kamikaPatala60c';
import { KAMIKA_PATALA_61_62 } from './kamikaPatala61_62';
import { KAMIKA_PATALA_63 } from './kamikaPatala63';
import { KAMIKA_PATALA_64A } from './kamikaPatala64a';
import { KAMIKA_PATALA_64B } from './kamikaPatala64b';
import { KAMIKA_PATALA_64C } from './kamikaPatala64c';
import { KAMIKA_PATALA_65A } from './kamikaPatala65a';
import { KAMIKA_PATALA_65B } from './kamikaPatala65b';
import { KAMIKA_PATALA_65C } from './kamikaPatala65c';
import { KAMIKA_PATALA_66 } from './kamikaPatala66';
import { KAMIKA_PATALA_67 } from './kamikaPatala67';
import { KAMIKA_PATALA_68A } from './kamikaPatala68a';
import { KAMIKA_PATALA_68B } from './kamikaPatala68b';
import { KAMIKA_PATALA_69_70 } from './kamikaPatala69_70';
import { KAMIKA_PATALA_71A } from './kamikaPatala71a';
import { KAMIKA_PATALA_71B } from './kamikaPatala71b';
import { KAMIKA_PATALA_72_73 } from './kamikaPatala72_73';
import { KAMIKA_PATALA_74 } from './kamikaPatala74';
import { KAMIKA_PATALA_75A } from './kamikaPatala75a';
import { KAMIKA_PATALA_75B } from './kamikaPatala75b';
import { KAMIKA_UTTARA_PATALA_1 } from './kamikaUttaraPatala1';
import { KAMIKA_UTTARA_PATALA_2_3 } from './kamikaUttaraPatala2_3';
import { KAMIKA_UTTARA_PATALA_4A } from './kamikaUttaraPatala4a';
import { KAMIKA_UTTARA_PATALA_4B } from './kamikaUttaraPatala4b';
import { KAMIKA_UTTARA_PATALA_5 } from './kamikaUttaraPatala5';
import { KAMIKA_UTTARA_PATALA_6A } from './kamikaUttaraPatala6a';
import { KAMIKA_UTTARA_PATALA_6B } from './kamikaUttaraPatala6b';
import { KAMIKA_UTTARA_PATALA_7_12 } from './kamikaUttaraPatala7_12';
import { KAMIKA_UTTARA_PATALA_13_17 } from './kamikaUttaraPatala13_17';
import { KAMIKA_UTTARA_PATALA_18_21 } from './kamikaUttaraPatala18_21';
import { KAMIKA_UTTARA_PATALA_22_23 } from './kamikaUttaraPatala22_23';
import { KAMIKA_UTTARA_PATALA_24_25 } from './kamikaUttaraPatala24_25';
import { KAMIKA_UTTARA_PATALA_26_28 } from './kamikaUttaraPatala26_28';
import { KAMIKA_UTTARA_PATALA_29 } from './kamikaUttaraPatala29';
import { KAMIKA_UTTARA_PATALA_30A } from './kamikaUttaraPatala30a';
import { KAMIKA_UTTARA_PATALA_30B } from './kamikaUttaraPatala30b';
import { KAMIKA_UTTARA_PATALA_30C } from './kamikaUttaraPatala30c';
import { KAMIKA_UTTARA_PATALA_31_32 } from './kamikaUttaraPatala31_32';
import { KAMIKA_UTTARA_PATALA_33_35 } from './kamikaUttaraPatala33_35';
import { KAMIKA_UTTARA_PATALA_36_37 } from './kamikaUttaraPatala36_37';
import { KAMIKA_UTTARA_PATALA_38_43 } from './kamikaUttaraPatala38_43';
import { KAMIKA_UTTARA_PATALA_44_45 } from './kamikaUttaraPatala44_45';
import { KAMIKA_UTTARA_PATALA_46_49 } from './kamikaUttaraPatala46_49';
import { KAMIKA_UTTARA_PATALA_50_53 } from './kamikaUttaraPatala50_53';
import { KAMIKA_UTTARA_PATALA_54_60 } from './kamikaUttaraPatala54_60';
import { KAMIKA_UTTARA_PATALA_61_64 } from './kamikaUttaraPatala61_64';
import { KAMIKA_UTTARA_PATALA_65_66 } from './kamikaUttaraPatala65_66';
import { KAMIKA_UTTARA_PATALA_67_70 } from './kamikaUttaraPatala67_70';
import { KAMIKA_UTTARA_PATALA_71_73 } from './kamikaUttaraPatala71_73';
import { KAMIKA_UTTARA_PATALA_74_76 } from './kamikaUttaraPatala74_76';
import { KAMIKA_UTTARA_PATALA_77_80 } from './kamikaUttaraPatala77_80';
import { KAMIKA_UTTARA_PATALA_81_98 } from './kamikaUttaraPatala81_98';
import { TANTRALOKA_AHNIKA_1A } from './tantralokaAhnika1a';
import { TANTRALOKA_AHNIKA_1B } from './tantralokaAhnika1b';
import { TANTRALOKA_AHNIKA_2 } from './tantralokaAhnika2';
import { TANTRALOKA_AHNIKA_3A } from './tantralokaAhnika3a';
import { TANTRALOKA_AHNIKA_3B } from './tantralokaAhnika3b';
import { TANTRALOKA_AHNIKA_4A } from './tantralokaAhnika4a';
import { TANTRALOKA_AHNIKA_4B } from './tantralokaAhnika4b';
import { TANTRALOKA_AHNIKA_5A } from './tantralokaAhnika5a';
import { TANTRALOKA_AHNIKA_5B } from './tantralokaAhnika5b';
import { TANTRALOKA_AHNIKA_6A } from './tantralokaAhnika6a';
import { TANTRALOKA_AHNIKA_6B } from './tantralokaAhnika6b';
import { TANTRALOKA_AHNIKA_6C } from './tantralokaAhnika6c';
import { TANTRALOKA_AHNIKA_7 } from './tantralokaAhnika7';
import { TANTRALOKA_AHNIKA_8A } from './tantralokaAhnika8a';
import { TANTRALOKA_AHNIKA_8B } from './tantralokaAhnika8b';
import { TANTRALOKA_AHNIKA_9A } from './tantralokaAhnika9a';
import { TANTRALOKA_AHNIKA_9B } from './tantralokaAhnika9b';
import { TANTRALOKA_AHNIKA_10A } from './tantralokaAhnika10a';
import { TANTRALOKA_AHNIKA_10B } from './tantralokaAhnika10b';
import { TANTRALOKA_AHNIKA_11A } from './tantralokaAhnika11a';
import { TANTRALOKA_AHNIKA_11B } from './tantralokaAhnika11b';
import { TANTRALOKA_AHNIKA_12 } from './tantralokaAhnika12';
import { TANTRALOKA_AHNIKA_13A } from './tantralokaAhnika13a';
import { TANTRALOKA_AHNIKA_13B } from './tantralokaAhnika13b';
import { TANTRALOKA_AHNIKA_13C } from './tantralokaAhnika13c';
import { TANTRALOKA_AHNIKA_14 } from './tantralokaAhnika14';
import { TANTRALOKA_AHNIKA_15A } from './tantralokaAhnika15a';
import { TANTRALOKA_AHNIKA_15B } from './tantralokaAhnika15b';
import { TANTRALOKA_AHNIKA_15C } from './tantralokaAhnika15c';
import { TANTRALOKA_AHNIKA_16A } from './tantralokaAhnika16a';
import { TANTRALOKA_AHNIKA_16B } from './tantralokaAhnika16b';
import { TANTRALOKA_AHNIKA_17 } from './tantralokaAhnika17';
import { TANTRALOKA_AHNIKA_18_20 } from './tantralokaAhnika18_20';
import { TANTRALOKA_AHNIKA_21_22 } from './tantralokaAhnika21_22';
import { TANTRALOKA_AHNIKA_23 } from './tantralokaAhnika23';
import { TANTRALOKA_AHNIKA_24_26 } from './tantralokaAhnika24_26';
import { TANTRALOKA_AHNIKA_27 } from './tantralokaAhnika27';
import { TANTRALOKA_AHNIKA_28A } from './tantralokaAhnika28a';
import { TANTRALOKA_AHNIKA_28B } from './tantralokaAhnika28b';
import { TANTRALOKA_AHNIKA_29A } from './tantralokaAhnika29a';
import { TANTRALOKA_AHNIKA_29B } from './tantralokaAhnika29b';
import { TANTRALOKA_AHNIKA_30 } from './tantralokaAhnika30';
import { TANTRALOKA_AHNIKA_31 } from './tantralokaAhnika31';
import { TANTRALOKA_AHNIKA_32_33 } from './tantralokaAhnika32_33';
import { TANTRALOKA_AHNIKA_34_37 } from './tantralokaAhnika34_37';
import { SHIVA_PURANA_BATCH_B } from './shivaPuranaBatchB';
import { LINGA_PURANA_BATCH_B } from './lingaPuranaBatchB';
import { SKANDA_PURANA_BATCH_B } from './skandaPuranaBatchB';
import { VAYU_PURANA_BATCH_B } from './vayuPuranaBatchB';
import { KURMA_PURANA_BATCH_B } from './kurmaPuranaBatchB';
import { NIHSVASA_BATCH_C } from './nihsvasaBatchC';
import { SIVADRISTI_EXPANSION } from './sivadristiComplete';
import { GRANTHA_SCHOLARLY_REGISTRY } from './granthaScholarlyRegistry';
import {
  TAMIL_GRANTHA_DISPLAY_META,
  TAMIL_TO_SANSKRIT_BY_VERSE_ID,
  getDisplaySanskritTitle,
  getReadableChapterTitle,
  getReadableVerseText,
  isTranslatedFromTamil,
} from './tamilToSanskritTranslations';

const BASE_GRANTHAS: Grantha[] = [
  {
    id: 'svetasvatara-upanishad',
    title: 'Śvetāśvatara Upaniṣad',
    sanskritTitle: 'श्वेताश्वतर उपनिषद्',
    hindiTitle: 'श्वेताश्वतर उपनिषद् (कृष्ण यजुर्वेद)',
    category: 'Upanishad',
    tradition: 'Vedānta & Primal Shaivism',
    era: 'Classical Upaniṣadic Canon',
    summary: 'One of the principal Upanishads unveiling Rudra-Shiva as the all-pervading inner witness dwelling quietly within the cave of every heart.',
    summaryHi: 'प्रमुख उपनिषदों में श्रेष्ठ, जो रुद्र-शिव को प्रत्येक प्राणी के हृदय-गुहा में निवास करने वाले सर्वव्यापी परमात्मा के रूप में प्रतिष्ठित करता है।',
    verses: [
      {
        id: 'su-3-11',
        number: '3.11',
        sourceCitation: 'Śvetāśvatara Upaniṣad · Adhyāya 3, Mantra 11',
        sanskrit: 'सर्वाननशिरोग्रीवः सर्वभूतगुहाशयः । सर्वव्यापी स भगवांस्तस्मात् सर्वगतः शिवः ॥११॥',
        transliteration: 'Sarvānana-śirogrīvaḥ sarvabhūta-guhāśayaḥ | sarvavyāpī sa bhagavāṁs tasmāt sarvagataḥ śivaḥ',
        hindi: 'वही सबके मुख, शिर और ग्रीवा हैं; वे सभी भूतों की हृदय-गुहा में निवास करते हैं। वे भगवान सर्वव्यापी हैं, इसी से सर्वत्र विद्यमान परम कल्याणकारी शिव कहलाते हैं।',
        english: 'All faces, heads, and necks are His; He abides in the secret cave of every being’s heart. Because that Lord pervades all, He is called the omnipresent Śiva.',
        commentaryHi: 'यहाँ शिव को किसी दूर के लोक का निवासी नहीं, बल्कि स्वयं के हृदय-आकाश और हर चेहरे में चमकते हुए एक ही चैतन्य के रूप में प्रमाणित किया गया है।',
        commentaryEn: 'Rather than locating the Divine in a distant sky, the Upaniṣad reveals Śiva simultaneously as the vast cosmos and the quiet pulse inside one’s own chest.',
        practiceNote: 'Let attention rest softly behind the sternum for five calm breaths, honoring the silent witness within.',
      },
      {
        id: 'su-4-14',
        number: '4.14',
        sourceCitation: 'Śvetāśvatara Upaniṣad · Adhyāya 4, Mantra 14',
        sanskrit: 'सूक्ष्मातिसूक्ष्मं कलिलस्य मध्ये विश्वस्य स्रष्टारमनेकरूपम् । विश्वस्यैकं परिवेष्टितारं ज्ञात्वा शिवं शान्तिमत्यन्तमेति ॥१४॥',
        transliteration: 'Sūkṣmātisūkṣmaṁ kalilasya madhye viśvasya sraṣṭāram anekarūpam | viśvasyaikaṁ pariveṣṭitāraṁ jñātvā śivaṁ śāntim atyantam eti',
        hindi: 'सघन जगत के मध्य सूक्ष्म से भी अतिसूक्ष्म, विश्व के सृष्टा, अनेक रूपधारी और संपूर्ण ब्रह्मांड को व्याप्त करने वाले एकमात्र शिव को जानकर साधक परम शांति को प्राप्त होता है।',
        english: 'Knowing Śiva—subtler than the subtlest amidst creation’s thicket, maker of the universe, manifold in form, the One encompassing all—one attains supreme peace.',
        commentaryHi: 'जब चित्त बाहरी कोलाहल के भीतर छिपे उस सूक्ष्मतम शांत तत्व को पहचान लेता है, तभी अनंत और अविचल शांति (अत्यंतं शान्तिम्) स्वतः प्रकट होती है।',
        commentaryEn: 'Supreme peace is not forced silence; it flowers effortlessly the moment awareness recognizes the subtle single presence holding every changing shape.',
        practiceNote: 'Gaze softly at one dark point in stillness and sense the quiet space surrounding every sound.',
      },
    ],
  },
  {
    id: 'shri-rudram',
    title: 'Śrī Rudram (Śatarudrīya)',
    sanskritTitle: 'श्री रुद्रम् (शतरुद्रीय)',
    hindiTitle: 'श्री रुद्रम् (तैत्तिरीय संहिता)',
    category: 'Veda',
    tradition: 'Vedic Shaivism (Kṛṣṇa Yajurveda)',
    era: 'Taittirīya Saṁhitā 4.5',
    summary: 'The timeless Vedic hymn venerating Rudra-Shiva as present across nature, fire, stillness, mountain, dawn, and living consciousness.',
    summaryHi: 'कृष्ण यजुर्वेद की तैत्तिरीय संहिता का महान स्तोत्र, जहाँ रुद्र-शिव को प्रकृति के प्रत्येक रूप, अग्नि, पवन, पर्वत और जीवन में व्याप्त माना गया है।',
    verses: [
      {
        id: 'rud-1-1',
        number: 'Namakam 1.1',
        sourceCitation: 'Kṛṣṇa Yajurveda · Taittirīya Saṁhitā 4.5.1',
        sanskrit: 'ॐ नमो भगवते रुद्राय । नमस्ते रुद्र मन्यव उतोत इषवे नमः । नमस्ते अस्तु धन्वने बाहुभ्यामुत ते नमः ॥',
        transliteration: 'Om namo bhagavate rudrāya | namaste rudra manyava utota iṣave namaḥ | namaste astu dhanvane bāhubhyām uta te namaḥ',
        hindi: 'भगवान रुद्र को नमन। हे रुद्र! आपके प्रबल तेज को नमन, आपके बाण को नमन, आपके धनुष और आपकी दोनों दिव्य भुजाओं को हमारा बारंबार नमन।',
        english: 'Salutations to Lord Rudra. Reverence to your fiery splendor, your arrow, your bow, and your two mighty arms.',
        commentaryHi: 'रुद्र की प्रचंडता अज्ञान को भस्म करने वाली महाकरुणा है। जैसे अग्नि स्वर्ण को शुद्ध करती है, वैसे ही रुद्र अहंकार को गलाकर साधक को निर्भय बनाते हैं।',
        commentaryEn: 'Rudra’s fierce majesty embodies compassionate grace burning away illusion so fearless awareness shines clear.',
        practiceNote: 'Offer inner reverence to every transformative moment that stripped away falsehood.',
      },
      {
        id: 'rud-8-1',
        number: 'Namakam 8.1',
        sourceCitation: 'Kṛṣṇa Yajurveda · Taittirīya Saṁhitā 4.5.8',
        sanskrit: 'नमः सोमाय च रुद्राय च नमस्ताम्राय चारुणाय च । नमः शङ्कराय च मयस्कराय च नमः शिवाय च शिवतराय च ॥',
        transliteration: 'Namaḥ somāya ca rudrāya ca namas tāmrāya cāruṇāya ca | namaḥ śaṅkarāya ca mayaskarāya ca namaḥ śivāya ca śivatarāya ca',
        hindi: 'सोम सहित शिव को नमन, रुद्र को नमन, ताम्रवर्ण अरुण प्रकाश को नमन, सुखदाता शंकर को नमन, कल्याणकारी शिव और परम कल्याणस्वरूप शिवतर को नमन।',
        english: 'Salutations to the lunar grace and fierce fire, to the crimson dawn, to Śaṅkara source of bliss, to Śiva the auspicious, and to Śivatara auspicious beyond all measure.',
        commentaryHi: 'यहीं वेदों के मध्य प्रथम बार महान पंचाक्षरी मंत्र "नमः शिवाय" प्रकट होता है, जो पाँच महाभूतों (पृथ्वी, जल, अग्नि, वायु, आकाश) को संतुलित कर परम विश्रांति देता है।',
        commentaryEn: 'Inside this sacred eighth anuvāka emerges the timeless five-syllable mantra “Namaḥ Śivāya,” harmonizing the five cosmic elements within the body and mind.',
        practiceNote: 'Chant Na (Earth), Ma (Water), Śi (Fire), Vā (Air), Ya (Ether) with slow, resonant steadiness.',
      },
    ],
  },
  {
    id: 'shiva-purana',
    title: 'Śiva Purāṇa',
    sanskritTitle: 'शिव पुराण (विद्येश्वर संहिता)',
    hindiTitle: 'शिव पुराण (निष्कल एवं सकल तत्व)',
    category: 'Purana',
    tradition: 'Mahāpurāṇa · Jyotirlinga Canon',
    era: 'Classical Purāṇic Corpus',
    summary: 'Authoritative scripture explaining the cosmic origin of the Shivalinga as the infinite pillar of light (Anala-Stambha) uniting formless and manifest divinity.',
    summaryHi: 'शिव महापुराण की विद्येश्वर संहिता, जो अनंत अग्नि-स्तंभ (ज्योतिर्लिंग) के प्राकट्य और शिवलिंग के निष्कल (निराकार) व सकल (साकार) स्वरूप को प्रमाणित करती है।',
    verses: [
      {
        id: 'sp-9-30',
        number: '9.30',
        sourceCitation: 'Śiva Purāṇa · Vidyeśvara Saṁhitā, Chapter 9, Shloka 30',
        sanskrit: 'सकलं निष्कलं चेति स्वरूपद्वयमस्ति मे । नान्यस्य कस्यचित्तस्मादन्यः सर्वोप्यनीश्वरः ॥३०॥',
        transliteration: 'Sakalaṁ niṣkalaṁ ceti svarūpa-dvayam asti me | nānyasya kasyacit tasmād anyaḥ sarvopy anīśvaraḥ',
        hindi: 'मेरे दो स्वरूप हैं—सकल (साकार, गुणयुक्त) और निष्कल (निराकार, निर्गुण)। मुझसे भिन्न किसी अन्य का ऐसा द्वैत-अतीत पूर्ण स्वरूप नहीं है।',
        english: 'I possess a twofold nature: Sakala (manifest with form and attributes) and Niṣkala (formless and indivisible). No other bears this supreme sovereignty.',
        commentaryHi: 'यही श्लोक शिवलिंग की वास्तविक दार्शनिक नींव है। मूर्ति सकल होती है, पर लिंग उस अनंत निराकार ब्रह्म (निष्कल) और उसकी सृजनात्मक अभिव्यक्ति (सकल) का एक साथ बोध कराता है।',
        commentaryEn: 'This verse establishes the exact theology of the Shivalinga: honoring both the transcendent formless Absolute (Niṣkala) and compassionate manifest presence (Sakala).',
        practiceNote: 'Rest your gaze on the dark curved stillness of the Linga, recognizing form melting back into the infinite sky.',
      },
      {
        id: 'sp-9-31',
        number: '9.31',
        sourceCitation: 'Śiva Purāṇa · Vidyeśvara Saṁhitā, Chapter 9, Shloka 31',
        sanskrit: 'पुरस्तात्स्तम्भरूपेण पश्चाद्रूपेण चार्भकौ । ब्रह्मत्वं निष्कलं प्रोक्तमीशत्वं सकलं तथा ॥३१॥',
        transliteration: 'Purastāt stambha-rūpeṇa paścād rūpeṇa cārbhakau | brahmatvaṁ niṣkalaṁ proktam īśatvaṁ sakalaṁ tathā',
        hindi: 'पहले मैं तुम्हारे समक्ष अनंत स्तंभ (ज्योतिर्लिंग) के रूप में प्रकट हुआ और तत्पश्चात साकार रूप में। परम ब्रह्म का स्वरूप निष्कल है और ईश्वर का स्वरूप सकल है।',
        english: 'First I appeared before you as the infinite pillar (Stambha), and thereafter in personal form. The essence of Brahman is Niṣkala, and the state of Īśvara is Sakala.',
        commentaryHi: 'ज्योतिर्लिंग कोई भौतिक प्रस्तर मात्र नहीं, बल्कि उस आदि-अंतहीन प्रकाश-स्तंभ का प्रतीक है जिसके समक्ष ब्रह्मा और विष्णु का भी अहंकार विनम्र हो गया।',
        commentaryEn: 'The endless Pillar of Light dissolves the pride of measurement—reminding the intellect that Truth exceeds every boundary.',
        practiceNote: 'Visualize a slender, silent column of quiet light passing straight up the spine into vast cosmic darkness.',
      },
    ],
  },
  {
    id: 'shiva-sutras',
    title: 'Śiva Sūtrāṇi',
    sanskritTitle: 'शिव सूत्राणि',
    hindiTitle: 'शिव सूत्र (कश्मीर शैव दर्शन)',
    category: 'Sutra',
    tradition: 'Trika / Kashmir Shaivism',
    era: '9th Century CE (Sage Vasugupta)',
    summary: 'Seventy-seven aphorisms revealed on Mahadeva Mountain unveiling pure non-dual consciousness (Caitanya) as the single living ground.',
    summaryHi: 'महादेव पर्वत पर ऋषि वसुगुप्त को प्राप्त ७७ अमूल्य सूत्र, जो अद्वैत शुद्ध चेतना को ही संपूर्ण ब्रह्मांड की आधारशिला घोषित करते हैं।',
    verses: [
      {
        id: 'ss-1-1',
        number: '1.1',
        sourceCitation: 'Śiva Sūtrāṇi · Unmeṣa 1 (Śāmbhavopāya), Sūtra 1',
        sanskrit: 'चैतन्यमात्मा ॥१॥',
        transliteration: 'Caitanyam ātmā',
        hindi: 'शुद्ध, स्वतंत्र चैतन्य ही आत्मा (शिव) है।',
        english: 'Pure, unconstrained consciousness is the Self.',
        commentaryHi: 'यहाँ चैतन्य केवल विचार नहीं, बल्कि वह असीम स्वातंत्र्य शक्ति है जो ज्ञाता, ज्ञान और ज्ञेय तीनों से परे होकर भी तीनों को आलोकित करती है।',
        commentaryEn: 'Caitanya is not mere thinking; it is self-luminous awareness endowed with absolute freedom (svātantrya).',
        practiceNote: 'Notice the quiet awareness that hears both this line and the silence surrounding your thoughts.',
      },
      {
        id: 'ss-1-2',
        number: '1.2',
        sourceCitation: 'Śiva Sūtrāṇi · Unmeṣa 1, Sūtra 2',
        sanskrit: 'ज्ञानं बन्धः ॥२॥',
        transliteration: 'Jñānaṁ bandhaḥ',
        hindi: 'सीमित और द्वैतपूर्ण ज्ञान ही बंधन का मूल है।',
        english: 'Limited, fragmented knowledge is bondage.',
        commentaryHi: 'अहंकार से उपजी यह धारणा कि "मैं इस शरीर तक सीमित हूँ और जगत मुझसे भिन्न है" ही बंधन है। असीम चेतना में लय होते ही वही ज्ञान मुक्ति बन जाता है।',
        commentaryEn: 'Bondage is simply forgotten wholeness—mistaking a finite label for the boundless Self.',
        practiceNote: 'Whenever a rigid thought says “I am only this,” let it soften back into open watching.',
      },
      {
        id: 'ss-1-7',
        number: '1.7',
        sourceCitation: 'Śiva Sūtrāṇi · Unmeṣa 1, Sūtra 7',
        sanskrit: 'जाग्रत्स्वप्नसुषुप्तभेदे तुर्याभोगसम्भवः ॥७॥',
        transliteration: 'Jāgrat-svapna-suṣupta-bhede turyābhoga-sambhavaḥ',
        hindi: 'जाग्रत, स्वप्न और सुषुप्ति के भेदों में भी तुरीय (चौथी) चेतना के आनंद का अखंड अनुभव संभव है।',
        english: 'Even across waking, dreaming, and deep sleep, the savor of the fourth state (Turīya) shines uninterrupted.',
        commentaryHi: 'जिस प्रकार माला का धागा सभी मणियों को पिरोता है, उसी प्रकार शिव-चैतन्य जाग्रत, स्वप्न और गहरी निद्रा—तीनों अवस्थाओं में अखंड विराजमान रहता है।',
        commentaryEn: 'Turīya is the continuous luminous thread supporting every state of waking and rest.',
        practiceNote: 'Watch the quiet stillness right as you wake before reaching for memory or speech.',
      },
      {
        id: 'ss-2-1',
        number: '2.1',
        sourceCitation: 'Śiva Sūtrāṇi · Unmeṣa 2 (Śāktopāya), Sūtra 1',
        sanskrit: 'चित्तं मन्त्रः ॥१॥',
        transliteration: 'Cittaṁ mantraḥ',
        hindi: 'परम तत्व में लीन मन ही वास्तविक मंत्र है।',
        english: 'Mind absorbed wholly in supreme awareness is itself the Mantra.',
        commentaryHi: 'मंत्र केवल उच्चारण नहीं है। जब मन शब्दातीत स्पंद और शिव-भाव में एकरस हो जाए, तब प्रत्येक विचार और श्वास मंत्र बन जाता है।',
        commentaryEn: 'When awareness merges with the pulsing vitality behind sound, consciousness itself becomes living Mantra.',
        practiceNote: 'Listen for the resonant silence trailing immediately after chanting “Om Namaḥ Śivāya.”',
      },
    ],
  },
  {
    id: 'pratyabhijnahrdayam',
    title: 'Pratyabhijñāhṛdayam',
    sanskritTitle: 'प्रत्यभिज्ञा हृदयम्',
    hindiTitle: 'प्रत्यभिज्ञा हृदयम् (आचार्य क्षेमराज)',
    category: 'Sutra',
    tradition: 'Trika / Pratyabhijñā Philosophy',
    era: '11th Century CE (Ācārya Kṣemarāja)',
    summary: 'Twenty luminous aphorisms presenting the essence of Kashmir Shaivism: recognizing one’s own limitless consciousness as the source of the universe.',
    summaryHi: 'आचार्य क्षेमराज द्वारा रचित २० सारगर्भित सूत्र—जिनमें बताया गया है कि अपनी ही परम स्वतंत्र चिति (चेतना) को पहचानना (प्रत्यभिज्ञा) ही परम मोक्ष है।',
    verses: [
      {
        id: 'ph-1',
        number: 'Sūtra 1',
        sourceCitation: 'Pratyabhijñāhṛdayam · Sūtra 1 (Kṣemarāja)',
        sanskrit: 'चितिः स्वतन्त्रा विश्वसिद्धिहेतुः ॥१॥',
        transliteration: 'Citiḥ svatantrā viśva-siddhi-hetuḥ',
        hindi: 'परम स्वतंत्र चिति (शुद्ध चेतना शक्ति) ही संपूर्ण ब्रह्मांड की उत्पत्ति, स्थिति और सिद्धि का एकमात्र कारण है।',
        english: 'Supreme, wholly independent Consciousness (Citi) is the sole cause of the universe’s manifestation.',
        commentaryHi: 'किसी बाहरी सामग्री की आवश्यकता के बिना, जैसे दर्पण में नगर प्रतिबिंबित होता है, वैसे ही परम चिति अपने स्वातंत्र्य से संपूर्ण विश्व को प्रकाशित करती है।',
        commentaryEn: 'No separate external substance creates the world; free consciousness unfolds every form within itself like reflections appearing inside a clear mirror.',
        practiceNote: 'Sense everything currently visible and audible as appearing within one boundless mirror of awareness.',
      },
      {
        id: 'ph-2',
        number: 'Sūtra 2',
        sourceCitation: 'Pratyabhijñāhṛdayam · Sūtra 2 (Kṣemarāja)',
        sanskrit: 'स्वेच्छया स्वभित्तौ विश्वमुन्मीलयति ॥२॥',
        transliteration: 'Svecchayā svabhittau viśvam unmīlayati',
        hindi: 'वह परम चिति अपनी ही इच्छा (स्वेच्छा) से अपनी ही भित्ति (आधार) पर संपूर्ण विश्व को उन्मीलित (प्रकट) करती है।',
        english: 'By Her own free will, She unfolds the entire universe upon Her own canvas.',
        commentaryHi: 'जैसे चित्रकार अपनी कल्पना से चित्रपट पर जगत उकेरता है, वैसे ही शिव-शक्ति अपनी ही चेतना के पटल पर समस्त सृष्टि की दिव्य लीला रचती है।',
        commentaryEn: 'Consciousness is simultaneously the painter, the brush, the canvas, and the living portrait.',
        practiceNote: 'Hold gratitude for the stillness behind your thoughts that effortlessly allows life to unfold.',
      },
      {
        id: 'ph-3',
        number: 'Sūtra 3',
        sourceCitation: 'Pratyabhijñāhṛdayam · Sūtra 3 (Kṣemarāja)',
        sanskrit: 'तन्नानाऽनुरूपग्राह्यग्राहकभेदबृंहितम् ॥३॥',
        transliteration: 'Tan nānānurūpa-grāhya-grāhaka-bheda-bṛṁhitam',
        hindi: 'वही विश्व विविध प्रकार के ग्राह्य (विषय) और ग्राहक (भोक्ता) के भेदों के अनुरूप विस्तृत होकर भासित होता है।',
        english: 'That universe manifests diversely through the apparent division of perceived objects and perceiving subjects.',
        commentaryHi: 'समुद्र में उठती हुई भिन्न-भिन्न लहरों की तरह, एक ही अखंड चिति ज्ञाता और ज्ञेय बनकर अनंत विविधता का सौंदर्य रचती है।',
        commentaryEn: 'Variety does not fracture unity; waves differ in size and rhythm yet never stop being water.',
        practiceNote: 'While looking at any object, pause to feel the single silent space embracing both viewer and viewed.',
      },
      {
        id: 'ph-4',
        number: 'Sūtra 4',
        sourceCitation: 'Pratyabhijñāhṛdayam · Sūtra 4 (Kṣemarāja)',
        sanskrit: 'चितिसंकोचात्मा चेतनोऽपि संकुचितविश्वमयः ॥४॥',
        transliteration: 'Citi-saṅkocātmā cetano’pi saṅkucita-viśvamayaḥ',
        hindi: 'स्वयं को संकुचित कर लेने से वही असीम चेतना जीव के रूप में सीमित विश्वमय प्रतीत होती है।',
        english: 'Even the individual conscious being, when contracted by self-limitation, mirrors the whole universe in miniature.',
        commentaryHi: 'जीव तुच्छ नहीं है—वह संकुचित शिव ही है। जैसे ही सीमित अहंकार की गाँठ ढीली पड़ती है, तुरंत असीम शिवता की प्रत्यभिज्ञा (पहचान) हो जाती है।',
        commentaryEn: 'The finite seeker is Shiva playfully veiled in contraction; softening that veil reveals infinite presence immediately.',
        practiceNote: 'Release tension across the brow and jaw—notice how consciousness naturally widens.',
      },
    ],
  },
  {
    id: 'vijnana-bhairava',
    title: 'Vijñāna Bhairava Tantra',
    sanskritTitle: 'विज्ञान भैरव तंत्र',
    hindiTitle: 'विज्ञान भैरव तंत्र (११२ धारणाएँ)',
    category: 'Tantra',
    tradition: 'Rudrayāmala Tantra',
    era: '8th Century CE',
    summary: 'An intimate dialogue between Bhairava and Bhairavi offering 112 direct experiential gateways into timeless non-dual presence.',
    summaryHi: 'भैरव और भैरवी के मध्य दिव्य संवाद, जिसमें ११२ प्रत्यक्ष ध्यान विधियाँ (युक्तियाँ) श्वास, ध्वनि, मौन और जीवन के हर क्षण को समाधि बनाती हैं।',
    verses: [
      {
        id: 'vb-24',
        number: 'Verse 24',
        sourceCitation: 'Vijñāna Bhairava Tantra · Dhāraṇā 1 (Verse 24)',
        sanskrit: 'ऊर्ध्वे प्राणो ह्यधो जीवो विसर्गात्मा परोच्चरेत् । उत्पत्तिद्वितयस्थाने भरणाद्भरिता स्थितिः ॥२४॥',
        transliteration: 'Ūrdhve prāṇo hy adho jīvo visargātmā paroccaret | utpatti-dvitaya-sthāne bharaṇād bharitā sthitiḥ',
        hindi: 'प्राण ऊपर उठता है और अपान नीचे उतरता है। इन दोनों के दोनों संधि-स्थलों (जहाँ श्वास मुड़ती है) में पूर्ण भाव से ठहरने पर भैरव की परिपूर्ण स्थिति प्रकट होती है।',
        english: 'Prāṇa rises and Apāna descends. By resting completely at the two quiet turning points where breath arises and dissolves, the plenitude of Bhairava fills awareness.',
        commentaryHi: 'श्वास लेने और छोड़ने के बीच का सूक्ष्म विराम समय से परे का शांत द्वार है। बलपूर्वक रोकना नहीं—केवल प्रेमपूर्ण सहजता से उस निःशब्द बिंदु का अनुभव करना है।',
        commentaryEn: 'At the peak of inhalation and base of exhalation sits an unmoving fulcrum—the silent door outside time.',
        practiceNote: 'Follow ten slow breaths and dwell lightly in the stillness just after each exhale.',
      },
      {
        id: 'vb-38',
        number: 'Verse 38',
        sourceCitation: 'Vijñāna Bhairava Tantra · Verse 38 (Nāda Dhāraṇā)',
        sanskrit: 'तन्त्रीवाद्यादिशब्देषु दीर्घेषु क्रमसंस्थितेः । अनन्यचेताः प्रत्यन्ते परव्योमवपुर्भवेत् ॥३८॥',
        transliteration: 'Tantrī-vādyādi-śabdeṣu dīrgheṣu krama-saṁsthiteḥ | ananya-cetāḥ pratyante paravyoma-vapur bhavet',
        hindi: 'वीणा या कांस्य घण्टे की दीर्घ गूंजती हुई ध्वनि पर अनन्य चित्त से टिके रहने पर, ध्वनि के विलीन होने के अंत में साधक परम व्योम (आकाश) स्वरूप हो जाता है।',
        english: 'Merging undivided attention into the long decaying resonance of a string or temple bell, one enters the boundless sky of pure consciousness as the sound fades.',
        commentaryHi: 'मंदिर का घण्टा इसी वैज्ञानिक तांत्रिक विधि के लिए बजता है। जब ध्वनि शांत होकर मौन में विलीन होती है, मन भी उसी अनंत मौन में समा जाता है।',
        commentaryEn: 'Ride the fading bronze tail of the temple bell straight into the vast silence that receives it.',
        practiceNote: 'Strike the Ghanta bell in Sanctum and trace its overtone until only pure silence remains.',
      },
      {
        id: 'vb-116',
        number: 'Verse 116',
        sourceCitation: 'Vijñāna Bhairava Tantra · Yukti 91 (Verse 116)',
        sanskrit: 'यत्र यत्र मनो याति बाह्ये वाभ्यन्तरेऽपि वा । तत्र तत्र शिवावस्था व्यापकत्वात्क्व यास्यति ॥११६॥',
        transliteration: 'Yatra yatra mano yāti bāhye vābhyantare’pi vā | tatra tatra śivāvasthā vyāpakatvāt kva yāsyati',
        hindi: 'मन जहाँ-जहाँ भी जाए—चाहे बाहर की वस्तुओं में अथवा भीतर के विचारों में—वहाँ-वहाँ शिव की ही अवस्था है; क्योंकि शिव सर्वव्यापक हैं, फिर मन और कहाँ जा सकता है?',
        english: 'Wherever the mind wanders—whether outward into sensation or inward into thought—right there abides the state of Shiva. Since He pervades all, where else could it go?',
        commentaryHi: 'ध्यान का अर्थ विचारों से संघर्ष करना नहीं है। जो भी ध्वनि या विचार उपस्थित हो, उसे ही परम शिव की तरंग स्वीकार करते ही तुरंत सहज समाधि प्रकट होती है।',
        commentaryEn: 'Stop fighting distraction: since pure awareness pervades everything, every passing sensation is already home.',
        practiceNote: 'Acknowledge the next wandering thought gently: “This too abides within Shiva.”',
      },
    ],
  },
  {
    id: 'rudrashtakam',
    title: 'Śrī Rudrāṣṭakam',
    sanskritTitle: 'श्री रुद्राष्टकम्',
    hindiTitle: 'श्री रुद्राष्टकम् (गोस्वामी तुलसीदास)',
    category: 'Stotra',
    tradition: 'Rāmacaritamānasa · Uttarakāṇḍa',
    era: '16th Century CE (Verified Canon)',
    summary: 'Eight timeless devotional verses uniting Advaita wisdom with pure surrender to the formless, compassionate Lord Rudra.',
    summaryHi: 'गोस्वामी तुलसीदास द्वारा रचित श्री रामचरितमानस के उत्तरकाण्ड का पावन स्तोत्र, जिसमें अद्वैत दर्शन और अनन्य भक्ति का अनुपम संगम है।',
    verses: [
      {
        id: 'ra-1',
        number: 'Verse 1',
        sourceCitation: 'Śrī Rudrāṣṭakam · Verse 1 (Uttarakāṇḍa)',
        sanskrit: 'नमामीशमीशान निर्वाणरूपं, विभुं व्यापकं ब्रह्म वेदस्वरूपम् । निजं निर्गुणं निर्विकल्पं निरीहं, चिदाकाशमाकाशवासं भजेऽहम् ॥१॥',
        transliteration: 'Namāmīśam īśāna nirvāṇa-rūpaṁ vibhuṁ vyāpakaṁ brahma vedasvarūpam | nijaṁ nirguṇaṁ nirvikalpaṁ nirīhaṁ cidākāśam ākāśavāsaṁ bhaje’ham',
        hindi: 'हे मोक्षस्वरूप, विभु, सर्वव्यापक, ब्रह्म और वेदस्वरूप ईशान! मैं आपको नमन करता हूँ। अपने स्वरूप में स्थित, निर्गुण, निर्विकल्प, निरीह और चिदाकाश-स्वरूप महादेव को मैं भजता हूँ।',
        english: 'I bow to Īśāna, the very form of liberation, all-pervading Brahman, embodiment of the Vedas. Self-established, attributeless, undivided, desireless, sky of pure consciousness—I worship Him.',
        commentaryHi: 'पहले ही श्लोक में निराकार, निर्गुण और चिदाकाश (चेतना के अनंत आकाश) का उद्घोष करके भक्त को सीधे परम अद्वैत स्तर पर स्थापित किया गया है।',
        commentaryEn: 'Opening not with outer ornament but with pure Cidākāśa—the sky of consciousness—this hymn elevates devotion straight into non-dual stillness.',
        practiceNote: 'Chant slowly with closed eyes, sensing your inner awareness as boundless sky.',
      },
      {
        id: 'ra-2',
        number: 'Verse 2',
        sourceCitation: 'Śrī Rudrāṣṭakam · Verse 2',
        sanskrit: 'निराकारमोंकारमूलं तुरीयं, गिरा ज्ञान गोतीतमीशं गिरीशम् । करालं महाकाल कालं कृपालं, गुणागार संसारपारं नतोऽहम् ॥२॥',
        transliteration: 'Nirākāram oṁkāra-mūlaṁ turīyaṁ girā-jñāna-gotītam īśaṁ girīśam | karālaṁ mahākāla-kālaṁ kṛpālaṁ guṇāgāra saṁsāra-pāraṁ nato’ham',
        hindi: 'जो निराकार, ओंकार के मूल, तुरीय, वाणी-ज्ञान-इंद्रियों से परे, कैलासपति, महाकाल के भी काल, परम कृपालु और संसार-सागर से पार करने वाले हैं—उन्हें मैं नमन करता हूँ।',
        english: 'Formless, root of Oṁkāra, fourth state Turīya, beyond speech, intellect, and senses, Lord of the mountain, sovereign even over Great Time, yet infinitely compassionate—to Him I bow.',
        commentaryHi: 'काल (समय) सब को समाप्त करता है, किंतु शिव महाकाल के भी काल हैं—अर्थात् चेतना समय के अधीन नहीं, बल्कि समय चेतना के भीतर घटित होता है।',
        commentaryEn: 'Time devours all forms, yet Śiva is Mahākāla-Kāla—the timeless witness in whom time itself rises and dissolves.',
        practiceNote: 'Release hurry for one breath; feel the timeless calm underneath the ticking clock.',
      },
      {
        id: 'ra-8',
        number: 'Verse 8',
        sourceCitation: 'Śrī Rudrāṣṭakam · Verse 8',
        sanskrit: 'न जानामि योगं जपं नैव पूजां, नतोऽहं सदा सर्वदा शम्भो तुभ्यम् । जरा जन्म दुःखौघ तातप्यमानं, प्रभो पाहि आपन्नमामीश शम्भो ॥८॥',
        transliteration: 'Na jānāmi yogaṁ japaṁ naiva pūjāṁ nato’haṁ sadā sarvadā śambho tubhyam | jarā-janma-duḥkhaugha-tātapyamānaṁ prabho pāhi āpannamām īśa śambho',
        hindi: 'हे शंभो! मैं न योग जानता हूँ, न जप और न ही पूजा; केवल सदा-सर्वदा आपको ही नमन करता हूँ। जन्म, जरा और दुःखों से तप्त मुझ शरणागत की आप रक्षा करें।',
        english: 'I know neither yoga, nor japa, nor ritual worship—only to bow forever to You, O Śambhu. Protect me, distressed amidst birth, aging, and sorrow; I surrender to You.',
        commentaryHi: 'सारे ज्ञान और साधना का अंतिम सार यही विनम्र शरणागति है—जहाँ साधक के भीतर का सारा अभिमान शांत होकर प्रेम में पिघल जाता है।',
        commentaryEn: 'The summit of every method is unadorned humility: letting go of spiritual pride and resting completely in grace.',
        practiceNote: 'End your session with one quiet bow of effortless surrender.',
      },
    ],
  },
  {
    id: 'lingashtakam',
    title: 'Liṅgāṣṭakam',
    sanskritTitle: 'लिङ्गाष्टकम्',
    hindiTitle: 'श्री शिव लिङ्गाष्टकम्',
    category: 'Stotra',
    tradition: 'Classical Shaiva Stotra',
    era: 'Traditional Sanctuary Hymn',
    summary: 'Eight luminous verses contemplating the sacred Sadāśiva-Liṅga revered by gods, sages, and seekers seeking freedom from sorrow.',
    summaryHi: 'आठ पावन श्लोक जिनमें ब्रह्मा, विष्णु और सिद्ध ऋषियों द्वारा पूजित निर्मल सदाशिव लिंग की अनंत महिमा का वर्णन है।',
    verses: [
      {
        id: 'la-1',
        number: 'Verse 1',
        sourceCitation: 'Śrī Liṅgāṣṭakam · Verse 1',
        sanskrit: 'ब्रह्ममुरारिसुरार्चितलिङ्गं निर्मलभासितशोभितलिङ्गम् । जन्मजदुःखविनाशकलिङ्गं तत् प्रणमामि सदाशिवलिङ्गम् ॥१॥',
        transliteration: 'Brahma-murāri-surārcita-liṅgaṁ nirmala-bhāsita-śobhita-liṅgam | janmaja-duḥkha-vināśaka-liṅgaṁ tat praṇamāmi sadāśiva-liṅgam',
        hindi: 'जो ब्रह्मा, विष्णु और देवताओं द्वारा अर्चित है, जो निर्मल आभा से सुशोभित है, और जो जन्म-मरण के दुःखों का नाश करने वाला है—उस सदाशिव लिंग को मैं प्रणाम करता हूँ।',
        english: 'I bow to that Sadāśiva-Liṅga—worshipped by Brahmā, Viṣṇu, and the celestials, radiant with stainless purity, destroyer of the sorrows of repeated birth.',
        commentaryHi: 'यहाँ "निर्मलभासित" अर्थात शुद्ध प्रकाश और निष्कलंक शांति का प्रतीक शिवलिंग है, जिसके ध्यान से संसार के ताप शांत होते हैं।',
        commentaryEn: 'Stainless luminance shines through simplicity: no adornment is required beyond an undivided, pure heart.',
        practiceNote: 'Recall one silent temple moment when stone itself felt alive with stillness.',
      },
      {
        id: 'la-8',
        number: 'Verse 8',
        sourceCitation: 'Śrī Liṅgāṣṭakam · Verse 8',
        sanskrit: 'सुरगुरुसुरवरपूजितलिङ्गं सुरवनपुष्पसदार्चितलिङ्गम् । परात्परं परमात्मकलिङ्गं तत् प्रणमामि सदाशिवलिङ्गम् ॥८॥',
        transliteration: 'Suraguru-suravara-pūjita-liṅgaṁ suravana-puṣpa-sadārcita-liṅgam | parātparaṁ paramātmaka-liṅgaṁ tat praṇamāmi sadāśiva-liṅgam',
        hindi: 'जो देवगुरु और श्रेष्ठ देवों द्वारा पूजित है, दिव्य पुष्पों से सदा अर्चित है, तथा पर से भी परे परम आत्म-स्वरूप है—उस सदाशिव लिंग को मैं प्रणाम करता हूँ।',
        english: 'Worshipped by the preceptor of the gods and crowned with celestial blossoms, transcendent beyond the transcendent, the Supreme Self—I bow to that Sadāśiva-Liṅga.',
        commentaryHi: '"परात्परं परमात्मकलिङ्गम्"—अर्थात् समस्त भौतिक और मानसिक सीमाओं से पार स्वयं की आत्मा का परम दर्पण।',
        commentaryEn: 'Parātparam — beyond every highest concept the mind can construct, shining quietly as one’s own Self.',
        practiceNote: 'Offer one quiet mental lotus of silence at the base of your breath.',
      },
    ],
  },
  {
    id: 'shiva-tandava',
    title: 'Śiva Tāṇḍava Stotram',
    sanskritTitle: 'शिव ताण्डव स्तोत्रम्',
    hindiTitle: 'शिव ताण्डव स्तोत्रम् (रावण विरचित)',
    category: 'Stotra',
    tradition: 'Classical Shaiva Kāvya & Rhythm',
    era: 'Traditional Canon',
    summary: 'Powerful rhythmic hymn celebrating the cosmic dance (Tāṇḍava) of creation, preservation, and dissolution radiating from Lord Shiva.',
    summaryHi: 'रावण द्वारा रचित प्रचंड छंदबद्ध स्तोत्र, जिसमें भगवान शिव के सृजन और प्रलय के ब्रह्मांडीय नृत्य (ताण्डव) एवं डमरू के नाद का भव्य वर्णन है।',
    verses: [
      {
        id: 'st-1',
        number: 'Verse 1',
        sourceCitation: 'Śiva Tāṇḍava Stotram · Verse 1',
        sanskrit: 'जटाटवीगलज्जलप्रवाहपावितस्थले गलेऽवलम्ब्य लम्बितां भुजङ्गतुङ्गमालिकाम् । डमड्डमड्डमड्डमन्निनादवड्डमर्वयं चकार चण्डताण्डवं तनोतु नः शिवः शिवम् ॥१॥',
        transliteration: 'Jaṭāṭavī-galaj-jala-pravāha-pāvita-sthale gale’valambya lambitāṁ bhujaṅga-tuṅga-mālikām | ḍamaḍ-ḍamaḍ-ḍamaḍ-ḍaman-nināda-vaḍ-ḍamarvayaṁ cakāra caṇḍa-tāṇḍavaṁ tanotu naḥ śivaḥ śivam',
        hindi: 'जिनकी जटाओं रूपी सघन वन से प्रवाहित गंगाजल से कंठ-प्रदेश पावन हो रहा है, गले में सर्पों की लंबी माला शोभित है और डमरू के "डमड्डमड्डम" नाद के साथ जो प्रचंड ताण्डव करते हैं—वे शिव हमारा कल्याण करें।',
        english: 'With sacred Ganga flowing through his matted locks, serpent garland draped at his throat, dancing the fierce Tāṇḍava to the thunderous drum-beat of ḍama-ḍama—may that Śiva bestow auspicious grace upon us.',
        commentaryHi: 'डमरू का नाद संपूर्ण भाषा, व्याकरण (माहेश्वर सूत्र) और ब्रह्मांडीय समय-ताल का उद्गम है। इस प्रचंड गति के भीतर भी शिव का चित्त पूर्णतः शांत और निश्चल रहता है।',
        commentaryEn: 'The drum of the Tāṇḍava births cosmic rhythm and the fourteen Māheśvara Sūtras of Sanskrit sound—while Shiva’s center remains utterly unmoved.',
        practiceNote: 'Turn on the gentle Damaru pulse in the Soundscape panel while reciting this verse aloud.',
      },
    ],
  },
  {
    id: 'nirvana-shatkam',
    title: 'Nirvāṇa Ṣaṭkam',
    sanskritTitle: 'निर्वाण षट्कम्',
    hindiTitle: 'निर्वाण षट्कम् (आदि शंकराचार्य)',
    category: 'Stotra',
    tradition: 'Advaita Vedānta',
    era: '8th Century CE (Ādi Śaṅkarācārya)',
    summary: 'Six fearless verses peeling away every transient identity until only pure luminous awareness remains: Cidānandarūpaḥ Śivo’ham.',
    summaryHi: 'आदि शंकराचार्य द्वारा रचित छह कालजयी श्लोक जो देह, मन, इंद्रिय और अहंकार से पार अद्वैत शिव-स्वभाव का उद्घोष करते हैं।',
    verses: [
      {
        id: 'ns-1',
        number: 'Verse 1',
        sourceCitation: 'Nirvāṇa Ṣaṭkam · Verse 1 (Ādi Śaṅkarācārya)',
        sanskrit: 'मनोबुद्ध्यहंकारचित्तानि नाहं न च श्रोत्रजिह्वे न च घ्राणनेत्रे । न च व्योम भूमिर्न तेजो न वायुश्चिदानन्दरूपः शिवोऽहं शिवोऽहम् ॥१॥',
        transliteration: 'Mano-buddhy-ahaṅkāra-cittāni nāhaṁ na ca śrotra-jihve na ca ghrāṇa-netre | na ca vyoma bhūmir na tejo na vāyuś cidānanda-rūpaḥ śivo’haṁ śivo’ham',
        hindi: 'मैं न मन हूँ, न बुद्धि, न अहंकार और न चित्त; न कान, जिह्वा, नासिका या नेत्र हूँ। न आकाश, न पृथ्वी, न अग्नि और न वायु—मैं शुद्ध चेतना और आनंद स्वरूप शिव हूँ।',
        english: 'I am neither mind, intellect, ego, nor memory; not ears, tongue, nose, or eyes. Not ether, earth, fire, or wind—I am pure consciousness and bliss: I am Śiva, I am Śiva.',
        commentaryHi: '"शिवोऽहम्" अहंकार का दावा नहीं, बल्कि अहंकार के पूर्ण विसर्जन के बाद शेष रहने वाला निर्मल सत्य है।',
        commentaryEn: '“Śivo’ham” is never a boast of ego; it is the tranquil remainder once every borrowed mask silently falls away.',
        practiceNote: 'Release identification on each exhale: pure witnessing stillness—Śivo’ham.',
      },
      {
        id: 'ns-6',
        number: 'Verse 6',
        sourceCitation: 'Nirvāṇa Ṣaṭkam · Verse 6',
        sanskrit: 'अहं निर्विकल्पो निराकाररूपो विभुत्वाच्च सर्वत्र सर्वेन्द्रियाणाम् । न चासङ्गत्वं नैव मुक्तिर्न बन्धश्चिदानन्दरूपः शिवोऽहं शिवोऽहम् ॥६॥',
        transliteration: 'Ahaṁ nirvikalpo nirākāra-rūpo vibhutvāc ca sarvatra sarvendriyāṇām | na cāsaṅgatvaṁ naiva muktir na bandhaś cidānanda-rūpaḥ śivo’haṁ śivo’ham',
        hindi: 'मैं निर्विकल्प और निराकार हूँ; सभी इंद्रियों में सर्वव्यापक रूप से स्थित हूँ। मुझमें न आसक्ति है, न बंधन और न मुक्ति—मैं चिदानंद स्वरूप शिव हूँ।',
        english: 'I am undivided and formless, omnipresent within every faculty. Free from attachment, beyond bondage and liberation—I am pure consciousness and bliss, I am Śiva.',
        commentaryHi: 'परम बोध में "मुझे मुक्त होना है" यह अंतिम तनाव भी शांत हो जाता है, क्योंकि आत्मा सदा से ही नित्य शुद्ध, बुद्ध और मुक्त है।',
        commentaryEn: 'In silent realization even the anxious effort to become free melts away—awareness was never bound.',
        practiceNote: 'Rest quietly for one minute needing nothing to change.',
      },
    ],
  },
];

function verseSortKey(id: string): number {
  if (id === 'kau-5b') return 5.5;
  const parts = id.split('-').slice(1).map((p) => parseInt(p, 10));
  if (parts.length === 0 || parts.some((n) => Number.isNaN(n))) return 999999;
  if (id.startsWith('spka-') && parts.length === 1) return 1000 + parts[0];
  if (parts.length === 3) return parts[0] * 100000 + parts[1] * 1000 + parts[2];
  return parts.length === 2 ? parts[0] * 1000 + parts[1] : parts[0];
}

function enrichWithBhashya(v: ScriptureVerse): ScriptureVerse {
  const normalizedId =
    v.id === 'spka-1'
      ? 'spka-1-1'
      : v.id === 'spka-2'
        ? 'spka-1-2'
        : v.id === 'spka-3'
          ? 'spka-1-3'
          : v.id;
  const note = VERIFIED_BHASHYA_BY_ID[normalizedId] ?? VBT_BHASHYA_BY_ID[normalizedId];
  const padartha = VERIFIED_PADARTHA_BY_ID[normalizedId];
  if (!note && !padartha) return v;
  return {
    ...v,
    bhashyaTitle: note?.bhashyaTitle ?? v.bhashyaTitle,
    bhashyaAuthor: note?.bhashyaAuthor ?? v.bhashyaAuthor,
    bhashyaSanskrit: note?.bhashyaSanskrit ?? v.bhashyaSanskrit,
    commentaryHi: note?.commentaryHi ?? v.commentaryHi,
    commentaryEn: note?.commentaryEn ?? v.commentaryEn,
    wordMeanings: padartha ?? v.wordMeanings,
  };
}

const CANONICAL_META: Record<string, Partial<Grantha>> = {
  'svetasvatara-upanishad': {
    realmId: 'vedic-shaiva',
    sourceLanguage: 'Sanskrit',
    coverageStatus: 'Complete Text',
    coverageNote: 'Opening Śānti-pāṭha plus all 113 verified mantras across 6 Adhyāyas from Kṛṣṇa Yajurveda.',
    relatedGranthaIds: ['shri-rudram', 'kaivalya-upanishad', 'atharvashiras-upanishad'],
  },
  'shri-rudram': {
    realmId: 'vedic-shaiva',
    additionalRealmIds: ['pashupata'],
    sourceLanguage: 'Sanskrit',
    coverageStatus: 'Complete Text',
    coverageNote: 'All 22 verified Anuvākas (Namakam TS 4.5.1–11 & Camakam TS 4.7.1–11) complete and source-verified.',
    relatedGranthaIds: ['svetasvatara-upanishad', 'rudrashtakam', 'pashupata-sutra'],
  },
  'shiva-purana': {
    realmId: 'shaiva-puranas',
    additionalRealmIds: ['pashupata'],
    sourceLanguage: 'Sanskrit',
    coverageStatus: 'Selected Primary Passages',
    coverageNote: 'Key Vidyeśvara Saṁhitā ślokas (9.30–9.31) on Sakala-Niṣkala Liṅga.',
    relatedGranthaIds: ['lingashtakam', 'shiva-tandava', 'pashupata-sutra'],
  },
  'shiva-sutras': {
    realmId: 'kashmir-shaivism',
    sourceLanguage: 'Sanskrit',
    coverageStatus: 'Selected Primary Passages',
    coverageNote: '32 verified sūtras across Unmeṣas 1–3 with Kṣemarāja’s Śivasūtravimarśinī & Padārtha.',
    relatedGranthaIds: ['spanda-karikas', 'pratyabhijnahrdayam', 'ishvara-pratyabhijna'],
  },
  'spanda-karikas': {
    realmId: 'kashmir-shaivism',
    sourceLanguage: 'Sanskrit',
    coverageStatus: 'Selected Primary Passages',
    coverageNote: '15 verified kārikās across all 3 Niḥṣyandas with Spandanirṇaya & Spandavṛtti notes.',
    relatedGranthaIds: ['shiva-sutras', 'pratyabhijnahrdayam', 'vijnana-bhairava'],
  },
  'pratyabhijnahrdayam': {
    realmId: 'kashmir-shaivism',
    sourceLanguage: 'Sanskrit',
    coverageStatus: 'Selected Primary Passages',
    coverageNote: '9 verified sūtras (of 20 total) by Ācārya Kṣemarāja.',
    relatedGranthaIds: ['ishvara-pratyabhijna', 'shiva-sutras', 'spanda-karikas'],
  },
  'vijnana-bhairava': {
    realmId: 'kashmir-shaivism',
    additionalRealmIds: ['agama-tantra'],
    sourceLanguage: 'Sanskrit',
    coverageStatus: 'Selected Primary Passages',
    coverageNote: '14 verified contemplative dhāraṇā verses (of 112) with Uddyota & Vivṛti attributions.',
    relatedGranthaIds: ['kirana-agama', 'shiva-sutras', 'spanda-karikas'],
  },
  'rudrashtakam': {
    realmId: 'vedic-shaiva',
    additionalRealmIds: ['shaiva-puranas'],
    sourceLanguage: 'Sanskrit',
    coverageStatus: 'Selected Primary Passages',
    coverageNote: 'Core verified verses (1, 2, 8) from Rāmacaritamānasa Uttarakāṇḍa.',
    relatedGranthaIds: ['nirvana-shatkam', 'lingashtakam', 'shri-rudram'],
  },
  'lingashtakam': {
    realmId: 'shaiva-puranas',
    sourceLanguage: 'Sanskrit',
    coverageStatus: 'Selected Primary Passages',
    coverageNote: 'Opening and concluding verified verses (1, 8).',
    relatedGranthaIds: ['shiva-purana', 'rudrashtakam', 'shiva-tandava'],
  },
  'shiva-tandava': {
    realmId: 'shaiva-puranas',
    sourceLanguage: 'Sanskrit',
    coverageStatus: 'Excerpted Source Text',
    coverageNote: 'Opening verified rhythmic stanza (Verse 1 of 15).',
    relatedGranthaIds: ['lingashtakam', 'shiva-purana'],
  },
  'nirvana-shatkam': {
    realmId: 'vedic-shaiva',
    sourceLanguage: 'Sanskrit',
    coverageStatus: 'Complete Text',
    coverageNote: 'All 6 complete verified verses by Ādi Śaṅkarācārya.',
    relatedGranthaIds: ['kaivalya-upanishad', 'svetasvatara-upanishad', 'rudrashtakam'],
  },
  'kaivalya-upanishad': {
    realmId: 'vedic-shaiva',
    sourceLanguage: 'Sanskrit',
    coverageStatus: 'Selected Primary Passages',
    coverageNote: 'Core meditation mantras (6–7) from Atharvaveda canon.',
    relatedGranthaIds: ['atharvashiras-upanishad', 'svetasvatara-upanishad', 'nirvana-shatkam'],
  },
  'atharvashiras-upanishad': {
    realmId: 'vedic-shaiva',
    additionalRealmIds: ['pashupata'],
    sourceLanguage: 'Sanskrit',
    coverageStatus: 'Complete Text',
    coverageNote: 'All 7 prose & verse Khaṇḍas (21 sequential passages) complete, audited, and source-verified.',
    relatedGranthaIds: ['kaivalya-upanishad', 'pashupata-sutra', 'shri-rudram'],
  },
};

function inferChapter(granthaId: string, verse: ScriptureVerse): string | undefined {
  if (verse.chapter) return verse.chapter;
  if (granthaId === 'shiva-sutras') {
    if (verse.id.startsWith('ss-1-')) return 'प्रथम उन्मेष · Śāmbhavopāya';
    if (verse.id.startsWith('ss-2-')) return 'द्वितीय उन्मेष · Śāktopāya';
    if (verse.id.startsWith('ss-3-')) return 'तृतीय उन्मेष · Āṇavopāya';
  }
  if (granthaId === 'spanda-karikas') {
    if (verse.id.startsWith('spka-1') || verse.id === 'spka-2' || verse.id === 'spka-3')
      return 'प्रथम निःष्यन्द · Svarūpa-Spanda';
    if (verse.id.startsWith('spka-2-')) return 'द्वितीय निःष्यन्द · Sahaja-Vidyā';
    if (verse.id.startsWith('spka-3-')) return 'तृतीय निःष्यन्द · Vibhūti-Spanda';
  }
  if (granthaId === 'vijnana-bhairava') {
    if (verse.id === 'vb-24') return 'धारणा · Prāṇa-Apāna (Uddyota)';
    if (['vb-25', 'vb-26', 'vb-27', 'vb-28', 'vb-35'].includes(verse.id))
      return 'धारणा · Breath & Central Channel';
    if (['vb-38', 'vb-39', 'vb-40'].includes(verse.id))
      return 'धारणा · Nāda & Sound Silence';
    return 'धारणा · Space, Joy & Everyday Presence';
  }
  if (granthaId === 'pratyabhijnahrdayam') return 'प्रत्यभिज्ञा सूत्र · Sūtras 1–20';
  if (granthaId === 'lingashtakam') return 'श्री लिङ्गाष्टकम् · Stanzas 1–8 & Phalaśruti';
  if (granthaId === 'rudrashtakam') return 'श्री रुद्राष्टकम् · Rāmacaritamānasa (Uttarakāṇḍa 107)';
  if (granthaId === 'shiva-tandava') return 'शिव ताण्डव स्तोत्रम् · Stanzas 1–15';
  if (granthaId === 'nirvana-shatkam') return 'निर्वाण षट्कम् · Stanzas 1–6';
  if (granthaId === 'kaivalya-upanishad') {
    const k = verseSortKey(verse.id);
    return k <= 16
      ? 'प्रथम खण्ड · ध्यानयोग (Mantras 1–16)'
      : 'द्वितीय खण्ड · अद्वैत बोध एवं फलश्रुति (Mantras 17–25)';
  }
  return undefined;
}

export const LARGE_SHIVA_GRANTHA_IDS = new Set<string>([
  'atharvashiras-upanishad',
  'tiruvarutpayan',
  'unmai-vilakkam',
  'shri-rudram',
  'svetasvatara-upanishad',
  'pashupata-sutra',
  'goraksha-shatakam',
  'vijnana-bhairava',
  'ishvara-pratyabhijna',
  'hatha-yoga-pradipika',
  'kirana-agama',
  'sivajnana-siddhiyar',
  'sivaprakasam',
  'tevaram',
  'tiruvacagam',
]);

const ALL_RAW_GRANTHAS: Grantha[] = [
  ...BASE_GRANTHAS,
  ...VERIFIED_NEW_GRANTHAS,
  ...TRADITION_PRIMARY_TEXTS,
].filter((g) => !LARGE_SHIVA_GRANTHA_IDS.has(g.id));

/** Core/short Shiv Granthas hydrated eagerly when needed; 10 large complete texts load as separate chunks. */
export const CORE_GRANTHAS: Grantha[] = ALL_RAW_GRANTHAS.map((g) => {
  const meta = CANONICAL_META[g.id] ?? {};
  const extraBase = VERIFIED_ADDITIONAL_VERSES[g.id] ?? [];
  const extraExpanded =
    g.id === 'shiva-sutras'
      ? EXPANDED_SHIVA_SUTRAS
      : g.id === 'spanda-karikas'
        ? EXPANDED_SPANDA_KARIKAS
        : [];
  const seen = new Set<string>();
  const merged = [...g.verses, ...extraBase, ...extraExpanded]
    .filter((v) => {
      if (seen.has(v.id)) return false;
      seen.add(v.id);
      return true;
    })
    .map((v) => {
      const enriched = enrichWithBhashya(v);
      const chapter = inferChapter(g.id, enriched);
      return chapter ? { ...enriched, chapter } : enriched;
    })
    .sort((a, b) => verseSortKey(a.id) - verseSortKey(b.id));
  return {
    ...g,
    ...meta,
    realmId: g.realmId ?? meta.realmId,
    additionalRealmIds: g.additionalRealmIds ?? meta.additionalRealmIds,
    sourceLanguage: g.sourceLanguage ?? meta.sourceLanguage ?? 'Sanskrit',
    coverageStatus: g.coverageStatus ?? meta.coverageStatus ?? 'Selected Primary Passages',
    coverageNote: g.coverageNote ?? meta.coverageNote,
    relatedGranthaIds: g.relatedGranthaIds ?? meta.relatedGranthaIds,
    verses: merged,
  };
});

const SHIVA_NORMALIZED_IDS = new Set([
  'tantraloka',
  'sivadristi',
  'kamika-agama',
  'siddha-siddhanta-paddhati',
  'linga-purana',
  'skanda-purana',
  'vayu-purana',
  'kurma-purana',
  'shiva-purana',
  'tirumantiram',
]);

function normalizeShivaDisplayChapters(granthaId: string, verses: ScriptureVerse[]): ScriptureVerse[] {
  if (!SHIVA_NORMALIZED_IDS.has(granthaId)) return verses;
  return verses.map((v) => {
    const id = v.id;
    let dc: string | undefined;

    if (granthaId === 'tantraloka') {
      if (id.startsWith('tl-1-') && !id.endsWith('-full')) {
        dc = 'प्रथममाह्निकम् · सामान्यविज्ञानभेदप्रकाशनम्';
      }
    } else if (granthaId === 'sivadristi') {
      if (!id.endsWith('-full')) {
        if (id.startsWith('sd-1-')) dc = 'प्रथम आह्निकम् · शिवस्वरूप-शक्तित्रय-निरूपणम्';
        else if (id === 'sd-2-1') dc = 'द्वितीय आह्निकम् · शब्दब्रह्म-पश्यन्ती-निरासः';
        else if (id === 'sd-3-1') dc = 'तृतीय आह्निकम् · शक्ति-शिव-अभेद-निरूपणम्';
        else if (id === 'sd-4-1') dc = 'चतुर्थ आह्निकम् · सर्वं सर्वात्मकम् (शिवता-निरूपणम्)';
        else if (id === 'sd-5-1') dc = 'पञ्चम आह्निकम् · प्रमाण-प्रमेय-चिति-स्वातन्त्र्यम्';
        else if (id === 'sd-6-1') dc = 'षष्ठ आह्निकम् · अन्यदर्शन-संवाद-शैवसिद्धान्त-मण्डनम्';
        else if (id === 'sd-7-1') dc = 'सप्तम आह्निकम् · प्रत्यभिज्ञा-उपसंहार-वंशपरम्परा';
      }
    } else if (granthaId === 'kamika-agama') {
      if (id === 'kam-1-1' || id === 'kam-1-6' || id === 'kam-1-10' || id === 'kam-1-rev' || id === 'kam-1-3-4') {
        dc = 'पूर्वभागः · प्रथमः पटलः — तन्त्रावतारपटलः';
      } else if (id === 'kam-2-1') {
        dc = 'द्वितीयः पटलः · मन्त्रावतारपटलः';
      } else if (id === 'kam-4-1') {
        dc = 'चतुर्थः पटलः · अर्चनविधिः';
      }
    } else if (granthaId === 'siddha-siddhanta-paddhati') {
      if (id.startsWith('ssp-1-') && !id.endsWith('-full')) {
        dc = 'प्रथमोपदेशः · पिण्डोत्पत्तिः';
      } else if (id === 'ssp-6-1' || id === 'ssp-6-2') {
        dc = 'षष्ठोपदेशः · अवधूत-लक्षण एवं सिद्धमत';
      }
    } else if (granthaId === 'linga-purana') {
      if (id === 'lp-1-1-4' || id === 'lp-1-7-10') {
        dc = 'पूर्वभागः · प्रथमोऽध्यायः — लिङ्गोद्भवप्रतिज्ञावर्णनम्';
      } else if (id === 'lp-1-17-5' || id === 'lp-1-17-10' || id === 'lp-1-17-16' || id === 'lp-1-17-25') {
        dc = 'पूर्वभागः · सप्तदशोऽध्यायः — लिङ्गोद्भववर्णनम्';
      }
    } else if (granthaId === 'skanda-purana') {
      if (id === 'skp-1-1' || id === 'skp-1-1-7' || id === 'skp-1-3' || id === 'skp-1-1-12' || id === 'skp-1-1-18') {
        dc = 'माहेश्वर खण्ड · केदारखण्डः · प्रथमोऽध्यायः — पुराणप्रस्ताव एवं दक्षवृत्तान्तवर्णनम्';
      }
    } else if (granthaId === 'vayu-purana') {
      if (id === 'vp-1-1-4' || id === 'vp-1-5-6') {
        dc = 'पूर्वार्ध · प्रथमोऽध्यायः — अनुक्रमणिका';
      } else if (id === 'vp-1-24-30' || id === 'vp-1-24-40') {
        dc = 'पूर्वार्ध · चतुर्विंशोऽध्यायः — सर्वव्यापी महादेव एवं स्तुति';
      }
    } else if (granthaId === 'kurma-purana') {
      if (id === 'kp-p-1-1') {
        dc = 'पूर्वभागः · प्रथमोऽध्यायः — इन्द्रद्युम्नमोक्षवर्णनम्';
      } else if (id === 'kp-u-1-1' || id === 'kp-u-1-4') {
        dc = 'उत्तरभागः (ईश्वरगीता) · प्रथमोऽध्यायः — परमज्ञानप्रश्न एवं महादेवप्रादुर्भावः';
      } else if (id === 'kp-u-2-1' || id === 'kp-u-2-12' || id === 'kp-u-2-3') {
        dc = 'उत्तरभागः (ईश्वरगीता) · द्वितीयोऽध्यायः — आत्मज्ञानवर्णनम्';
      }
    } else if (granthaId === 'shiva-purana') {
      if (id === 'sp-1-1') {
        dc = 'विद्येश्वर संहिता · प्रथमोऽध्यायः — मुनिप्रश्नवर्णनम्';
      } else if (id === 'sp-9-29' || id === 'sp-9-30' || id === 'sp-9-31') {
        dc = 'विद्येश्वर संहिता · नवमोऽध्यायः — लिङ्गप्रादुर्भाव एवं शिवरात्रि महिमा';
      }
    } else if (granthaId === 'tirumantiram') {
      if (id === 'tm-105' || id === 'tm-270' || id === 'tm-285') {
        dc = 'முதல் தந்திரம் · प्रथम तन्त्रम् (उपदेश, प्रेम एवं ध्यान)';
      } else if (id === 'tm-1823' || id === 'tm-2104') {
        dc = 'सप्तम तन्त्रम् · शिवपूजा एवं हितोपदेशः';
      }
    }

    return dc ? { ...v, displayChapter: dc } : v;
  });
}

function mergeScholarlyAndBatchExpansions(g: Grantha): Grantha {

  const batchExtras = [
    ...(BATCH_1_SEQUENTIAL_VERSES[g.id] ?? []),
    ...(BATCH_2_SEQUENTIAL_VERSES[g.id] ?? []),
    ...(BATCH_3_VERIFIED_EXPANSIONS[g.id] ?? []),
    ...(BATCH_4_AUTHENTIC_VERSES[g.id] ?? []),
    ...(BATCH_5_AUTHENTIC_VERSES[g.id] ?? []),
    ...(BATCH_6_AUTHENTIC_VERSES[g.id] ?? []),
    ...(g.id === 'shiva-sutras' ? SHIVA_SUTRAS_COMPLETE_3_28_TO_45 : []),
    ...(g.id === 'spanda-karikas' ? SPANDA_KARIKAS_COMPLETE_REMAINING : []),
  ];
  const seen = new Set(g.verses.map((v) => v.id));
  const baseVerses =
    batchExtras.length > 0
      ? [
          ...g.verses,
          ...batchExtras.filter((v) => {
            if (seen.has(v.id)) return false;
            seen.add(v.id);
            return true;
          }),
        ]
          .map((v) => {
            if (v.chapter) return v;
            const inferred = inferChapter(g.id, v);
            return inferred ? { ...v, chapter: inferred } : v;
          })
          .sort((a, b) => verseSortKey(a.id) - verseSortKey(b.id))
      : g.verses;

  const combinedVerses = (
    g.sourceLanguage === 'Tamil'
      ? baseVerses.map((v) => {
          const tamilTrans = TAMIL_TO_SANSKRIT_BY_VERSE_ID[v.id];
          if (!tamilTrans) return v;
          return {
            ...v,
            originalTamilText: v.originalTamilText ?? v.sanskrit,
            originalTamilChapter: v.originalTamilChapter ?? v.chapter,
            displayChapter: tamilTrans.displayChapter,
            sanskritTranslation: tamilTrans.sanskritTranslation,
            sanskritTranslationNote: tamilTrans.sanskritTranslationNote,
            isSanskritTranslationOfTamil: true,
          };
        })
      : baseVerses
  ).map((v) => {
    const patch4 = VERSE_PADARTHA_BHASHYA_PATCHES[v.id];
    const patch5 = BATCH_5_PADARTHA_BHASHYA_PATCHES[v.id];
    const patch6 = BATCH_6_PADARTHA_BHASHYA_PATCHES[v.id];
    if (!patch4 && !patch5 && !patch6) return v;
    const patch: ExtendedPadarthaBhashyaPatch = {
      ...(patch5 ?? {}),
      ...(patch4 ?? {}),
      ...(patch6 ?? {}),
    };
    return {
      ...v,
      wordMeanings: patch.wordMeanings ?? v.wordMeanings,
      bhashyaTitle: patch.bhashyaTitle ?? v.bhashyaTitle,
      bhashyaAuthor: patch.bhashyaAuthor ?? v.bhashyaAuthor,
      bhashyaEra: patch.bhashyaEra ?? v.bhashyaEra,
      bhashyaSanskrit: patch.bhashyaSanskrit ?? v.bhashyaSanskrit,
      bhashyaNoteHi: patch.bhashyaNoteHi ?? v.bhashyaNoteHi,
      bhashyaNoteEn: patch.bhashyaNoteEn ?? v.bhashyaNoteEn,
      commentaryHi: patch.commentaryHi ?? v.commentaryHi,
      commentaryEn: patch.commentaryEn ?? v.commentaryEn,
    };
  });

  const batchExtrasById: Record<string, ScriptureVerse[]> = {
    'siddha-siddhanta-paddhati': SIDDHA_SIDDHANTA_NEW,
    'kamika-agama': [
      ...KAMIKA_PATALA_1_FULL,
      ...KAMIKA_PATALA_2A,
      ...KAMIKA_PATALA_2B,
      ...KAMIKA_PATALA_2C,
      ...KAMIKA_PATALA_3A,
      ...KAMIKA_PATALA_3B,
      ...KAMIKA_PATALA_4A,
      ...KAMIKA_PATALA_4B,
      ...KAMIKA_PATALA_4C,
      ...KAMIKA_PATALA_4D,
      ...KAMIKA_PATALA_4E,
      ...KAMIKA_PATALA_4F,
      ...KAMIKA_PATALA_4G,
      ...KAMIKA_PATALA_4H,
      ...KAMIKA_PATALA_5,
      ...KAMIKA_PATALA_6,
      ...KAMIKA_PATALA_7,
      ...KAMIKA_PATALA_8A,
      ...KAMIKA_PATALA_8B,
      ...KAMIKA_PATALA_9_10,
      ...KAMIKA_PATALA_11,
      ...KAMIKA_PATALA_12_13,
      ...KAMIKA_PATALA_14,
      ...KAMIKA_PATALA_15,
      ...KAMIKA_PATALA_16,
      ...KAMIKA_PATALA_17A,
      ...KAMIKA_PATALA_17B,
      ...KAMIKA_PATALA_18,
      ...KAMIKA_PATALA_19,
      ...KAMIKA_PATALA_20_22,
      ...KAMIKA_PATALA_23_26,
      ...KAMIKA_PATALA_27_30,
      ...KAMIKA_PATALA_31A,
      ...KAMIKA_PATALA_31B,
      ...KAMIKA_PATALA_32A,
      ...KAMIKA_PATALA_32B,
      ...KAMIKA_PATALA_33_34,
      ...KAMIKA_PATALA_35A,
      ...KAMIKA_PATALA_35B,
      ...KAMIKA_PATALA_35C,
      ...KAMIKA_PATALA_36_37,
      ...KAMIKA_PATALA_38_39,
      ...KAMIKA_PATALA_40_42,
      ...KAMIKA_PATALA_43_44,
      ...KAMIKA_PATALA_45_47,
      ...KAMIKA_PATALA_48A,
      ...KAMIKA_PATALA_48B,
      ...KAMIKA_PATALA_49A,
      ...KAMIKA_PATALA_49B,
      ...KAMIKA_PATALA_50A,
      ...KAMIKA_PATALA_50B,
      ...KAMIKA_PATALA_51,
      ...KAMIKA_PATALA_52A,
      ...KAMIKA_PATALA_52B,
      ...KAMIKA_PATALA_53,
      ...KAMIKA_PATALA_54,
      ...KAMIKA_PATALA_55A,
      ...KAMIKA_PATALA_55B,
      ...KAMIKA_PATALA_55C,
      ...KAMIKA_PATALA_56_59,
      ...KAMIKA_PATALA_60A,
      ...KAMIKA_PATALA_60B,
      ...KAMIKA_PATALA_60C,
      ...KAMIKA_PATALA_61_62,
      ...KAMIKA_PATALA_63,
      ...KAMIKA_PATALA_64A,
      ...KAMIKA_PATALA_64B,
      ...KAMIKA_PATALA_64C,
      ...KAMIKA_PATALA_65A,
      ...KAMIKA_PATALA_65B,
      ...KAMIKA_PATALA_65C,
      ...KAMIKA_PATALA_66,
      ...KAMIKA_PATALA_67,
      ...KAMIKA_PATALA_68A,
      ...KAMIKA_PATALA_68B,
      ...KAMIKA_PATALA_69_70,
      ...KAMIKA_PATALA_71A,
      ...KAMIKA_PATALA_71B,
      ...KAMIKA_PATALA_72_73,
      ...KAMIKA_PATALA_74,
      ...KAMIKA_PATALA_75A,
      ...KAMIKA_PATALA_75B,
      ...KAMIKA_UTTARA_PATALA_1,
      ...KAMIKA_UTTARA_PATALA_2_3,
      ...KAMIKA_UTTARA_PATALA_4A,
      ...KAMIKA_UTTARA_PATALA_4B,
      ...KAMIKA_UTTARA_PATALA_5,
      ...KAMIKA_UTTARA_PATALA_6A,
      ...KAMIKA_UTTARA_PATALA_6B,
      ...KAMIKA_UTTARA_PATALA_7_12,
      ...KAMIKA_UTTARA_PATALA_13_17,
      ...KAMIKA_UTTARA_PATALA_18_21,
      ...KAMIKA_UTTARA_PATALA_22_23,
      ...KAMIKA_UTTARA_PATALA_24_25,
      ...KAMIKA_UTTARA_PATALA_26_28,
      ...KAMIKA_UTTARA_PATALA_29,
      ...KAMIKA_UTTARA_PATALA_30A,
      ...KAMIKA_UTTARA_PATALA_30B,
      ...KAMIKA_UTTARA_PATALA_30C,
      ...KAMIKA_UTTARA_PATALA_31_32,
      ...KAMIKA_UTTARA_PATALA_33_35,
      ...KAMIKA_UTTARA_PATALA_36_37,
      ...KAMIKA_UTTARA_PATALA_38_43,
      ...KAMIKA_UTTARA_PATALA_44_45,
      ...KAMIKA_UTTARA_PATALA_46_49,
      ...KAMIKA_UTTARA_PATALA_50_53,
      ...KAMIKA_UTTARA_PATALA_54_60,
      ...KAMIKA_UTTARA_PATALA_61_64,
      ...KAMIKA_UTTARA_PATALA_65_66,
      ...KAMIKA_UTTARA_PATALA_67_70,
      ...KAMIKA_UTTARA_PATALA_71_73,
      ...KAMIKA_UTTARA_PATALA_74_76,
      ...KAMIKA_UTTARA_PATALA_77_80,
      ...KAMIKA_UTTARA_PATALA_81_98,
    ],
    'tantraloka': [
      ...TANTRALOKA_AHNIKA_1A,
      ...TANTRALOKA_AHNIKA_1B,
      ...TANTRALOKA_AHNIKA_2,
      ...TANTRALOKA_AHNIKA_3A,
      ...TANTRALOKA_AHNIKA_3B,
      ...TANTRALOKA_AHNIKA_4A,
      ...TANTRALOKA_AHNIKA_4B,
      ...TANTRALOKA_AHNIKA_5A,
      ...TANTRALOKA_AHNIKA_5B,
      ...TANTRALOKA_AHNIKA_6A,
      ...TANTRALOKA_AHNIKA_6B,
      ...TANTRALOKA_AHNIKA_6C,
      ...TANTRALOKA_AHNIKA_7,
      ...TANTRALOKA_AHNIKA_8A,
      ...TANTRALOKA_AHNIKA_8B,
      ...TANTRALOKA_AHNIKA_9A,
      ...TANTRALOKA_AHNIKA_9B,
      ...TANTRALOKA_AHNIKA_10A,
      ...TANTRALOKA_AHNIKA_10B,
      ...TANTRALOKA_AHNIKA_11A,
      ...TANTRALOKA_AHNIKA_11B,
      ...TANTRALOKA_AHNIKA_12,
      ...TANTRALOKA_AHNIKA_13A,
      ...TANTRALOKA_AHNIKA_13B,
      ...TANTRALOKA_AHNIKA_13C,
      ...TANTRALOKA_AHNIKA_14,
      ...TANTRALOKA_AHNIKA_15A,
      ...TANTRALOKA_AHNIKA_15B,
      ...TANTRALOKA_AHNIKA_15C,
      ...TANTRALOKA_AHNIKA_16A,
      ...TANTRALOKA_AHNIKA_16B,
      ...TANTRALOKA_AHNIKA_17,
      ...TANTRALOKA_AHNIKA_18_20,
      ...TANTRALOKA_AHNIKA_21_22,
      ...TANTRALOKA_AHNIKA_23,
      ...TANTRALOKA_AHNIKA_24_26,
      ...TANTRALOKA_AHNIKA_27,
      ...TANTRALOKA_AHNIKA_28A,
      ...TANTRALOKA_AHNIKA_28B,
      ...TANTRALOKA_AHNIKA_29A,
      ...TANTRALOKA_AHNIKA_29B,
      ...TANTRALOKA_AHNIKA_30,
      ...TANTRALOKA_AHNIKA_31,
      ...TANTRALOKA_AHNIKA_32_33,
      ...TANTRALOKA_AHNIKA_34_37,
    ],
    'shiva-purana': SHIVA_PURANA_BATCH_B,
    'linga-purana': LINGA_PURANA_BATCH_B,
    'skanda-purana': SKANDA_PURANA_BATCH_B,
    'vayu-purana': VAYU_PURANA_BATCH_B,
    'kurma-purana': KURMA_PURANA_BATCH_B,
    'nihsvasa-tattva-samhita': NIHSVASA_BATCH_C,
    'sivadristi': SIVADRISTI_EXPANSION,
  };
  const appendedExtras = batchExtrasById[g.id] ?? [];
  const rawFinalVerses =
    appendedExtras.length > 0
      ? [
          ...combinedVerses,
          ...appendedExtras.filter((v) => !combinedVerses.some((existing) => existing.id === v.id)),
        ]
      : combinedVerses;
  const finalVerses = normalizeShivaDisplayChapters(g.id, rawFinalVerses);

  const secondaryRealms = (g.additionalRealmIds ?? []).filter((id) => id !== g.realmId);
  const tamilMeta = TAMIL_GRANTHA_DISPLAY_META[g.id];
  const entry = GRANTHA_SCHOLARLY_REGISTRY[g.id];
  if (!entry) {
    return combinedVerses === g.verses && !tamilMeta
      ? {
          ...g,
          universe: 'shiva',
          primaryRealmId: g.realmId,
          secondaryRealmIds: secondaryRealms,
        }
      : {
          ...g,
          universe: 'shiva',
          primaryRealmId: g.realmId,
          secondaryRealmIds: secondaryRealms,
          ...(tamilMeta ?? {}),
          verses: combinedVerses,
        };
  }

  return {
    ...g,
    universe: 'shiva',
    primaryRealmId: g.realmId,
    secondaryRealmIds: secondaryRealms,
    ...(tamilMeta ?? {}),
    alternateTitles: entry.alternateTitles,
    fullTextStatus: entry.fullTextStatus,
    documentedTotalExtent: entry.documentedTotalExtent,
    openingInvocationNote: entry.openingInvocationNote,
    concludingPassageNote: entry.concludingPassageNote,
    hindiTranslationProvenance: entry.hindiTranslationProvenance,
    englishTranslationProvenance: entry.englishTranslationProvenance,
    hindiTranslationAvailable: g.hindiTranslationAvailable ?? (combinedVerses.length > 0),
    chapterInventory: entry.chapterInventory,
    commentaryRefs: g.commentaryRefs ?? entry.commentaryRefs,
    editionRefs: g.editionRefs ?? entry.editionRefs,
    verificationMeta: entry.verificationMeta,
    coverageStatus: entry.coverageStatusOverride ?? g.coverageStatus,
    coverageNote: entry.coverageNoteOverride ?? g.coverageNote,
    verses: finalVerses,
  };
}

/**
 * Unified Granth Mahakosh: 35 authored Granthas preserving all 150 baseline passages
 * (116 core + 34 migrated) verbatim, layered with Batch 1 sequential expansions and
 * full A–G scholarly verification records across all 35 books.
 */
export const GRANTHAS: Grantha[] = [
  ...CORE_GRANTHAS,
  ...MIGRATED_ARCHIVE_GRANTHAS.filter((g) => !LARGE_SHIVA_GRANTHA_IDS.has(g.id)),
].map(mergeScholarlyAndBatchExpansions);

/** Single-source-of-truth helpers connecting Granth Library and Traditions Libraries */
export function getGranthaRealmIds(g: Grantha): ShaivaRealmId[] {
  const ids = new Set<ShaivaRealmId>();
  if (g.realmId) ids.add(g.realmId);
  if (g.additionalRealmIds) {
    for (const r of g.additionalRealmIds) ids.add(r);
  }
  return Array.from(ids);
}

/** Strict primary shelf mapping: every Granth belongs to exactly one primaryRealmId (sum = 35). */
export function getPrimaryGranthasByRealm(realmId: ShaivaRealmId): Grantha[] {
  return GRANTHAS.filter((g) => g.realmId === realmId);
}

/** Non-counting secondary parampara links displayed as subtle archival cross-reference tags. */
export function getSecondaryRealmIds(g: Grantha): ShaivaRealmId[] {
  return (g.additionalRealmIds ?? []).filter((id) => id !== g.realmId);
}

export function getGranthasByRealm(realmId: ShaivaRealmId): Grantha[] {
  return GRANTHAS.filter((g) => getGranthaRealmIds(g).includes(realmId));
}

export {
  getDisplaySanskritTitle,
  getReadableChapterTitle,
  getReadableVerseText,
  isTranslatedFromTamil,
};
