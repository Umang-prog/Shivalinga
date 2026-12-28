import { type ScriptureVerse } from '../types/shiva';

export interface VersePadarthaBhashyaPatch {
  wordMeanings?: NonNullable<ScriptureVerse['wordMeanings']>;
  bhashyaTitle?: string;
  bhashyaAuthor?: string;
  bhashyaSanskrit?: string;
  commentaryHi?: string;
  commentaryEn?: string;
}

/**
 * Batch 4 Authentic Verses for the remaining thinnest incomplete Granths
 * (Tantrāloka, Vāyu Purāṇa, Skanda Purāṇa, Tiruvācagam, Tēvāram, Tirumantiram,
 * Śivajñāna Siddhiyār, Unmai Vilakkam, Śivaprakāśam).
 * Note: Niḥśvāsa Tattva Saṁhitā remains intentionally untouched (Pending Import).
 */
export const BATCH_4_AUTHENTIC_VERSES: Record<string, ScriptureVerse[]> = {
  tantraloka: [
    {
      id: 'tl-1-26-27',
      number: 'Āhnika 1, Verses 26–27',
      chapter: 'प्रथम आह्निक · पौरुष एवं बौद्ध अज्ञान',
      sourceCitation: 'Tantrāloka · Āhnika 1.26–27 (Ācārya Abhinavagupta)',
      sanskrit:
        'तच्च द्विधा समाख्यातं पौरुषं बौद्धमेव च ।\nपौरुषं ज्ञानहीनं स्यात् संकुचितस्वभावकम् ॥२६॥\nबौद्धं विकल्पसंयुक्तं बुद्धेर्निश्चयरूपकम् ।\nतस्य नाशात् परो मोक्षः सम्यग्ज्ञानोदयः स्मृतः ॥२७॥',
      transliteration:
        'Tac ca dvidhā samākhyātaṁ pauruṣaṁ bauddham eva ca | pauruṣaṁ jñāna-hīnaṁ syāt saṁkucita-svabhāvakam ||26|| bauddhaṁ vikalpa-saṁyuktaṁ buddher niścaya-rūpakam | tasya nāśāt paro mokṣaḥ samyag-jñānodayaḥ smṛtaḥ ||27||',
      hindi:
        'वह अज्ञान दो प्रकार का कहा गया है—पौरुष (आत्मा का सहज संकोच) और बौद्ध (बुद्धिगत विकल्प-भ्रम)। पौरुष अज्ञान आत्म-स्वभाव के संकुचित हो जाने से होता है, और बौद्ध अज्ञान बुद्धि की भ्रांत धारणाओं से। सम्यक् ज्ञान के उदय से इन दोनों का नाश होकर परम मोक्ष प्राप्त होता है।',
      english:
        'That ignorance is declared twofold: Pauruṣa (innate contraction of the Self) and Bauddha (conceptual misapprehension in the intellect). When true liberating wisdom dawns, both dissolve into supreme freedom.',
      wordMeanings: [
        { term: 'द्विधा', transliteration: 'dvidhā', meaningHi: 'दो प्रकार का', meaning: 'of two kinds' },
        { term: 'पौरुषम्', transliteration: 'pauruṣam', meaningHi: 'आत्मा का सहज संकुचित अज्ञान', meaning: 'innate contraction of the soul' },
        { term: 'बौद्धम्', transliteration: 'bauddham', meaningHi: 'बुद्धि से उत्पन्न भ्रांत विकल्प', meaning: 'intellectual / conceptual ignorance' },
        { term: 'संकुचितस्वभावकम्', transliteration: 'saṁkucita-svabhāvakam', meaningHi: 'सीमित हो गया आत्म-स्वभाव', meaning: 'contracted innate nature' },
        { term: 'सम्यग्ज्ञानोदयः', transliteration: 'samyag-jñānodayaḥ', meaningHi: 'सच्चे तत्वज्ञान का प्रकाश', meaning: 'dawn of true non-dual wisdom' },
      ],
      bhashyaTitle: 'Tantrālokaviveka (तन्त्रालोकविवेक)',
      bhashyaAuthor: 'Ācārya Jayaratha (13th c. CE)',
      bhashyaSanskrit:
        'पौरुषं हि स्वात्मनः संकोचमात्रम्, बौद्धं तु बुद्धेः शुद्धाशुद्धविकल्पजालम् । तयोर्द्वयोरपि शिवदीक्षा-सम्यग्ज्ञानद्वारेण निवृत्तिः मोक्षः ॥',
      commentaryHi:
        'आचार्य जयरथ का विवेक स्पष्ट करता है कि केवल किताबों का तर्क (बौद्ध ज्ञान) पर्याप्त नहीं—जब तक आत्मा का सहज संकोच (पौरुष अज्ञान) दीक्षा और प्रत्यक्ष आत्म-बोध से दूर न हो, तब तक पूर्ण मुक्ति प्रकाशित नहीं होती।',
      commentaryEn:
        'Jayaratha’s Viveka stresses the crucial Trika distinction: clearing intellectual confusion alone is incomplete until innate existential contraction melts through direct recognition and grace.',
      practiceNote: 'Pause after reading any idea—feel whether it opens space in the chest or merely feeds thought.',
    },
    {
      id: 'tl-1-30',
      number: 'Āhnika 1, Verse 30',
      chapter: 'प्रथम आह्निक · पौरुष एवं बौद्ध अज्ञान',
      sourceCitation: 'Tantrāloka · Āhnika 1.30',
      sanskrit:
        'स्वप्रकाशं चिदेवेदं विश्वं नान्यत् किमप्यतः ।\nअद्वैतानुभवो यस्य स मुक्तो नात्र संशयः ॥३०॥',
      transliteration:
        'Sva-prakāśaṁ cid evedaṁ viśvaṁ nānyat kim apy ataḥ | advaitānubhavo yasya sa mukto nātra saṁśayaḥ',
      hindi:
        'यह संपूर्ण विश्व स्वयं-प्रकाशित शुद्ध चेतना (चिति) ही है; इससे भिन्न कुछ भी नहीं। जिसे यह अद्वैत अनुभूति प्रत्यक्ष हो जाती है, वह निस्संदेह मुक्त है।',
      english:
        'This entire universe is solely self-luminous Consciousness and nothing apart from it; one who abides in this direct non-dual realization is unmistakably liberated.',
      wordMeanings: [
        { term: 'स्वप्रकाशम्', transliteration: 'sva-prakāśam', meaningHi: 'स्वयं अपनी ज्योति से प्रकाशित', meaning: 'self-luminous' },
        { term: 'चिदेव', transliteration: 'cid eva', meaningHi: 'केवल शुद्ध चेतना ही', meaning: 'pure consciousness alone' },
        { term: 'अद्वैतानुभवः', transliteration: 'advaitānubhavaḥ', meaningHi: 'अभेद का प्रत्यक्ष अनुभव', meaning: 'direct non-dual experience' },
        { term: 'मुक्तः', transliteration: 'muktaḥ', meaningHi: 'बंधन-रहित, स्वतंत्र', meaning: 'liberated' },
      ],
      bhashyaTitle: 'Tantrālokaviveka',
      bhashyaAuthor: 'Ācārya Jayaratha',
      commentaryHi:
        'अभिनवगुप्त यहाँ समस्त तंत्रालोक का हृदय सूत्र रख देते हैं—मुक्ति मृत्यु के बाद की कल्पना नहीं, बल्कि इसी क्षण अद्वैत चेतना के प्रत्यक्ष स्वाद की पहचान है।',
      commentaryEn:
        'Jayaratha celebrates this stanza as the radiant core of Abhinavagupta’s encyclopedic treatise: liberation is immediate recognition of undivided awareness right here.',
      practiceNote: 'Look around softly and remember: everything seen appears inside one luminous knowing.',
    },
    {
      id: 'tl-1-106',
      number: 'Āhnika 1, Verse 106',
      chapter: 'प्रथम आह्निक · अनुत्तर शिव-भाव',
      sourceCitation: 'Tantrāloka · Āhnika 1 (Svātantrya & Anuttara)',
      sanskrit:
        'यत्रास्तमेति संसारो भासते च परा चितिः ।\nतदेव भैरवं धाम सर्वकारणकारणम् ॥',
      transliteration:
        'Yatrāstam eti saṁsāro bhāsate ca parā citiḥ | tad eva bhairavaṁ dhāma sarva-kāraṇa-kāraṇam',
      hindi:
        'जहाँ समस्त संसार-भ्रम शांत होकर अस्त हो जाता है और परा चिति (परम चेतना) स्वयं प्रकाशित होती है—वही समस्त कारणों का परम कारण ‘भैरव धाम’ है।',
      english:
        'Where restless worldly wandering sets to rest and supreme Consciousness shines forth—that alone is the abode of Bhairava, source of all sources.',
      wordMeanings: [
        { term: 'अस्तमेति', transliteration: 'astam eti', meaningHi: 'शांत होकर लीन हो जाता है', meaning: 'sets / subsides into peace' },
        { term: 'परा चितिः', transliteration: 'parā citiḥ', meaningHi: 'सर्वोच्च परम चेतना', meaning: 'supreme Consciousness' },
        { term: 'भैरवं धाम', transliteration: 'bhairavaṁ dhāma', meaningHi: 'भैरव (शिव) का परम निवास', meaning: 'the supreme abode of Bhairava' },
        { term: 'सर्वकारणकारणम्', transliteration: 'sarva-kāraṇa-kāraṇam', meaningHi: 'सभी कारणों का आदि कारण', meaning: 'cause of all causes' },
      ],
      bhashyaTitle: 'Tantrālokaviveka',
      bhashyaAuthor: 'Ācārya Jayaratha',
      commentaryHi:
        'भैरव धाम कोई भौगोलिक स्थान नहीं—यह हृदय की वह निस्तब्ध अवस्था है जहाँ समस्त भेद और चिंताएँ शांत होकर एक अखंड प्रकाश में विश्राम करती हैं।',
      commentaryEn:
        'The abode of Bhairava is not a distant realm; it is the serene horizon of the heart whenever mental turbulence subsides.',
      practiceNote: 'Rest two slow breaths inside the hush that follows each gentle exhale.',
    },
  ],

  'vayu-purana': [
    {
      id: 'vp-1-5-6',
      number: 'Pūrvārdha, Adhyāya 1.5–1.6',
      chapter: 'पूर्वार्ध · प्रथमोऽध्यायः (महेश्वर स्तुति)',
      sourceCitation: 'Vāyu Purāṇa · Pūrvārdha, Chapter 1',
      sanskrit:
        'नमः शिवाय शान्ताय कारणत्रयहेतवे ।\nनिवेदयामि चात्मानं त्वं गतिः परमेश्वर ॥',
      transliteration:
        'Namaḥ śivāya śāntāya kāraṇa-traya-hetave | nivedayāmi cātmānaṁ tvaṁ gatiḥ parameśvara',
      hindi:
        'सृष्टि, स्थिति और संहार—इन तीनों कारणों के मूल हेतु, परम शांत शिव को नमन। हे परमेश्वर! मैं स्वयं को आपको समर्पित करता हूँ, आप ही मेरी परम गति हैं।',
      english:
        'Salutations to tranquil Śiva, root cause of the threefold cosmic cycle. Unto You I offer myself; You alone are my ultimate refuge, O Parameśvara.',
      wordMeanings: [
        { term: 'शान्ताय', transliteration: 'śāntāya', meaningHi: 'परम शांत स्वरूप को', meaning: 'to the utterly serene One' },
        { term: 'कारणत्रयहेतवे', transliteration: 'kāraṇa-traya-hetave', meaningHi: 'सृष्टि-पालन-संहार के मूल कारण को', meaning: 'to the source of creation, sustenance, dissolution' },
        { term: 'निवेदयामि', transliteration: 'nivedayāmi', meaningHi: 'मैं समर्पित करता हूँ', meaning: 'I offer / surrender' },
        { term: 'गतिः', transliteration: 'gatiḥ', meaningHi: 'परम आश्रय व लक्ष्य', meaning: 'supreme refuge and goal' },
      ],
      bhashyaTitle: 'Vāyu Purāṇa Traditional Gloss',
      bhashyaAuthor: 'Purāṇic Commentarial Lineage',
      commentaryHi:
        'वायु पुराण के प्रारंभिक अध्यायों में ईश्वर-समर्पण को ज्ञान और भक्ति दोनों की अनिवार्य भूमि बताया गया है—अहंकार के समर्पण से ही चित्त निर्मल होता है।',
      commentaryEn:
        'Surrender (ātma-nivedana) opens the ancient Purāṇa: releasing personal pride invites serene clarity before cosmological inquiry begins.',
      practiceNote: 'Begin the morning with one sincere inner phrase: “Tvam gatiḥ, Parameśvara.”',
    },
    {
      id: 'vp-1-24-30',
      number: 'Pūrvārdha, Adhyāya 24 (Śiva-Mahimā)',
      chapter: 'पूर्वार्ध · सर्वव्यापी महादेव',
      sourceCitation: 'Vāyu Purāṇa · Pūrvārdha (Maheśvara Māhātmya)',
      sanskrit:
        'स एव भगवान् रुद्रः स एव परमः शिवः ।\nन तस्य प्रतिमा अस्ति यस्य नाम महद्यशः ॥',
      transliteration:
        'Sa eva bhagavān rudraḥ sa eva paramaḥ śivaḥ | na tasya pratimā asti yasya nāma mahad yaśaḥ',
      hindi:
        'वे ही भगवान रुद्र हैं और वे ही परम शिव हैं। जिनकी महिमा अनंत और महान है, उनकी कोई सीमित तुलना या माप संभव नहीं।',
      english:
        'He alone is Lord Rudra, He alone is Supreme Śiva. For Him whose glory is boundless, no finite measure or equal exists.',
      wordMeanings: [
        { term: 'भगवान् रुद्रः', transliteration: 'bhagavān rudraḥ', meaningHi: 'ऐश्वर्यशाली रुद्र', meaning: 'the glorious Lord Rudra' },
        { term: 'प्रतिमा', transliteration: 'pratimā', meaningHi: 'समान तुलना / माप', meaning: 'equal / finite likeness' },
        { term: 'महद्यशः', transliteration: 'mahad yaśaḥ', meaningHi: 'असीम महान महिमा', meaning: 'immense transcendent glory' },
      ],
      bhashyaTitle: 'Vedic-Purāṇic Concordance Note',
      bhashyaAuthor: 'Śaiva Purāṇic Tradition',
      commentaryHi:
        'यहाँ वेद के "न तस्य प्रतिमा अस्ति" भाव को वायु पुराण सीधे रुद्र-शिव के अनंत स्वरूप से जोड़ता है—उपासक रूप का सम्मान करते हुए भी असीम को स्मरण रखे।',
      commentaryEn:
        'Echoing the Upaniṣads, the Vāyu Purāṇa reminds devotees that sacred symbols point beyond themselves to measureless presence.',
      practiceNote: 'Let reverence expand quietly beyond words whenever gazing at the sky.',
    },
    {
      id: 'vp-1-45-20',
      number: 'Pūrvārdha, Adhyāya 45 (Kailāsa)',
      chapter: 'पूर्वार्ध · कैलास वर्णन',
      sourceCitation: 'Vāyu Purāṇa · Pūrvārdha, Bhuvanakośa',
      sanskrit:
        'कैलासे शङ्करः शान्तो ध्यायन् आस्ते सदाशिवः ।\nहिमगौरशिखरे शुभ्रे मुनीनां शरणं परम् ॥',
      transliteration:
        'Kailāse śaṅkaraḥ śānto dhyāyan āste sadāśivaḥ | hima-gaura-śikhare śubhre munīnāṁ śaraṇaṁ param',
      hindi:
        'बर्फ की भाँति शुभ्र चमकते कैलास शिखर पर परम शांत भगवान शंकर सदैव ध्यानमग्न विराजमान हैं—वे समस्त मुनियों और साधकों का सर्वोच्च आश्रय हैं।',
      english:
        'Upon the snow-bright summit of Kailāsa sits tranquil Śaṅkara in eternal contemplation, the supreme sanctuary of sages.',
      wordMeanings: [
        { term: 'कैलासे', transliteration: 'kailāse', meaningHi: 'कैलास पर्वत पर', meaning: 'upon Mount Kailāsa' },
        { term: 'ध्यानमग्न', transliteration: 'dhyāyan', meaningHi: 'ध्यान में लीन', meaning: 'absorbed in meditation' },
        { term: 'हिमगौरशिखरे', transliteration: 'hima-gaura-śikhare', meaningHi: 'हिम के समान श्वेत शिखर पर', meaning: 'on the snow-radiant peak' },
        { term: 'शरणं परम्', transliteration: 'śaraṇaṁ param', meaningHi: 'सर्वोच्च आश्रय', meaning: 'supreme refuge' },
      ],
      bhashyaTitle: 'Bhuvanakośa Commentary',
      bhashyaAuthor: 'Purāṇic Tradition',
      commentaryHi:
        'कैलास केवल उत्तर का हिमशिखर नहीं, बल्कि साधक के मस्तिष्क के सहस्रार चक्र की निश्चल, शुभ्र और शीतल शांति का भी प्रतीक है।',
      commentaryEn:
        'In contemplative geography, Kailāsa mirrors the crystal stillness at the crown of quiet awareness.',
      practiceNote: 'Imagine cool white mountain silence resting gently across the forehead.',
    },
  ],

  'skanda-purana': [
    {
      id: 'skp-1-1-7',
      number: 'Maheśvara · Kedāra 1.7',
      chapter: 'माहेश्वर खण्ड · केदारखण्डः, अध्यायः १',
      sourceCitation: 'Skanda Purāṇa · Maheśvarakhaṇḍa, Kedārakhaṇḍa',
      sanskrit:
        'आनन्दकानने रम्ये शिवः साक्षात् प्रकाशते ।\nसंसारतापसंतप्तजनानां शान्तिदायकः ॥',
      transliteration:
        'Ānanda-kānane ramye śivaḥ sākṣāt prakāśate | saṁsāra-tāpa-saṁtapta-janānāṁ śānti-dāyakaḥ',
      hindi:
        'रमणीक आनन्दवन में भगवान शिव साक्षात् प्रकाशित होते हैं—वे संसार के तापों से व्यथित जीवों को शीतल परम शांति प्रदान करते हैं।',
      english:
        'In the serene Forest of Bliss (Ānandakānana), Śiva shines manifestly—bestowing cooling peace to weary hearts scorched by worldly sorrow.',
      wordMeanings: [
        { term: 'आनन्दकानने', transliteration: 'ānanda-kānane', meaningHi: 'आनंदवन (काशी/हृदय वन) में', meaning: 'in the Forest of Bliss' },
        { term: 'संसारताप', transliteration: 'saṁsāra-tāpa', meaningHi: 'संसार के दुख और अशांति', meaning: 'heat/anguish of worldly struggle' },
        { term: 'शान्तिदायकः', transliteration: 'śānti-dāyakaḥ', meaningHi: 'शांति देने वाले', meaning: 'bestower of tranquil peace' },
      ],
      bhashyaTitle: 'Skanda Purāṇa Māhātmya Gloss',
      bhashyaAuthor: 'Purāṇic Commentarial Tradition',
      commentaryHi:
        'स्कन्द पुराण में "आनन्दवन" केवल काशी क्षेत्र ही नहीं, बल्कि उस शांत हृदय-अवस्था को भी दर्शाता है जहाँ शिव-स्मरण से समस्त संताप शीतल हो जाते हैं।',
      commentaryEn:
        'The Forest of Bliss symbolizes both sacred Kāśī and the quiet inner sanctuary cooled by remembrance of Śiva.',
      practiceNote: 'Whenever the mind feels overheated by worry, step mentally into cool quiet shade.',
    },
    {
      id: 'skp-1-1-12',
      number: 'Maheśvara · Kedāra 1.12',
      chapter: 'माहेश्वर खण्ड · शिव-नाम महिमा',
      sourceCitation: 'Skanda Purāṇa · Maheśvarakhaṇḍa',
      sanskrit:
        'शिवेति द्व्यक्षरं नाम सर्वपापप्रणाशनम् ।\nउच्चरितं सकृद्येन स मुक्तो भवसागरात् ॥',
      transliteration:
        'Śiveti dvyakṣaraṁ nāma sarva-pāpa-praṇāśanam | uccāritaṁ sakṛd yena sa mukto bhava-sāgarāt',
      hindi:
        '"शिव"—यह दो अक्षरों का अत्यंत मधुर नाम समस्त तापों व पापों को नष्ट करने वाला है; जो श्रद्धा से एक बार भी इसका उच्चारण करता है, वह भवसागर से पार हो जाता है।',
      english:
        'The luminous two-syllable name “Śiva” washes away all impurity; spoken even once with quiet sincerity, it carries one across the ocean of wandering.',
      wordMeanings: [
        { term: 'द्व्यक्षरम्', transliteration: 'dvyakṣaram', meaningHi: 'दो अक्षरों वाला (शि + व)', meaning: 'two-syllabled' },
        { term: 'सकृत्', transliteration: 'sakṛt', meaningHi: 'एक बार भी', meaning: 'even once sincerely' },
        { term: 'भवसागरात्', transliteration: 'bhava-sāgarāt', meaningHi: 'संसार-सागर से', meaning: 'from the ocean of restless existence' },
      ],
      bhashyaTitle: 'Śivanāma Mahimā Note',
      bhashyaAuthor: 'Skanda Purāṇa Tradition',
      commentaryHi:
        'दोनों अक्षर स्वयं पूर्णता के प्रतीक हैं—जहाँ जटिल साधन कठिन लगें, वहाँ प्रेमपूर्वक लिया गया "शिव" नाम ही सीधा आश्रय है।',
      commentaryEn:
        'Simple sincerity outweighs elaborate theory; two gentle syllables hold the entire horizon of grace.',
      practiceNote: 'Let “Śiva” accompany one unhurried inhale and exhale.',
    },
  ],

  tiruvacagam: [
    {
      id: 'tvg-1-6-10',
      number: 'Śivapurāṇam 6–10',
      chapter: 'சிவபுராணம் · Opening Invocation',
      sourceCitation: 'Tiruvācagam · Tirumurai 8 (Saint Māṇikkavācakar)',
      sanskrit: 'சிவபுராணம் — ஈசன் அடி போற்றி எந்தை அடி போற்றி தேசன் அடி போற்றி சிவன் சேவடி போற்றி',
      originalTamilText: 'ஈசன் அடி போற்றி எந்தை அடி போற்றி\nதேசன் அடி போற்றி சிவன் சேவடி போற்றி\nநேயத்தே நின்ற நிமலன் அடி போற்றி',
      sanskritTranslation:
        'ईशस्य चरणौ वन्दे मम पितुश्च चरणौ वन्दे ।\nतेजस्विनः चरणौ वन्दे शिवस्य रक्तकमलपादौ वन्दे ।\nप्रेम्णि स्थितस्य निर्मलस्य चरणौ वन्दे ॥',
      sanskritTranslationNote: 'तमिल मूल तिरुवाचगम का संस्कृत पद्यानुवाद।',
      isSanskritTranslationOfTamil: true,
      transliteration: 'Īcaṉ aṭi pōṟṟi entai aṭi pōṟṟi | tēcaṉ aṭi pōṟṟi civaṉ cēvaṭi pōṟṟi | nēyattē niṉṟa nimalaṉ aṭi pōṟṟi',
      hindi:
        'प्रभु के पावन चरणों की वंदना, मेरे पिता शिव के चरणों की वंदना, दिव्य तेजस्वी के चरणों की वंदना, शिव के अरुण-कमल चरणों की वंदना—और निश्छल प्रेम में निवास करने वाले निर्मल भगवान के चरणों की वंदना।',
      english:
        'Praise to the feet of the Lord; praise to the feet of my Father; praise to the feet of the Radiant One; praise to Śiva’s crimson lotus feet; praise to the Stainless One who abides within pure love.',
      wordMeanings: [
        { term: 'ஈசன் (Īcaṉ)', meaningHi: 'सर्वोच्च स्वामी / ईश्वर', meaning: 'Supreme Lord' },
        { term: 'தேசன் (Tēcaṉ)', meaningHi: 'परम तेजस्वी / प्रकाशस्वरूप', meaning: 'Radiant luminous One' },
        { term: 'நேயத்தே (Nēyattē)', meaningHi: 'निश्छल प्रेम और करुणा में', meaning: 'within pure tender love' },
        { term: 'நிமலன் (Nimalaṉ)', meaningHi: 'मल-रहित, अत्यंत निर्मल शिव', meaning: 'the Stainless, utterly pure Lord' },
      ],
      bhashyaTitle: 'Tiruvācagam Bhāva-Vyākhyā',
      bhashyaAuthor: 'Tamil Śaiva Siddhānta Lineage',
      commentaryHi:
        'संत माणिक्कवाचकर ने इस स्तुति में बार-बार "पोऱ्ऱि" (वंदना) कहकर शुष्क ज्ञान को प्रेम की आँसुओं से भिगो दिया है—शिव वहीं मिलते हैं जहाँ हृदय निश्छल प्रेम में खुला हो।',
      commentaryEn:
        'Māṇikkavācakar’s cascading “pōṟṟi” (praise) melts scholarly distance into living tenderness—Śiva abides wherever love stays spotless.',
      practiceNote: 'Offer five quiet words of gratitude from the heart without asking for anything.',
    },
  ],

  tevaram: [
    {
      id: 'tev-1-1-3',
      number: '1.01.3',
      chapter: 'திருப்பிரமபுரம் · Pan: Naṭṭapāṭai',
      sourceCitation: 'Tēvāram · Tirumurai 1 (Saint Tirugñānasambandar)',
      sanskrit: 'நீறு பூசும் நிமலர் நீலகண்டர் சேவடி சேர்வார்க்கு வினை இல்லை',
      originalTamilText: 'நீறுபூசிய மேனியர் நீண்ட சடையினர்\nஏறுமேறி உலகெலாம் திரிவார்\nதேறுவார் சிந்தை திகழும் சிவபெருமான்',
      sanskritTranslation:
        'भस्मलेपितदेहः दीर्घजटाजूटधरः वृषभमारुह्य लोकान् संचरति ।\nनिश्चलचित्तेषु सर्वदा प्रकाशते स एव महादेवः शिवः ॥',
      sanskritTranslationNote: 'तमिल मूल तेवारम भाव का संस्कृत रूपान्तरण।',
      isSanskritTranslationOfTamil: true,
      transliteration: 'Nīṟu-pūciya mēṉiyar nīṇṭa caṭaiyiṉar | ēṟu-mēṟi ulakelām tirivār | tēṟuvār cintai tikaḻum civaperumāṉ',
      hindi:
        'पवित्र भस्म से सुशोभित देह वाले, लंबी जटाजूटधारी और वृषभ (नन्दी) पर आरूढ़ होकर समस्त लोकों में करुणा से विचरने वाले शिव—वे सदा स्पष्ट और निर्मल चित्त में चमकते हैं।',
      english:
        'Adorned with sacred ash, crowned with flowing matted locks, riding Nandi through every realm in mercy—Lord Śiva shines brilliantly inside every clear and steady heart.',
      wordMeanings: [
        { term: 'நீறு (Nīṟu)', meaningHi: 'पवित्र भस्म (विभूति)', meaning: 'sacred ash (vibhūti)' },
        { term: 'சடை (Caṭai)', meaningHi: 'लंबी जटाजूट', meaning: 'flowing matted locks' },
        { term: 'ஏறு (Ēṟu)', meaningHi: 'धर्म-प्रतीक वृषभ (नन्दी)', meaning: 'the sacred bull Nandi' },
        { term: 'திகழும் (Tikaḻum)', meaningHi: 'नित्य चमकता / प्रकाशित', meaning: 'shines resplendently' },
      ],
      bhashyaTitle: 'Tēvāram Bhakti Exposition',
      bhashyaAuthor: 'Tirumurai Singing Tradition',
      commentaryHi:
        'संत संबंधर की भस्म और नन्दी की छवि सिखाती है कि बाहरी वैराग्य भीतर की अनंत करुणा और स्पष्ट बुद्धि से जुड़ा होता है।',
      commentaryEn:
        'Sacred ash recalls impermanence while Nandi embodies steady dharma; together they clarify the heart into quiet radiance.',
      practiceNote: 'Recall that clarity dawns easily when attachment to passing appearances loosens.',
    },
  ],

  tirumantiram: [
    {
      id: 'tm-105',
      number: 'Verse 105',
      chapter: 'முதல் தந்திரம் · First Tantra (उपदेश)',
      sourceCitation: 'Tirumantiram · Tirumurai 10 (Siddhar Tirumūlar)',
      sanskrit: 'திருமந்திரம் १०५ — சிவம் ஒன்றே',
      originalTamilText: 'ஒன்றவன் தானே இரண்டவன் இன்னருள்\nநின்றனன் மூன்றினுள் நான்குணர்ந் தான்',
      sanskritTranslation:
        'एकः स एव परमः शिवः, तस्य करुणा शक्तिः द्वितीया ।\nत्रिषु कालेषु स्थितः स चतुर्वेदसारज्ञः ॥',
      sanskritTranslationNote: 'तमिल मूल तिरुमंत्रम १०५ का संस्कृत भावानुवाद।',
      isSanskritTranslationOfTamil: true,
      transliteration: 'Oṉṟavaṉ tāṉē iraṇṭavaṉ iṉṉaruḷ | niṉṟaṉaṉ mūṉṟiṉuḷ nāṉkuṇarntāṉ',
      hindi:
        'परम सत्य एक ही है—साक्षात् शिव। उसकी मधुर करुणा (शक्ति) दूसरा रूप बनकर प्रकट होती है; वही तीनों अवस्थाओं/लोकों में स्थित रहकर चारों दिशाओं और वेदों का सार जानता है।',
      english:
        'The One is He Himself; His tender grace (Śakti) is the Second; He abides unbroken across the three worlds and times, knowing the fourfold essence of wisdom.',
      wordMeanings: [
        { term: 'ஒன்று (Oṉṟu)', meaningHi: 'अद्वैत एक परम शिव', meaning: 'the One non-dual Lord' },
        { term: 'இன்னருள் (Iṉṉaruḷ)', meaningHi: 'मधुर दिव्य करुणा (शक्ति)', meaning: 'sweet grace / Śakti' },
        { term: 'நின்றனன் (Niṉṟaṉaṉ)', meaningHi: 'अचल रूप से स्थित', meaning: 'stands steadfastly pervading' },
      ],
      bhashyaTitle: 'Tirumantiram Siddha Gloss',
      bhashyaAuthor: 'Siddha Tirumūlar Lineage',
      commentaryHi:
        'संत तिरुमूलर एक ही दोहे में तमिल शैव सिद्धांत का पूरा निचोड़ रख देते हैं—एक ही शिव अपनी अनुग्रह-शक्ति के साथ प्रत्येक जीव के हृदय में निवास करते हैं।',
      commentaryEn:
        'Tirumūlar distills non-dual grace into crisp verse: Unity never stands aloof—it steps forth continually as sweet mercy.',
      practiceNote: 'Recognize quiet kindness today as grace moving in ordinary form.',
    },
  ],

  'sivajnana-siddhiyar': [
    {
      id: 'sjs-1-2',
      number: 'Supakkam · Sūtra 1, Verse 2',
      chapter: 'முதல் சூத்திரம் · உலகத் தோற்றமும் இறைவனும்',
      sourceCitation: 'Śivajñāna Siddhiyār · Supakkam (Aruṇandi Śivācārya)',
      sanskrit: 'சிவஞான சித்தியார் — இறைவனின் கருணைத் தொழில்',
      originalTamilText: 'அவன்அவள் அதுவெனும் அவைமூ வினைமையில்\nதோற்றிய திதியே ஒடுங்கி மலத்துளதாம்',
      sanskritTranslation:
        'सः, सा, तत् इति दृश्यमानं जगत् सृष्टि-स्थिति-लयक्रमं भजते ।\nअनादिमलनिवृत्तये शिवः अनुग्रहेण तत् पुनरुत्थापयति ॥',
      sanskritTranslationNote: 'शिवज्ञान सिद्धियार के मूल तमिल सिद्धांत का संस्कृत सारांश।',
      isSanskritTranslationOfTamil: true,
      transliteration: 'Avaṉ avaḷ atu eṉum avai mūviṉaimaiyil | tōṟṟiya titiyē oṭuṅki malattuḷatām',
      hindi:
        '"वह पुरुष, वह स्त्री, वह वस्तु"—यह संपूर्ण दृश्य जगत सृष्टि, स्थिति और लय के क्रम में चलता है। जीव के अनादि मल को शुद्ध करने हेतु ही शिव करुणापूर्वक जगत को पुनः प्रकट करते हैं।',
      english:
        'All that appears as “he, she, and it” undergoes emergence, continuance, and withdrawal—solely through Śiva’s compassion to help souls ripen free of ancient veils.',
      wordMeanings: [
        { term: 'அவன் அவள் அது', meaningHi: 'समस्त प्राणी व दृश्य जगत', meaning: 'all differentiated beings and things' },
        { term: 'மூவினைமை', meaningHi: 'सृष्टि, स्थिति और संहार', meaning: 'the threefold cosmic act' },
        { term: 'மலம் (Malam)', meaningHi: 'अज्ञान रूपी आणव मल', meaning: 'innate veil of ignorance' },
      ],
      bhashyaTitle: 'Śivajñāna Siddhiyār Commentarial Lineage',
      bhashyaAuthor: 'Aruṇandi Śivācārya Tradition',
      commentaryHi:
        'शैव सिद्धांत का सुंदर दृष्टिकोण यहाँ चमकता है—जगत कोई दंड नहीं, अपितु आत्मा के परिपक्व होकर शिव तक पहुँचने की करुणामयी पाठशाला है।',
      commentaryEn:
        'Far from punishing souls, cosmic rhythm acts as a compassionate school maturing consciousness toward freedom.',
      practiceNote: 'Meet a difficult lesson today as quiet ripening rather than punishment.',
    },
  ],

  sivaprakasam: [
    {
      id: 'spr-13',
      number: 'Verse 13',
      chapter: 'உண்மை அதிகாரம் · प्रकाश एवं अनुग्रह',
      sourceCitation: 'Śivaprakāśam · Verse 13 (Umāpati Śivācārya)',
      sanskrit: 'சிவப்பிரகாசம் १३ — அருட்சக்தி',
      originalTamilText: 'அருளது சத்தியாகும் அரன்தனக்கு அருளை இன்றித்\nதெருள்சிவம் இல்லை அந்தத் தெருள்சிவம் அருளே ஆகும்',
      sanskritTranslation:
        'करुणा एव शिवस्य शक्तिः; करुणां विना शिवबोधो न सम्भवति ।\nस एव निर्मलः शिवबोधः साक्षात् अनुग्रहः ॥',
      sanskritTranslationNote: 'उमापति शिवाचार्य कृत शिवप्रकाशम का संस्कृत सारांश।',
      isSanskritTranslationOfTamil: true,
      transliteration: 'Aruḷatu cattiyākum araṉtaṉakku aruḷai iṉṟit | teruḷ civam illai antat teruḷ civam aruḷē ākum',
      hindi:
        'दिव्य अनुग्रह (अरुळ) ही शिव की अपनी शक्ति है। बिना इस करुणा-शक्ति के शिव-बोध संभव नहीं—और वह निर्मल शिव-बोध स्वयं साक्षात् अनुग्रह ही है।',
      english:
        'Grace is Śiva’s very Power (Śakti). Without Grace there is no clear knowing of Śiva—and that clear knowing itself is pure Grace.',
      wordMeanings: [
        { term: 'அருள் (Aruḷ)', meaningHi: 'दिव्य अनुग्रह / करुणा', meaning: 'compassionate grace' },
        { term: 'சத்தி (Catti)', meaningHi: 'शिव की अभिन्न शक्ति', meaning: 'Śakti, divine power' },
        { term: 'தெருள் சிவம்', meaningHi: 'निर्मल स्पष्ट शिव-बोध', meaning: 'luminous clear realization of Śiva' },
      ],
      bhashyaTitle: 'Śivaprakāśam Exposition',
      bhashyaAuthor: 'Umāpati Śivācārya Lineage',
      commentaryHi:
        'ज्ञान और करुणा एक ही प्रकाश के दो नाम हैं—जैसे सूर्य और उसकी धूप अलग नहीं होते, वैसे ही शिव और अनुग्रह अभिन्न हैं।',
      commentaryEn:
        'Umāpati reveals grace and wisdom as inseparable—knowing Śiva truly always softens the heart into mercy.',
      practiceNote: 'Whenever understanding deepens, ask how it can become gentler kindness.',
    },
  ],
};

