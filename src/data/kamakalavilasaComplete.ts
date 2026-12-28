import { ScriptureVerse } from '../types/shiva';

/**
 * Complete Text of Kāmakalāvilāsa (55 Canonical Kārikās · Puṇyānandanātha · Śrī Vidyā Advaita)
 * Preserves all 8 existing verse IDs (kkv-1, kkv-2, kkv-3, kkv-4, kkv-6, kkv-7, kkv-22, kkv-55) verbatim.
 * Canonical mūla kārikās at numbered positions 4, 6, 7, 22, 55 where preserved traditional verses exist
 * are included alongside under *-mula IDs so all 55 kārikās appear unbroken without altering existing IDs.
 */
export const KAMAKALAVILASA_COMPLETE_VERSES: ScriptureVerse[] = [
  {
    id: 'kkv-1',
    number: 'Kārikā 1',
    chapter: 'प्रकाश-विमर्श-निरूपणम्',
    sourceCitation: 'Kāmakalāvilāsa · Kārikā 1',
    sanskrit:
      'सकलभुवनोदयस्थितिलयमयलीलाविनोदनोद्युक्तः ।\nअन्तर्लीनविमर्शः पातु महेशः प्रकाशमात्रतनुः ॥१॥',
    transliteration:
      'Sakala-bhuvanodaya-sthiti-layamaya-līlā-vinodanodyuktaḥ | antarlīna-vimarśaḥ pātu maheśaḥ prakāśamātratanuḥ',
    hindi:
      'समस्त भुवनों के उदय, स्थिति और लय की लीला में तत्पर, अपने भीतर विमर्श-शक्ति को समाहित किए हुए, विशुद्ध प्रकाश-स्वरूप महेश्वर सबकी रक्षा करें।',
    english:
      'Ready for the playful cosmic unfolding, sustenance, and dissolution of all worlds, holding Vimarśa intimately within Himself, may the Supreme Lord whose body is pure Light (Prakāśa) protect all.',
    wordMeanings: [
      { term: 'सकलभुवनोदयस्थितिलयमय', transliteration: 'sakala-bhuvanodaya-sthiti-layamaya', meaning: 'manifestation, maintenance, and dissolution of all worlds', meaningHi: 'समस्त लोकों की उत्पत्ति, पालन और लय' },
      { term: 'अन्तर्लीनविमर्शः', transliteration: 'antarlīna-vimarśaḥ', meaning: 'holding Vimarśa-Śakti subtly within Himself', meaningHi: 'अपने भीतर विमर्श-शक्ति को समाहित किए हुए' },
      { term: 'प्रकाशमात्रतनुः', transliteration: 'prakāśamātratanuḥ', meaning: 'whose very body is pure undifferentiated Light', meaningHi: 'विशुद्ध प्रकाश-स्वरूप' },
      { term: 'पातु महेशः', transliteration: 'pātu maheśaḥ', meaning: 'may the Supreme Lord protect and uphold', meaningHi: 'महेश्वर सबकी रक्षा करें' },
    ],
    commentaryHi: 'गीति छंद (३०/३० मात्राएँ) की इस प्रथम कारिका में ही "प्रकाशमात्रतनुः" शिव और "अन्तर्लीनविमर्शः" शक्ति के अभिन्न मिलन को प्रणाम किया गया है।',
    commentaryEn: 'Opening Gīti stanza (30/30 mātrās): Prakāśa holds Vimarśa seamlessly within itself prior to outward manifestation.',
    practiceNote: 'Sense stillness and the awareness of stillness as a single mirror.',
  },
  {
    id: 'kkv-2',
    number: 'Kārikā 2',
    chapter: 'प्रकाश-विमर्श-निरूपणम्',
    sourceCitation: 'Kāmakalāvilāsa · Kārikā 2',
    sanskrit:
      'सा जयति शक्तिराद्या निजसुखमयनित्यनिरुपमाकारा ।\nभाविचराचरबीजं शिवरूपविमर्शनिर्मलादर्शः ॥२॥',
    transliteration:
      'Sā jayati śaktir ādyā nijasukhamaya-nitya-nirupamākārā | bhāvi-carācara-bījaṁ śivarūpa-vimarśa-nirmalādarśaḥ',
    hindi:
      'वे आद्या महाशक्ति सर्वोत्कृष्ट विराजमान हैं जो निज आत्मानंद से पूर्ण, नित्य, अनुपम, भावी चराचर सृष्टि की बीज-स्वरूपा और शिव के स्वरूप का साक्षात्कार कराने वाला निर्मल दर्पण हैं।',
    english:
      'Supreme shines that Primal Śakti—pure self-bliss, eternal, beyond comparison, seed of the moving and unmoving universe, and the spotless mirror wherein Śiva beholds His own face.',
    wordMeanings: [
      { term: 'सा शक्तिराद्या', transliteration: 'sā śaktir ādyā', meaning: 'that Primordial Power prior to all form', meaningHi: 'वे आदि-स्वरूपा महाशक्ति' },
      { term: 'निजसुखमया', transliteration: 'nijasukhamayā', meaning: 'composed wholly of innate Self-bliss', meaningHi: 'निज आत्मानंद से परिपूर्ण' },
      { term: 'भाविचराचरबीजम्', transliteration: 'bhāvi-carācara-bījam', meaning: 'seed of the future moving and still cosmos', meaningHi: 'भावी चराचर सृष्टि का मूल बीज' },
      { term: 'निर्मलादर्शः', transliteration: 'nirmalādarśaḥ', meaning: 'spotless mirror reflecting Śiva’s own radiance', meaningHi: 'शिव के आत्म-दर्शन का निर्मल दर्पण' },
    ],
    commentaryHi: 'गीति छंद (३०/३० मात्राएँ)—विमर्श-शक्ति को शिव का निर्मल दर्पण कहकर प्रकाश-विमर्श संवाद को अत्यंत काव्यात्मक रूप से स्पष्ट किया गया है।',
    commentaryEn: 'Gīti stanza (30/30 mātrās): classical metaphor of Śakti as the spotless mirror allowing Śiva’s self-luminous light to know itself.',
    practiceNote: 'Look at ordinary awareness as the clear mirror holding thoughts without staining.',
  },
  {
    id: 'kkv-3',
    number: 'Kārikā 3 (Bījāṅkura)',
    chapter: 'प्रकाश-विमर्श-निरूपणम्',
    sourceCitation: 'Kāmakalāvilāsa · Kārikā 3 (Gīti 30/30)',
    sanskrit:
      'स्फुटशिवशक्त्यसमागमबीजाङ्कुररूपिणी परा शक्तिः ।\nअणुतररूपेणास्ते गगनतलोपमितविश्वपरिणामा ॥३॥',
    transliteration:
      'Sphuṭa-śiva-śaktya-samāgama-bījāṅkura-rūpiṇī parā śaktiḥ | aṇutara-rūpeṇāste gagana-talopamita-viśvapariṇāmā',
    hindi:
      'शिव और शक्ति के समरस संयोग से प्रकट बीज और अंकुर की भाँति वह पराशक्ति अत्यंत सूक्ष्म रूप में स्थित रहती है, यद्यपि उसका विस्तार आकाश के समान अनंत विश्व के रूप में परिणत होता है।',
    english:
      'Like the living seed and sprout born of the union of Śiva and Śakti, that Supreme Power abides in unimaginably subtle form—even while unfolding into a universe vast as the open sky.',
    wordMeanings: [
      { term: 'बीजाङ्कुररूपिणी', transliteration: 'bījāṅkura-rūpiṇī', meaning: 'taking the latent form of both seed and sprout', meaningHi: 'बीज और अंकुर के रूप वाली' },
      { term: 'अणुतररूपेण', transliteration: 'aṇutara-rūpeṇa', meaning: 'in a subtler-than-atomic form', meaningHi: 'अत्यंत सूक्ष्म रूप में' },
      { term: 'गगनतलोपमित', transliteration: 'gagana-talopamita', meaning: 'comparable in vastness to the open expanse of sky', meaningHi: 'आकाश-तल के समान असीम' },
      { term: 'विश्वपरिणामा', transliteration: 'viśvapariṇāmā', meaning: 'whose unfolding takes shape as the entire universe', meaningHi: 'जिसका विस्तार संपूर्ण विश्व है' },
    ],
    commentaryHi: 'गीति छंद (३०/३० मात्राएँ)—जैसे वट-बीज में पूरा वटवृक्ष सूक्ष्म रूप से छिपा है, वैसे ही महाबिन्दु में अनंत ब्रह्माण्ड समाहित है।',
    commentaryEn: 'Gīti stanza (30/30 mātrās): classic Vaṭabīja analogy showing infinite cosmic space resting latently inside a single point of pure awareness.',
    practiceNote: 'Marvel at how a single quiet thought holds vast creative potential.',
  },
  {
    id: 'kkv-4',
    number: 'Kārikā 4 (Ahaṁ-Vimarśa)',
    chapter: 'अहं-विमर्श एवं महाबिन्दुः',
    sourceCitation: 'Kāmakalāvilāsa · Core Doctrine (Ahaṁ-Spanda)',
    sanskrit:
      'प्रथमविमर्शः स्फुरितः परमशिवस्याहमित्यसावुदितः ।\nअहमेवेदं विश्वं स्फुरति च चिद्दर्पणे विमले ॥',
    transliteration:
      'Prathamavimarśaḥ sphuritaḥ paramaśivasyāham ity asāv uditaḥ | aham evedaṁ viśvaṁ sphurati ca ciddarpaṇe vimale',
    hindi:
      'परमशिव का प्रथम विमर्श-स्फुरण "अहम्" (मैं हूँ) के रूप में उदित होता है। और उसी निर्मल चेतना-दर्पण में यह संपूर्ण जगत "मैं ही यह सब हूँ" के अद्वैत भाव से चमकता है।',
    english:
      'The primal reflective pulse of Paramaśiva rises as luminous “I Am” (Aham); within that spotless mirror of Consciousness, the entire universe shines as nothing other than “All this indeed am I.”',
    wordMeanings: [
      { term: 'प्रथमविमर्शः', transliteration: 'prathamavimarśaḥ', meaning: 'the very first self-reflective throb', meaningHi: 'परमशिव का प्रथम आत्म-स्फुरण' },
      { term: 'अहमिति विमर्शः', transliteration: 'aham iti vimarśaḥ', meaning: 'primal Self-recognition as pure “I Am”', meaningHi: 'शुद्ध आत्म-चैतन्य का "अहम्" बोध' },
      { term: 'अहमेवेदं विश्वम्', transliteration: 'aham evedaṁ viśvam', meaning: 'all this cosmos is indeed I Myself', meaningHi: 'यह संपूर्ण विश्व मैं ही हूँ' },
      { term: 'चिद्दर्पणे विमले', transliteration: 'ciddarpaṇe vimale', meaning: 'in the spotless mirror of Consciousness', meaningHi: 'चेतना के निर्मल दर्पण में' },
    ],
    commentaryHi: '‘अहम्’ यहाँ संकीर्ण अहंकार नहीं, बल्कि शिव-शक्ति के पूर्ण संयोग से उत्पन्न असीम आत्म-चैतन्य है।',
    commentaryEn: 'In Śrī Vidyā Advaita, “Aham” (A = Śiva, Ha = Śakti) signifies boundless Self-awareness, never small ego.',
    practiceNote: 'Pause gently before saying “I”—feel the quiet spacious awareness prior to roles or labels.',
  },
  {
    id: 'kkv-4-mula',
    number: 'Kārikā 4',
    chapter: 'अहं-विमर्श एवं महाबिन्दुः',
    sourceCitation: 'Kāmakalāvilāsa · Kārikā 4',
    sanskrit:
      'परशिवरविकरनिकरे प्रतिफलति विमर्शदर्पणे विशदे ।\nप्रतिरुचिरुचिरे कुड्ये चित्तमये निविशते महाबिन्दुः ॥४॥',
    transliteration: '',
    hindi:
      'परमशिव रूपी सूर्य की किरण-पुंज जब विशुद्ध विमर्श रूपी दर्पण में प्रतिफलित होती है, तब वह महाबिन्दु प्रतिबिम्बित कांति से मनोहर चित्तरूपी भित्ति (कुड्य) पर प्रतिष्ठित होता है।',
    english:
      'When the rays of the Sun Paramaśiva are reflected in the spotless mirror of Vimarśa, the Great Bindu enters and shines upon the luminous wall of Consciousness (Citta).',
    commentaryHi: '',
    commentaryEn: '',
    practiceNote: '',
  },
  {
    id: 'kkv-5',
    number: 'Kārikā 5',
    chapter: 'अहं-विमर्श एवं महाबिन्दुः',
    sourceCitation: 'Kāmakalāvilāsa · Kārikā 5',
    sanskrit:
      'चित्तमयोऽहङ्कारः सुव्यक्ताहार्णसमरसाकारः ।\nशिवशक्तिमिथुनपिण्डः कवलीकृतभुवनमण्डलो जयति ॥५॥',
    transliteration: '',
    hindi:
      'चित्तमय दिव्य अहंकार—जो स्पष्ट रूप से अकार और हकार (अहम्) वर्णों की समरस एकता से बना है, शिव और शक्ति का अविभाज्य पिण्ड है तथा संपूर्ण भुवन-मण्डल को अपने भीतर समेटे हुए है—सर्वोत्कृष्ट विराजमान है।',
    english:
      'Supreme reigns that pure Conscious Self-awareness (Ahaṅkāra), clearly embodying the harmonious union of the letters A and Ha, the undivided mass of Śiva and Śakti, holding all worlds gathered within itself.',
    commentaryHi: '',
    commentaryEn: '',
    practiceNote: '',
  },
  {
    id: 'kkv-6',
    number: 'Kārikā 6 (Sita-Śoṇa Bindu)',
    chapter: 'अहं-विमर्श एवं महाबिन्दुः',
    sourceCitation: 'Kāmakalāvilāsa · Core Doctrine (Twin Bindu)',
    sanskrit:
      'सितशोणबिन्दुयुगलं विमर्शरूपं शिवस्य तत्परमम् ।\nतदुभयसमरसभावः कामकला नाम परदेवता प्रोक्ता ॥',
    transliteration:
      'Sita-śoṇa-binduyugalaṁ vimarśarūpaṁ śivasya tat paramam | tad-ubhaya-samarasabhāvaḥ kāmakalā nāma paradevatā proktā',
    hindi:
      'श्वेत बिन्दु (शिव-प्रकाश) और अरुण बिन्दु (शक्ति-विमर्श)—यह युगल रूप ही परम सत्य है। इन दोनों की अद्वैत समरस स्थिति को ही परादेवता "कामकला" कहा गया है।',
    english:
      'The twin Bindus—White (Śiva’s pure Light) and Crimson (Śakti’s vibrant Vimarśa)—form the supreme creative pair; their harmonious non-dual union is celebrated as Supreme Goddess Kāmakalā.',
    wordMeanings: [
      { term: 'सितबिन्दुः', transliteration: 'sita-binduḥ', meaning: 'white dot symbolizing Śiva-Prakāśa', meaningHi: 'श्वेत बिन्दु (शुद्ध शिव-प्रकाश)' },
      { term: 'शोणबिन्दुः', transliteration: 'śoṇa-binduḥ', meaning: 'crimson dot symbolizing Śakti-Vimarśa', meaningHi: 'अरुण बिन्दु (शक्ति-विमर्श)' },
      { term: 'समरसभावः', transliteration: 'samarasabhāvaḥ', meaning: 'undivided state of one shared taste', meaningHi: 'दोनों की अद्वैत समरस एकता' },
      { term: 'कामकला', transliteration: 'kāmakalā', meaning: 'creative union of cosmic Will and reflective Power', meaningHi: 'काम (इच्छा) और कला (शक्ति) की परादेवता' },
    ],
    commentaryHi: '‘कामकला’ शब्द में काम (महेश्वर-इच्छा) और कला (शक्ति-स्फुरण) का पूर्ण सामरस्य समाहित है।',
    commentaryEn: 'Explains why white and red intertwine in Śrī Vidyā iconography: luminous stillness united seamlessly with warm creative energy.',
    practiceNote: 'Hold clarity and warmth together rather than treating calm and vitality as opposites.',
  },
  {
    id: 'kkv-6-mula',
    number: 'Kārikā 6',
    chapter: 'अहं-विमर्श एवं महाबिन्दुः',
    sourceCitation: 'Kāmakalāvilāsa · Kārikā 6',
    sanskrit:
      'सितशोणबिन्दुयुगलं विविक्तशिवशक्तिसङ्कुचत्प्रसरम् ।\nवागर्थसृष्टिहेतुः परस्परानुप्रविष्टविस्पष्टम् ॥६॥',
    transliteration: '',
    hindi:
      'श्वेत और रक्त दो बिन्दुओं का युगल, जो परस्पर प्रविष्ट होकर सुस्पष्ट है, विशिष्ट शिव और शक्ति का संकुचित-प्रसरित रूप तथा वाणी और अर्थ की सृष्टि का मूल कारण है।',
    english:
      'The twin White and Red Bindus represent Śiva and Śakti as separate yet contracted and expanding; mutually interpenetrating and radiant, they are the source of all speech and meaning.',
    commentaryHi: '',
    commentaryEn: '',
    practiceNote: '',
  },
  {
    id: 'kkv-7',
    number: 'Kārikā 7 (Tri-Bindu Kāmakalā)',
    chapter: 'अहं-विमर्श एवं महाबिन्दुः',
    sourceCitation: 'Kāmakalāvilāsa · Core Doctrine (Sun-Moon-Fire)',
    sanskrit:
      'रविशशिशिखिनिजरूपा त्रितयसमावेशशालिनी सापि ।\nकामकला विख्याता त्रिकोणमध्ये महाबिन्दुः ॥',
    transliteration:
      'Ravi-śaśi-śikhi-nijarūpā tritaya-samāveśa-śālinī sāpi | kāmakalā vikhyātā trikoṇamadhye mahābinduḥ',
    hindi:
      'सूर्य (प्रकाश), चन्द्र (विमर्श) और अग्नि (संयोग)—इन तीनों के समरस समावेश से शोभित यही दिव्य शक्ति त्रिकोण के मध्य "महाबिन्दु" के रूप में "कामकला" नाम से विख्यात है।',
    english:
      'Shining as the triple harmony of Sun, Moon, and Fire—knower, known, and knowing—She stands revealed as Kāmakalā, the great central Bindu resting inside the innermost triangle.',
    wordMeanings: [
      { term: 'रविशशिशिखिनिजरूपा', transliteration: 'ravi-śaśi-śikhi-nijarūpā', meaning: 'inherently embodying Sun, Moon, and Fire', meaningHi: 'सूर्य, चन्द्र और अग्नि तीनों स्वरूपा' },
      { term: 'त्रितयसमावेशशालिनी', transliteration: 'tritaya-samāveśa-śālinī', meaning: 'radiant with the unified harmony of all three', meaningHi: 'तीनों के समरस समावेश से सुशोभित' },
      { term: 'त्रिकोणमध्ये', transliteration: 'trikoṇamadhye', meaning: 'at the center of the innermost sacred triangle', meaningHi: 'आंतरिक त्रिकोण के मध्य में' },
      { term: 'महाबिन्दुः', transliteration: 'mahābinduḥ', meaning: 'the supreme unmanifest center-point', meaningHi: 'समस्त सृष्टि का केन्द्रीय महाबिन्दु' },
    ],
    commentaryHi: 'यही तीन बिन्दु ऊपर सूर्य (मुख-बिन्दु) और नीचे चन्द्र-अग्नि (दो स्तन-बिन्दु) बनकर त्रिपुरसुन्दरी के ध्यान व श्रीचक्र त्रिकोण को जन्म देते हैं।',
    commentaryEn: 'Threefold Bindu geometry anchors both the meditative form of Tripurasundarī and the central Triangle of Śrī Cakra.',
    practiceNote: 'Notice the observer, observed, and act of noticing meeting inside one quiet center.',
  },
  {
    id: 'kkv-7-mula',
    number: 'Kārikā 7',
    chapter: 'अहं-विमर्श एवं महाबिन्दुः',
    sourceCitation: 'Kāmakalāvilāsa · Kārikā 7',
    sanskrit:
      'बिन्दुरहङ्कारात्मा रविरेतन्मिथुनसमरसाकारः ।\nकामः कमनीयतया कला च दहनेन्दुविग्रहौ बिन्दू ॥७॥',
    transliteration: '',
    hindi:
      'अहंकार-स्वरूप मिश्र बिन्दु सूर्य (रवि) है जो इस शिव-शक्ति युगल के समरस भाव से उत्पन्न है; कमनीय होने से वही "काम" है और अग्नि व चन्द्र रूप दो बिन्दु "कला" कहे जाते हैं।',
    english:
      'Bindu of the nature of pure Ahaṅkāra is the Sun born of the union of those two; from being the object of supreme love It is Kāma, while Kalā comprises the twin Bindus of Fire and Moon.',
    commentaryHi: '',
    commentaryEn: '',
    practiceNote: '',
  },
  {
    id: 'kkv-8',
    number: 'Kārikā 8',
    chapter: 'अहं-विमर्श एवं महाबिन्दुः',
    sourceCitation: 'Kāmakalāvilāsa · Kārikā 8',
    sanskrit:
      'इति कामकलाविद्या देवीचक्रक्रमात्मिका सेयम् ।\nविदिता येन स मुक्तो भवति महात्रिपुरसुन्दरीरूपः ॥८॥',
    transliteration: '',
    hindi:
      'इस प्रकार यह कामकला-विद्या भगवती और उनके श्रीचक्र के क्रम से अभिन्न है। जो साधक इसे तत्वतः जान लेता है, वह मुक्त होकर महात्रिपुरसुन्दरी-स्वरूप हो जाता है।',
    english:
      'Such is the Vidyā of Kāmakalā in the order of the Goddess and Her Cakra; whoever truly realizes this becomes liberated and one with Mahātripurasundarī.',
    commentaryHi: '',
    commentaryEn: '',
    practiceNote: '',
  },
  {
    id: 'kkv-9',
    number: 'Kārikā 9',
    chapter: 'नाद-तत्त्व एवं पञ्चमहाभूत-सृष्टिः',
    sourceCitation: 'Kāmakalāvilāsa · Kārikā 9',
    sanskrit:
      'स्फुरितादरुणाद्बिन्दोर्नादब्रह्माङ्कुरारवो व्यक्तः ।\nतस्माद्गगनसमीरणदहनोदकभूमिवर्णसम्भूतिः ॥९॥',
    transliteration: '',
    hindi:
      'स्फुरित हुए अरुण (रक्त) बिन्दु से नादब्रह्म का प्रथम अंकुर-रूपी शब्द व्यक्त हुआ, और उसी से आकाश, वायु, अग्नि, जल, पृथ्वी तथा समस्त वर्णमाला की उत्पत्ति हुई।',
    english:
      'From the pulsating Crimson Bindu arose the primal sound, the sprout of Nādabrahman; from that sprang space, air, fire, water, earth, and all the letters of the alphabet.',
    commentaryHi: '',
    commentaryEn: '',
    practiceNote: '',
  },
  {
    id: 'kkv-10',
    number: 'Kārikā 10',
    chapter: 'नाद-तत्त्व एवं पञ्चमहाभूत-सृष्टिः',
    sourceCitation: 'Kāmakalāvilāsa · Kārikā 10',
    sanskrit:
      'अथ विशदादपि बिन्दोर्गगनानिलवह्निवारिभूमिजनिः ।\nएतत्पञ्चकविकृति जगदिदमण्वाद्यजाण्डपर्यन्तम् ॥१०॥',
    transliteration: '',
    hindi:
      'इसी प्रकार विशुद्ध श्वेत बिन्दु से भी आकाश, वायु, अग्नि, जल और पृथ्वी का जन्म होता है; सूक्ष्म अणु से लेकर विशाल ब्रह्माण्ड तक यह संपूर्ण जगत इन्हीं पाँच भूतों का विवर्त है।',
    english:
      'From the pure White Bindu likewise arise ether, air, fire, water, and earth; this entire universe from the minutest atom to the cosmic egg is a transformation of these five elements.',
    commentaryHi: '',
    commentaryEn: '',
    practiceNote: '',
  },
  {
    id: 'kkv-11',
    number: 'Kārikā 11',
    chapter: 'नाद-तत्त्व एवं पञ्चमहाभूत-सृष्टिः',
    sourceCitation: 'Kāmakalāvilāsa · Kārikā 11',
    sanskrit:
      'बिन्दुद्वितयं यद्वद्भेदविहीनं परस्परं तद्वत् ।\nविद्यादेवतयोरपि न भेदलेशोऽस्ति वेद्यवेदकयोः ॥११॥',
    transliteration: '',
    hindi:
      'जिस प्रकार दोनों बिन्दु परस्पर किसी भी भेद से सर्वथा रहित हैं, उसी प्रकार वेद्य और वेदक रूप श्रीविद्या (मंत्र) तथा देवता के मध्य भी लेशमात्र भेद नहीं है।',
    english:
      'Just as the two Bindus are completely devoid of any mutual separation, so too is there not the slightest difference between Vidyā (mantra) and Devatā, the known and the knower.',
    commentaryHi: '',
    commentaryEn: '',
    practiceNote: '',
  },
  {
    id: 'kkv-12',
    number: 'Kārikā 12',
    chapter: 'त्रिबीज-त्रिपीठ-निरूपणम्',
    sourceCitation: 'Kāmakalāvilāsa · Kārikā 12',
    sanskrit:
      'वागर्थौ नित्ययुतौ परस्परं शक्तिशिवमयावेतौ ।\nसृष्टिस्थितिलयभेदौ त्रिधा विभक्तौ त्रिबीजरूपेण ॥१२॥',
    transliteration: '',
    hindi:
      'वाक् (शब्द) और अर्थ परस्पर नित्य संयुक्त तथा शिव-शक्तिमय हैं; सृष्टि, स्थिति और लय के भेद से वे ही तीन बीजों (कूटों) के रूप में त्रिधा विभक्त होते हैं।',
    english:
      'Word and meaning, eternally united as Śakti and Śiva, become threefold according to creation, preservation, and dissolution in the form of the three seed-syllables (Kūṭas).',
    commentaryHi: '',
    commentaryEn: '',
    practiceNote: '',
  },
  {
    id: 'kkv-13',
    number: 'Kārikā 13',
    chapter: 'त्रिबीज-त्रिपीठ-निरूपणम्',
    sourceCitation: 'Kāmakalāvilāsa · Kārikā 13',
    sanskrit:
      'माता मानं मेयं बिन्दुत्रयभिन्नबीजरूपाणि ।\nधामत्रयपीठत्रयशक्तित्रयभेदभावितान्यपि च ॥१३॥',
    transliteration: '',
    hindi:
      'माता (ज्ञाता), मान (ज्ञान) और मेय (ज्ञेय)—ये तीन बिन्दुओं के भिन्न बीजरूप हैं, जिन्हें तीन धाम (चन्द्र-सूर्य-अग्नि), तीन पीठ तथा तीन शक्तियों के भेद से जाना जाता है।',
    english:
      'Knower, knowing, and known are the distinct seed-forms of the three Bindus, contemplated through the threefold division of three Lights, three Pīṭhas, and three Śaktis.',
    commentaryHi: '',
    commentaryEn: '',
    practiceNote: '',
  },
  {
    id: 'kkv-14',
    number: 'Kārikā 14',
    chapter: 'त्रिबीज-त्रिपीठ-निरूपणम्',
    sourceCitation: 'Kāmakalāvilāsa · Kārikā 14',
    sanskrit:
      'तेषु क्रमेण लिङ्गत्रयं तद्वच्च मातृकात्रितयम् ।\nइत्थं त्रितयतुरीया तुरीयपीठादिभेदिनी विद्या ॥१४॥',
    transliteration: '',
    hindi:
      'उनमें क्रमशः तीन लिङ्ग तथा तीन मातृकाएँ स्थित हैं; इस प्रकार त्रिविध शरीर वाली वे तुरीयपीठ-स्वरूपा महाविद्या संपूर्ण प्रपञ्च को प्रकट व विलीन करने वाली हैं।',
    english:
      'In them abide sequentially the three Liṅgas and the three Mātṛkās; thus having a threefold form, the Vidyā is the fourth Pīṭha that unfolds and differentiates all.',
    commentaryHi: '',
    commentaryEn: '',
    practiceNote: '',
  },
  {
    id: 'kkv-15',
    number: 'Kārikā 15',
    chapter: 'पञ्चदशी-नित्या-तत्त्वम्',
    sourceCitation: 'Kāmakalāvilāsa · Kārikā 15',
    sanskrit:
      'शब्दस्पर्शौ रूपं रसगन्धौ चेति भूतसूक्ष्माणि ।\nव्यापकमाद्यं व्याप्यं तूत्तरमेव क्रमेण पञ्चदश ॥१५॥',
    transliteration: '',
    hindi:
      'शब्द, स्पर्श, रूप, रस और गन्ध—ये पाँच सूक्ष्म तन्मात्राएँ हैं; इनमें पूर्ववर्ती व्यापक और परवर्ती व्याप्य है, इस क्रम से उनके पन्द्रह गुण बनते हैं।',
    english:
      'Sound, touch, form, taste, and smell are the subtle elements; each preceding one pervades the succeeding, yielding in ordered progression fifteen distinct attributes.',
    commentaryHi: '',
    commentaryEn: '',
    practiceNote: '',
  },
  {
    id: 'kkv-16',
    number: 'Kārikā 16',
    chapter: 'पञ्चदशी-नित्या-तत्त्वम्',
    sourceCitation: 'Kāmakalāvilāsa · Kārikā 16',
    sanskrit:
      'पञ्चदशाक्षररूपा नित्या चैषा हि भौतिकाभिमता ।\nनित्याः शब्दादिगुणप्रभेदभिन्नास्तथानया व्याप्ताः ॥१६॥',
    transliteration: '',
    hindi:
      'यह पन्द्रह अक्षरों वाली महाविद्या भूत-संबद्ध उपास्य नित्या मानी गई है; तथा शब्द आदि गुणों के भेद से भिन्न पन्द्रहों नित्या देवियाँ इसी के द्वारा व्याप्त रहती हैं।',
    english:
      'This Nityā Vidyā of fifteen syllables is worshipped in relation to the subtle elements; and the fifteen Nityās distinguished by sound and the other qualities are all pervaded by Her.',
    commentaryHi: '',
    commentaryEn: '',
    practiceNote: '',
  },
  {
    id: 'kkv-17',
    number: 'Kārikā 17',
    chapter: 'पञ्चदशी-नित्या-तत्त्वम्',
    sourceCitation: 'Kāmakalāvilāsa · Kārikā 17',
    sanskrit:
      'नित्यास्तिथ्याकारास्तिथयश्च शिवशक्तिसमरसाकाराः ।\nदिवसनिशामय्यस्ताः श्रीवर्णास्तेऽपि तद्द्वयीरूपाः ॥१७॥',
    transliteration: '',
    hindi:
      'नित्याएँ तिथियों के रूप में हैं और तिथियाँ शिव-शक्ति के समरस स्वरूप हैं; वे दिन और रात (प्रकाश-विमर्श) से बनी हैं तथा श्रीविद्या के वर्ण भी उसी युगल स्वरूप हैं।',
    english:
      'The Nityās are of the nature of the fifteen lunar days, and those days embody the harmonious union of Śiva and Śakti; composed of day and night, the sacred mantra letters share that twofold light.',
    commentaryHi: '',
    commentaryEn: '',
    practiceNote: '',
  },
  {
    id: 'kkv-18',
    number: 'Kārikā 18',
    chapter: 'पञ्चदशी-नित्या-तत्त्वम्',
    sourceCitation: 'Kāmakalāvilāsa · Kārikā 18',
    sanskrit:
      'अज्व्यञ्जनबिन्दुत्रयसमष्टिभेदैर्विभाविताकारा ।\nषट्त्रिंशत्तत्त्वात्मा तत्त्वातीता च केवला विद्या ॥१८॥',
    transliteration: '',
    hindi:
      'स्वर, व्यञ्जन और तीन बिन्दुओं की समष्टि व व्यष्टि भेद से प्रकाशित स्वरूप वाली यह केवला श्रीविद्या छत्तीस तत्त्वों की आत्मा तथा तत्त्वातीत भी है।',
    english:
      'Revealed through the collective and distinct combinations of vowels, consonants, and the three Bindus, that sole Vidyā is both the soul of the thirty-six Tattvas and beyond all Tattvas.',
    commentaryHi: '',
    commentaryEn: '',
    practiceNote: '',
  },
  {
    id: 'kkv-19',
    number: 'Kārikā 19',
    chapter: 'पञ्चदशी-नित्या-तत्त्वम्',
    sourceCitation: 'Kāmakalāvilāsa · Kārikā 19',
    sanskrit:
      'विद्यापि तादृगात्मा सूक्ष्मा सा त्रिपुरसुन्दरी देवी ।\nविद्यावेद्यात्मकयोरत्यन्ताभेदमामनन्त्यार्याः ॥१९॥',
    transliteration: '',
    hindi:
      'वेद्या (आराध्या) सूक्ष्म भगवती त्रिपुरसुन्दरी भी वैसी ही स्वरूपा हैं; ज्ञानी जन श्रीविद्या (मंत्र) और वेद्या (देवी) के बीच अत्यंत अभेद का ही प्रतिपादन करते हैं।',
    english:
      'The Object of knowledge—subtle Goddess Tripurasundarī—is of the very same essence; realized sages proclaim total non-difference between the Vidyā and the Devatā it reveals.',
    commentaryHi: '',
    commentaryEn: '',
    practiceNote: '',
  },
  {
    id: 'kkv-20',
    number: 'Kārikā 20',
    chapter: 'श्रीचक्र-प्राकट्य एवं नाद-बिन्दुः',
    sourceCitation: 'Kāmakalāvilāsa · Kārikā 20',
    sanskrit:
      'या सान्तरोहरूपा परा महेशी त्रिभाविता सैव ।\nस्पष्टा पश्यन्त्यादित्रिमातृकात्मा चक्रतां याता ॥२०॥',
    transliteration: '',
    hindi:
      'जिन परा महेशी का आंतरिक स्वरूप मन और तर्क से परे है, वे ही पश्यन्ती, मध्यमा और वैखरी रूपी तीन मातृकाओं के रूप में त्रिवृत्त होकर स्पष्ट श्रीचक्र बन जाती हैं।',
    english:
      'She whose inner nature transcends discursive thought—the Supreme Queen Parā—manifesting threefold as the three Mātṛkās Paśyantī, Madhyamā, and Vaikharī, transforms into the sacred Śrī Cakra.',
    commentaryHi: '',
    commentaryEn: '',
    practiceNote: '',
  },
  {
    id: 'kkv-21',
    number: 'Kārikā 21',
    chapter: 'श्रीचक्र-प्राकट्य एवं नाद-बिन्दुः',
    sourceCitation: 'Kāmakalāvilāsa · Kārikā 21',
    sanskrit:
      'चक्रस्यापि महेश्या न भेदलेशोऽपि भाव्यते विबुधैः ।\nअनयोः सूक्ष्माकारा परैव स्थूलयोश्च न कापि भिदा ॥२१॥',
    transliteration: '',
    hindi:
      'विद्वान साधक श्रीचक्र और महेश्वरी के मध्य लेशमात्र भी भेद नहीं मानते; इन दोनों का सूक्ष्म रूप स्वयं पराशक्ति है और स्थूल रूप में भी दोनों में कोई भिन्नता नहीं है।',
    english:
      'The wise recognize not even a trace of difference between the Cakra and the Great Queen; Parā Herself is the subtle form of both, nor is there any duality in their manifested forms.',
    commentaryHi: '',
    commentaryEn: '',
    practiceNote: '',
  },
  {
    id: 'kkv-22',
    number: 'Śrī Cakra Krama',
    chapter: 'श्रीचक्र-प्राकट्य एवं नाद-बिन्दुः',
    sourceCitation: 'Śrī Vidyā / Cidvallī Tradition (Śrī Cakra Verse)',
    sanskrit:
      'बिन्दुत्रिकोणवसुकोणदशारयुग्म-\nमन्वस्रनागदलषोडशपत्रयुक्तम् ।\nवृत्तत्रयं च धरणीसदनत्रयं च\nश्रीचक्रमेतदुदितं परदेवतायाः ॥',
    transliteration:
      'Bindu-trikoṇa-vasukoṇa-daśārayugma-manvasra-nāgadala-ṣoḍaśapatrayuktam | vṛttatrayaṁ ca dharaṇīsadanatrayaṁ ca śrīcakram etad uditaṁ paradevatāyāḥ',
    hindi:
      'केन्द्रीय महाबिन्दु, त्रिकोण, अष्टकोण (वसुकोण), दो दशार चक्र, चतुर्दशार (मन्वस्र), अष्टदल (नागदल), षोडशदल कमल, तीन वृत्त और तीन भूपुर (धरणीसदन)—इस नौ-आवरण क्रम में परादेवता का दिव्य श्रीचक्र प्रकट होता है।',
    english:
      'Central Bindu, innermost Triangle, eight-angled ring, twin ten-angled circuits, fourteen-angled enclosure, eight-petalled lotus, sixteen-petalled lotus, three circles, and triple earth-rampart—thus shines forth the sacred Śrī Cakra of the Supreme Goddess.',
    wordMeanings: [
      { term: 'बिन्दुत्रिकोण', transliteration: 'bindu-trikoṇa', meaning: 'central Bindu within the innermost triangle', meaningHi: 'केन्द्रीय बिन्दु और प्रथम त्रिकोण' },
      { term: 'वसुकोणदशारयुग्म', transliteration: 'vasukoṇa-daśārayugma', meaning: 'eight-angled ring and twin ten-angled rings', meaningHi: 'अष्टकोण और दोनों दशार चक्र' },
      { term: 'मन्वस्र', transliteration: 'manvasra', meaning: 'fourteen-angled ring (14 Manus)', meaningHi: 'चतुर्दशार चक्र (१४ कोण)' },
      { term: 'नागदलषोडशपत्र', transliteration: 'nāgadala-ṣoḍaśapatra', meaning: 'eight-petalled and sixteen-petalled lotuses', meaningHi: 'अष्टदल व षोडशदल कमल' },
      { term: 'धरणीसदनत्रयम्', transliteration: 'dharaṇīsadanatrayam', meaning: 'the three outer square Bhūpura ramparts', meaningHi: 'बाहर के तीन भूपुर द्वार' },
    ],
    commentaryHi: 'वसन्ततिलका (१४ अक्षर) छंद में नादान्तरंग से बाह्य भूपुर तक श्रीचक्र की यह संपूर्ण नौ-आवरण संरचना साधक की अपनी अंतर्यात्रा का नक्शा है।',
    commentaryEn: 'Vasantatilakā verse mapping all nine concentric enclosures of Śrī Cakra from outer ground inward to Bindu.',
    practiceNote: 'Trace attention inward from outer body and room right back to quiet central presence.',
  },
  {
    id: 'kkv-22-mula',
    number: 'Kārikā 22',
    chapter: 'श्रीचक्र-प्राकट्य एवं नाद-बिन्दुः',
    sourceCitation: 'Kāmakalāvilāsa · Kārikā 22',
    sanskrit:
      'मध्यं चक्रस्य स्यात् परामयं बिन्दुतत्त्वमेवेदम् ।\nउच्छूनं तच्च यदा त्रिकोणरूपेण परिणतं स्पष्टम् ॥२२॥',
    transliteration: '',
    hindi:
      'श्रीचक्र का मध्यभाग पराशक्तिमय यही बिन्दु-तत्त्व है; जब वह उच्छून (उन्मुख) होता है, तब स्पष्ट रूप से मूल त्रिकोण के आकार में परिणत हो जाता है।',
    english:
      'The center of the Cakra is Parā, this very Bindu-tattva; when ready to evolve outward, it swells and manifests clearly as the innermost Triangle.',
    commentaryHi: '',
    commentaryEn: '',
    practiceNote: '',
  },
  {
    id: 'kkv-23',
    number: 'Kārikā 23',
    chapter: 'श्रीचक्र-प्राकट्य एवं नाद-बिन्दुः',
    sourceCitation: 'Kāmakalāvilāsa · Kārikā 23',
    sanskrit:
      'एतत्पश्यन्त्यादित्रितयनिदानं त्रिबीजरूपं च ।\nवामा ज्येष्ठा रौद्री चाम्बिकयानुत्तरांशभूताः स्युः ॥२३॥',
    transliteration: '',
    hindi:
      'यह त्रिकोण पश्यन्ती आदि तीन वाणियों का मूल कारण तथा तीन बीजों का स्वरूप है; अम्बिका सहित वामा, ज्येष्ठा और रौद्री तथा पराशक्ति इसके एक भाग के रूप में स्थित होती हैं।',
    english:
      'This triangle is the source of Paśyantī and the other powers as well as the three Bījas; Vāmā, Jyeṣṭhā, Raudrī, and Ambikā together form one aspect of this supreme order.',
    commentaryHi: '',
    commentaryEn: '',
    practiceNote: '',
  },
  {
    id: 'kkv-24',
    number: 'Kārikā 24',
    chapter: 'श्रीचक्र-प्राकट्य एवं नाद-बिन्दुः',
    sourceCitation: 'Kāmakalāvilāsa · Kārikā 24',
    sanskrit:
      'इच्छाज्ञानक्रियाशान्ताश्चैतास्तथोत्तरावयवाः ।\nव्यस्ताव्यस्तं तदर्णद्वयमिदमेकादशात्म पश्यन्ती ॥२४॥',
    transliteration: '',
    hindi:
      'इच्छा, ज्ञान, क्रिया और शान्ता—ये इसके उत्तर अवयव हैं; व्यस्त और समष्टि रूप अकार-हकार वर्ण-द्वय से युक्त यह ग्यारह रूप वाली पश्यन्ती शक्ति है।',
    english:
      'Icchā, Jñāna, Kriyā, and Śāntā constitute the further limbs; together with the letters A and Ha taken both distinctly and collectively, this elevenfold fullness is Paśyantī.',
    commentaryHi: '',
    commentaryEn: '',
    practiceNote: '',
  },
  {
    id: 'kkv-25',
    number: 'Kārikā 25',
    chapter: 'श्रीचक्र-प्राकट्य एवं नाद-बिन्दुः',
    sourceCitation: 'Kāmakalāvilāsa · Kārikā 25',
    sanskrit:
      'एवं कामकलात्मा त्रिबिन्दुतत्त्वस्वरूपवर्णमयी ।\nसेयं त्रिकोणरूपं याता त्रिगुणस्वरूपिणी माता ॥२५॥',
    transliteration: '',
    hindi:
      'इस प्रकार कामकला-स्वरूपा और तीन बिन्दु-तत्त्वों व वर्णों से युक्त वे त्रिगुणात्मिका माता स्वयं त्रिकोण के रूप में परिणत होती हैं।',
    english:
      'Thus identical with Kāmakalā and the three Bindus whose essence is the sacred letters, the Mother radiant as the three Guṇas assumes the form of the Triangle.',
    commentaryHi: '',
    commentaryEn: '',
    practiceNote: '',
  },
  {
    id: 'kkv-26',
    number: 'Kārikā 26',
    chapter: 'पश्यन्ती-मध्यमा-वैखरी-विवेकः',
    sourceCitation: 'Kāmakalāvilāsa · Kārikā 26',
    sanskrit:
      'एका परा तदन्या वामादिव्यष्टिमातृसृष्ट्यात्मा ।\nतेन नवात्मा जाता माता सा मध्यमाभिधानाभ्याम् ॥२६॥',
    transliteration: '',
    hindi:
      'एक पराशक्ति से भिन्न जो पश्यन्ती है, वह वामा आदि व्यष्टि मातृकाओं की सृष्टि करने वाली होने से नौ रूपों वाली माता हुई; आगे वही दो नामों वाली मध्यमा वाक् कहलाती है।',
    english:
      'Beyond the unitary Parā stands Paśyantī, the creative self yielding the nine individual Mothers Vāmā and the rest; next shines Mother Madhyamā known under two designations.',
    commentaryHi: '',
    commentaryEn: '',
    practiceNote: '',
  },
  {
    id: 'kkv-27',
    number: 'Kārikā 27',
    chapter: 'पश्यन्ती-मध्यमा-वैखरी-विवेकः',
    sourceCitation: 'Kāmakalāvilāsa · Kārikā 27',
    sanskrit:
      'द्विविधा हि मध्यमा सा सूक्ष्मा स्थूलाकृतिः स्थिता सूक्ष्मा ।\nनवनादमयी स्थूला नववर्गात्मा च भूतलिप्याख्या ॥२७॥',
    transliteration: '',
    hindi:
      'वह मध्यमा दो प्रकार की है—सूक्ष्म और स्थूल। सूक्ष्म मध्यमा नौ नादों से बनी नित्य सत्ता है, और स्थूल मध्यमा भूतलिपि कहलाने वाले नौ अक्षर-वर्गों के रूप में है।',
    english:
      'Madhyamā is twofold, subtle and gross in form: the subtle abides as the ninefold inner Nāda, while the gross consists of the nine letter-groups known as Bhūtalipi.',
    commentaryHi: '',
    commentaryEn: '',
    practiceNote: '',
  },
  {
    id: 'kkv-28',
    number: 'Kārikā 28',
    chapter: 'पश्यन्ती-मध्यमा-वैखरी-विवेकः',
    sourceCitation: 'Kāmakalāvilāsa · Kārikā 28',
    sanskrit:
      'आद्या कारणमन्या कार्यं त्वनयोर्यतस्ततो हेतोः ।\nसैवेयं नहि भेदस्तादात्म्यं हेतुहेतुमदभीष्टम् ॥२८॥',
    transliteration: '',
    hindi:
      'दोनों में प्रथम (सूक्ष्म मध्यमा) कारण है और दूसरी (स्थूल मध्यमा) कार्य है; अतः इन दोनों में कोई भेद नहीं, क्योंकि कारण और कार्य के मध्य तादात्म्य संबंध ही मान्य है।',
    english:
      'The subtle is the cause and the gross is the effect; therefore the latter is verily identical with the former—there is no division, for cause and effect are eternally one.',
    commentaryHi: '',
    commentaryEn: '',
    practiceNote: '',
  },
  {
    id: 'kkv-29',
    number: 'Kārikā 29',
    chapter: 'श्रीचक्र-आवरण-विकासः',
    sourceCitation: 'Kāmakalāvilāsa · Kārikā 29',
    sanskrit:
      'शषसपवर्गमयं तद्वसुकोणं मध्यकोणविस्तारः ।\nनवकोणं मध्यं चेत्यस्मिंश्चिद्दीपदीपिते दशके ॥२९॥',
    transliteration: '',
    hindi:
      'श, ष, स और प-वर्ग के आठ अक्षरों वाला वसुकोण (अष्टकोण) चक्र मध्य त्रिकोण का ही विस्तार है; वे नौ कोण और मध्य बिन्दु मिलकर दस होते हैं जो चिद्दीप (चैतन्य-ज्योति) से दीप्त हैं।',
    english:
      'The eight-angled circuit composed of Śa, Ṣa, Sa and the Pa-group is an expansion of the middle triangle; those nine triangles with the central Bindu form a tenfold group illumined by the light of Consciousness.',
    commentaryHi: '',
    commentaryEn: '',
    practiceNote: '',
  },
  {
    id: 'kkv-30',
    number: 'Kārikā 30',
    chapter: 'श्रीचक्र-आवरण-विकासः',
    sourceCitation: 'Kāmakalāvilāsa · Kārikā 30',
    sanskrit:
      'तच्छायाद्वितयमिदं दशारचक्रद्वयात्मना विततम् ।\nत ट च कवर्गचतुष्टयविलसनविस्पष्टकोणविस्तारम् ॥३०॥',
    transliteration: '',
    hindi:
      'उस तेजोमय दशकमण्डल की दो आभाएँ (छायाएँ) अन्तर्दशार और बहिर्दशार रूपी दो दशकोण चक्रों के रूप में फैली हैं, जिनके कोण त, ट, च और क-वर्ग के स्पष्ट अक्षर-समूहों से शोभित हैं।',
    english:
      'Its twofold radiance spreads forth as the twin ten-triangled circuits, whose corners clearly shine through the unfolding of the four consonant groups Ta, Ṭa, Ca, and Ka.',
    commentaryHi: '',
    commentaryEn: '',
    practiceNote: '',
  },
  {
    id: 'kkv-31',
    number: 'Kārikā 31',
    chapter: 'श्रीचक्र-आवरण-विकासः',
    sourceCitation: 'Kāmakalāvilāsa · Kārikā 31',
    sanskrit:
      'एतच्चक्रचतुष्कप्रभासमेतं दशारपरिणामः ।\nआदिस्वरगणगतचतुर्दशवर्णमयं चतुर्दशारमभूत् ॥३१॥',
    transliteration: '',
    hindi:
      'इन चार चक्रों की प्रभा से युक्त वह बहिर्दशार का परिणत रूप अकारादि चौदह स्वरों के वर्णों से निर्मित चौदह कोणों वाला चतुर्दशार चक्र प्रकट हुआ।',
    english:
      'Uniting with the radiance of these four circuits, that tenfold evolution blossomed into the fourteen-angled enclosure constituted by the fourteen primary vowels beginning with A.',
    commentaryHi: '',
    commentaryEn: '',
    practiceNote: '',
  },
  {
    id: 'kkv-32',
    number: 'Kārikā 32',
    chapter: 'श्रीचक्र-आवरण-विकासः',
    sourceCitation: 'Kāmakalāvilāsa · Kārikā 32',
    sanskrit:
      'परया पश्यन्त्यापि च मध्यमया स्थूलवर्णरूपिण्या ।\nआभिरेकोनपञ्चाशदक्षरात्मा वैखरी जाता ॥३२॥',
    transliteration: '',
    hindi:
      'परा, पश्यन्ती और स्थूल वर्णों के रूप में स्थित मध्यमा—इन तीनों के द्वारा पचास (ऊनपञ्चाशत्/अकारादि-क्षान्त) अक्षरों की समष्टि-स्वरूपा वैखरी वाक् उत्पन्न हुई।',
    english:
      'Through Parā, Paśyantī, and Madhyamā in Her gross unuttered letter-aspect—by these three arose Vaikharī comprising the complete garland of sacred letters.',
    commentaryHi: '',
    commentaryEn: '',
    practiceNote: '',
  },
  {
    id: 'kkv-33',
    number: 'Kārikā 33',
    chapter: 'श्रीचक्र-आवरण-विकासः',
    sourceCitation: 'Kāmakalāvilāsa · Kārikā 33',
    sanskrit:
      'कादिभिरष्टभिरुपचितमष्टदलाब्जं च वैखरीवर्गैः ।\nस्वरगणसमुदितमेतद् द्व्यष्टदलाम्भोरुहं च सञ्चिन्त्यम् ॥३३॥',
    transliteration: '',
    hindi:
      'वैखरी के क-वर्गादि आठ वर्गों से व्याप्त अष्टदल कमल तथा समस्त स्वरगण से सुशोभित सोलह पंखुड़ियों वाले षोडशदल कमल का सदा चिन्तन करना चाहिए।',
    english:
      'Always meditate upon the eight-petalled lotus filled with the eight Vaikharī letter-groups beginning with Ka, as well as the sixteen-petalled lotus radiant with all the vowels.',
    commentaryHi: '',
    commentaryEn: '',
    practiceNote: '',
  },
  {
    id: 'kkv-34',
    number: 'Kārikā 34',
    chapter: 'श्रीचक्र-आवरण-विकासः',
    sourceCitation: 'Kāmakalāvilāsa · Kārikā 34',
    sanskrit:
      'बिन्दुत्रयमयतेजस्त्रितयविकारं च तानि वृत्तानि ।\nभूबिम्बत्रयमेतत् पश्यन्त्यादित्रिमातृविश्रान्तिः ॥३४॥',
    transliteration: '',
    hindi:
      'वे तीन वृत्त तीन बिन्दुओं के सूर्य-चन्द्र-अग्नि रूप तेज-त्रय का विकार हैं; और बाहर के तीन भूपुर (भूबिम्ब) पश्यन्ती आदि तीन मातृकाओं की विश्रांति-भूमि हैं।',
    english:
      'Those three surrounding circles are transformations of the threefold light of the three Bindus; and the triple square earth-enclosure is the resting place of the three Mothers Paśyantī, Madhyamā, and Vaikharī.',
    commentaryHi: '',
    commentaryEn: '',
    practiceNote: '',
  },
  {
    id: 'kkv-35',
    number: 'Kārikā 35',
    chapter: 'आवरण-देवता-विवरणम्',
    sourceCitation: 'Kāmakalāvilāsa · Kārikā 35',
    sanskrit:
      'क्रमणं पदविक्षेपः क्रमोदयस्तेन कथ्यते द्वेधा ।\nआवरणं गुरुपङ्क्तिद्वयमिदमम्बापदाम्बुजप्रसरः ॥३५॥',
    transliteration: '',
    hindi:
      'क्रमण अर्थात् पद-विन्यास (गमन) दो प्रकार का कहा गया है—आवरण-देवता मण्डल तथा गुरु-परम्परा की पंक्ति। ये दोनों ही जगदम्बा के चरणकमलों के दिव्य प्रसर हैं।',
    english:
      'Creative unfolding is spoken of as twofold: the circuit of Avaraṇa deities and the lineage of Gurus—both together are the luminous radiance spreading from the Mother’s lotus feet.',
    commentaryHi: '',
    commentaryEn: '',
    practiceNote: '',
  },
  {
    id: 'kkv-36',
    number: 'Kārikā 36',
    chapter: 'आवरण-देवता-विवरणम्',
    sourceCitation: 'Kāmakalāvilāsa · Kārikā 36',
    sanskrit:
      'सेयं परा महेशी चक्राकारेण परिणमेत यदा ।\nतद्देहावयवानां परिणतिरावरणदेवताः सर्वाः ॥३६॥',
    transliteration: '',
    hindi:
      'जब वे परा महेश्वरी स्वयं श्रीचक्र के आकार में परिणत होती हैं, तब उन्हीं के दिव्य अंगों का परिणत रूप समस्त आवरण-देवताएँ बन जाती हैं।',
    english:
      'When that Supreme Queen Parā transforms Herself into the form of the Śrī Cakra, all the surrounding Avaraṇa deities emerge as transformations of the limbs of Her own radiant body.',
    commentaryHi: '',
    commentaryEn: '',
    practiceNote: '',
  },
  {
    id: 'kkv-37',
    number: 'Kārikā 37',
    chapter: 'आवरण-देवता-विवरणम्',
    sourceCitation: 'Kāmakalāvilāsa · Kārikā 37',
    sanskrit:
      'आसीना बिन्दुमये चक्रे सा त्रिपुरसुन्दरी देवी ।\nकामेश्वराङ्कनिलया कलया चन्द्रस्य कल्पितोत्तंसा ॥३७॥',
    transliteration: '',
    hindi:
      'वे भगवती त्रिपुरसुन्दरी बिन्दुमय सर्वानन्दमय चक्र में आसीन हैं, भगवान कामेश्वर की गोद में विराजती हैं तथा चन्द्रमा की कोमल कला को अपना मुकुट-आभूषण बनाए हुए हैं।',
    english:
      'Seated in the central Bindu-cakra, Goddess Tripurasundarī rests upon the lap of Lord Kāmeśvara, wearing a radiant crescent of the moon as the crown upon Her brow.',
    commentaryHi: '',
    commentaryEn: '',
    practiceNote: '',
  },
  {
    id: 'kkv-38',
    number: 'Kārikā 38',
    chapter: 'आवरण-देवता-विवरणम्',
    sourceCitation: 'Kāmakalāvilāsa · Kārikā 38',
    sanskrit:
      'पाशाङ्कुशेक्षुचापप्रसूनशरपञ्चकाञ्चितस्वकरा ।\nबालारुणारुणाङ्गी शशिभानुकृशानुलोचनत्रितया ॥३८॥',
    transliteration: '',
    hindi:
      'उनके चार कर पाश, अंकुश, इक्षु-धनुष और पाँच पुष्प-बाणों से सुशोभित हैं; प्रातःकालीन बाल-सूर्य सी अरुण आभा वाली उन देवी के तीन नेत्र चन्द्र, सूर्य और अग्नि हैं।',
    english:
      'Her hands hold the noose, goad, sugarcane bow, and five flowery arrows; crimson-glowing like the rising dawn sun, Her three eyes are Moon, Sun, and Fire.',
    commentaryHi: '',
    commentaryEn: '',
    practiceNote: '',
  },
  {
    id: 'kkv-39',
    number: 'Kārikā 39',
    chapter: 'आवरण-देवता-विवरणम्',
    sourceCitation: 'Kāmakalāvilāsa · Kārikā 39',
    sanskrit:
      'तन्मिथुनं गुणभेदादास्ते बिन्दुत्रयात्मके त्र्यश्रे ।\nकामेशीमित्रेशप्रमुखद्वन्द्वत्रयात्मना विततम् ॥३९॥',
    transliteration: '',
    hindi:
      'वह दिव्य शिव-शक्ति युगल गुण-भेद से तीन बिन्दुओं वाले मूल त्रिकोण में कामेश्वरी-मित्रेश्वरी आदि तीन युगल-मूर्तियों के रूप में व्याप्त होकर विराजमान रहता है।',
    english:
      'That Supreme Couple abides within the triangle of three Bindus, unfolding through difference of aspect as the three divine pairs led by Kāmeśī and Mitreśa.',
    commentaryHi: '',
    commentaryEn: '',
    practiceNote: '',
  },
  {
    id: 'kkv-40',
    number: 'Kārikā 40',
    chapter: 'आवरण-देवता-विवरणम्',
    sourceCitation: 'Kāmakalāvilāsa · Kārikā 40',
    sanskrit:
      'वसुकोणनिवासिन्यो यास्ताः सन्ध्यारुणा वशिन्याद्याः ।\nपुर्यष्टकमेवेदं चक्रतनोः संविदात्मनो देव्याः ॥४०॥',
    transliteration: '',
    hindi:
      'अष्टकोण चक्र में निवास करने वाली सन्ध्या-समान अरुण वर्ण की जो वशिनी आदि आठ वाग्देवताएँ हैं, वे संविदात्मिका चक्र-स्वरूपा देवी का सूक्ष्म पुर्यष्टक-शरीर ही हैं।',
    english:
      'Those eight Goddesses Vāśinī and the rest, radiant as evening twilight within the eight-angled ring, constitute the subtle eightfold body (Puryaṣṭaka) of Consciousness-embodied Devī.',
    commentaryHi: '',
    commentaryEn: '',
    practiceNote: '',
  },
  {
    id: 'kkv-41',
    number: 'Kārikā 41',
    chapter: 'आवरण-देवता-विवरणम्',
    sourceCitation: 'Kāmakalāvilāsa · Kārikā 41',
    sanskrit:
      'तद्विषयवृत्तयस्ताः सर्वज्ञादिस्वरूपमापन्नाः ।\nअन्तर्दशारनिलया लसन्ति शरदिन्दुसुन्दराकाराः ॥४१॥',
    transliteration: '',
    hindi:
      'उन्हीं की विषय-वृत्तियाँ सर्वज्ञा आदि दस शक्तियों के रूप को प्राप्त होकर अन्तर्दशार चक्र में शरद पूर्णिमा के चन्द्रमा समान सुंदर व शुभ्र आभा से सुशोभित हैं।',
    english:
      'Her inward cognitive functions, assuming the forms of Sarvajñā and the other Yoginīs, shine within the inner ten-angled enclosure, fair and luminous as the autumn moon.',
    commentaryHi: '',
    commentaryEn: '',
    practiceNote: '',
  },
  {
    id: 'kkv-42',
    number: 'Kārikā 42',
    chapter: 'आवरण-देवता-विवरणम्',
    sourceCitation: 'Kāmakalāvilāsa · Kārikā 42',
    sanskrit:
      'तद्बाह्यपङ्क्तिकोणेषु योगिन्यः सर्वसिद्धिदाः पूर्वाः ।\nदेवीधीकर्मेन्द्रियविषयमय्यो विशदवेशभूषाढ्याः ॥४२॥',
    transliteration: '',
    hindi:
      'उससे बाहर बहिर्दशार के दस कोणों में सर्वसिद्धिप्रदा आदि योगिनियाँ हैं, जो देवी की पाँच ज्ञानेन्द्रिय और पाँच कर्मेन्द्रिय-विषयों की स्वरूपा तथा स्वच्छ वेश-भूषा से अलंकृत हैं।',
    english:
      'In the corners of the outer ten-angled ring shine the Yoginīs headed by Sarvasiddhipradā—embodying the Devī’s ten sense-spheres, adorned in pure white raiment and jewels.',
    commentaryHi: '',
    commentaryEn: '',
    practiceNote: '',
  },
  {
    id: 'kkv-43',
    number: 'Kārikā 43',
    chapter: 'आवरण-देवता-विवरणम्',
    sourceCitation: 'Kāmakalāvilāsa · Kārikā 43',
    sanskrit:
      'भुवनारचक्रभवना देवीमनुकरणविवरणस्फुरणाः ।\nसन्ध्यासवर्णवसनाः सञ्चिन्त्याः सम्प्रदाययोगिन्यः ॥४३॥',
    transliteration: '',
    hindi:
      'चौदह भुवनों के समान चतुर्दशार चक्र में वास करने वाली, देवी के चौदह करणों की स्फुरणा-स्वरूपा और सन्ध्या-वर्णा वस्त्र धारण करने वाली सम्प्रदाय-योगिनियों का चिन्तन करना चाहिए।',
    english:
      'Abiding in the fourteen-angled circuit, flashing forth as the Goddess’s fourteen instruments of perception and dressed in twilight-crimson robes, the Sampradāya-yoginīs are to be meditated upon.',
    commentaryHi: '',
    commentaryEn: '',
    practiceNote: '',
  },
  {
    id: 'kkv-44',
    number: 'Kārikā 44',
    chapter: 'आवरण-देवता-विवरणम्',
    sourceCitation: 'Kāmakalāvilāsa · Kārikā 44',
    sanskrit:
      'अव्यक्तमहदहङ्कृतितन्मात्रास्वीकृताङ्गनाकाराः ।\nद्विरदच्छदनसरोजे जयन्ति गुप्ततरयोगिनीसंज्ञाः ॥४४॥',
    transliteration: '',
    hindi:
      'अव्यक्त (प्रकृति), महत्, अहंकार और पाँच तन्मात्राएँ—ये आठ तत्त्व कमनीय नारी-रूप धारण कर अष्टदल कमल में "गुप्ततर योगिनी" नाम से सर्वोत्कृष्ट विराजमान हैं।',
    english:
      'Avyakta, Mahat, Ahaṅkāra, and the five Tanmātrās, assuming lovely feminine forms, shine victorious as the Guptatara-yoginīs upon the eight-petalled lotus.',
    commentaryHi: '',
    commentaryEn: '',
    practiceNote: '',
  },
  {
    id: 'kkv-45',
    number: 'Kārikā 45',
    chapter: 'आवरण-देवता-विवरणम्',
    sourceCitation: 'Kāmakalāvilāsa · Kārikā 45',
    sanskrit:
      'भूतानीन्द्रियदशकं मनश्च देव्या विकारषोडशकम् ।\nकामाकर्षिण्यादिस्वरूपतः षोडशारमध्यास्ते ॥४५॥',
    transliteration: '',
    hindi:
      'पाँच महाभूत, दस इन्द्रियाँ और मन—देवी के ये सोलह विकार कामाकर्षिणी आदि सोलह नित्या-शक्तियों के रूप में षोडशदल पद्म में अधिष्ठित हैं।',
    english:
      'The five elements, ten senses, and mind form the sixteen modifications of the Goddess; as Kāmākarṣiṇī and her fifteen companions, they occupy the sixteen-petalled lotus.',
    commentaryHi: '',
    commentaryEn: '',
    practiceNote: '',
  },
  {
    id: 'kkv-46',
    number: 'Kārikā 46',
    chapter: 'आवरण-देवता-विवरणम्',
    sourceCitation: 'Kāmakalāvilāsa · Kārikā 46',
    sanskrit:
      'मुद्रास्त्रिखण्डया सह संविन्मय्यः समुच्छ्रिताः सर्वाः ।\nआदिमहीगृहवासा भासा बालार्ककान्तिभिः सदृशाः ॥४६॥',
    transliteration: '',
    hindi:
      'त्रिखण्डा मुद्रा सहित समस्त चिन्मयी मुद्रा-शक्तियाँ भूपुर के प्रथम (आंतरिक) प्रकोष्ठ में प्रातःकालीन बाल-सूर्य जैसी तेजस्वी कांति से उद्भासित हैं।',
    english:
      'All the Mudrā-śaktis led by Trikhaṇḍā—pure Consciousness in dynamic seal—shine brilliantly in the innermost enclosure of the Bhūpura, radiant as the morning sun.',
    commentaryHi: '',
    commentaryEn: '',
    practiceNote: '',
  },
  {
    id: 'kkv-47',
    number: 'Kārikā 47',
    chapter: 'आवरण-देवता-विवरणम्',
    sourceCitation: 'Kāmakalāvilāsa · Kārikā 47',
    sanskrit:
      'आधारनवकमस्या नवचक्रत्वेन परिणतं येन ।\nनवनाथशक्तयोऽपि च मुद्राकारेण परिणताश्चक्रे ॥४७॥',
    transliteration: '',
    hindi:
      'जिसके द्वारा साधक के शरीर स्थित नौ आधार श्रीचक्र के नौ चक्रों में परिणत हो जाते हैं, उसी से नौ नाथों की शक्तियाँ भी चक्र में मुद्राओं के रूप में परिणत हो जाती हैं।',
    english:
      'By whom the Goddess’s nine inner centers in the worshipper are transformed into the nine Cakras, the powers of the nine Nāthas likewise appear as the nine Mudrās within the Cakra.',
    commentaryHi: '',
    commentaryEn: '',
    practiceNote: '',
  },
  {
    id: 'kkv-48',
    number: 'Kārikā 48',
    chapter: 'आवरण-देवता-विवरणम्',
    sourceCitation: 'Kāmakalāvilāsa · Kārikā 48',
    sanskrit:
      'अस्यास्त्वगादिसप्तकमाकारश्चैवमष्टकं स्पष्टम् ।\nब्राह्म्यादिमातृरूपं मध्यमभूबिम्बमेतदध्यास्ते ॥४८॥',
    transliteration: '',
    hindi:
      'देवी की त्वचा आदि सप्त धातुएँ और आठवाँ उनका स्वरूप—यह अष्टक स्पष्ट रूप से ब्राह्मी आदि आठ मातृकाओं के रूप में मध्यम भूपुर-रेखा पर निवास करता है।',
    english:
      'Her seven bodily constituents beginning with skin together with Her eighth outer form manifest as the eight Mothers—Brāhmī and the rest—abiding in the middle tier of the Bhūpura.',
    commentaryHi: '',
    commentaryEn: '',
    practiceNote: '',
  },
  {
    id: 'kkv-49',
    number: 'Kārikā 49',
    chapter: 'आवरण-देवता-विवरणम्',
    sourceCitation: 'Kāmakalāvilāsa · Kārikā 49',
    sanskrit:
      'अणिमादिभूतयोऽस्याः स्वीकृतकमनीयकामिनीरूपाः ।\nविद्यान्तरफलभूता गुणभावेनान्त्यभूनिकेतनगाः ॥४९॥',
    transliteration: '',
    hindi:
      'इनकी अणिमा आदि अष्ट सिद्धियाँ कमनीय कामिनी-रूप धारण कर अन्य विद्याओं के फल-रूप तथा गौण भाव से भूपुर के बाह्यतम (अन्त्य) प्रकोष्ठ में स्थित हैं।',
    english:
      'Her eight siddhis—Aṇimā and the rest—assuming lovely feminine forms as fruits of lesser contemplations, occupy a secondary place in the outermost rampart of the Bhūpura.',
    commentaryHi: '',
    commentaryEn: '',
    practiceNote: '',
  },
  {
    id: 'kkv-50',
    number: 'Kārikā 50',
    chapter: 'गुरु-मन्त्र-स्वात्म-ऐक्यम्',
    sourceCitation: 'Kāmakalāvilāsa · Kārikā 50',
    sanskrit:
      'परमानन्दानुभवः परमगुरुर्निर्विशेषबिन्द्वात्मा ।\nस पुनः क्रमेण भिन्नः कामेशत्वं ययौ विमर्शांशात् ॥५०॥',
    transliteration: '',
    hindi:
      'परमानंद का अनुभव कराने वाले परमगुरु स्वयं निर्विशेष महाबिन्दु-स्वरूप परमशिव हैं; वे ही विमर्श-अंश से क्रमशः विभक्त होकर कामेश्वर-भाव को प्राप्त हुए।',
    english:
      'Pure experience of supreme bliss, the Highest Guru is identical with the undifferentiated Bindu; through His own Vimarśa-power He gracefully differentiates and shines as Lord Kāmeśvara.',
    commentaryHi: '',
    commentaryEn: '',
    practiceNote: '',
  },
  {
    id: 'kkv-51',
    number: 'Kārikā 51',
    chapter: 'गुरु-मन्त्र-स्वात्म-ऐक्यम्',
    sourceCitation: 'Kāmakalāvilāsa · Kārikā 51',
    sanskrit:
      'आसीनः श्रीपीठे कृतयुगकाले गुरुः शिवो विद्याम् ।\nतस्यै ददौ स्वशक्त्यै कामेश्वर्यै विमर्शरूपिण्यै ॥५१॥',
    transliteration: '',
    hindi:
      'सत्ययुग के आरम्भ में श्रीपीठ (उड्डियानपीठ) पर विराजमान आदि-गुरु शिव ने विमर्श-रूपिणी अपनी ही स्वात्म-शक्ति कामेश्वरी को यह परम श्रीविद्या प्रदान की।',
    english:
      'Seated upon the sacred Śrīpīṭha at the dawn of the Kṛta Age, Śiva as First Guru imparted this Supreme Vidyā to His own Śakti, Vimarśa-embodied Kāmeśvarī.',
    commentaryHi: '',
    commentaryEn: '',
    practiceNote: '',
  },
  {
    id: 'kkv-52',
    number: 'Kārikā 52',
    chapter: 'गुरु-मन्त्र-स्वात्म-ऐक्यम्',
    sourceCitation: 'Kāmakalāvilāsa · Kārikā 52',
    sanskrit:
      'सापीशा मित्रेशमुख्यान् स्वांशाञ्ज्येष्ठमध्यबालाख्यान् ।\nचित्प्राणविषयरूपांस्त्रेतादियुगादिकारणत्रिगुरून् ॥५२॥',
    transliteration: '',
    hindi:
      'उन ईश्वरी ने भी चित्, प्राण और विषय स्वरूप वाले अपने अंशों—मित्रेश आदि ज्येष्ठ, मध्य और बाल संज्ञक—त्रेतादि युगों के आदि-गुरु तीनों नाथों को उत्पन्न किया।',
    english:
      'That Sovereign Goddess in turn manifested from Herself the three primal Gurus of the Tretā, Dvāpara, and Kali ages—Eldest, Middle, and Youngest, led by Mitreśa—embodying Consciousness, Prāṇa, and world-experience.',
    commentaryHi: '',
    commentaryEn: '',
    practiceNote: '',
  },
  {
    id: 'kkv-53',
    number: 'Kārikā 53',
    chapter: 'गुरु-मन्त्र-स्वात्म-ऐक्यम्',
    sourceCitation: 'Kāmakalāvilāsa · Kārikā 53',
    sanskrit:
      'बीजत्रितयाधिपतीन् परीक्ष्य विद्यां प्रकाशयामास ।\nएतैरौघत्रितयम् अनुग्रहीतुं गुरुक्रमो गदितः ॥५३॥',
    transliteration: '',
    hindi:
      'तीनों बीजों के अधिपति उन तीन गुरुओं की परीक्षा लेकर भगवती ने विद्या प्रकाशित की, जिससे वे दिव्य, सिद्ध और मानव तीनों ओघों पर अनुग्रह करें—यही गुरु-परम्परा का क्रम कहा गया है।',
    english:
      'Testing those lords of the three seed-syllables, She illumined the Vidyā in them so they might bless the threefold lineage of Divine, Siddha, and Human teachers—thus is the Guru-krama declared.',
    commentaryHi: '',
    commentaryEn: '',
    practiceNote: '',
  },
  {
    id: 'kkv-54',
    number: 'Kārikā 54',
    chapter: 'गुरु-मन्त्र-स्वात्म-ऐक्यम्',
    sourceCitation: 'Kāmakalāvilāsa · Kārikā 54',
    sanskrit:
      'उदितः पुण्यानन्दादिति कामकलाङ्गनाविलासोऽयम् ।\nपरशिवभुजङ्गभावाकर्षणहर्षाय कल्पते नित्यम् ॥५४॥',
    transliteration: '',
    hindi:
      'पुण्यानन्द के हृदय से उद्भूत यह "कामकला-विलास" रूपी कामकला-सुन्दरी का दिव्य विलास नित्य ही रसिक परमशिव के चित्त को आकृष्ट कर उन्हें परमानन्द प्रदान करता है।',
    english:
      'Thus emanated from Puṇyānanda, this radiant Play of the Lady Kāmakalā forever captivates the heart of Paramaśiva, pure Light, and yields unbroken joy.',
    commentaryHi: '',
    commentaryEn: '',
    practiceNote: '',
  },
  {
    id: 'kkv-55-mula',
    number: 'Kārikā 55',
    chapter: 'गुरु-मन्त्र-स्वात्म-ऐक्यम्',
    sourceCitation: 'Kāmakalāvilāsa · Kārikā 55',
    sanskrit:
      'चिन्तातरङ्गतरलस्तृष्णासलिलः प्रपञ्चवाराशिः ।\nयदनुग्रहेण तीर्णस्तस्मै श्रीनाथनाविकाय नमः ॥५५॥',
    transliteration: '',
    hindi:
      'जिनकी करुणा-कृपा से चिन्ता रूपी तरंगों से चंचल और तृष्णा रूपी जल से भरे इस संसार-सागर को सहज ही पार कर लिया गया, उन श्रीनाथ रूपी नाविक (सद्गुरु) को सादर नमन है।',
    english:
      'Obeisance to that Venerated Guru, the divine Boatman by whose grace alone we safely cross this vast ocean of worldly existence, restless with waves of anxiety and filled with waters of craving.',
    commentaryHi: '',
    commentaryEn: '',
    practiceNote: '',
  },
  {
    id: 'kkv-55',
    number: 'Samāpti · Guru-Devī Aikya',
    chapter: 'गुरु-मन्त्र-स्वात्म-ऐक्यम्',
    sourceCitation: 'Kāmakalāvilāsa · Concluding Realization',
    sanskrit:
      'गुरुदेवतामन्त्राणां स्वात्मनश्चैक्यभावनम् ।\nएतदेव परं ज्ञानं कामकलाविलासकम् ॥',
    transliteration:
      'Guru-devatā-mantrāṇāṁ svātmanaś caikyabhāvanam | etad eva paraṁ jñānaṁ kāmakalāvilāsakam',
    hindi:
      'गुरु, देवता, महामंत्र और अपना निज आत्मा—इन चारों की अखंड एकता का प्रत्यक्ष अनुभव करना ही "कामकलाविलास" का परम ज्ञान व फल है।',
    english:
      'Directly realizing the unbroken oneness of Guru, Deity, sacred Mantra, and one’s own innermost Self—this alone is the supreme wisdom unveiled by Kāmakalāvilāsa.',
    wordMeanings: [
      { term: 'गुरुदेवतामन्त्राणाम्', transliteration: 'guru-devatā-mantrāṇām', meaning: 'of Guru, presiding Deity, and sacred Mantra', meaningHi: 'गुरु, देवता और महामंत्र की' },
      { term: 'स्वात्मनश्च', transliteration: 'svātmanaś ca', meaning: 'and of one’s own innermost Self', meaningHi: 'तथा अपने निज आत्म-स्वरूप की' },
      { term: 'ऐक्यभावनम्', transliteration: 'aikyabhāvanam', meaning: 'direct contemplative realization of unbroken unity', meaningHi: 'अखंड एकता का प्रत्यक्ष अनुभव' },
      { term: 'परं ज्ञानम्', transliteration: 'paraṁ jñānam', meaning: 'the supreme culminating wisdom', meaningHi: 'परम ज्ञान व अंतिम सिद्धि' },
    ],
    commentaryHi: 'पूरा ग्रंथ बाहरी प्रतीकों व चक्र-विद्या को अंततः स्वयं के अद्वैत आत्म-बोध में विसर्जित कर देता है।',
    commentaryEn: 'Seals the entire treatise by collapsing outer diagram, teacher, and mantra straight back into the living Self.',
    practiceNote: 'Conclude silently: teacher, prayer, Goddess, and awareness are one single light.',
  },
];

