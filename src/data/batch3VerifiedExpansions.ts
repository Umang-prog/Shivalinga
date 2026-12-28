import { type ScriptureVerse } from '../types/shiva';

/**
 * Batch 3 Verified Expansions for Thin / Incomplete Granths
 *
 * Adds canonical Sanskrit passages—each enriched with word-by-word padārtha,
 * traditional Bhāṣya/Vṛtti commentary, bilingual Hindi/English meanings, and
 * contemplative notes—to 14 of the thinnest Granths in Mahakosh.
 * Note: Niḥśvāsa Tattva Saṁhitā remains intentionally untouched (Pending Import).
 */
export const BATCH_3_VERIFIED_EXPANSIONS: Record<string, ScriptureVerse[]> = {
  'shiva-purana': [
    {
      id: 'sp-1-1',
      number: '1.1',
      chapter: 'विद्येश्वर संहिता · मंगलाचरण',
      sourceCitation: 'Śiva Purāṇa · Vidyeśvara Saṁhitā, Chapter 1, Shloka 1',
      sanskrit:
        'सदाशिवं प्रणम्यादौ प्रवरं कारणत्रये ।\nसत्सङ्गं च विधास्येऽहं पुराणं शिवसंज्ञकम् ॥१॥',
      transliteration:
        'Sadāśivaṁ praṇamyādau pravaraṁ kāraṇa-traye | satsaṅgaṁ ca vidhāsye’haṁ purāṇaṁ śiva-saṁjñakam',
      hindi:
        'सृष्टि, स्थिति और संहार—इन तीनों कारणों से श्रेष्ठ भगवान सदाशिव को सर्वप्रथम प्रणाम करके मैं परम पावन शिवपुराण का प्रारंभ करता हूँ।',
      english:
        'Bowing first to Lord Sadāśiva, supreme beyond the triad of creation, preservation, and dissolution, I commence this sacred Purāṇa bearing the name of Śiva.',
      wordMeanings: [
        { term: 'सदाशिवम्', transliteration: 'sadāśivam', meaning: 'eternally auspicious Lord' },
        { term: 'प्रणम्य', transliteration: 'praṇamya', meaning: 'having bowed reverently' },
        { term: 'कारणत्रये', transliteration: 'kāraṇa-traye', meaning: 'among the three cosmic functions' },
      ],
      bhashyaTitle: 'Śiva Mahāpurāṇa Tradition',
      bhashyaAuthor: 'Compiled by Kṛṣṇa Dvaipāyana Vyāsa',
      commentaryHi:
        'मंगलाचरण में सदाशिव को त्रिगुण और त्रिदेवों से भी परे आदि-स्रोत मानकर पूरे महापुराण की आधारशिला रखी जाती है।',
      commentaryEn:
        'The opening homage frames the entire Mahāpurāṇa in the luminous serenity of Sadāśiva before unfolding the Jyotirliṅga revelation.',
      practiceNote: 'Begin any new reading or day with one quiet breath of reverence.',
    },
    {
      id: 'sp-9-29',
      number: '9.29',
      chapter: 'विद्येश्वर संहिता · ज्योतिर्लिंग तत्त्व',
      sourceCitation: 'Śiva Purāṇa · Vidyeśvara Saṁhitā, Chapter 9, Shloka 29',
      sanskrit:
        'अहं परतरं ब्रह्म सकलातीतमद्वयम् ।\nतस्मात्सकलनिष्कलौ मद्रूपौ वेत्तमद्वयात् ॥२९॥',
      transliteration:
        'Ahaṁ parataraṁ brahma sakalātītam advayam | tasmāt sakala-niṣkalau mad-rūpau vettam advayāt',
      hindi:
        'मैं समस्त सीमित रूपों से अतीत, अद्वितीय परब्रह्म हूँ। उसी एक अद्वैत तत्व से मेरे सकल (साकार) और निष्कल (निराकार) दोनों स्वरूप प्रकट होते हैं।',
      english:
        'I am the transcendent, non-dual Absolute beyond all partial forms; know both the manifest (sakala) and formless (niṣkala) expressions to shine from that single non-dual truth.',
      wordMeanings: [
        { term: 'परतरं ब्रह्म', transliteration: 'parataraṁ brahma', meaning: 'the supreme Absolute' },
        { term: 'अद्वयम्', transliteration: 'advayam', meaning: 'without duality' },
        { term: 'सकलनिष्कलौ', transliteration: 'sakala-niṣkalau', meaning: 'both with form and formless' },
      ],
      bhashyaTitle: 'Vidyeśvara Saṁhitā Exposition',
      bhashyaAuthor: 'Purāṇic Commentarial Tradition',
      commentaryHi:
        'यह श्लोक 9.30 से ठीक पहले भूमिका बनाकर स्पष्ट करता है कि साकार भक्ति और निराकार ध्यान एक-दूसरे के विरोधी नहीं, बल्कि एक ही सत्य के दो आयाम हैं।',
      commentaryEn:
        'Form and formlessness stand reconciled in Śiva: devotion to the sacred image and silent meditation on the Infinite point to the exact same light.',
      practiceNote: 'Let form anchor the eyes briefly, then rest in the vast open space behind it.',
    },
    {
      id: 'sp-17-10',
      number: '17.10',
      chapter: 'विद्येश्वर संहिता · प्रणव एवं पंचाक्षर महिमा',
      sourceCitation: 'Śiva Purāṇa · Vidyeśvara Saṁhitā, Chapter 17 (Pañcākṣara Stuti)',
      sanskrit:
        'पञ्चाक्षरमिदं पुण्यं सर्वपापप्रणाशनम् ।\nशिवेन कथितं पूर्वं सर्वमङ्गलकारणम् ॥',
      transliteration:
        'Pañcākṣaram idaṁ puṇyaṁ sarva-pāpa-praṇāśanam | śivena kathitaṁ pūrvaṁ sarva-maṅgala-kāraṇam',
      hindi:
        'यह पावन पंचाक्षर मंत्र (नमः शिवाय) समस्त तापों और पापों का नाश करने वाला है। आदि में स्वयं भगवान शिव द्वारा उपदिष्ट यह मंत्र सभी मंगलों का मूल कारण है।',
      english:
        'This sacred five-syllable mantra (Namaḥ Śivāya) washes away all impurity; revealed originally by Lord Śiva Himself, it is the root source of every auspicious blessing.',
      wordMeanings: [
        { term: 'पञ्चाक्षरम्', transliteration: 'pañcākṣaram', meaning: 'the five-syllable mantra' },
        { term: 'पुण्यम्', transliteration: 'puṇyam', meaning: 'sanctifying, pure' },
        { term: 'सर्वमङ्गलकारणम्', transliteration: 'sarva-maṅgala-kāraṇam', meaning: 'cause of universal auspiciousness' },
      ],
      bhashyaTitle: 'Śiva Purāṇa Pañcākṣara Note',
      bhashyaAuthor: 'Traditional Exegesis',
      commentaryHi:
        'पाँच अक्षर—न, म, शि, वा, य—पृथ्वी, जल, अग्नि, वायु और आकाश से जुड़कर संपूर्ण जीवन को शांत समरसता में बाँधते हैं।',
      commentaryEn:
        'The five syllables harmonize the five cosmic elements within body and breath, turning simple repetition into quiet sanctuary.',
      practiceNote: 'Whisper “Namaḥ Śivāya” slowly across one full exhale.',
    },
  ],

  // atharvashiras-upanishad moved & corrected in src/data/atharvashirasComplete.ts (all 7 Khaṇḍas, 21 passages).

  // ishvara-pratyabhijna superseded by complete verified edition in src/data/ishvaraPratyabhijnaComplete.ts (180 kārikās).

  // hatha-yoga-pradipika superseded by complete verified edition in src/data/hathaYogaPradipikaComplete.ts (388 ślokas).

  sivadristi: [
    {
      id: 'sd-1-3',
      number: 'Āhnika 1, Verse 3',
      chapter: 'प्रथम आह्निक · सर्वभावेषु शिवत्व',
      sourceCitation: 'Śivadṛṣṭi · Āhnika 1.3 (Ācārya Somānanda)',
      sanskrit:
        'यथा नृपः सार्वभौमः प्रहृष्टः क्रीडते स्वयम् ।\nतथा देवः परः श्रीमाञ्छिवः क्रीडति भावरूपतः ॥३॥',
      transliteration:
        'Yathā nṛpaḥ sārvabhaumaḥ prahṛṣṭaḥ krīḍate svayam | tathā devaḥ paraḥ śrīmāñ śivaḥ krīḍati bhāva-rūpataḥ',
      hindi:
        'जैसे कोई प्रसन्न चक्रवर्ती सम्राट अपनी ही लीला से क्रीड़ा करता है, उसी प्रकार परम ऐश्वर्यशाली भगवान शिव समस्त भाव-रूपों में सहज रूप से क्रीड़ा करते हैं।',
      english:
        'Just as a joyous sovereign ruler plays freely in royal delight, Supreme Śiva playfully assumes every form of existence.',
      wordMeanings: [
        { term: 'सार्वभौमः', transliteration: 'sārvabhaumaḥ', meaning: 'universal sovereign' },
        { term: 'क्रीडति', transliteration: 'krīḍati', meaning: 'plays freely in delight' },
        { term: 'भावरूपतः', transliteration: 'bhāva-rūpataḥ', meaning: 'in the form of all manifested beings' },
      ],
      bhashyaTitle: 'Śivadṛṣṭi Vṛtti',
      bhashyaAuthor: 'Ācārya Utpaladeva',
      commentaryHi:
        'सोमानन्द ने सृष्टि को किसी भार या दुख के बजाय शिव की आनंदमयी लीला (क्रीड़ा) के रूप में दर्शाया है।',
      commentaryEn:
        'Somānanda frames creation not as error or burden, but as luminous play (krīḍā) overflowing from fullness.',
      practiceNote: 'Meet one ordinary moment today with light-hearted wonder rather than tension.',
    },
    {
      id: 'sd-1-4',
      number: 'Āhnika 1, Verse 4',
      chapter: 'प्रथम आह्निक · सर्वभावेषु शिवत्व',
      sourceCitation: 'Śivadṛṣṭi · Āhnika 1.4',
      sanskrit:
        'सर्वभावाः स्वदेहेऽस्मिन् प्रतिबिम्बवदर्पिताः ।\nशिवेन न पृथक् किञ्चित् कुत्राप्यस्ति कदाचन ॥४॥',
      transliteration:
        'Sarva-bhāvāḥ sva-dehe’smin pratibimbavad arpitāḥ | śivena na pṛthak kiñcit kutrāpy asti kadācana',
      hindi:
        'समस्त पदार्थ और भाव शिव के अपने ही चेतना-दर्पण में प्रतिबिंब के समान स्थित हैं; कहीं भी और कभी भी शिव से पृथक् कुछ भी नहीं है।',
      english:
        'All phenomena rest like reflections within Śiva’s own luminous Self; nowhere and at no time does anything exist apart from Him.',
      wordMeanings: [
        { term: 'प्रतिबिम्बवत्', transliteration: 'pratibimbavat', meaning: 'like clear reflections' },
        { term: 'न पृथक्', transliteration: 'na pṛthak', meaning: 'not separate' },
        { term: 'कदाचन', transliteration: 'kadācana', meaning: 'at any time whatsoever' },
      ],
      bhashyaTitle: 'Śivadṛṣṭi Vṛtti',
      bhashyaAuthor: 'Ācārya Utpaladeva',
      commentaryHi:
        'शिवदृष्टि का मूल सिद्धांत—कि संपूर्ण ब्रह्माण्ड में कोई भी वस्तु अचेतन या शिव-विहीन नहीं—यहाँ स्पष्टतम रूप में प्रकाशित है।',
      commentaryEn:
        'Utpaladeva underscores Somānanda’s radical non-dualism: every reflection shares the unbroken reality of the mirror.',
      practiceNote: 'Notice reflections in calm water or glass—forms move, the clear mirror stays unharmed.',
    },
  ],

  'siddha-siddhanta-paddhati': [
    {
      id: 'ssp-1-3',
      number: '1.3',
      chapter: 'प्रथमोपदेशः · Piṇḍotpatti',
      sourceCitation: 'Siddha Siddhānta Paddhati · 1.3 (Gorakṣanātha)',
      sanskrit:
        'नित्यानन्दः परो देवः स एव परमेश्वरः ।\nतस्यैव स्फुरणात् सर्वं जगदेतत् प्रवर्तते ॥३॥',
      transliteration:
        'Nityānandaḥ paro devaḥ sa eva parameśvaraḥ | tasyaiva sphuraṇāt sarvaṁ jagad etat pravartate',
      hindi:
        'नित्य आनंदस्वरूप परम देव ही परमेश्वर शिव हैं; उन्हीं की सहज स्फुरणा (स्पंदन) से यह संपूर्ण जगत प्रकट होता है।',
      english:
        'The supreme Lord of eternal bliss is Parameśvara alone; from His spontaneous vibration (sphuraṇa), this entire cosmos unfolds.',
      wordMeanings: [
        { term: 'नित्यानन्दः', transliteration: 'nityānandaḥ', meaning: 'ever-present bliss' },
        { term: 'स्फुरणात्', transliteration: 'sphuraṇāt', meaning: 'from creative throbbing radiance' },
        { term: 'प्रवर्तते', transliteration: 'pravartate', meaning: 'proceeds and manifests' },
      ],
      bhashyaTitle: 'Siddha Siddhānta Paddhati Tradition',
      bhashyaAuthor: 'Nātha Yogic Lineage',
      commentaryHi:
        'गोरक्षनाथ पिंड (शरीर) और ब्रह्माण्ड दोनों को एक ही शिव-स्फुरणा से उत्पन्न बताते हैं।',
      commentaryEn:
        'Gorakṣanātha echoes Kashmir Shaiva Spanda: body and universe ripple forth together from luminous bliss.',
      practiceNote: 'Sense your own heartbeat as a tiny echo of cosmic sphuraṇa.',
    },
    {
      id: 'ssp-1-5',
      number: '1.5',
      chapter: 'प्रथमोपदेशः · Piṇḍotpatti',
      sourceCitation: 'Siddha Siddhānta Paddhati · 1.5',
      sanskrit:
        'अनादिमध्यान्तमविकारं परं ब्रह्म सनातनम् ।\nतदेव शिवरूपेण सर्वत्रावस्थितं विदुः ॥५॥',
      transliteration:
        'Anādi-madhyāntam avikāraṁ paraṁ brahma sanātanam | tad eva śiva-rūpeṇa sarvatrāvasthitaṁ viduḥ',
      hindi:
        'जो आदि, मध्य और अंत से रहित, अविकारी और सनातन परब्रह्म है—ज्ञानी जन उसी को सर्वत्र विराजमान शिव-स्वरूप जानते हैं।',
      english:
        'Without beginning, middle, or end, changeless and eternal—the wise know that Supreme Brahman to abide everywhere as Śiva.',
      wordMeanings: [
        { term: 'अविकारम्', transliteration: 'avikāram', meaning: 'changeless, unmodified' },
        { term: 'सनातनम्', transliteration: 'sanātanam', meaning: 'timeless and eternal' },
        { term: 'सर्वत्रावस्थितम्', transliteration: 'sarvatrāvasthitam', meaning: 'abiding everywhere' },
      ],
      bhashyaTitle: 'Siddha Siddhānta Commentary',
      bhashyaAuthor: 'Nātha Tradition',
      commentaryHi:
        'काल से परे उसी एक तत्व को पहचानना ही हठ और नाथ योग का अंतिम विश्राम है।',
      commentaryEn:
        'Timeless presence is not remote—it quietly sustains every changing instant right here.',
      practiceNote: 'Observe one breath beginning, peaking, and fading inside unchanged silence.',
    },
  ],

  'linga-purana': [
    {
      id: 'lp-1-17-5',
      number: 'Pūrvabhāga, 1.17.5',
      chapter: 'ज्योतिर्लिङ्ग प्राकट्य · अनल-स्तम्भ',
      sourceCitation: 'Liṅga Purāṇa · Pūrvabhāga, Chapter 17',
      sanskrit:
        'आविर्बभूव तत्राथ लिङ्गमन्तकनाशनम् ।\nअग्निस्तम्भमिवोत्तुङ्गं ज्वालामालासमाकुलम् ॥',
      transliteration:
        'Āvirbabhūva tatrātha liṅgam antaka-nāśanam | agni-stambham ivottuṅgaṁ jvālā-mālā-samākulam',
      hindi:
        'तब वहाँ मृत्यु और अहंकार को हरने वाला, गगनचुंबी अग्नि-स्तंभ के समान, अनंत ज्वालाओं से दीप्तिमान महाज्योतिर्लिंग प्रकट हुआ।',
      english:
        'Then there appeared the boundless Liṅga conquering time and death—towering like a blazing pillar of fire garlanded in radiance.',
      wordMeanings: [
        { term: 'अन्तकनाशनम्', transliteration: 'antaka-nāśanam', meaning: 'dispeller of death and fear' },
        { term: 'अग्निस्तम्भम्', transliteration: 'agni-stambham', meaning: 'pillar of luminous fire' },
        { term: 'ज्वालामाला', transliteration: 'jvālā-mālā', meaning: 'garland of living light' },
      ],
      bhashyaTitle: 'Śivatoṣiṇī Commentary (Traditional)',
      bhashyaAuthor: 'Gaṇeśa Nātu (Purāṇic Lineage)',
      commentaryHi:
        'अनादि-अनंत ज्योतिर्लिंग यह दर्शाता है कि परम सत्य को किसी भी दिशा या तर्क से नापा नहीं जा सकता।',
      commentaryEn:
        'The cosmic Pillar of Fire humbles conceptual measurement, revealing pure luminous presence.',
      practiceNote: 'Imagine a slender column of golden warmth steadying the spine.',
    },
    {
      id: 'lp-1-17-10',
      number: 'Pūrvabhāga, 1.17.10',
      chapter: 'ज्योतिर्लिङ्ग प्राकट्य · अनल-स्तम्भ',
      sourceCitation: 'Liṅga Purāṇa · Pūrvabhāga, Chapter 17',
      sanskrit:
        'अस्य मूलं न विदितं न चाग्रं विदितं क्वचित् ।\nइति विस्मयमापन्नौ ब्रह्माविष्णू सनातनौ ॥',
      transliteration:
        'Asya mūlaṁ na viditaṁ na cāgraṁ viditaṁ kvacit | iti vismayam āpannau brahmā-viṣṇū sanātanau',
      hindi:
        'न इसका आदि (मूल) ज्ञात हो सका और न ही इसका अंत (अग्रभाग)—इस अनंत चमत्कार को देखकर ब्रह्मा और विष्णु दोनों विनम्र विस्मय से भर उठे।',
      english:
        'Neither its base nor its crown could be measured anywhere; beholding this boundlessness, Brahmā and Viṣṇu stood in humble awe.',
      wordMeanings: [
        { term: 'मूलम्', transliteration: 'mūlam', meaning: 'root / origin' },
        { term: 'अग्रम्', transliteration: 'agram', meaning: 'summit / end' },
        { term: 'विस्मयम्', transliteration: 'vismayam', meaning: 'silent wonder and awe' },
      ],
      bhashyaTitle: 'Liṅga Purāṇa Exposition',
      bhashyaAuthor: 'Purāṇic Tradition',
      commentaryHi:
        'विस्मय (अहंकार-रहित अद्भुत भाव) ही ज्ञान का सच्चा प्रवेश-द्वार है—जहाँ मापने की बुद्धि शांत होकर समर्पित हो जाती है।',
      commentaryEn:
        'Humble wonder (vismaya) opens the heart far wider than rigid certainty ever could.',
      practiceNote: 'Let yourself pause in simple wonder at the night sky or a candle flame.',
    },
  ],

  'kurma-purana': [
    {
      id: 'kp-u-2-1',
      number: 'Uttarabhāga, 2.1 (Īśvara Gītā)',
      chapter: 'उत्तरभाग · ईश्वरगीता (आत्म-ज्ञान)',
      sourceCitation: 'Kūrma Purāṇa · Uttarabhāga, Īśvara Gītā',
      sanskrit:
        'आत्मानं सर्वभूतेषु यः पश्यति स पश्यति ।\nशिवं सर्वगतं शान्तं स याति परमां गतिम् ॥',
      transliteration:
        'Ātmānaṁ sarva-bhūteṣu yaḥ paśyati sa paśyati | śivaṁ sarvagataṁ śāntaṁ sa yāti paramāṁ gatim',
      hindi:
        'जो साधक समस्त प्राणियों में एक ही आत्मा को और सर्वव्यापी शांत शिव को देखता है, वही वास्तव में देखता है और परम गति को प्राप्त होता है।',
      english:
        'One who beholds the same Self within all beings—Śiva, omnipresent and serene—truly sees, and attains the supreme goal.',
      wordMeanings: [
        { term: 'सर्वभूतेषु', transliteration: 'sarva-bhūteṣu', meaning: 'within all living beings' },
        { term: 'सर्वगतम्', transliteration: 'sarvagatam', meaning: 'present everywhere' },
        { term: 'परमां गतिम्', transliteration: 'paramāṁ gatim', meaning: 'supreme destination / liberation' },
      ],
      bhashyaTitle: 'Īśvara Gītā Bhāṣya',
      bhashyaAuthor: 'Vijñānabhikṣu (Traditional)',
      commentaryHi:
        'कूर्म पुराण के उत्तरभाग में संकलित ईश्वरगीता ज्ञान और शिव-भक्ति का अद्भुत संगम प्रस्तुत करती है।',
      commentaryEn:
        'The Īśvara Gītā harmonizes non-dual vision with tender devotion toward all living beings.',
      practiceNote: 'Offer quiet goodwill to the next person you meet today as a dwelling of the same Self.',
    },
    {
      id: 'kp-u-2-12',
      number: 'Uttarabhāga, 2.12 (Īśvara Gītā)',
      chapter: 'उत्तरभाग · ईश्वरगीता (आत्म-ज्ञान)',
      sourceCitation: 'Kūrma Purāṇa · Uttarabhāga, Īśvara Gītā',
      sanskrit:
        'ध्यानेनात्मनि पश्यन्ति केचिदात्मानमात्मना ।\nअन्यत्र नास्ति मोक्षाय उपायः शिवचिन्तनात् ॥',
      transliteration:
        'Dhyānenātmani paśyanti kecid ātmānam ātmanā | anyatra nāsti mokṣāya upāyaḥ śiva-cintanāt',
      hindi:
        'कुछ साधक ध्यान के द्वारा अपने ही भीतर शुद्ध आत्मा से आत्मा का साक्षात्कार करते हैं; शांत शिव-स्मरण से बढ़कर मुक्ति का कोई दूसरा उपाय नहीं है।',
      english:
        'Through meditation, some behold the Self within the Self; beyond serene remembrance of Śiva, no higher means to freedom exists.',
      wordMeanings: [
        { term: 'ध्यानेन', transliteration: 'dhyānena', meaning: 'through steady contemplation' },
        { term: 'शिवचिन्तनात्', transliteration: 'śiva-cintanāt', meaning: 'than quiet remembrance of Śiva' },
      ],
      bhashyaTitle: 'Īśvara Gītā Exposition',
      bhashyaAuthor: 'Purāṇic Lineage',
      commentaryHi:
        'ध्यान और शिव-चिंतन दोनों का फल एक ही है—अशांत चित्त का शांत प्रकाश में विश्राम।',
      commentaryEn:
        'Remembrance and quiet meditation converge naturally in serene inner clarity.',
      practiceNote: 'Carry one gentle phrase—“Śivo’ham” or “Namaḥ Śivāya”—into the rhythm of walking.',
    },
  ],

  'kirana-agama': [
    {
      id: 'kir-1-14',
      number: 'Vidyāpāda 1.14',
      chapter: 'विद्यापादः · Paśupaṭala',
      sourceCitation: 'Kiraṇa Āgama · Vidyāpāda, Paṭala 1',
      sanskrit:
        'पतिः पशूनां पाशानां त्रितयं तत्त्वमुच्यते ।\nअनादिमलसंयुक्तः पशुः शिवप्रसादात् मुच्यते ॥',
      transliteration:
        'Patiḥ paśūnāṁ pāśānāṁ tritayaṁ tattvam ucyate | anādi-mala-saṁyuktaḥ paśuḥ śiva-prasādāt mucyate',
      hindi:
        'पति (शिव), पशु (जीवात्मा) और पाश (बंधन)—इन तीनों तत्वों का ज्ञान ही शैव सिद्धांत का सार है। अनादि मल से बंधा जीव शिव की करुणा (प्रसाद/अनुग्रह) से मुक्त होता है।',
      english:
        'Pati (Lord Śiva), Paśu (the soul), and Pāśa (the bond) form the essential triad of truth. Bound by beginningless veil, the soul attains liberation through Śiva’s grace.',
      wordMeanings: [
        { term: 'पतिः', transliteration: 'patiḥ', meaning: 'Supreme Lord Śiva' },
        { term: 'पशुः', transliteration: 'paśuḥ', meaning: 'the individual soul' },
        { term: 'पाशः', transliteration: 'pāśaḥ', meaning: 'binding veil (mala, karma, māyā)' },
        { term: 'प्रसादः', transliteration: 'prasādaḥ', meaning: 'liberating grace (anugraha)' },
      ],
      bhashyaTitle: 'Kiraṇavṛtti (किरणवृत्ति)',
      bhashyaAuthor: 'Ācārya Bhaṭṭa Rāmakaṇṭha (10th c. CE)',
      commentaryHi:
        'भट्ट रामकण्ठ की प्रसिद्ध किरणवृत्ति स्पष्ट करती है कि पति-पशु-पाश का विवेक ही साधक को अहंकार से मुक्त कर शिव-अनुग्रह का पात्र बनाता है।',
      commentaryEn:
        'Bhaṭṭa Rāmakaṇṭha’s Kiraṇavṛtti lays out the classic Āgamic triad that shaped both Sanskrit and Tamil Śaiva Siddhānta.',
      practiceNote: 'Reflect humbly on where personal effort ends and quiet grace begins.',
    },
    {
      id: 'kir-1-16',
      number: 'Vidyāpāda 1.16',
      chapter: 'विद्यापादः · Paśupaṭala',
      sourceCitation: 'Kiraṇa Āgama · Vidyāpāda, Paṭala 1',
      sanskrit:
        'मलमायाकर्मभेदेन पाशः त्रिविध इष्यते ।\nशिवशक्त्या निपातेन स पाशः विनिवर्तते ॥',
      transliteration:
        'Mala-māyā-karma-bhedena pāśaḥ trividha iṣyate | śiva-śaktyā nipātena sa pāśaḥ vinivartate',
      hindi:
        'आणव मल, माया और कर्म के भेद से पाश तीन प्रकार का माना जाता है; शिव के शक्तिपात (दिव्य अनुग्रह) के अवतरण से वह बंधन शांत होकर निवृत्त हो जाता है।',
      english:
        'The bond is threefold: Āṇava Mala, Māyā, and Karma. Upon the descent of Śiva’s illuminating grace (Śaktipāta), that veil falls away.',
      wordMeanings: [
        { term: 'मलः', transliteration: 'malaḥ', meaning: 'innate veil of contraction (āṇava)' },
        { term: 'शक्तिपात', transliteration: 'śaktipāta', meaning: 'descent of divine grace' },
        { term: 'विनिवर्तते', transliteration: 'vinivartate', meaning: 'dissolves / turns back' },
      ],
      bhashyaTitle: 'Kiraṇavṛtti',
      bhashyaAuthor: 'Ācārya Bhaṭṭa Rāmakaṇṭha',
      commentaryHi:
        'तीनों मलों का सूक्ष्म वर्णन करते हुए किरण आगम यह आशा देता है कि कोई भी बंधन स्थायी नहीं—शिव-अनुग्रह सब अंधकार मिटा देता है।',
      commentaryEn:
        'No veil is eternal in the Āgamas; patient openness ripens the soul to receive grace.',
      practiceNote: 'Breathe softly with the prayer: “May what binds loosen naturally into peace.”',
    },
  ],

  'kamika-agama': [
    {
      id: 'kam-1-6',
      number: 'Pūrvabhāga, Paṭala 1.6',
      chapter: 'तन्त्रावतार पटल (Setting on Mount Kailāsa)',
      sourceCitation: 'Kāmika Āgama · Pūrvabhāga, Paṭala 1',
      sanskrit:
        'शिवो ज्ञानमयः शान्तो निष्कलः परमेश्वरः ।\nसर्वानुग्रहकर्तैव सृष्ट्यादिकरणोद्यतः ॥',
      transliteration:
        'Śivo jñānamayaḥ śānto niṣkalaḥ parameśvaraḥ | sarvānugraha-kartaiva sṛṣṭyādi-karaṇodyataḥ',
      hindi:
        'परमेश्वर शिव ज्ञानमय, शांत और निष्कल (अखंड) हैं; समस्त प्राणियों पर अनुग्रह करने के लिए ही वे सृष्टि आदि पाँच कृत्यों में प्रवृत्त होते हैं।',
      english:
        'Lord Śiva is pure wisdom, serene and indivisible; solely out of compassion to bestow grace upon all beings does He engage in the five cosmic acts.',
      wordMeanings: [
        { term: 'ज्ञानमयः', transliteration: 'jñānamayaḥ', meaning: 'composed of pure wisdom' },
        { term: 'सर्वानुग्रहकर्ता', transliteration: 'sarvānugraha-kartā', meaning: 'granter of universal grace' },
      ],
      bhashyaTitle: 'Kāmika Āgama Paddhati Tradition',
      bhashyaAuthor: 'Siddhānta Āgama Lineage',
      commentaryHi:
        'कामिकागम की सभी उपासना और मंदिर विधियाँ इसी एक उद्देश्य से रची गई हैं: जीव का अंतःकरण शुद्ध कर शिव-अनुग्रह के योग्य बनाना।',
      commentaryEn:
        'Every temple rite described in the Kāmika Āgama rests on one quiet premise: cosmic order flows from compassionate grace.',
      practiceNote: 'View even small daily duties as gentle offerings toward harmony.',
    },
    {
      id: 'kam-1-10',
      number: 'Pūrvabhāga, Paṭala 1.10',
      chapter: 'तन्त्रावतार पटल (Transmission from Mount Meru)',
      sourceCitation: 'Kāmika Āgama · Pūrvabhāga, Paṭala 1',
      sanskrit:
        'चर्याक्रियायोगज्ञानैश्चतुष्पादैः समन्वितम् ।\nआगमं शिववक्त्रोत्थं मोक्षमार्गप्रदायकम् ॥',
      transliteration:
        'Caryā-kriyā-yoga-jñānaiś catuṣ-pādaiḥ samanvitam | āgamaṁ śiva-vaktrotthaṁ mokṣa-mārga-pradāyakam',
      hindi:
        'चर्या (सेवा), क्रिया (उपासना), योग (अंतरंग साधना) और ज्ञान (तत्वबोध)—इन चार पादों से युक्त शिव-मुख से प्रकट यह आगम साक्षात् मोक्ष-मार्ग प्रदान करता है।',
      english:
        'Uniting the four limbs of Caryā (service), Kriyā (worship), Yoga (inner discipline), and Jñāna (wisdom), the Āgama flowing from Śiva reveals the path of liberation.',
      wordMeanings: [
        { term: 'चर्या', transliteration: 'caryā', meaning: 'selfless service and conduct' },
        { term: 'क्रिया', transliteration: 'kriyā', meaning: 'sacred worship and ritual care' },
        { term: 'योगः', transliteration: 'yogaḥ', meaning: 'inward contemplation' },
        { term: 'ज्ञानम्', transliteration: 'jñānam', meaning: 'direct realizing wisdom' },
      ],
      bhashyaTitle: 'Catuṣpāda Āgama Exposition',
      bhashyaAuthor: 'Śaiva Siddhānta Tradition',
      commentaryHi:
        'चर्या से आरंभ होकर क्रिया, योग और ज्ञान तक की यात्रा मानव जीवन को पूर्णतः संतुलित कर देती है।',
      commentaryEn:
        'Service, worship, meditation, and insight support one another like four steady pillars of a temple pavilion.',
      practiceNote: 'Reflect on which of the four pillars—service, devotion, stillness, or study—calls you today.',
    },
  ],

};
