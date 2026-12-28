import { type ScriptureVerse } from '../types/shiva';

/**
 * Śvetāśvatara Upaniṣad — Part 1: Śānti-pāṭha + Adhyāya 1 (16 mantras) + Adhyāya 2 (17 mantras)
 * Ancient public-domain Kṛṣṇa Yajurveda canon.
 */
export const SVETASVATARA_PART_1: ScriptureVerse[] = [
  {
    id: 'su-0',
    number: 'Śānti',
    chapter: 'शान्तिपाठः · तैत्तिरीय मङ्गल-प्रार्थना',
    sourceCitation: 'Śvetāśvatara Upaniṣad · Opening Śānti-pāṭha',
    sanskrit:
      'ॐ सह नाववतु । सह नौ भुनक्तु । सह वीर्यं करवावहै ।\nतेजस्वि नावधीतमस्तु मा विद्विषावहै ॥\nॐ शान्तिः शान्तिः शान्तिः ॥',
    transliteration:
      'Oṁ saha nāvavatu | saha nau bhunaktu | saha vīryaṁ karavāvahai | tejasvi nāvadhītam astu mā vidviṣāvahai | Oṁ śāntiḥ śāntiḥ śāntiḥ',
    hindi:
      'परमात्मा हम दोनों (गुरु और शिष्य) की साथ-साथ रक्षा करें, हम दोनों को साथ ही विद्या-फल से पोषित करें, हम साथ मिलकर सामर्थ्यपूर्वक साधना करें; हमारा अध्ययन तेजस्वी हो और हमारे बीच कभी द्वेष न उपजे। ॐ शांति, शांति, शांति।',
    english:
      'May the Divine protect us both together; may He nourish us together; may we work with united vigor. May our study shine bright, and may discord never arise between us. Peace, peace, peace.',
    wordMeanings: [
      { term: 'सह नाववतु', transliteration: 'saha nāvavatu', meaningHi: 'हम दोनों की साथ रक्षा करें', meaning: 'protect us both together' },
      { term: 'वीर्यम्', transliteration: 'vīryam', meaningHi: 'तेज और आध्यात्मिक उत्साह', meaning: 'spiritual strength and vigor' },
      { term: 'मा विद्विषावहै', transliteration: 'mā vidviṣāvahai', meaningHi: 'परस्पर द्वेष कभी न हो', meaning: 'may we never harbor discord' },
    ],
    bhashyaTitle: 'Śvetāśvataropaniṣad Bhāṣya',
    bhashyaAuthor: 'Advaita & Śaiva Vedānta Tradition',
    bhashyaEra: 'Classical Gloss',
    commentaryHi:
      'कृष्ण यजुर्वेद की प्रत्येक उपनिषद् का आरंभ इस गुरु-शिष्य सौहार्द प्रार्थना से होता है ताकि अध्ययन में विनम्रता और मैत्री बनी रहे।',
    commentaryEn:
      'Traditional study opens with mutual goodwill so inquiry unfolds in trust rather than rivalry.',
    practiceNote: 'Begin reading with an unhurried breath and a quiet wish for clarity.',
  },
  // ─── ADHYĀYA 1 (16 mantras) ─────────────────────────────────────────────────
  {
    id: 'su-1-1',
    number: '1.1',
    chapter: 'प्रथम अध्याय · ब्रह्म-जिज्ञासा एवं ब्रह्मचक्र',
    sourceCitation: 'Śvetāśvatara Upaniṣad · Adhyāya 1, Mantra 1',
    sanskrit:
      'ब्रह्मवादिनो वदन्ति ।\nकिं कारणं ब्रह्म कुतः स्म जाता जीवाम केन क्व च सम्प्रतिष्ठाः ।\nअधिष्ठिताः केन सुखेतरेषु वर्तामहे ब्रह्मविदो व्यवस्थाम् ॥ १ ॥',
    transliteration:
      'Brahmavādino vadanti | kiṁ kāraṇaṁ brahma kutaḥ sma jātā jīvāma kena kva ca sampratiṣṭhāḥ | adhiṣṭhitāḥ kena sukhetareṣu vartāmahe brahmavido vyavasthām',
    hindi:
      'ब्रह्मवादी ऋषि प्रश्न करते हैं—इस जगत का मूल कारण ब्रह्म क्या है? हम कहाँ से उत्पन्न हुए हैं? किस शक्ति से जीवित हैं और अंत में किसमें स्थिर होते हैं? किसकी व्यवस्था से हम सुख और दुःख के अनुभवों से गुज़रते हैं?',
    english:
      'Seekers of Brahman inquire: What is the primal cause—is it Brahman? From what are we born, by what do we live, and where do we finally rest? Governed by whom do we move through pleasure and pain?',
    wordMeanings: [
      { term: 'ब्रह्मवादिनः', transliteration: 'brahmavādinaḥ', meaningHi: 'सत्य-जिज्ञासु ऋषिगण', meaning: 'inquirers into ultimate reality' },
      { term: 'किं कारणम्', transliteration: 'kiṁ kāraṇam', meaningHi: 'मूल कारण क्या है', meaning: 'what is the primal cause' },
      { term: 'सम्प्रतिष्ठाः', transliteration: 'sampratiṣṭhāḥ', meaningHi: 'परम विश्रांति-स्थल', meaning: 'final resting ground' },
    ],
    bhashyaTitle: 'Śvetāśvataropaniṣad Bhāṣya',
    bhashyaAuthor: 'Advaita & Śaiva Vedānta Tradition',
    bhashyaEra: 'Classical Gloss',
    commentaryHi:
      'उपनिषद् किसी अंधे सिद्धांत से नहीं, बल्कि मानव-मन के सबसे ईमानदार मूल प्रश्न से खुलती है—हम कौन हैं और हमारा आधार क्या है?',
    commentaryEn:
      'The text opens not with dogma but with honest wonder about origin, sustenance, destiny, and the rhythm of joy and sorrow.',
    practiceNote: 'Hold the simple question “What sustains this breath right now?” for ten quiet seconds.',
  },
  {
    id: 'su-1-2',
    number: '1.2',
    chapter: 'प्रथम अध्याय · ब्रह्म-जिज्ञासा एवं ब्रह्मचक्र',
    sourceCitation: 'Śvetāśvatara Upaniṣad · Adhyāya 1, Mantra 2',
    sanskrit:
      'कालः स्वभावो नियतिर्यदृच्छा भूतानि योनिः पुरुष इति चिन्त्यम् ।\nसंयोग एषां न त्वात्मभावादात्माप्यनीशः सुखदुःखहेतोः ॥ २ ॥',
    transliteration:
      'Kālaḥ svabhāvo niyatir yadṛcchā bhūtāni yoniḥ puruṣa iti cintyam | saṁyoga eṣāṁ na tv ātmabhāvād ātmāpy anīśaḥ sukha-duḥkha-hetoḥ',
    hindi:
      'क्या काल, स्वभाव, नियति, संयोग (यदृच्छा), पंचमहाभूत, प्रकृति या जीव—इनमें से कोई एक कारण है? इन सबका आपसी मेल भी स्वतंत्र चेतन आधार के बिना पर्याप्त नहीं, और जीवात्मा स्वयं भी सुख-दुःख के चक्र पर पूर्ण स्वामी नहीं है।',
    english:
      'Should we take time, inherent nature, destiny, chance, the elements, the womb of matter, or the individual person as the cause? Neither their mere combination nor the finite soul alone holds sovereign mastery over pleasure and pain.',
    wordMeanings: [
      { term: 'कालः', transliteration: 'kālaḥ', meaningHi: 'समय-प्रवाह', meaning: 'time' },
      { term: 'स्वभावः', transliteration: 'svabhāvaḥ', meaningHi: 'वस्तुओं की प्राकृतिक प्रवृत्ति', meaning: 'inherent nature' },
      { term: 'नियतिः', transliteration: 'niyatiḥ', meaningHi: 'निश्चित कर्म-नियम', meaning: 'fixed destiny / order' },
      { term: 'यदृच्छा', transliteration: 'yadṛcchā', meaningHi: 'आकस्मिक संयोग', meaning: 'blind chance' },
    ],
    bhashyaTitle: 'Śvetāśvataropaniṣad Bhāṣya',
    bhashyaAuthor: 'Advaita & Śaiva Vedānta Tradition',
    bhashyaEra: 'Classical Gloss',
    commentaryHi:
      'यहाँ उपनिषद् भौतिकवाद, नियतिवाद और आकस्मिक संयोग-वाद—सभी आंशिक दृष्टियों को तार्किक रूप से परख कर उससे भी गहरे चेतन स्रोत की ओर ले जाती है।',
    commentaryEn:
      'Ancient philosophies—time, nature, fate, chance, elements—are weighed honestly and found incomplete without an underlying conscious ground.',
    practiceNote: 'Notice how much of daily experience happens without your ego claiming sole authorship.',
  },
  {
    id: 'su-1-3',
    number: '1.3',
    chapter: 'प्रथम अध्याय · ब्रह्म-जिज्ञासा एवं ब्रह्मचक्र',
    sourceCitation: 'Śvetāśvatara Upaniṣad · Adhyāya 1, Mantra 3',
    sanskrit:
      'ते ध्यानयोगानुगता अपश्यन्देवात्मशक्तिं स्वगुणैर्निगूढाम् ।\nयः कारणानि निखिलानि तानि कालात्मयुक्तान्यधितिष्ठत्येकः ॥ ३ ॥',
    transliteration:
      'Te dhyānayogānugatā apaśyan devātmaśaktiṁ svaguṇair nigūḍhām | yaḥ kāraṇāni nikhilāni tāni kālātmayuktāny adhitiṣṭhaty ekaḥ',
    hindi:
      'जब ऋषि ध्यान-योग में गहरे उतरे, तब उन्होंने देखा कि देव की आत्म-शक्ति अपने ही गुणों में छिपी हुई है—और वह एकमात्र परम चेतन तत्व काल, जीव और समस्त कारणों का अधिष्ठाता है।',
    english:
      'Turning inward through meditation, the sages beheld the self-power of the Divine concealed within its own qualities—the single sovereign presence presiding over time, soul, and every lesser cause.',
    wordMeanings: [
      { term: 'ध्यानयोगानुगताः', transliteration: 'dhyānayogānugatāḥ', meaningHi: 'गहरे ध्यान-योग में लीन होकर', meaning: 'absorbed in contemplative union' },
      { term: 'देवात्मशक्तिम्', transliteration: 'devātmaśaktim', meaningHi: 'ईश्वर की आंतरिक दिव्य शक्ति', meaning: 'the Divine’s own creative power' },
      { term: 'स्वगुणैर्निगूढाम्', transliteration: 'svaguṇair nigūḍhām', meaningHi: 'सत्त्व-रज-तम गुणों से ढकी हुई', meaning: 'veiled by its own three qualities' },
    ],
    bhashyaTitle: 'Śvetāśvataropaniṣad Bhāṣya',
    bhashyaAuthor: 'Advaita & Śaiva Vedānta Tradition',
    bhashyaEra: 'Classical Gloss',
    commentaryHi:
      'यह उपनिषद् का पहला बड़ा उत्तर है: परम सत्य को केवल बाहरी बहस से नहीं, शांत ध्यान-योग में भीतर की ओर देखकर प्रत्यक्ष अनुभव किया जाता है।',
    commentaryEn:
      'Debate alone cannot resolve the origin of consciousness; insight dawns when inquiry deepens into quiet meditative stillness.',
    practiceNote: 'Soften analytical thinking for thirty seconds and simply feel aware stillness.',
  },
  {
    id: 'su-1-4',
    number: '1.4',
    chapter: 'प्रथम अध्याय · ब्रह्म-जिज्ञासा एवं ब्रह्मचक्र',
    sourceCitation: 'Śvetāśvatara Upaniṣad · Adhyāya 1, Mantra 4',
    sanskrit:
      'तमेकनेमिं त्रिवृतं षोडशान्तं शतार्धारं विंशतिप्रत्यराभिः ।\nअष्टकैः षड्भिर्विश्वरूपैकपाशं त्रिमार्गभेदं द्विनिमित्तैकमोहम् ॥ ४ ॥',
    transliteration:
      'Tam ekanemiṁ trivṛtaṁ ṣoḍaśāntaṁ śatārdhāraṁ viṁśatipratyarābhiḥ | aṣṭakaiḥ ṣaḍbhir viśvarūpaikapāśaṁ trimārgabhedaṁ dvinimittaikamoham',
    hindi:
      'ऋषि उस ब्रह्मचक्र का ध्यान करते हैं—जिसका एक ही घेरा (माया), तीन परतें (तीन गुण), सोलह छोर, पचास आरे, बीस प्रति-आरे, छह अष्टक, विश्वरूप एक पाश, तीन मार्ग (धर्म-अधर्म-ज्ञान) और पाप-पुण्य रूप दो निमित्तों से उपजा एक मोह है।',
    english:
      'They beheld the vast cosmic wheel: one rim, three strands of nature, sixteen components, fifty spokes with twenty counter-spokes, six groups of eight, one boundless cord of forms, three pathways, and a single illusion fed by two impulses.',
    wordMeanings: [
      { term: 'एकनेमिम्', transliteration: 'ekanemim', meaningHi: 'माया-रूपी एक परिधि वाला', meaning: 'having one encompassing rim' },
      { term: 'त्रिवृतम्', transliteration: 'trivṛtam', meaningHi: 'सत्त्व-रज-तम तीन गुणों से लिपटा', meaning: 'threefold in qualities' },
      { term: 'विश्वरूपैकपाशम्', transliteration: 'viśvarūpaikapāśam', meaningHi: 'अनेक रूपों वाला एक कामना-पाश', meaning: 'one snare of manifold forms' },
    ],
    bhashyaTitle: 'Śvetāśvataropaniṣad Bhāṣya',
    bhashyaAuthor: 'Advaita & Śaiva Vedānta Tradition',
    bhashyaEra: 'Classical Gloss',
    commentaryHi:
      'संसार को एक चलते चक्र (ब्रह्मचक्र) के रूप में देखने से साधक उसकी यांत्रिक आवृत्ति पहचानता है और शांत केंद्र की ओर मुड़ता है।',
    commentaryEn:
      'Seeing habit and cosmos as a turning wheel gently invites attention inward to the unmoving axle.',
    practiceNote: 'Watch one repetitive thought cycle turn by without jumping onto its rim.',
  },
  {
    id: 'su-1-5',
    number: '1.5',
    chapter: 'प्रथम अध्याय · ब्रह्म-जिज्ञासा एवं ब्रह्मचक्र',
    sourceCitation: 'Śvetāśvatara Upaniṣad · Adhyāya 1, Mantra 5',
    sanskrit:
      'पञ्चस्रोतोम्बुं पञ्चयोन्युग्रवक्त्रां पञ्चप्राणोर्मिं पञ्चबुद्ध्यादिमूलाम् ।\nपञ्चावर्तां पञ्चदुःखौघवेगां पञ्चाशद्भेदां पञ्चपर्वामधीमः ॥ ५ ॥',
    transliteration:
      'Pañcasrotombuṁ pañcayonyugravaktrāṁ pañcaprāṇormiṁ pañcabuddhyādimūlām | pañcāvartāṁ pañcaduḥkhaughavegāṁ pañcāśadbhedāṁ pañcaparvām adhīmaḥ',
    hindi:
      'हम उस पाँच धाराओं (पाँच ज्ञानेन्द्रियों), पाँच मूल कारणों (महाभूत), पाँच प्राण-लहरों, पाँच बुद्धि-इन्द्रिय मूलों, पाँच भँवरों, पाँच दुःख-प्रवाहों, पचास भेदों और पाँच पर्वों वाली संसार-नदी को विवेक से जानते हैं।',
    english:
      'We contemplate that river of experience fed by five sense-streams, five elemental mouths, five waves of breath, five whirlpools of perception, five currents of sorrow, fifty shades, and five knots of ignorance.',
    wordMeanings: [
      { term: 'पञ्चस्रोतोम्बुम्', transliteration: 'pañcasrotombum', meaningHi: 'पाँच ज्ञानेन्द्रियों के प्रवाह वाली नदी', meaning: 'water flowing through five senses' },
      { term: 'पञ्चप्राणोर्मिम्', transliteration: 'pañcaprāṇormim', meaningHi: 'पाँच प्राण-लहरों से स्पंदित', meaning: 'rippling with five breaths' },
      { term: 'पञ्चावर्ताम्', transliteration: 'pañcāvartām', meaningHi: 'पाँच विषयों के भँवर वाली', meaning: 'turning in five whirlpools' },
    ],
    bhashyaTitle: 'Śvetāśvataropaniṣad Bhāṣya',
    bhashyaAuthor: 'Advaita & Śaiva Vedānta Tradition',
    bhashyaEra: 'Classical Gloss',
    commentaryHi:
      'इन्द्रिय-धाराएँ स्वयं दोषपूर्ण नहीं; केवल उनमें अनजाने बह जाना ही भँवर है। उन्हें साक्षी होकर देखना मुक्ति का पहला चरण है।',
    commentaryEn:
      'Senses and breaths are not enemies; recognizing them clearly as currents frees awareness from being swept away.',
    practiceNote: 'Briefly notice sight, sound, touch, scent, and taste resting quietly in one field.',
  },
  {
    id: 'su-1-6',
    number: '1.6',
    chapter: 'प्रथम अध्याय · ब्रह्म-जिज्ञासा एवं ब्रह्मचक्र',
    sourceCitation: 'Śvetāśvatara Upaniṣad · Adhyāya 1, Mantra 6',
    sanskrit:
      'सर्वाजीवे सर्वसंस्थे बृहन्ते तस्मिन्हंसो भ्राम्यते ब्रह्मचक्रे ।\nपृथगात्मानं प्रेरितारं च मत्वा जुष्टस्ततस्तेनामृतत्वमेति ॥ ६ ॥',
    transliteration:
      'Sarvājīve sarvasaṁsthe bṛhante tasmin haṁso bhrāmyate brahmacakre | pṛthag ātmānaṁ preritāraṁ ca matvā juṣṭas tatas tenāmṛtatvam eti',
    hindi:
      'सभी जीवों के आश्रय इस विशाल ब्रह्मचक्र में जीवात्मा (हंस) भ्रमण करता रहता है। जब वह स्वयं को और प्रेरक परमेश्वर को अलग-अलग जानकर फिर उनकी कृपा का आश्रय लेता है, तब वह अमरत्व को प्राप्त होता है।',
    english:
      'Within this immense wheel sustaining every living being, the soul drifts like a swan. When it initially sees itself apart from the guiding Lord and turns in devotion to Him, cherished by grace it attains immortality.',
    wordMeanings: [
      { term: 'हंसः', transliteration: 'haṁsaḥ', meaningHi: 'घूमता हुआ जीव (चेतन पक्षी)', meaning: 'the individual soul (swan)' },
      { term: 'प्रेरितारम्', transliteration: 'preritāram', meaningHi: 'भीतर से प्रेरणा देने वाले ईश्वर को', meaning: 'the inner guiding Mover' },
      { term: 'जुष्टः', transliteration: 'juṣṭaḥ', meaningHi: 'कृपा एवं प्रेम से स्वीकृत', meaning: 'favored and embraced by grace' },
    ],
    bhashyaTitle: 'Śvetāśvataropaniṣad Bhāṣya',
    bhashyaAuthor: 'Advaita & Śaiva Vedānta Tradition',
    bhashyaEra: 'Classical Gloss',
    commentaryHi:
      'जब जीव मान लेता है कि सब कुछ केवल उसके छोटे अहं से चल रहा है, तभी भटकाव है; प्रेरक स्वामी को पहचानते ही विश्राम और अमरत्व मिलता है।',
    commentaryEn:
      'Confusion begins in imagining the small ego drives the wheel; release opens in trusting the deeper guiding presence.',
    practiceNote: 'Let one worry rest quietly in the sense that something larger holds life.',
  },
  {
    id: 'su-1-7',
    number: '1.7',
    chapter: 'प्रथम अध्याय · ब्रह्म-जिज्ञासा एवं ब्रह्मचक्र',
    sourceCitation: 'Śvetāśvatara Upaniṣad · Adhyāya 1, Mantra 7',
    sanskrit:
      'उद्गीतमेतत्परमं तु ब्रह्म तस्मिंस्त्रयं सुप्रतिष्ठाऽक्षरं च ।\nअत्रान्तरं ब्रह्मविदो विदित्वा लीना ब्रह्मणि तत्परा योनिमुक्ताः ॥ ७ ॥',
    transliteration:
      'Udgītam etat paramaṁ tu brahma tasmiṁs trayaṁ supratiṣṭhākṣaraṁ ca | atrāntaraṁ brahmavido viditvā līnā brahmaṇi tatparā yonimuktāḥ',
    hindi:
      'वेदों ने इसी परम ब्रह्म का गान किया है। उसी में भोक्ता, भोग्य और प्रेरक—तीनों सुप्रतिष्ठित हैं तथा वही अविनाशी आधार है। ब्रह्मज्ञानी इस आंतरिक सत्य को जानकर ब्रह्म में लीन हो जन्म-चक्र से मुक्त हो जाते हैं।',
    english:
      'This supreme Brahman is celebrated throughout sacred chant; within it rest the triad—enjoyer, enjoyed, and mover—as the imperishable foundation. Knowers of Brahman discern this core, merge into it, and become free from rebirth.',
    wordMeanings: [
      { term: 'उद्गीतम्', transliteration: 'udgītam', meaningHi: 'वेदों द्वारा उच्च स्वर में गाया गया', meaning: 'sung aloud in sacred scripture' },
      { term: 'सुप्रतिष्ठा', transliteration: 'supratiṣṭhā', meaningHi: 'दृढ़ एवं अविचल आधार', meaning: 'firm, unshakeable support' },
      { term: 'योनिमुक्ताः', transliteration: 'yonimuktāḥ', meaningHi: 'पुनर्जन्म के बंधन से मुक्त', meaning: 'released from repeated birth' },
    ],
    bhashyaTitle: 'Śvetāśvataropaniṣad Bhāṣya',
    bhashyaAuthor: 'Advaita & Śaiva Vedānta Tradition',
    bhashyaEra: 'Classical Gloss',
    commentaryHi:
      'यहाँ ‘त्रयम्’—जीव, जगत और ईश्वर—तीनों का एक अद्वितीय अधिष्ठान परम ब्रह्म बताया गया है।',
    commentaryEn:
      'Experiencer, world, and Lord are not three competing ultimates; all three abide harmoniously inside one imperishable reality.',
    practiceNote: 'Sense the observer, the room, and the silence uniting them as one field.',
  },
  {
    id: 'su-1-8',
    number: '1.8',
    chapter: 'प्रथम अध्याय · ब्रह्म-जिज्ञासा एवं ब्रह्मचक्र',
    sourceCitation: 'Śvetāśvatara Upaniṣad · Adhyāya 1, Mantra 8',
    sanskrit:
      'संयुक्तमेतत्क्षरमक्षरं च व्यक्ताव्यक्तं भरते विश्वमीशः ।\nअनीशश्चात्मा बध्यते भोक्तृभावाज्ज्ञात्वा देवं मुच्यते सर्वपाशैः ॥ ८ ॥',
    transliteration:
      'Saṁyuktam etat kṣaram akṣaraṁ ca vyaktāvyaktaṁ bharate viśvam īśaḥ | anīśaś cātmā badhyate bhoktṛbhāvāj jñātvā devaṁ mucyate sarvapāśaiḥ',
    hindi:
      'यह संपूर्ण जगत क्षर (नश्वर) और अक्षर (अविनाशी), व्यक्त और अव्यक्त के संयोग से बना है और परमेश्वर इसका भरण-पोषण करते हैं। जीवात्मा ‘मैं भोक्ता हूँ’ इस आसक्ति से बंधता है, पर उस एक देव को जानकर सब पाशों से मुक्त हो जाता है।',
    english:
      'The Lord sustains this whole universe woven of the perishable and imperishable, the seen and unseen. Mistaking itself for a needy enjoyer, the soul feels bound; recognizing the radiant Lord, it drops every fetter.',
    wordMeanings: [
      { term: 'भरते विश्वम्', transliteration: 'bharate viśvam', meaningHi: 'संपूर्ण विश्व को धारण करते हैं', meaning: 'supports and sustains the cosmos' },
      { term: 'भोक्तृभावात्', transliteration: 'bhoktṛbhāvāt', meaningHi: '‘मैं भोगने वाला हूँ’ इस बंधनकारी भाव से', meaning: 'from identifying as the craving enjoyer' },
      { term: 'सर्वपाशैः', transliteration: 'sarvapāśaiḥ', meaningHi: 'अज्ञान व आसक्ति के समस्त बंधनों से', meaning: 'from all binding fetters' },
    ],
    bhashyaTitle: 'Śvetāśvataropaniṣad Bhāṣya',
    bhashyaAuthor: 'Advaita & Śaiva Vedānta Tradition',
    bhashyaEra: 'Classical Gloss',
    commentaryHi:
      'जगत से भागने की नहीं, केवल कर्ता-भोक्ता के छोटे अभिमान को छोड़ने की आवश्यकता है—जानते ही सारे पाश ढीले पड़ जाते हैं।',
    commentaryEn:
      'Bondage is simply identification with grasping; clarity unfastens every knot effortlessly.',
    practiceNote: 'Whenever craving tightens the chest, pause and ask: “Who is trying to hold this?”',
  },
  {
    id: 'su-1-9',
    number: '1.9',
    chapter: 'प्रथम अध्याय · ब्रह्म-जिज्ञासा एवं ब्रह्मचक्र',
    sourceCitation: 'Śvetāśvatara Upaniṣad · Adhyāya 1, Mantra 9',
    sanskrit:
      'ज्ञाज्ञौ द्वावजावीशनीशावजा ह्येका भोक्तृभोग्यार्थयुक्ता ।\nअनन्तश्चात्मा विश्वरूपो ह्यकर्ता त्रयं यदा विन्दते ब्रह्ममेतत् ॥ ९ ॥',
    transliteration:
      'Jñājñau dvāv ajāv īśanīśāv ajā hy ekā bhoktṛbhogyārthayuktā | anantaś cātmā viśvarūpo hy akartā trayaṁ yadā vindate brahmam etat',
    hindi:
      'दोनों अजन्मा हैं—सर्वज्ञ ईश्वर और अल्पज्ञ जीव; तीसरी अजन्मा प्रकृति है जो भोग और अनुभव का क्षेत्र बनती है। अनंत आत्मा विश्वरूप और अकर्ता है; जब साधक इन तीनों को एक ही ब्रह्म के रूप में पहचान लेता है, तभी पूर्ण बोध होता है।',
    english:
      'Two are unborn—the all-knowing Lord and the limited soul; a third, unborn nature, presents the field of experience. When one perceives the infinite, actionless Self pervading all three as one Brahman, realization ripens.',
    wordMeanings: [
      { term: 'ज्ञाज्ञौ', transliteration: 'jñājñau', meaningHi: 'सर्वज्ञ ईश्वर और अल्पज्ञ जीव', meaning: 'the knowing Lord and unknowing soul' },
      { term: 'अजा एका', transliteration: 'ajā ekā', meaningHi: 'एक अजन्मा प्रकृति-शक्ति', meaning: 'the one unborn creative nature' },
      { term: 'अकर्ता', transliteration: 'akartā', meaningHi: 'लेप-रहित एवं अकर्ता आत्मा', meaning: 'untouched non-doer' },
    ],
    bhashyaTitle: 'Śvetāśvataropaniṣad Bhāṣya',
    bhashyaAuthor: 'Advaita & Śaiva Vedānta Tradition',
    bhashyaEra: 'Classical Gloss',
    commentaryHi:
      'यहाँ शैव सिद्धांत के ‘पति-पशु-पाश’ और वेदान्त के ‘एकमेव ब्रह्म’—दोनों का सुंदर सेतु दिखाई देता है।',
    commentaryEn:
      'The verse bridges the threefold Śaiva triad (Lord, soul, matter) cleanly into unitary Upaniṣadic realization.',
    practiceNote: 'Recall that the awareness watching thought stays unstrained and actionless.',
  },
  {
    id: 'su-1-10',
    number: '1.10',
    chapter: 'प्रथम अध्याय · ब्रह्म-जिज्ञासा एवं ब्रह्मचक्र',
    sourceCitation: 'Śvetāśvatara Upaniṣad · Adhyāya 1, Mantra 10',
    sanskrit:
      'क्षरं प्रधानममृताक्षरं हरः क्षरात्मानावीशते देव एकः ।\nतस्याभिध्यानाद्योजनात्तत्त्वभावाद् भूयश्चान्ते विश्वमायानिवृत्तिः ॥ १० ॥',
    transliteration:
      'Kṣaraṁ pradhānam amṛtākṣaraṁ haraḥ kṣarātmānāv īśate deva ekaḥ | tasyābhidhyānād yojanāt tattvabhāvād bhūyaś cānte viśvamāyānivṛttiḥ',
    hindi:
      'प्रधान (प्रकृति) नश्वर है और हर (शिव) अमृत तथा अविनाशी हैं। एक ही देव क्षर प्रकृति और जीवात्मा दोनों के स्वामी हैं। उनके ध्यान, योग और तत्व-भाव से अंततः संपूर्ण विश्व-माया का भ्रम शांत हो जाता है।',
    english:
      'Primal matter is perishable; Hara (Śiva) is immortal and imperishable. The one radiant Lord governs both changing nature and the soul. Through steady contemplation, union, and abiding in truth, all cosmic illusion finally ceases.',
    wordMeanings: [
      { term: 'क्षरं प्रधानम्', transliteration: 'kṣaraṁ pradhānam', meaningHi: 'परिवर्तनशील नश्वर प्रकृति', meaning: 'perishable changing nature' },
      { term: 'अमृताक्षरं हरः', transliteration: 'amṛtākṣaraṁ haraḥ', meaningHi: 'अमर अविनाशी शिव', meaning: 'immortal imperishable Śiva' },
      { term: 'अभिध्यानात्', transliteration: 'abhidhyānāt', meaningHi: 'एकनिष्ठ ध्यान-स्मरण से', meaning: 'through steady contemplation' },
      { term: 'विश्वमायानिवृत्तिः', transliteration: 'viśvamāyānivṛttiḥ', meaningHi: 'संपूर्ण माया-भ्रम की समाप्ति', meaning: 'cessation of all worldly illusion' },
    ],
    bhashyaTitle: 'Śvetāśvataropaniṣad Bhāṣya',
    bhashyaAuthor: 'Advaita & Śaiva Vedānta Tradition',
    bhashyaEra: 'Classical Gloss',
    commentaryHi:
      'यह उपनिषद् में प्रथम स्पष्ट ‘हर’ नाम-निर्देश है—जो अज्ञान हर लेते हैं, उनके निरंतर ध्यान से माया अपने आप विलीन हो जाती है।',
    commentaryEn:
      'Introducing Śiva directly as Hara (“Remover”), the verse maps three gentle stages: meditation, union, and effortless resting in truth.',
    practiceNote: 'Whenever change unsettles the mind, rest softly on the steady witness noticing it.',
  },
  {
    id: 'su-1-11',
    number: '1.11',
    chapter: 'प्रथम अध्याय · ब्रह्म-जिज्ञासा एवं ब्रह्मचक्र',
    sourceCitation: 'Śvetāśvatara Upaniṣad · Adhyāya 1, Mantra 11',
    sanskrit:
      'ज्ञात्वा देवं मुच्यते सर्वपाशैः क्षीणैः क्लेशैर्जन्ममृत्युप्रहाणिः ।\nतदभिध्यानात्त्रितयं देहभेदे विश्वैश्वर्यं केवल आत्मकामः ॥ ११ ॥',
    transliteration:
      'Jñātvā devaṁ mucyate sarvapāśaiḥ kṣīṇaiḥ kleśair janmamṛtyuprahāṇiḥ | tadabhidhyānāt tritayaṁ dehabhede viśvaiśvaryaṁ kevala ātmakāmaḥ',
    hindi:
      'उस देव को पहचानने से सारे बंधन कट जाते हैं, क्लेश क्षीण होकर जन्म-मृत्यु का चक्र रुक जाता है। उनके ध्यान से देहपात के उपरांत साधक समस्त लोकों के ऐश्वर्य से पार होकर अपने शुद्ध आत्मा में ही पूर्ण तृप्त हो जाता है।',
    english:
      'Knowing that radiant Lord breaks every fetter; afflictions fade and the cycle of birth and death ends. Through meditation upon Him, upon leaving the body one transcends even cosmic lordship, fulfilled wholly in the solitary Self.',
    wordMeanings: [
      { term: 'क्षीणैः क्लेशैः', transliteration: 'kṣīṇaiḥ kleśaiḥ', meaningHi: 'राग-द्वेष आदि क्लेशों के शांत होने पर', meaning: 'with afflictions worn away' },
      { term: 'केवलः', transliteration: 'kevalaḥ', meaningHi: 'अद्वितीय एवं पूर्ण स्वतंत्र', meaning: 'solitary and completely free' },
      { term: 'आत्मकामः', transliteration: 'ātmakāmaḥ', meaningHi: 'स्वयं की आत्मा में ही पूर्ण संतुष्ट', meaning: 'content solely in the Self' },
    ],
    bhashyaTitle: 'Śvetāśvataropaniṣad Bhāṣya',
    bhashyaAuthor: 'Advaita & Śaiva Vedānta Tradition',
    bhashyaEra: 'Classical Gloss',
    commentaryHi:
      '‘आत्मकामः’ वह अवस्था है जहाँ किसी बाहरी प्राप्ति की तृष्णा नहीं बचती—अपना स्वरूप ही असीम आनंद बन जाता है।',
    commentaryEn:
      'True fulfillment needs no extra acquisition; it shines as simple contentment with Being itself.',
    practiceNote: 'Pause for one breath asking nothing from the next moment.',
  },
  {
    id: 'su-1-12',
    number: '1.12',
    chapter: 'प्रथम अध्याय · ब्रह्म-जिज्ञासा एवं ब्रह्मचक्र',
    sourceCitation: 'Śvetāśvatara Upaniṣad · Adhyāya 1, Mantra 12',
    sanskrit:
      'एतज्ज्ञेयं नित्यमेवात्मसंस्थं नातः परं वेदितव्यं हि किञ्चित् ।\nभोक्ता भोग्यं प्रेरितारं च मत्वा सर्वं प्रोक्तं त्रिविधं ब्रह्ममेतत् ॥ १२ ॥',
    transliteration:
      'Etaj jñeyaṁ nityam evātmasaṁsthaṁ nātaḥ paraṁ veditavyaṁ hi kiñcit | bhoktā bhogyaṁ preritāraṁ ca matvā sarvaṁ proktaṁ trividhaṁ brahmam etat',
    hindi:
      'जो जानने योग्य परम सत्य है वह सदा अपनी ही आत्मा में स्थित है; इससे परे कुछ और जानने को शेष नहीं। भोक्ता, भोग्य और प्रेरक—इन तीनों रूपों में जो कुछ कहा गया है वह सब यही एक ब्रह्म है।',
    english:
      'This alone is worth knowing, abiding perpetually within your own Self; beyond it nothing remains to be known. Enjoyer, enjoyed, and inner mover—all three have been declared as this single Brahman.',
    wordMeanings: [
      { term: 'आत्मसंस्थम्', transliteration: 'ātmasaṁstham', meaningHi: 'स्वयं की आत्मा में सदा स्थित', meaning: 'ever dwelling inside the Self' },
      { term: 'नातः परम्', transliteration: 'nātaḥ param', meaningHi: 'इससे उच्च कोई और सत्य नहीं', meaning: 'nothing higher beyond this' },
      { term: 'त्रिविधं ब्रह्म', transliteration: 'trividhaṁ brahma', meaningHi: 'तीन रूपों में प्रकाशित एक ब्रह्म', meaning: 'one Brahman seen threefold' },
    ],
    bhashyaTitle: 'Śvetāśvataropaniṣad Bhāṣya',
    bhashyaAuthor: 'Advaita & Śaiva Vedānta Tradition',
    bhashyaEra: 'Classical Gloss',
    commentaryHi:
      'संपूर्ण वेदान्त की यात्रा बाहर से भीतर की है: जिसे हम दूर खोज रहे थे, वह सदैव जानने वाले के सबसे निकट था।',
    commentaryEn:
      'The entire search folds peacefully back toward the one looking.',
    practiceNote: 'Let attention rest gently on the simple fact of being aware right here.',
  },
  {
    id: 'su-1-13',
    number: '1.13',
    chapter: 'प्रथम अध्याय · ब्रह्म-जिज्ञासा एवं ब्रह्मचक्र',
    sourceCitation: 'Śvetāśvatara Upaniṣad · Adhyāya 1, Mantra 13',
    sanskrit:
      'वह्नेर्यथा योनिगतस्य मूर्तिर्न दृश्यते नैव च लिङ्गनाशः ।\nस भूय एवेन्धनयोनिगृह्यस्तद्वोभयं वै प्रणवेन देहे ॥ १३ ॥',
    transliteration:
      'Vahner yathā yonigatasya mūrtir na dṛśyate naiva ca liṅganāśaḥ | sa bhūya evendhanayonigṛhyas tad vobhayaṁ vai praṇavena dehe',
    hindi:
      'जैसे लकड़ी में छिपी अग्नि का आकार बाहर से नहीं दिखता पर उसका अस्तित्व नष्ट भी नहीं होता—वह फिर से मंथन से प्रकट हो जाती है—ठीक वैसे ही ॐकार के ध्यान-मंथन से इस शरीर में परमात्मा प्रत्यक्ष प्रकट हो जाते हैं।',
    english:
      'Just as fire latent inside wood shows no visible flame yet never ceases to exist—reappearing when kindled by friction—so too is the Divine realized within the body through the resonance of Oṁ (Praṇava).',
    wordMeanings: [
      { term: 'योनिगतस्य वह्नेः', transliteration: 'yonigatasya vahneḥ', meaningHi: 'लकड़ी में गुप्त रूप से छिपी अग्नि', meaning: 'fire hidden inside its source-wood' },
      { term: 'प्रणवेन', transliteration: 'praṇavena', meaningHi: 'ॐकार के ध्यान-नाद द्वारा', meaning: 'by means of the syllable Oṁ' },
    ],
    bhashyaTitle: 'Śvetāśvataropaniṣad Bhāṣya',
    bhashyaAuthor: 'Advaita & Śaiva Vedānta Tradition',
    bhashyaEra: 'Classical Gloss',
    commentaryHi:
      'अग्नि पहले से मौजूद है—केवल उसे जगाने की विधि चाहिए। यही शांत आत्मविश्वास हर साधक को निराशा से मुक्त करता है।',
    commentaryEn:
      'We are never creating sacred light from scratch; we are simply uncovering what already waits within.',
    practiceNote: 'Hum a single gentle “Oṁ” and feel the quiet warmth lingering after the sound.',
  },
  {
    id: 'su-1-14',
    number: '1.14',
    chapter: 'प्रथम अध्याय · ब्रह्म-जिज्ञासा एवं ब्रह्मचक्र',
    sourceCitation: 'Śvetāśvatara Upaniṣad · Adhyāya 1, Mantra 14',
    sanskrit:
      'स्वदेहमरणिं कृत्वा प्रणवं चोत्तरारणिम् ।\nध्याननिर्मथनाभ्यासाद्देवं पश्यन्निगूढवत् ॥ १४ ॥',
    transliteration:
      'Svadeham araṇiṁ kṛtvā praṇavaṁ cottarāraṇim | dhyānanirmathanābhyāsād devaṁ paśyan nigūḍhavat',
    hindi:
      'अपने शरीर को नीचे की अरणि (काष्ठ) और प्रणव (ॐकार) को ऊपर की अरणि बनाकर निरंतर ध्यान-मंथन के अभ्यास से साधक अपने भीतर गुप्त छिपे हुए देव का साक्षात्कार करता है।',
    english:
      'Making one’s own body the lower fire-stick and Oṁ the upper stick, through steady churning of meditation one perceives the hidden Divine shining within.',
    wordMeanings: [
      { term: 'अरणिम्', transliteration: 'araṇim', meaningHi: 'अग्नि मंथन की पवित्र लकड़ी', meaning: 'kindling fire-stick' },
      { term: 'ध्याननिर्मथनाभ्यासात्', transliteration: 'dhyānanirmathanābhyāsāt', meaningHi: 'ध्यान के निरंतर अभ्यास-मंथन से', meaning: 'through patient friction of meditation' },
      { term: 'निगूढवत्', transliteration: 'nigūḍhavat', meaningHi: 'गूढ़ रूप से भीतर छिपे हुए', meaning: 'like something deeply concealed' },
    ],
    bhashyaTitle: 'Śvetāśvataropaniṣad Bhāṣya',
    bhashyaAuthor: 'Advaita & Śaiva Vedānta Tradition',
    bhashyaEra: 'Classical Gloss',
    commentaryHi:
      'बिना बाहरी यज्ञशाला के भी हर साधक का शरीर और ॐकार स्वयं अग्नि-मंथन की जीवंत यज्ञ-विधि है।',
    commentaryEn:
      'The entire Vedic fire ritual becomes completely inward: posture is the base, Oṁ is the spark, and steady attention lights the flame.',
    practiceNote: 'Sit upright comfortably and let a quiet mental “Oṁ” meet the rise of each breath.',
  },
  {
    id: 'su-1-15',
    number: '1.15',
    chapter: 'प्रथम अध्याय · ब्रह्म-जिज्ञासा एवं ब्रह्मचक्र',
    sourceCitation: 'Śvetāśvatara Upaniṣad · Adhyāya 1, Mantra 15',
    sanskrit:
      'तिलेषु तैलं दधिनीव सर्पिरापः स्रोतःस्वरणीषु चाग्निः ।\nएवमात्माऽत्मनि गृह्यतेऽसौ सत्येनैनं तपसा योऽनुपश्यति ॥ १५ ॥',
    transliteration:
      'Tileṣu tailaṁ dadhinīva sarpir āpaḥ srotaḥsv araṇīṣu cāgniḥ | evam ātmātmani gṛhyate’sau satyenainaṁ tapasā yo’nupaśyati',
    hindi:
      'जैसे तिलों में तेल, दही में घी, झरनों की भूमि में जल और लकड़ी में अग्नि छिपी रहती है—उसी प्रकार सत्य और तप के द्वारा देखने वाले को परमात्मा अपनी ही आत्मा के भीतर प्रत्यक्ष मिल जाता है।',
    english:
      'As oil lies within sesame seeds, butter within curds, water beneath dry riverbeds, and fire inside timber—so is the Self discovered within oneself by whoever looks with truthfulness and gentle discipline.',
    wordMeanings: [
      { term: 'तिलेषु तैलम्', transliteration: 'tileṣu tailam', meaningHi: 'तिलों के भीतर समाया तेल', meaning: 'oil hidden in sesame' },
      { term: 'दधिनीव सर्पिः', transliteration: 'dadhinīva sarpiḥ', meaningHi: 'दही में छुपा हुआ घृत', meaning: 'ghee concealed in curd' },
      { term: 'सत्येन तपसा', transliteration: 'satyena tapasā', meaningHi: 'सत्यनिष्ठा और शांत आत्म-संयम से', meaning: 'through truth and steady practice' },
    ],
    bhashyaTitle: 'Śvetāśvataropaniṣad Bhāṣya',
    bhashyaAuthor: 'Advaita & Śaiva Vedānta Tradition',
    bhashyaEra: 'Classical Gloss',
    commentaryHi:
      'ये चार सुंदर उपमाएँ बताती हैं कि प्रत्येक वस्तु में सार छिपा होता है; सत्य-आचरण और तपस्या केवल ऊपर का आवरण शांत करते हैं।',
    commentaryEn:
      'Four homely kitchen and nature images assure the seeker that awakening is natural extraction—not unnatural force.',
    practiceNote: 'Value honesty over effort today; truth quietly clarifies the heart like churning cream.',
  },
  {
    id: 'su-1-16',
    number: '1.16',
    chapter: 'प्रथम अध्याय · ब्रह्म-जिज्ञासा एवं ब्रह्मचक्र',
    sourceCitation: 'Śvetāśvatara Upaniṣad · Adhyāya 1, Mantra 16',
    sanskrit:
      'सर्वव्यापिनमात्मानं क्षीरे सर्पिरिवार्पितम् ।\nआत्मविद्यातपोमूलं तद्ब्रह्मोपनिषत्परं तद्ब्रह्मोपनिषत्परमिति ॥ १६ ॥',
    transliteration:
      'Sarvavyāpinam ātmānaṁ kṣīre sarpir ivārpitam | ātmavidyātapomūlaṁ tad brahmopaniṣatparam tad brahmopaniṣatparam iti',
    hindi:
      'दूध में व्याप्त घी के समान सब में समाए हुए उस सर्वव्यापी आत्मा को जानो—यही आत्मविद्या और तप का मूल आधार है तथा यही उपनिषदों का परम ब्रह्म-सत्य है।',
    english:
      'That all-pervading Self rests within everything like ghee diffused through milk—the very root of Self-knowledge and discipline, the supreme truth of all Upaniṣads.',
    wordMeanings: [
      { term: 'क्षीरे सर्पिरिव', transliteration: 'kṣīre sarpir iva', meaningHi: 'दूध में सर्वत्र समाये घी की भाँति', meaning: 'like clarified butter diffused in milk' },
      { term: 'आत्मविद्यातपोमूलम्', transliteration: 'ātmavidyātapomūlam', meaningHi: 'आत्मज्ञान और साधना का मूल आधार', meaning: 'root of wisdom and discipline' },
    ],
    bhashyaTitle: 'Śvetāśvataropaniṣad Bhāṣya',
    bhashyaAuthor: 'Advaita & Śaiva Vedānta Tradition',
    bhashyaEra: 'Classical Gloss',
    commentaryHi:
      'अंतिम वाक्य की द्विरुक्ति प्रथम अध्याय के पूरा होने और इस ज्ञान के परम महत्व की मुहर है।',
    commentaryEn:
      'The closing repetition seals the first chapter: reality is not distant from ordinary life—it is the richness quietly suffusing it.',
    practiceNote: 'Pause softly and feel awareness permeating the whole body like warmth in milk.',
  },

  // ─── ADHYĀYA 2 (17 mantras) ─────────────────────────────────────────────────
  {
    id: 'su-2-1',
    number: '2.1',
    chapter: 'द्वितीय अध्याय · ध्यान-योग एवं प्रकाश-संकेत',
    sourceCitation: 'Śvetāśvatara Upaniṣad · Adhyāya 2, Mantra 1',
    sanskrit:
      'युञ्जानः प्रथमं मनस्तत्त्वाय सविता धियः ।\nअग्नेर्ज्योतिर्निचाय्य पृथिव्या अध्याभरत् ॥ १ ॥',
    transliteration:
      'Yuñjānaḥ prathamaṁ manas tattvāya savitā dhiyaḥ | agner jyotir nicāyya pṛthivyā adhyābharat',
    hindi:
      'तत्व-दर्शन के लिए सर्वप्रथम अपने मन और बुद्धि को एकाग्र करते हुए प्रेरक सविता-देव ने अग्नि के दिव्य प्रकाश को पहचानकर उसे पृथ्वी-तत्व से ऊपर धारण किया।',
    english:
      'First yoking mind and intelligence toward truth, Savitṛ discerned the bright flame of inner fire and lifted it above the earthly frame.',
    wordMeanings: [
      { term: 'युञ्जानः', transliteration: 'yuñjānaḥ', meaningHi: 'एकाग्रता से जोड़ते हुए', meaning: 'yoking and gathering' },
      { term: 'सविता', transliteration: 'savitā', meaningHi: 'प्रेरणा देने वाला दिव्य प्रकाश-स्रोत', meaning: 'the impelling luminous deity' },
      { term: 'अग्नेर्ज्योतिः', transliteration: 'agner jyotiḥ', meaningHi: 'जाग्रत चेतना-अग्नि का प्रकाश', meaning: 'radiance of inner fire' },
    ],
    bhashyaTitle: 'Śvetāśvataropaniṣad Bhāṣya',
    bhashyaAuthor: 'Advaita & Śaiva Vedānta Tradition',
    bhashyaEra: 'Classical Gloss',
    commentaryHi:
      'द्वितीय अध्याय वैदिक गायत्री-सविता प्रार्थनाओं से योग-मार्ग का शुभारंभ करता है—मन का समाहित होना ही ध्यान की पहली सीढ़ी है।',
    commentaryEn:
      'Chapter 2 opens with classic Vedic prayers to Savitṛ, honoring illumination before teaching posture and breath.',
    practiceNote: 'Gather scattered attention gently to the center between your eyebrows.',
  },
  {
    id: 'su-2-2',
    number: '2.2',
    chapter: 'द्वितीय अध्याय · ध्यान-योग एवं प्रकाश-संकेत',
    sourceCitation: 'Śvetāśvatara Upaniṣad · Adhyāya 2, Mantra 2',
    sanskrit:
      'युक्तेन मनसा वयं देवस्य सवितुः सवे ।\nसुवर्गेयाय शक्त्या ॥ २ ॥',
    transliteration:
      'Yuktena manasā vayaṁ devasya savituḥ save | suvargeyāya śaktyā',
    hindi:
      'हम एकाग्र एवं शांत मन से सविता देव की दिव्य प्रेरणा में अपनी संपूर्ण सामर्थ्य सहित परम प्रकाशमय आनंद-लोक की ओर प्रवृत्त हों।',
    english:
      'With collected mind, under the auspicious impulse of radiant Savitṛ, may we strive with all our strength toward the realm of light.',
    wordMeanings: [
      { term: 'युक्तेन मनसा', transliteration: 'yuktena manasā', meaningHi: 'संयमित एवं शांत मन द्वारा', meaning: 'with harmonized mind' },
      { term: 'सवितुः सवे', transliteration: 'savituḥ save', meaningHi: 'सविता देव की शुभ प्रेरणा से', meaning: 'under the guiding impulse of Savitṛ' },
    ],
    bhashyaTitle: 'Śvetāśvataropaniṣad Bhāṣya',
    bhashyaAuthor: 'Advaita & Śaiva Vedānta Tradition',
    bhashyaEra: 'Classical Gloss',
    commentaryHi:
      'प्रयास और कृपा का मिलन यहाँ सुंदर ढंग से दिखता है—साधक का युक्त मन और ईश्वर की शुभ प्रेरणा।',
    commentaryEn:
      'Steady personal effort and graceful divine inspiration walk side by side.',
    practiceNote: 'Align today’s energy with one luminous, uplifting purpose.',
  },
  {
    id: 'su-2-3',
    number: '2.3',
    chapter: 'द्वितीय अध्याय · ध्यान-योग एवं प्रकाश-संकेत',
    sourceCitation: 'Śvetāśvatara Upaniṣad · Adhyāya 2, Mantra 3',
    sanskrit:
      'युक्त्वाय मनसा देवान्सुवर्यतो धिया दिवम् ।\nबृहज्ज्योतिः करिष्यतः सविता प्रसुवाति तान् ॥ ३ ॥',
    transliteration:
      'Yuktvāya manasā devān suvaryato dhiyā divam | bṛhaj jyotiḥ kariṣyataḥ savitā prasuvāti tān',
    hindi:
      'जो साधक मन और बुद्धि से इंद्रिय-देवताओं को परम प्रकाश की ओर जोड़कर महान ज्योति को प्रकट करने में लगे हैं, उन्हें सविता देव शुभ प्रेरणा प्रदान करें।',
    english:
      'Those who harmonize their faculties through mind and insight—moving skyward to unveil the vast Light—may Savitṛ gently impel them forward.',
    wordMeanings: [
      { term: 'देवान्', transliteration: 'devān', meaningHi: 'इन्द्रिय-शक्तियों व दिव्य गुणों को', meaning: 'the luminous sense-powers' },
      { term: 'बृहज्ज्योतिः', transliteration: 'bṛhaj jyotiḥ', meaningHi: 'महान अखंड आत्म-प्रकाश', meaning: 'the vast inner radiance' },
    ],
    bhashyaTitle: 'Śvetāśvataropaniṣad Bhāṣya',
    bhashyaAuthor: 'Advaita & Śaiva Vedānta Tradition',
    bhashyaEra: 'Classical Gloss',
    commentaryHi:
      'जब आँख, कान और मन एक दिशा में शांत हो जाते हैं, तब स्वयं भीतर का बृहत् प्रकाश खिल उठता है।',
    commentaryEn:
      'Unified senses stop pulling outward and naturally amplify inner stillness.',
    practiceNote: 'Rest eyes and ears softly inward as if listening inside a calm room.',
  },
  {
    id: 'su-2-4',
    number: '2.4',
    chapter: 'द्वितीय अध्याय · ध्यान-योग एवं प्रकाश-संकेत',
    sourceCitation: 'Śvetāśvatara Upaniṣad · Adhyāya 2, Mantra 4',
    sanskrit:
      'युञ्जते मन उत युञ्जते धियो विप्रा विप्रस्य बृहतो विपश्चितः ।\nवि होत्रा दधे वयुनाविदेक इन्मही देवस्य सवितुः परिष्टुतिः ॥ ४ ॥',
    transliteration:
      'Yuñjate mana uta yuñjate dhiyo viprā viprasya bṛhato vipaścitaḥ | vi hotrā dadhe vayunāvid eka in mahī devasya savituḥ pariṣṭutiḥ',
    hindi:
      'ज्ञानवान साधक उस महान सर्वज्ञ परमात्मा में अपना मन और बुद्धि जोड़ते हैं। वह एक सर्वद्रष्टा स्वयं ही समस्त अर्पणों को धारण करता है—ऐसे सविता देव की महिमा अत्यंत विशाल है।',
    english:
      'The wise yoke mind and intellect to that vast, all-seeing Spirit. The single knower arranges every offering; great indeed is the praise of luminous Savitṛ.',
    wordMeanings: [
      { term: 'विप्राः', transliteration: 'viprāḥ', meaningHi: 'मेधावी और जागरूक साधक', meaning: 'inspired wise seekers' },
      { term: 'वयुनाविद्', transliteration: 'vayunāvid', meaningHi: 'समस्त ज्ञान व मार्ग के एकमात्र ज्ञाता', meaning: 'knower of all inner wisdom' },
    ],
    bhashyaTitle: 'Śvetāśvataropaniṣad Bhāṣya',
    bhashyaAuthor: 'Advaita & Śaiva Vedānta Tradition',
    bhashyaEra: 'Classical Gloss',
    commentaryHi:
      'हमारी एकाग्रता भी वास्तव में उसी सर्वज्ञ चेतना के सहारे स्थिर होती है—यही कृतज्ञ स्मरण साधना को कोमल बनाता है।',
    commentaryEn:
      'Even the mind’s ability to concentrate draws nourishment from the wider awareness welcoming it.',
    practiceNote: 'Release forceful effort; simply let awareness rest in its own ease.',
  },
  {
    id: 'su-2-5',
    number: '2.5',
    chapter: 'द्वितीय अध्याय · ध्यान-योग एवं प्रकाश-संकेत',
    sourceCitation: 'Śvetāśvatara Upaniṣad · Adhyāya 2, Mantra 5',
    sanskrit:
      'युजे वां ब्रह्म पूर्व्यं नमोभिर्विश्लोक एतु पथ्येव सूरेः ।\nशृण्वन्तु विश्वे अमृतस्य पुत्रा आ ये धामानि दिव्यानि तस्थुः ॥ ५ ॥',
    transliteration:
      'Yuje vāṁ brahma pūrvyaṁ namobhir viśloka etu pathyeva sūreḥ | śṛṇvantu viśve amṛtasya putrā ā ye dhāmāni divyāni tasthuḥ',
    hindi:
      'मैं नमनपूर्वक प्राचीन ब्रह्म-विद्या को तुम्हारे चित्त से जोड़ता हूँ; यह स्तुति ऋषि के मार्ग की भाँति सर्वत्र पहुँचे। हे अमृत के संतानो! तुम सब—जो दिव्य लोकों में स्थित हो—इस परम सत्य को सुनो।',
    english:
      'With reverence I unite you to the ancient wisdom; may this song travel cleanly like a seer’s path. Hear me, all children of immortality—every being abiding in luminous realms!',
    wordMeanings: [
      { term: 'ब्रह्म पूर्व्यम्', transliteration: 'brahma pūrvyaṁ', meaningHi: 'अनादि प्राचीन सत्य-ज्ञान', meaning: 'the primordial sacred wisdom' },
      { term: 'अमृतस्य पुत्राः', transliteration: 'amṛtasya putrāḥ', meaningHi: 'अमर चैतन्य के दिव्य संतान', meaning: 'children of immortality' },
    ],
    bhashyaTitle: 'Śvetāśvataropaniṣad Bhāṣya',
    bhashyaAuthor: 'Advaita & Śaiva Vedānta Tradition',
    bhashyaEra: 'Classical Gloss',
    commentaryHi:
      '“शृण्वन्तु विश्वे अमृतस्य पुत्राः”—वेदों के सबसे उज्ज्वल उद्घोषों में से एक, जो हर मनुष्य को पापी नहीं बल्कि अमर प्रकाश का अधिकारी मानता है।',
    commentaryEn:
      '“Children of immortality” stands among the most uplifting greetings in all Indian scripture—calling every seeker back to innate nobility.',
    practiceNote: 'Remember your deepest identity is not limitation, but quiet luminous life.',
  },
  {
    id: 'su-2-6',
    number: '2.6',
    chapter: 'द्वितीय अध्याय · ध्यान-योग एवं प्रकाश-संकेत',
    sourceCitation: 'Śvetāśvatara Upaniṣad · Adhyāya 2, Mantra 6',
    sanskrit:
      'अग्निर्यत्राभिमथ्यते वायुर्यत्राधिरुध्यते ।\nसोमो यत्रातिरिच्यते तत्र सञ्जायते मनः ॥ ६ ॥',
    transliteration:
      'Agnir yatrābhimathyate vāyur yatrādhirudhyate | somo yatrātiricyate tatra sañjāyate manaḥ',
    hindi:
      'जहाँ ज्ञान की अग्नि का मंथन होता है, जहाँ प्राण-वायु को शांत रूप से संयत किया जाता है और जहाँ अमृत-रस (सोम) की धारा उमड़ती है—वहीं निर्मल और पूर्ण समाहित मन का जन्म होता है।',
    english:
      'Where inner fire is kindled, where the breath-wind is softly stilled, and where the cool nectar of Soma overflows—there is born the luminous, awakened mind.',
    wordMeanings: [
      { term: 'वायुः अधिरुध्यते', transliteration: 'vāyuḥ adhirudhyate', meaningHi: 'प्राण-वायु शांत और संयत होती है', meaning: 'the breath grows serene and held' },
      { term: 'सोमः अतिरिच्यते', transliteration: 'somaḥ atiricyate', meaningHi: 'आनंदमय सोम-रस उमड़ता है', meaning: 'cooling blissful Soma overflows' },
    ],
    bhashyaTitle: 'Śvetāśvataropaniṣad Bhāṣya',
    bhashyaAuthor: 'Advaita & Śaiva Vedānta Tradition',
    bhashyaEra: 'Classical Gloss',
    commentaryHi:
      'तप की अग्नि, शांत प्राणायाम और भीतर की सरस शांति—तीनों का संगम ही शुद्ध ध्यान-मन को जन्म देता है।',
    commentaryEn:
      'Warmth of dedication, gentle breath, and cooling inner delight ripen meditation naturally.',
    practiceNote: 'Allow a natural quiet pause at the top and bottom of three slow breaths.',
  },
  {
    id: 'su-2-7',
    number: '2.7',
    chapter: 'द्वितीय अध्याय · ध्यान-योग एवं प्रकाश-संकेत',
    sourceCitation: 'Śvetāśvatara Upaniṣad · Adhyāya 2, Mantra 7',
    sanskrit:
      'सवित्रा प्रसवेन जुषेत ब्रह्म पूर्व्यम् ।\nयत्र योनिं कृणवसे न हि ते पूर्तमक्षिपत् ॥ ७ ॥',
    transliteration:
      'Savitrā prasavena juṣeta brahma pūrvyam | yatra yoniṁ kṛṇavase na hi te pūrtam akṣipat',
    hindi:
      'सविता देव की कृपा-प्रेरणा से उस प्राचीन ब्रह्म की सेवा-उपासना करो; जब तुम उसी को अपना निवास बना लोगे, तो तुम्हारे पूर्व शुभ कर्म व्यर्थ नहीं होंगे—वे तुम्हारे उत्कर्ष का पथ प्रशस्त करेंगे।',
    english:
      'Under Savitṛ’s guiding grace, cherish the ancient Brahman. Once you make it your home, none of your prior noble deeds will ever slip away unfulfilled.',
    wordMeanings: [
      { term: 'योनिं कृणवसे', transliteration: 'yoniṁ kṛṇavase', meaningHi: 'अपना स्थायी आश्रय व घर बनाओ', meaning: 'make it your abiding shelter' },
      { term: 'पूर्तम्', transliteration: 'pūrtam', meaningHi: 'पूर्व में किए गए शुभ व सेवा कर्म', meaning: 'good works and merit' },
    ],
    bhashyaTitle: 'Śvetāśvataropaniṣad Bhāṣya',
    bhashyaAuthor: 'Advaita & Śaiva Vedānta Tradition',
    bhashyaEra: 'Classical Gloss',
    commentaryHi:
      'सच्चे अभ्यास में किया गया कोई भी छोटा शुभ प्रयत्न कभी नष्ट नहीं होता।',
    commentaryEn:
      'Every honest moment of kindness or stillness quietly compounds into lasting depth.',
    practiceNote: 'Trust that even two calm minutes today nourish long-term inner peace.',
  },
  {
    id: 'su-2-8',
    number: '2.8',
    chapter: 'द्वितीय अध्याय · ध्यान-योग एवं प्रकाश-संकेत',
    sourceCitation: 'Śvetāśvatara Upaniṣad · Adhyāya 2, Mantra 8',
    sanskrit:
      'त्रिरुन्नतं स्थाप्य समं शरीरं हृदीन्द्रियाणि मनसा सन्निवेश्य ।\nब्रह्मोडुपेन प्रतरेत विद्वान्स्रोतांसि सर्वाणि भयानकानि ॥ ८ ॥',
    transliteration:
      'Trirunnataṁ sthāpya samaṁ śarīraṁ hṛdīndriyāṇi manasā sanniveśya | brahmoḍupena pratareta vidvān srotāṁsi sarvāṇi bhayānakāni',
    hindi:
      'तीन अंगों (वक्ष, ग्रीवा और मस्तक) को सीधा व सम रखकर, समस्त इंद्रियों को मन के साथ हृदय में समाहित करके साधक ब्रह्म-रूपी नौका (ॐकार) द्वारा संसार के सभी भयावह प्रवाहों को आसानी से पार कर लेता है।',
    english:
      'Holding the three parts—chest, neck, and head—straight and balanced, gathering the senses inward with the mind into the heart, the wise cross every turbulent current aboard the raft of Brahman.',
    wordMeanings: [
      { term: 'त्रिरुन्नतम्', transliteration: 'trirunnatam', meaningHi: 'छाती, गर्दन और सिर तीनों को सीधा रखते हुए', meaning: 'chest, neck, and head aligned upright' },
      { term: 'हृदीन्द्रियाणि', transliteration: 'hṛdīndriyāṇi', meaningHi: 'इन्द्रियों को हृदय-स्थान में समेटकर', meaning: 'drawing senses gently into the heart' },
      { term: 'ब्रह्मोडुपेन', transliteration: 'brahmoḍupena', meaningHi: 'प्रणव/ब्रह्म-रूपी नौका से', meaning: 'by the boat of Brahman' },
    ],
    bhashyaTitle: 'Śvetāśvataropaniṣad Bhāṣya',
    bhashyaAuthor: 'Advaita & Śaiva Vedānta Tradition',
    bhashyaEra: 'Classical Gloss',
    commentaryHi:
      'उपनिषद् साहित्य में ध्यान-आसन और प्रत्याहार का यह सबसे स्पष्ट और व्यावहारिक निर्देश माना जाता है।',
    commentaryEn:
      'This single verse gives timeless, ergonomic guidance for seated meditation: dignified upright spine, soft heart-centered awareness.',
    practiceNote: 'Lengthen your spine softly—crown balanced above neck and heart—and relax the shoulders.',
  },
  {
    id: 'su-2-9',
    number: '2.9',
    chapter: 'द्वितीय अध्याय · ध्यान-योग एवं प्रकाश-संकेत',
    sourceCitation: 'Śvetāśvatara Upaniṣad · Adhyāya 2, Mantra 9',
    sanskrit:
      'प्राणान्प्रपीड्येह स युक्तचेष्टः क्षीणे प्राणे नासिकयोच्छ्वसीत ।\nदुष्टाश्वयुक्तमिव वाहमेनं विद्वान्मनो धारयेताप्रमत्तः ॥ ९ ॥',
    transliteration:
      'Prāṇān prapīḍyeha sa yuktaceṣṭaḥ kṣīṇe prāṇe nāsikayocchvasīta | duṣṭāśvayuktam iva vāham enaṁ vidvān mano dhārayetāpramattaḥ',
    hindi:
      'संयमित चेष्टा वाला साधक यहाँ प्राणों का कोमल नियमन कर नासिका से धीमे-धीमे श्वास-प्रश्वास करे। जैसे कुशल सारथी चंचल घोड़ों से जुड़े रथ को साधता है, वैसे ही विवेकपूर्वक इस चंचल मन को सावधानी से स्थिर रखे।',
    english:
      'Regulating the breaths gently with measured rhythm, breathing softly through the nostrils, let the attentive seeker steady the mind without force—like a calm driver guiding spirited horses.',
    wordMeanings: [
      { term: 'युक्तचेष्टः', transliteration: 'yuktaceṣṭaḥ', meaningHi: 'संतुलित और शांत गति वाला', meaning: 'moderate and harmonized in action' },
      { term: 'दुष्टाश्वयुक्तमिव', transliteration: 'duṣṭāśvayuktam iva', meaningHi: 'बेकाबू घोड़ों से जुते रथ की भाँति', meaning: 'like a chariot yoked to restless horses' },
      { term: 'अप्रमत्तः', transliteration: 'apramattaḥ', meaningHi: 'सजग एवं निरंतर सावधान', meaning: 'heedful and gently alert' },
    ],
    bhashyaTitle: 'Śvetāśvataropaniṣad Bhāṣya',
    bhashyaAuthor: 'Advaita & Śaiva Vedānta Tradition',
    bhashyaEra: 'Classical Gloss',
    commentaryHi:
      'न जबरदस्ती, न आलस्य—साधना धीमे, लयबद्ध और सजग श्वास-नियमन का नाम है।',
    commentaryEn:
      'Quiet attentiveness outperforms harsh willpower when calming a restless mind.',
    practiceNote: 'Exhale through the nose slightly longer than you inhale for four gentle cycles.',
  },
  {
    id: 'su-2-10',
    number: '2.10',
    chapter: 'द्वितीय अध्याय · ध्यान-योग एवं प्रकाश-संकेत',
    sourceCitation: 'Śvetāśvatara Upaniṣad · Adhyāya 2, Mantra 10',
    sanskrit:
      'समे शुचौ शर्करावह्निवालुकाविवर्जिते शब्दजलाश्रयादिभिः ।\nमनोनुकूले न तु चक्षुपीडने गुहानिवाताश्रयणे प्रयोजयेत् ॥ १० ॥',
    transliteration:
      'Same śucau śarkarāvahnivālukāvivarjite śabdajalāśrayādibhiḥ | manonukūle na tu cakṣupīḍane guhānivātāśrayaṇe prayojayet',
    hindi:
      'समतल, स्वच्छ, कंकड़-अग्नि-बालू से रहित, कानों को न चुभने वाले जल-ध्वनि आदि से शांत, नेत्रों को सुखद और गुफा या पवन-अवरुद्ध शांत स्थान में बैठकर ध्यान-अभ्यास करना चाहिए।',
    english:
      'Practice meditation in a level, clean, sheltered place free of pebbles, fire, and shifting sand—gentle to the eyes, soothing with soft natural quiet, shielded from harsh gusts like a peaceful cave.',
    wordMeanings: [
      { term: 'समे शुचौ', transliteration: 'same śucau', meaningHi: 'समतल एवं पवित्र स्वच्छ स्थान में', meaning: 'even and clean ground' },
      { term: 'मनोनुकूले', transliteration: 'manonukūle', meaningHi: 'मन को शांति और अनुकूलता देने वाले', meaning: 'pleasant and calming to the mind' },
      { term: 'निवाताश्रयणे', transliteration: 'nivātāśrayaṇe', meaningHi: 'तेज़ हवा से सुरक्षित शांत आश्रय', meaning: 'sheltered from harsh wind' },
    ],
    bhashyaTitle: 'Śvetāśvataropaniṣad Bhāṣya',
    bhashyaAuthor: 'Advaita & Śaiva Vedānta Tradition',
    bhashyaEra: 'Classical Gloss',
    commentaryHi:
      'प्राचीन ऋषियों की संवेदनशीलता देखिए—साधना का स्थान कठोर पीड़ा का नहीं बल्कि आँखों और मन की सहज कोमलता का होना चाहिए।',
    commentaryEn:
      'The Upaniṣad encourages gentleness: a tidy, restful corner invites steadiness far better than forced austerity.',
    practiceNote: 'Clear one small quiet corner at home solely for calm reading or breathing.',
  },
  {
    id: 'su-2-11',
    number: '2.11',
    chapter: 'द्वितीय अध्याय · ध्यान-योग एवं प्रकाश-संकेत',
    sourceCitation: 'Śvetāśvatara Upaniṣad · Adhyāya 2, Mantra 11',
    sanskrit:
      'नीहारधूमार्कानिलानलानां खद्योतविद्युत्स्फटिकशशीनाम् ।\nएतानि रूपाणि पुरःसराणि ब्रह्मण्यभिव्यक्तिकराणि योगे ॥ ११ ॥',
    transliteration:
      'Nīhāradhūmārkānilānalānāṁ khadyotavidyutsphaṭikaśaśīnām | etāni rūpāṇi puraḥsarāṇi brahmaṇy abhivyaktikarāṇi yoge',
    hindi:
      'योग-साधना में ब्रह्म के साक्षात्कार से पूर्व प्रारंभिक चिह्नों के रूप में कोहरा, धुआँ, सूर्य, पवन, अग्नि, जुगनू, बिजली, स्फटिक और चंद्रमा जैसी सूक्ष्म प्रकाश-आभाएँ अनुभव होती हैं।',
    english:
      'In the unfolding of yoga, early luminous glimpses precede full realization—resembling mist, smoke, sunlight, wind, flame, firefly sparks, lightning flashes, clear crystal, and gentle moonlight.',
    wordMeanings: [
      { term: 'नीहारधूम', transliteration: 'nīhāradhūma', meaningHi: 'कोहरे और धुएँ जैसी सूक्ष्म आभा', meaning: 'mist and soft smoke' },
      { term: 'खद्योतविद्युत्', transliteration: 'khadyotavidyut', meaningHi: 'जुगनू और बिजली जैसी क्षणिक चमक', meaning: 'firefly and lightning flashes' },
      { term: 'स्फटिकशशीनाम्', transliteration: 'sphaṭikaśaśīnām', meaningHi: 'स्फटिक और चंद्रमा जैसी शीतल ज्योति', meaning: 'crystal and cool moon glow' },
    ],
    bhashyaTitle: 'Śvetāśvataropaniṣad Bhāṣya',
    bhashyaAuthor: 'Advaita & Śaiva Vedānta Tradition',
    bhashyaEra: 'Classical Gloss',
    commentaryHi:
      'ये नौ प्रकाश-संकेत मार्ग के मील के पत्थर हैं—इनमें उलझकर न रुकें, इन्हें शांत साक्षी बनकर देखते हुए आगे बढ़ें।',
    commentaryEn:
      'Inner lights are encouraging milestones rather than the final goal; notice them warmly without grasping.',
    practiceNote: 'Let passing thoughts or inner sensations appear and dissolve like soft mist.',
  },
  {
    id: 'su-2-12',
    number: '2.12',
    chapter: 'द्वितीय अध्याय · ध्यान-योग एवं प्रकाश-संकेत',
    sourceCitation: 'Śvetāśvatara Upaniṣad · Adhyāya 2, Mantra 12',
    sanskrit:
      'पृथिव्यप्तेजोऽनिलखे समुत्थिते पञ्चात्मके योगगुणे प्रवृत्ते ।\nन तस्य रोगो न जरा न मृत्युः प्राप्तस्य योगाग्निमयं शरीरम् ॥ १२ ॥',
    transliteration:
      'Pṛthivyaptejo’nilakhe samutthite pañcātmake yogaguṇe pravṛtte | na tasya rogo na jarā na mṛtyuḥ prāptasya yogāgnimayaṁ śarīram',
    hindi:
      'जब पृथ्वी, जल, अग्नि, वायु और आकाश—इन पाँच महाभूतों के योग-गुण जाग्रत हो जाते हैं, तब योगाग्निमय देह प्राप्त साधक रोग, जरा और मृत्यु के भय से ऊपर उठ जाता है।',
    english:
      'When the yogic qualities of earth, water, fire, air, and space awaken in harmony, the seeker imbued with the fire of yoga rises beyond fear of illness, decay, and death.',
    wordMeanings: [
      { term: 'पञ्चात्मके', transliteration: 'pañcātmake', meaningHi: 'पाँच महाभूतों के संतुलन से युक्त', meaning: 'woven of five balanced elements' },
      { term: 'योगाग्निमयं शरीरम्', transliteration: 'yogāgnimayaṁ śarīram', meaningHi: 'योग-तेज से शुद्ध एवं प्रकाशमय देह', meaning: 'body radiant with yogic fire' },
    ],
    bhashyaTitle: 'Śvetāśvataropaniṣad Bhāṣya',
    bhashyaAuthor: 'Advaita & Śaiva Vedānta Tradition',
    bhashyaEra: 'Classical Gloss',
    commentaryHi:
      'पाँच तत्वों की शुद्धि से शरीर और चित्त हल्का, लचीला और भयमुक्त अनुभव होने लगता है।',
    commentaryEn:
      'Harmony of the five elements frees awareness from heavy bodily anxiety.',
    practiceNote: 'Sense stillness as open sky (ākāśa) holding the warmth of your breath.',
  },
  {
    id: 'su-2-13',
    number: '2.13',
    chapter: 'द्वितीय अध्याय · ध्यान-योग एवं प्रकाश-संकेत',
    sourceCitation: 'Śvetāśvatara Upaniṣad · Adhyāya 2, Mantra 13',
    sanskrit:
      'लघुत्वमारोग्यमलोलुपत्वं वर्णप्रसादं स्वरसौष्ठवं च ।\nगन्धः शुभो मूत्रपुरीषमल्पं योगप्रवृत्तिं प्रथमां वदन्ति ॥ १३ ॥',
    transliteration:
      'Laghutvam ārogyam alolupatvaṁ varṇaprasādaṁ svarasauṣṭhavaṁ ca | gandhaḥ śubho mūtrapurīṣam alpaṁ yogapravṛttiṁ prathamāṁ vadanti',
    hindi:
      'शरीर में हल्कापन, निरोगता, तृष्णा का अभाव, मुख पर निर्मल कांति, मधुर स्वर, सुखद प्राकृतिक गंध और मलों की अल्पता—ऋषि इन्हें योग-साधना के प्रथम शुभ फल बताते हैं।',
    english:
      'Lightness of body, steady health, freedom from greed, radiant complexion, clear sweet voice, pleasant freshness, and balanced digestion—these are spoken of as the earliest fruits of sincere yoga.',
    wordMeanings: [
      { term: 'लघुत्वम्', transliteration: 'laghutvam', meaningHi: 'शरीर एवं मन का सुखद हल्कापन', meaning: 'ease and lightness' },
      { term: 'अलोलुपत्वम्', transliteration: 'alolupatvam', meaningHi: 'अतिरिक्त लोभ व चंचलता की शांति', meaning: 'non-greed / contentment' },
      { term: 'स्वरसौष्ठवम्', transliteration: 'svarasauṣṭhavam', meaningHi: 'मधुर एवं संतुलित वाणी', meaning: 'clarity and grace of voice' },
    ],
    bhashyaTitle: 'Śvetāśvataropaniṣad Bhāṣya',
    bhashyaAuthor: 'Advaita & Śaiva Vedānta Tradition',
    bhashyaEra: 'Classical Gloss',
    commentaryHi:
      'यहाँ चमत्कारों को नहीं, बल्कि सरल स्वास्थ्य, शांत वाणी और संतोष को योग का वास्तविक प्रारंभिक प्रमाण बताया गया है।',
    commentaryEn:
      'Genuine spiritual growth shows up first in kindness, steadiness, contentment, and simple health—never in spectacle.',
    practiceNote: 'Let your voice soften slightly during your next conversation.',
  },
  {
    id: 'su-2-14',
    number: '2.14',
    chapter: 'द्वितीय अध्याय · ध्यान-योग एवं प्रकाश-संकेत',
    sourceCitation: 'Śvetāśvatara Upaniṣad · Adhyāya 2, Mantra 14',
    sanskrit:
      'यथैव बिम्बं मृदयोपलिप्तं तेजोमयं भ्राजते तत्सुधान्तम् ।\nतद्वाऽऽत्मतत्त्वं प्रसमीक्ष्य देही एकः कृतार्थो भवते वीतशोकः ॥ १४ ॥',
    transliteration:
      'Yathaiva bimbaṁ mṛdayopaliptaṁ tejomayaṁ bhrājate tat sudhāntam | tad vātmatattvaṁ prasamīkṣya dehī ekaḥ kṛtārtho bhavate vītaśokaḥ',
    hindi:
      'जैसे मिट्टी से ढका हुआ स्वर्ण-दर्पण स्वच्छ होते ही तेज के साथ चमक उठता है, ठीक वैसे ही शुद्ध आत्म-तत्व को पहचानकर देही साधक अद्वितीय कृतार्थ और शोक-रहित हो जाता है।',
    english:
      'Just as a bright mirror coated in dust shines brilliantly once gently wiped clean, so does the embodied soul become fulfilled and sorrow-free upon beholding the luminous truth of the Self.',
    wordMeanings: [
      { term: 'बिम्बं मृदयोपलिप्तम्', transliteration: 'bimbaṁ mṛdayopaliptam', meaningHi: 'मिट्टी से ढका स्वर्ण या दर्पण', meaning: 'mirror/orb covered with clay' },
      { term: 'कृतार्थः वीतशोकः', transliteration: 'kṛtārthaḥ vītaśokaḥ', meaningHi: 'पूर्ण सफल और शोक से मुक्त', meaning: 'fulfilled and free from grief' },
    ],
    bhashyaTitle: 'Śvetāśvataropaniṣad Bhāṣya',
    bhashyaAuthor: 'Advaita & Śaiva Vedānta Tradition',
    bhashyaEra: 'Classical Gloss',
    commentaryHi:
      'धूल हटने पर दर्पण नया नहीं बनता—उसकी चमक सदा वहीं थी; यही साधना की सबसे बड़ी सांत्वना है।',
    commentaryEn:
      'Polishing removes only dust; radiance already belongs to the mirror itself.',
    practiceNote: 'Treat distracting habits as harmless dust rather than flaws in your true nature.',
  },
  {
    id: 'su-2-15',
    number: '2.15',
    chapter: 'द्वितीय अध्याय · ध्यान-योग एवं प्रकाश-संकेत',
    sourceCitation: 'Śvetāśvatara Upaniṣad · Adhyāya 2, Mantra 15',
    sanskrit:
      'यदात्मतत्त्वेन तु ब्रह्मतत्त्वं दीपोपमेनेह युक्तः प्रपश्येत् ।\nअजं ध्रुवं सर्वतत्त्वैर्विशुद्धं ज्ञात्वा देवं मुच्यते सर्वपाशैः ॥ १५ ॥',
    transliteration:
      'Yadātmatattvena tu brahmatattvaṁ dīpopameneha yuktaḥ prapaśyet | ajaṁ dhruvaṁ sarvatattvair viśuddhaṁ jñātvā devaṁ mucyate sarvapāśaiḥ',
    hindi:
      'जब समाहित साधक दीपक के समान प्रकाशित आत्म-तत्व के द्वारा अजन्मा, ध्रुव और सब तत्वों से विशुद्ध ब्रह्म-तत्व का प्रत्यक्ष दर्शन कर लेता है, तब वह सब बंधनों से मुक्त हो जाता है।',
    english:
      'When, like a steady lamp revealing a room, the harmonized seeker beholds the truth of Brahman through the truth of the Self—unborn, enduring, pure beyond all elements—all fetters dissolve.',
    wordMeanings: [
      { term: 'दीपोपमेन', transliteration: 'dīpopamena', meaningHi: 'प्रज्वलित दीपक की भाँति स्पष्ट', meaning: 'bright and clear like a lamp' },
      { term: 'अजं ध्रुवम्', transliteration: 'ajaṁ dhruvam', meaningHi: 'अजन्मा और सदा अविचल', meaning: 'unborn and unwavering' },
    ],
    bhashyaTitle: 'Śvetāśvataropaniṣad Bhāṣya',
    bhashyaAuthor: 'Advaita & Śaiva Vedānta Tradition',
    bhashyaEra: 'Classical Gloss',
    commentaryHi:
      'आत्मज्ञान वह दीपक है जिसके उजाले में अज्ञान का पुराना भय पल भर में मिट जाता है।',
    commentaryEn:
      'One steady lamp dispels darkness that accumulated over ages.',
    practiceNote: 'Imagine a calm, flicker-free flame resting quietly behind the heart.',
  },
  {
    id: 'su-2-16',
    number: '2.16',
    chapter: 'द्वितीय अध्याय · ध्यान-योग एवं प्रकाश-संकेत',
    sourceCitation: 'Śvetāśvatara Upaniṣad · Adhyāya 2, Mantra 16',
    sanskrit:
      'एषो ह देवः प्रदिशोऽनु सर्वाः पूर्वो ह जातः स उ गर्भे अन्तः ।\nस एव जातः स जनिष्यमाणः प्रत्यङ्जनास्तिष्ठति सर्वतोमुखः ॥ १६ ॥',
    transliteration:
      'Eṣo ha devaḥ pradiśo’nu sarvāḥ pūrvo ha jātaḥ sa u garbhe antaḥ | sa eva jātaḥ sa janiṣyamāṇaḥ pratyaṅ janās tiṣṭhati sarvatomukhaḥ',
    hindi:
      'यही देव समस्त दिशाओं में व्याप्त हैं, सृष्टि से पूर्व प्रकट हैं और प्रत्येक गर्भ के भीतर स्थित हैं। जो जन्म ले चुका और जो आने वाला है वह सब यही हैं—प्रत्येक प्राणी के भीतर मुख किए हुए सर्वतोमुख परमात्मा।',
    english:
      'This very God fills every direction; born before all, He abides inside the womb. All that has been born and all yet to come are He—standing inward within every being, facing every quarter.',
    wordMeanings: [
      { term: 'प्रत्यङ्जनाः', transliteration: 'pratyaṅ janāḥ', meaningHi: 'प्रत्येक प्राणी के भीतर अंतरात्मा रूप में स्थित', meaning: 'facing inward inside every being' },
      { term: 'सर्वतोमुखः', transliteration: 'sarvatomukhaḥ', meaningHi: 'सब दिशाओं में देखने वाले', meaning: 'facing every direction at once' },
    ],
    bhashyaTitle: 'Śvetāśvataropaniṣad Bhāṣya',
    bhashyaAuthor: 'Advaita & Śaiva Vedānta Tradition',
    bhashyaEra: 'Classical Gloss',
    commentaryHi:
      'समय, दिशा और हर नया जीवन एक ही देव की उपस्थिति से स्पंदित हैं।',
    commentaryEn:
      'Every face you meet and every horizon you behold turns out to be the same inward presence.',
    practiceNote: 'Silently greet the next person you see as a dwelling of the same awareness.',
  },
  {
    id: 'su-2-17',
    number: '2.17',
    chapter: 'द्वितीय अध्याय · ध्यान-योग एवं प्रकाश-संकेत',
    sourceCitation: 'Śvetāśvatara Upaniṣad · Adhyāya 2, Mantra 17',
    sanskrit:
      'यो देवोऽग्नौ योऽप्सु यो विश्वं भुवनमाविवेश ।\nय ओषधीषु यो वनस्पतिषु तस्मै देवाय नमो नमः ॥ १७ ॥',
    transliteration:
      'Yo devo’gnau yo’psu yo viśvaṁ bhuvanam āviveśa | ya oṣadhīṣu yo vanaspatiṣu tasmai devāya namo namaḥ',
    hindi:
      'जो देव अग्नि में हैं, जो जल में हैं, जिन्होंने संपूर्ण विश्व-भुवन में प्रवेश कर रखा है, जो औषधियों और विशाल वृक्षों में विराजमान हैं—उन परम देव शिव को बारंबार नमन है।',
    english:
      'To that radiant God who dwells in fire and water, who pervades the entire universe, who lives in herbs and mighty trees—salutations again and again.',
    wordMeanings: [
      { term: 'अग्नौ अप्सु', transliteration: 'agnau apsu', meaningHi: 'अग्नि और जल दोनों तत्वों में', meaning: 'within fire and waters' },
      { term: 'ओषधीषु वनस्पतिषु', transliteration: 'oṣadhīṣu vanaspatiṣu', meaningHi: 'औषधियों और वन-वृक्षों में', meaning: 'in healing herbs and forest trees' },
      { term: 'नमो नमः', transliteration: 'namo namaḥ', meaningHi: 'बारंबार श्रद्धापूर्ण प्रणाम', meaning: 'repeated reverent salutation' },
    ],
    bhashyaTitle: 'Śvetāśvataropaniṣad Bhāṣya',
    bhashyaAuthor: 'Advaita & Śaiva Vedānta Tradition',
    bhashyaEra: 'Classical Gloss',
    commentaryHi:
      'द्वितीय अध्याय के अंत में ध्यान की परिपक्वता प्रकृति के प्रति गहरे प्रणाम में खिलती है—हर लौ, जल-बूंद और हरा पत्ता मंदिर बन जाता है।',
    commentaryEn:
      'Mature meditation overflows naturally into reverence for flame, rain, leaf, and forest.',
    practiceNote: 'Offer silent thanks when drinking water or stepping beneath open trees.',
  },
];