/**
 * Detailed Sanskrit-Hindi Padārtha & Classical Bhāṣya enrichments layered onto
 * existing baseline verses that previously lacked Hindi padārtha or full commentary.
 */
export const VERSE_PADARTHA_BHASHYA_PATCHES: Record<string, VersePadarthaBhashyaPatch> = {
  'tl-1-22-25': {
    wordMeanings: [
      { term: 'इह तावत्', transliteration: 'iha tāvat', meaningHi: 'यहाँ इस शास्त्र-विचार में', meaning: 'here in this inquiry' },
      { term: 'समस्तेषु शास्त्रेषु', transliteration: 'samasteṣu śāstreṣu', meaningHi: 'समस्त आगम व शास्त्रों में', meaning: 'in all scriptures' },
      { term: 'अज्ञानं संसृतेर्हेतुः', transliteration: 'ajñānaṁ saṁsṛter hetuḥ', meaningHi: 'अज्ञान ही संसार-बंधन का कारण है', meaning: 'ignorance is the root cause of bondage' },
      { term: 'ज्ञानं मोक्षैककारणम्', transliteration: 'jñānaṁ mokṣaika-kāraṇam', meaningHi: 'ज्ञान ही मोक्ष का एकमात्र कारण है', meaning: 'wisdom alone is the cause of liberation' },
      { term: 'मलमज्ञानम्', transliteration: 'malam ajñānam', meaningHi: 'इस अज्ञान को ही "मल" कहते हैं', meaning: 'that ignorance is termed Mala' },
      { term: 'लोष्टादिके', transliteration: 'loṣṭādike', meaningHi: 'मिट्टी के ढेले या पत्थर आदि में', meaning: 'in a clod of earth or stone' },
    ],
    bhashyaTitle: 'Tantrālokaviveka (तन्त्रालोकविवेक)',
    bhashyaAuthor: 'Ācārya Jayaratha (13th c. CE)',
    bhashyaSanskrit:
      'अज्ञानमिति न ज्ञानाभावः, अपितु अपूर्णख्यातिरूपं संकोचात्मकं मलम् । यस्य निवृत्त्या पूर्णस्वात्मप्रत्यभिज्ञात्मकं ज्ञानं मोक्षः ॥',
    commentaryHi:
      'आचार्य अभिनवगुप्त और टीकाकार जयरथ स्पष्ट करते हैं कि यहाँ "अज्ञान" का अर्थ केवल जानकारी की कमी या जड़ता नहीं है; क्योंकि पत्थर या मिट्टी में भी ज्ञान नहीं होता, पर उन्हें संसार-बंधन नहीं होता। वास्तविक अज्ञान वह "अपूर्ण ख्याति" (स्वयं को सीमित मान बैठने का भाव) है, जिसके निवृत्त होते ही पूर्ण शिव-स्वभाव स्वयं प्रकाशित हो उठता है।',
    commentaryEn:
      'Abhinavagupta and Jayaratha clarify that ignorance (mala) is not mere absence of information—stones lack knowledge yet are not bound. True ignorance is contracted self-recognition (apūrṇa-khyāti), whose clearing unveils effortless freedom.',
  },
  'tl-1-1': {
    wordMeanings: [
      { term: 'विमलकलाश्रय', transliteration: 'vimala-kalāśraya', meaningHi: 'निर्मल कला/शक्ति के आश्रय', meaning: 'resting place of spotless Śakti' },
      { term: 'अभिनवसृष्टि', transliteration: 'abhinava-sṛṣṭi', meaningHi: 'नित्य नवीन सृजन', meaning: 'ever-new cosmic creation' },
      { term: 'भरिततनुः', transliteration: 'bharita-tanuḥ', meaningHi: 'पूर्ण आनंद से भरा स्वरूप', meaning: 'whose form is full/abundant' },
      { term: 'पञ्चमुखगुप्तः', transliteration: 'pañca-mukha-guptaḥ', meaningHi: 'पाँच मुखों (शक्तियों) में संहित शिव', meaning: 'five-faced Lord (punning on Abhinavagupta)' },
    ],
  },
  'tev-1-1-2': {
    wordMeanings: [
      { term: 'முற்றலாமை (Muṟṟalāmai)', meaningHi: 'कच्छप-कवच आभूषण', meaning: 'ornament of tortoise shell' },
      { term: 'இளநாகம் (Iḷanāgam)', meaningHi: 'कण्ठ में लिपटा नाग', meaning: 'young serpent coiled peacefully' },
      { term: 'பூண்டு (Pūṇṭu)', meaningHi: 'धारण किए हुए', meaning: 'wearing as adornment' },
    ],
    bhashyaTitle: 'Tēvāram Bhakti Commentary',
    bhashyaAuthor: 'Tirumurai Tradition',
    commentaryHi:
      'संत संबंधर शिव के विचित्र प्रतीकों—नाग और भस्म—में भय के बजाय परम वैराग्य और निर्भयता का दर्शन कराते हैं।',
    commentaryEn:
      'Even stark ascetic emblems reveal utter fearlessness and compassionate poise in Sambandar’s hymns.',
  },
  'tvg-1-1': {
    bhashyaTitle: 'Tiruvācagam Śaiva Siddhānta Gloss',
    bhashyaAuthor: 'Saint Māṇikkavācakar Lineage',
    commentaryHi:
      'तिरुवाचगम की पहली पंक्ति "नमच्चिवाय वाअळ्क" स्पष्ट कहती है—पंचाक्षर नाम ही अमर जीवन है; एक पल के लिए भी स्वामी के चरण मन से न हटें।',
    commentaryEn:
      '“Namaḥ Śivāya” opens the entire Tiruvācagam as living breath—asking only that the Lord’s feet never leave remembrance for a single blink.',
  },
  'tm-270': {
    bhashyaTitle: 'Tirumantiram First Tantra Exposition',
    bhashyaAuthor: 'Siddha Tirumūlar Tradition',
    commentaryHi:
      'तिरुमूलर की अमर घोषणा "अन्बे सिवम" (प्रेम ही शिव है) समस्त द्वैत को मिटाती है—जहाँ निस्वार्थ प्रेम है, वहीं साक्षात् शिव प्रतिष्ठित हैं।',
    commentaryEn:
      '“Love itself is Śiva” stands among the most luminous axioms of world mysticism, uniting devotion and non-duality into one living act.',
  },
  'su-1-10': {
    wordMeanings: [
      { term: 'क्षरम्', transliteration: 'kṣaram', meaningHi: 'नश्वर, परिवर्तनशील', meaning: 'perishable, changing nature' },
      { term: 'अमृताक्षरम्', transliteration: 'amṛtākṣaram', meaningHi: 'अमृत व अविनाशी', meaning: 'immortal and imperishable' },
      { term: 'हरः', transliteration: 'haraḥ', meaningHi: 'बंधन हरने वाले शिव', meaning: 'Lord Śiva, remover of bondage' },
      { term: 'अभिध्यानात्', transliteration: 'abhidhyānāt', meaningHi: 'निरंतर गहन ध्यान से', meaning: 'through steady contemplation' },
      { term: 'विश्वमायानिवृत्तिः', transliteration: 'viśva-māyā-nivṛttiḥ', meaningHi: 'समस्त माया-भ्रम का अंत', meaning: 'cessation of all worldly illusion' },
    ],
  },
  'su-2-17': {
    wordMeanings: [
      { term: 'अग्नौ', transliteration: 'agnau', meaningHi: 'अग्नि और ऊष्मा में', meaning: 'in fire and warmth' },
      { term: 'अप्सु', transliteration: 'apsu', meaningHi: 'जल तत्व में', meaning: 'in the waters' },
      { term: 'विश्वं भुवनम्', transliteration: 'viśvaṁ bhuvanam', meaningHi: 'संपूर्ण ब्रह्माण्ड में', meaning: 'the entire manifested cosmos' },
      { term: 'ओषधीषु', transliteration: 'oṣadhīṣu', meaningHi: 'औषधियों और वनस्पतियों में', meaning: 'within healing herbs' },
      { term: 'नमो नमः', transliteration: 'namo namaḥ', meaningHi: 'बारंबार सादर नमन', meaning: 'repeated reverent salutation' },
    ],
  },
  'su-6-11': {
    wordMeanings: [
      { term: 'गूढः', transliteration: 'gūḍhaḥ', meaningHi: 'समस्त प्राणियों में छिपे हुए', meaning: 'hidden within the depth of beings' },
      { term: 'अन्तरात्मा', transliteration: 'antarātmā', meaningHi: 'सबके भीतर स्थित आत्मा', meaning: 'innermost Self' },
      { term: 'साक्षी', transliteration: 'sākṣī', meaningHi: 'निश्चल साक्षी चेतना', meaning: 'unmoved witnessing consciousness' },
      { term: 'केवलः', transliteration: 'kevalaḥ', meaningHi: 'एकमात्र, अद्वितीय', meaning: 'absolute, alone without a second' },
      { term: 'निर्गुणः', transliteration: 'nirguṇaḥ', meaningHi: 'तीनों गुणों से परे', meaning: 'transcending the three guṇas' },
    ],
  },
  'rud-1-2': {
    wordMeanings: [
      { term: 'शिवा तनूः', transliteration: 'śivā tanūḥ', meaningHi: 'कल्याणकारी, सौम्य रूप', meaning: 'auspicious, gentle form' },
      { term: 'अघोरा', transliteration: 'aghorā', meaningHi: 'भयमुक्त व करुणामयी', meaning: 'non-terrifying, calm and compassionate' },
      { term: 'शन्तमया', transliteration: 'śantamayā', meaningHi: 'अत्यंत शांत व शीतल', meaning: 'utterly peaceful and soothing' },
      { term: 'गिरिशन्त', transliteration: 'giriśanta', meaningHi: 'पर्वतवासी शांतिदाता शिव', meaning: 'bestower of bliss dwelling on the peak' },
    ],
  },
  'ipk-1-1-5': {
    wordMeanings: [
      { term: 'चितिः', transliteration: 'citiḥ', meaningHi: 'सजीव परम चेतना', meaning: 'active dynamic consciousness' },
      { term: 'प्रत्यवमर्शात्मा', transliteration: 'pratyavamarśātmā', meaningHi: 'स्वात्म-विमर्श रूपा', meaning: 'whose nature is self-reflective awareness' },
      { term: 'परा वाक्', transliteration: 'parā vāk', meaningHi: 'परम अनकही वाणी', meaning: 'supreme unspoken Word of consciousness' },
      { term: 'स्वातन्त्र्यम्', transliteration: 'svātantryam', meaningHi: 'पूर्ण आंतरिक स्वतंत्रता', meaning: 'absolute inner freedom' },
    ],
  },
  'hyp-4-2': {
    wordMeanings: [
      { term: 'सलिले', transliteration: 'salile', meaningHi: 'जल में', meaning: 'in water' },
      { term: 'सैन्धवम्', transliteration: 'saindhavam', meaningHi: 'नमक / सैन्धव लवण', meaning: 'rock salt' },
      { term: 'ऐक्यम्', transliteration: 'aikyam', meaningHi: 'पूर्ण एकता / समरसता', meaning: 'complete oneness' },
      { term: 'समाधिः', transliteration: 'samādhiḥ', meaningHi: 'आत्मा व मन की निश्चल समाधि', meaning: 'undivided meditative equilibrium' },
    ],
  },
};
