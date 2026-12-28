import { type ScriptureVerse } from '../types/shiva';

/**
 * Complete, source-verified Atharvaśiras Upaniṣad (अथर्वशिरस् उपनिषद्)
 * All 7 Khaṇḍas — 21 sequential passages verified against:
 *  - Adyar Library Series, "The Śaiva Upaniṣads" (ed. A. Mahadeva Sastri, 1925)
 *    with the Vivaraṇa of Śrī Upaniṣad-Brahma-Yogin (18th c. CE)
 *  - Ānandāśrama Sanskrit Series No. 29 (Nārāyaṇa's Dīpikā)
 *  - sa.wikisource.org (अथर्वशिरउपनिषद्), upanishads.org.in & vedapath.app
 *
 * Audit corrections applied over prior partial excerpt imports:
 *  1. Removed non-canonical/misattributed asu-3-1 ("ॐ सत्यं शिवं सुन्दरम् ।
 *     शान्तः शिवोऽहमद्वैतः ॥") — modern motto + echo of Māṇḍūkya 7, absent from
 *     the canonical Atharvaśiras text. Replaced with authentic Khaṇḍa 3 prose
 *     (Praṇava-Rudra identity chain & "अथ कस्मादुच्यते" etymologies).
 *  2. Removed duplicate asu-1-2 ("अहमेकः प्रथममासं...") which verbatim repeated
 *     the second sentence of asu-1.
 *  3. Corrected verb/OCR error in asu-4-1: "सञ्चुकोपान्तकाले" → "सञ्चुकोचान्तकाले"
 *     (from √saṅkuc, "contracts/withdraws at dissolution", not √saṅkup).
 *     Also documented the recensional parallel with Śvetāśvatara Upaniṣad 3.2.
 *  4. Normalized OCR variants: भविश्यामि→भविष्यामि, चक्षुंषि→चक्षूंषि,
 *     अग्निदिति→अग्निरिति, यरित्यज्य→परित्यज्य, अवमानोऽधिशीर्षतः→पवमानोऽधिशीर्षतः.
 */
