import { type ArchivePassage } from '../types/shiva';

export interface PassageEnrichment {
  wordMeanings?: { term: string; meaning: string }[];
  bhashyaTitle: string;
  bhashyaAuthor: string;
  bhashyaEra: string;
  bhashyaNoteHi: string;
  bhashyaNoteEn: string;
}

/**
 * Verified Padārtha (word-by-word meanings) and classical Bhāṣya / Ṭīkā
 * attribution notes covering ALL 34 digitized passages across the 11
 * digitized Bibliographic Manuscript Archive records.
 *
 * Strict scholarly rule: Commentary notes summarize the verified historical
 * commentators' documented interpretations WITHOUT fabricating verbatim
 * Sanskrit or Tamil commentary quotations.
 */
export const ARCHIVE_PASSAGE_ENRICHMENT: Record<string, PassageEnrichment> = {
  // 1. Tantrāloka (Jayaratha's Tantrālokaviveka, 13th c. CE)
  'tl-1-1': {
    bhashyaTitle: 'Tantrālokaviveka (विवेक टीका)',
    bhashyaAuthor: 'Ācārya Jayaratha',
    bhashyaEra: '13th Century CE',
    bhashyaNoteHi:
      'जयरथ अपने ‘विवेक’ भाष्य में स्पष्ट करते हैं कि इस श्लेषपूर्ण मंगलाचरण में ‘विमलकला’ से माता विमला तथा शुद्ध पराशक्ति और ‘पञ्चमुखगुप्तरुचि’ से पिता नरसिंहगुप्त (चुखलक) तथा पञ्चकृत्यकारी सदाशिव—दोनों की एक साथ वंदना की गई है।',
    bhashyaNoteEn:
      'In his Viveka, Jayaratha unpacks the double-entendre (Śleṣa) honoring both Abhinavagupta’s parents (Vimalā & Narasiṁhagupta) and cosmic Śakti-Śiva in Anuttarāmṛta union.',
  },
  'tl-1-2': {
    bhashyaTitle: 'Tantrālokaviveka (विवेक टीका)',
    bhashyaAuthor: 'Ācārya Jayaratha',
    bhashyaEra: '13th Century CE',
    bhashyaNoteHi:
      'जयरथ के अनुसार यहाँ शूल के तीन कमल (प्रमाता, प्रमाण, प्रमेय) लौकिक द्वैत की सीमा दिखाते हैं; किंतु भैरव की परा योगिनी चित्प्रतिभा इन तीनों के मध्य अविभक्त प्रकाश रूप में स्थित है।',
    bhashyaNoteEn:
      'Jayaratha glosses the lotus-topped trident as the threefold epistemic field (knower, knowing, known), transcended and unified by Cit-Pratibhā.',
  },
  'tl-1-3': {
    bhashyaTitle: 'Tantrālokaviveka (विवेक टीका)',
    bhashyaAuthor: 'Ācārya Jayaratha',
    bhashyaEra: '13th Century CE',
    bhashyaNoteHi:
      'जयरथ ताण्डव-नृत्य को पञ्चकृत्य-विलास तथा सघन मेघों को माया-आवरण का प्रतीक मानते हैं, जिसके भीतर विद्युल्लेखा के समान चैतन्य-शक्ति क्षणमात्र में प्रकाशित हो जाती है।',
    bhashyaNoteEn:
      'Jayaratha reads Bhairava’s dance as the play of the five cosmic acts, with lightning signifying sudden luminous recognition piercing the clouds of limited perception.',
  },
  'tl-1-4-5': {
    bhashyaTitle: 'Tantrālokaviveka (विवेक टीका)',
    bhashyaAuthor: 'Ācārya Jayaratha',
    bhashyaEra: '13th Century CE',
    bhashyaNoteHi:
      'विवेक टीका में ‘भेदबन्धत्रय’ को आणव, मायीय और कार्म मल के त्रिविध बंधन से जोड़ा गया है तथा ‘देवीत्रय’ को त्रिक दर्शन की परा, परापरा और अपरा शक्तियों के रूप में स्पष्ट किया गया है।',
    bhashyaNoteEn:
      'Jayaratha identifies the threefold bond burned by the trident of knowledge as the three Malas (Āṇava, Māyīya, Kārma) and explains Devītrayam as Parā, Parāparā, and Aparā.',
  },
  'tl-1-13': {
    bhashyaTitle: 'Tantrālokaviveka (विवेक टीका)',
    bhashyaAuthor: 'Ācārya Jayaratha',
    bhashyaEra: '13th Century CE',
    bhashyaNoteHi:
      'जयरथ उल्लेख करते हैं कि जालन्धर-पीठ के गुरु श्रीशम्भुनाथ की कृपा से ही अभिनवगुप्त ने समस्त आगमों और कौल-रहस्यों का एकीकृत सूत्र प्राप्त किया।',
    bhashyaNoteEn:
      'Jayaratha notes the decisive role of Guru Śambhunātha (associated with Jālandhara) in transmitting the Kaula key that unifies all Āgamic streams in Tantrāloka.',
  },
  'tl-1-22-25': {
    bhashyaTitle: 'Tantrālokaviveka (विवेक टीका)',
    bhashyaAuthor: 'Ācārya Jayaratha',
    bhashyaEra: '13th Century CE',
    bhashyaNoteHi:
      'जयरथ श्रीमालिनीविजयोत्तर तंत्र का प्रमाण देते हुए सिद्ध करते हैं कि अज्ञान केवल ‘ज्ञानाभाव’ (जड़ता) नहीं, बल्कि सीमित ज्ञान से उत्पन्न ‘अपूर्णमन्यता’ (पौरुष अज्ञान / आणव मल) है।',
    bhashyaNoteEn:
      'Drawing on the Mālinīvijayottara Tantra, Jayaratha clarifies why ignorance (Mala) cannot be mere absence of consciousness like a stone, but rather contracted self-awareness.',
  },

  // 2. Śivadṛṣṭi (Utpaladeva's Śivadṛṣṭivṛtti, 10th c. CE)
  'sd-1-1': {
    bhashyaTitle: 'Śivadṛṣṭivṛtti (पदसङ्गति वृत्ति)',
    bhashyaAuthor: 'Ācārya Utpaladeva',
    bhashyaEra: '10th Century CE',
    bhashyaNoteHi:
      'उत्पलदेव की वृत्ति स्पष्ट करती है कि पारंपरिक द्वैत स्तुति के विपरीत, यहाँ नमस्कार-कर्ता, विघ्न-निवारक और उपास्य—तीनों स्वयं एक ही परम शिव के रूप हैं; इसलिए अद्वैत दर्शन का आरम्भ पहले ही शब्द से सिद्ध हो जाता है।',
    bhashyaNoteEn:
      'Utpaladeva’s Vṛtti demonstrates that from the very first verse non-duality is preserved: the worshiper, the power of worship, and the Lord addressed are identical Śiva.',
  },
  'sd-1-2': {
    bhashyaTitle: 'Śivadṛṣṭivṛtti (पदसङ्गति वृत्ति)',
    bhashyaAuthor: 'Ācārya Utpaladeva',
    bhashyaEra: '10th Century CE',
    bhashyaNoteHi:
      'उत्पलदेव इस सूत्र को संपूर्ण प्रत्यभिज्ञा दर्शन का आधार बताते हैं—इच्छा, ज्ञान और क्रिया का अबाधित विस्तार ही शिवत्व है; और यह प्रत्येक घट-पट आदि पदार्थ में नित्य स्फुरित हो रहा है।',
    bhashyaNoteEn:
      'Utpaladeva anchors the Pratyabhijñā metaphysics here: Śiva’s unobstructed Icchā, Jñāna, and Kriyā shine continuously within every object of ordinary experience.',
  },

  // 3. Śivajñāna Siddhiyār (Classical Six Tamil Commentaries)
  'sjs-kappu': {
    bhashyaTitle: 'Śivajñāna Siddhiyār Urai (ஆறு உரைகள்)',
    bhashyaAuthor: 'Śivāgra Yogin & Classical Commentators',
    bhashyaEra: '16th–18th Century CE',
    bhashyaNoteHi:
      'शिवाग्रयोगी आदि टीकाकार स्पष्ट करते हैं कि गणेश के ‘एकदंत’ और ‘पञ्चकर’ प्रतीक साधक की एकाग्र बुद्धि और शिव के पञ्चकृत्यों के प्रति अनन्य स्मरण (ओवादे) का मार्ग प्रशस्त करते हैं।',
    bhashyaNoteEn:
      'Classical commentators interpret the attributes of Gaṇeśa symbolically as single-pointed awareness and the five cosmic acts calming the distracted mind.',
  },
  'sjs-1-1': {
    bhashyaTitle: 'Śivajñāna Siddhiyār Urai (சிவாக்ர யோகியர் உரை)',
    bhashyaAuthor: 'Śivāgra Yogin & Jñānaprakāśar',
    bhashyaEra: '16th–17th Century CE',
    bhashyaNoteHi:
      'टीकाकार इसे सत्कार्यवाद और कार्य-कारण न्याय के माध्यम से ‘शिवज्ञानबोधम्’ के प्रथम सूत्र का विस्तार मानते हैं—जहाँ नाम-रूप-युक्त परिवर्तनशील विश्व एक अनादि, नित्यमुक्त कर्ता (पति) की सिद्धि करता है।',
    bhashyaNoteEn:
      'Commentators trace Aruḷnandi’s cosmological proof straight back to Meykaṇḍa’s opening aphorism (avaṉ-avaḷ-atu), proving an eternal intelligent Agent (Pati).',
  },

  // 4. Unmai Vilakkam (Traditional Meykaṇḍa Glosses)
  'uv-1': {
    wordMeanings: [
      { term: 'வண்மைதரும் ஆகமநூல் (vaṇmaitarum ākamanūl)', meaning: 'कल्याण व समृद्धि देने वाले आगम शास्त्र · Bountiful Āgamic scriptures' },
      { term: 'வழுவா (vaḻuvā)', meaning: 'बिना किसी त्रुटि या चूक के · Without error or deviation' },
      { term: 'ஐங்கரனைப் (aiṅkaraṉai)', meaning: 'पाँच हाथों वाले गणेश को · Five-armed Gaṇeśa' },
      { term: 'பந்தம் அற (pantam aṟa)', meaning: 'समस्त पाश-बंधनों के कटने हेतु · So that all bondage may cease' },
    ],
    bhashyaTitle: 'Meykaṇḍa Śāstra Traditional Urai',
    bhashyaAuthor: 'Dharmapuram & Śaiva Siddhānta Commentators',
    bhashyaEra: 'Traditional Lineage',
    bhashyaNoteHi:
      'पारंपरिक टीकाओं के अनुसार ‘वழுவா’ (निर्दोष) शब्द स्पष्ट करता है कि यह ५३ छंदों का ग्रंथ किसी निजी मत के बजाय मूल २८ शैवागमों के सटीक सार पर आधारित है।',
    bhashyaNoteEn:
      'Traditional glosses highlight the phrase “without error” (vaḻuvā) to affirm that every teaching in Unmai Vilakkam derives faithfully from the Sanskrit Āgamas.',
  },
  'uv-35': {
    bhashyaTitle: 'Tirukkūttu Traditional Urai',
    bhashyaAuthor: 'C. S. Murugesa Mudaliar & Dharmapuram Scholars',
    bhashyaEra: 'Traditional Lineage',
    bhashyaNoteHi:
      'आगम टीकाकार इसे केवल बाह्य नृत्य नहीं, बल्कि आत्मा के हृदय-आकाश (चिदाकाश) में होने वाले सतत सृष्टि-स्थिति-संहार-तिरोधान-अनुग्रह चक्र का प्रत्यक्ष ध्यान-सूत्र मानते हैं।',
    bhashyaNoteEn:
      'Commentators read Naṭarāja’s five symbols as an interior contemplative diagram depicting grace constantly freeing souls within the space of consciousness.',
  },

  // 5. Tiruvarutpayan (Rev. G. U. Pope & Traditional Tamil Urai — ALL 10 couplets!)
  'tvp-1-1': {
    wordMeanings: [
      { term: 'அகர உயிர் போல் (akara uyir pōl)', meaning: '‘अ’ कार स्वर की तरह · Like the vowel “A”' },
      { term: 'அறிவாகி (aṟivāki)', meaning: 'शुद्ध चैतन्य बनकर · As pure Consciousness' },
      { term: 'நிகரில் இறை (nikaril iṟai)', meaning: 'अनुपम परम ईश्वर · The peerless Lord' },
    ],
    bhashyaTitle: 'Tiruvarutpayan Urai & Pope’s Notes',
    bhashyaAuthor: 'Classical Tamil Urai · G. U. Pope (1900)',
    bhashyaEra: 'Traditional / 1900 CE',
    bhashyaNoteHi:
      'टीकाओं में स्पष्ट किया गया है कि जैसे ‘अ’ स्वर के बिना कोई व्यंजन उच्चरित नहीं होता, वैसे ही शिव-चैतन्य के बिना जीव का बोध संभव नहीं—यही अद्वैत (अनेक होकर भी अविभक्त) का सच्चा अर्थ है।',
    bhashyaNoteEn:
      'Commentators cite this couplet as the textbook illustration of Siddhānta Advaita: inseparable union without dissolving either the Lord’s sovereignty or the soul’s identity.',
  },
  'tvp-1-2': {
    wordMeanings: [
      { term: 'தன் நிலைமை (taṉ nilaimai)', meaning: 'अपना परम स्वरूप · His own supreme state' },
      { term: 'தரும் சத்தி (tarum catti)', meaning: 'अनुग्रह प्रदान करने वाली शक्ति · Grace-bestowing Śakti' },
      { term: 'பின்னம் இலான் (piṉṉam ilāṉ)', meaning: 'अभिन्न (भेद से रहित) · Undivided / inseparable' },
    ],
    bhashyaTitle: 'Tiruvarutpayan Urai',
    bhashyaAuthor: 'Classical Tamil Siddhānta Commentators',
    bhashyaEra: 'Traditional Lineage',
    bhashyaNoteHi:
      'भाष्यकार कहते हैं कि शक्ति शिव से भिन्न कोई दूसरी वस्तु नहीं है; वही शिव की कृपा-दृष्टि बनकर जीवों को अपने परम कल्याण की ओर उठाती है।',
    bhashyaNoteEn:
      'Glosses underscore that Śakti is never an external consort separate from Śiva, but His own redeeming Grace acting upon souls.',
  },
  'tvp-1-3': {
    wordMeanings: [
      { term: 'பெருமைக்கும் (perumaikkum)', meaning: 'विराट महानता में · In greatness / majesty' },
      { term: 'நுண்மைக்கும் (nuṇmaikkum)', meaning: 'अत्यंत सूक्ष्मता में · In subtlety' },
      { term: 'பேர் அருட்கும் (pēr aruṭkum)', meaning: 'अपार अनुग्रह में · In boundless grace' },
    ],
    bhashyaTitle: 'Tiruvarutpayan Urai',
    bhashyaAuthor: 'Classical Tamil Siddhānta Commentators',
    bhashyaEra: 'Traditional Lineage',
    bhashyaNoteHi:
      'टीका के अनुसार ये चार गुण बताते हैं कि ‘निगरिल् इरै’ (अनुपम ईश्वर) क्यों ब्रह्मा-विष्णु आदि किसी भी सगुण अधिकारी से तुलना से परे हैं।',
    bhashyaNoteEn:
      'Explains the four incomparable attributes—vastness, subtlety, mercy, and rarity of liberation—justifying the epithet “peerless.”',
  },
  'tvp-1-4': {
    wordMeanings: [
      { term: 'ஆக்கி (ākki)', meaning: 'रचना करके · Creating' },
      { term: 'அளித்து (aḷittu)', meaning: 'पालन करके · Sustaining' },
      { term: 'போகாப் புகல் (pōkāp pukal)', meaning: 'अविनाशी शरण · Imperishable refuge' },
    ],
    bhashyaTitle: 'Tiruvarutpayan Urai',
    bhashyaAuthor: 'Classical Tamil Siddhānta Commentators',
    bhashyaEra: 'Traditional Lineage',
    bhashyaNoteHi:
      'भाष्यकार स्पष्ट करते हैं कि प्रलय (संहार) दंड नहीं, बल्कि ‘आसुडन्’ अर्थात् मल-दोषों को मिटाकर जीवों को विश्राम देने की करुणापूर्ण प्रक्रिया है।',
    bhashyaNoteEn:
      'Traditional notes frame cosmic dissolution (Saṁhāra) as compassionate rest that wears away the soul’s impurities (āsu).',
  },
  'tvp-1-5': {
    wordMeanings: [
      { term: 'அருவும் உருவும் (aruvum uruvum)', meaning: 'अरूप और रूप दोनों · Formless and formed' },
      { term: 'அறிஞர்க்கு (aṟiñarkku)', meaning: 'ज्ञानियों के लिए · To the wise' },
      { term: 'அறிவாம் உருவம் (aṟivām uruvam)', meaning: 'शुद्ध ज्ञान-स्वरूप · Form of pure awareness' },
    ],
    bhashyaTitle: 'Tiruvarutpayan Urai',
    bhashyaAuthor: 'Classical Tamil Siddhānta Commentators',
    bhashyaEra: 'Traditional Lineage',
    bhashyaNoteHi:
      'टीकाकार यहाँ मंदिर-पूजन के रूप, योग के अरूप और ज्ञान-मार्ग के शुद्ध बोध—तीनों स्तरों को एक ही शिव के अनुग्रह-प्रकाशन के रूप में जोड़ते हैं।',
    bhashyaNoteEn:
      'Unites iconic worship (rūpa), formless meditation (arūpa), and direct gnostic vision (aṟivām uruvam) in a single ascending continuum.',
  },
  'tvp-1-6': {
    wordMeanings: [
      { term: 'பல்லார் உயிர் (pallār uyir)', meaning: 'असंख्य जीव · Countless souls' },
      { term: 'உணரும் பான்மை (uṇarum pāṉmai)', meaning: 'अनुभव करने की शक्ति · Capacity to perceive/know' },
      { term: 'மேல்ஒருவன் இல்லாதான் (mēloruvaṉ illātāṉ)', meaning: 'जिनसे ऊपर कोई अन्य नहीं · With none above Him' },
    ],
    bhashyaTitle: 'Tiruvarutpayan Urai',
    bhashyaAuthor: 'Classical Tamil Siddhānta Commentators',
    bhashyaEra: 'Traditional Lineage',
    bhashyaNoteHi:
      'टीकाओं में इसे जीव की स्वतंत्र चेतना के आधार-रूप ईश्वर की घोषणा कहा गया है—आत्मा जानती है, पर उसे जानने की क्षमता देने वाली ज्योति शिव हैं।',
    bhashyaNoteEn:
      'Highlights Siddhānta’s subtle epistemology: finite souls genuinely know, yet only as illuminated from within by the peerless Supreme.',
  },
  'tvp-1-7': {
    wordMeanings: [
      { term: 'ஆனா அறிவாய் (āṉā aṟivāy)', meaning: 'अक्षय, न घटने वाले ज्ञान बनकर · As inexhaustible wisdom' },
      { term: 'அகலான் (akalāṉ)', meaning: 'कभी दूर नहीं होते · Never departs' },
      { term: 'வான் நாடர் (vāṉ nāṭar)', meaning: 'स्वर्गवासी देवता · Celestials / denizens of heaven' },
    ],
    bhashyaTitle: 'Tiruvarutpayan Urai',
    bhashyaAuthor: 'Classical Tamil Siddhānta Commentators',
    bhashyaEra: 'Traditional Lineage',
    bhashyaNoteHi:
      'भाष्यकार इस दोहे में अहंकार-युक्त तपस्या और नम्र भक्ति के अंतर को स्पष्ट करते हैं—जो देवता पद से भी दुर्लभ है, वह अनन्य भक्त के हृदय में सरलता से बसता है।',
    bhashyaNoteEn:
      'Contrasts cosmic status with humble devotion: heaven’s gods miss what remains inseparably near to surrendered hearts.',
  },
  'tvp-1-8': {
    wordMeanings: [
      { term: 'எரிஉறு நீர் போல் (eriuṟu nīr pōl)', meaning: 'अग्नि से तप्त जल के समान · Like water pervaded by fire/heat' },
      { term: 'ஏகம் தங்கும் (ēkam taṅkum)', meaning: 'एकरस होकर स्थित · Abiding as One' },
      { term: 'தானே தனி (tāṉē taṉi)', meaning: 'स्वयं अद्वितीय व स्वतंत्र · Yet uniquely transcendent' },
    ],
    bhashyaTitle: 'Tiruvarutpayan Urai',
    bhashyaAuthor: 'Classical Tamil Siddhānta Commentators',
    bhashyaEra: 'Traditional Lineage',
    bhashyaNoteHi:
      'तप्त जल का दृष्टांत दर्शाता है कि अग्नि की उष्णता जल में पूर्णतः व्याप्त रहते हुए भी उससे अलग पहचान रखती है; यही शिव की सर्वव्यापकता का सटीक सिद्धांत है।',
    bhashyaNoteEn:
      'Classic commentary simile distinguishing immanent permeation from materialistic reduction—divine presence remains wholly pure.',
  },
  'tvp-1-9': {
    wordMeanings: [
      { term: 'நண்ணார்க்கு (naṇṇārkku)', meaning: 'जो समीप नहीं आते / विमुख हैं · To those who do not draw near' },
      { term: 'சலம் இலன் (calam ilaṉ)', meaning: 'पक्षपात और छल से रहित · Free of bias or deceit' },
      { term: 'சங்கரன் (caṅkaraṉ)', meaning: 'परम शांति व कल्याणदाता शिव · Śaṅkara, bestower of peace' },
    ],
    bhashyaTitle: 'Tiruvarutpayan Urai',
    bhashyaAuthor: 'Classical Tamil Siddhānta Commentators',
    bhashyaEra: 'Traditional Lineage',
    bhashyaNoteHi:
      'भाष्यकार कहते हैं कि जैसे सूर्य प्रकाश देने में पक्षपात नहीं करता, केवल आँख खोलने और बंद करने का भेद होता है, वैसे ही ‘शंकर’ सदैव निष्पक्ष हैं।',
    bhashyaNoteEn:
      'Traditional glosses compare Śaṅkara’s impartiality to sunlight—always shining, experienced according to the soul’s turning toward or away.',
  },
  'tvp-1-10': {
    wordMeanings: [
      { term: 'உன்னும் உளது (uṉṉum uḷatu)', meaning: 'स्मरण करने पर प्रत्यक्ष विद्यमान · Present to contemplation' },
      { term: 'ஓவாது மன்னு பவம் (ōvātu maṉṉu pavam)', meaning: 'लगातार बना रहने वाला जन्म-मरण · Unceasing cycle of rebirth' },
      { term: 'தீர்க்கும் மருந்து (tīrkkum maruntu)', meaning: 'रोग मिटाने वाली अचूक औषधि · Unfailing healing medicine' },
    ],
    bhashyaTitle: 'Tiruvarutpayan Urai',
    bhashyaAuthor: 'Classical Tamil Siddhānta Commentators',
    bhashyaEra: 'Traditional Lineage',
    bhashyaNoteHi:
      'टीकाओं के अनुसार यह अंतिम दोहा प्रथम अध्याय ‘பதிமுது நிலை’ का उपसंहार है, जो ईश्वर-स्मरण को संसार-व्याधि की एकमात्र चिकित्सा घोषित करता है।',
    bhashyaNoteEn:
      'Closes Chapter 1 by presenting steady contemplative remembrance as the direct therapeutic remedy for existential wandering.',
  },

  // 6. Śivaprakāśam (Madurai Śivaprakāśar & Āgamic Scholars)
  'spr-payiram': {
    bhashyaTitle: 'Śivaprakāśam Cintanai / Urai',
    bhashyaAuthor: 'Madurai Śivaprakāśar & Classical Scholars',
    bhashyaEra: '16th–19th Century CE',
    bhashyaNoteHi:
      'टीकाकार स्पष्ट करते हैं कि ‘शिर और बुद्धि दोनों से प्रणाम’ कर्मकाण्डीय भक्ति तथा दार्शनिक विवेक—दोनों के सामंजस्य का प्रतीक है।',
    bhashyaNoteEn:
      'Commentators note how bowing with both head and intellect unites devotional humility with rigorous philosophical inquiry.',
  },
  'spr-89': {
    bhashyaTitle: 'Śivaprakāśam Cintanai / Urai',
    bhashyaAuthor: 'Madurai Śivaprakāśar & Classical Scholars',
    bhashyaEra: '16th–19th Century CE',
    bhashyaNoteHi:
      'इस श्लोक के भाष्य में संचित (भुना बीज), प्रारब्ध (चलता शरीर-कर्म) और आगामी (ज्ञान-अग्नि में नष्ट) कर्मों का वर्गीकरण दीक्षा की अपरिहार्य भूमिका सिद्ध करने के लिए किया गया है।',
    bhashyaNoteEn:
      'Standard commentaries pair the roasted-seed analogy with Nirvāṇa Dīkṣā to explain why realized beings remain embodied yet unbound.',
  },

  // 7. Liṅga Purāṇa (Śivatoṣiṇī Ṭīkā by Gaṇeśa Ballāla Nāṭu)
  'lp-1-1-4': {
    bhashyaTitle: 'Śivatoṣiṇī Ṭīkā (शिवतोषिणी टीका)',
    bhashyaAuthor: 'Gaṇeśa Ballāla Nāṭu',
    bhashyaEra: '19th Century CE',
    bhashyaNoteHi:
      '‘शिवतोषिणी’ टीका में नारद की तीर्थ-सूची को प्राचीन शैव तीर्थ-परंपरा (काशी-अविमुक्त, केदार, पाशुपत क्षेत्र) के प्रत्यक्ष भौगोलिक मानचित्र के रूप में व्याख्यायित किया गया है।',
    bhashyaNoteEn:
      'Gaṇeśa Ballāla Nāṭu treats the opening homage to Rudra-Hari-Brahmā and Nārada’s shrine itinerary as affirming both theological unity and early pilgrimage geography.',
  },
  'lp-1-7-10': {
    bhashyaTitle: 'Śivatoṣiṇī Ṭīkā (शिवतोषिणी टीका)',
    bhashyaAuthor: 'Gaṇeśa Ballāla Nāṭu',
    bhashyaEra: '19th Century CE',
    bhashyaNoteHi:
      'टीकाकार के अनुसार व्यास-शिष्य रोमहर्षण सूत का आगमन वैदिक-श्रौत यज्ञ और शैव-पौराणिक ज्ञान के सेतु को स्थापित करता है।',
    bhashyaNoteEn:
      'Explains how Sūta’s arrival bridges Vedic forest sacrifice at Naimiṣāraṇya with the contemplative Liṅga-tattva discourse.',
  },

  // 8. Skanda Purāṇa (Early Nepalese MS & Groningen Critical Project)
  'skp-1-1': {
    bhashyaTitle: 'Critical Textual Apparatus & Concordance',
    bhashyaAuthor: 'Adriaensen, Bakker & Isaacson (Groningen Project)',
    bhashyaEra: 'Modern Critical Scholarship',
    bhashyaNoteHi:
      'विद्वानों ने नोट किया है कि मुद्रित सप्त-खण्डीय (वेङ्कटेश्वर प्रेस) संस्करण का यह प्रसिद्ध ‘यस्याज्ञया’ मंगलाचरण शिव की सर्वोपरि संचालक सत्ता के साथ कथा को आरम्भ करता है।',
    bhashyaNoteEn:
      'Critical scholarship distinguishes this seven-Khaṇḍa vulgate opening from the earliest undivided Nepalese palm-leaf Skandapurāṇa while documenting its devotional sovereignty theme.',
  },
  'skp-1-3': {
    bhashyaTitle: 'Traditional Purāṇic Context & Critical Notes',
    bhashyaAuthor: 'Groningen Project & Classical Editors',
    bhashyaEra: 'Historical-Critical Tradition',
    bhashyaNoteHi:
      'यहाँ नैमिषारण्य में लोमश ऋषि के स्वागत और ‘शिवधर्म’ प्रश्न से ग्रंथ की लोक-शिक्षात्मक भूमिका आरम्भ होती है, जो साधारण गृहस्थों के लिए शैव नैतिकता और तीर्थ-परंपरा का आधार बनी।',
    bhashyaNoteEn:
      'Contextualizes the sages’ request for Śiva-dharma as the gateway connecting classical pilgrimage narratives to lay ethical Śaiva practice.',
  },

  // 9. Vāyu Purāṇa (W. Kirfel Critical Concordance)
  'vp-1-1-4': {
    bhashyaTitle: 'Purāṇa Pañcalakṣaṇa Concordance',
    bhashyaAuthor: 'W. Kirfel & Ānandāśrama Editors',
    bhashyaEra: '1905–1927 CE',
    bhashyaNoteHi:
      'संपादकीय टिप्पणी के अनुसार ‘सहसिद्धिचतुष्टय’ (ज्ञान, वैराग्य, ऐश्वर्य, धर्म) का यह उल्लेख प्रारंभिक पाशुपत-सांख्य योग परंपरा से वायुपुराण के प्राचीन संबंध को प्रमाणित करता है।',
    bhashyaNoteEn:
      'Critical editions note how the four innate divine perfections link this early opening stratum with classical Sāṅkhya-Yoga and Pāśupata cosmology.',
  },

  // 10. Kūrma Purāṇa (Vijñānabhikṣu's Īśvara Gītā Bhāṣya)
  'kp-p-1-1': {
    bhashyaTitle: 'All-India Kashiraj Trust Critical Notes',
    bhashyaAuthor: 'A. S. Gupta (Critical Ed.)',
    bhashyaEra: '1971 CE',
    bhashyaNoteHi:
      'काशीराज ट्रस्ट के पाठ-समीक्षा संस्करण के अनुसार पूर्वभाग का वैष्णव-मंगलाचरण और उत्तरभाग की शैव ईश्वरगीता एक समन्वित अद्वैत परंपरा को दर्शाते हैं।',
    bhashyaNoteEn:
      'Notes the deliberate non-sectarian framing pairing Viṣṇu’s Tortoise revelation with Śiva’s later non-dual discourse in the Uttarabhāga.',
  },
  'kp-u-1-1': {
    bhashyaTitle: 'Īśvara Gītā Bhāṣya (ईश्वरगीता भाष्य)',
    bhashyaAuthor: 'Vijñānabhikṣu',
    bhashyaEra: '16th Century CE',
    bhashyaNoteHi:
      'विज्ञानभिक्षु के भाष्य में इन आरंभिक प्रश्न-श्लोकों (१.१–१.३) को सांख्य, योग और ब्रह्मज्ञान की समन्वयात्मक भूमिका के रूप में व्याख्यायित किया गया है, जिससे आगे स्वयं भगवान शिव का दिव्य उपदेश खुलता है।',
    bhashyaNoteEn:
      'Vijñānabhikṣu treats the sages’ opening triple question (1.1–1.3) as transitioning seamlessly from cosmological history into liberating Brahmajñāna and Yoga.',
  },

  // 11. Kāmika Āgama (Dr. S. P. Sabharathnam Sivacharyar & Paddhati Tradition)
  'kam-1-1': {
    bhashyaTitle: 'Kāmika Āgama Bilingual Commentary',
    bhashyaAuthor: 'Dr. S. P. Sabharathnam Sivacharyar',
    bhashyaEra: '2012 CE (Himalayan Academy)',
    bhashyaNoteHi:
      'आगम टीका स्पष्ट करती है कि कैलास के दक्षिण शिखर व वटवृक्ष का वर्णन दक्षिणामूर्ति ज्ञान-परंपरा का प्रतीक है—जिससे मंदिर-कर्मकाण्ड सीधा आत्म-साक्षात्कार से जुड़ता है।',
    bhashyaNoteEn:
      'Commentary highlights the banyan-shaded southern peak linking temple Āgamic ritual directly to the silent wisdom of Dakṣiṇāmūrti.',
  },
  'kam-1-3-4': {
    wordMeanings: [
      { term: 'कौशिकः काश्यपोऽगस्त्यः', meaning: 'आगम-द्रष्टा प्राचीन महर्षि · Ancient sages Kauśika, Kaśyapa & Agastya' },
      { term: 'सनत्कुमारः सनकः', meaning: 'ब्रह्मा के मानस-पुत्र एवं सिद्ध ऋषि · Mind-born sages Sanatkumāra & Sanaka' },
      { term: 'वसिष्ठाद्या महर्षयः', meaning: 'वसिष्ठ आदि समस्त महर्षिगण · Great sages beginning with Vasiṣṭha' },
      { term: 'शिवशक्त्युन्मुखीकृताः', meaning: 'शिव-शक्ति की कृपा से ज्ञानोन्मुख हुए · Turned toward supreme knowledge by Śiva-Śakti (1.5)' },
    ],
    bhashyaTitle: 'Kāmika Āgama Bilingual Commentary',
    bhashyaAuthor: 'Dr. S. P. Sabharathnam Sivacharyar',
    bhashyaEra: '2012 CE (Himalayan Academy)',
    bhashyaNoteHi:
      'पारंपरिक आगम-व्याख्या के अनुसार इन महर्षियों की उपस्थिति प्रमाणित करती है कि शैव आगम वैदिक ऋषि-परंपरा के विरुद्ध नहीं, बल्कि उसके पूरक और अनुपम प्रयोगात्मक विस्तार हैं।',
    bhashyaNoteEn:
      'Traditional notes emphasize that citing Vedic sages (Vasiṣṭha, Atri, Bharadvāja, Agastya) establishes full harmony between Vedic and Āgamic revelations.',
  },
  'kam-1-rev': {
    wordMeanings: [
      { term: 'कामिकाख्यान् महातन्त्रात्', meaning: 'कामिकाख्य महातंत्र से · From the great Tantra named Kāmika' },
      { term: 'उद्धृतं शास्त्रमुत्तमम्', meaning: 'उद्धृत सर्वोत्तम शास्त्र · Foremost scripture drawn forth' },
      { term: 'मेरौ प्रणवाद्यवतारकैः', meaning: 'सुमेरु पर प्रणव आदि अवतार-ऋषियों द्वारा · Descended on Mount Meru via Praṇava & lineage' },
    ],
    bhashyaTitle: 'Kāmika Āgama Bilingual Commentary',
    bhashyaAuthor: 'Dr. S. P. Sabharathnam Sivacharyar',
    bhashyaEra: '2012 CE (Himalayan Academy)',
    bhashyaNoteHi:
      'आगम-पद्धतियों में पूर्वभाग १.१२ के ‘अवतीर्णमिदं मेरौ’ श्लोक का उपयोग कामिकागम की मूल २८ आगमों में प्रथम-पीठ प्रामाणिकता और चार पादों (चर्या, क्रिया, योग, ज्ञान) की परंपरा सिद्ध करने हेतु होता है।',
    bhashyaNoteEn:
      'Cited from Pūrvapāda 1.12 in South Indian Paddhatis to authenticate the celestial descent of Kāmika as the foremost of the twenty-eight classical Śaiva Āgamas.',
  },
};

export function applyArchiveEnrichment<T extends { passages: ArchivePassage[] }>(
  detail: T
): T {
  return {
    ...detail,
    passages: detail.passages.map((p) => {
      const enrich = ARCHIVE_PASSAGE_ENRICHMENT[p.id];
      if (!enrich) return p;
      return {
        ...p,
        wordMeanings:
          p.wordMeanings && p.wordMeanings.length > 0
            ? p.wordMeanings
            : enrich.wordMeanings,
        bhashyaTitle: p.bhashyaTitle ?? enrich.bhashyaTitle,
        bhashyaAuthor: p.bhashyaAuthor ?? enrich.bhashyaAuthor,
        bhashyaEra: p.bhashyaEra ?? enrich.bhashyaEra,
        bhashyaNoteHi: p.bhashyaNoteHi ?? enrich.bhashyaNoteHi,
        bhashyaNoteEn: p.bhashyaNoteEn ?? enrich.bhashyaNoteEn,
      };
    }),
  };
}
