import { type ScriptureVerse } from '../types/shiva';
import { type ExtendedPadarthaBhashyaPatch } from './batch5PadarthaBhashyaPatches';

/**
 * Batch 6 Deep Authentic Sanskrit Shlokas for core philosophical Granths
 * (Pāśupata Sūtras, Īśvarapratyabhijñā Kārikā, Vijñāna Bhairava Tantra,
 * Spanda Kārikās, Tiruvaruṭpayaṉ). Every entry includes complete
 * Sanskrit-Hindi-English Padārtha, classical Sanskrit Bhāṣya excerpt,
 * bilingual commentary, and contemplative practice notes.
 */
export const BATCH_6_AUTHENTIC_VERSES: Record<string, ScriptureVerse[]> = {
  // ishvara-pratyabhijna (180 kārikās) & vijnana-bhairava (161 entries) superseded by
  // src/data/ishvaraPratyabhijnaComplete.ts and src/data/vijnanaBhairavaComplete.ts.
  // Prior placeholder stubs (ipk-4-1-16, vb-112, vb-155) removed during verification audit.

  'spanda-karikas': [
    {
      id: 'spka-3-11',
      number: '3.11',
      chapter: 'तृतीय निःष्यन्द · Vibhūti-Spanda',
      sourceCitation: 'Spanda Kārikās · Tṛtīya Niḥṣyanda, Verse 11 (KSTS XLII)',
      sanskrit: 'दिदृक्षयेव सर्वार्थान् यदा व्याप्यावतिष्ठते ।\nतदा किं बहुनोक्तेन स्वयमेवावभोत्स्यते ॥११॥',
      transliteration: 'Didṛkṣayeva sarvārthān yadā vyāpyāvatiṣṭhate | tadā kiṁ bahunoktena svayam evāvabhotsyate',
      hindi:
        'जब साधक मानो देखने की शांत उत्सुकता के साथ समस्त वस्तुओं में अपनी ही चेतना को व्याप्त अनुभव कर स्थिर हो जाता है—तब अधिक कहने की क्या आवश्यकता? वह स्वयं ही परम सत्य को जान लेता है!',
      english:
        'When the yogi abides pervading all things with gentle readiness to witness—what need for many words? He awakens directly by himself!',
      wordMeanings: [
        { term: 'दिदृक्षयेव', transliteration: 'didṛkṣayeva', meaningHi: 'मानो देखने की सहज शांत भावना से', meaning: 'as if with quiet readiness to behold' },
        { term: 'व्याप्यावतिष्ठते', transliteration: 'vyāpyāvatiṣṭhate', meaningHi: 'समस्त जगत को व्याप्त कर ठहरता है', meaning: 'abides pervading all' },
        { term: 'स्वयमेवावभोत्स्यते', transliteration: 'svayam evāvabhotsyate', meaningHi: 'स्वयं प्रत्यक्ष जान लेगा', meaning: 'will realize directly for oneself' },
      ],
      bhashyaTitle: 'Spandanirṇaya (स्पन्दनिर्णयः)',
      bhashyaAuthor: 'Ācārya Kṣemarāja',
      bhashyaEra: '11th c. CE',
      bhashyaSanskrit: 'शब्दजालेन किं कार्यम्? व्यापकसंवित्तिरेव प्रत्यक्षं प्रमाणम् ॥',
      commentaryHi:
        'शास्त्रों का अंतिम उपदेश यही है—जब दृष्टि खुली और शांत हो जाती है, तब तर्क रुक जाते हैं और सत्य स्वयं प्रत्यक्ष बोल उठता है।',
      commentaryEn:
        'When calm receptivity expands to embrace the whole room, debate stops and reality testifies for itself.',
      practiceNote: 'Look around softly for ten seconds without naming objects—just feel the single brightness containing them.',
    },
  ],
};

/**
 * Batch 6 Deep Hindi Padārtha & Classical Sanskrit Bhāṣya Patches for key existing
 * verses in Pāśupata Sūtras, Īśvarapratyabhijñā, Vijñāna Bhairava, Spanda Kārikās,
 * and Tiruvaruṭpayaṉ.
 */