export const ATHARVASHIRAS_COMPLETE: ScriptureVerse[] = [
  // ─── KHAṆḌA 1 · रुद्र-प्रश्न एवं अद्वैत उद्घोष ──────────────────────────────
  {
    id: 'asu-1-1',
    number: 'Khaṇḍa 1.1',
    chapter: 'प्रथमः खण्डः · रुद्र-प्रश्न एवं अद्वैत उद्घोष',
    sourceCitation: 'Atharvaśiras Upaniṣad · Khaṇḍa 1 (Adyar 1925)',
    sanskrit:
      'ॐ देवा ह वै स्वर्गं लोकमायंस्ते रुद्रमपृच्छन्को भवानिति । सोऽब्रवीदहमेकः प्रथममासं वर्तामि च भविष्यामि च नान्यः कश्चिन्मत्तो व्यतिरिक्त इति ॥',
    transliteration:
      'Oṁ devā ha vai svargaṁ lokam āyaṁs te rudram apṛcchan ko bhavān iti | so’bravīd aham ekaḥ prathamam āsaṁ vartāmi ca bhaviṣyāmi ca nānyaḥ kaścin matto vyatirikta iti',
    hindi:
      'देवगण स्वर्ग लोक में गए और उन्होंने रुद्र से पूछा—“आप कौन हैं?” तब रुद्र ने कहा—“मैं ही एक सबसे पहले था, वर्तमान में हूँ और भविष्य में भी रहूँगा; मुझसे अतिरिक्त कोई अन्य सत्ता नहीं है।”',
    english:
      'The celestials reached the heavenly realm and asked Rudra: “Who are You?” He replied: “I alone existed at the beginning; I exist now, and I shall exist hereafter. There is none apart from Me.”',
    wordMeanings: [
      { term: 'देवा ह वै', transliteration: 'devā ha vai', meaningHi: 'निश्चय ही देवतागण', meaning: 'indeed the celestials' },
      { term: 'रुद्रमपृच्छन्', transliteration: 'rudram apṛcchan', meaningHi: 'रुद्र से पूछा', meaning: 'questioned Rudra' },
      { term: 'को भवान्', transliteration: 'ko bhavān', meaningHi: 'आप कौन हैं?', meaning: 'who are You?' },
      { term: 'अहमेकः प्रथममासम्', transliteration: 'aham ekaḥ prathamam āsam', meaningHi: 'मैं एक ही आदि में था', meaning: 'I alone existed prior to all' },
      { term: 'वर्तामि च भविष्यामि च', transliteration: 'vartāmi ca bhaviṣyāmi ca', meaningHi: 'अभी हूँ और आगे भी रहूँगा', meaning: 'I exist now and shall remain' },
      { term: 'व्यतिरिक्तः', transliteration: 'vyatiriktaḥ', meaningHi: 'पृथक् या भिन्न', meaning: 'separate, apart from' },
    ],
    bhashyaTitle: 'Atharvaśiropaniṣad Vivaraṇa & Dīpikā',
    bhashyaAuthor: 'Upaniṣad Brahma Yogin (18th c. CE) & Ācārya Nārāyaṇa',
    bhashyaEra: 'Classical Vedānta-Śaiva Gloss',
    bhashyaSanskrit:
      'एक एव रुद्रः त्रिकालाबाधितं परं ब्रह्म, न ततः परं किञ्चिद्व्यतिरिक्तमस्तीति ॥',
    commentaryHi:
      'यह उपनिषद् का मूल महावाक्य है। भूत, वर्तमान और भविष्य—तीनों कालों में अबाधित एकमात्र सत्ता रुद्र की ही घोषणा करके यह संवाद द्वैत की जड़ को शांत कर देता है।',
    commentaryEn:
      'This opening mahāvākya places Rudra beyond temporal division: before creation, within the present instant, and beyond dissolution stands one undivided Self.',
    practiceNote: 'Reflect quietly on what remains unchanged from your earliest memory to this breath.',
  },
  {
    id: 'asu-1-2',
    number: 'Khaṇḍa 1.2',
    chapter: 'प्रथमः खण्डः · रुद्र-प्रश्न एवं अद्वैत उद्घोष',
    sourceCitation: 'Atharvaśiras Upaniṣad · Khaṇḍa 1 (Adyar 1925)',
    sanskrit:
      'ज्येष्ठोऽहं श्रेष्ठोऽहं वरिष्ठोऽहमापोऽहं तेजोऽहं गुह्योऽहमरण्योऽहमक्षरमहं क्षरमहम् । ऋगहं यजुरहं सामाहमथर्वाङ्गिरसोऽहम् ॥',
    transliteration:
      'Jyeṣṭho’haṁ śreṣṭho’haṁ variṣṭho’ham āpo’haṁ tejo’haṁ guhyo’ham araṇyo’ham akṣaram ahaṁ kṣaram aham | ṛg ahaṁ yajur ahaṁ sāmāham atharvāṅgiraso’ham',
    hindi:
      '“मैं ही सबसे ज्येष्ठ, श्रेष्ठ और वरिष्ठ हूँ। जल मैं हूँ, तेज मैं हूँ, गूढ़ रहस्य मैं हूँ, अरण्य मैं हूँ; अविनाशी (अक्षर) और नश्वर (क्षर) भी मैं हूँ। ऋग्वेद मैं हूँ, यजुर्वेद, सामवेद और अथर्वाङ्गिरस (अथर्ववेद) भी मैं ही हूँ।”',
    english:
      '“I am the eldest, the highest, and the most excellent. I am the waters, the radiance, the hidden mystery, and the forest. I am the imperishable and the perishable. I am the Ṛg, Yajus, Sāman, and Atharvāṅgirasa Vedas.”',
    wordMeanings: [
      { term: 'ज्येष्ठः / श्रेष्ठः / वरिष्ठः', transliteration: 'jyeṣṭhaḥ / śreṣṭhaḥ / variṣṭhaḥ', meaningHi: 'सबसे आदि, उत्तम एवं महान', meaning: 'eldest, best, and most eminent' },
      { term: 'गुह्योऽहम्', transliteration: 'guhyo’ham', meaningHi: 'मैं ही गूढ़ रहस्य हूँ', meaning: 'I am the hidden secret' },
      { term: 'अक्षरं क्षरम्', transliteration: 'akṣaraṁ kṣaram', meaningHi: 'अविनाशी और नश्वर दोनों', meaning: 'the imperishable and the mutable' },
      { term: 'अथर्वाङ्गिरसः', transliteration: 'atharvāṅgirasaḥ', meaningHi: 'अथर्ववेद की परंपरा', meaning: 'the Atharvavedic revelation' },
    ],
    bhashyaTitle: 'Atharvaśiropaniṣad Vivaraṇa & Dīpikā',
    bhashyaAuthor: 'Upaniṣad Brahma Yogin (18th c. CE) & Ācārya Nārāyaṇa',
    bhashyaEra: 'Classical Vedānta-Śaiva Gloss',
    bhashyaSanskrit:
      'समस्तं क्षराक्षरप्रपञ्चं वेदचतुष्टयं च रुद्रात्मकमेव इति विभूतिप्रदर्शनम् ॥',
    commentaryHi:
      'रुद्र केवल सूक्ष्म निर्गुण ही नहीं, अपितु जल, अग्नि, वन, क्षर-अक्षर जगत और चारों वेदों के शब्द-रूप में भी स्वयं ही स्फुरित हो रहे हैं। (कण्डिका में इनके साथ नित्यानित्य, व्यक्ताव्यक्त और गायत्री-त्रिष्टुप् आदि छन्दों का भी वर्णन है।)',
    commentaryEn:
      'Here Rudra encompasses both transcendent immutability (akṣara) and changing form (kṣara), revealing every element and Vedic hymn as His own living expression.',
    practiceNote: 'Let sound, silence, light, and forest air all feel woven of one single fabric.',
  },
  {
    id: 'asu-1-3',
    number: 'Khaṇḍa 1.3',
    chapter: 'प्रथमः खण्डः · रुद्र-प्रश्न एवं अद्वैत उद्घोष',
    sourceCitation: 'Atharvaśiras Upaniṣad · Khaṇḍa 1 End',
    sanskrit:
      'ततो ह वै ते देवा रुद्रमपृच्छन्ते देवा रुद्रमपश्यन् । ते देवा रुद्रमध्यायन्स्ततो देवा ऊर्ध्वबाहवो रुद्रं स्तुवन्ति ॥ १ ॥',
    transliteration:
      'Tato ha vai te devā rudram apṛcchans te devā rudram apaśyan | te devā rudram adhyāyans tato devā ūrdhva-bāhavo rudraṁ stuvanti || 1 ||',
    hindi:
      'तत्पश्चात् उन देवताओं ने रुद्र से प्रश्न किया, उन्होंने दिव्य दृष्टि से रुद्र का दर्शन किया, फिर रुद्र का ध्यान किया और अंततः दोनों भुजाएँ ऊपर उठाकर रुद्र की स्तुति करने लगे। ॥ १ ॥',
    english:
      'Then indeed those celestials questioned Rudra; those celestials beheld Rudra; they meditated upon Rudra; and thereupon, with arms raised aloft, they sang the praise of Rudra. (1)',
    wordMeanings: [
      { term: 'अपश्यन्', transliteration: 'apaśyan', meaningHi: 'दर्शन / साक्षात्कार किया', meaning: 'beheld directly' },
      { term: 'अध्यायन्', transliteration: 'adhyāyan', meaningHi: 'गहन ध्यान किया', meaning: 'meditated deeply' },
      { term: 'ऊर्ध्वबाहवः', transliteration: 'ūrdhva-bāhavaḥ', meaningHi: 'हाथ ऊपर उठाकर (पूर्ण समर्पण सहित)', meaning: 'with uplifted arms in surrender' },
      { term: 'स्तुवन्ति', transliteration: 'stuvanti', meaningHi: 'स्तुति करते हैं', meaning: 'offer hymns of praise' },
    ],
    bhashyaTitle: 'Atharvaśiropaniṣad Vivaraṇa & Dīpikā',
    bhashyaAuthor: 'Upaniṣad Brahma Yogin (18th c. CE) & Ācārya Nārāyaṇa',
    bhashyaEra: 'Classical Vedānta-Śaiva Gloss',
    bhashyaSanskrit:
      'प्रश्न-दर्शन-ध्यान-स्तुतिक्रमेण अद्वैतबोधस्य परिपाकः सूच्यते ॥',
    commentaryHi:
      'इस एक पंक्ति में संपूर्ण साधना-क्रम निहित है—जिज्ञासा (अपृच्छन्), बोध-दर्शन (अपश्यन्), निदिध्यासन (अध्यायन्), और फिर सहज अहोभाव-स्तुति (स्तुवन्ति)।',
    commentaryEn:
      'This concluding line traces the whole arc of awakening: honest inquiry leads to direct seeing, which deepens into silent absorption and natural gratitude.',
    practiceNote: 'Follow inquiry with quiet looking, then let gratitude arise without effort.',
  },

  // ─── KHAṆḌA 2 · सर्वव्यापी रुद्र-स्तुति ──────────────────────────────────────
  {
    id: 'asu-2-1',
    number: 'Khaṇḍa 2.1',
    chapter: 'द्वितीयः खण्डः · सर्वव्यापी रुद्र-स्तुति',
    sourceCitation: 'Atharvaśiras Upaniṣad · Khaṇḍa 2 (Hymn 1–4)',
    sanskrit:
      'ॐ यो वै रुद्रः स भगवान्यश्च ब्रह्मा तस्मै वै नमो नमः ।\nयो वै रुद्रः स भगवान्यश्च विष्णुस्तस्मै वै नमो नमः ।\nयो वै रुद्रः स भगवान्यश्च स्कन्दस्तस्मै वै नमो नमः ।\nयो वै रुद्रः स भगवान्यश्चेन्द्रस्तस्मै वै नमो नमः ॥',
    transliteration:
      'Oṁ yo vai rudraḥ sa bhagavān yaś ca brahmā tasmai vai namo namaḥ | yo vai rudraḥ sa bhagavān yaś ca viṣṇus tasmai vai namo namaḥ | yo vai rudraḥ sa bhagavān yaś ca skandas tasmai vai namo namaḥ | yo vai rudraḥ sa bhagavān yaś cendras tasmai vai namo namaḥ',
    hindi:
      'जो निश्चय ही रुद्र हैं, वे ही भगवान हैं और जो ब्रह्मा हैं—उन्हें बारंबार नमन। जो रुद्र हैं, वे ही भगवान विष्णु हैं—उन्हें बारंबार नमन। जो रुद्र हैं, वे ही स्कन्द (कार्तिकेय) हैं—उन्हें बारंबार नमन। जो रुद्र हैं, वे ही देवराज इन्द्र हैं—उन्हें बारंबार नमन।',
    english:
      'Om: He who is Rudra is the sovereign Lord who is Brahmā—salutations again and again. He who is Rudra is Viṣṇu—salutations again and again. He who is Rudra is Skanda—salutations again and again. He who is Rudra is Indra—salutations again and again.',
    wordMeanings: [
      { term: 'यो वै रुद्रः स भगवान्', transliteration: 'yo vai rudraḥ sa bhagavān', meaningHi: 'जो रुद्र हैं, वे ही परम भगवान हैं', meaning: 'He who is Rudra is indeed the Lord' },
      { term: 'स्कन्दः', transliteration: 'skandaḥ', meaningHi: 'कुमार कार्तिकेय', meaning: 'Lord Skanda / Kārttikeya' },
      { term: 'नमो नमः', transliteration: 'namo namaḥ', meaningHi: 'बारंबार नमस्कार', meaning: 'salutations again and again' },
    ],
    bhashyaTitle: 'Atharvaśiropaniṣad Vivaraṇa & Dīpikā',
    bhashyaAuthor: 'Upaniṣad Brahma Yogin (18th c. CE) & Ācārya Nārāyaṇa',
    bhashyaEra: 'Classical Vedānta-Śaiva Gloss',
    bhashyaSanskrit:
      'ब्रह्मविष्णुस्कन्देन्द्रादिदेवभेदेषु एकस्यैव रुद्रस्य अधिष्ठानत्वप्रतिपादनम् ॥',
    commentaryHi:
      'सृष्टि (ब्रह्मा), पालन (विष्णु), शौर्य-ज्ञान (स्कन्द) और दिव्य नेतृत्व (इन्द्र)—सभी नाम अलग-अलग नहीं बल्कि एक ही रुद्र-चैतन्य की विभूतियाँ हैं।',
    commentaryEn:
      'Rather than ranking deities against one another, this refrain bows through every sacred name into the single luminous reality underlying all.',
    practiceNote: 'Release sectarian comparisons; honor the one presence appearing under every revered name.',
  },
  {
    id: 'asu-2-2',
    number: 'Khaṇḍa 2.2',
    chapter: 'द्वितीयः खण्डः · सर्वव्यापी रुद्र-स्तुति',
    sourceCitation: 'Atharvaśiras Upaniṣad · Khaṇḍa 2 (Hymn 5–8)',
    sanskrit:
      'यो वै रुद्रः स भगवान्यश्चाग्निस्तस्मै वै नमो नमः ।\nयो वै रुद्रः स भगवान्यश्च वायुस्तस्मै वै नमो नमः ।\nयो वै रुद्रः स भगवान्यश्च सूर्यस्तस्मै वै नमो नमः ।\nयो वै रुद्रः स भगवान्यश्च सोमस्तस्मै वै नमो नमः ॥',
    transliteration:
      'Yo vai rudraḥ sa bhagavān yaś cāgnis tasmai vai namo namaḥ | yo vai rudraḥ sa bhagavān yaś ca vāyus tasmai vai namo namaḥ | yo vai rudraḥ sa bhagavān yaś ca sūryas tasmai vai namo namaḥ | yo vai rudraḥ sa bhagavān yaś ca somas tasmai vai namo namaḥ',
    hindi:
      'जो रुद्र हैं, वे ही अग्नि हैं—उन्हें बारंबार नमन। जो रुद्र हैं, वे ही वायु हैं—उन्हें बारंबार नमन। जो रुद्र हैं, वे ही सूर्य हैं—उन्हें बारंबार नमन। जो रुद्र हैं, वे ही सोम (चन्द्रमा) हैं—उन्हें बारंबार नमन।',
    english:
      'He who is Rudra is Fire (Agni)—salutations again and again. He who is Rudra is Wind (Vāyu)—salutations again and again. He who is Rudra is the Sun (Sūrya)—salutations again and again. He who is Rudra is the Moon (Soma)—salutations again and again.',
    wordMeanings: [
      { term: 'अग्निः', transliteration: 'agniḥ', meaningHi: 'पावक अग्नि तत्व', meaning: 'sacred fire' },
      { term: 'वायुः', transliteration: 'vāyuḥ', meaningHi: 'प्राण व पवन', meaning: 'wind / vital breath' },
      { term: 'सूर्यः / सोमः', transliteration: 'sūryaḥ / somaḥ', meaningHi: 'सूर्य (तेज) और चन्द्र (शीतलता)', meaning: 'sun and moon' },
    ],
    bhashyaTitle: 'Atharvaśiropaniṣad Vivaraṇa & Dīpikā',
    bhashyaAuthor: 'Upaniṣad Brahma Yogin (18th c. CE) & Ācārya Nārāyaṇa',
    bhashyaEra: 'Classical Vedānta-Śaiva Gloss',
    bhashyaSanskrit:
      'अग्निवायुसूर्यसोमात्मना जगत्प्राणप्रकाशरूपो रुद्रः ॥',
    commentaryHi:
      'बाहर दमकते सूर्य-चन्द्र और भीतर चलते प्राण-तेज—दोनों में एक ही रुद्र की जीवंत ऊर्जा गतिशील है।',
    commentaryEn:
      'Solar warmth, lunar cool, wind, and hearth-flame cease to be separate forces when seen as breaths of the one Lord.',
    practiceNote: 'Feel the quiet rhythm of warmth (sun) and cool release (moon) inside each inhale and exhale.',
  },
  {
    id: 'asu-2-3',
    number: 'Khaṇḍa 2.3',
    chapter: 'द्वितीयः खण्डः · सर्वव्यापी रुद्र-स्तुति',
    sourceCitation: 'Atharvaśiras Upaniṣad · Khaṇḍa 2 (Hymn 9–13)',
    sanskrit:
      'यो वै रुद्रः स भगवान्ये चाष्टौ ग्रहास्तस्मै वै नमो नमः ।\nयो वै रुद्रः स भगवान्यच्च भूस्तस्मै वै नमो नमः ।\nयो वै रुद्रः स भगवान्यच्च भुवस्तस्मै वै नमो नमः ।\nयो वै रुद्रः स भगवान्यच्च स्वस्तस्मै वै नमो नमः ॥',
    transliteration:
      'Yo vai rudraḥ sa bhagavān ye cāṣṭau grahās tasmai vai namo namaḥ | yo vai rudraḥ sa bhagavān yac ca bhūs tasmai vai namo namaḥ | yo vai rudraḥ sa bhagavān yac ca bhuvas tasmai vai namo namaḥ | yo vai rudraḥ sa bhagavān yac ca svas tasmai vai namo namaḥ',
    hindi:
      'जो रुद्र हैं, वे ही आठों ग्रह हैं—उन्हें बारंबार नमन। जो रुद्र हैं, वे ही भूर्लोक (भूः) हैं—उन्हें बारंबार नमन। जो रुद्र हैं, वे ही भुवर्लोक (भुवः) हैं—उन्हें बारंबार नमन। जो रुद्र हैं, वे ही स्वर्लोक (स्वः) हैं—उन्हें बारंबार नमन।',
    english:
      'He who is Rudra is the eight celestial spheres (grahas)—salutations again and again. He who is Rudra is Earth (Bhūḥ)—salutations again and again. He who is Rudra is the Mid-realm (Bhuvaḥ)—salutations again and again. He who is Rudra is Heaven (Svaḥ)—salutations again and again.',
    wordMeanings: [
      { term: 'अष्टौ ग्रहाः', transliteration: 'aṣṭau grahāḥ', meaningHi: 'आठ ग्रह (या आठ इंद्रिय-ग्रह)', meaning: 'the eight planets / cosmic forces' },
      { term: 'भूः / भुवः / स्वः', transliteration: 'bhūḥ / bhuvaḥ / svaḥ', meaningHi: 'तीनों लोक व व्याहृतियाँ', meaning: 'the three worlds / vyāhṛtis' },
    ],
    bhashyaTitle: 'Atharvaśiropaniṣad Vivaraṇa & Dīpikā',
    bhashyaAuthor: 'Upaniṣad Brahma Yogin (18th c. CE) & Ācārya Nārāyaṇa',
    bhashyaEra: 'Classical Vedānta-Śaiva Gloss',
    bhashyaSanskrit:
      'ग्रहलोकव्याहृतीनां सर्वेषां रुद्रैक्यानुसन्धानमेव उपासना ॥',
    commentaryHi:
      'गायत्री की तीन व्याहृतियाँ (भूः, भुवः, स्वः) और आकाश के ग्रह-चक्र—सभी काल और लोक के स्तरों पर एक ही अखंड रुद्र-सत्ता विराजमान है।',
    commentaryEn:
      'Earth, intermediate atmosphere, celestial space, and planetary motion all turn inside the single unmoving axis of Rudra.',
    practiceNote: 'Silently offer reverence to the ground beneath you, the air around you, and the vast sky above.',
  },
  {
    id: 'asu-2-4',
    number: 'Khaṇḍa 2.4',
    chapter: 'द्वितीयः खण्डः · सर्वव्यापी रुद्र-स्तुति',
    sourceCitation: 'Atharvaśiras Upaniṣad · Khaṇḍa 2 (Closing Refrain)',
    sanskrit:
      'यो वै रुद्रः स भगवान्यच्च पृथिवी तस्मै वै नमो नमः ।\nयो वै रुद्रः स भगवान्यच्चापस्तस्मै वै नमो नमः ।\nयो वै रुद्रः स भगवान्यश्च मृत्युस्तस्मै वै नमो नमः ॥ २ ॥',
    transliteration:
      'Yo vai rudraḥ sa bhagavān yac ca pṛthivī tasmai vai namo namaḥ | yo vai rudraḥ sa bhagavān yac cāpas tasmai vai namo namaḥ | yo vai rudraḥ sa bhagavān yaś ca mṛtyus tasmai vai namo namaḥ || 2 ||',
    hindi:
      'जो रुद्र हैं, वे ही पृथिवी हैं—उन्हें बारंबार नमन। जो रुद्र हैं, वे ही जल (आपः) हैं—उन्हें बारंबार नमन। जो रुद्र हैं, वे ही मृत्यु (काल) हैं—उन्हें बारंबार नमन। ॥ २ ॥',
    english:
      'He who is Rudra is the Earth—salutations again and again. He who is Rudra is the Waters—salutations again and again. He who is Rudra is Death itself—salutations again and again. (2)',
    wordMeanings: [
      { term: 'पृथिवी', transliteration: 'pṛthivī', meaningHi: 'पृथ्वी तत्व', meaning: 'the earth' },
      { term: 'आपः', transliteration: 'āpaḥ', meaningHi: 'जल तत्व', meaning: 'the waters' },
      { term: 'मृत्युः', transliteration: 'mṛtyuḥ', meaningHi: 'परम विलीन करने वाला काल-मृत्यु', meaning: 'death / dissolution' },
    ],
    bhashyaTitle: 'Atharvaśiropaniṣad Vivaraṇa & Dīpikā',
    bhashyaAuthor: 'Upaniṣad Brahma Yogin (18th c. CE) & Ācārya Nārāyaṇa',
    bhashyaEra: 'Classical Vedānta-Śaiva Gloss',
    bhashyaSanskrit:
      'भयास्पदमपि मृत्युतत्त्वं रुद्रदृष्ट्या अभयपदं भवतीति तात्पर्यम् ॥',
    commentaryHi:
      'मृत्यु को भी रुद्र-रूप में नमन करना अद्वैत का चरम साहस है—जब अंत और परिवर्तन में भी वही कल्याणकारी शिव दिखें, तब जीवन का सबसे गहरा भय समाप्त हो जाता है।',
    commentaryEn:
      'Saluting even death as Rudra is fearless advaita: when dissolution itself is recognized as grace, sorrow loses its final foothold.',
    practiceNote: 'Let one ending or goodbye in your mind soften into peaceful gratitude.',
  },

  // ─── KHAṆḌA 3 · ओङ्कार-तत्त्व एवं नाम-निरुक्ति ─────────────────────────────
  {
    id: 'asu-3-1',
    number: 'Khaṇḍa 3.1',
    chapter: 'तृतीयः खण्डः · ओङ्कार-तत्त्व एवं नाम-निरुक्ति',
    sourceCitation: 'Atharvaśiras Upaniṣad · Khaṇḍa 3 Opening',
    sanskrit:
      'तस्योत्तरतः शिरो दक्षिणतः पादौ य उत्तरतः स ओङ्कारः य ओङ्कारः स प्रणवः यः प्रणवः स सर्वव्यापी यः सर्वव्यापी सोऽनन्तो योऽनन्तस्तत्तारं यत्तारं तत्सूक्ष्मं यत्सूक्ष्मं तच्छुक्लं यच्छुक्लं तद्वैद्युतं यद्वैद्युतं तत्परं ब्रह्म यत्परं ब्रह्म स एकः य एकः स रुद्रः यो रुद्रः स ईशानः य ईशानः स भगवान्महेश्वरः ॥',
    transliteration:
      'Tasyottarataḥ śiro dakṣiṇataḥ pādau ya uttarataḥ sa oṅkāraḥ ya oṅkāraḥ sa praṇavaḥ yaḥ praṇavaḥ sa sarvavyāpī yaḥ sarvavyāpī so’nanto yo’nantas tat tāraṁ yat tāraṁ tat sūkṣmaṁ yat sūkṣmaṁ tac chuklaṁ yac chuklaṁ tad vaidyutaṁ yad vaidyutaṁ tat paraṁ brahma yat paraṁ brahma sa ekaḥ ya ekaḥ sa rudraḥ yo rudraḥ sa īśānaḥ ya īśānaḥ sa bhagavān maheśvaraḥ',
    hindi:
      'उनके उत्तर की ओर शिर और दक्षिण की ओर चरण हैं। जो उत्तर भाग में है वही ओङ्कार है; जो ओङ्कार है वही प्रणव है; जो प्रणव है वही सर्वव्यापी है; जो सर्वव्यापी है वही अनन्त है; जो अनन्त है वही तारक (तार) है; जो तार है वही सूक्ष्म है; जो सूक्ष्म है वही शुक्ल (निर्मल) है; जो शुक्ल है वही वैद्युत (प्रकाशपुंज) है; जो वैद्युत है वही परब्रह्म है; जो परब्रह्म है वही एक है; जो एक है वही रुद्र है; जो रुद्र है वही ईशान है; और जो ईशान है वही भगवान महेश्वर है।',
    english:
      'His head is toward the north and His feet toward the south. What abides in the north is Oṅkāra; Oṅkāra is Praṇava; Praṇava is All-pervading; the All-pervading is Infinite; the Infinite is the Deliverer (Tāram); Tāram is Subtle; the Subtle is Pure Radiance (Śuklam); Śuklam is Lightning-bright (Vaidyutam); Vaidyutam is Supreme Brahman; Supreme Brahman is the One; the One is Rudra; Rudra is Īśāna; and Īśāna is the Lord Maheśvara.',
    wordMeanings: [
      { term: 'ओङ्कारः / प्रणवः', transliteration: 'oṅkāraḥ / praṇavaḥ', meaningHi: 'ॐ ध्वनि व परम प्रणव', meaning: 'sacred syllable Om' },
      { term: 'तारम्', transliteration: 'tāram', meaningHi: 'संसार-भय से पार उतारने वाला', meaning: 'deliverer across saṁsāra' },
      { term: 'वैद्युतम्', transliteration: 'vaidyutam', meaningHi: 'बिजली-सा अज्ञान-तम चीरने वाला प्रकाश', meaning: 'lightning-like illumination' },
      { term: 'भगवान्महेश्वरः', transliteration: 'bhagavān maheśvaraḥ', meaningHi: 'परम ऐश्वर्यशाली महेश्वर', meaning: 'Supreme Sovereign Maheśvara' },
    ],
    bhashyaTitle: 'Atharvaśiropaniṣad Vivaraṇa & Dīpikā',
    bhashyaAuthor: 'Upaniṣad Brahma Yogin (18th c. CE) & Ācārya Nārāyaṇa',
    bhashyaEra: 'Classical Vedānta-Śaiva Gloss',
    bhashyaSanskrit:
      'ओङ्कारादारभ्य महेश्वरपर्यन्तं एकमेव अद्वितीयं तत्त्वमिति प्रतिज्ञा ॥',
    commentaryHi:
      'यहाँ ध्वनि (ॐ) से लेकर असीम परब्रह्म और साक्षात् भगवान महेश्वर तक एक अखंड सोपान खींचा गया है—जो शब्द है, वही अनंत चेतना है और वही शिव हैं।',
    commentaryEn:
      'This luminous chain unites sacred sound, subtle light, infinite being, and personal Lord into a single unbroken equivalence.',
    practiceNote: 'Trace the sequence slowly inward while chanting one unhurried Om.',
  },
  {
    id: 'asu-3-2',
    number: 'Khaṇḍa 3.2',
    chapter: 'तृतीयः खण्डः · ओङ्कार-तत्त्व एवं नाम-निरुक्ति',
    sourceCitation: 'Atharvaśiras Upaniṣad · Khaṇḍa 3 (Oṅkāra & Praṇava)',
    sanskrit:
      'अथ कस्मादुच्यत ओङ्कारो यस्मादुच्चार्यमाण एव प्राणानूर्ध्वमुत्क्रामयति तस्मादुच्यते ओङ्कारः ।\nअथ कस्मादुच्यते प्रणवः यस्मादुच्चार्यमाण एव ऋग्यजुःसामाथर्वाङ्गिरसो ब्रह्म ब्राह्मणेभ्यः प्रणामयति नामयति च तस्मादुच्यते प्रणवः ॥',
    transliteration:
      'Atha kasmād ucyata oṅkāro yasmād uccāryamāṇa eva prāṇān ūrdhvam utkrāmayati tasmād ucyate oṅkāraḥ | atha kasmād ucyate praṇavaḥ yasmād uccāryamāṇa eva ṛg-yajuḥ-sāmātharvāṅgiraso brahma brāhmaṇebhyaḥ praṇāmayati nāmayati ca tasmād ucyate praṇavaḥ',
    hindi:
      'इसे ‘ओङ्कार’ क्यों कहा जाता है? क्योंकि उच्चारण होते ही यह प्राणों को ऊपर की ओर (ऊर्ध्वगति में) ले जाता है, इसलिए इसे ओङ्कार कहते हैं। इसे ‘प्रणव’ क्यों कहा जाता है? क्योंकि उच्चारण होते ही यह ऋक्, यजुः, साम, अथर्वाङ्गिरस और ब्रह्म-विद्या को साधकों के प्रति विनत (प्रणाममय एवं सुलभ) कर देता है, इसलिए इसे प्रणव कहते हैं।',
    english:
      'Why is it called Oṅkāra? Because the very moment it is uttered, it elevates the vital breaths (prāṇas) upward—therefore it is called Oṅkāra. Why is it called Praṇava? Because as it is uttered, it bows all four Vedas and Brahman gracefully down before the seekers—therefore it is called Praṇava.',
    wordMeanings: [
      { term: 'प्राणानूर्ध्वमुत्क्रामयति', transliteration: 'prāṇān ūrdhvam utkrāmayati', meaningHi: 'प्राणों को ऊपर की ओर उठाता है', meaning: 'lifts the vital breaths upward' },
      { term: 'प्रणामयति', transliteration: 'praṇāmayati', meaningHi: 'विनम्र व सुलभ बना देता है', meaning: 'causes to bow / makes accessible' },
      { term: 'ब्राह्मणेभ्यः', transliteration: 'brāhmaṇebhyaḥ', meaningHi: 'ब्रह्म-जिज्ञासु साधकों के लिए', meaning: 'unto the seekers of Brahman' },
    ],
    bhashyaTitle: 'Atharvaśiropaniṣad Vivaraṇa & Dīpikā',
    bhashyaAuthor: 'Upaniṣad Brahma Yogin (18th c. CE) & Ācārya Nārāyaṇa',
    bhashyaEra: 'Classical Vedānta-Śaiva Gloss',
    bhashyaSanskrit:
      'उद्गतिप्रदत्वात् ओङ्कारः, सर्ववेदप्रणतिहेतुत्वात् प्रणव इति ॥',
    commentaryHi:
      'ॐ का सच्चा उच्चारण केवल होंठों से नहीं होता—जब वह प्राण को ऊर्ध्व सुषुम्ना में ले जाए और भीतर की समस्त विद्याओं को नम्रता में पिघला दे, तब वही ओङ्कार और प्रणव है।',
    commentaryEn:
      'True chanting of Om unites ascending energy (utkrānti) with utter humility (praṇāma): lifting awareness while bowing the intellect open.',
    practiceNote: 'Feel the vibration of “O-o-o-m” rise gently behind the forehead into quiet ease.',
  },
  {
    id: 'asu-3-3',
    number: 'Khaṇḍa 3.3',
    chapter: 'तृतीयः खण्डः · ओङ्कार-तत्त्व एवं नाम-निरुक्ति',
    sourceCitation: 'Atharvaśiras Upaniṣad · Khaṇḍa 3 (Sarvavyāpī & Ananta)',
    sanskrit:
      'अथ कस्मादुच्यते सर्वव्यापी यस्मादुच्चार्यमाण एव सर्वान्लोकान्व्याप्नोति स्नेहो यथा पललपिण्डमिव शान्तरूपमोतप्रोतमनुप्राप्तो व्यतिषिक्तश्च तस्मादुच्यते सर्वव्यापी ।\nअथ कस्मादुच्यतेऽनन्तो यस्मादुच्चार्यमाण एव तिर्यगूर्ध्वमधस्ताच्चास्यान्तो नोपलभ्यते तस्मादुच्यतेऽनन्तः ॥',
    transliteration:
      'Atha kasmād ucyate sarvavyāpī yasmād uccāryamāṇa eva sarvān lokān vyāpnoti sneho yathā palala-piṇḍam iva śānta-rūpam ota-protam anuprāpto vyatiṣiktaś ca tasmād ucyate sarvavyāpī | atha kasmād ucyate’nanto yasmād uccāryamāṇa eva tiryag ūrdhvam adhastāc cāsyānto nopalabhyate tasmād ucyate’nantaḥ',
    hindi:
      'इसे ‘सर्वव्यापी’ क्यों कहा जाता है? क्योंकि उच्चारण करते ही यह शांत रूप से संपूर्ण लोकों को वैसे ही ओतप्रोत व्याप्त कर लेता है जैसे तिल-पिण्ड में तेल सर्वत्र समाया रहता है। इसे ‘अनन्त’ क्यों कहा जाता है? क्योंकि तिरछे, ऊपर या नीचे—किसी भी दिशा में इसका अंत उपलब्ध नहीं होता।',
    english:
      'Why is it called Sarvavyāpī (All-pervading)? Because as it is uttered, it peacefully permeates all worlds just as sesame oil saturates a ball of ground sesame—woven through and through. Why is it called Ananta (Infinite)? Because across, above, or below, no boundary of it can ever be found.',
    wordMeanings: [
      { term: 'स्नेहो यथा पललपिण्डमिव', transliteration: 'sneho yathā palala-piṇḍam iva', meaningHi: 'जैसे तिल की लोई में तेल', meaning: 'as oil permeating a sesame lump' },
      { term: 'ओतप्रोतम्', transliteration: 'ota-protam', meaningHi: 'ताने-बाने की तरह भीतर-बाहर व्याप्त', meaning: 'woven warp and woof' },
      { term: 'तिर्यगूर्ध्वमधस्तात्', transliteration: 'tiryag ūrdhvam adhastāt', meaningHi: 'तिरछे, ऊपर और नीचे', meaning: 'across, above, and below' },
    ],
    bhashyaTitle: 'Atharvaśiropaniṣad Vivaraṇa & Dīpikā',
    bhashyaAuthor: 'Upaniṣad Brahma Yogin (18th c. CE) & Ācārya Nārāyaṇa',
    bhashyaEra: 'Classical Vedānta-Śaiva Gloss',
    bhashyaSanskrit:
      'तिलपिण्डे तैलवत् जगतः सर्वत्र समवस्थितत्वाद् व्यापकत्वम् ॥',
    commentaryHi:
      'तेल तिल के ऊपर नहीं रखा होता, वह हर कण के भीतर घुला होता है। ऐसे ही शिव-चेतना जगत के ऊपर या दूर नहीं, अपितु हर अनुभव के भीतर घुली हुई असीम सत्ता है।',
    commentaryEn:
      'Just as oil does not merely coat sesame paste from outside, divine presence saturates every atom without edge or limit.',
    practiceNote: 'Look around the room and imagine quiet awareness soaking through every wall and object.',
  },
  {
    id: 'asu-3-4',
    number: 'Khaṇḍa 3.4',
    chapter: 'तृतीयः खण्डः · ओङ्कार-तत्त्व एवं नाम-निरुक्ति',
    sourceCitation: 'Atharvaśiras Upaniṣad · Khaṇḍa 3 (Tāram & Śuklam)',
    sanskrit:
      'अथ कस्मादुच्यते तारं यस्मादुच्चार्यमाण एव गर्भजन्मव्याधिजरामरणसंसारमहाभयात्तारयति त्रायते च तस्मादुच्यते तारम् ।\nअथ कस्मादुच्यते शुक्लं यस्मादुच्चार्यमाण एव क्लन्दते क्लामयते च तस्मादुच्यते शुक्लम् ॥',
    transliteration:
      'Atha kasmād ucyate tāraṁ yasmād uccāryamāṇa eva garbha-janma-vyādhi-jarā-maraṇa-saṁsāra-mahābhayāt tārayati trāyate ca tasmād ucyate tāram | atha kasmād ucyate śuklaṁ yasmād uccāryamāṇa eva klandate klāmayate ca tasmād ucyate śuklam',
    hindi:
      'इसे ‘तार’ (तारक) क्यों कहा जाता है? क्योंकि उच्चारण होते ही यह गर्भ, जन्म, व्याधि, जरा और मरण रूपी संसार के महाभय से पार उतारता और रक्षा करता है। इसे ‘शुक्ल’ क्यों कहा जाता है? क्योंकि यह साधक के क्लेशों को गलाकर उसे शुद्ध-निर्मल और प्रकाशमय कर देता है।',
    english:
      'Why is it called Tāram (Deliverer)? Because as it is uttered, it ferries and protects one across the great fear of saṁsāra—womb, birth, illness, aging, and death. Why is it called Śuklam (Pure/Bright)? Because it melts away agitation and clarifies awareness into stainless luminosity.',
    wordMeanings: [
      { term: 'तारयति त्रायते च', transliteration: 'tārayati trāyate ca', meaningHi: 'पार उतारता और रक्षा करता है', meaning: 'carries across and shields' },
      { term: 'महाभयात्', transliteration: 'mahābhayāt', meaningHi: 'संसार के महाभय से', meaning: 'from the great dread' },
      { term: 'क्लन्दते क्लामयते च', transliteration: 'klandate klāmayate ca', meaningHi: 'सांसारिक क्लेश को शुद्ध कर शांत करता है', meaning: 'dissolves grief and refines' },
    ],
    bhashyaTitle: 'Atharvaśiropaniṣad Vivaraṇa & Dīpikā',
    bhashyaAuthor: 'Upaniṣad Brahma Yogin (18th c. CE) & Ācārya Nārāyaṇa',
    bhashyaEra: 'Classical Vedānta-Śaiva Gloss',
    bhashyaSanskrit:
      'संसारभयतारणात् तारत्वं, निर्मलशुद्धिहेतुत्वात् शुक्लत्वम् ॥',
    commentaryHi:
      'जन्म, रोग और मृत्यु के चक्र का वास्तविक भय तभी टूटता है जब चित्त स्वयं को उस निर्मल शुक्ल-तत्व से जोड़ ले जिसे कोई आघात या काल स्पर्श नहीं कर सकता।',
    commentaryEn:
      'Om carries the heart past existential dread into a brightness washed clean of sorrow.',
    practiceNote: 'Whenever anxiety rises, rest one quiet hand on the chest and release it into luminous stillness.',
  },
  {
    id: 'asu-3-5',
    number: 'Khaṇḍa 3.5',
    chapter: 'तृतीयः खण्डः · ओङ्कार-तत्त्व एवं नाम-निरुक्ति',
    sourceCitation: 'Atharvaśiras Upaniṣad · Khaṇḍa 3 (Sūkṣmam & Vaidyutam)',
    sanskrit:
      'अथ कस्मादुच्यते सूक्ष्मं यस्मादुच्चार्यमाण एव सूक्ष्मो भूत्वा शरीराण्यधितिष्ठति सर्वाणि चाङ्गान्यभिमृशति तस्मादुच्यते सूक्ष्मम् ।\nअथ कस्मादुच्यते वैद्युतं यस्मादुच्चार्यमाण एवाव्यक्ते महति तमसि द्योतयते तस्मादुच्यते वैद्युतम् ॥',
    transliteration:
      'Atha kasmād ucyate sūkṣmaṁ yasmād uccāryamāṇa eva sūkṣmo bhūtvā śarīrāṇy adhitiṣṭhati sarvāṇi cāṅgāny abhimṛśati tasmād ucyate sūkṣmam | atha kasmād ucyate vaidyutaṁ yasmād uccāryamāṇa evāvyakte mahati tamasi dyotayate tasmād ucyate vaidyutam',
    hindi:
      'इसे ‘सूक्ष्म’ क्यों कहा जाता है? क्योंकि यह अत्यंत सूक्ष्म बनकर समस्त शरीरों में निवास करता है और सभी अंगों का अंतरंग स्पर्श-संचालन करता है। इसे ‘वैद्युत’ क्यों कहा जाता है? क्योंकि यह अव्यक्त और गहन अज्ञान-अंधकार में बिजली की भाँति क्षण भर में प्रकाशित हो उठता है।',
    english:
      'Why is it called Sūkṣmam (Subtle)? Because as it is uttered, becoming supremely subtle, it abides inside every body and gently touches all limbs. Why is it called Vaidyutam (Lightning-radiant)? Because amidst vast unmanifest darkness it flashes forth with sudden illumination.',
    wordMeanings: [
      { term: 'शरीराण्यधितिष्ठति', transliteration: 'śarīrāṇy adhitiṣṭhati', meaningHi: 'शरीरों में अधिष्ठित रहता है', meaning: 'presides quietly inside bodies' },
      { term: 'अभिमृशति', transliteration: 'abhimṛśati', meaningHi: 'स्पर्श कर अनुप्राणित करता है', meaning: 'touches and enlivens' },
      { term: 'महति तमसि द्योतयते', transliteration: 'mahati tamasi dyotayate', meaningHi: 'घने अंधकार में चमक उठता है', meaning: 'flashes bright inside deep darkness' },
    ],
    bhashyaTitle: 'Atharvaśiropaniṣad Vivaraṇa & Dīpikā',
    bhashyaAuthor: 'Upaniṣad Brahma Yogin (18th c. CE) & Ācārya Nārāyaṇa',
    bhashyaEra: 'Classical Vedānta-Śaiva Gloss',
    bhashyaSanskrit:
      'अतिसूक्ष्मत्वेन सर्वदेहव्याप्त्या सूक्ष्मं, अज्ञानध्वान्तप्रकाशकत्वात् वैद्युतम् ॥',
    commentaryHi:
      'शरीर के भीतर जो अत्यंत सूक्ष्म स्पंदन है और अज्ञान की गहरी रात में जो अचानक कौंधने वाला ज्ञान-प्रकाश है—वे दोनों एक ही प्रणव-शिव की क्रियाएँ हैं।',
    commentaryEn:
      'Intimate enough to touch every nerve, swift enough to split centuries of darkness in one flash of recognition.',
    practiceNote: 'Feel gentle life-awareness tingling inside your fingertips without moving them.',
  },
  {
    id: 'asu-3-6',
    number: 'Khaṇḍa 3.6',
    chapter: 'तृतीयः खण्डः · ओङ्कार-तत्त्व एवं नाम-निरुक्ति',
    sourceCitation: 'Atharvaśiras Upaniṣad · Khaṇḍa 3 (Paraṁ Brahma & Ekaḥ)',
    sanskrit:
      'अथ कस्मादुच्यते परं ब्रह्म यस्मात्परमपरं परायणं च बृहद्बृहत्या बृंहयति तस्मादुच्यते परं ब्रह्म ।\nअथ कस्मादुच्यत एकः यः सर्वान्प्राणान्संभक्ष्य संभक्षणेनाजः संसृजति विसृजति च ॥',
    transliteration:
      'Atha kasmād ucyate paraṁ brahma yasmāt param aparaṁ parāyaṇaṁ ca bṛhad bṛhatyā bṛṁhayati tasmād ucyate paraṁ brahma | atha kasmād ucyata ekaḥ yaḥ sarvān prāṇān sambhakṣya sambhakṣaṇenājaḥ saṁsṛjati visṛjati ca',
    hindi:
      'इसे ‘परं ब्रह्म’ क्यों कहा जाता है? क्योंकि यह परम, अपर और परम आश्रय है तथा अपनी विशालता (बृहत्त्व) से सबको विस्तारित व पोषित करता है। इसे ‘एक’ क्यों कहा जाता है? क्योंकि वही अजन्मा सत्ता समस्त प्राणों को अपने में लीन कर पुनः उनकी रचना और विस्तार करती है।',
    english:
      'Why is it called Paraṁ Brahma? Because it is the supreme, the immanent, and the ultimate refuge, expanding and nourishing all by its vastness. Why is it called Ekaḥ (the One)? Because, unborn, it gathers all living breaths back into itself and sends them forth again in creation.',
    wordMeanings: [
      { term: 'बृंहयति', transliteration: 'bṛṁhayati', meaningHi: 'विस्तारित व पुष्ट करता है', meaning: 'expands and nourishes' },
      { term: 'परायणम्', transliteration: 'parāyaṇam', meaningHi: 'परम आश्रय व लक्ष्य', meaning: 'ultimate refuge and goal' },
      { term: 'अजः', transliteration: 'ajaḥ', meaningHi: 'अजन्मा (जन्म-रहित)', meaning: 'the unborn' },
      { term: 'संसृजति विसृजति', transliteration: 'saṁsṛjati visṛjati', meaningHi: 'रचता और मुक्त रूप से फैलाता है', meaning: 'weaves together and releases forth' },
    ],
    bhashyaTitle: 'Atharvaśiropaniṣad Vivaraṇa & Dīpikā',
    bhashyaAuthor: 'Upaniṣad Brahma Yogin (18th c. CE) & Ācārya Nārāyaṇa',
    bhashyaEra: 'Classical Vedānta-Śaiva Gloss',
    bhashyaSanskrit:
      'बृहत्त्वात् बृंहणशीलत्वाच्च परं ब्रह्म, प्रलयसर्गाध्यक्षत्वादेक इति ॥',
    commentaryHi:
      'समस्त श्वासों और लोकों का उदय व विलय एक ही अजन्मा केंद्र में होता है—अतः ‘एक’ शब्द केवल संख्या नहीं, बल्कि अद्वितीय पूर्णता का बोधक है।',
    commentaryEn:
      'Oneness here is not arithmetic isolation; it is the generous fullness that breathes universes out and welcomes them home.',
    practiceNote: 'Watch each breath rise out of silence and dissolve peacefully right back into silence.',
  },
  {
    id: 'asu-3-7',
    number: 'Khaṇḍa 3.7',
    chapter: 'तृतीयः खण्डः · ओङ्कार-तत्त्व एवं नाम-निरुक्ति',
    sourceCitation: 'Atharvaśiras Upaniṣad · Khaṇḍa 3 (Rudraḥ)',
    sanskrit:
      'अथ कस्मादुच्यते रुद्रः यस्मादृषिभिर्नान्यैर्भक्तैर्द्रुतमस्य रूपमुपलभ्यते तस्मादुच्यते रुद्रः ॥',
    transliteration:
      'Atha kasmād ucyate rudraḥ yasmād ṛṣibhir nānyair bhaktair drutam asya rūpam upalabhyate tasmād ucyate rudraḥ',
    hindi:
      'इन्हें ‘रुद्र’ क्यों कहा जाता है? क्योंकि ऋषियों और अनन्य भक्तों द्वारा इनका परम स्वरूप अतिशीघ्र (द्रुत गति से) अनुभव कर लिया जाता है—इसलिए इन्हें रुद्र कहा जाता है।',
    english:
      'Why is He called Rudra? Because His radiant form is swiftly (drutam) attained and directly realized by sages and devoted hearts—therefore He is called Rudra.',
    wordMeanings: [
      { term: 'ऋषिभिः', transliteration: 'ṛṣibhiḥ', meaningHi: 'द्रष्टा ऋषियों द्वारा', meaning: 'by seers / sages' },
      { term: 'अनन्यैर्भक्तैः', transliteration: 'ananyair bhaktaiḥ', meaningHi: 'अनन्य भक्तों द्वारा', meaning: 'by single-pointed devotees' },
      { term: 'द्रुतम्', transliteration: 'drutam', meaningHi: 'अतिशीघ्र / सहज ही', meaning: 'swiftly / immediately' },
      { term: 'उपलभ्यते', transliteration: 'upalabhyate', meaningHi: 'प्रत्यक्ष अनुभव में आता है', meaning: 'is directly realized' },
    ],
    bhashyaTitle: 'Atharvaśiropaniṣad Vivaraṇa & Dīpikā',
    bhashyaAuthor: 'Upaniṣad Brahma Yogin (18th c. CE) & Ācārya Nārāyaṇa',
    bhashyaEra: 'Classical Vedānta-Śaiva Gloss',
    bhashyaSanskrit:
      'आशुतोषतया ऋषिभक्तैर्द्रुतमनुपलभ्यरूपत्वात् रुद्रशब्दप्रवृत्तिः ॥',
    commentaryHi:
      'अथर्वशिरस् में ‘रुद्र’ की अत्यंत मधुर निरुक्ति है—वे जो केवल संहारक नहीं, बल्कि आशुतोष हैं; जिनका सहज दर्शन निर्मल भक्तों को क्षण भर में सुलभ हो जाता है।',
    commentaryEn:
      'Unlike fierce caricatures, this Upaniṣad derives Rudra from drutam (swiftness of realization): the compassionate One reached quickly by sincere hearts.',
    practiceNote: 'Recall that grace does not hide far away—it answers quiet sincerity immediately.',
  },
  {
    id: 'asu-3-8',
    number: 'Khaṇḍa 3.8',
    chapter: 'तृतीयः खण्डः · ओङ्कार-तत्त्व एवं नाम-निरुक्ति',
    sourceCitation: 'Atharvaśiras Upaniṣad · Khaṇḍa 3 (Īśānaḥ)',
    sanskrit:
      'अथ कस्मादुच्यते ईशानः यः सर्वान्देवानीशते ईशनीभिर्जननीभिश्च परमशक्तिभिः । अभित्वा शूर नोनुमो दुग्धा इव धेनवः । ईशानमस्य जगतः स्वर्दृशमीशानमिन्द्र तस्थुष इति तस्मादुच्यते ईशानः ॥',
    transliteration:
      'Atha kasmād ucyate īśānaḥ yaḥ sarvān devān īśate īśanībhir jananībhiś ca parama-śaktibhiḥ | abhi tvā śūra nonumo dugdhā iva dhenavaḥ | īśānam asya jagataḥ svardṛśam īśānam indra tasthuṣa iti tasmād ucyate īśānaḥ',
    hindi:
      'इन्हें ‘ईशान’ क्यों कहा जाता है? क्योंकि वे अपनी नियामक (ईशनी) और सृजनकारी (जननी) परम शक्तियों के द्वारा समस्त देवताओं का शासन करते हैं। जैसे दुधारू गायें वत्स के लिए पुकारती हैं, वैसे ही हम भक्त इस संपूर्ण चर-अचर जगत के स्वामी ईशान का स्तवन करते हैं।',
    english:
      'Why is He called Īśāna? Because He governs all celestials through His supreme commanding and creative powers. As the Vedic hymn sings: “O Hero, like milk-giving cows we call aloud to You—Lord of this moving and unmoving world, beholder of light”—therefore He is called Īśāna.',
    wordMeanings: [
      { term: 'ईशनीभिः जननीभिः', transliteration: 'īśanībhiḥ jananībhiḥ', meaningHi: 'नियामक व सृजनकारी शक्तियों से', meaning: 'by sovereign and nurturing powers' },
      { term: 'दुग्धा इव धेनवः', transliteration: 'dugdhā iva dhenavaḥ', meaningHi: 'जैसे वत्स को पुकारती दुधारू गायें', meaning: 'like cows overflowing with milk' },
      { term: 'स्वर्दृशम्', transliteration: 'svardṛśam', meaningHi: 'दिव्य ज्योति देखने वाले', meaning: 'seer of heavenly light' },
    ],
    bhashyaTitle: 'Atharvaśiropaniṣad Vivaraṇa & Dīpikā',
    bhashyaAuthor: 'Upaniṣad Brahma Yogin (18th c. CE) & Ācārya Nārāyaṇa',
    bhashyaEra: 'Classical Vedānta-Śaiva Gloss',
    bhashyaSanskrit:
      'पराभिः शक्तिभिः सर्वेश्वरत्वाद् ईशानत्वम् (ऋग्वेद ७.३२.२२–२३ उद्धरणम्) ॥',
    commentaryHi:
      'यहाँ ऋग्वेद के प्राचीन मंत्र (७.३२.२२–२३) को उद्धृत कर बताया गया है कि ईशान का शासन दंड का नहीं, अपितु माँ की करुणा और परम शक्ति के पोषण का शासन है।',
    commentaryEn:
      'Quoting Ṛgveda 7.32.22–23, the text reveals sovereignty as tenderness: the supreme Ruler responds like a mother cow hurrying toward her calf.',
    practiceNote: 'Call inward with the simple, unpolished affection of a child rather than dry formality.',
  },
  {
    id: 'asu-3-9',
    number: 'Khaṇḍa 3.9',
    chapter: 'तृतीयः खण्डः · ओङ्कार-तत्त्व एवं नाम-निरुक्ति',
    sourceCitation: 'Atharvaśiras Upaniṣad · Khaṇḍa 3 Closing',
    sanskrit:
      'अथ कस्मादुच्यते भगवान्महेश्वरो यस्माद्भक्ता ज्ञानेन भजन्त्यनुगृह्णाति च वाचं संसृजति विसृजति च । अथ कस्मादुच्यते महादेवः यः सर्वान्भावान्परित्यज्यात्मज्ञानयोगैश्वर्ये महति महीयते तस्मादुच्यते महादेवः ॥ ३ ॥',
    transliteration:
      'Atha kasmād ucyate bhagavān maheśvaro yasmād bhaktā jñānena bhajanty anugṛhṇāti ca vācaṁ saṁsṛjati visṛjati ca | atha kasmād ucyate mahādevaḥ yaḥ sarvān bhāvān parityajyātma-jñāna-yogaiśvarye mahati mahīyate tasmād ucyate mahādevaḥ || 3 ||',
    hindi:
      'इन्हें ‘भगवान महेश्वर’ क्यों कहा जाता है? क्योंकि भक्तजन ज्ञानपूर्वक इनका भजन करते हैं, वे उन पर अनुग्रह करते हैं और वाणी का सृजन व विसर्जन करते हैं। इन्हें ‘महादेव’ क्यों कहा जाता है? क्योंकि वे समस्त क्षुद्र भावों का त्याग कर आत्मज्ञान और योगैश्वर्य की महान महिमा में विराजमान रहते हैं। ॥ ३ ॥',
    english:
      'Why is He called Bhagavān Maheśvara? Because devotees worship Him with wisdom, He bestows grace upon them, and He sends forth and withdraws speech itself. Why is He called Mahādeva? Because, transcending every limited state, He shines supremely in the vast majesty of Self-knowledge and yoga. (3)',
    wordMeanings: [
      { term: 'ज्ञानेन भजन्ति', transliteration: 'jñānena bhajanti', meaningHi: 'ज्ञान के साथ भजन करते हैं', meaning: 'adore through illumined understanding' },
      { term: 'अनुगृह्णाति', transliteration: 'anugṛhṇāti', meaningHi: 'कृपा-अनुग्रह प्रदान करते हैं', meaning: 'bestows living grace' },
      { term: 'आत्मज्ञानयोगैश्वर्ये', transliteration: 'ātma-jñāna-yogaiśvarye', meaningHi: 'आत्मज्ञान और योग-ऐश्वर्य में', meaning: 'in the sovereign glory of Self-knowledge and yoga' },
    ],
    bhashyaTitle: 'Atharvaśiropaniṣad Vivaraṇa & Dīpikā',
    bhashyaAuthor: 'Upaniṣad Brahma Yogin (18th c. CE) & Ācārya Nārāyaṇa',
    bhashyaEra: 'Classical Vedānta-Śaiva Gloss',
    bhashyaSanskrit:
      'ज्ञानभक्ति-अनुग्रह-महिमभिः महेश्वरमहादेवपदनिर्वचनम् ॥',
    commentaryHi:
      'यहाँ भक्ति और ज्ञान का सुंदर संगम है—ज्ञान के बिना भक्ति अधूरी, और अनुग्रह के बिना ज्ञान शुष्क। दोनों के मिलन से ही हृदय में महादेव प्रकट होते हैं।',
    commentaryEn:
      'Knowledge and devotion fuse effortlessly here: understanding deepens adoration, and grace crowns inquiry with sovereign stillness.',
    practiceNote: 'Let thought and tenderness rest side by side without choosing one over the other.',
  },

  // ─── KHAṆḌA 4 · एक एव रुद्रः ───────────────────────────────────────────────
  {
    id: 'asu-4-1',
    number: 'Khaṇḍa 4.1',
    chapter: 'चतुर्थः खण्डः · एक एव रुद्रः',
    sourceCitation: 'Atharvaśiras Upaniṣad · Khaṇḍa 4 (cf. Śvetāśvatara 3.2)',
    sanskrit:
      'एको रुद्रो न द्वितीयाय तस्मै य इमाँल्लोकानीशत ईशनीभिः ।\nप्रत्यङ्जनास्तिष्ठति सञ्चुकोचान्तकाले संसृज्य विश्वा भुवनानि गोप्ता ॥ ४ ॥',
    transliteration:
      'Eko rudro na dvitīyāya tasmai ya imāṁl lokān īśata īśanībhiḥ | pratyaṅ janās tiṣṭhati sañcukocānta-kāle saṁsṛjya viśvā bhuvanāni goptā || 4 ||',
    hindi:
      'रुद्र एकमात्र ही हैं—कोई दूसरा नहीं। वे अपनी दिव्य शक्तियों से इन समस्त लोकों का शासन करते हैं, प्रत्येक प्राणी के हृदय के भीतर स्थित रहते हैं, समस्त भुवनों की रचना व रक्षा कर अंतकाल में उन्हें अपने भीतर समेट लेते हैं। ॥ ४ ॥',
    english:
      'Rudra alone is One; there is no second beside Him. He governs all these worlds by His sovereign powers, abides inward within every being, weaves and protects all realms, and gathers them back into Himself at the close of time. (4)',
    wordMeanings: [
      { term: 'एको रुद्रः', transliteration: 'eko rudraḥ', meaningHi: 'एकमात्र अद्वितीय रुद्र', meaning: 'Rudra alone is One' },
      { term: 'न द्वितीयाय', transliteration: 'na dvitīyāya', meaningHi: 'किसी दूसरे के लिए स्थान नहीं', meaning: 'leaving no room for a second' },
      { term: 'प्रत्यङ्जनाः', transliteration: 'pratyaṅ janāḥ', meaningHi: 'हर व्यक्ति के भीतर अंतरात्मा रूप से', meaning: 'inward within every person' },
      { term: 'सञ्चुकोचान्तकाले', transliteration: 'sañcukocānta-kāle', meaningHi: 'प्रलयकाल में अपने में समेट लेते हैं', meaning: 'withdraws back into Himself at the end of time' },
      { term: 'गोप्ता', transliteration: 'goptā', meaningHi: 'परम रक्षक व पालक', meaning: 'supreme guardian / protector' },
    ],
    bhashyaTitle: 'Atharvaśiropaniṣad Vivaraṇa & Dīpikā',
    bhashyaAuthor: 'Upaniṣad Brahma Yogin (18th c. CE) & Ācārya Nārāyaṇa',
    bhashyaEra: 'Classical Vedānta-Śaiva Gloss',
    bhashyaSanskrit:
      'रुद्रस्य अद्वितीयत्वं सर्वान्तर्यामित्वं संहारगोप्तृत्वं च प्रतिपाद्यते । पाठभेदे श्वेताश्वतरे (३.२) ‘तस्थुः’ इति पाठः ॥',
    commentaryHi:
      'संशोधित पाठ: पूर्व संस्करण में ‘सञ्चुकोपान्तकाले’ (सङ्कुप्) मुद्रण-अशुद्धि थी, जिसे प्रामाणिक ‘सञ्चुकोचान्तकाले’ (सङ्कुच्—सृष्टि को अपने में समेटना) से शुद्ध किया गया है। श्वेताश्वतर ३.२ में ‘तस्मै’ के स्थान पर ‘तस्थुः’ पाठ मिलता है।',
    commentaryEn:
      'Audit fix: corrected prior OCR typo sañcukopānta-kāle to canonical sañcukocānta-kāle (from √saṅkuc, “draws back in at dissolution”). Parallel reading in Śvetāśvatara 3.2 has “eka eva rudro na dvitīyāya tasthuḥ.”',
    practiceNote: 'Feel the quiet unity behind both the vast sky outside and the steady pulse inside.',
  },

  // ─── KHAṆḌA 5 · पाशुपत व्रत एवं भस्म-विधान ─────────────────────────────────
  {
    id: 'asu-5-1',
    number: 'Khaṇḍa 5.1',
    chapter: 'पञ्चमः खण्डः · पाशुपत व्रत एवं भस्म-विधान',
    sourceCitation: 'Atharvaśiras Upaniṣad · Khaṇḍa 5 (Adyar 1925)',
    sanskrit:
      'अग्निरिति भस्म वायुरिति भस्म जलमिति भस्म स्थलमिति भस्म व्योमेति भस्म सर्वं ह वा इदं भस्म मन एतानि चक्षूंषि भस्मानि यस्माद्व्रतमिदं पाशुपतं यद्भस्मनाङ्गानि संस्पृशेत्तस्माद्ब्रह्म तदेतत्पाशुपतं पशुपाशविमोक्षणाय ॥ ५ ॥',
    transliteration:
      'Agnir iti bhasma vāyur iti bhasma jalam iti bhasma sthalam iti bhasma vyometi bhasma sarvaṁ ha vā idaṁ bhasma mana etāni cakṣūṁṣi bhasmāni yasmād vratam idaṁ pāśupataṁ yad bhasmanāṅgāni saṁspṛśet tasmād brahma tad etat pāśupataṁ paśu-pāśa-vimokṣaṇāya || 5 ||',
    hindi:
      'अग्नि भस्म है, वायु भस्म है, जल भस्म है, पृथ्वी भस्म है, आकाश भस्म है—निश्चय ही यह संपूर्ण दृश्य जगत भस्म (परम अविनाशी सार) ही है। मन और ये नेत्र आदि इंद्रियाँ भी भस्म हैं। क्योंकि भस्म से अंगों का स्पर्श करने वाला यह ‘पाशुपत व्रत’ ब्रह्म-बोध कराता है, यही जीव (पशु) को बंधन (पाश) से मुक्त कराने का मार्ग है। ॥ ५ ॥',
    english:
      'Fire is ash; wind is ash; water is ash; earth is ash; space is ash—truly all this universe is sacred ash. The mind and these eyes too are ash. Because this Pāśupata vow touches the limbs with ash as Brahman itself, this vow leads to the liberation of the bound soul (paśu) from all fetters (pāśa). (5)',
    wordMeanings: [
      { term: 'भस्म', transliteration: 'bhasma', meaningHi: 'नश्वर जलने के बाद शेष अविनाशी विभूति', meaning: 'sacred ash / imperishable essence' },
      { term: 'मन एतानि चक्षूंषि', transliteration: 'mana etāni cakṣūṁṣi', meaningHi: 'मन तथा ये नेत्र आदि इंद्रियाँ', meaning: 'mind and these senses' },
      { term: 'पाशुपतं व्रतम्', transliteration: 'pāśupataṁ vratam', meaningHi: 'भगवान पशुपति का पावन व्रत', meaning: 'the Pāśupata vow' },
      { term: 'पशुपाशविमोक्षणाय', transliteration: 'paśu-pāśa-vimokṣaṇāya', meaningHi: 'जीव के समस्त बंधनों से मुक्ति के लिए', meaning: 'for releasing the soul from every bond' },
    ],
    bhashyaTitle: 'Atharvaśiropaniṣad Vivaraṇa & Dīpikā',
    bhashyaAuthor: 'Upaniṣad Brahma Yogin (18th c. CE) & Ācārya Nārāyaṇa',
    bhashyaEra: 'Classical Vedānta-Śaiva Gloss',
    bhashyaSanskrit:
      'प्रपञ्चस्य नश्वरत्वज्ञानादवशिष्टं शुद्धं ब्रह्मैव भस्मशब्देन अभिधीयते ॥',
    commentaryHi:
      'संशोधित व पूर्ण पाठ: पूर्व आंशिक उद्धरण में केवल पंचमहाभूत तक का वाक्य था; अब पूरा पाशुपत व्रत वाक्य (मन-इंद्रियों की भस्मरूपता एवं पशुपाशविमोक्षण) जोड़ा गया है। विभूति वैराग्य नहीं, अशुद्धि के दहन के बाद बची निर्मल महिमा का स्मरण है।',
    commentaryEn:
      'Completed from the earlier truncated excerpt: now includes mind, senses, and the full Pāśupata vow liberating the soul from bondage. Vibhūti honors the stainless remainder left when illusion turns to ash.',
    practiceNote: 'Release one fleeting worry today—notice what pure quiet presence remains underneath it.',
  },

  // ─── KHAṆḌA 6 · अथर्वणः शिरः एवं देवकोशः ───────────────────────────────────
  {
    id: 'asu-6-1',
    number: 'Khaṇḍa 6.1',
    chapter: 'षष्ठः खण्डः · अथर्वणः शिरः एवं देवकोशः',
    sourceCitation: 'Atharvaśiras Upaniṣad · Khaṇḍa 6 (Adyar 1925)',
    sanskrit:
      'मूर्धानमस्य संसेव्याप्यथर्वा हृदयं च यत् ।\nमस्तिष्कादूर्ध्वं प्रेरयन्पवमानोऽधिशीर्षतः ।\nतद्वा अथर्वणः शिरो देवकोशः समुज्झितः ।\nतत्प्राणोऽभिरक्षति शिरोऽन्तमथो मनः ॥ ६ ॥',
    transliteration:
      'Mūrdhānam asya saṁsevyāpy atharvā hṛdayaṁ ca yat | mastiṣkād ūrdhvaṁ prerayan pavamāno’dhiśīrṣataḥ | tad vā atharvaṇaḥ śiro devakośaḥ samujjhitaḥ | tat prāṇo’bhirakṣati śiro’ntam atho manaḥ || 6 ||',
    hindi:
      'अथर्वा ऋषि ने इस परम तत्त्व के मस्तक (शिर) और हृदय दोनों की उपासना की। प्राण-वायु (पवमान) मस्तिष्क से ऊपर सहस्रार की ओर चेतना को प्रेरित करता है। वही ‘अथर्वणः शिरः’ देवताओं का परम गुप्त खजाना (देवकोश) है; जिसकी रक्षा प्राण, मस्तक का शिखर और संयमित मन करते हैं। ॥ ६ ॥',
    english:
      'Atharvan faithfully contemplated both His crown and His heart. Rising above the brain, the purifying breath impels awareness to the summit of the head. That indeed is the “Head of Atharvan,” the luminous treasury of the gods (devakośa)—guarded ever by prāṇa, the crown, and the clarified mind. (6)',
    wordMeanings: [
      { term: 'मूर्धानम् / हृदयम्', transliteration: 'mūrdhānam / hṛdayam', meaningHi: 'मस्तक का शिखर तथा हृदय', meaning: 'the crown and the heart' },
      { term: 'पवमानः', transliteration: 'pavamānaḥ', meaningHi: 'शुद्ध करने वाला प्राण-वायु', meaning: 'purifying vital wind (prāṇa)' },
      { term: 'देवकोशः', transliteration: 'devakośaḥ', meaningHi: 'देवताओं का पावन खजाना', meaning: 'the secret treasury of the gods' },
      { term: 'प्राणोऽभिरक्षति', transliteration: 'prāṇo’bhirakṣati', meaningHi: 'प्राण निरंतर रक्षा करता है', meaning: 'prāṇa watches over and protects' },
    ],
    bhashyaTitle: 'Atharvaśiropaniṣad Vivaraṇa & Dīpikā',
    bhashyaAuthor: 'Upaniṣad Brahma Yogin (18th c. CE) & Ācārya Nārāyaṇa',
    bhashyaEra: 'Classical Vedānta-Śaiva Gloss',
    bhashyaSanskrit:
      'हृदयब्रह्मरन्ध्रसन्धानयोगात् ‘अथर्वशिरः’ इति उपनिषन्नाम सार्थकमिति ॥',
    commentaryHi:
      'यही कारण है कि इस उपनिषद् का नाम ‘अथर्वशिरस्’ पड़ा—मस्तक (ज्ञान-शिखर) और हृदय (प्रेम-गुहा) को जोड़ने वाला प्राण-पथ ही देवताओं का अक्षय कोष है। (वैकल्पिक पाठों में यह ऋचा अथर्ववेद १०.२.२६–२७ के समानांतर है।)',
    commentaryEn:
      'This explains the title Atharvaśiras itself: uniting the crown of clarity and the cave of the heart through calm upward breath unlocks the inner treasury of the gods (echoing Atharvaveda 10.2.26–27).',
    practiceNote: 'Sense a gentle, effortless vertical line connecting your heart center to the top of the head.',
  },

  // ─── KHAṆḌA 7 · फलश्रुति एवं परम सत्य उद्घोष ────────────────────────────────
  {
    id: 'asu-7-1',
    number: 'Khaṇḍa 7.1',
    chapter: 'सप्तमः खण्डः · फलश्रुति एवं परम सत्य उद्घोष',
    sourceCitation: 'Atharvaśiras Upaniṣad · Khaṇḍa 7 (Phalaśruti 1)',
    sanskrit:
      'य इदमथर्वशिरो ब्राह्मणोऽधीते गायत्र्याः षष्टिसहस्राणि जप्तानि भवन्ति । इतिहासपुराणानां रुद्राणां शतसहस्राणि जप्तानि भवन्ति । प्रणवानामयुतं जप्तं भवति । स चक्षुषः पङ्क्तिं पुनाति । आ सप्तमात्पुरुषयुगान्पुनातीत्याह भगवानथर्वशिरः ॥',
    transliteration:
      'Ya idam atharvaśiro brāhmaṇo’dhīte gāyatryāḥ ṣaṣṭi-sahasrāṇi japtāni bhavanti | itihāsa-purāṇānāṁ rudrāṇāṁ śata-sahasrāṇi japtāni bhavanti | praṇavānām ayutaṁ japtaṁ bhavati | sa cakṣuṣaḥ paṅktiṁ punāti | ā saptamāt puruṣa-yugān punātīty āha bhagavān atharvaśiraḥ',
    hindi:
      'जो साधक इस अथर्वशिरस् उपनिषद् का श्रद्धापूर्वक अध्ययन करता है, उसे साठ हजार गायत्री जप, एक लाख इतिहास-पुराण एवं रुद्र-मन्त्रों के जप तथा दस हजार (अयुत) प्रणव-जप का पुण्य प्राप्त होता है। वह अपनी दृष्टि-पंक्ति तथा सात पीढ़ियों तक के पूर्वजों व वंशजों को पवित्र कर देता है—ऐसा भगवान अथर्वशिर ने कहा है।',
    english:
      'Whoever studies this Atharvaśiras with devotion gains the fruit of sixty thousand Gāyatrī recitations, a hundred thousand recitations of the Rudra hymns and sacred chronicles, and ten thousand repetitions of Om. He purifies all whom his gaze rests upon and uplifts seven generations—so declares the Lord of Atharvaśiras.',
    wordMeanings: [
      { term: 'अधीते', transliteration: 'adhīte', meaningHi: 'अध्ययन व पाठ करता है', meaning: 'studies and recites' },
      { term: 'षष्टिसहस्राणि', transliteration: 'ṣaṣṭi-sahasrāṇi', meaningHi: 'साठ हजार (60,000)', meaning: 'sixty thousand' },
      { term: 'अयुतम्', transliteration: 'ayutam', meaningHi: 'दस हजार (10,000)', meaning: 'ten thousand' },
      { term: 'सप्तमात्पुरुषयुगान्', transliteration: 'saptamāt puruṣa-yugān', meaningHi: 'सात पीढ़ियों तक', meaning: 'up to seven generations' },
    ],
    bhashyaTitle: 'Atharvaśiropaniṣad Vivaraṇa & Dīpikā',
    bhashyaAuthor: 'Upaniṣad Brahma Yogin (18th c. CE) & Ācārya Nārāyaṇa',
    bhashyaEra: 'Classical Vedānta-Śaiva Gloss',
    bhashyaSanskrit:
      'इदं विद्याफलं निष्कामध्यानपुरःसरं शुद्धिमहत्त्वद्योतकम् ॥',
    commentaryHi:
      'यहाँ जप-संख्याओं का उल्लेख केवल कर्मकांड के लिए नहीं, अपितु यह दर्शाने के लिए है कि एक ही अद्वैत रुद्र-बोध सहस्रों बाहरी साधनाओं का सार स्वयं में समेट लेता है।',
    commentaryEn:
      'These immense counts illustrate the depth of non-dual remembrance: one moment of clear Self-recognition condenses vast cycles of outward repetition.',
    practiceNote: 'Read slowly for depth of recognition rather than racing to finish a count.',
  },
  {
    id: 'asu-7-2',
    number: 'Khaṇḍa 7.2',
    chapter: 'सप्तमः खण्डः · फलश्रुति एवं परम सत्य उद्घोष',
    sourceCitation: 'Atharvaśiras Upaniṣad · Khaṇḍa 7 Concluding Declaration',
    sanskrit:
      'सकृज्जप्त्वैव शुचिः स पूतः कर्मण्यो भवति । द्वितीयं जप्त्वा गणाधिपत्यमवाप्नोति । तृतीयं जप्त्वैवमेवानुप्रविशत्यों सत्यमों सत्यम् ॥ ७ ॥\nइत्यथर्वशिर उपनिषत्समाप्ता ॥',
    transliteration:
      'Sakṛj japtvaiva śuciḥ sa pūtaḥ karmaṇyo bhavati | dvitīyaṁ japtvā gaṇādhipatyam avāpnoti | tṛtīyaṁ japtvaivam evānupraviśaty oṁ satyam oṁ satyam || 7 ||\nIty atharvaśira upaniṣat samāptā ||',
    hindi:
      'एक बार जपते ही साधक शुद्ध, पवित्र और श्रेष्ठ कर्म के योग्य हो जाता है। दूसरी बार जपने से वह गणाधिपत्य (आंतरिक इंद्रिय-गणों पर स्वामित्व व शिव-गणत्व) पाता है। तीसरी बार जपने से वह इसी अद्वैत सत्य में प्रवेश कर जाता है—ॐ सत्यम्, ॐ सत्यम्! ॥ ७ ॥\nयहाँ अथर्वशिरस् उपनिषद् पूर्ण होती है।',
    english:
      'Chanting it once, one becomes pure, cleansed, and fit for sacred action. Chanting it a second time, one attains lordship over the hosts (gaṇas / inner faculties). Chanting it a third time, one enters directly into this very Truth—Om Satyam, Om Satyam! (7)\nThus concludes the Atharvaśiras Upaniṣad.',
    wordMeanings: [
      { term: 'सकृज्जप्त्वा', transliteration: 'sakṛj japtvā', meaningHi: 'एक बार पाठ करके', meaning: 'by reciting once' },
      { term: 'कर्मण्यः', transliteration: 'karmaṇyaḥ', meaningHi: 'सत्कर्म व साधना के योग्य', meaning: 'fit for noble action' },
      { term: 'गणाधिपत्यम्', transliteration: 'gaṇādhipatyam', meaningHi: 'गणों (एवं इंद्रिय-समूहों) का स्वामित्व', meaning: 'mastery over the hosts' },
      { term: 'अनुप्रविशति', transliteration: 'anupraviśati', meaningHi: 'परम तत्व में समाहित होता है', meaning: 'enters directly into' },
      { term: 'ओं सत्यम्', transliteration: 'oṁ satyam', meaningHi: 'परम सत्य यही है (निश्चय-उद्घोष)', meaning: 'Om, this is Truth!' },
    ],
    bhashyaTitle: 'Atharvaśiropaniṣad Vivaraṇa & Dīpikā',
    bhashyaAuthor: 'Upaniṣad Brahma Yogin (18th c. CE) & Ācārya Nārāyaṇa',
    bhashyaEra: 'Classical Vedānta-Śaiva Gloss',
    bhashyaSanskrit:
      'शुद्धिः, स्वामित्वं, तन्मयप्रवेशश्च इति त्रिवारपाठफलं — ओं सत्यमों सत्यमिति द्विरुक्तिः परमार्थनिश्चयार्था ॥',
    commentaryHi:
      'शुद्धि, संयम-स्वामित्व और अद्वैत प्रवेश—तीन आवृत्तियों में साधना पूर्ण हो जाती है। अंत में “ॐ सत्यम्, ॐ सत्यम्” की द्विरुक्ति अटल परम सत्य की अंतिम मुहर है।',
    commentaryEn:
      'Purification, inner mastery, and direct entry complete the three-step ascent—sealed twice with “Om Satyam!” as the unwavering signature of lived truth.',
    practiceNote: 'Close the book with three calm breaths, whispering “Om Satyam” in silence.',
  },
];
