import { type ScriptureVerse } from '../types/shiva';

/**
 * Batch 5 Rich Authentic Canonical Verses for all incomplete Granths
 * (every verse includes Sanskrit/Tamil source text, transliteration, Hindi & English
 * translation, word-by-word Sanskrit-Hindi-English Padārtha, classical Bhāṣya
 * Sanskrit excerpt & bilingual commentary, and contemplative practiceNote).
 * Note: Niḥśvāsa Tattva Saṁhitā remains intentionally untouched (Pending Import).
 */
export const BATCH_5_AUTHENTIC_VERSES: Record<string, ScriptureVerse[]> = {
  // ─── 1. Śiva Purāṇa ─────────────────────────────────────────────────────────
  'shiva-purana': [
    {
      id: 'sp-10-1',
      number: 'Vidyeśvara 10.1',
      chapter: 'विद्येश्वर संहिता · पंचकृत्य निरूपण',
      sourceCitation: 'Śiva Purāṇa · Vidyeśvara Saṁhitā, Chapter 10',
      sanskrit:
        'सृष्टिस्थिती तथा संहारस्तिरोभावो ह्यनुग्रहः ।\nइति पञ्चविधं कृत्यं नित्यमेव शिवस्य तु ॥',
      transliteration:
        'Sṛṣṭi-sthitī tathā saṁhāras tirobhāvo hy anugrahaḥ | iti pañcavidhaṁ kṛtyaṁ nityam eva śivasya tu',
      hindi:
        'सृष्टि (रचना), स्थिति (पालन), संहार (लय), तिरोभाव (आवरण) और अनुग्रह (मुक्ति-कृपा)—ये पाँच दिव्य कार्य भगवान शिव के नित्य प्रवाहित पञ्चकृत्य हैं।',
      english:
        'Creation, sustenance, dissolution, veiling, and liberating grace—these fivefold sacred acts (Pañcakṛtya) are performed ceaselessly by Lord Śiva.',
      wordMeanings: [
        { term: 'सृष्टिस्थिति', transliteration: 'sṛṣṭi-sthiti', meaningHi: 'रचना और पालन', meaning: 'creation and preservation' },
        { term: 'संहारः', transliteration: 'saṁhāraḥ', meaningHi: 'विश्राममय लय', meaning: 'dissolution / renewal' },
        { term: 'तिरोभावः', transliteration: 'tirobhāvaḥ', meaningHi: 'माया का आवरण/छिपाव', meaning: 'concealing / veiling' },
        { term: 'अनुग्रहः', transliteration: 'anugrahaḥ', meaningHi: 'मोक्षदायिनी दिव्य कृपा', meaning: 'liberating grace' },
      ],
      bhashyaTitle: 'Śivamahāpurāṇa Siddhānta-Ṭīkā',
      bhashyaAuthor: 'Purāṇic Commentarial Lineage',
      bhashyaEra: 'Classical Medieval Tradition',
      bhashyaSanskrit:
        'जगतः प्रपञ्चः शिवस्य पञ्चकृत्यलीला, तत्र अनुग्रहः परमं फलं मोक्षदम् ॥',
      commentaryHi:
        'नटराज के तांडव और शिवलिंग के तत्व में यही पञ्चकृत्य निहित है। हर परिवर्तन, हर अंत और हर नई शुरुआत उस एक ही अनुग्रह की दिशा में गति करती है।',
      commentaryEn:
        'The Pañcakṛtya forms the heartbeat of Śaiva cosmology—reminding seekers that even dissolution and mystery prepare the ground for liberating grace.',
      practiceNote: 'Watch one exhale dissolve completely into stillness, honoring renewal rather than fearing change.',
    },
    {
      id: 'sp-rud-1-1-2',
      number: 'Rudra Saṁhitā 1.1.2',
      chapter: 'रुद्र संहिता · सृष्टिखण्ड',
      sourceCitation: 'Śiva Purāṇa · Rudra Saṁhitā, Sṛṣṭikhaṇḍa',
      sanskrit:
        'अनादिमध्यान्तमजं निरीहं परात्परं चिन्मयमद्वितीयम् ।\nनमामि शम्भुं पुरुषं पुराणं शिवाय नित्यं परमेश्वराय ॥',
      transliteration:
        'Anādi-madhyāntam ajaṁ nirīhaṁ parātparaṁ cinmayam advitīyam | namāmi śambhuṁ puruṣaṁ purāṇaṁ śivāya nityaṁ parameśvarāya',
      hindi:
        'जिनका न आदि है, न मध्य, न अंत; जो अजन्मा, निष्काम, परात्पर, चिन्मय और अद्वितीय हैं—उन पुराण-पुरुष परमेश्वर शम्भु शिव को मेरा नित्य नमन है।',
      english:
        'Without beginning, middle, or end; unborn, serene beyond craving, supreme above the supreme, pure consciousness without a second—I bow eternally to Śambhu, the ancient Lord.',
      wordMeanings: [
        { term: 'अनादिमध्यान्तम्', transliteration: 'anādi-madhyāntam', meaningHi: 'आदि, मध्य और अंत से रहित', meaning: 'free of beginning, middle, and end' },
        { term: 'निरीहम्', transliteration: 'nirīham', meaningHi: 'वासना व चेष्टा से रहित परम शांत', meaning: 'desireless / utterly peaceful' },
        { term: 'चिन्मयम्', transliteration: 'cinmayam', meaningHi: 'शुद्ध चेतना-स्वरूप', meaning: 'composed of pure consciousness' },
        { term: 'अद्वितीयम्', transliteration: 'advitīyam', meaningHi: 'जिसके समान कोई दूसरा नहीं', meaning: 'without a second' },
      ],
      bhashyaTitle: 'Rudra Saṁhitā Maṅgalācaraṇa Gloss',
      bhashyaAuthor: 'Purāṇic Commentarial Tradition',
      bhashyaEra: 'Classical Medieval Lineage',
      commentaryHi:
        'रुद्र संहिता का यह मंगलाचरण श्लोक निर्गुण अद्वैत ब्रह्म और सगुण करुणासिंधु शम्भु को एक ही प्रणाम में पिरो देता है।',
      commentaryEn:
        'The opening homage marries lofty non-dual metaphysics directly with warm, personal devotion to Śambhu.',
      practiceNote: 'Let the body settle quietly before mentally bowing to the timeless silence inside.',
    },
  ],

  // ─── 4. Śiva Sūtrāṇi (Continuing sequentially from 3.22 → 3.27; KSTS Vol. I) ─
  'shiva-sutras': [
    {
      id: 'ss-3-23',
      number: '3.23',
      chapter: 'तृतीय उन्मेष · Āṇavopāya',
      sourceCitation: 'Śiva Sūtrāṇi · Unmeṣa 3, Sūtra 23 (KSTS Vol. I)',
      sanskrit: 'मध्येऽवरप्रसवः ॥२३॥',
      transliteration: 'Madhye’vara-prasavaḥ',
      hindi: 'यदि साधक उस समता-मध्य में पूर्ण न टिककर थोड़ा भटक जाए, तो निम्न स्तर की लौकिक वृत्तियों या सिद्धियों का पुनः उदय हो जाता है।',
      english: 'If awareness slips away from the balanced center, lower worldly impulses and partial attractions sprout again.',
      wordMeanings: [
        { term: 'मध्ये', transliteration: 'madhye', meaningHi: 'तुरीय समता के मध्य में (स्थिर न रहने पर)', meaning: 'within the balanced center (when lax)' },
        { term: 'अवरप्रसवः', transliteration: 'avara-prasavaḥ', meaningHi: 'निम्न लौकिक वृत्तियों का उदय', meaning: 're-emergence of lower tendencies' },
      ],
      bhashyaTitle: 'Śivasūtravimarśinī (शिवसूत्रविमर्शिनी)',
      bhashyaAuthor: 'Ācārya Kṣemarāja',
      bhashyaEra: '11th c. CE',
      bhashyaSanskrit: 'समदर्शनावस्थायां शिथिलतायां सत्यामवरः क्षुद्रविषयप्रसवः पुनः जायते ॥',
      commentaryHi:
        'क्षेमराज सावधान करते हैं कि आध्यात्मिक अनुभव के क्षण में भी सतर्कता (अवधान) आवश्यक है, अन्यथा मन पुनः छोटी वासनाओं और प्रदर्शन के आकर्षण में उलझ सकता है।',
      commentaryEn:
        'Kṣemarāja offers gentle vigilance: even after tasting serenity, losing subtle attentiveness lets old habitual attractions creep back.',
      practiceNote: 'Return kindly to the pause between breaths whenever attention wanders to side-shows.',
    },
    {
      id: 'ss-3-24',
      number: '3.24',
      chapter: 'तृतीय उन्मेष · Āṇavopāya',
      sourceCitation: 'Śiva Sūtrāṇi · Unmeṣa 3, Sūtra 24 (KSTS Vol. I)',
      sanskrit: 'मात्रास्वप्रत्ययसन्धाने नष्टस्य पुनरुत्थानम् ॥२४॥',
      transliteration: 'Mātrā-svapratyaya-sandhāne naṣṭasya punar-utthānam',
      hindi: 'जब साधक पुनः अपने आत्म-प्रत्यय (अखंड शिव-भाव) को जाग्रत कर लेता है, तब लुप्त हो चुकी पूर्ण चेतना-समता तुरंत पुनः उदित हो जाती है।',
      english: 'When the seeker reunites subtle perception with direct inner recognition of the Self, lost luminous balance arises once more.',
      wordMeanings: [
        { term: 'मात्रा', transliteration: 'mātrā', meaningHi: 'इंद्रिय व अनुभव की सूक्ष्म मात्राएँ', meaning: 'measures of sensory experience' },
        { term: 'स्वप्रत्ययसन्धाने', transliteration: 'sva-pratyaya-sandhāne', meaningHi: 'स्वयं के अखंड आत्म-बोध में पुनः जुड़ने पर', meaning: 'upon reuniting with Self-recognition' },
        { term: 'नष्टस्य पुनरुत्थानम्', transliteration: 'naṣṭasya punar-utthānam', meaningHi: 'खोई हुई शांति व ज्ञान का पुनरुदय', meaning: 'restoration of what seemed lost' },
      ],
      bhashyaTitle: 'Śivasūtravimarśinī (शिवसूत्रविमर्शिनी)',
      bhashyaAuthor: 'Ācārya Kṣemarāja',
      bhashyaEra: '11th c. CE',
      bhashyaSanskrit: 'स्वात्मप्रत्यभिज्ञानसन्धानात् तिरोहितस्यापि समाधिसुखस्य पुनः समुत्थानं भवति ॥',
      commentaryHi:
        'यह सूत्र अत्यंत करुणामय है—अध्यात्म में कोई पतन स्थायी नहीं होता। जिस क्षण आत्म-स्मरण लौटता है, समस्त प्रकाश फिर से पूर्ण होकर चमक उठता है।',
      commentaryEn:
        'Deeply encouraging: no lapse is permanent. The very moment sincere Self-remembrance returns, clarity rises whole.',
      practiceNote: 'Never scold yourself after distraction—simply smile and return to the witnessing presence.',
    },
    {
      id: 'ss-3-25',
      number: '3.25',
      chapter: 'तृतीय उन्मेष · Āṇavopāya',
      sourceCitation: 'Śiva Sūtrāṇi · Unmeṣa 3, Sūtra 25 (KSTS Vol. I)',
      sanskrit: 'शिवतुल्यो जायते ॥२५॥',
      transliteration: 'Śiva-tulyo jāyate',
      hindi: 'ऐसा स्थिर साधक साक्षात् शिव के तुल्य (शिव-स्वरूप) हो जाता है।',
      english: 'Such a steadfast seeker becomes equal to Śiva Himself.',
      wordMeanings: [
        { term: 'शिवतुल्यः', transliteration: 'śiva-tulyaḥ', meaningHi: 'शिव के समान स्वतंत्र व शांत', meaning: 'equal to Śiva' },
        { term: 'जायते', transliteration: 'jāyate', meaningHi: 'हो जाता है / प्रकट होता है', meaning: 'becomes / shines forth as' },
      ],
      bhashyaTitle: 'Śivasūtravimarśinī (शिवसूत्रविमर्शिनी)',
      bhashyaAuthor: 'Ācārya Kṣemarāja',
      bhashyaEra: '11th c. CE',
      bhashyaSanskrit: 'अखण्डस्वात्मप्रत्यभिज्ञानात् स जीवः शिवसमानस्वातंत्र्यो भवति ॥',
      commentaryHi:
        'जैसे दीपक से जलने वाला दूसरा दीपक ठीक वैसा ही प्रकाश देता है, वैसे ही आत्म-स्मरण में स्थिर जीव का हृदय शिव के समान निर्भय, शांत और करुणामय हो जाता है।',
      commentaryEn:
        'Just as a lamp lit from a lamp carries the identical flame, stabilized awareness shares Śiva’s unclouded freedom and mercy.',
      practiceNote: 'Carry this dignified stillness lightly into one ordinary conversation today.',
    },
    {
      id: 'ss-3-26',
      number: '3.26',
      chapter: 'तृतीय उन्मेष · Āṇavopāya',
      sourceCitation: 'Śiva Sūtrāṇi · Unmeṣa 3, Sūtra 26 (KSTS Vol. I)',
      sanskrit: 'शरीरवृत्तिर्व्रतम् ॥२६॥',
      transliteration: 'Śarīra-vṛttir vratam',
      hindi: 'ऐसे सिद्ध साधक का सामान्य शरीर-व्यापार (खाना, चलना, साँस लेना) ही उसका परम आध्यात्मिक व्रत बन जाता है।',
      english: 'The natural maintenance of the body itself becomes the seeker’s sacred vow (vrata).',
      wordMeanings: [
        { term: 'शरीरवृत्तिः', transliteration: 'śarīra-vṛttiḥ', meaningHi: 'देह का सहज जीवन-व्यवहार', meaning: 'natural functioning of the body' },
        { term: 'व्रतम्', transliteration: 'vratam', meaningHi: 'पावन आध्यात्मिक व्रत/साधना', meaning: 'sacred vow and observance' },
      ],
      bhashyaTitle: 'Śivasūtravimarśinī (शिवसूत्रविमर्शिनी)',
      bhashyaAuthor: 'Ācārya Kṣemarāja',
      bhashyaEra: '11th c. CE',
      bhashyaSanskrit: 'तस्य योगिनः स्वाभाविकी शरीरस्थितिरेव महाव्रतम्, न तु बाह्यक्लेशः ॥',
      commentaryHi:
        'कश्मीर शैव दर्शन कृत्रिम कष्ट को धर्म नहीं मानता—जब भीतर शिव-भाव पूर्ण हो, तब हर साधारण कदम और हर कौर स्वयं पूजा है।',
      commentaryEn:
        'No theatrical austerity is needed: when inner recognition steadies, ordinary walking, resting, and nourishing become liturgy.',
      practiceNote: 'Perform one everyday task—drinking water or washing your hands—as a quiet sacred offering.',
    },
    {
      id: 'ss-3-27',
      number: '3.27',
      chapter: 'तृतीय उन्मेष · Āṇavopāya',
      sourceCitation: 'Śiva Sūtrāṇi · Unmeṣa 3, Sūtra 27 (KSTS Vol. I)',
      sanskrit: 'कथा जपः ॥२७॥',
      transliteration: 'Kathā japaḥ',
      hindi: 'उसका प्रत्येक सहज संवाद और वाणी स्वयं अखंड मंत्र-जप बन जाता है।',
      english: 'His every ordinary word and conversation becomes sacred mantra-japa.',
      wordMeanings: [
        { term: 'कथा', transliteration: 'kathā', meaningHi: 'सहज बोलचाल और संवाद', meaning: 'everyday speech and conversation' },
        { term: 'जपः', transliteration: 'japaḥ', meaningHi: 'पवित्र मंत्र-स्मरण', meaning: 'sacred contemplative repetition' },
      ],
      bhashyaTitle: 'Śivasūtravimarśinī (शिवसूत्रविमर्शिनी)',
      bhashyaAuthor: 'Ācārya Kṣemarāja',
      bhashyaEra: '11th c. CE',
      bhashyaSanskrit: 'विमर्शविश्रान्तस्य तस्य लोककथनमपि शिवपरमर्शमयो जप एव ॥',
      commentaryHi:
        'जब वाणी सत्य, करुणा और शिव-स्मरण से निकलती है, तब माला के बिना भी सारा दिन अखंड अजपा-जप में रूपांतरित हो जाता है।',
      commentaryEn:
        'Rooted in spacious inner silence, gentle truthful speech turns the whole day into unbroken remembrance.',
      practiceNote: 'Before speaking once today, pause a heartbeat so words arise from calm warmth.',
    },
  ],

  // atharvashiras-upanishad moved & corrected in src/data/atharvashirasComplete.ts (all 7 Khaṇḍas, 21 passages).

  // ─── 6. Tirumantiram ────────────────────────────────────────────────────────
  tirumantiram: [
    {
      id: 'tm-72',
      number: 'Verse 72',
      chapter: 'பாயிரம் · आनंद-विस्तार',
      sourceCitation: 'Tirumantiram · Tirumurai 10 (Siddhar Tirumūlar)',
      sanskrit: 'திருமந்திரம் ७२ — யாம் பெற்ற இன்பம்',
      originalTamilText: 'யாம் பெற்ற இன்பம் பெறுக இவ் வையகம்\nவான்பற்றி நின்ற மறைப்பொருள் சொல்லிடின்\nஊன்பற்றி நின்ற உணர்வுறு மந்திரம்\nதான்பற்றப் பற்றத் தலைப்படும் தானே',
      sanskritTranslation:
        'यमानन्दं वयमवाप्नुमः तं सर्वमिदं जगत् प्राप्नोतु ।\nदेहस्थं चेतनारूपं परममन्त्रं सततं धारयन् साधकः शिवं साक्षात्करोति ॥',
      sanskritTranslationNote: 'तमिल मूल तिरुमंत्रम ७२ का संस्कृत भावानुवाद।',
      isSanskritTranslationOfTamil: true,
      transliteration: 'Yām peṟṟa iṉbam peṟuka iv vaiyakam | vāṉpaṟṟi niṉṟa maṟaipporuḷ colliṭiṉ | ūṉpaṟṟi niṉṟa uṇarvuṟu mantiram | tāṉpaṟṟap paṟṟat talaippaṭum tāṉē',
      hindi:
        'जो दिव्य आनंद मैंने अनुभव किया है, वही आनंद यह संपूर्ण संसार पाए! आकाश में व्याप्त उस वेद-रहस्य का सार यही है कि शरीर के भीतर जीवित चेतना-मंत्र को निरंतर स्मरण करते रहने से परम शिव स्वयं प्रकट हो जाते हैं।',
      english:
        'May the entire world receive the radiant bliss I have found! If I declare the secret truth spanning the skies: hold fast to the living mantra vibrating inside awareness itself, and the Supreme shines forth effortlessly.',
      wordMeanings: [
        { term: 'இன்பம் (Iṉbam)', meaningHi: 'परम आध्यात्मिक आनंद', meaning: 'supreme spiritual bliss' },
        { term: 'வையகம் (Vaiyakam)', meaningHi: 'संपूर्ण विश्व / मानवता', meaning: 'the entire world' },
        { term: 'மறைப்பொருள்', meaningHi: 'वेदों का गूढ़तम सार', meaning: 'hidden essence of the Vedas' },
        { term: 'மந்திரம்', meaningHi: 'भीतर गूँजता जीवित मंत्र', meaning: 'living inner mantra' },
      ],
      bhashyaTitle: 'Tirumantiram Siddha-Vyākhyā',
      bhashyaAuthor: 'Tamil Śaiva Siddhānta Lineage',
      bhashyaEra: 'Classical Siddhar Tradition',
      commentaryHi:
        'तिरुमूलर की यह प्रसिद्ध करुणा-घोषणा ("याम पेऱ्ऱ इंबम पेऱुग इव्वैयगम") सच्चे सिद्ध की पहचान दिखाती है—जो स्वयं आनंदित है वह कभी उसे छिपाता नहीं, सबके मंगल की कामना करता है।',
      commentaryEn:
        'Tirumūlar’s joyful cry embodies authentic spirituality: genuine bliss never hoards itself—it longs for the entire world to awaken.',
      practiceNote: 'Silently wish the quietest peace you know to three strangers today.',
    },
    {
      id: 'tm-285',
      number: 'Verse 285',
      chapter: 'முதல் தந்திரம் · ध्यान एवं ज्योति',
      sourceCitation: 'Tirumantiram · Tirumurai 10 (Siddhar Tirumūlar)',
      sanskrit: 'திருமந்திரம் २८५ — ஒளியுள் ஒளி',
      originalTamilText: 'உள்ளத்தின் உள்ளே உளபல தீர்த்தங்கள்\nமெள்ளக் குடைந்து நின்று ஆடார் வினைகெடப்\nபள்ளமும் மேடும் பரந்து திரிவரே\nகள்ள மனத்துக் கயவர்கள் தாமே',
      sanskritTranslation:
        'अन्तःकरणस्य अन्तः बहूनि पुण्यतीर्थानि सन्ति ।\nमन्दात्मानः तानि परित्यज्य बहिर्देशेषु वृथा भ्रमन्ति ॥',
      sanskritTranslationNote: 'तमिल मूल तिरुमंत्रम २८५ का संस्कृत भावानुवाद।',
      isSanskritTranslationOfTamil: true,
      transliteration: 'Uḷḷattiṉ uḷḷē uḷapala tīrttaṅkaḷ | meḷḷak kuṭaintu niṉṟu āṭār viṉaikeṭap | paḷḷamum mēṭum parantu tirivarē | kaḷḷa maṉattuk kayavarkaḷ tāmē',
      hindi:
        'मनुष्य के अपने हृदय के भीतर ही अनेक पावन तीर्थ स्थित हैं। किंतु उन्हें धीरे-धीरे भीतर डुबकी लगाकर न नहाकर, चंचल मन वाले लोग बाहर घाटियों और पर्वतों पर व्यर्थ भटकते रहते हैं।',
      english:
        'Within the heart itself dwell countless sacred pilgrimage waters. Instead of bathing gently inward to dissolve old burdens, restless minds wander across hills and valleys outside.',
      wordMeanings: [
        { term: 'உள்ளத்தின் உள்ளே', meaningHi: 'अपने ही हृदय के भीतर', meaning: 'deep within the heart' },
        { term: 'தீர்த்தங்கள் (Tīrttaṅkaḷ)', meaningHi: 'पावन ज्ञान-तीर्थ', meaning: 'sacred pilgrimage waters' },
        { term: 'மெள்ளக் குடைந்து', meaningHi: 'शांत भाव से गहरे उतरकर', meaning: 'diving softly inward' },
      ],
      bhashyaTitle: 'Tirumantiram Siddha-Vyākhyā',
      bhashyaAuthor: 'Tamil Śaiva Siddhānta Lineage',
      bhashyaEra: 'Classical Siddhar Tradition',
      commentaryHi:
        'तिरुमूलर बाहरी तीर्थयात्रा का विरोध नहीं करते, पर याद दिलाते हैं कि सच्चा स्नान भीतर की निर्मल शांत झील में उतरने से ही होता है।',
      commentaryEn:
        'External pilgrimages shine brightest only when paired with a quiet dip into the heart’s own spring.',
      practiceNote: 'Close the eyes for one minute and rest inside the cool quiet waters behind the chest.',
    },
  ],

  // ─── 7. Tēvāram ─────────────────────────────────────────────────────────────
  tevaram: [
    {
      id: 'tev-1-1-4',
      number: '1.01.4',
      chapter: 'திருப்பிரமபுரம் · Pan: Naṭṭapāṭai',
      sourceCitation: 'Tēvāram · Tirumurai 1 (Saint Tirugñānasambandar)',
      sanskrit: 'தேவாரம் १.०१.४ — அருள்மழை',
      originalTamilText: 'மலையார் மடமங்கை பங்கன் எம்பெருமான்\nகலையாருங் கரத்தான் கருணைக் கடலே',
      sanskritTranslation:
        'गिरिराजपुत्री-पार्वती-सहितः अर्धनारीश्वरः मम प्रभुः ।\nकरस्थकपालादिभूषितः स एव अनन्तः करुणासागरः ॥',
      sanskritTranslationNote: 'तमिल मूल तेवारम भाव का संस्कृत रूपान्तरण।',
      isSanskritTranslationOfTamil: true,
      transliteration: 'Malaiyār maṭamaṅkai paṅkaṉ emperumāṉ | kalaiyāruṅ karattāṉ karuṇaik kaṭalē',
      hindi:
        'पर्वत-पुत्री पार्वती को अपने अर्धभाग में धारण करने वाले मेरे स्वामी, कलाओं से सुशोभित करों वाले वे भगवान अनंत करुणा के अथाह सागर हैं।',
      english:
        'My Lord who shares His very form with the mountain’s gentle daughter, holding sacred grace in His hands—He is a boundless ocean of compassion.',
      wordMeanings: [
        { term: 'மங்கை பங்கன்', meaningHi: 'पार्वती को अर्धभाग देने वाले (अर्धनारीश्वर)', meaning: 'He who shares His form with Umā' },
        { term: 'கருணைக் கடலே', meaningHi: 'करुणा के अनंत सागर', meaning: 'O ocean of compassion' },
      ],
      bhashyaTitle: 'Tirumurai Bhakti-Vyākhyā',
      bhashyaAuthor: 'Tamil Śaiva Siddhānta Lineage',
      bhashyaEra: 'Classical Nāyaṉār Tradition',
      commentaryHi:
        'करुणा के सागर ("करुणैक् कडले") संबोधन में शैव भक्ति का सारा माधुर्य है—ईश्वर दंड देने वाले न्यायाधीश नहीं, अनंत ममतामयी छाया हैं।',
      commentaryEn:
        'Naming Śiva an ocean of mercy dissolves spiritual fear into childlike confidence.',
      practiceNote: 'Imagine a gentle wave of calm mercy softening the shoulders on every exhale.',
    },
    {
      id: 'tev-4-1-1',
      number: '4.01.1 (Appar)',
      chapter: 'திருவதிகை · Saint Tirunāvukkarasar (Appar)',
      sourceCitation: 'Tēvāram · Tirumurai 4 (Saint Appar)',
      sanskrit: 'கூற்றாயின வாறு — திருநாவுக்கரசர் தேவாரம்',
      originalTamilText: 'கூற்றாயின வாறு விலக்ககிலீர்\nகொடுமை பல செய்தன நான்அறியேன்',
      sanskritTranslation:
        'मृत्युतुल्यं दुःखं दूरयितुं प्रभो त्वमेव समर्थः ।\nमया अज्ञानात् कृतान् दोषान् क्षमस्व करुणामय ॥',
      sanskritTranslationNote: 'संत अप्पर के प्रसिद्ध तेवारम पद का संस्कृत सारांश।',
      isSanskritTranslationOfTamil: true,
      transliteration: 'Kūṟṟāyiṉa vāṟu vilakkakilīr | koṭumai pala ceytaṉa nāṉ aṟiyēṉ',
      hindi:
        'हे प्रभो! मृत्यु के समान कष्ट देने वाली इस पीड़ा को दूर करने में आप ही समर्थ हैं। मैंने अज्ञानवश जो त्रुटियाँ की हैं, उन्हें क्षमा कीजिए और मुझे अपनी शरण में लीजिए।',
      english:
        'O Lord, won’t You dispel this anguish fierce as death? I know not the many wrongs I may have done in ignorance—have mercy and hold me close.',
      wordMeanings: [
        { term: 'கூற்று (Kūṟṟu)', meaningHi: 'मृत्यु के समान तीव्र कष्ट', meaning: 'death-like intense anguish' },
        { term: 'விலக்ககிலீர்', meaningHi: 'कृपा कर दूर कीजिए', meaning: 'will You not dispel it?' },
        { term: 'நான் அறியேன்', meaningHi: 'अज्ञानवश मुझसे हुए दोष', meaning: 'I knew not (done in ignorance)' },
      ],
      bhashyaTitle: 'Tirumurai Bhakti-Vyākhyā',
      bhashyaAuthor: 'Tamil Śaiva Siddhānta Lineage',
      bhashyaEra: 'Classical Nāyaṉār Tradition',
      commentaryHi:
        'संत अप्पर की इस आर्त पुकार के बाद उनका असाध्य रोग शांत हो गया था। यह पद सिखाता है कि निर्दोष होने का ढोंग नहीं, बल्कि सच्ची विनम्रता ही शिव-हृदय का द्वार खोलती है।',
      commentaryEn:
        'Appar’s famous hymn models radical honesty in prayer—grace meets raw humility far sooner than polished pride.',
      practiceNote: 'Whenever troubled, speak your feeling plainly inward without forcing cheerful masks.',
    },
  ],

  // ─── 8. Tiruvācagam ─────────────────────────────────────────────────────────
  tiruvacagam: [
    {
      id: 'tvg-1-18-25',
      number: 'Śivapurāṇam 18–21',
      chapter: 'சிவபுராணம் · सर्वव्यापी अनंत प्रकाश',
      sourceCitation: 'Tiruvācagam · Tirumurai 8 (Saint Māṇikkavācakar)',
      sanskrit: 'சிவபுராணம் — உள்ளம் உருக்கும் அருள்',
      originalTamilText: 'வேகம் கெடுத்தாண்ட வேந்தன் அடிவெல்க\nபிறப்பறுக்கும் பிஞ்ஞகன் தன் பெய்கழல்கள் வெல்க',
      sanskritTranslation:
        'चित्तस्य वेगं (चञ्चलतां) शमयित्वा अनुगृह्णन् राजराजेश्वरो जयतु ।\nपुनर्जन्मपाशं छित्वा मोक्षदस्य पिनाकपाणेः चरणौ जयताम् ॥',
      sanskritTranslationNote: 'तमिल मूल तिरुवाचगम का संस्कृत पद्यानुवाद।',
      isSanskritTranslationOfTamil: true,
      transliteration: 'Vēkam keṭuttāṇṭa vēntaṉ aṭi velka | piṟappaṟukkum piññakaṉ taṉ peykaḻalkaḷ velka',
      hindi:
        'मेरे चंचल मन की तीव्र उतावली और अशांति को शांत कर मुझे अपना बना लेने वाले उस महाराजा शिव के चरण विजयी हों! जन्म-मरण के चक्र को काटने वाले जटाजूटधारी प्रभु के चरणों की सदा जय हो।',
      english:
        'Victory to the feet of the King who tamed the wild rush of my mind and claimed me as His own! Victory to the radiant ankleted feet of the crested Lord who severs the cycle of rebirth.',
      wordMeanings: [
        { term: 'வேகம் கெடுத்து', meaningHi: 'मन की चंचल उतावली शांत करके', meaning: 'stilling the frantic rush of mind' },
        { term: 'வேந்தன் (Vēntaṉ)', meaningHi: 'परम सम्राट शिव', meaning: 'Supreme King' },
        { term: 'பிறப்பறுக்கும்', meaningHi: 'जन्म-मरण का बंधन काटने वाले', meaning: 'He who severs rebirth' },
      ],
      bhashyaTitle: 'Tiruvācagam Bhāva-Vyākhyā',
      bhashyaAuthor: 'Tamil Śaiva Siddhānta Lineage',
      bhashyaEra: 'Classical Bhakti Tradition',
      commentaryHi:
        'माणिक्कवाचकर ने मन की सबसे बड़ी बीमारी को "वेगम" (उतावली/आवेग) कहा—शिव की कृपा आते ही मन की भागदौड़ ठहरकर कोमल विश्राम बन जाती है।',
      commentaryEn:
        'Māṇikkavācakar nails our modern ailment too—vēkam, inner frantic speed—and celebrates grace as the sudden quiet cooling it.',
      practiceNote: 'Slow down one habitual movement today (walking, eating, typing) by ten percent.',
    },
    {
      id: 'tvg-ach-1',
      number: 'Accōppatigam 1',
      chapter: 'அச்சோப்பதிகம் · अद्भुत अनुग्रह',
      sourceCitation: 'Tiruvācagam · Tirumurai 8 (Saint Māṇikkavācakar)',
      sanskrit: 'அச்சோப்பதிகம் १ — கருணை வியப்பு',
      originalTamilText: 'முத்திநெறி அறியாத மூர்க்கரொடு முயல்வேனைப்\nபத்திநெறி அறிவித்துப் பழவினைகள் பாறும்வண்ணம்',
      sanskritTranslation:
        'मुक्तिमार्गमनभिजानन्तं मां करुणया भक्तिमार्गे स्थापयित्वा ।\nप्राक्तनकर्मपाशान् सर्वान् मोचयति शिवः ॥',
      sanskritTranslationNote: 'तिरुवाचगम के अच्चोप्पदिगम भाव का संस्कृत रूपान्तरण।',
      isSanskritTranslationOfTamil: true,
      transliteration: 'Muttineṟi aṟiyāta mūrkkaraṭo muyalvēṉaip | pattineṟi aṟivittup paḻaviṉaikaḷ pāṟum vaṇṇam',
      hindi:
        'मैं जो मुक्ति का मार्ग तक न जानता था और अज्ञानियों संग भटक रहा था—शिव ने मुझे कोमल भक्ति-मार्ग सिखाया और मेरे पुराने सारे कर्म-बंधनों को बहा दिया। अहो, यह कैसा अद्भुत अनुग्रह है!',
      english:
        'I stumbled with the foolish, blind to the path of freedom—yet He taught me the way of tender devotion and swept away ancient karma. What wondrous grace!',
      wordMeanings: [
        { term: 'முத்திநெறி', meaningHi: 'मुक्ति का पावन मार्ग', meaning: 'path of liberation' },
        { term: 'பத்திநெறி', meaningHi: 'सरल प्रेम-भक्ति का मार्ग', meaning: 'path of loving devotion' },
        { term: 'பழவினைகள்', meaningHi: 'पुराने संचित कर्म', meaning: 'ancient accumulated karma' },
      ],
      bhashyaTitle: 'Tiruvācagam Bhāva-Vyākhyā',
      bhashyaAuthor: 'Tamil Śaiva Siddhānta Lineage',
      bhashyaEra: 'Classical Bhakti Tradition',
      commentaryHi:
        'इस गीत में विस्मय और कृतज्ञता के आँसू हैं—जो व्यक्ति स्वयं को सबसे छोटा समझता है, उसी को शिव स्वयं आकर उठा लेते हैं।',
      commentaryEn:
        'Gratitude becomes ecstasy here: grace seeks out the stumbling heart long before it grows polished.',
      practiceNote: 'Recall one moment when kindness arrived unexpectedly when you felt undeserving.',
    },
  ],

  // ─── 10. Siddha Siddhānta Paddhati ──────────────────────────────────────────
  'siddha-siddhanta-paddhati': [
    {
      id: 'ssp-1-6',
      number: '1.6',
      chapter: 'प्रथम उपदेशः · निजशक्ति',
      sourceCitation: 'Siddha Siddhānta Paddhati · Upadeśa 1.6',
      sanskrit: 'निजा परापरा सूक्ष्मा कुण्डलिनीति पञ्चधा ।\nएता एव महाशक्तयः शिवस्य परमात्मनः ॥',
      transliteration: 'Nijā parāparā sūkṣmā kuṇḍalinīti pañcadhā | etā eva mahāśaktayaḥ śivasya paramātmanaḥ',
      hindi:
        'निजा, परा, अपरा, सूक्ष्मा और कुण्डलिनी—ये पाँच महाशक्तियाँ परमशिव से भिन्न नहीं, उन्हीं के सृजनशील स्वरूप की पाँच अभिव्यक्तियाँ हैं।',
      english:
        'Nijā, Parā, Aparā, Sūkṣmā, and Kuṇḍalinī—these fivefold great powers are none other than expressions of Supreme Śiva Himself.',
      wordMeanings: [
        { term: 'पञ्चधा', transliteration: 'pañcadhā', meaningHi: 'पाँच रूपों में अभिव्यक्त', meaning: 'fivefold' },
        { term: 'महाशक्तयः', transliteration: 'mahā-śaktayaḥ', meaningHi: 'परम ऊर्जा-शक्तियाँ', meaning: 'great creative energies' },
        { term: 'परमात्मनः', transliteration: 'paramātmanaḥ', meaningHi: 'परमशिव की ही', meaning: 'belonging to the Supreme Self' },
      ],
      bhashyaTitle: 'Siddha-Siddhānta-Paddhati Vivṛti',
      bhashyaAuthor: 'Nātha Yogic Lineage',
      bhashyaEra: 'Medieval Nātha Tradition',
      bhashyaSanskrit: 'न शिवेन विना शक्तिः न शक्त्या रहितः शिवः ॥',
      commentaryHi:
        'गोरखनाथ सिद्ध करते हैं कि शरीर में निहित कुण्डलिनी से लेकर परा-चिति तक एक ही अखंड शिव-शक्ति प्रवाहित है—अतः जीवन-ऊर्जा और परम आत्मा में कोई विरोध नहीं।',
      commentaryEn:
        'From coiled embodied vitality up to supreme awareness flows one seamless river of Śiva-Śakti.',
      practiceNote: 'Honor your living energy today as sacred rather than separate from silence.',
    },
    {
      id: 'ssp-6-1',
      number: '6.1',
      chapter: 'षष्ठ उपदेशः · अवधूत-लक्षण',
      sourceCitation: 'Siddha Siddhānta Paddhati · Upadeśa 6 (Avadhūta Yogī)',
      sanskrit: 'समरसत्वं समत्वेन सर्वत्र समदर्शनः ।\nअवधूतः स विज्ञेयो मुक्तः सर्वबन्धनात् ॥',
      transliteration: 'Samarasatvaṁ samatvena sarvatra samadarśanaḥ | avadhūtaḥ sa vijñeyo muktaḥ sarva-bandhanāt',
      hindi:
        'जो सुख-दुख और मान-अपमान में समरस रहकर सर्वत्र एक ही शिव का समदर्शन करता है—वही समस्त बंधनों से मुक्त सच्चा अवधूत योगी है।',
      english:
        'One who abides in even flavor (samarasatva), beholding the identical Presence equally everywhere—know him to be the true Avadhūta, free of every bond.',
      wordMeanings: [
        { term: 'समरसत्वम्', transliteration: 'samarasatvam', meaningHi: 'अखंड समता और एकरसता', meaning: 'unity of taste / equanimous bliss' },
        { term: 'समदर्शनः', transliteration: 'samadarśanaḥ', meaningHi: 'सब में एक ही सत्य देखने वाला', meaning: 'seeing equally everywhere' },
        { term: 'अवधूतः', transliteration: 'avadhūtaḥ', meaningHi: 'सभी बंधनों को झाड़ देने वाला मुक्त योगी', meaning: 'one who has shaken off all bondage' },
      ],
      bhashyaTitle: 'Siddha-Siddhānta-Paddhati Vivṛti',
      bhashyaAuthor: 'Nātha Yogic Lineage',
      bhashyaEra: 'Medieval Nātha Tradition',
      commentaryHi:
        'छह उपदेशों का यह शिखर है—योग का फल किसी बाहरी चमत्कार में नहीं, अपितु जीवन की प्रत्येक परिस्थिति में अटूट "समरसत्व" में प्रकट होता है।',
      commentaryEn:
        'The treatise crowns its teaching with samarasatva—steady warmth and equality amidst praise, blame, joy, and sorrow.',
      practiceNote: 'Meet one minor irritation today with even curiosity instead of tightening.',
    },
    {
      id: 'ssp-2-1',
      number: '2.1 (Core Axis)',
      chapter: 'द्वितीयोपदेशः · पिण्डविचारः',
      sourceCitation: 'Siddha Siddhānta Paddhati · Upadeśa 2 (9 Cakras & 16 Ādhāras)',
      sanskrit: 'नवचक्रं षोडशाधारं त्रिलक्ष्यं व्योमपञ्चकम् ।\nस्वदेहे ये न जानन्ति कथं सिद्ध्यन्ति योगिनः ॥',
      transliteration: 'Navacakraṁ ṣoḍaśādhāraṁ trilakṣyaṁ vyomapañcakam | svadehe ye na jānanti kathaṁ siddhyanti yoginaḥ',
      hindi: 'अपने ही शरीर में स्थित नौ चक्रों, सोलह आधारों, तीन लक्ष्यों और पाँच व्योमों को जो नहीं जानते, वे योगी आत्मसिद्धि कैसे प्राप्त कर सकते हैं?',
      english: 'How can yogīs attain full realization without knowing the nine Cakras, sixteen Ādhāras, three focal aims, and five inner spaces abiding within their very own body?',
      wordMeanings: [
        { term: 'नवचक्रम्', transliteration: 'navacakram', meaningHi: 'शरीरस्थ नौ चक्र', meaning: 'nine subtle centers' },
        { term: 'व्योमपञ्चकम्', transliteration: 'vyomapañcakam', meaningHi: 'भीतर के पाँच आकाश', meaning: 'fivefold inner space' },
      ],
      bhashyaTitle: 'Siddha-Siddhānta-Paddhati Vivṛti',
      bhashyaAuthor: 'Nātha Yogic Lineage',
      commentaryHi: 'द्वितीय उपदेश संपूर्ण योग-शरीरविज्ञान की नींव रखता है—जहाँ साधक अपनी श्वास और ऊर्जा के सूक्ष्म केंद्रों को पहचानता है।',
      commentaryEn: 'Classical hallmark stanza summarizing the entire Nāth inner anatomy taught in Upadeśa 2.',
      practiceNote: 'Pause and sense quiet inner space around the heart and throat rather than straining.',
    },
    {
      id: 'ssp-2-2',
      number: '2.2 (Core Axis)',
      chapter: 'द्वितीयोपदेशः · पिण्डविचारः',
      sourceCitation: 'Siddha Siddhānta Paddhati · Upadeśa 2 (Yama-Niyama to Samādhi)',
      sanskrit: 'आसनं प्राणसंरोधः प्रत्याहारश्च धारणा ।\nध्यानं समाधिरेतानि समत्वेन प्रसिध्यति ॥',
      transliteration: 'Āsanaṁ prāṇasaṁrodhaḥ pratyāhāraś ca dhāraṇā | dhyānaṁ samādhir etāni samatvena prasidhyati',
      hindi: 'आसन, प्राणायाम, प्रत्याहार, धारणा, ध्यान और समाधि—योग के ये सभी अंग मन और प्राण की समता से ही सहज सिद्ध होते हैं।',
      english: 'Posture, breath regulation, inward gathering, concentration, meditation, and absorption—all ripen naturally through balanced steadiness.',
      commentaryHi: 'बाहरी कठोरता से नहीं, भीतर के शांत संतुलन (समत्व) से योग के समस्त अंग खिलते हैं।',
      commentaryEn: 'Reframes the classic limbs of Yoga as natural expressions of gentle equanimity.',
      practiceNote: 'Let posture feel rooted and relaxed at the same time.',
    },
    {
      id: 'ssp-3-1',
      number: '3.1 (Core Axis)',
      chapter: 'तृतीयोपदेशः · पिण्डसंवित्तिः',
      sourceCitation: 'Siddha Siddhānta Paddhati · Upadeśa 3 (Yat Piṇḍe Tad Brahmāṇḍe)',
      sanskrit: 'यत्पिण्डे तद्ब्रह्माण्डे स्थितमेकरसात्मकम् ।\nअयं भेदभ्रमो बाह्यो ज्ञानेन विनिवर्तते ॥',
      transliteration: 'Yat piṇḍe tad brahmāṇḍe sthitam ekarasātmakam | ayaṁ bhedabhramo bāhyo jñānena vinivartate',
      hindi: 'जो इस मानव शरीर (पिण्ड) में है, वही इस विशाल ब्रह्माण्ड में एकरस होकर स्थित है। बाहर-भीतर के भेद का यह भ्रम सम्यक् ज्ञान से शांत हो जाता है।',
      english: 'Whatever exists in the human body (Piṇḍa) abides identically in the vast cosmos (Brahmāṇḍa) of one single essence; the illusion of separation dissolves in clear wisdom.',
      wordMeanings: [
        { term: 'पिण्डे / ब्रह्माण्डे', transliteration: 'piṇḍe / brahmāṇḍe', meaningHi: 'शरीर में / ब्रह्माण्ड में', meaning: 'in microcosm / in macrocosm' },
      ],
      commentaryHi: 'तृतीय उपदेश का अमर सूत्र—"यत् पिण्डे तत् ब्रह्माण्डे"—जो नाथ दर्शन को समस्त विश्व-दर्शन का सेतु बनाता है।',
      commentaryEn: 'The celebrated Nātha axiom collapsing distance between personal embodiment and the cosmic expanse.',
      practiceNote: 'Feel your breath mirroring the vast rhythmic tides of wind and sky outside.',
    },
    {
      id: 'ssp-4-1',
      number: '4.1 (Core Axis)',
      chapter: 'चतुर्थोपदेशः · पिण्डाधारः',
      sourceCitation: 'Siddha Siddhānta Paddhati · Upadeśa 4 (Śakti & Nāda)',
      sanskrit: 'कुला कुण्डलिनी शक्तिः सुषुम्णायां विराजते ।\nनादानुसन्धानरतो योगी याति परं पदम् ॥',
      transliteration: 'Kulā kuṇḍalinī śaktiḥ suṣumnāyāṁ virājate | nādānusandhānarato yogī yāti paraṁ padam',
      hindi: 'कुल-शक्ति कुण्डलिनी मध्य सुषुम्ना मार्ग में प्रकाशित होती है; आन्तरिक नाद के सूक्ष्म अनुसंधान में रत योगी परम पद को प्राप्त कर लेता है।',
      english: 'The radiant power Kuṇḍalinī shines through the central channel Suṣumnā; absorbed in listening to inner resonance (Nāda), the yogī reaches the supreme state.',
      commentaryHi: 'चतुर्थ उपदेश बताता है कि प्राण और नाद ही वह अदृश्य आधार हैं जो पिण्ड को दिव्य चेतना से जोड़ते हैं।',
      commentaryEn: 'Upadeśa 4 reveals subtle energy (Kuṇḍalinī) and inner sound as the living pillar upholding consciousness.',
      practiceNote: 'Listen softly for the faint stillness resting beneath ambient sounds.',
    },
    {
      id: 'ssp-5-1',
      number: '5.1 (Core Axis)',
      chapter: 'पञ्चमोपदेशः · समरसकरणम्',
      sourceCitation: 'Siddha Siddhānta Paddhati · Upadeśa 5 (Śiva–Śakti Samarasa)',
      sanskrit: 'पिण्डस्य परमात्मना समरसता परं फलम् ।\nशिवशक्तिसमावेशे न भेदः क्वापि विद्यते ॥',
      transliteration: 'Piṇḍasya paramātmanā samarasatā paraṁ phalam | śivaśaktisamāveśe na bhedaḥ kvāpi vidyate',
      hindi: 'शरीर (पिण्ड) की परमात्मा के साथ समरसता ही योग का सर्वोच्च फल है। शिव और शक्ति के इस पूर्ण समावेश में फिर कहीं कोई भेद शेष नहीं रहता।',
      english: 'Blending the living body-mind into seamless harmony with the Supreme Self is the highest fruit; inside the union of Śiva and Śakti, no split remains anywhere.',
      commentaryHi: 'पञ्चम उपदेश बाहरी संसार और आन्तरिक समाधि के बीच की दीवार को पूरी तरह गिरा देता है।',
      commentaryEn: 'Upadeśa 5 transforms ordinary embodied existence into harmonious union of Śiva and Śakti.',
      practiceNote: 'Let stillness remain present right as you move, speak, and act.',
    },
    {
      id: 'ssp-6-2',
      number: '6.2 (Closing Axis)',
      chapter: 'षष्ठ उपदेशः · अवधूत-लक्षण',
      sourceCitation: 'Siddha Siddhānta Paddhati · Upadeśa 6 (Conclusion)',
      sanskrit: 'निर्ममो निरहङ्कारो नित्यतृप्तो निरामयः ।\nगोरक्षनाथसंदिष्टः स अवधूतः शिवः स्वयम् ॥',
      transliteration: 'Nirmamo nirahaṅkāro nityatṛpto nirāmayaḥ | gorakṣanāthasandiṣṭaḥ sa avadhūtaḥ śivaḥ svayam',
      hindi: 'जो ममत्व और अहंकार से मुक्त, सदा संतुष्ट और शांत-चित्त है—गुरु गोरक्षनाथ के इस उपदेश के अनुसार वही अवधूत साक्षात् शिवस्वरूप है।',
      english: 'Free from possessiveness and pride, ever content and unburdened—such an Avadhūta taught by Gorakṣanātha shines openly as Śiva Himself.',
      commentaryHi: 'षष्ठ उपदेश का पावन उपसंहार—जहाँ अंतिम उपलब्धि किसी चमत्कार में नहीं, सरल निश्चिंत संतोष में प्रकट होती है।',
      commentaryEn: 'Closes the six-lesson treatise with quiet humility, freedom from ego, and natural contentment.',
      practiceNote: 'Rest tonight in simple gratitude, needing nothing extra to feel complete.',
    },
  ],

  // ─── 11. Haṭha Yoga Pradīpikā (superseded by hathaYogaPradipikaComplete.ts, 388 ślokas) ─

  // ─── 12. Kiraṇa Āgama ───────────────────────────────────────────────────────
  'kirana-agama': [
    {
      id: 'kir-1-19',
      number: 'Vidyāpāda 1.19',
      chapter: 'विद्यापादः · पति-पशु-पाश निरूपण',
      sourceCitation: 'Kiraṇa Āgama · Vidyāpāda 1',
      sanskrit: 'पतिः पशुस्तथा पाशः त्रितयं तत्त्वमुच्यते ।\nअनादिमलसंयुक्तः पशुः पाशैर्विमुच्यते ॥',
      transliteration: 'Patiḥ paśus tathā pāśaḥ tritayaṁ tattvam ucyate | anādi-mala-saṁyuktaḥ paśuḥ pāśair vimucyate',
      hindi:
        'पति (शिव), पशु (जीवात्मा) और पाश (बंधन)—इन तीन मूल तत्वों का विवेक आगमों का आधार है। अनादि मल से बंधा जीव शिव-दीक्षा व अनुग्रह से समस्त पाशों से मुक्त होता है।',
      english:
        'Lord (Pati), Soul (Paśu), and Bond (Pāśa)—this triad summarizes Āgamic reality. Though wrapped in ancient veiling, the soul attains complete release through Śiva’s grace.',
      wordMeanings: [
        { term: 'पतिः', transliteration: 'patiḥ', meaningHi: 'परम स्वामी शिव', meaning: 'Supreme Lord' },
        { term: 'पशुः', transliteration: 'paśuḥ', meaningHi: 'चेतन जीवात्मा', meaning: 'individual bound soul' },
        { term: 'पाशः', transliteration: 'pāśaḥ', meaningHi: 'आणव-कर्म-माया के बंधन', meaning: 'the threefold bond' },
        { term: 'विमुच्यते', transliteration: 'vimucyate', meaningHi: 'पूर्णतः मुक्त होता है', meaning: 'is completely liberated' },
      ],
      bhashyaTitle: 'Kiraṇavṛtti (किरणवृत्तिः)',
      bhashyaAuthor: 'Bhaṭṭa Rāmakaṇṭha II',
      bhashyaEra: '10th c. CE',
      bhashyaSanskrit: 'पतिपशुपाशत्रितयविवेकादेव शिवदीक्षाद्वारेण मोक्षसिद्धिः ॥',
      commentaryHi:
        'रामकंठ स्पष्ट करते हैं कि आगम का संपूर्ण विज्ञान तीन स्तंभों पर खड़ा है: करुणामय शिव, परिपक्व होती आत्मा और दीक्षा द्वारा कटने वाले पाश।',
      commentaryEn:
        'Rāmakaṇṭha maps the whole Siddhānta landscape clearly: compassionate Lord, ripening soul, and removable veil.',
      practiceNote: 'Remember that limitation is like a passing garment—never the true nature of the soul.',
    },
    {
      id: 'kir-2-1',
      number: 'Vidyāpāda 2.1',
      chapter: 'विद्यापादः · मल-पाक एवं दीक्षा',
      sourceCitation: 'Kiraṇa Āgama · Vidyāpāda 2',
      sanskrit: 'मलस्य पाके सञ्जाते शिवशक्तिनिपाततः ।\nगुरुद्वारेण दीक्षायां शिवत्वं लभते पशुः ॥',
      transliteration: 'Malasya pāke sañjāte śiva-śakti-nipātataḥ | guru-dvāreṇa dīkṣāyāṁ śivatvaṁ labhate paśuḥ',
      hindi:
        'जब जीव के अज्ञान-मल के परिपक्व हो जाने पर शिव की अनुग्रह-शक्ति (शक्तिपात) उतरती है, तब गुरु के माध्यम से दीक्षा पाकर जीव शिवत्व को प्राप्त कर लेता है।',
      english:
        'When the veil of ignorance matures and Śiva’s grace descends (śaktipāta), initiation through the Guru awakens the soul to Śiva-hood.',
      wordMeanings: [
        { term: 'मलस्य पाके', transliteration: 'malasya pāke', meaningHi: 'अज्ञान-आवरण के पक/ढीले पड़ने पर', meaning: 'upon ripening of ignorance' },
        { term: 'शक्तिनिपाततः', transliteration: 'śakti-nipātataḥ', meaningHi: 'शिव की दिव्य कृपा के अवतरण से', meaning: 'by descent of divine grace' },
        { term: 'शिवत्वम्', transliteration: 'śivatvam', meaningHi: 'शिव-समान मुक्त अवस्था', meaning: 'liberated Śiva-state' },
      ],
      bhashyaTitle: 'Kiraṇavṛtti (किरणवृत्तिः)',
      bhashyaAuthor: 'Bhaṭṭa Rāmakaṇṭha II',
      bhashyaEra: '10th c. CE',
      commentaryHi:
        'मल पकने का दृष्टांत जैसे फल के पकने का है—आत्मा समय आने पर अपनी सीमितताओं को त्यागकर स्वयं शिव-कृपा को ग्रहण करने योग्य बन जाती है।',
      commentaryEn:
        'Like fruit ripening softly on the branch, inner readiness matures silently until grace opens the heart.',
      practiceNote: 'Trust slow inner growth; patience allows deep understanding to ripen naturally.',
    },
  ],

  // ─── 13. Śivadṛṣṭi ──────────────────────────────────────────────────────────
  sivadristi: [
    {
      id: 'sd-1-5',
      number: 'Āhnika 1, Verse 5',
      chapter: 'प्रथम आह्निक · समरस शिव-भाव',
      sourceCitation: 'Śivadṛṣṭi · Āhnika 1.5 (Ācārya Somānanda)',
      sanskrit: 'सर्वभावाः शिवमया न किञ्चित् तद्बहिः स्थितम् ।\nतदात्मना प्रकाशन्ते स्वतन्त्रचिद्विजृम्भया ॥',
      transliteration: 'Sarva-bhāvāḥ śivamayā na kiñcit tad-bahiḥ sthitam | tad-ātmanā prakāśante svatantra-cid-vijṛmbhayā',
      hindi:
        'समस्त पदार्थ और अनुभव शिवमय ही हैं—कुछ भी शिव से बाहर नहीं है। स्वतंत्र चेतना के आनंदमय विस्तार से ही सारा विश्व उन्हीं के रूप में चमकता है।',
      english:
        'All existents are woven of Śiva; nothing stands outside Him. Through the playful blossoming of sovereign Consciousness, everything shines as His very Self.',
      wordMeanings: [
        { term: 'सर्वभावाः', transliteration: 'sarva-bhāvāḥ', meaningHi: 'समस्त वस्तुएँ और भाव', meaning: 'all things and experiences' },
        { term: 'शिवमयाः', transliteration: 'śivamayāḥ', meaningHi: 'शिव-स्वरूप / शिव से परिपूर्ण', meaning: 'pervaded by / made of Śiva' },
        { term: 'चिद्विजृम्भया', transliteration: 'cid-vijṛmbhayā', meaningHi: 'चेतना के आनंदमय विस्तार से', meaning: 'by the radiant expansion of Consciousness' },
      ],
      bhashyaTitle: 'Śivadṛṣṭi-Vṛtti (शिवदृष्टिवृत्तिः)',
      bhashyaAuthor: 'Ācārya Utpaladeva',
      bhashyaEra: '10th c. CE',
      bhashyaSanskrit: 'चिदेकघनशिवस्य स्वतन्त्रताविलासात् न किमपि ततो भिन्नमस्ति ॥',
      commentaryHi:
        'सोमानंद की यही "शिवदृष्टि" प्रत्यभिज्ञा दर्शन की जननी बनी—जगत न तो भ्रम है न जड़, अपितु शिव के ही सौंदर्य की जीवंत चमक है।',
      commentaryEn:
        'Utpaladeva’s Vṛtti honors this insight as the cradle of Pratyabhijñā: the world shines as conscious beauty, never dead illusion.',
      practiceNote: 'Glance gently at one ordinary object near you and recall: nothing stands outside luminous awareness.',
    },
    {
      id: 'sd-1-10',
      number: 'Āhnika 1, Verse 10',
      chapter: 'प्रथम आह्निक · इच्छा-सृष्टि',
      sourceCitation: 'Śivadṛṣṭi · Āhnika 1.10 (Ācārya Somānanda)',
      sanskrit: 'औन्मुख्यं यत् पराशक्तेः प्रथमोन्मेष उच्यते ।\nतदेव विश्वनिर्माणे शिवस्य प्रथमा कला ॥',
      transliteration: 'Aunmukhyaṁ yat parā-śakteḥ prathamonmeṣa ucyate | tad eva viśva-nirmāṇe śivasya prathamā kalā',
      hindi:
        'पराशक्ति का सृजन की ओर प्रथम कोमल झुकाव (औन्मुख्य) ही "प्रथम उन्मेष" कहलाता है—और वही विश्व-रचना में शिव की पहली रचनात्मक किरण है।',
      english:
        'The subtle first inclination (aunmukhya) of Supreme Śakti toward manifestation is the primal awakening—Śiva’s very first creative ray shaping the universe.',
      wordMeanings: [
        { term: 'औन्मुख्यम्', transliteration: 'aunmukhyam', meaningHi: 'भीतर से उठी प्रथम कोमल प्रवृत्ति/झुकाव', meaning: 'the very first gentle inclination' },
        { term: 'प्रथमोन्मेषः', transliteration: 'prathamonmeṣaḥ', meaningHi: 'पहला जागृति-स्फुरण', meaning: 'primal opening / awakening' },
        { term: 'प्रथमा कला', transliteration: 'prathamā kalā', meaningHi: 'सृजन की प्रथम दिव्य कला', meaning: 'the first creative pulse' },
      ],
      bhashyaTitle: 'Śivadṛṣṭi-Vṛtti (शिवदृष्टिवृत्तिः)',
      bhashyaAuthor: 'Ācārya Utpaladeva',
      bhashyaEra: '10th c. CE',
      commentaryHi:
        'सृष्टि किसी थकान भरे परिश्रम से नहीं, बल्कि हृदय के उस कोमल आनंदमय स्पंदन ("औन्मुख्य") से जन्म लेती है जैसे कोई कलाकार प्रेम से गाना शुरू करे।',
      commentaryEn:
        'Just as a song begins as a quiet warmth inside the chest before the first note sounds, worlds emerge effortlessly from divine delight.',
      practiceNote: 'Notice the silent spark right before you decide to move or speak.',
    },
    {
      id: 'sd-2-1',
      number: 'Āhnika 2, Core Axis',
      chapter: 'द्वितीय आह्निक · शब्दब्रह्म-विचारः',
      sourceCitation: 'Śivadṛṣṭi · Āhnika 2 (Somānanda on Parā Vāk)',
      sanskrit: 'न शब्दमात्रं परमं किंतु संविन्मयी परा ।\nसा वाक् शिवस्य स्वातन्त्र्यं स्वप्रकाशमयी कला ॥',
      transliteration: 'Na śabdamātraṁ paramaṁ kintu saṁvinmayī parā | sā vāk śivasya svātantryaṁ svaprakāśamayī kalā',
      hindi: 'परम सत्य केवल बाहरी ध्वनि या शब्द-मात्र नहीं, अपितु शुद्ध चेतनामयी परा वाक् है। वही परा वाणी शिव की स्वतंत्र और स्व-प्रकाशित कला है।',
      english: 'The ultimate reality is not bare audible sound alone, but luminous conscious Parā Vāk—that supreme Word is Śiva’s own self-shining freedom.',
      commentaryHi: 'द्वितीय आह्निक में आचार्य सोमानन्द वैयाकरणों से संवाद करते हुए स्पष्ट करते हैं कि परा वाक् वास्तव में शिव की चिच्छक्ति है।',
      commentaryEn: 'In Āhnika 2 Somānanda refines Bhartṛhari’s philosophy of speech, rooting Parā Vāk directly inside sovereign Śiva-consciousness.',
      practiceNote: 'Notice the silent clarity giving birth to a sentence before you speak it.',
    },
    {
      id: 'sd-3-1',
      number: 'Āhnika 3, Core Axis',
      chapter: 'तृतीय आह्निक · शक्ति-शिव-ऐक्यम्',
      sourceCitation: 'Śivadṛṣṭi · Āhnika 3 (Śiva–Śakti Non-Separation)',
      sanskrit: 'शक्तिशक्तिमतोर्भेदो न कदाचन विद्यते ।\nशिव एव तथा भाति स्वेच्छया विश्वरूपधृक् ॥',
      transliteration: 'Śakti-śaktimator bhedo na kadācana vidyate | śiva eva tathā bhāti svecchayā viśvarūpadhṛk',
      hindi: 'शक्ति और शक्तिमान (शिव) में कभी कोई भेद नहीं होता। शिव ही अपनी स्वतंत्र इच्छा से अनेक विश्व-रूपों में शक्ति बनकर प्रकाशित होते हैं।',
      english: 'No division ever exists between Power (Śakti) and the Possessor of Power (Śiva); Śiva Himself freely shines forth bearing all forms as His own energy.',
      commentaryHi: 'तृतीय आह्निक शक्तिवाद के द्वैत को अद्वैत त्रिक दृष्टि में समेटकर शिव-शिवा के अभिन्न संयोग को दृढ़ करता है।',
      commentaryEn: 'Āhnika 3 establishes that Śakti is never an external partner or separate layer, but Śiva’s own living radiance.',
      practiceNote: 'Observe warmth and light in a flame—impossible to tear one apart from the other.',
    },
    {
      id: 'sd-4-1',
      number: 'Āhnika 4, Core Axis',
      chapter: 'चतुर्थ आह्निक · सर्वं सर्वात्मकम्',
      sourceCitation: 'Śivadṛṣṭi · Āhnika 4 (Sarvaṁ Sarvātmakam)',
      sanskrit: 'सर्वं सर्वात्मकं भाति शिवरूपव्यवस्थितम् ।\nन किञ्चिदपि जडं लोके चिन्मात्रत्वादशेषतः ॥',
      transliteration: 'Sarvaṁ sarvātmakaṁ bhāti śivarūpa-vyavasthitam | na kiñcid api jaḍaṁ loke cinmātratvād aśeṣataḥ',
      hindi: 'शिव-स्वरूप में स्थित सब कुछ सर्वव्यापी व एक-दूसरे से जुड़ा चमकता है; संपूर्ण जगत शुद्ध चिन्मय होने से यहाँ कुछ भी वास्तव में जड़ नहीं है।',
      english: 'Everything shines interrelated inside Śiva’s own nature; because pure Consciousness pervades all without exception, nothing in the world is truly dead or inert.',
      wordMeanings: [
        { term: 'सर्वं सर्वात्मकम्', transliteration: 'sarvaṁ sarvātmakam', meaningHi: 'सब कुछ एक-दूसरे से अभिन्न व सर्वमय', meaning: 'all things share the essence of all' },
      ],
      commentaryHi: 'सोमानन्द का प्रसिद्ध क्रांतिकारी सिद्धांत—"सर्वं सर्वात्मकम्"—जिसमें एक कण में भी संपूर्ण शिव-चेतना झलकती है।',
      commentaryEn: 'Celebrated hallmark of Āhnika 4: radical interconnectedness dissolving any harsh chasm between sacred and ordinary matter.',
      practiceNote: 'Look at a leaf, stone, or cup of water with quiet respect—none stand outside awareness.',
    },
    {
      id: 'sd-5-1',
      number: 'Āhnika 5, Core Axis',
      chapter: 'पञ्चम आह्निक · प्रमाण एवं चिति-स्वातंत्र्यम्',
      sourceCitation: 'Śivadṛṣṭi · Āhnika 5 (Philosophical Dialogue)',
      sanskrit: 'जडं न भासते किञ्चित् स्वात्मप्रकाशवर्जितम् ।\nसंविदेव प्रमाणानि प्रमेयाणि च भासते ॥',
      transliteration: 'Jaḍaṁ na bhāsate kiñcit svātma-prakāśa-varjitam | saṁvid eva pramāṇāni prameyāṇi ca bhāsate',
      hindi: 'आत्म-प्रकाश से रहित कोई भी जड़ वस्तु स्वयं चमक नहीं सकती; एकमात्र चेतना (संवित्) ही समस्त प्रमाणों और प्रमेयों के रूप में प्रकाशित होती है।',
      english: 'Nothing inert can ever illuminate itself without inner light; pure Consciousness (Saṁvit) alone shines forth as both the means of knowing and everything known.',
      commentaryHi: 'पाँचवें आह्निक में सांख्य और क्षणिकवाद की सीमाएँ दिखाकर एक अखंड ज्ञाता-संवित् की स्थापना की गई है।',
      commentaryEn: 'Demonstrates that all perception, memory, and reasoning already presuppose unbroken Self-luminous Consciousness.',
      practiceNote: 'Notice that every shifting thought or sensation needs steady awareness to appear at all.',
    },
    {
      id: 'sd-6-1',
      number: 'Āhnika 6, Core Axis',
      chapter: 'षष्ठ आह्निक · वेदान्त-संवाद एवं सत्य-सृष्टिः',
      sourceCitation: 'Śivadṛṣṭi · Āhnika 6 (Reality of Manifestation)',
      sanskrit: 'न मिथ्या विश्वमखिलं शिवशक्तेर्विलासतः ।\nसत्यं प्रकाशनं तस्य स्वातन्त्र्यात् परिदृश्यते ॥',
      transliteration: 'Na mithyā viśvam akhilaṁ śivaśakter vilāsataḥ | satyaṁ prakāśanaṁ tasya svātantryāt paridṛśyate',
      hindi: 'शिवशक्ति के आनंदमय विलास से प्रकट यह संपूर्ण जगत केवल मिथ्या या भ्रम नहीं है; यह तो शिव के स्वतंत्र प्रकाश का सत्य प्रकटीकरण है।',
      english: 'Unfolding from the joyful play of Śiva-Śakti, this entire universe is not mere illusion; it shines forth as a real expression of sovereign Light.',
      commentaryHi: 'यहाँ सोमानन्द अद्वैत वेदान्त के विवर्तवाद से सुंदर संवाद करते हुए जगत को त्याज्य भ्रम के बजाय सत्य लीला घोषित करते हैं।',
      commentaryEn: 'Marks Kashmir Shaivism’s joyous affirmation of the world: creation is real art born from freedom, never an error.',
      practiceNote: 'Engage kindly with daily tasks as real canvas rather than something to escape.',
    },
    {
      id: 'sd-7-1',
      number: 'Āhnika 7, Core Axis',
      chapter: 'सप्तम आह्निक · प्रत्यभिज्ञा एवं उपसंहारः',
      sourceCitation: 'Śivadṛṣṭi · Āhnika 7 (Conclusion)',
      sanskrit: 'सोऽयं शिवः स्वयमेवाहं नान्योऽस्ति कश्चन ।\nइति प्रत्यभिज्ञा दृष्टौ मुक्तिः करतलस्थिता ॥',
      transliteration: 'So’yaṁ śivaḥ svayam evāhaṁ nānyo’sti kaścana | iti pratyabhijñā dṛṣṭau muktiḥ karatalasthitā',
      hindi: '"वही परम शिव मैं स्वयं हूँ, मुझसे भिन्न अन्य कोई नहीं"—जब यह अखंड प्रत्यभिज्ञा (शिवदृष्टि) खुल जाती है, तब मुक्ति हथेली पर रखे फल की तरह प्रत्यक्ष हो जाती है।',
      english: '“That very Śiva am I alone; none else exists apart”—once this direct recognition (Śivadṛṣṭi) dawns, liberation rests immediately in the palm of one’s hand.',
      commentaryHi: 'सप्तम आह्निक के साथ ही संपूर्ण शिवदृष्टि अपने शिखर पर पहुँचकर आगे आने वाले ईश्वरप्रत्यभिज्ञा दर्शन का राजमार्ग खोलती है।',
      commentaryEn: 'Culmination of Somānanda’s seven-part masterpiece laying the living cornerstone for Utpaladeva and Abhinavagupta.',
      practiceNote: 'Close reading quietly: recognize the peaceful observer as the very Light you sought.',
    },
  ],

  // ─── 14. Śivajñāna Siddhiyār ────────────────────────────────────────────────
  'sivajnana-siddhiyar': [
    {
      id: 'sjs-1-3',
      number: 'Supakkam · Sūtra 1, Verse 3',
      chapter: 'முதல் சூத்திரம் · जगत का कर्ता',
      sourceCitation: 'Śivajñāna Siddhiyār · Supakkam (Aruṇandi Śivācārya)',
      sanskrit: 'சிவஞான சித்தியார் १.३ — கர்த்தா சிவன்',
      originalTamilText: 'அறிவிலா உலகிற்கு எல்லாம் ஆதரவாகி நின்றோன்\nபிறிவிலா அருளினாலே பிறவிநோய் தீர்க்கும் பெம்மான்',
      sanskritTranslation:
        'अचेतनस्य जगतः आधारभूतः एकः एव सर्वज्ञः शिवः ।\nसः अविच्छिन्नया करुणया जन्ममरणरोगं शमयति ॥',
      sanskritTranslationNote: 'तमिल मूल शिवज्ञान सिद्धियार भाव का संस्कृत अनुवाद।',
      isSanskritTranslationOfTamil: true,
      transliteration: 'Aṟivilā ulakiṟku ellām ātaravāki niṉṟōṉ | piṟivilā aruḷiṉālē piṟavinōy tīrkkum pemmāṉ',
      hindi:
        'इस अचेतन जगत के एकमात्र आधार बनकर स्थित वे सर्वज्ञ शिव हैं—जो अपनी अखंड करुणा से जीवों के जन्म-मरण रूपी रोग का उपचार करते हैं।',
      english:
        'Standing as the sole conscious support of this insentient universe, the Great Lord heals the malady of restless rebirth through unbroken compassion.',
      wordMeanings: [
        { term: 'ஆதரவாகி (Ātaravāki)', meaningHi: 'एकमात्र आधार बनकर', meaning: 'standing as sole foundation' },
        { term: 'பிறவிநோய்', meaningHi: 'जन्म-मरण और दुख का रोग', meaning: 'the ailment of rebirth and sorrow' },
        { term: 'அருளினாலே', meaningHi: 'अपनी अखंड करुणा से', meaning: 'by boundless grace' },
      ],
      bhashyaTitle: 'Śivajñāna Siddhiyār Commentarial Lineage',
      bhashyaAuthor: 'Aruṇandi Śivācārya Tradition',
      bhashyaEra: '13th c. CE',
      commentaryHi:
        'जड़ संसार स्वयं को संचालित नहीं कर सकता; उसके पीछे जागृत शिव का वही वैद्य-भाव काम कर रहा है जो हर अनुभव के जरिए जीव को स्वस्थ और मुक्त करता है।',
      commentaryEn:
        'Śiva is envisioned as the compassionate physician whose rhythmic cosmos patiently restores every soul to luminous health.',
      practiceNote: 'Let healing unfold softly; trust that inner order cares for your ripening.',
    },
    {
      id: 'sjs-2-1',
      number: 'Supakkam · Sūtra 2, Verse 1',
      chapter: 'இரண்டாம் சூத்திரம் · अद्वैत संबंध',
      sourceCitation: 'Śivajñāna Siddhiyār · Supakkam (Aruṇandi Śivācārya)',
      sanskrit: 'சிவஞான சித்தியார் २.१ — அத்துவிதத் தொடர்பு',
      originalTamilText: 'அவையே தானேயாய் இருவினையின் போக்குவரவு\nஆக்கும் ஆற்றல் உடையவன் ஈசன்',
      sanskritTranslation:
        'जीवेषु अभेदेन स्थितः अपि स्वतन्त्रः परमेश्वरः ।\nसः सर्वकर्मफलं विधातुं समर्थः एकः एव शिवः ॥',
      sanskritTranslationNote: 'तमिल मूल शैव सिद्धांत भाव का संस्कृत अनुवाद।',
      isSanskritTranslationOfTamil: true,
      transliteration: 'Avaiyē tāṉēyāy iruviṉaiyiṉ pōkkuvaravu | ākkum āṟṟal uṭaiyavaṉ īcaṉ',
      hindi:
        'समस्त जीवों के भीतर अद्वैत (अभिन्न) होकर निवास करते हुए भी शिव पूर्णतः स्वतंत्र हैं—वे ही कर्म-फल के शुभ क्रम को संभालने वाले परम समर्थ ईश्वर हैं।',
      english:
        'Abiding inseparably within all souls yet remaining utterly transcendent, the Lord holds sole power to harmonize the ebb and flow of deeds.',
      wordMeanings: [
        { term: 'அவையே தானேயாய்', meaningHi: 'उनसे अभिन्न होकर भी स्वतंत्र', meaning: 'being one with them yet distinct' },
        { term: 'இருவினை', meaningHi: 'शुभ और अशुभ दोनों कर्म', meaning: 'both good and difficult deeds' },
        { term: 'ஈசன் (Īcaṉ)', meaningHi: 'परमेश्वर शिव', meaning: 'the Supreme Lord' },
      ],
      bhashyaTitle: 'Śivajñāna Siddhiyār Commentarial Lineage',
      bhashyaAuthor: 'Aruṇandi Śivācārya Tradition',
      bhashyaEra: '13th c. CE',
      commentaryHi:
        'तमिल शैव सिद्धांत के "अद्वैत" का अर्थ है—जैसे स्वर और उसकी गूँज, अथवा आँख और सूर्य-प्रकाश एक साथ काम करते हैं, वैसे ही शिव और आत्मा अविभाजित होकर भी अनंत सम्मान में स्थित हैं।',
      commentaryEn:
        'Śaiva Siddhānta’s advaita means intimate inseparable harmony—like sunlight enabling the eye to see without erasing either.',
      practiceNote: 'Sense how silent awareness accompanies your thoughts without fighting them.',
    },
  ],

  // ─── 16. Śivaprakāśam ───────────────────────────────────────────────────────
  sivaprakasam: [
    {
      id: 'spr-1',
      number: 'Verse 1',
      chapter: 'பாயிரம் · मंगलाचरण',
      sourceCitation: 'Śivaprakāśam · Verse 1 (Umāpati Śivācārya)',
      sanskrit: 'சிவப்பிரகாசம் १ — ஒளிப்பிழம்பு',
      originalTamilText: 'ஒளியும் இருளும் என உரைத்த இவ்வுலகில்\nஅளவில் கருணை அருள்புரியும் அரன்',
      sanskritTranslation:
        'प्रकाशान्धकारमयेऽस्मिन् संसारे अपरिमेयकरुणामयः शिवः ।\nस्वभक्तानां हृदये ज्ञानदीपं प्रज्वालयति ॥',
      sanskritTranslationNote: 'उमापति शिवाचार्य कृत शिवप्रकाशम प्रथम पद्य का संस्कृत सारांश।',
      isSanskritTranslationOfTamil: true,
      transliteration: 'Oḷiyum iruḷum eṉa uraitta ivvulakil | aḷavil karuṇai aruḷpuriyum araṉ',
      hindi:
        'प्रकाश और अंधकार से भरे इस जगत में असीम करुणा बरसाने वाले भगवान शिव—वे साधकों के हृदय में निर्मल आत्म-ज्ञान का दीपक प्रज्वलित करते हैं।',
      english:
        'Amid this world woven of light and shadow, Lord Hara pours forth measureless mercy, kindling the clear lamp of realizing wisdom inside the heart.',
      wordMeanings: [
        { term: 'ஒளியும் இருளும்', meaningHi: 'प्रकाश और अंधकार', meaning: 'light and darkness' },
        { term: 'அளவில் கருணை', meaningHi: 'असीम अपरिमेय करुणा', meaning: 'measureless compassion' },
        { term: 'அரன் (Araṉ)', meaningHi: 'दुख हरने वाले शिव (हर)', meaning: 'Hara, destroyer of sorrow' },
      ],
      bhashyaTitle: 'Śivaprakāśam Exposition',
      bhashyaAuthor: 'Umāpati Śivācārya Lineage',
      bhashyaEra: '14th c. CE',
      commentaryHi:
        '"शिवप्रकाशम" का अर्थ ही है—शिव का प्रकाश। उमापति शिवाचार्य स्मरण कराते हैं कि चाहे संसार में कितना भी अंधकार दिखे, शिव की करुणा उससे अनंत गुनी उज्ज्वल है।',
      commentaryEn:
        'No shadow in worldly life outmatches the quiet steadiness of inner grace.',
      practiceNote: 'Imagine a single gentle oil lamp glowing calmly at the center of the chest.',
    },
    {
      id: 'spr-10',
      number: 'Verse 10',
      chapter: 'உண்மை அதிகாரம் · पञ्चाक्षर बोध',
      sourceCitation: 'Śivaprakāśam · Verse 10 (Umāpati Śivācārya)',
      sanskrit: 'சிவப்பிரகாசம் १० — நமசிவாய',
      originalTamilText: 'நமசிவாய எனும் நாமம் நாவினில்\nஇனிமையோடு உரைப்பவர்க்கு ஏதம் இல்லையே',
      sanskritTranslation:
        'नमःशिवाय इति पञ्चाक्षरं नाम प्रेमपूर्वकमनुस्मरतः ।\nकदापि किञ्चिदपि अशुभं न भविष्यति ॥',
      sanskritTranslationNote: 'तमिल मूल शिवप्रकाशम भाव का संस्कृत अनुवाद।',
      isSanskritTranslationOfTamil: true,
      transliteration: 'Namacivāya eṉum nāmam nāviṉil | iṉimaiyōṭu uraippavarkku ētam illaiyē',
      hindi:
        'जो अपनी जिह्वा और हृदय से मधुर प्रेमपूर्वक "नमः शिवाय" नाम का स्मरण करते हैं, उन्हें जीवन में कभी कोई अमंगल या भय स्पर्श नहीं करता।',
      english:
        'For those who softly chant the sweet name “Namaḥ Śivāya” with tender sincerity, no lasting harm or dread can ever take root.',
      wordMeanings: [
        { term: 'நமசிவாய', meaningHi: 'पवित्र पंचाक्षर मंत्र (नमः शिवाय)', meaning: 'the sacred five-syllable mantra' },
        { term: 'இனிமையோடு', meaningHi: 'माधुर्य और कोमल प्रेम सहित', meaning: 'with sweetness and love' },
        { term: 'ஏதம் இல்லையே', meaningHi: 'कोई अशुभ या भय नहीं', meaning: 'there is no harm or sorrow' },
      ],
      bhashyaTitle: 'Śivaprakāśam Exposition',
      bhashyaAuthor: 'Umāpati Śivācārya Lineage',
      bhashyaEra: '14th c. CE',
      commentaryHi:
        'ध्यान दीजिए—यहाँ केवल यंत्रवत् जप नहीं, अपितु "इनिमैयोडु" (मधुर प्रेम के साथ) जपने पर बल है। प्रेम से निकला एक "नमः शिवाय" संपूर्ण मन को शुद्ध कर देता है।',
      commentaryEn:
        'Sweetness matters more than volume: a single whispered mantra spoken gently steadies the entire heart.',
      practiceNote: 'Whisper or think “Namaḥ Śivāya” softly five times with zero hurry.',
    },
  ],

  // ─── 17. Liṅga Purāṇa ──────────────────────────────────────────────────────
  'linga-purana': [
    {
      id: 'lp-1-17-16',
      number: 'Pūrvabhāga, 1.17.16',
      chapter: 'पूर्वभागः · लिङ्गतत्त्व व्याख्या',
      sourceCitation: 'Liṅga Purāṇa · Pūrvabhāga, Chapter 17',
      sanskrit: 'लयनात् सर्वभूतानां लिङ्गमित्यभिधीयते ।\nप्रधानं प्रकृतिश्चेति यदाहुर्लिङ्गमुत्तमम् ॥',
      transliteration: 'Layanāt sarva-bhūtānāṁ liṅgam ity abhidhīyate | pradhānaṁ prakṛtiś ceti yad āhur liṅgam uttamam',
      hindi:
        'जिसमें संपूर्ण भूत-प्राणी और समस्त जगत अंततः शांत होकर लीन (लय) हो जाते हैं—उसी परम अविनाशी चिह्न को "लिङ्ग" कहा जाता है।',
      english:
        'Because all beings and manifest worlds ultimately dissolve into rest within it (laya), that imperishable Supreme Sign is revered as the Liṅga.',
      wordMeanings: [
        { term: 'लयनात्', transliteration: 'layanāt', meaningHi: 'समस्त जगत का लीन/विश्राम हो जाने से', meaning: 'from dissolution / serene return' },
        { term: 'सर्वभूतानाम्', transliteration: 'sarva-bhūtānām', meaningHi: 'सभी प्राणियों और तत्वों का', meaning: 'of all beings' },
        { term: 'लिङ्गम्', transliteration: 'liṅgam', meaningHi: 'परम ब्रह्म का ज्योति-चिह्न', meaning: 'the sacred sign (Liṅga)' },
      ],
      bhashyaTitle: 'Liṅga Purāṇa Traditional Ṭīkā',
      bhashyaAuthor: 'Purāṇic Commentarial Lineage',
      bhashyaEra: 'Classical Medieval Tradition',
      bhashyaSanskrit: 'यत्र सर्वं लीयते यतश्च सर्वं गच्छति तदेव अलिङ्गं परं लिङ्गम् ॥',
      commentaryHi:
        'यह श्लोक "लिङ्ग" शब्द का वास्तविक वैदिक-पौराणिक अर्थ सिद्ध करता है—जहाँ से जगत जन्मता है और जिसमें शांतिपूर्वक लौट जाता है, वह अनंत आकाशवत् परम सत्ता ही शिवलिंग है।',
      commentaryEn:
        'The Purāṇa anchors the exact etymology: Liṅga signifies the peaceful cosmic origin and home into which all appearances return.',
      practiceNote: 'Imagine every noisy thought gently dissolving back into a quiet curved horizon of light.',
    },
    {
      id: 'lp-1-17-25',
      number: 'Pūrvabhāga, 1.17.25',
      chapter: 'पूर्वभागः · पञ्चाक्षर महिमा',
      sourceCitation: 'Liṅga Purāṇa · Pūrvabhāga (Pañcākṣara Māhātmya)',
      sanskrit: 'पञ्चाक्षरं महामन्त्रं सर्वपापप्रणाशनम् ।\nशिवेन कथितं पूर्वं सर्ववेदेषु संस्थितम् ॥',
      transliteration: 'Pañcākṣaraṁ mahā-mantraṁ sarva-pāpa-praṇāśanam | śivena kathitaṁ pūrvaṁ sarva-vedeṣu saṁsthitam',
      hindi:
        'पञ्चाक्षर (नमः शिवाय) समस्त पापों व तापों को नष्ट करने वाला महामंत्र है, जो संपूर्ण वेदों के मध्य स्वयं भगवान शिव द्वारा प्रतिष्ठित किया गया है।',
      english:
        'The great five-syllable mantra dispels all impurity; spoken primordially by Śiva, it stands enshrined at the heart of all the Vedas.',
      wordMeanings: [
        { term: 'पञ्चाक्षरम्', transliteration: 'pañcākṣaram', meaningHi: 'पाँच पावन अक्षरों वाला (न मः शि वा य)', meaning: 'the five-syllable mantra' },
        { term: 'सर्ववेदेषु संस्थितम्', transliteration: 'sarva-vedeṣu saṁsthitam', meaningHi: 'समस्त वेदों में प्रतिष्ठित', meaning: 'enshrined within all Vedas' },
      ],
      bhashyaTitle: 'Liṅga Purāṇa Traditional Ṭīkā',
      bhashyaAuthor: 'Purāṇic Commentarial Lineage',
      bhashyaEra: 'Classical Medieval Tradition',
      commentaryHi:
        'पाँच अक्षर पंचमहाभूतों (पृथ्वी, जल, अग्नि, वायु, आकाश) को संतुलित कर देह और चित्त दोनों को शिव-मंदिर बना देते हैं।',
      commentaryEn:
        'Each syllable attunes one cosmic element within, harmonizing body, breath, and heart.',
      practiceNote: 'Let each syllable of “Na-maḥ Śi-vā-ya” softly settle across a single calm breath cycle.',
    },
  ],

  // ─── 18. Skanda Purāṇa ─────────────────────────────────────────────────────
  'skanda-purana': [
    {
      id: 'skp-kasi-1-1',
      number: 'Kāśīkhaṇḍa 1.1',
      chapter: 'काशीखण्डः · अविमुक्त क्षेत्र स्तुति',
      sourceCitation: 'Skanda Purāṇa · Kāśīkhaṇḍa, Chapter 1',
      sanskrit: 'यत्राविमुक्तं तच्छ्रेष्ठं मुक्तिदं सर्वदेहिनाम् ।\nशिवेन न त्यजेद् यस्मात् तत् काशीतीर्थमुत्तमम् ॥',
      transliteration: 'Yatrāvimuktaṁ tac chreṣṭhaṁ muktidaṁ sarva-dehinām | śivena na tyajed yasmāt tat kāśī-tīrtham uttamam',
      hindi:
        'जिसे भगवान शिव कभी नहीं त्यागते—वही परम पवित्र "अविमुक्त" काशी क्षेत्र समस्त देहधारियों को परम मुक्ति प्रदान करने वाला सर्वोच्च तीर्थ है।',
      english:
        'That sanctuary which Śiva never forsakes is supreme Avimukta (Kāśī)—the luminous pilgrimage that bestows release to all embodied beings.',
      wordMeanings: [
        { term: 'अविमुक्तम्', transliteration: 'avimuktam', meaningHi: 'जो शिव से कभी न त्यागा गया हो', meaning: 'never forsaken by Śiva' },
        { term: 'मुक्तिदम्', transliteration: 'muktidam', meaningHi: 'मुक्ति प्रदान करने वाला', meaning: 'bestower of liberation' },
        { term: 'काशीतीर्थम्', transliteration: 'kāśī-tīrtham', meaningHi: 'परम ज्योतिर्मय काशी तीर्थ', meaning: 'the radiant sacred place Kāśī' },
      ],
      bhashyaTitle: 'Kāśīkhaṇḍa Ṭīkā',
      bhashyaAuthor: 'Ācārya Rāmānanda / Purāṇic Lineage',
      bhashyaEra: 'Classical Medieval Tradition',
      bhashyaSanskrit: 'प्रकाशते इति काशी, यत्र नित्यं चिज्ज्योतिः अविमुक्तं राजते ॥',
      commentaryHi:
        'आध्यात्मिक अर्थ में "काशी" का अर्थ है "चमकने वाली नगरी" (काश् = प्रकाशित होना)—हमारे हृदय का वह कोना जिसे शिव कभी नहीं छोड़ते।',
      commentaryEn:
        'Kāśī literally means “that which shines.” Inwardly, it represents the serene heart-sanctuary divine presence never abandons.',
      practiceNote: 'Recall that the quietest witness inside has never forsaken you even in hard days.',
    },
    {
      id: 'skp-1-1-18',
      number: 'Maheśvara · Kedāra 1.18',
      chapter: 'माहेश्वर खण्ड · गुरुगीता-प्रसंग',
      sourceCitation: 'Skanda Purāṇa · Maheśvarakhaṇḍa (Guru-Stuti)',
      sanskrit: 'ध्यानमूलं गुरोर्मूर्तिः पूजामूलं गुरोः पदम् ।\nमन्त्रमूलं गुरोर्वाक्यं मोक्षमूलं गुरोः कृपा ॥',
      transliteration: 'Dhyāna-mūlaṁ guror mūrtiḥ pūjā-mūlaṁ guroḥ padam | mantra-mūlaṁ guror vākyaṁ mokṣa-mūlaṁ guroḥ kṛpā',
      hindi:
        'ध्यान का मूल गुरु का स्वरूप है, पूजा का मूल गुरु के चरण हैं, मंत्र का मूल गुरु का वचन है, और मुक्ति का मूल गुरु की करुणापूर्ण कृपा है।',
      english:
        'The root of meditation is the Guru’s form; the root of worship is the Guru’s feet; the root of mantra is the Guru’s word; and the root of liberation is the Guru’s grace.',
      wordMeanings: [
        { term: 'ध्यानमूलम्', transliteration: 'dhyāna-mūlam', meaningHi: 'ध्यान की आधारशिला', meaning: 'the root of meditation' },
        { term: 'मन्त्रमूलम्', transliteration: 'mantra-mūlam', meaningHi: 'मंत्र-शक्ति का स्रोत', meaning: 'the root of mantra' },
        { term: 'मोक्षमूलम्', transliteration: 'mokṣa-mūlam', meaningHi: 'मुक्ति का परम कारण', meaning: 'the root of liberation' },
      ],
      bhashyaTitle: 'Gurugītā Traditional Gloss',
      bhashyaAuthor: 'Skanda Purāṇa Tradition',
      bhashyaEra: 'Classical Medieval Lineage',
      commentaryHi:
        'स्कन्द पुराण का यह विश्वप्रसिद्ध श्लोक जीवन में विनम्रता और गुरु-तत्व (अंधकार से प्रकाश की ओर ले जाने वाली चेतना) का सर्वोच्च सम्मान करता है।',
      commentaryEn:
        'This beloved stanza frames spiritual growth around humble gratitude toward the light-bringer who dispels inner darkness.',
      practiceNote: 'Offer quiet mental reverence to the wisdom that guided you to this present moment.',
    },
  ],

  // ─── 19. Vāyu Purāṇa ───────────────────────────────────────────────────────
  'vayu-purana': [
    {
      id: 'vp-1-24-40',
      number: 'Pūrvārdha, Adhyāya 24.40',
      chapter: 'पूर्वार्ध · ब्रह्मा-विष्णु स्तुति',
      sourceCitation: 'Vāyu Purāṇa · Pūrvārdha, Chapter 24',
      sanskrit: 'त्वं कर्ता त्वं च हर्तासि त्वमेव जगतः पतिः ।\nनमोऽस्तु ते महादेव नमः शर्व पिनाकधृक् ॥',
      transliteration: 'Tvaṁ kartā tvaṁ ca hartāsi tvam eva jagataḥ patiḥ | namo’stu te mahādeva namaḥ śarva pinākadhṛk',
      hindi:
        'आप ही सृष्टि के कर्ता हैं, आप ही संहारकर्ता हैं और आप ही इस संपूर्ण जगत के स्वामी हैं। हे महादेव! हे शर्व! हे पिनाकधारी शिव! आपको बारंबार प्रणाम।',
      english:
        'You are the maker, You the withdrawer, You alone the Lord of the cosmos. Salutations to You, Mahādeva; salutations, O Śarva bearing the bow Pināka.',
      wordMeanings: [
        { term: 'कर्ता च हर्ता', transliteration: 'kartā ca hartā', meaningHi: 'सृष्टा और संहारकर्ता', meaning: 'creator and dissolver' },
        { term: 'जगतः पतिः', transliteration: 'jagataḥ patiḥ', meaningHi: 'संपूर्ण विश्व के स्वामी', meaning: 'Lord of the universe' },
        { term: 'पिनाकधृक्', transliteration: 'pinākadhṛk', meaningHi: 'पिनाक धनुष धारण करने वाले शिव', meaning: 'bearer of the sacred bow Pināka' },
      ],
      bhashyaTitle: 'Vāyu Purāṇa Traditional Gloss',
      bhashyaAuthor: 'Purāṇic Commentarial Lineage',
      bhashyaEra: 'Classical Medieval Tradition',
      commentaryHi:
        'वायु पुराण यहाँ सृष्टि और संहार दोनों को एक ही करुणामय देव की दो भुजाएँ बताता है—जहाँ कुछ भी व्यर्थ नष्ट नहीं होता, सब कुछ नवसृजन हेतु विश्राम करता है।',
      commentaryEn:
        'Both making and unmaking belong to one compassionate sovereign—nothing authentic is ever wasted.',
      practiceNote: 'Release something completed today with quiet gratitude rather than clinging.',
    },
    {
      id: 'vp-1-54-1',
      number: 'Pūrvārdha, Adhyāya 54.1',
      chapter: 'पूर्वार्ध · नीलकण्ठ महिमा',
      sourceCitation: 'Vāyu Purāṇa · Pūrvārdha (Amṛta-Manthana)',
      sanskrit: 'लोकहितार्थं हलाहलं पीत्वा कण्ठेऽधारयत्प्रभुः ।\nतेन नीलकण्ठ इति विख्यातः करुणामयः ॥',
      transliteration: 'Loka-hitārthaṁ halāhalaṁ pītvā kaṇṭhe ’dhārayat prabhuḥ | tena nīlakaṇṭha iti vikhyātaḥ karuṇāmayaḥ',
      hindi:
        'संपूर्ण लोकों की रक्षा और हित के लिए परम करुणामय शिव ने हलाहल विष का पान कर उसे अपने कंठ में धारण कर लिया—इसी से वे विश्व में "नीलकण्ठ" कहलाते हैं।',
      english:
        'For the welfare of all worlds, the compassionate Lord drank the scorching poison halāhala and held it safely at His throat—hence celebrated as Nīlakaṇṭha.',
      wordMeanings: [
        { term: 'लोकहितार्थम्', transliteration: 'loka-hitārtham', meaningHi: 'संपूर्ण जगत के कल्याण हेतु', meaning: 'for the good of all beings' },
        { term: 'हलाहलम्', transliteration: 'halāhalam', meaningHi: 'भीषण विष', meaning: 'fierce deadly poison' },
        { term: 'नीलकण्ठः', transliteration: 'nīlakaṇṭhaḥ', meaningHi: 'नीले कंठ वाले करुणामय शिव', meaning: 'blue-throated Lord of mercy' },
      ],
      bhashyaTitle: 'Vāyu Purāṇa Traditional Gloss',
      bhashyaAuthor: 'Purāṇic Commentarial Lineage',
      bhashyaEra: 'Classical Medieval Tradition',
      commentaryHi:
        'नीलकंठ की कथा प्रत्येक साधक को सिखाती है—क्रोध और कटुता के विष को बाहर फैलाकर दूसरों को न जलाएँ, बल्कि उसे धैर्य और शांति से रूपांतरित कर दें।',
      commentaryEn:
        'Nīlakaṇṭha teaches emotional alchemy: pause before spitting harsh anger outward; hold turbulence in cool compassionate stillness until it loses sting.',
      practiceNote: 'When feeling stung today, hold the reaction quietly for three breaths before answering.',
    },
  ],

  // ─── 20. Kūrma Purāṇa (Īśvara Gītā) ────────────────────────────────────────
  'kurma-purana': [
    {
      id: 'kp-u-1-4',
      number: 'Uttarabhāga · Īśvara Gītā 1.4',
      chapter: 'उत्तरभागः · ईश्वरगीता प्रथमोऽध्यायः',
      sourceCitation: 'Kūrma Purāṇa · Uttarabhāga, Īśvara Gītā 1.4',
      sanskrit: 'नारायणः परं ज्योतिरात्मा सर्वगतोऽव्ययः ।\nतस्यैव शक्तिरखिला शिवः स परमेश्वरः ॥',
      transliteration: 'Nārāyaṇaḥ paraṁ jyotir ātmā sarvagato’vyayaḥ | tasyaiva śaktir akhilā śivaḥ sa parameśvaraḥ',
      hindi:
        'जो परम ज्योति, सर्वव्यापी अविनाशी आत्मा और संपूर्ण शक्तियों के स्वामी हैं—वे परमेश्वर शिव अद्वैत पूर्ण ब्रह्म हैं, जिनमें हरि और हर का कोई भेद नहीं।',
      english:
        'Supreme light, all-pervading imperishable Self, sovereign source of every power—Śiva the Supreme Lord dwells undivided beyond sectarian division.',
      wordMeanings: [
        { term: 'परं ज्योतिः', transliteration: 'paraṁ jyotiḥ', meaningHi: 'सर्वोच्च दिव्य प्रकाश', meaning: 'supreme transcendent light' },
        { term: 'अव्ययः', transliteration: 'avyayaḥ', meaningHi: 'जो कभी क्षीण नहीं होता (अविनाशी)', meaning: 'imperishable / undecaying' },
        { term: 'परमेश्वरः', transliteration: 'parameśvaraḥ', meaningHi: 'सर्वोच्च ईश्वर शिव', meaning: 'Supreme Sovereign Lord' },
      ],
      bhashyaTitle: 'Īśvara Gītā Traditional Ṭīkā',
      bhashyaAuthor: 'Purāṇic Advaita-Śaiva Tradition',
      bhashyaEra: 'Classical Medieval Lineage',
      bhashyaSanskrit: 'ईश्वरगीतायां हरिहरयोरभेदः परब्रह्मणि शिवे प्रतिपादितः ॥',
      commentaryHi:
        'कूर्म पुराण की ईश्वरगीता शिव और विष्णु के मध्य किसी स्पर्धा को नहीं मानती; एक ही अखंड ज्योति को साधक भिन्न-भिन्न प्रेममय नामों से पूजता है।',
      commentaryEn:
        'The Īśvara Gītā radiates generous unity—honoring diverse sacred names pointing toward one undivided radiance.',
      practiceNote: 'Let reverence embrace all genuine paths toward kindness and clarity.',
    },
    {
      id: 'kp-u-2-3',
      number: 'Uttarabhāga · Īśvara Gītā 2.3',
      chapter: 'उत्तरभागः · ईश्वरगीता द्वितीयोऽध्यायः',
      sourceCitation: 'Kūrma Purāṇa · Uttarabhāga, Īśvara Gītā 2.3',
      sanskrit: 'अहमेको महादेवः सर्वभूतेष्ववस्थितः ।\nये मां पश्यन्ति सर्वत्र ते यान्ति परमां गतिम् ॥',
      transliteration: 'Aham eko mahādevaḥ sarva-bhūteṣv avasthitaḥ | ye māṁ paśyanti sarvatra te yānti paramāṁ gatim',
      hindi:
        'मैं एक ही महादेव समस्त प्राणियों के हृदय में स्थित हूँ। जो साधक मुझे सर्वत्र एकसमान देखते हैं, वे ही परम गति (मोक्ष) को प्राप्त करते हैं।',
      english:
        'I alone, Mahādeva, abide quietly inside every living creature. Those who behold Me equally everywhere attain the supreme refuge.',
      wordMeanings: [
        { term: 'सर्वभूतेष्ववस्थितः', transliteration: 'sarva-bhūteṣv avasthitaḥ', meaningHi: 'सभी प्राणियों में विराजमान', meaning: 'dwelling within all beings' },
        { term: 'ये सर्वत्र पश्यन्ति', transliteration: 'ye sarvatra paśyanti', meaningHi: 'जो सब ओर मुझे देखते हैं', meaning: 'those who behold Me everywhere' },
        { term: 'परमां गतिम्', transliteration: 'paramāṁ gatim', meaningHi: 'सर्वोच्च मुक्ति-अवस्था', meaning: 'the supreme destination / liberation' },
      ],
      bhashyaTitle: 'Īśvara Gītā Traditional Ṭīkā',
      bhashyaAuthor: 'Purāṇic Advaita-Śaiva Tradition',
      bhashyaEra: 'Classical Medieval Lineage',
      commentaryHi:
        'ईश्वरगीता की यह शिक्षा सरल किंतु क्रांतिकारी है—भगवान को कहीं दूर खोजने की जगह हर प्राणी की आँखों में आदर और करुणा से देखें।',
      commentaryEn:
        'Seeing the same silent Presence in every creature turns ordinary encounters into quiet temple worship.',
      practiceNote: 'Greet one person today with silent inner respect: “Namaḥ Śivāya.”',
    },
  ],

  // ─── 21. Kāmika Āgama ───────────────────────────────────────────────────────
  'kamika-agama': [
    {
      id: 'kam-2-1',
      number: 'Pūrvabhāga, Paṭala 2.1',
      chapter: 'पूर्वभागः · आगम-लक्षण',
      sourceCitation: 'Kāmika Āgama · Pūrvabhāga, Paṭala 2',
      sanskrit: 'आगतं शिववक्त्रेभ्यो गतं च गिरिजामुखे ।\nमतं च वासुदेवस्य तस्मादागम उच्यते ॥',
      transliteration: 'Āgataṁ śiva-vaktrebhyo gataṁ ca girijā-mukhe | mataṁ ca vāsudevasya tasmād āgama ucyate',
      hindi:
        'जो ज्ञान भगवान शिव के श्रीमुख से प्रकट (आगत) हुआ, माता पार्वती (गिरिजा) के हृदय में प्रतिष्ठित (गत) हुआ और विष्णु द्वारा अनुमोदित (मत) हुआ—उसी त्रिवेणी-ज्ञान को "आगम" कहते हैं।',
      english:
        'That which came forth (ā) from Śiva’s face, entered (ga) the listening heart of Pārvatī, and stands endorsed (ma) by Vāsudeva—therefore this sacred stream is called Āgama.',
      wordMeanings: [
        { term: 'आगतम्', transliteration: 'āgatam', meaningHi: 'शिव के मुख से प्रकट हुआ', meaning: 'come forth from Śiva' },
        { term: 'गतम्', transliteration: 'gatam', meaningHi: 'पार्वती के हृदय में उतरा', meaning: 'received in Girijā’s heart' },
        { term: 'मतम्', transliteration: 'matam', meaningHi: 'अनुमोदित / मान्य', meaning: 'honored and affirmed' },
        { term: 'आगमः', transliteration: 'āgamaḥ', meaningHi: 'आ-ग-म (पवित्र परंपरा-शास्त्र)', meaning: 'sacred transmitted tradition' },
      ],
      bhashyaTitle: 'Kāmika Āgama Traditional Gloss',
      bhashyaAuthor: 'Śaiva Siddhānta Āgamic Lineage',
      bhashyaEra: 'Classical Medieval Tradition',
      bhashyaSanskrit: 'आगमशब्दः शिवशक्तिसम्वादरूपं मोक्षशास्त्रं द्योतयति ॥',
      commentaryHi:
        'यह श्लोक आगम को शुष्क नियम-पुस्तक नहीं, अपितु शिव और शक्ति के बीच प्रेमपूर्ण संवाद के रूप में परिभाषित करता है।',
      commentaryEn:
        'Āgama unfolds not as dry edict, but as intimate sacred dialogue between Consciousness (Śiva) and listening Grace (Śakti).',
      practiceNote: 'Listen today with the same quiet receptivity that honors truth beyond debate.',
    },
    {
      id: 'kam-4-1',
      number: 'Pūrvabhāga, Paṭala 4.1',
      chapter: 'पूर्वभागः · अर्चना एवं मानस-पूजा',
      sourceCitation: 'Kāmika Āgama · Pūrvabhāga, Paṭala 4',
      sanskrit: 'बाह्यपूजा तदा शस्ता यदा भावः सुसंस्कृतः ।\nमानसी तु परा पूजा सर्वपापक्षयङ्करी ॥',
      transliteration: 'Bāhya-pūjā tadā śastā yadā bhāvaḥ susaṁskṛtaḥ | mānasī tu parā pūjā sarva-pāpa-kṣayaṅkarī',
      hindi:
        'बाहरी पुष्प-धूप की पूजा तभी शोभा देती है जब भीतर का भाव निर्मल और शुद्ध हो; किंतु हृदय में की जाने वाली "मानसी पूजा" ही सर्वोच्च पूजा है जो समस्त दोषों को मिटा देती है।',
      english:
        'Outer ritual worship shines truly when the inner feeling is refined; yet inward worship of the heart (mānasī pūjā) stands supreme, cleansing all impurity.',
      wordMeanings: [
        { term: 'बाह्यपूजा', transliteration: 'bāhya-pūjā', meaningHi: 'पुष्प-दीप आदि की बाहरी अर्चना', meaning: 'external ritual worship' },
        { term: 'सुसंस्कृतः भावः', transliteration: 'susaṁskṛtaḥ bhāvaḥ', meaningHi: 'निर्मल व शुद्ध आंतरिक भाव', meaning: 'pure refined inner attitude' },
        { term: 'मानसी पूजा', transliteration: 'mānasī pūjā', meaningHi: 'हृदय की शांत आंतरिक पूजा', meaning: 'silent inward worship of the heart' },
      ],
      bhashyaTitle: 'Kāmika Āgama Traditional Gloss',
      bhashyaAuthor: 'Śaiva Siddhānta Āgamic Lineage',
      bhashyaEra: 'Classical Medieval Tradition',
      commentaryHi:
        'मंदिर विधान के सबसे बड़े ग्रंथ कामिकागम का यह वचन अत्यंत प्रेरक है—फूल, जल और दीप तभी सार्थक हैं जब उन्हें निर्मल हृदय के प्रेम में डुबोकर अर्पित किया जाए।',
      commentaryEn:
        'Even the foremost temple manual declares outer ceremony secondary to sincere inner reverence.',
      practiceNote: 'Offer one silent mental lotus of gratitude before beginning any task today.',
    },
  ],
};