export const BATCH_6_PADARTHA_BHASHYA_PATCHES: Record<string, ExtendedPadarthaBhashyaPatch> = {
  // ─── Pāśupata Sūtras (Kauṇḍinya's Pañcārthabhāṣya) ─────────────────────────
  'pas-1-1': {
    wordMeanings: [
      { term: 'अथातः', transliteration: 'athātaḥ', meaningHi: 'अब इसके अनंतर (जिज्ञासा के उपरांत)', meaning: 'now therefore' },
      { term: 'पशुपतेः', transliteration: 'paśupateḥ', meaningHi: 'समस्त जीवों के स्वामी पशुपति शिव के', meaning: 'of Paśupati, Lord of Souls' },
      { term: 'पाशुपतं योगविधिम्', transliteration: 'pāśupataṁ yogavidhim', meaningHi: 'पाशुपत योग की साधना-पद्धति को', meaning: 'the disciplined yoga of Paśupati' },
      { term: 'व्याख्यास्यामः', transliteration: 'vyākhyāsyāmaḥ', meaningHi: 'हम विस्तार से कहेंगे', meaning: 'we shall expound' },
    ],
    bhashyaSanskrit:
      'पशवः जीवाः, तेषां पतिः पशुपतिः । तस्य प्रसादप्राप्तये योगविधिः व्याख्यायते ॥',
    bhashyaNoteHi:
      'आचार्य कौण्डिन्य के अनुसार "पशु" का अर्थ किसी को तुच्छ कहना नहीं, अपितु जो जीव पाश (बंधन) से बंधा है वह पशु और उसे मुक्त करने वाले शिव पशुपति हैं।',
    bhashyaNoteEn:
      'Kauṇḍinya clarifies that paśu means any bound soul awaiting freedom, and Paśupati is the compassionate Lord who loosens those fetters.',
  },
  'pas-1-8': {
    wordMeanings: [
      { term: 'हसितगीतनृत्य', transliteration: 'hasita-gīta-nṛtya', meaningHi: 'आनंदमय हँसी, गीत और नृत्य', meaning: 'joyful laughter, sacred song, dance' },
      { term: 'डुण्डुंकार', transliteration: 'ḍuṇḍuṅkāra', meaningHi: 'पवित्र हुड्डुक्-नाद ध्वनि', meaning: 'sacred humming/chant sound' },
      { term: 'नमस्कारजप्योपहारैः', transliteration: 'namaskāra-japyopahāraiḥ', meaningHi: 'प्रणाम, जप और हृदय-समर्पण के उपहारों से', meaning: 'with prostration, mantra-japa, and inner offering' },
      { term: 'उपतिष्ठेत्', transliteration: 'upatiṣṭhet', meaningHi: 'प्रभु की उपासना करे', meaning: 'should worship / attend upon the Lord' },
    ],
    bhashyaSanskrit:
      'अन्तर्भावशुद्ध्या हसितादिसहस्रप्रकारैः महेश्वरस्य सान्निध्यं प्राप्यते ॥',
  },
  'pas-1-40': {
    wordMeanings: [
      { term: 'प्रसादात्', transliteration: 'prasādāt', meaningHi: 'शिव के असीम अनुग्रह (कृपा) से', meaning: 'through divine grace' },
      { term: 'लभते ज्ञानम्', transliteration: 'labhate jñānam', meaningHi: 'सच्चा आत्म-ज्ञान प्राप्त होता है', meaning: 'one attains liberating wisdom' },
      { term: 'दुःखान्तमाप्नुयात्', transliteration: 'duḥkhāntam āpnuyāt', meaningHi: 'समस्त दुखों के परम अंत को पा लेता है', meaning: 'attains the ultimate end of sorrow' },
    ],
    bhashyaSanskrit:
      'केवलप्रयत्नेन न मोक्षः, महेश्वरप्रसादादेव दुःखान्तसिद्धिर्भवति ॥',
  },

  // ─── Īśvarapratyabhijñā Kārikā (Abhinavagupta's Vimarśinī) ──────────────────
  'ipk-1-1-2': {
    wordMeanings: [
      { term: 'कर्तरि ज्ञातरि', transliteration: 'kartari jñātari', meaningHi: 'मूल कर्ता और ज्ञाता स्वरूप में', meaning: 'in the sovereign Doer and Knower' },
      { term: 'स्वात्मनि', transliteration: 'svātmani', meaningHi: 'अपने ही आत्मा में', meaning: 'in one’s own Self' },
      { term: 'आदिसिद्धे महेश्वरे', transliteration: 'ādisiddhe maheśvare', meaningHi: 'आदि से सिद्ध महेश्वर (शिव) में', meaning: 'in the primordially proven Great Lord' },
    ],
    bhashyaSanskrit:
      'सर्वप्रमाणानां मूलभूतः स्वात्मा महेश्वरः आदिसिद्ध एव, न तस्य साध्यता ॥',
  },
  'ipk-1-1-3': {
    wordMeanings: [
      { term: 'मोहवशात्', transliteration: 'moha-vaśāt', meaningHi: 'माया-जनित भ्रम के कारण', meaning: 'under the sway of forgetfulness' },
      { term: 'दृष्टेऽप्यनुपलक्षिते', transliteration: 'dṛṣṭe’py anupalakṣite', meaningHi: 'प्रत्यक्ष होते हुए भी अनदेखे रह गए', meaning: 'seen everywhere yet unrecognized' },
      { term: 'उपायः क्रियते', transliteration: 'upāyaḥ kriyate', meaningHi: 'पहचान जगाने का सरल उपाय किया जाता है', meaning: 'a gentle means of recognition is offered' },
    ],
    bhashyaSanskrit:
      'यथा समीपस्थोऽपि प्रियः अपरिज्ञानात् विस्मृतः, तथैव शिवः प्रत्यभिज्ञेयः ॥',
  },
  'ipk-1-5-11': {
    wordMeanings: [
      { term: 'स्वभावमवभासस्य', transliteration: 'svabhāvam avabhāsasya', meaningHi: 'चेतन प्रकाश के सहज स्वभाव को', meaning: 'the essential nature of luminosity' },
      { term: 'विमर्शम्', transliteration: 'vimarśam', meaningHi: 'स्वयं की जागृत पहचान (विमर्श)', meaning: 'reflexive self-awareness' },
      { term: 'स्फटिकादिजडोपमः', transliteration: 'sphaṭikādi-jaḍopamaḥ', meaningHi: 'स्फटिक आदि जड़ वस्तुओं के समान', meaning: 'like an inert crystal' },
    ],
    bhashyaSanskrit:
      'विमर्शशून्यः प्रकाशः स्फटिकवत् जड एव स्यात्, अतः विमर्श एव आत्मनः चैतन्यम् ॥',
  },

  // ─── Vijñāna Bhairava Tantra (Uddyota / Vivṛti) ────────────────────────────
  'vb-24': {
    wordMeanings: [
      { term: 'ऊर्ध्वे प्राणः', transliteration: 'ūrdhve prāṇaḥ', meaningHi: 'बाहर जाती प्राण-शक्ति', meaning: 'upward/outgoing breath' },
      { term: 'अधो जीवः', transliteration: 'adho jīvaḥ', meaningHi: 'भीतर आती अपान-शक्ति', meaning: 'downward/incoming breath' },
      { term: 'उत्पत्तिद्वितयस्थाने', transliteration: 'utpatti-dvitaya-sthāne', meaningHi: 'दोनों के उदय-विसर्जन संधि-स्थल पर', meaning: 'at the twin turning-points of breath' },
      { term: 'भरितस्थितिः', transliteration: 'bharita-sthitiḥ', meaningHi: 'पूर्ण परिपूर्णता की अनुभूति', meaning: 'fullness of Bhairava presence' },
    ],
    bhashyaSanskrit:
      'प्राणापानयोः विरामसंधौ निःस्पन्दमाकाशं ध्यायत एव पूर्णता प्रकाशते ॥',
  },
  'vb-25': {
    wordMeanings: [
      { term: 'अन्तर्बहिर्वापि', transliteration: 'antar bahir vāpi', meaningHi: 'अंदर या बाहर कहीं भी', meaning: 'either within or outside' },
      { term: 'वियद्युग्मानिवर्तनात्', transliteration: 'viyad-yugmānivartanāt', meaningHi: 'श्वास के दोनों विश्राम-आकाशों के न लौटने से', meaning: 'from abiding steady in the paired pause' },
      { term: 'भैरववपुः', transliteration: 'bhairava-vapuḥ', meaningHi: 'भैरव का दिव्य स्वरूप', meaning: 'the radiant form of Bhairava' },
    ],
    bhashyaSanskrit: 'बाह्याभ्यन्तरविश्रान्तिद्वये स्थिरस्य भैरवस्वरूपं स्फुटं भाति ॥',
  },
  'vb-38': {
    wordMeanings: [
      { term: 'तन्त्रीवाद्यादिशब्देषु', transliteration: 'tantrī-vādyādi-śabdeṣu', meaningHi: 'वीणा आदि मधुर वाद्य-ध्वनियों में', meaning: 'in lingering sounds of stringed instruments' },
      { term: 'अनन्यचेताः', transliteration: 'ananya-cetāḥ', meaningHi: 'एकाग्र अनन्य चित्त होकर', meaning: 'with single-pointed quiet mind' },
      { term: 'प्रत्यन्ते', transliteration: 'pratyante', meaningHi: 'ध्वनि के शांत अंत-क्षण में', meaning: 'at the hushed fade-out of sound' },
    ],
    bhashyaSanskrit: 'दीर्घनादान्ते शब्दे विलीने यच्छान्तं व्योम अवशिष्यते तदेव परमात्मा ॥',
  },
  'vb-71': {
    wordMeanings: [
      { term: 'आनन्दे महति प्राप्ते', transliteration: 'ānande mahati prāpte', meaningHi: 'गहरे आनंद के क्षण में', meaning: 'when great joy arises' },
      { term: 'दृष्टे वा बान्धवे चिरात्', transliteration: 'dṛṣṭe vā bāndhave cirāt', meaningHi: 'अथवा वर्षों बाद प्रियजन से मिलकर', meaning: 'or upon seeing a dear friend after long' },
      { term: 'तन्मयो भवेत्', transliteration: 'tanmayo bhavet', meaningHi: 'उसी आनंद-स्रोत में तन्मय हो जाए', meaning: 'merge completely into that bliss' },
    ],
    bhashyaSanskrit: 'विषयानन्दस्यापि मूलभूतं चिदानन्दमनुसन्धाय योगी तन्मयो भवति ॥',
  },
  'vb-116': {
    wordMeanings: [
      { term: 'यत्र यत्र मनो याति', transliteration: 'yatra yatra mano yāti', meaningHi: 'जहाँ-जहाँ चंचल मन जाए', meaning: 'wherever the wandering mind goes' },
      { term: 'बाह्ये वाभ्यन्तरेऽपि वा', transliteration: 'bāhye vābhyantare’pi vā', meaningHi: 'बाहर जगत में या भीतर विचार में', meaning: 'whether outward or inward' },
      { term: 'तत्र तत्र शिवावस्था', transliteration: 'tatra tatra śivāvasthā', meaningHi: 'वहाँ-वहाँ शिव ही विराजमान हैं', meaning: 'right there shines the state of Śiva' },
    ],
    bhashyaSanskrit: 'सर्वव्यापकत्वाच्छिवस्य न कोऽपि देशः यत्र शिवावस्था नास्ति ॥',
  },

  // ─── Spanda Kārikās (Kṣemarāja's Spandanirṇaya) ─────────────────────────────
  'spka-1': {
    wordMeanings: [
      { term: 'उन्मेषनिमेषाभ्याम्', transliteration: 'unmeṣa-nimeṣābhyām', meaningHi: 'चेतना की आँख खुलने व बंद होने मात्र से', meaning: 'by opening and closing of awareness' },
      { term: 'प्रलयोदयौ', transliteration: 'pralayodayau', meaningHi: 'सृष्टि का लय और उदय', meaning: 'dissolution and emergence' },
      { term: 'शक्तिचक्रविभवप्रभवम्', transliteration: 'śakti-cakra-vibhava-prabhavam', meaningHi: 'शक्ति-चक्र के वैभव के स्रोत शिव को', meaning: 'source of the radiant wheel of energies' },
    ],
    bhashyaSanskrit:
      'यस्य उन्मेषे जगतः स्थितिः, निमेषे प्रलयः, तं स्पन्दात्मकं शङ्करं स्तुमः ॥',
  },
  'spka-2-4': {
    wordMeanings: [
      { term: 'शब्दार्थचिन्तासु', transliteration: 'śabdārtha-cintāsu', meaningHi: 'शब्द, अर्थ और विचारों के प्रवाह में', meaning: 'amid thoughts of words and meanings' },
      { term: 'न सावस्था न या शिवः', transliteration: 'na sāvasthā na yā śivaḥ', meaningHi: 'ऐसी कोई अवस्था नहीं जो शिव न हो', meaning: 'no state exists that is not Śiva' },
      { term: 'भोक्तैव भोग्यभावेन', transliteration: 'bhoktaiva bhogya-bhāvena', meaningHi: 'स्वयं भोक्ता (ज्ञाता) ही दृश्य बनकर', meaning: 'the experiencer Himself appearing as the experienced' },
    ],
    bhashyaSanskrit: 'सर्वत्र भोक्तृभोग्यरूपेण एक एव शिवः स्फुरति ॥',
  },
  'spka-2-5': {
    wordMeanings: [
      { term: 'क्रीडात्वेनाखिलं जगत्', transliteration: 'krīḍātvenākhilaṁ jagat', meaningHi: 'संपूर्ण जगत को दिव्य लीला (क्रीड़ा) मानकर', meaning: 'beholding the whole cosmos as sacred play' },
      { term: 'सततं युक्तः', transliteration: 'satataṁ yuktaḥ', meaningHi: 'नित्य शिव-योग में स्थित', meaning: 'ever united in serene yoga' },
      { term: 'जीवन्मुक्तः', transliteration: 'jīvanmuktaḥ', meaningHi: 'जीते-जी पूर्णतः मुक्त', meaning: 'liberated while living' },
    ],
    bhashyaSanskrit: 'जगतः क्रीडात्वदर्शनेन कर्तृत्वक्लेशो निवर्तते, स जीवन्मुक्तः ॥',
  },
};
