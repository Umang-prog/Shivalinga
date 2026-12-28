import { type ScriptureVerse } from '../types/shiva';

/**
 * Śiva Sūtrāṇi — Remaining 18 canonical sūtras of Unmeṣa 3 (3.28–3.45),
 * completing all 77 sūtras of Ācārya Kṣemarāja’s Śivasūtravimarśinī recension
 * (KSTS Vol. I, ed. J. C. Chatterji, Srinagar 1911; cross-checked with
 * Dr. Jaideva Singh’s exposition and classical Vimarśinī glosses).
 *
 * Unmeṣa 1 (Śāmbhavopāya): 22 sūtras (1.1–1.22)
 * Unmeṣa 2 (Śāktopāya):     10 sūtras (2.1–2.10)
 * Unmeṣa 3 (Āṇavopāya):     45 sūtras (3.1–3.45)
 * Total:                    77 sūtras (100% Complete & Audited)
 *
 * Note: Bhāskara’s Śivasūtravārttika includes an extra line
 * (“विसर्गस्वाभाव्यादबहिःस्थितेस्तत्स्थितिः”) after 3.14; that variant is documented
 * inside Sūtra 3.14’s commentary and in granthaScholarlyRegistry.ts.
 */
export const SHIVA_SUTRAS_COMPLETE_3_28_TO_45: ScriptureVerse[] = [
  {
    id: 'ss-3-28',
    number: '3.28',
    chapter: 'तृतीय उन्मेष · Āṇavopāya',
    sourceCitation: 'Śiva Sūtrāṇi · Unmeṣa 3, Sūtra 28 (KSTS Vol. I)',
    sanskrit: 'दानमात्मज्ञानम् ॥२८॥',
    transliteration: 'Dānam ātmajñānam',
    hindi: 'ऐसे सिद्ध योगी का वास्तविक दान (परम उदारता) सुपात्र शिष्य को आत्मज्ञान प्रदान करना है।',
    english: 'True charity (dāna) is the gifting of Self-knowledge.',
    wordMeanings: [
      { term: 'दानम्', transliteration: 'dānam', meaningHi: 'परम दान / सहज अर्पण', meaning: 'true gift / generous offering' },
      { term: 'आत्मज्ञानम्', transliteration: 'ātmajñānam', meaningHi: 'स्वात्म-स्वरूप (शिवत्व) का प्रत्यक्ष बोध', meaning: 'direct knowledge of the Self' },
    ],
    bhashyaTitle: 'Śivasūtravimarśinī (शिवसूत्रविमर्शिनी)',
    bhashyaAuthor: 'Ācārya Kṣemarāja',
    bhashyaEra: '11th c. CE',
    bhashyaSanskrit: 'स्वात्मप्रत्यभिज्ञानात्मकं ज्ञानं योग्येभ्यः समर्प्यते तदेव परमं दानम् ॥',
    commentaryHi:
      'भौतिक दान क्षणिक सुख देता है, परंतु जो योगी स्वयं में प्रतिष्ठित होकर दूसरों के भीतर आत्म-ज्योति जगाने का माध्यम बनता है, वही सर्वोच्च दान करता है।',
    commentaryEn:
      'Material charity eases temporary need, while sharing steady Self-recognition bestows fearless inner freedom—the highest gift.',
    practiceNote: 'Offer clarity, patience, or quiet encouragement to someone today without expecting praise.',
  },
  {
    id: 'ss-3-29',
    number: '3.29',
    chapter: 'तृतीय उन्मेष · Āṇavopāya',
    sourceCitation: 'Śiva Sūtrāṇi · Unmeṣa 3, Sūtra 29 (KSTS Vol. I)',
    sanskrit: 'योऽविपस्थो ज्ञाहेतुश्च ॥२९॥',
    transliteration: 'Yo’vipastho jñāhetuś ca',
    hindi: 'जो योगी इंद्रिय-शक्तिचक्र का स्वामी (अविपस्थ) होकर उसमें स्थिर रहता है, वही दूसरों में आत्मज्ञान उत्पन्न करने का हेतु (कारण) भी बनता है।',
    english: 'He who stands as master of the flock of inner energies (avipastha) becomes the very source of awakening wisdom for others.',
    wordMeanings: [
      { term: 'यः', transliteration: 'yaḥ', meaningHi: 'जो सिद्ध साधक', meaning: 'he who' },
      { term: 'अविपस्थः', transliteration: 'avipasthaḥ', meaningHi: 'अवि (पशु/इंद्रिय-चक्र) के रक्षक-स्वामी भाव में स्थित', meaning: 'established as guardian-master of the sensory energies' },
      { term: 'ज्ञाहेतुः', transliteration: 'jñāhetuḥ', meaningHi: 'सच्चे आत्मज्ञान का हेतु/कारण', meaning: 'cause and catalyst of true wisdom' },
      { term: 'च', transliteration: 'ca', meaningHi: 'और / भी', meaning: 'and indeed' },
    ],
    bhashyaTitle: 'Śivasūtravimarśinī (शिवसूत्रविमर्शिनी)',
    bhashyaAuthor: 'Ācārya Kṣemarāja',
    bhashyaEra: '11th c. CE',
    bhashyaSanskrit: 'अविपः शक्तिचक्रेश्वरः; तत्र स्थितो योगी शिष्याणां ज्ञानहेतुर्भवति ॥',
    commentaryHi:
      'क्षेमराज के अनुसार ‘अवि’ शब्द पशुभाव या इंद्रिय-शक्तिचक्र का बोधक है। जो साधक उसका दास नहीं बल्कि स्वामी बन गया है, केवल वही अन्य साधकों को वास्तविक ज्ञान दे सकता है।',
    commentaryEn:
      'Kṣemarāja reads “avipa” as lord of the wheel of sensory powers (śakti-cakra). Only one not driven by habitual urges can reliably awaken others.',
    practiceNote: 'Pause before an impulse sweeps you away; quietly notice who is the master and who is the servant.',
  },
  {
    id: 'ss-3-30',
    number: '3.30',
    chapter: 'तृतीय उन्मेष · Āṇavopāya',
    sourceCitation: 'Śiva Sūtrāṇi · Unmeṣa 3, Sūtra 30 (KSTS Vol. I)',
    sanskrit: 'स्वशक्तिप्रचयोऽस्य विश्वम् ॥३०॥',
    transliteration: 'Sva-śakti-pracayo’sya viśvam',
    hindi: 'यह संपूर्ण दृश्यमान विश्व उस सिद्ध योगी की अपनी ही चेतना-शक्ति (स्वशक्ति) का प्रचय अर्थात् विलास और विस्तार है।',
    english: 'The entire universe is simply the expansion and play of his own innate Power (Śakti).',
    wordMeanings: [
      { term: 'स्वशक्तिप्रचयः', transliteration: 'sva-śakti-pracayaḥ', meaningHi: 'अपनी ही चिति-शक्ति का विस्तार व समूह', meaning: 'unfolding abundance of one’s own power' },
      { term: 'अस्य', transliteration: 'asya', meaningHi: 'इस प्रबुद्ध योगी का', meaning: 'of this awakened yogi' },
      { term: 'विश्वम्', transliteration: 'viśvam', meaningHi: 'संपूर्ण ब्रह्मांड', meaning: 'the entire universe' },
    ],
    bhashyaTitle: 'Śivasūtravimarśinī (शिवसूत्रविमर्शिनी)',
    bhashyaAuthor: 'Ācārya Kṣemarāja',
    bhashyaEra: '11th c. CE',
    bhashyaSanskrit: 'चिच्छक्तेरेव प्रसाररूपमिदं सर्वं विश्वं योगिनः प्रकाशते ॥',
    commentaryHi:
      'जब द्वैत का संकोच मिट जाता है, तब जगत कोई पराया भार नहीं दिखता; पर्वत, वृक्ष, आकाश और समस्त प्राणी अपनी ही शिव-शक्ति का जीवंत विस्तार प्रतीत होते हैं।',
    commentaryEn:
      'Once contracted separateness dissolves, the cosmos stops feeling alien—every sight, sound, and season appears as consciousness flowering.',
    practiceNote: 'Look around softly and ask: could all of this be one luminous energy taking shape?',
  },
  {
    id: 'ss-3-31',
    number: '3.31',
    chapter: 'तृतीय उन्मेष · Āṇavopāya',
    sourceCitation: 'Śiva Sūtrāṇi · Unmeṣa 3, Sūtra 31 (KSTS Vol. I)',
    sanskrit: 'स्थितिलयौ ॥३१॥',
    transliteration: 'Sthiti-layau',
    hindi: 'इसी प्रकार जगत की स्थिति (पालन/बने रहना) और लय (संहार/विलीन होना) भी उसकी अपनी ही शक्ति के स्वाभाविक स्पंदन हैं।',
    english: 'Likewise, both the maintenance (sthiti) and dissolution (laya) of the cosmos unfold within his own awareness.',
    wordMeanings: [
      { term: 'स्थितिलयौ', transliteration: 'sthiti-layau', meaningHi: 'जगत की स्थिति (बने रहना) और लय (विलय)', meaning: 'sustenance and dissolution (dual)' },
    ],
    bhashyaTitle: 'Śivasūtravimarśinī (शिवसूत्रविमर्शिनी)',
    bhashyaAuthor: 'Ācārya Kṣemarāja',
    bhashyaEra: '11th c. CE',
    bhashyaSanskrit: 'विश्वस्य स्थितिरपि लयोऽपि तस्यैव स्वातन्त्र्यशक्तेर्विलासः ॥',
    commentaryHi:
      'सृजन, स्थिति और लय—ये तीनों चक्र किसी बाहरी क्रूर नियति के नहीं, अपितु उसी अखंड शिव-चेतना की लयबद्ध साँस के समान हैं।',
    commentaryEn:
      'Just as a breath rises, steadies, and dissolves back into quiet, creation, duration, and dissolution belong to one unbroken rhythm.',
    practiceNote: 'Notice a single thought arise, linger briefly, and dissolve silently back into stillness.',
  },
  {
    id: 'ss-3-32',
    number: '3.32',
    chapter: 'तृतीय उन्मेष · Āṇavopāya',
    sourceCitation: 'Śiva Sūtrāṇi · Unmeṣa 3, Sūtra 32 (KSTS Vol. I)',
    sanskrit: 'तत्प्रवृत्तावप्यनिरासः संवेत्तृभावात् ॥३२॥',
    transliteration: 'Tat-pravṛttāv apy anirāsaḥ saṁvettṛ-bhāvāt',
    hindi: 'सृष्टि, स्थिति और लय की प्रक्रियाएँ निरंतर चलते रहने पर भी योगी की आत्म-स्थिति में कोई विघ्न या लोप नहीं होता, क्योंकि वह सदा ज्ञाता (संवेत्ता) भाव में स्थित रहता है।',
    english: 'Even while creation, maintenance, and dissolution continue, there is no loss of Self-abidance, because he remains rooted as the pure Knower (saṁvettṛ).',
    wordMeanings: [
      { term: 'तत्प्रवृत्तौ अपि', transliteration: 'tat-pravṛttau api', meaningHi: 'सृष्टि-स्थिति-लय के चलते रहने पर भी', meaning: 'even while those cosmic movements proceed' },
      { term: 'अनिरासः', transliteration: 'anirāsaḥ', meaningHi: 'आत्म-चेतना की अखंडता / विघ्न का अभाव', meaning: 'unbroken non-disruption' },
      { term: 'संवेत्तृभावात्', transliteration: 'saṁvettṛ-bhāvāt', meaningHi: 'शुद्ध साक्षी ज्ञाता भाव में स्थिर रहने से', meaning: 'because of abiding as the pure Witness-Knower' },
    ],
    bhashyaTitle: 'Śivasūtravimarśinī (शिवसूत्रविमर्शिनी)',
    bhashyaAuthor: 'Ācārya Kṣemarāja',
    bhashyaEra: '11th c. CE',
    bhashyaSanskrit: 'सृष्ट्यादिप्रवृत्तावपि शुद्धसंवेत्तृस्वभावानपायात् न कश्चिद्विक्षेपः ॥',
    commentaryHi:
      'जैसे आकाश में बादल बनते और बिखरते हैं पर आकाश अछूता रहता है, वैसे ही कार्य और परिवर्तन के बीच भी संवेत्ता-भाव अक्षुण्ण रहता है।',
    commentaryEn:
      'Clouds gather and disperse without disturbing the sky; activity unfolds without dislodging the witnessing Self.',
    practiceNote: 'During a busy moment, take one calm breath and remember the quiet knower of the busyness.',
  },
  {
    id: 'ss-3-33',
    number: '3.33',
    chapter: 'तृतीय उन्मेष · Āṇavopāya',
    sourceCitation: 'Śiva Sūtrāṇi · Unmeṣa 3, Sūtra 33 (KSTS Vol. I)',
    sanskrit: 'सुखदुःखयोर्बहिर्मननम् ॥३३॥',
    transliteration: 'Sukha-duḥkhayor bahir-mananam',
    hindi: 'ऐसा प्रबुद्ध साधक सुख और दुःख—दोनों को अपने आंतरिक स्वरूप से बाहर की वस्तु (आगंतुक अनुभव) के रूप में जानता है।',
    english: 'Pleasure and pain are experienced objectively as outer passing phenomena.',
    wordMeanings: [
      { term: 'सुखदुःखयोः', transliteration: 'sukha-duḥkhayoḥ', meaningHi: 'सुख और दुःख दोनों का', meaning: 'of both pleasure and pain' },
      { term: 'बहिर्मननम्', transliteration: 'bahir-mananam', meaningHi: 'बाहरी घटना के रूप में साक्षी बोध', meaning: 'knowing them as external to one’s core Self' },
    ],
    bhashyaTitle: 'Śivasūtravimarśinī (शिवसूत्रविमर्शिनी)',
    bhashyaAuthor: 'Ācārya Kṣemarāja',
    bhashyaEra: '11th c. CE',
    bhashyaSanskrit: 'सुखदुःखे नीलपीतादिवद् वेद्यत्वेन बहिरेव मन्यते, नात्मत्वेन ॥',
    commentaryHi:
      'जैसे नीला या पीला रंग आँख से बाहर दिखता है और स्वयं आँख को नहीं रंगता, वैसे ही सुख-दुःख भी मन में आते-जाते हैं परंतु आत्मा को लिप्त नहीं करते।',
    commentaryEn:
      'Just as blue and yellow are seen outside the eye without staining sight itself, joy and sorrow pass across awareness without defining it.',
    practiceNote: 'When discomfort or excitement arises, silently say: “This is visiting—I am the space holding it.”',
  },
  {
    id: 'ss-3-34',
    number: '3.34',
    chapter: 'तृतीय उन्मेष · Āṇavopāya',
    sourceCitation: 'Śiva Sūtrāṇi · Unmeṣa 3, Sūtra 34 (KSTS Vol. I)',
    sanskrit: 'तद्विमुक्तस्तु केवली ॥३४॥',
    transliteration: 'Tad-vimuktas tu kevalī',
    hindi: 'जो सुख-दुःख और उनके द्वंद्व-संस्कारों से सर्वथा मुक्त है, वही विशुद्ध अद्वैत में स्थित ‘केवली’ (जीवनमुक्त) है।',
    english: 'One who is wholly freed from those dualities (of pleasure and pain) is Kevalī—pure, whole, and liberated.',
    wordMeanings: [
      { term: 'तद्विमुक्तः', transliteration: 'tad-vimuktaḥ', meaningHi: 'उन सुख-दुःख के बंधनों से पूर्ण मुक्त', meaning: 'completely freed from them' },
      { term: 'तु', transliteration: 'tu', meaningHi: 'निश्चय ही / किंतु', meaning: 'indeed' },
      { term: 'केवली', transliteration: 'kevalī', meaningHi: 'विशुद्ध अखंड चेतना में स्थित मुक्त पुरुष', meaning: 'one abiding in pure indivisible wholeness' },
    ],
    bhashyaTitle: 'Śivasūtravimarśinī (शिवसूत्रविमर्शिनी)',
    bhashyaAuthor: 'Ācārya Kṣemarāja',
    bhashyaEra: '11th c. CE',
    bhashyaSanskrit: 'सुखदुःखसंस्कारेभ्यो विमुक्तः शुद्धचिन्मात्रैकघनः केवली भवति ॥',
    commentaryHi:
      'राग और द्वेष की गाँठ खुल जाने पर जो शांत, अखंड, स्वावलंबी अवस्था बचती है, वही वास्तविक कैवल्य है—कहीं भागना नहीं, यहीं मुक्त हो जाना।',
    commentaryEn:
      'When grasping after pleasure and recoiling from pain relax, what remains is serene, undivided wholeness right here.',
    practiceNote: 'Rest for three breaths without trying to push away or hold onto anything felt right now.',
  },
  {
    id: 'ss-3-35',
    number: '3.35',
    chapter: 'तृतीय उन्मेष · Āṇavopāya',
    sourceCitation: 'Śiva Sūtrāṇi · Unmeṣa 3, Sūtra 35 (KSTS Vol. I)',
    sanskrit: 'मोहप्रतिसंहतस्तु कर्मात्मा ॥३५॥',
    transliteration: 'Moha-pratisaṁhatas tu karmātmā',
    hindi: 'इसके विपरीत, जो मोह (अज्ञान) से आच्छादित और संकुचित है, वह सुख-दुःख से तादात्म्य कर ‘कर्मात्मा’ (संसार-चक्र में बँधा जीव) कहलाता है।',
    english: 'By contrast, one bound tightly in delusion (moha) becomes a karmātmā—a limited self driven by karma.',
    wordMeanings: [
      { term: 'मोहप्रतिसंहतः', transliteration: 'moha-pratisaṁhataḥ', meaningHi: 'मोह-अज्ञान से कसकर घिरा व संकुचित', meaning: 'densely enveloped and contracted by delusion' },
      { term: 'तु', transliteration: 'tu', meaningHi: 'जबकि / इसके विपरीत', meaning: 'on the other hand' },
      { term: 'कर्मात्मा', transliteration: 'karmātmā', meaningHi: 'कर्मों के अधीन बंधा जीव', meaning: 'a karma-bound embodied soul' },
    ],
    bhashyaTitle: 'Śivasūtravimarśinī (शिवसूत्रविमर्शिनी)',
    bhashyaAuthor: 'Ācārya Kṣemarāja',
    bhashyaEra: '11th c. CE',
    bhashyaSanskrit: 'मोहेन देहाद्यभिमानरूपेण प्रतिसंहतः संसारी जीवः कर्मात्मा उच्यते ॥',
    commentaryHi:
      'केवली और कर्मात्मा में कोई भौतिक अंतर नहीं—केवल दृष्टि का अंतर है। देह-सुख-दुःख में ‘मैं-मेरा’ की गाँठ ही बंधन है, और उसका खुल जाना ही मुक्ति।',
    commentaryEn:
      'The sole difference between bondage and freedom lies in identification: mistaking changing bodily feelings for “me” weaves karma.',
    practiceNote: 'Whenever a heavy self-story loops, gently ask: “Who is observing this story?”',
  },
  {
    id: 'ss-3-36',
    number: '3.36',
    chapter: 'तृतीय उन्मेष · Āṇavopāya',
    sourceCitation: 'Śiva Sūtrāṇi · Unmeṣa 3, Sūtra 36 (KSTS Vol. I)',
    sanskrit: 'भेदतिरस्कारे सर्गान्तरकर्मत्वम् ॥३६॥',
    transliteration: 'Bheda-tiraskāre sargāntara-karmatvam',
    hindi: 'भेद-भाव (द्वैत दृष्टि) के पूरी तरह तिरस्कृत अर्थात् शांत हो जाने पर योगी में अन्य नवीन सृष्टि (सर्गान्तर) रचने की स्वतंत्र सामर्थ्य प्रकट होती है।',
    english: 'When the sense of separateness (bheda) is fully transcended, the yogi gains the creative freedom to bring forth fresh worlds of experience.',
    wordMeanings: [
      { term: 'भेदतिरस्कारे', transliteration: 'bheda-tiraskāre', meaningHi: 'द्वैत व भेद-बुद्धि के पूर्ण विलय होने पर', meaning: 'when the perception of division is set aside' },
      { term: 'सर्गान्तरकर्मत्वम्', transliteration: 'sargāntara-karmatvam', meaningHi: 'नवीन सृष्टि/सर्ग की रचना का स्वातंत्र्य', meaning: 'power of originating fresh creation' },
    ],
    bhashyaTitle: 'Śivasūtravimarśinī (शिवसूत्रविमर्शिनी)',
    bhashyaAuthor: 'Ācārya Kṣemarāja',
    bhashyaEra: '11th c. CE',
    bhashyaSanskrit: 'द्वैताभिमानतिरस्काराद् योगी स्वातन्त्र्येण नवीनसर्गनिर्माणे समर्थो भवति ॥',
    commentaryHi:
      'अद्वैत निष्क्रियता नहीं, बल्कि असीम रचनात्मकता है। जब मन ‘तू और मैं’ के संकुचित भेद से ऊपर उठता है, तब उसकी वाणी और कर्म से जीवन में नई मंगलमय सृष्टि प्रकट होती है।',
    commentaryEn:
      'Non-duality is vibrantly creative: freed from divisive fear, intention and action effortlessly shape harmonious new realities.',
    practiceNote: 'Approach one small task today with zero resentment—let calm unity guide how you build.',
  },
  {
    id: 'ss-3-37',
    number: '3.37',
    chapter: 'तृतीय उन्मेष · Āṇavopāya',
    sourceCitation: 'Śiva Sūtrāṇi · Unmeṣa 3, Sūtra 37 (KSTS Vol. I)',
    sanskrit: 'करणशक्तिः स्वतोऽनुभवात् ॥३७॥',
    transliteration: 'Karaṇa-śaktiḥ svato’nubhavāt',
    hindi: 'यह सृजन और क्रिया करने की शक्ति (करणशक्ति) कहीं बाहर से नहीं, अपितु प्रत्येक साधक के अपने प्रत्यक्ष अनुभव से स्वतः सिद्ध होती है।',
    english: 'This creative power of action (karaṇa-śakti) is known directly from one’s own living experience.',
    wordMeanings: [
      { term: 'करणशक्तिः', transliteration: 'karaṇa-śaktiḥ', meaningHi: 'रचना एवं क्रिया की मूल शक्ति', meaning: 'power of creating and acting' },
      { term: 'स्वतः', transliteration: 'svataḥ', meaningHi: 'स्वयं के भीतर से / स्वतः', meaning: 'by itself / inherently' },
      { term: 'अनुभवात्', transliteration: 'anubhavāt', meaningHi: 'प्रत्यक्ष स्वानुभव के कारण', meaning: 'from direct personal experience' },
    ],
    bhashyaTitle: 'Śivasūtravimarśinī (शिवसूत्रविमर्शिनी)',
    bhashyaAuthor: 'Ācārya Kṣemarāja',
    bhashyaEra: '11th c. CE',
    bhashyaSanskrit: 'सर्वेषामपि स्वप्नसंकल्पादौ सृजनशक्तिः स्वानुभवसिद्धैव ॥',
    commentaryHi:
      'क्षेमराज सरल प्रमाण देते हैं—स्वप्न या कल्पना में हमारा अपना मन बिना किसी बाहरी सामग्री के पूरा नगर रच देता है। यही स्वातंत्र्य शक्ति हर मनुष्य के भीतर प्रमाणित है।',
    commentaryEn:
      'Kṣemarāja offers a luminous proof: every night in dreams, consciousness conjures entire skies, cities, and dialogues from itself alone.',
    practiceNote: 'Reflect briefly on the remarkable power of mind that creates vivid worlds effortlessly in dream.',
  },
  {
    id: 'ss-3-38',
    number: '3.38',
    chapter: 'तृतीय उन्मेष · Āṇavopāya',
    sourceCitation: 'Śiva Sūtrāṇi · Unmeṣa 3, Sūtra 38 (KSTS Vol. I)',
    sanskrit: 'त्रिपदाद्यनुप्राणनम् ॥३८॥',
    transliteration: 'Tripadādyanuprāṇanam',
    hindi: 'जाग्रत, स्वप्न और सुषुप्ति—इन तीनों पदों (अवस्थाओं) को तुरीय के दिव्य आनंद से अनुप्राणित (जीवंत एवं ऊर्जावान) करते रहना चाहिए।',
    english: 'Infuse the three states (waking, dreaming, and deep sleep) with the living breath of the Fourth (Turīya).',
    wordMeanings: [
      { term: 'त्रिपदादि', transliteration: 'tripadādi', meaningHi: 'जाग्रत, स्वप्न, सुषुप्ति (तथा सृष्टि-स्थिति-लय) तीनों पद', meaning: 'the triad of waking, dreaming, deep sleep (and cosmic cycles)' },
      { term: 'अनुप्राणनम्', transliteration: 'anuprāṇanam', meaningHi: 'तुरीय-चेतना से प्राणवान / सजीव करना', meaning: 'vitalizing and suffusing with living awareness' },
    ],
    bhashyaTitle: 'Śivasūtravimarśinī (शिवसूत्रविमर्शिनी)',
    bhashyaAuthor: 'Ācārya Kṣemarāja',
    bhashyaEra: '11th c. CE',
    bhashyaSanskrit: 'जाग्रत्स्वप्नसुषुप्ताख्यं त्रिपदं तुर्यानन्दरसेन संजीवनीयं व्याप्तव्यम् ॥',
    commentaryHi:
      'ध्यान जीवन से भागना नहीं है। तुरीय-चेतना को तीनों अवस्थाओं में इस तरह पिरोना है कि जागना, सोचना और गहरी नींद भी शांत शिव-प्रकाश से जीवंत हो उठें।',
    commentaryEn:
      'Awakening does not discard waking, dreaming, or sleep; it breathes Turīya’s quiet nectar into all three until ordinary life glows.',
    practiceNote: 'Before falling asleep tonight, rest gently in the silent witness holding both body and rest.',
  },
  {
    id: 'ss-3-39',
    number: '3.39',
    chapter: 'तृतीय उन्मेष · Āṇavopāya',
    sourceCitation: 'Śiva Sūtrāṇi · Unmeṣa 3, Sūtra 39 (KSTS Vol. I)',
    sanskrit: 'चित्तस्थितिवच्छरीरकरणबाह्येषु ॥३९॥',
    transliteration: 'Citta-sthitivac charīra-karaṇa-bāhyeṣu',
    hindi: 'जिस प्रकार चित्त को तुरीय भाव से अनुप्राणित किया गया, उसी प्रकार शरीर, इंद्रियों (करण) और बाह्य विषयों में भी वही समता-स्थिति व्याप्त करनी चाहिए।',
    english: 'Just as the mind is stabilized in pure awareness, so should that same vital poise infuse the body, the senses, and external objects.',
    wordMeanings: [
      { term: 'चित्तस्थितिवत्', transliteration: 'citta-sthitivat', meaningHi: 'चित्त की शांत स्थिरता के समान', meaning: 'like the steady state of the mind' },
      { term: 'शरीर', transliteration: 'śarīra', meaningHi: 'भौतिक व सूक्ष्म शरीर में', meaning: 'in the body' },
      { term: 'करण', transliteration: 'karaṇa', meaningHi: 'इंद्रियों व अंतःकरण में', meaning: 'in the sensory faculties' },
      { term: 'बाह्येषु', transliteration: 'bāhyeṣu', meaningHi: 'बाहरी जगत के समस्त पदार्थों में', meaning: 'in outer objects and surroundings' },
    ],
    bhashyaTitle: 'Śivasūtravimarśinī (शिवसूत्रविमर्शिनी)',
    bhashyaAuthor: 'Ācārya Kṣemarāja',
    bhashyaEra: '11th c. CE',
    bhashyaSanskrit: 'यथा चित्ते तुरीयस्थितिस्तथा शरीरकरणबाह्यभावेष्वपि व्याप्तिः कार्या ॥',
    commentaryHi:
      'अंदर शांति और बाहर खीझ—यह अधूरी साधना है। इस सूत्र में क्षेमराज सिखाते हैं कि भीतर की स्थिरता को देह, दृष्टि, वाणी और बाहर की दुनिया तक फैला देना चाहिए।',
    commentaryEn:
      'Realization completes itself when inner serenity extends organically into posture, eyes, speech, and everyday surroundings.',
    practiceNote: 'Soften your shoulders, jaw, and gaze so the body shares the quiet of your breath.',
  },
  {
    id: 'ss-3-40',
    number: '3.40',
    chapter: 'तृतीय उन्मेष · Āṇavopāya',
    sourceCitation: 'Śiva Sūtrāṇi · Unmeṣa 3, Sūtra 40 (KSTS Vol. I)',
    sanskrit: 'अभिलाषाद्बहिर्गतिः संवाह्यस्य ॥४०॥',
    transliteration: 'Abhilāṣād bahirgatiḥ saṁvāhyasya',
    hindi: 'कामना और वासना (अभिलाषा) के कारण ही संसार-चक्र में बहने वाले जीव (संवाह्य) की चेतना बाहर की ओर भटकती है।',
    english: 'Because of craving and longing (abhilāṣa), the wandering finite self (saṁvāhya) is pulled outward.',
    wordMeanings: [
      { term: 'अभिलाषात्', transliteration: 'abhilāṣāt', meaningHi: 'कामना / तृष्णा / अपूर्णता के भाव से', meaning: 'due to craving and desire' },
      { term: 'बहिर्गतिः', transliteration: 'bahirgatiḥ', meaningHi: 'बाहर की ओर भटकाव / बहिर्मुखता', meaning: 'outward dispersion' },
      { term: 'संवाह्यस्य', transliteration: 'saṁvāhyasya', meaningHi: 'संसार में वहन किए जा रहे सीमित जीव का', meaning: 'of the finite soul carried along in saṁsāra' },
    ],
    bhashyaTitle: 'Śivasūtravimarśinī (शिवसूत्रविमर्शिनी)',
    bhashyaAuthor: 'Ācārya Kṣemarāja',
    bhashyaEra: '11th c. CE',
    bhashyaSanskrit: 'विषयाभिलाषवशादेव देहप्राणादिसंवाह्यस्य जीवस्य बहिर्मुखता भवति ॥',
    commentaryHi:
      'जब मनुष्य अपने भीतर अपूर्णता मानता है, तभी अभिलाषा उसे बाहर दौड़ाती है। तृष्णा के कारण मन अपने केंद्र (हृदय) से छूटकर विषयों के पीछे भटकता रहता है।',
    commentaryEn:
      'Extroversion is not caused by objects themselves, but by the subtle ache assuming wholeness lies somewhere outside.',
    practiceNote: 'Catch one sudden urge to check or grasp something; pause and feel the wholeness underneath it.',
  },
  {
    id: 'ss-3-41',
    number: '3.41',
    chapter: 'तृतीय उन्मेष · Āṇavopāya',
    sourceCitation: 'Śiva Sūtrāṇi · Unmeṣa 3, Sūtra 41 (KSTS Vol. I)',
    sanskrit: 'तदारूढप्रमितेस्तत्क्षयाज्जीवसंक्षयः ॥४१॥',
    transliteration: 'Tad-ārūḍha-pramites tat-kṣayāj jīva-saṁkṣayaḥ',
    hindi: 'जब साधक उस परम आत्म-प्रमिति (शुद्ध चेतना) पर आरूढ़ हो जाता है, तब अभिलाषा के क्षय होने से संकुचित ‘जीवभाव’ का भी पूर्ण क्षय हो जाता है।',
    english: 'When one ascends and abides in supreme Self-awareness, craving dissolves—and with it, finite individuality (jīva-hood) ends.',
    wordMeanings: [
      { term: 'तदारूढप्रमितेः', transliteration: 'tad-ārūḍha-pramiteḥ', meaningHi: 'परम चेतना में आरूढ़ प्रत्यक्ष बोध होने पर', meaning: 'of one firmly established in supreme awareness' },
      { term: 'तत्क्षयात्', transliteration: 'tat-kṣayāt', meaningHi: 'उस अभिलाषा के शांत/क्षीण हो जाने से', meaning: 'through the vanishing of that craving' },
      { term: 'जीवसंक्षयः', transliteration: 'jīva-saṁkṣayaḥ', meaningHi: 'सीमित जीव-अहंकार का पूर्ण विलय', meaning: 'dissolution of contracted jīva-identity' },
    ],
    bhashyaTitle: 'Śivasūtravimarśinī (शिवसूत्रविमर्शिनी)',
    bhashyaAuthor: 'Ācārya Kṣemarāja',
    bhashyaEra: '11th c. CE',
    bhashyaSanskrit: 'परसंविदि आरूढस्य अभिलाषक्षयात् संकुचितजीवभावः समूलं क्षीयते ॥',
    commentaryHi:
      'अभिलाषाओं को बलपूर्वक दबाना नहीं पड़ता; जैसे सूर्योदय पर कुहासा स्वयं मिट जाता है, वैसे ही पूर्णता के अनुभव से अपूर्ण जीवभाव स्वतः विलीन हो जाता है।',
    commentaryEn:
      'Craving does not vanish by harsh suppression; like mist before dawn, it melts naturally in the warmth of direct fullness.',
    practiceNote: 'Savor the quiet sufficiency of this present breath without adding a single requirement.',
  },
  {
    id: 'ss-3-42',
    number: '3.42',
    chapter: 'तृतीय उन्मेष · Āṇavopāya',
    sourceCitation: 'Śiva Sūtrāṇi · Unmeṣa 3, Sūtra 42 (KSTS Vol. I)',
    sanskrit: 'भूतकञ्चुकी तदा विमुक्तो भूयः पतिसमः परः ॥४२॥',
    transliteration: 'Bhūta-kañcukī tadā vimukto bhūyaḥ pati-samaḥ paraḥ',
    hindi: 'तब पंचमहाभूतों के शरीर रूपी आवरण (कंचुक) को पहने रहते हुए भी वह योगी पूर्णतः मुक्त रहता है और पुनः परम शिव (पति) के समान सर्वोच्च हो जाता है।',
    english: 'Though still wearing the cloak of the five elements (the physical body), he is utterly free—restored as supreme and equal to Śiva, Lord of all.',
    wordMeanings: [
      { term: 'भूतकञ्चुकी', transliteration: 'bhūta-kañcukī', meaningHi: 'पंचभूतों के देह-वस्त्र (कंचुक) को धारण किए हुए', meaning: 'clad in the jacket/garment of the five elements' },
      { term: 'तदा विमुक्तः', transliteration: 'tadā vimuktaḥ', meaningHi: 'तब भी पूर्णतः मुक्त (जीवन्मुक्त)', meaning: 'then wholly liberated' },
      { term: 'भूयः', transliteration: 'bhūyaḥ', meaningHi: 'पुनः / अपने मूल स्वरूप में', meaning: 'once again / restored to' },
      { term: 'पतिसमः परः', transliteration: 'pati-samaḥ paraḥ', meaningHi: 'परमेश्वर शिव के समान सर्वोच्च', meaning: 'supreme and equal to the Lord (Pati)' },
    ],
    bhashyaTitle: 'Śivasūtravimarśinī (शिवसूत्रविमर्शिनी)',
    bhashyaAuthor: 'Ācārya Kṣemarāja',
    bhashyaEra: '11th c. CE',
    bhashyaSanskrit: 'भूतानि कञ्चुक इव यस्य स जीवन्नेव विमुक्तः पतिसमः परमशिवरूपो भवति ॥',
    commentaryHi:
      'देह कोई कारागार नहीं, अपितु एक सुंदर वस्त्र (कंचुक) मात्र है। जैसे वस्त्र पहनने से मनुष्य वस्त्र नहीं बन जाता, वैसे ही जीवनमुक्त योगी शरीर में रहते हुए भी असीम शिव है।',
    commentaryEn:
      'Here the body is not a prison but a light garment: wearing a coat never turns the wearer into cloth, and living in a body never limits Śiva.',
    practiceNote: 'Feel your physical body as a warm garment worn lightly by boundless calm awareness.',
  },
  {
    id: 'ss-3-43',
    number: '3.43',
    chapter: 'तृतीय उन्मेष · Āṇavopāya',
    sourceCitation: 'Śiva Sūtrāṇi · Unmeṣa 3, Sūtra 43 (KSTS Vol. I)',
    sanskrit: 'नैसर्गिकः प्राणसम्बन्धः ॥४३॥',
    transliteration: 'Naisargikaḥ prāṇa-sambandhaḥ',
    hindi: 'ऐसे मुक्त योगी का प्राण (श्वास-प्रवाह) के साथ संबंध अब यांत्रिक बंधन नहीं, अपितु पूर्णतः नैसर्गिक और स्वाभाविक होता है।',
    english: 'His connection with the vital breath (prāṇa) becomes entirely natural and unforced.',
    wordMeanings: [
      { term: 'नैसर्गिकः', transliteration: 'naisargikaḥ', meaningHi: 'सहज, स्वाभाविक, अकृत्रिम', meaning: 'natural, effortless, innate' },
      { term: 'प्राणसम्बन्धः', transliteration: 'prāṇa-sambandhaḥ', meaningHi: 'प्राण-अपान (जीवन-श्वास) के साथ संबंध', meaning: 'relationship with vital breath' },
    ],
    bhashyaTitle: 'Śivasūtravimarśinī (शिवसूत्रविमर्शिनी)',
    bhashyaAuthor: 'Ācārya Kṣemarāja',
    bhashyaEra: '11th c. CE',
    bhashyaSanskrit: 'मुक्तस्य प्राणस्पन्दो बन्धनात्मकः न भवति, अपि तु निसर्गसिद्धः स्वातन्त्र्यविलासः ॥',
    commentaryHi:
      'आगे की व्याख्या के लिए क्षेमराज स्पष्ट करते हैं कि जीवन्मुक्त योगी को प्राण-निरोध का कृत्रिम श्रम नहीं करना पड़ता—उसका सहज श्वास ही शिव-शक्ति की लय में चलता है।',
    commentaryEn:
      'No strenuous breath-manipulation binds the liberated yogi; ordinary breathing simply flows in effortless harmony with pure consciousness.',
    practiceNote: 'Let three breaths come and go completely unedited—neither deepened nor held.',
  },
  {
    id: 'ss-3-44',
    number: '3.44',
    chapter: 'तृतीय उन्मेष · Āṇavopāya',
    sourceCitation: 'Śiva Sūtrāṇi · Unmeṣa 3, Sūtra 44 (KSTS Vol. I)',
    sanskrit: 'नासिकान्तर्मध्यसंयमात्किमत्र सव्यापसव्यसौषुम्नेषु ॥४४॥',
    transliteration: 'Nāsikāntar-madhya-saṁyamāt kim atra savyāpasavya-sauṣumṇeṣu',
    hindi: 'नासिका के भीतर स्थित मध्य-केंद्र (परम सुषुम्ना/हृदय-आकाश) में संयम करने से फिर इड़ा (बाएँ), पिंगला (दाएँ) और बाहरी सुषुम्ना के भेद-विवेचन की क्या आवश्यकता रह जाती है?',
    english: 'Through serene absorption in the innermost center within the breath-path, what need remains to fuss over left (iḍā), right (piṅgalā), or central (suṣumṇā) channels?',
    wordMeanings: [
      { term: 'नासिकान्तर्मध्यसंयमात्', transliteration: 'nāsikāntar-madhya-saṁyamāt', meaningHi: 'श्वास के भीतरी सूक्ष्म मध्य में अखंड संयम से', meaning: 'through absorption in the inner midpoint within the nostril/breath' },
      { term: 'किमत्र', transliteration: 'kim atra', meaningHi: 'फिर यहाँ क्या प्रयोजन है', meaning: 'what need is there here' },
      { term: 'सव्यापसव्यसौषुम्नेषु', transliteration: 'savyāpasavya-sauṣumṇeṣu', meaningHi: 'बाएँ (इड़ा), दाएँ (पिंगला) और सुषुम्ना नाड़ी-भेदों में', meaning: 'regarding the left, right, and central subtle channels' },
    ],
    bhashyaTitle: 'Śivasūtravimarśinī (शिवसूत्रविमर्शिनी)',
    bhashyaAuthor: 'Ācārya Kṣemarāja',
    bhashyaEra: '11th c. CE',
    bhashyaSanskrit: 'मध्यनाडीहृदयकन्दरे संयमात् इडापिङ्गलासुषुम्नाभेदेषु किमपि प्रयोजनं नास्ति ॥',
    commentaryHi:
      'यह सूत्र साधक को जटिल यांत्रिक तकनीकों के बोझ से मुक्त कर देता है। जब चेतना भीतर के सूक्ष्म शांत केंद्र (मध्य) में ठहर जाए, तब सारी नाड़ियाँ स्वतः समता में आ जाती हैं।',
    commentaryEn:
      'A wonderfully liberating closing instruction: resting quietly in the central stillness harmonizes all subtle channels effortlessly without technical strain.',
    practiceNote: 'Rest gently on the silent pivot point at the root of the breath where inhale turns into exhale.',
  },
  {
    id: 'ss-3-45',
    number: '3.45',
    chapter: 'तृतीय उन्मेष · Āṇavopāya',
    sourceCitation: 'Śiva Sūtrāṇi · Unmeṣa 3, Sūtra 45 (KSTS Vol. I · Final Sūtra)',
    sanskrit: 'भूयः स्यात्प्रतिमीलनम् ॥४५॥',
    transliteration: 'Bhūyaḥ syāt pratimīlanam',
    hindi: 'तब बार-बार (भीतर-बाहर सर्वत्र) ‘प्रतिमीलन’—अर्थात् अंतर्मुख और बहिर्मुख दोनों दृष्टियों में अखंड शिव-चेतना का एकरस निमज्जन एवं स्फुरण होता रहता है।',
    english: 'Again and again, there unfolds Pratimīlana—the continuous, seamless turning inward and blossoming outward in uninterrupted Śiva-consciousness.',
    wordMeanings: [
      { term: 'भूयः', transliteration: 'bhūyaḥ', meaningHi: 'बार-बार / निरंतर (अखंड रूप से)', meaning: 'again and again / ceaselessly' },
      { term: 'स्यात्', transliteration: 'syāt', meaningHi: 'घटित होता रहता है / बना रहता है', meaning: 'unfolds / abides' },
      { term: 'प्रतिमीलनम्', transliteration: 'pratimīlanam', meaningHi: 'अंतर्निमज्जन एवं बाह्य-उन्मेष की अद्वैत लीला', meaning: 'repeated unified closing-inward and opening-outward into Śiva' },
    ],
    bhashyaTitle: 'Śivasūtravimarśinī (शिवसूत्रविमर्शिनी)',
    bhashyaAuthor: 'Ācārya Kṣemarāja',
    bhashyaEra: '11th c. CE',
    bhashyaSanskrit: 'बाह्यविषयेष्वपि अन्तर्मुखत्वेन शिवतत्त्वे पुनः पुनः प्रतिमीलनं समावेशनं स्यात् ॥ इति श्रीशिवसूत्रविमर्शिन्यां तृतीय उन्मेषः समाप्तः ॥',
    commentaryHi:
      'संपूर्ण ७७ शिवसूत्रों का यह परम निष्कर्ष है। सिद्ध योगी न केवल आँख मूँदकर समाधि में रहता है और न ही संसार में खो जाता है—उसका प्रत्येक आँख खोलना (उन्मीलन) और बंद करना (निमीलन) दोनों अखंड शिव-स्पंदन बन जाते हैं।',
    commentaryEn:
      'The triumphant finale of all 77 Śiva Sūtras: liberation is not a frozen trance. Opening the eyes to the world and closing them in stillness beat together as one living pulse of Śiva.',
    practiceNote: 'Close your eyes softly for one breath, then open them gently—feel the very same stillness greeting both darkness and light.',
  },
];
