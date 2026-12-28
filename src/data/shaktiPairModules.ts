import { type Grantha, type GranthaChapterBatch, type GranthaPairModule } from '../types/shiva';
import {
  BHAVANOPANISHAD_VERIFIED_VERSES,
  DEVYAPARADHA_COMPLETE_BATCH,
} from './shaktiVerifiedExpansions';

/**
 * Pair 1 (Complete Canonical Vedic Śākta Sūktas)
 * Loaded cleanly 2-at-a-time through `granthaLoader.ts`.
 */
export const SHAKTI_PAIR_VEDIC_SUKTAS: GranthaPairModule = [
  {
    id: 'devi-suktam-rv',
    title: 'Vāgāmbhṛṇīya Devī Sūktam',
    sanskritTitle: 'वागाम्भृणीय देवी सूक्तम् (ऋग्वेद १०.१२५)',
    hindiTitle: 'ऋग्वेद १०.१२५ · वागाम्भृणीय देवी सूक्त',
    category: 'Veda',
    tradition: 'Ṛgveda Śākta Brahmavidyā',
    universe: 'shakti',
    primaryRealmId: 'stotra-sadhana',
    secondaryRealmIds: ['shakta-upanishads', 'devi-puranas'],
    sourceLanguage: 'Sanskrit',
    coverageStatus: 'Complete Text',
    fullTextStatus: 'Complete and Source Verified',
    documentedTotalExtent: '8 Mantras (Ṛgveda Saṁhitā 10.125.1–8)',
    era: 'Vedic Saṁhitā Canon',
    author: 'Brahmavādinī Ṛṣikā Vāk Āmbhṛṇī',
    summary:
      'Eight complete Ṛgvedic mantras uttered by Ṛṣikā Vāk Āmbhṛṇī realizing her complete non-duality with the cosmic Mother sustaining Rudras, Vasus, Ādityas, heaven, and earth.',
    summaryHi:
      'ब्रह्मवादिनी ऋषिका वाक् आम्भृणी द्वारा दृष्ट ऋग्वेद के वे सम्पूर्ण ८ मंत्र, जिनमें वे स्वयं को रुद्र, वसु, आदित्य और समस्त भुवनों की आधार-शक्ति के रूप में उद्घोषित करती हैं।',
    verses: [
      {
        id: 'ds-1',
        number: 'Mantra 1',
        chapter: 'वागाम्भृणीय देवी सूक्तम्',
        sourceCitation: 'Ṛgveda Saṁhitā 10.125.1',
        sanskrit: 'अहं रुद्रेभिर्वसुभिश्चराम्यहमादित्यैरुत विश्वदेवैः ।\nअहं मित्रावरुणोभा बिभर्म्यहमिन्द्राग्नी अहमश्विनोभा ॥१॥',
        transliteration:
          'Ahaṁ rudrebhir vasubhiś carāmy aham ādityair uta viśvadevaiḥ | ahaṁ mitrāvaruṇobhā bibharmy aham indrāgnī aham aśvinobhā',
        hindi:
          'मैं ही ग्यारह रुद्रों और आठ वसुओं के साथ विचरण करती हूँ; मैं ही आदित्यों तथा विश्वेदेवों के रूप में संचरित होती हूँ। मैं ही मित्र और वरुण दोनों को धारण करती हूँ; मैं ही इन्द्र, अग्नि और दोनों अश्विनीकुमारों की आधार-शक्ति हूँ।',
        english:
          'I move with the Rudras and the Vasus, with the Ādityas and the Viśvadevas; I uphold both Mitra and Varuṇa, I sustain Indra and Agni, and both the Aśvins.',
        wordMeanings: [
          { term: 'अहम्', transliteration: 'aham', meaning: 'I (the unified Paramātmā-Śakti)', meaningHi: 'मैं (परा वाक् / अद्वैत शक्ति)' },
          { term: 'रुद्रेभिः वसुभिः', transliteration: 'rudrebhiḥ vasubhiḥ', meaning: 'with the Rudras and Vasus', meaningHi: 'रुद्रों और वसुओं के सहित' },
          { term: 'बिभर्मि', transliteration: 'bibharmi', meaning: 'I sustain and uphold', meaningHi: 'मैं धारण करती हूँ' },
        ],
        commentaryHi:
          'संपूर्ण शाक्त वेदान्त का यह मूल उद्घोष है—ऋषिका वाक् किसी अलग बाहरी देवता की स्तुति नहीं करतीं, बल्कि स्वयं अद्वैत पराशक्ति में स्थित होकर "अहम्" (मैं) से ब्रह्माण्ड की सर्वधारकता घोषित करती हैं।',
        commentaryEn:
          'The cornerstone declaration of Vedic Śāktism: the seer Vāk speaks directly from awakened non-dual Self-knowledge, recognizing every cosmic force as supported within One awareness.',
        bhashyaTitle: 'Vedārthaprakāśa (Ṛgvedabhāṣya)',
        bhashyaAuthor: 'Sāyaṇācārya',
        bhashyaEra: '14th Century CE',
        practiceNote: 'Let every sense faculty feel carried effortlessly by one unifying consciousness.',
      },
      {
        id: 'ds-2',
        number: 'Mantra 2',
        chapter: 'वागाम्भृणीय देवी सूक्तम्',
        sourceCitation: 'Ṛgveda Saṁhitā 10.125.2',
        sanskrit: 'अहं सोममाहनसं बिभर्म्यहं त्वष्टारमुत पूषणं भगम् ।\nअहं दधामि द्रविणं हविष्मते सुप्राव्ये यजमानाय सुन्वते ॥२॥',
        transliteration:
          'Ahaṁ somam āhanasaṁ bibharmy ahaṁ tvaṣṭāram uta pūṣaṇaṁ bhagam | ahaṁ dadhāmi draviṇaṁ haviṣmate suprāvye yajamānāya sunvate',
        hindi:
          'मैं ही ओजस्वी सोम को धारण करती हूँ; मैं ही त्वष्टा, पूषा और भग को धारण करती हूँ। देवताओं को श्रेष्ठ हवि अर्पण करने वाले और श्रद्धा से यज्ञ करने वाले साधक को मैं ही दिव्य ऐश्वर्य प्रदान करती हूँ।',
        english:
          'I sustain the invigorating Soma; I uphold Tvaṣṭṛ, Pūṣan, and Bhaga. I bestow luminous abundance upon the devoted worshipper who offers pure oblation and presses the sacred Soma.',
        wordMeanings: [
          { term: 'सोमम्', transliteration: 'somam', meaning: 'the nourishing nectar Soma', meaningHi: 'आनंदमय सोम रस को' },
          { term: 'द्रविणम्', transliteration: 'draviṇam', meaning: 'inner wealth and strength', meaningHi: 'ऐश्वर्य और आत्मबल को' },
        ],
        commentaryHi:
          'भौतिक और आध्यात्मिक समृद्धि दोनों का स्रोत वही एक चिति-शक्ति है जो निष्काम समर्पण करने वाले हृदय में प्रकट होती है।',
        commentaryEn:
          'All spiritual nourishment and creative abundance flow naturally when the mind aligns through sincere offering.',
        practiceNote: 'Notice what quietly nourishes your steadiness without strain.',
      },
      {
        id: 'ds-3',
        number: 'Mantra 3',
        chapter: 'वागाम्भृणीय देवी सूक्तम्',
        sourceCitation: 'Ṛgveda Saṁhitā 10.125.3',
        sanskrit: 'अहं राष्ट्री सङ्गमनी वसूनां चिकितुषी प्रथमा यज्ञियानाम् ।\nतां मा देवा व्यदधुः पुरुत्रा भूरिस्थात्रां भूर्यावेशयन्तीम् ॥३॥',
        transliteration:
          'Ahaṁ rāṣṭrī saṅgamanī vasūnāṁ cikituṣī prathamā yajñiyānām | tāṁ mā devā vyadadhuḥ purutrā bhūristhātrāṁ bhūryāveśayantīm',
        hindi:
          'मैं ही संपूर्ण विश्व की साम्राज्ञी हूँ, समस्त निधियों को एकत्र करने वाली हूँ, परम ज्ञानस्वरूपा और पूजनीयों में प्रथम हूँ। अनेक रूपों में स्थित और सर्वत्र प्रवेश करने वाली मुझ एक ही देवी को देवगण अनेक स्थानों पर उपासते हैं।',
        english:
          'I am the Sovereign Queen, gatherer of all treasures, knowing all directly, foremost among those worthy of reverence. The gods establish Me in manifold places, abiding in many forms and entering all things.',
        wordMeanings: [
          { term: 'राष्ट्री', transliteration: 'rāṣṭrī', meaning: 'Sovereign Empress of the cosmos', meaningHi: 'समस्त विश्व की अधीश्वरी' },
          { term: 'चिकितुषी', transliteration: 'cikituṣī', meaning: 'knower of supreme Brahman', meaningHi: 'परब्रह्म-तत्व को जानने वाली' },
        ],
        commentaryHi:
          'राष्ट्री अर्थात् समस्त जगत की स्वामिनी; अनेक नाम-रूपों में दिखते हुए भी वे एक ही अखंड सत्ता हैं।',
        commentaryEn:
          'Diversity of temple forms and mantras reflects one undivided Sovereign Consciousness entering every being.',
        practiceNote: 'Honor the single awareness animating the variety of faces and sounds around you.',
      },
      {
        id: 'ds-4',
        number: 'Mantra 4',
        chapter: 'वागाम्भृणीय देवी सूक्तम्',
        sourceCitation: 'Ṛgveda Saṁhitā 10.125.4',
        sanskrit: 'मया सो अन्नमत्ति यो विपश्यति यः प्राणिति य ईं श‍ृणोत्युक्तम् ।\nअमन्तवो मां त उप क्षियन्ति श्रुधि श्रुत श्रद्दिवं ते वदामि ॥४॥',
        transliteration:
          'Mayā so annam atti yo vipaśyati yaḥ prāṇiti ya īṁ śṛṇoty uktam | amantavo māṁ ta upa kṣiyanti śrudhi śruta śraddhivaṁ te vadāmi',
        hindi:
          'मेरी ही शक्ति से प्रत्येक प्राणी अन्न ग्रहण करता है, देखता है, प्राण धारण कर श्वास लेता है और कही हुई वाणी सुनता है। जो मुझे नहीं जानते वे संकुचित रहते हैं; हे श्रवणयोग्य श्रोता! सुनो—मैं तुम्हें यह श्रद्धास्पद सत्य कहती हूँ।',
        english:
          'Through Me alone does every being eat food, see clearly, breathe vital air, and hear whatever is spoken. Those who recognize Me not remain diminished; listen, worthy seeker, I speak the trustworthy truth to you.',
        wordMeanings: [
          { term: 'मया', transliteration: 'mayā', meaning: 'by My power alone', meaningHi: 'मेरी ही शक्ति द्वारा' },
          { term: 'प्राणिति', transliteration: 'prāṇiti', meaning: 'breathes and lives', meaningHi: 'श्वास लेता और जीवित रहता है' },
        ],
        commentaryHi:
          'देखना, सुनना, भोजन पचाना और श्वास लेना—ये साधारण जैविक क्रियाएँ नहीं, प्रत्येक क्षण घटित होने वाली पराशक्ति की जीवंत साक्षी हैं।',
        commentaryEn:
          'Breathing, seeing, and hearing are themselves direct encounters with the living Goddess.',
        practiceNote: 'Take three mindful breaths feeling Vāk-Śakti moving naturally as breath itself.',
      },
      {
        id: 'ds-5',
        number: 'Mantra 5',
        chapter: 'वागाम्भृणीय देवी सूक्तम्',
        sourceCitation: 'Ṛgveda Saṁhitā 10.125.5',
        sanskrit: 'अहमेव स्वयमिदं वदामि जुष्टं देवेभिरुत मानुषेभिः ।\nयं कामये तं तमुग्रं कृणोमि तं ब्रह्माणं तमृषिं तं सुमेधाम् ॥५॥',
        transliteration:
          'Aham eva svayam idaṁ vadāmi juṣṭaṁ devebhir uta mānuṣebhiḥ | yaṁ kāmaye taṁ tam ugraṁ kṛṇomi taṁ brahmāṇaṁ tam ṛṣiṁ taṁ sumedhām',
        hindi:
          'मैं स्वयं ही यह देवों और मनुष्यों को प्रिय सत्य कहती हूँ। जिस साधक पर मैं कृपा करती हूँ, उसी को मैं तेजस्वी, वेदमर्मज्ञ ब्रह्मा, सत्यद्रष्टा ऋषि और परम मेधावी बना देती हूँ।',
        english:
          'I Myself declare this truth cherished alike by gods and humans: whomsoever I favor, I make radiant and mighty, I make a creator, a seer (Ṛṣi), and deeply wise.',
        wordMeanings: [
          { term: 'ऋषिम्', transliteration: 'ṛṣim', meaning: 'truth-seer', meaningHi: 'सत्यद्रष्टा ऋषि' },
          { term: 'सुमेधाम्', transliteration: 'sumedhām', meaning: 'endowed with luminous intellect', meaningHi: 'परम प्रज्ञावान' },
        ],
        commentaryHi:
          'प्रज्ञा, कवित्व और ऋषि-दृष्टि अहंकार की उपज नहीं, बल्कि पराशक्ति के अनुग्रह का सहज फल है।',
        commentaryEn:
          'Luminous insight and wisdom flower when personal striving yields to grace.',
        practiceNote: 'Acknowledge any moment of clarity with quiet gratitude rather than ownership.',
      },
      {
        id: 'ds-6',
        number: 'Mantra 6',
        chapter: 'वागाम्भृणीय देवी सूक्तम्',
        sourceCitation: 'Ṛgveda Saṁhitā 10.125.6',
        sanskrit: 'अहं रुद्राय धनुरा तनोमि ब्रह्मद्विषे शरवे हन्तवा उ ।\nअहं जनाय समदं कृणोम्यहं द्यावापृथिवी आ विवेश ॥६॥',
        transliteration:
          'Ahaṁ rudrāya dhanur ā tanomi brahmadviṣe śarave hantavā u | ahaṁ janāya samadaṁ kṛṇomy ahaṁ dyāvāpṛthivī ā viveśa',
        hindi:
          'मैं ही सत्य-द्वेषी असुर-प्रवृत्ति के नाश हेतु रुद्र के धनुष पर प्रत्यंचा चढ़ाती हूँ। मैं ही सत्पुरुषों की रक्षा हेतु संग्राम करती हूँ और मैं ही द्युलोक तथा पृथिवी दोनों में व्याप्त हूँ।',
        english:
          'I bend the bow for Rudra that His arrow may strike down the hater of sacred truth. I strive for the protection of the good, and I pervade both heaven and earth.',
        wordMeanings: [
          { term: 'रुद्राय धनुः', transliteration: 'rudrāya dhanuḥ', meaning: 'the bow for Rudra', meaningHi: 'रुद्र के धनुष को' },
          { term: 'द्यावापृथिवी', transliteration: 'dyāvāpṛthivī', meaning: 'heaven and earth', meaningHi: 'द्युलोक और पृथ्वी में' },
        ],
        commentaryHi:
          'रुद्र का धनुष भी शक्ति के ही आश्रय से तनता है—यही शिव-शक्ति सामरस्य का वैदिक बीज है।',
        commentaryEn:
          'Even Rudra’s protective bow draws its tension from Śakti—early Vedic witness to Shiva-Shakti inseparability.',
        practiceNote: 'Balance fierce clarity against illusion with peaceful goodwill toward all beings.',
      },
      {
        id: 'ds-7',
        number: 'Mantra 7',
        chapter: 'वागाम्भृणीय देवी सूक्तम्',
        sourceCitation: 'Ṛgveda Saṁhitā 10.125.7',
        sanskrit: 'अहं सुवे पितरमस्य मूर्धन्मम योनिरप्स्वन्तः समुद्रे ।\nततो वि तिष्ठे भुवनानु विश्वोतामूं द्यां वर्ष्मणोप स्पृशामि ॥७॥',
        transliteration:
          'Ahaṁ suve pitaram asya mūrdhan mama yonir apsv antaḥ samudre | tato vi tiṣṭhe bhuvanānu viśvotāmūṁ dyāṁ varṣmaṇopa spṛśāmi',
        hindi:
          'मैं ही इस जगत के आश्रय द्युलोक को परम आधार के रूप में प्रकट करती हूँ; मेरा मूल स्थान अंतःसमुद्र (परमात्म-चैतन्य) में है। वहीं से मैं समस्त भुवनों में व्याप्त रहती हूँ और अपने व्यापक रूप से स्वर्गलोक का स्पर्श करती हूँ।',
        english:
          'On the summit of this cosmos I bring forth the heavens; My birthplace is within the boundless waters of the inner ocean. From there I spread across all worlds and touch yonder sky with My majestic form.',
        wordMeanings: [
          { term: 'मम योनिः', transliteration: 'mama yoniḥ', meaning: 'My infinite source', meaningHi: 'मेरा उद्गम स्थान' },
          { term: 'भुवनानु विश्वा', transliteration: 'bhuvanānu viśvā', meaning: 'throughout all worlds', meaningHi: 'समस्त भुवनों में' },
        ],
        commentaryHi:
          'अंतःसमुद्र से तात्पर्य असीम चेतना का सागर है जहाँ से संपूर्ण ब्रह्माण्ड तरंगों की भाँति उठता है।',
        commentaryEn:
          'All worlds rise like shimmering waves from the ocean of undivided awareness.',
        practiceNote: 'Sense the body and surrounding space resting inside a quiet, shoreless expanse.',
      },
      {
        id: 'ds-8',
        number: 'Mantra 8',
        chapter: 'वागाम्भृणीय देवी सूक्तम्',
        sourceCitation: 'Ṛgveda Saṁhitā 10.125.8',
        sanskrit: 'अहमेव वात इव प्र वाम्यारभमाणा भुवनानि विश्वा ।\nपरो दिवा पर एना पृथिव्यैतावती महिना सं बभूव ॥८॥',
        transliteration:
          'Aham eva vāta iva pra vāmy ārabhamāṇā bhuvanāni viśvā | paro divā para enā pṛthivyaitāvatī mahinā saṁ babhūva',
        hindi:
          'समस्त भुवनों का सृजन करती हुई मैं ही वायु के समान स्वतंत्र रूप से प्रवाहित होती हूँ। द्युलोक से भी परे और इस पृथिवी से भी अतीत—मैं अपनी ही महिमा से इतनी अनंत रूप होकर विद्यमान हूँ।',
        english:
          'Like the free wind I blow across existence, bringing all worlds into being. Beyond heaven and beyond this earth, such is the infinite majesty I have become.',
        wordMeanings: [
          { term: 'वात इव', transliteration: 'vāta iva', meaning: 'like the untethered wind', meaningHi: 'स्वतंत्र पवन के समान' },
          { term: 'परो दिवा', transliteration: 'paro divā', meaning: 'beyond even heaven', meaningHi: 'द्युलोक से भी परे' },
        ],
        commentaryHi:
          'अन्तिम मंत्र स्वातंत्र्य-शक्ति की पराकाष्ठा है—जो भीतर और बाहर सर्वत्र पवन की भाँति मुक्त प्रवाहित होते हुए भी देश-काल से परे है।',
        commentaryEn:
          'The concluding mantra celebrates complete sovereignty: moving through all things like the wind while remaining forever beyond limit.',
        practiceNote: 'Exhale completely and rest in the open stillness beyond both thought and boundary.',
      },
    ],
  },
  {
    id: 'ratri-suktam-rv',
    title: 'Rātri Sūktam',
    sanskritTitle: 'रात्रि सूक्तम् (ऋग्वेद १०.१२७)',
    hindiTitle: 'ऋग्वेद १०.१२७ · रात्रि देवी सूक्त',
    category: 'Veda',
    tradition: 'Ṛgveda & Saptaśatī Tradition',
    universe: 'shakti',
    primaryRealmId: 'stotra-sadhana',
    secondaryRealmIds: ['kali-kula', 'devi-puranas'],
    sourceLanguage: 'Sanskrit',
    coverageStatus: 'Complete Text',
    fullTextStatus: 'Complete and Source Verified',
    documentedTotalExtent: '8 Mantras (Ṛgveda Saṁhitā 10.127.1–8)',
    era: 'Vedic Saṁhitā Canon',
    author: 'Ṛṣi Kuśika / Rātri Bhāradvājī',
    summary:
      'Complete eight-mantra Vedic hymn to the luminous star-crowned Night (Rātri Devī) who shelters weary beings in stillness and watches with countless quiet stars.',
    summaryHi:
      'ऋग्वेद के वे सम्पूर्ण ८ मंत्र जो तारा-मंडित शांत रात्रि देवी की वंदना करते हैं—जो थके प्राणियों को विश्राम और अंधकार में अभय देती हैं।',
    verses: [
      {
        id: 'rat-1',
        number: 'Mantra 1',
        chapter: 'रात्रि सूक्तम्',
        sourceCitation: 'Ṛgveda Saṁhitā 10.127.1',
        sanskrit: 'रात्री व्यख्यदायती पुरुत्रा देव्यक्षभिः ।\nविश्वा अधि श्रियोऽधित ॥१॥',
        transliteration: 'Rātrī vyakhyad āyatī purutrā devy akṣabhiḥ | viśvā adhi śriyo’dhita',
        hindi:
          'आगमन करती हुई रात्रि देवी ने अपने असंख्य तारारूपी नेत्रों से चारों ओर सब कुछ देख लिया है और उन्होंने समस्त शोभा को अपने भीतर धारण कर लिया है।',
        english:
          'Night approaching shines forth across all places with Her countless starry eyes, assuming every splendor as Her own.',
        commentaryHi: 'रात्रि जड़ अंधकार नहीं, असंख्य नक्षत्र-नेत्रों से निहारने वाली जागृत करुणा है।',
        commentaryEn: 'Night is not blind obscurity but tender, luminous stillness watching with innumerable stars.',
        practiceNote: 'Soften the gaze and sense stillness embracing the entire sky.',
      },
      {
        id: 'rat-2',
        number: 'Mantra 2',
        chapter: 'रात्रि सूक्तम्',
        sourceCitation: 'Ṛgveda Saṁhitā 10.127.2',
        sanskrit: 'ओर्वप्रा अमर्त्या निवतो देव्युद्वतः ।\nज्योतिषा बाधते तमः ॥२॥',
        transliteration: 'Orvaprā amartyā nivato devy udvataḥ | jyotiṣā bādhate tamaḥ',
        hindi:
          'अमर रात्रि देवी ने विस्तृत अंतरिक्ष, निचली घाटियों और ऊँचे शिखरों को व्याप्त कर लिया है और अपने सौम्य प्रकाश से घने अंधकार को दूर कर रही हैं।',
        english:
          'The immortal Goddess fills wide space, deep valleys, and high peaks, gently dispelling darkness with Her quiet radiance.',
        commentaryHi: 'बाहरी अँधेरे में भी चंद्र-नक्षत्रों की सूक्ष्म ज्योति से वे मार्ग आलोकित रखती हैं।',
        commentaryEn: 'Even amidst darkness, quiet starlight dissolves fear across low valleys and summits alike.',
        practiceNote: 'Notice subtle clarity present even behind closed eyelids.',
      },
      {
        id: 'rat-3',
        number: 'Mantra 3',
        chapter: 'रात्रि सूक्तम्',
        sourceCitation: 'Ṛgveda Saṁhitā 10.127.3',
        sanskrit: 'निरु स्वसारमस्कृतोषसं देव्यायती ।\nअपेदु हासते तमः ॥३॥',
        transliteration: 'Nir u svasāram askṛtoṣasaṁ devy āyatī | aped u hāsate tamaḥ',
        hindi:
          'आगमन करती हुई रात्रि देवी ने अपनी बहन उषा (प्रभात) का स्वागत-मार्ग प्रशस्त किया है; उनके स्पर्श से जड़ अंधकार पलायन कर जाता है।',
        english:
          'Drawing near, the Goddess prepares the way for Her sister Uṣas (Dawn); before Her, oppressive darkness recedes.',
        commentaryHi: 'विश्राम और जागरण परस्पर शत्रु नहीं, उषा और रात्रि की तरह दो सगी बहनें हैं।',
        commentaryEn: 'Stillness and renewal are twin sisters—rest calmly prepares the dawn.',
        practiceNote: 'Let daytime effort rest deeply without forcing tomorrow.',
      },
      {
        id: 'rat-4',
        number: 'Mantra 4',
        chapter: 'रात्रि सूक्तम्',
        sourceCitation: 'Ṛgveda Saṁhitā 10.127.4',
        sanskrit: 'सा नो अद्य यस्या वयं नि ते यामन्नविक्ष्महि ।\nवृक्षे न वसतिं वयः ॥४॥',
        transliteration: 'Sā no adya yasyā vayaṁ ni te yāmann avikṣmahi | vṛkṣe na vasatiṁ vayaḥ',
        hindi:
          'हे रात्रि देवी! आज आप हमें वैसी ही शांति दीजिए, जिनके आश्रय में हम ठीक वैसे विश्राम कर रहे हैं जैसे संध्या को पक्षी अपने वृक्ष-नीड़ में लौट आते हैं।',
        english:
          'Be gracious to us today, O Night, at whose coming we settle to rest like birds returning home to their nest in the tree.',
        commentaryHi: 'वृक्ष में लौटते पक्षियों का सुंदर वैदिक उपमान हृदय को तुरंत अभय दे देता है।',
        commentaryEn: 'The Vedic image of birds returning home to the tree conveys effortless trust and sanctuary.',
        practiceNote: 'Release scattered attention back to its quiet home in the heart.',
      },
      {
        id: 'rat-5',
        number: 'Mantra 5',
        chapter: 'रात्रि सूक्तम्',
        sourceCitation: 'Ṛgveda Saṁhitā 10.127.5',
        sanskrit: 'नि ग्रामासो अविक्षत नि पद्‍वन्तो नि पक्षिणः ।\nनि श्येनासश्चिदर्थिनः ॥५॥',
        transliteration: 'Ni grāmāso avikṣata ni padvanto ni pakṣiṇaḥ | ni śyenāsaś cid arthinaḥ',
        hindi:
          'गाँव के निवासी शांत होकर सो गए हैं, चलने वाले पशु, उड़ने वाले पक्षी और यहाँ तक कि चतुर श्येन (बाज) भी अपने विश्राम में लीन हो गए हैं।',
        english:
          'Villages have settled into quietude, creatures that walk and birds that fly alike are resting, and even the swift hawks pause their flight.',
        commentaryHi: 'रात्रि समूचे चराचर जगत को एक ही लय में विश्रांति प्रदान करती है।',
        commentaryEn: 'Every restless motion dissolves cleanly into universal rest.',
        practiceNote: 'Allow jaw, shoulders, and breath to drop into complete quiet.',
      },
      {
        id: 'rat-6',
        number: 'Mantra 6',
        chapter: 'रात्रि सूक्तम्',
        sourceCitation: 'Ṛgveda Saṁhitā 10.127.6',
        sanskrit: 'यावया वृक्यं वृकं यवय स्तेनमूर्म्ये ।\nअथा नः सुतरा भव ॥६॥',
        transliteration: 'Yāvayā vṛkyaṁ vṛkaṁ yavaya stenam ūrmye | athā naḥ sutarā bhava',
        hindi:
          'हे उर्म्या (तरंगों वाली रात्रि)! हिंसक भेड़िये, भेड़िया-प्रवृत्ति और भीतर-बाहर के चोरों (भय व मोह) को दूर रखें और हमारे लिए अत्यंत सुखपूर्वक पार करने योग्य बनें।',
        english:
          'Keep fierce danger far away, ward off every thief of peace, O Luminous Night, and become effortless for us to cross safely.',
        commentaryHi: 'अभय और मन की रक्षा की सरल प्रार्थना।',
        commentaryEn: 'Quiet confidence that serene awareness guards against inner anxieties.',
        practiceNote: 'Breathe slowly and let fear lose its foothold.',
      },
      {
        id: 'rat-7',
        number: 'Mantra 7',
        chapter: 'रात्रि सूक्तम्',
        sourceCitation: 'Ṛgveda Saṁhitā 10.127.7',
        sanskrit: 'उप मा पेपिशत्तमः कृष्णं व्यक्तमस्थित ।\nउष ऋणेव यातय ॥७॥',
        transliteration: 'Upa mā pepiśat tamaḥ kṛṣṇaṁ vyaktam asthita | uṣa ṛṇeva yātaya',
        hindi:
          'चितकबरी तारामयी श्याम रात्रि मेरे निकट आ चुकी है; हे उषा देवी, जिस प्रकार ऋण चुकाकर चित्त हल्का होता है, वैसे ही हमारे सभी संशय दूर कीजिए।',
        english:
          'Adorned dark Night has drawn near around me clearly revealed; O Dawn-to-come, clear our burdens as debts are cleanly settled.',
        commentaryHi: 'रात्रि और उषा दोनों मिलकर साधक के समस्त संचित भार शांत करती हैं।',
        commentaryEn: 'Stillness clears mental fatigue just as clean resolution settles old debts.',
        practiceNote: 'Let unfinished mental debates wait peacefully until morning.',
      },
      {
        id: 'rat-8',
        number: 'Mantra 8',
        chapter: 'रात्रि सूक्तम्',
        sourceCitation: 'Ṛgveda Saṁhitā 10.127.8',
        sanskrit: 'उप ते गा इवाकरं वृणीष्व दुहितर्दिवः ।\nरात्रि स्तोमं न जिग्युषे ॥८॥',
        transliteration: 'Upa te gā ivākaraṁ vṛṇīṣva duhitardivaḥ | rātri stomaṁ na jigyuṣe',
        hindi:
          'हे द्युलोक की पुत्री रात्रि देवी! जैसे गोप अपनी गाएँ सहेजकर अर्पित करता है और जैसे विजयी वीर को स्तुति अर्पित होती है, वैसे ही मेरी यह स्तुति आप सहर्ष स्वीकार करें।',
        english:
          'Daughter of Heaven, I offer this hymn to You as homeward cattle are gathered or praise is offered to a victor—accept this song, O Night.',
        commentaryHi: 'समर्पण और कृतज्ञता के साथ वैदिक रात्रि सूक्त की समाप्ति होती है।',
        commentaryEn: 'Concludes with tender gratitude, offering speech back into silent night.',
        practiceNote: 'Rest in quiet gratitude before closing meditation or sleep.',
      },
    ],
  },
];

/**
 * Pair 2 (Complete Short Śākta Upaniṣad + Modular Companion Pair Entry)
 */
export const SHAKTI_PAIR_UPANISHAD_SHORT: GranthaPairModule = [
  {
    id: 'bahvrica-upanishad',
    title: 'Bahvṛcopaniṣad',
    sanskritTitle: 'बह्वृचोपनिषद् (ऋग्वेदीय शाक्तोपनिषद्)',
    hindiTitle: 'बह्वृच उपनिषद् · सम्पूर्ण मूल पाठ',
    category: 'Upanishad',
    tradition: 'Ṛgveda Śākta Brahmavidyā',
    universe: 'shakti',
    primaryRealmId: 'shakta-upanishads',
    secondaryRealmIds: ['sri-vidya'],
    sourceLanguage: 'Sanskrit',
    coverageStatus: 'Complete Text',
    fullTextStatus: 'Complete and Source Verified',
    documentedTotalExtent: '5 Canonical Prose-Mantra Khaṇḍas',
    era: 'Classical Śākta Upaniṣad Canon',
    author: 'Ṛgveda Tradition',
    summary:
      'Complete short Ṛgvedic Śākta Upaniṣad declaring that the Goddess alone existed in the beginning and gave rise to the universe, consciousness, and non-dual Ātman.',
    summaryHi:
      'ऋग्वेद परम्परा का सम्पूर्ण संक्षिप्त शाक्त उपनिषद्, जो आरम्भ में केवल अद्वैत देवी के विद्यमान होने और आत्म-ब्रह्म ऐक्य का प्रतिपादन करता है।',
    verses: [
      {
        id: 'bu-1',
        number: 'Khaṇḍa 1',
        chapter: 'अद्वैत पराशक्ति-सृष्टिः',
        sourceCitation: 'Bahvṛcopaniṣad · Khaṇḍa 1',
        sanskrit: 'ॐ देवी ह्येकाग्र आसीत् । सैव जगदण्डमसृजत् । कामकलेति विज्ञायते । शृङ्गारकलेति विज्ञायते ॥१॥',
        transliteration:
          'Om devī hy ekāgra āsīt | saiva jagadaṇḍam asṛjat | kāmakaleti vijñāyate | śṛṅgārakaleti vijñāyate',
        hindi:
          'ॐ। सृष्टि के आदि में एकमात्र देवी ही अद्वितीय रूप से विद्यमान थीं। उन्होंने ही इस ब्रह्माण्ड की रचना की। वे ही "कामकला" और "शृंगारकला" के रूप में जानी जाती हैं।',
        english:
          'Om. In the beginning, the Goddess alone existed without a second. She alone projected the cosmic egg; She is known as Kāmakalā and Śṛṅgārakalā.',
        commentaryHi: 'यहाँ कामकला का अर्थ सांसारिक कामना नहीं, सृष्टि को स्फुरित करने वाली असीम इच्छा-विमर्श शक्ति है।',
        commentaryEn: 'Kāmakalā here signifies not restless desire, but the pure creative vibration of Śrī Vidyā awareness.',
        practiceNote: 'Reflect on creative energy arising directly out of quiet undivided stillness.',
      },
      {
        id: 'bu-2',
        number: 'Khaṇḍa 2',
        chapter: 'अद्वैत पराशक्ति-सृष्टिः',
        sourceCitation: 'Bahvṛcopaniṣad · Khaṇḍa 2',
        sanskrit: 'तस्या एव ब्रह्मा अजीजनत् । विष्णुरजीजनत् । रुद्रो अजीजनत् । सर्वे मरुद्गणा अजीजनन् । गन्धर्वाप्सरसः किन्नरा वादित्रवाद्यवादकाः समन्तादजीजनन् ॥२॥',
        transliteration:
          'Tasyā eva brahmā ajījanat | viṣṇur ajījanat | rudro ajījanat | sarve marudgaṇā ajījanan...',
        hindi:
          'उन्हीं महादेवी से ब्रह्मा प्रकट हुए, उन्हीं से विष्णु और रुद्र उत्पन्न हुए; उन्हीं से मरुद्गण, गन्धर्व, अप्सराएँ तथा समस्त जगत का संगीत-सौन्दर्य सर्वत्र प्रकट हुआ।',
        english:
          'From Her alone Brahmā was born, Viṣṇu was born, Rudra was born; from Her arose all wind-deities, celestial musicians, harmonies, and forms everywhere.',
        commentaryHi: 'त्रिदेव और समस्त कलाएँ एक ही पराशक्ति की लय से जन्म लेती हैं।',
        commentaryEn: 'Creation, sustenance, and transformation alike unfold within Parāśakti.',
        practiceNote: 'Hear sound and movement as expressions of one unbroken source.',
      },
      {
        id: 'bu-3',
        number: 'Khaṇḍa 3',
        chapter: 'षोडशी परा महाविद्या',
        sourceCitation: 'Bahvṛcopaniṣad · Khaṇḍa 3',
        sanskrit: 'सैषा परा शक्तिः । सैषा शाम्भवी विद्या कादिहादिसादीति च उच्यते । सैषा वाग्वैभवी । सैषा बाला षोडशी पञ्चदशी महात्रिपुरसुन्दरी ॥३॥',
        transliteration:
          'Saiṣā parā śaktiḥ | saiṣā śāmbhavī vidyā... saiṣā bālā ṣoḍaśī pañcadaśī mahātripurasundarī',
        hindi:
          'वे ही परा शक्ति हैं। वे ही कादि-हादि विद्या रूपिणी शाम्भवी विद्या हैं। वे ही वाग्-वैभवी, बाला, षोडशी, पञ्चदशी और महात्रिपुरसुन्दरी हैं।',
        english:
          'She indeed is Parā Śakti; She is Śāmbhavī Vidyā honored across Ka-ādi and Ha-ādi lineages. She is the Majesty of Speech, Bālā, Ṣoḍaśī, Pañcadaśī, and Mahātripurasundarī.',
        commentaryHi: 'शाक्त परंपरा की समस्त प्रमुख विद्याओं को एक ही महात्रिपुरसुन्दरी में समाहित बताया गया है।',
        commentaryEn: 'Reconciles all distinct Śrī Vidyā mantra streams as facets of one indivisible wisdom.',
        practiceNote: 'Honor different spiritual paths as radiant facets of one diamond.',
      },
      {
        id: 'bu-4',
        number: 'Khaṇḍa 4',
        chapter: 'षोडशी परा महाविद्या',
        sourceCitation: 'Bahvṛcopaniṣad · Khaṇḍa 4',
        sanskrit: 'सैषा आत्मशक्तिः । सैषा विश्वमोहिनी पाशाङ्कुशधनुर्बाणधरा । सैषा श्रीमहाविद्या । य एवं वेद स तरति शोकम् ॥४॥',
        transliteration:
          'Saiṣā ātmaśaktiḥ | saiṣā viśvamohinī pāśāṅkuśa-dhanurbāṇadharā | saiṣā śrīmahāvidyā | ya evaṁ veda sa tarati śokam',
        hindi:
          'वे ही प्रत्येक जीव की आत्म-शक्ति हैं। पाश, अंकुश, धनुष और बाण धारण करने वाली वे ही श्रीमहाविद्या हैं। जो इस सत्य को जान लेता है, वह समस्त शोक से पार हो जाता है।',
        english:
          'She alone is Ātma-Śakti, the inner power of the Self, holding noose, goad, bow, and arrows as Śrī Mahāvidyā. Whoever realizes this crosses cleanly beyond all sorrow.',
        commentaryHi: 'बाहरी आयुध वास्तव में मन के चार तत्व हैं—इच्छा (धनुष), ज्ञान (अंकुश), राग (पाश) और पञ्चतन्मात्रा (बाण)।',
        commentaryEn: 'Iconographic emblems represent inner mental faculties mastered in calm awakening.',
        practiceNote: 'Observe passing desires with clarity—seeing them rest safely within awareness.',
      },
      {
        id: 'bu-5',
        number: 'Khaṇḍa 5',
        chapter: 'आत्मब्रह्म-ऐक्यम्',
        sourceCitation: 'Bahvṛcopaniṣad · Khaṇḍa 5',
        sanskrit: 'आत्मा ब्रह्मेति ब्रह्मैवाहमस्मीति ऐक्येन संभाव्यमानं परं ब्रह्मैव भवतीति उपनिषत् ॥५॥',
        transliteration:
          'Ātmā brahmeti brahmaivāham asmīti aikyena saṁbhāvyamānaṁ paraṁ brahmaiva bhavatīti upaniṣat',
        hindi:
          '"आत्मा ही ब्रह्म है" और "मैं ही वह ब्रह्म हूँ"—इस अद्वैत ऐक्य की भावना से साधक साक्षात् परब्रह्म ही हो जाता है। यही इस उपनिषद् का रहस्य है।',
        english:
          '“The Self is Brahman” and “I alone am Brahman”—contemplating this undivided unity, one becomes the Supreme Absolute itself. Such is the Upaniṣad.',
        commentaryHi: 'द्वैत भेद का पूर्ण अवसान—जहाँ उपासक और उपास्य देवी एक ही अद्वैत सत्ता में लीन हो जाते हैं।',
        commentaryEn: 'Culminates in pure non-dual Vedāntic realization uniting Devī and the inner Self.',
        practiceNote: 'Sit silently after reading and rest in undivided “I Am” without qualifier.',
      },
    ],
  },
  {
    id: 'bhavanopanishad',
    title: 'Bhāvanopaniṣad',
    sanskritTitle: 'भावोपनिषद् (श्रीचक्र-अन्तर्यागः)',
    hindiTitle: 'भावनोपनिषद् · शरीर ही श्रीचक्र',
    category: 'Upanishad',
    tradition: 'Śrī Vidyā & Atharvaveda Upaniṣad',
    universe: 'shakti',
    primaryRealmId: 'shakta-upanishads',
    secondaryRealmIds: ['sri-vidya', 'shakta-tantra'],
    sourceLanguage: 'Sanskrit',
    coverageStatus: 'Complete Text',
    fullTextStatus: 'Complete and Source Verified',
    documentedTotalExtent: '38/38 Sūtras (Complete Śrī Cakra Antaryāga Treatise)',
    era: 'Classical Śrī Vidyā Upaniṣad',
    author: 'Atharvaveda · Commented by Bhāskararāya',
    summary:
      'Celebrated contemplative Upaniṣad mapping every enclosure of the Śrī Cakra directly onto the human body, breath, senses, and joyful inner awareness.',
    summaryHi:
      'अत्यंत प्रसिद्ध शाक्त उपनिषद्, जो बाहर की श्रीचक्र-पूजा को भीतर अपने शरीर, प्राण, इन्द्रियों और आनंदमय चेतना से एकाकार कर देता है।',
    verses: BHAVANOPANISHAD_VERIFIED_VERSES,
  },
];

/**
 * Modular Grantha Pair #3: Classical Śākta Devotional Hymns of Ādi Śaṅkarācārya
 * (Śrī Bhavānī Aṣṭakam + Śrī Annapūrṇā Stotram).
 * Cleanly mounts 2 complete traditional stotras into the Shakti corpus.
 */
export const SHAKTI_PAIR_HYMNS_SANKARA: GranthaPairModule = [
  {
    id: 'bhavani-ashtakam',
    title: 'Śrī Bhavānī Aṣṭakam',
    sanskritTitle: 'श्रीभवान्यष्टकम् (गतिस्त्वं गतिस्त्वं त्वमेका भवानि)',
    hindiTitle: 'आदि शङ्कराचार्य कृत · श्री भवान्यष्टकम्',
    category: 'Stotra',
    tradition: 'Advaita Bhaktimārga · Śākta Stotra',
    universe: 'shakti',
    primaryRealmId: 'stotra-sadhana',
    secondaryRealmIds: ['sri-vidya'],
    sourceLanguage: 'Sanskrit',
    coverageStatus: 'Complete Text',
    fullTextStatus: 'Complete and Source Verified',
    documentedTotalExtent: '8/8 Stanzas (Complete Bhujaṅgaprayāta Hymn)',
    era: 'Classical Canon',
    author: 'Ādi Śaṅkarācārya',
    summary:
      'Eight-verse masterpiece in swift Bhujaṅgaprayāta metre by Ādi Śaṅkarācārya—renouncing worldly reliance and formal pride to take absolute refuge in Mother Bhavānī alone.',
    summaryHi:
      'आदि शङ्कराचार्य विरचित आठ श्लोकों की अनन्य शरणागति-स्तुति, जहाँ लौकिक आश्रय और विद्या-अभिमान से परे केवल माँ भवानी को ही एकमात्र गति स्वीकार किया गया है।',
    verses: [
      {
        id: 'ba-1',
        number: 'Śloka 1',
        chapter: 'श्रीभवान्यष्टकम् (श्लोक १–८)',
        sourceCitation: 'Śrī Bhavānī Aṣṭakam · Verse 1',
        sanskrit:
          'न तातो न माता न बन्धुर्न दाता न पुत्रो न पुत्री न भृत्यो न भर्ता ।\nन जाया न विद्या न वृत्तिर्ममैव गतिस्त्वं गतिस्त्वं त्वमेका भवानि ॥१॥',
        transliteration:
          'Na tāto na mātā na bandhur na dātā na putro na putrī na bhṛtyo na bhartā | na jāyā na vidyā na vṛttir mamaiva gatis tvaṁ gatis tvaṁ tvam ekā bhavāni',
        hindi:
          'न पिता, न माता, न बन्धु, न कोई दाता, न पुत्र, न पुत्री, न सेवक, न स्वामी, न पत्नी, न विद्या और न मेरी कोई आजीविका ही मेरा स्थायी सहारा है—हे माँ भवानी! आप ही, केवल एकमात्र आप ही मेरी गति (शरण) हैं।',
        english:
          'Neither father nor mother, neither kinsman nor benefactor, neither son nor daughter, neither servant nor master, neither spouse nor learning nor livelihood is truly mine—You are my refuge, You alone are my sole refuge, O Bhavānī.',
        wordMeanings: [
          { term: 'तातः', transliteration: 'tātaḥ', meaning: 'father', meaningHi: 'पिता' },
          { term: 'वृत्तिः', transliteration: 'vṛttiḥ', meaning: 'livelihood, profession', meaningHi: 'आजीविका / जीविका' },
          { term: 'गतिः', transliteration: 'gatiḥ', meaning: 'refuge, ultimate destination', meaningHi: 'शरण / अंतिम आश्रय' },
        ],
        commentaryHi: 'सम्बन्धों और उपार्जित विद्याओं की नश्वरता को समझकर अद्वैत शरणागति की प्रथम पुकार।',
        commentaryEn: 'Opens with total candor: every finite support eventually drops away, leaving the Mother as the single constant.',
        practiceNote: 'Recall today one outer prop you worry over, and inwardly place it in the Mother’s hands.',
      },
      {
        id: 'ba-2',
        number: 'Śloka 2',
        chapter: 'श्रीभवान्यष्टकम् (श्लोक १–८)',
        sourceCitation: 'Śrī Bhavānī Aṣṭakam · Verse 2',
        sanskrit:
          'भवाब्धावपारे महादुःखभीरुः पपात प्रकामी प्रलोभी प्रमत्तः ।\nकुसंसारपाशप्रबद्धः सदाहं गतिस्त्वं गतिस्त्वं त्वमेका भवानि ॥२॥',
        transliteration:
          'Bhavābdhāv apāre mahāduḥkhabhīruḥ papāta prakāmī pralobhī pramattaḥ | kusaṁsārapāśaprabaddhaḥ sadāhaṁ gatis tvaṁ gatis tvaṁ tvam ekā bhavāni',
        hindi:
          'इस अपार संसार-सागर में महादुःखों से भयभीत होकर मैं कामना, लोभ और प्रमाद के वश हो गिर पड़ा हूँ और कुसंसार के बन्धन में सदा बँधा हुआ हूँ—हे भवानी! केवल एकमात्र आप ही मेरी गति हैं।',
        english:
          'Into this boundless ocean of becoming, terrified of great sorrow, I have fallen—driven by craving, greed, and heedlessness, bound fast in worldly snares—You alone are my refuge, O Bhavānī.',
        wordMeanings: [
          { term: 'भवाब्धौ', transliteration: 'bhavābdhau', meaning: 'in the ocean of worldly existence', meaningHi: 'भवसागर में' },
          { term: 'प्रमत्तः', transliteration: 'pramattaḥ', meaning: 'intoxicated / heedless', meaningHi: 'प्रमादग्रस्त' },
        ],
        commentaryHi: 'अपनी कमजोरियों को छिपाने के बजाय ईश्वर के सामने निष्कपट स्वीकार ही भक्ति का द्वार है।',
        commentaryEn: 'Honest self-acknowledgment without self-condemnation clears the path for grace.',
        practiceNote: 'Meet your own restlessness gently rather than masking it.',
      },
      {
        id: 'ba-3',
        number: 'Śloka 3',
        chapter: 'श्रीभवान्यष्टकम् (श्लोक १–८)',
        sourceCitation: 'Śrī Bhavānī Aṣṭakam · Verse 3',
        sanskrit:
          'न जानामि दानं न च ध्यानयोगं न जानामि तन्त्रं न च स्तोत्रमन्त्रम् ।\nन जानामि पूजां न च न्यासयोगं गतिस्त्वं गतिस्त्वं त्वमेका भवानि ॥३॥',
        transliteration:
          'Na jānāmi dānaṁ na ca dhyānayogaṁ na jānāmi tantraṁ na ca stotramantram | na jānāmi pūjāṁ na ca nyāsayogaṁ gatis tvaṁ gatis tvaṁ tvam ekā bhavāni',
        hindi:
          'न मैं दान की विधि जानता हूँ और न ध्यानयोग; न मैं तन्त्र जानता हूँ और न स्तोत्र-मन्त्र। न मुझे पूजा का विधान आता है और न ही न्यासयोग—हे माँ भवानी! केवल आप ही मेरी एकमात्र गति हैं।',
        english:
          'I know neither formal charity nor the yoga of meditation; I know neither tantra nor hymns and mantras; I know neither ritual worship nor the yoga of nyāsa—You alone are my refuge, O Bhavānī.',
        wordMeanings: [
          { term: 'ध्यानयोगम्', transliteration: 'dhyānayogam', meaning: 'discipline of meditation', meaningHi: 'ध्यान की साधना' },
          { term: 'न्यासयोगम्', transliteration: 'nyāsayogam', meaning: 'ritual consecration of body centers', meaningHi: 'अंग-न्यास की विधि' },
        ],
        commentaryHi: 'शास्त्र और कर्मकाण्ड के आडम्बर से मुक्त, अनपढ़ से लेकर विद्वान तक सबके लिए समान भक्ति-सूत्र।',
        commentaryEn: 'Frees the heart from anxiety over ritual mastery: love needs no technical credential.',
        practiceNote: 'Let a single sincere breath replace any feeling of spiritual inadequacy.',
      },
      {
        id: 'ba-4',
        number: 'Śloka 4',
        chapter: 'श्रीभवान्यष्टकम् (श्लोक १–८)',
        sourceCitation: 'Śrī Bhavānī Aṣṭakam · Verse 4',
        sanskrit:
          'न जानामि पुण्यं न जानामि तीर्थं न जानामि मुक्तिं लयं वा कदाचित् ।\nन जानामि भक्तिं व्रतं वापि मातर्गतिस्त्वं गतिस्त्वं त्वमेका भवानि ॥४॥',
        transliteration:
          'Na jānāmi puṇyaṁ na jānāmi tīrthaṁ na jānāmi muktiṁ layaṁ vā kadācit | na jānāmi bhaktiṁ vrataṁ vāpi mātar gatis tvaṁ gatis tvaṁ tvam ekā bhavāni',
        hindi:
          'न मैं पुण्य-कर्म जानता हूँ, न तीर्थों का मर्म जानता हूँ, और न कभी मुक्ति या समाधि-लय का मार्ग जानता हूँ। हे माता! मैं भक्ति या व्रत का नियम भी नहीं जानता—केवल एकमात्र आप ही मेरी गति हैं।',
        english:
          'I know neither merit nor pilgrimage; I have never known liberation or contemplative dissolution; I know neither devotion nor sacred vows, O Mother—You alone are my refuge, O Bhavānī.',
        wordMeanings: [
          { term: 'तीर्थम्', transliteration: 'tīrtham', meaning: 'sacred ford / pilgrimage', meaningHi: 'तीर्थस्थल' },
          { term: 'लयम्', transliteration: 'layam', meaning: 'absorption / dissolution in Consciousness', meaningHi: 'चेतना में लय' },
        ],
        commentaryHi: 'मुक्ति की कामना भी जब अहंकार का रूप ले ले, तब भक्त उसे भी माँ को सौंप देता है।',
        commentaryEn: 'Even the ambition for liberation is surrendered into filial trust.',
        practiceNote: 'Do not bargain for spiritual results; rest in the relationship itself.',
      },
      {
        id: 'ba-5',
        number: 'Śloka 5',
        chapter: 'श्रीभवान्यष्टकम् (श्लोक १–८)',
        sourceCitation: 'Śrī Bhavānī Aṣṭakam · Verse 5',
        sanskrit:
          'कुकर्मी कुसङ्गी कुबुद्धिः कुदासः कुलाचारहीनः कदाचारलीनः ।\nकुदृष्टिः कुवाक्यप्रबन्धः सदाहं गतिस्त्वं गतिस्त्वं त्वमेका भवानि ॥५॥',
        transliteration:
          'Kukarmī kusaṅgī kubuddhiḥ kudāsaḥ kulācārahīnaḥ kadācāralīnaḥ | kudṛṣṭiḥ kuvākyaprabandhaḥ sadāhaṁ gatis tvaṁ gatis tvaṁ tvam ekā bhavāni',
        hindi:
          'मैं कुकर्मी, कुसंगी, कुबुद्धि, बुरा सेवक, कुलाचार से हीन और दुराचार में लिप्त रहा हूँ; मेरी दृष्टि दोषपूर्ण है और वाणी कठोर वचनों की श्रृंखला है—हे भवानी! ऐसे मुझ दीन की भी केवल आप ही गति हैं।',
        english:
          'Misguided in deed, company, intellect, and service, devoid of noble conduct and sunk in ill habits, flawed in gaze and harsh in speech—yet even for such a one as me, You alone are my refuge, O Bhavānī.',
        wordMeanings: [
          { term: 'कुसङ्गी', transliteration: 'kusaṅgī', meaning: 'keeping poor company', meaningHi: 'बुरी संगति वाला' },
          { term: 'कुदृष्टिः', transliteration: 'kudṛṣṭiḥ', meaning: 'fault-finding or clouded vision', meaningHi: 'दोषपूर्ण दृष्टि वाला' },
        ],
        commentaryHi: 'भक्ति की पात्रता पूर्णता में नहीं, बल्कि विनम्रता में है।',
        commentaryEn: 'Grace does not wait for perfection; humility opens the door immediately.',
        practiceNote: 'Notice harsh inner or outer speech today and soften it in mindfulness.',
      },
      {
        id: 'ba-6',
        number: 'Śloka 6',
        chapter: 'श्रीभवान्यष्टकम् (श्लोक १–८)',
        sourceCitation: 'Śrī Bhavānī Aṣṭakam · Verse 6',
        sanskrit:
          'प्रजेशं रमेशं महेशं सुरेशं दिनेशं निशीथेश्वरं वा कदाचित् ।\nन जानामि चान्यत् सदाहं शरण्ये गतिस्त्वं गतिस्त्वं त्वमेका भवानि ॥६॥',
        transliteration:
          'Prajeśaṁ rameśaṁ maheśaṁ sureśaṁ dineśaṁ niśītheśvaraṁ vā kadācit | na jānāmi cānyat sadāhaṁ śaraṇye gatis tvaṁ gatis tvaṁ tvam ekā bhavāni',
        hindi:
          'ब्रह्मा, विष्णु, महेश, इन्द्र, सूर्य अथवा चन्द्रमा—हे शरण देने वाली माता! मैं आपसे भिन्न किसी अन्य आश्रय को कभी नहीं जानता; सदा केवल आप ही मेरी एकमात्र गति हैं।',
        english:
          'Whether Brahmā, Viṣṇu, Maheśa, Indra, Sun, or Moon—O compassionate Shelter, I know no other power apart from You; always You alone are my sole refuge, O Bhavānī.',
        wordMeanings: [
          { term: 'प्रजेशम्', transliteration: 'prajeśam', meaning: 'Lord of creatures (Brahmā)', meaningHi: 'प्रजापति ब्रह्मा' },
          { term: 'निशीथेश्वरम्', transliteration: 'niśītheśvaram', meaning: 'Lord of night (Moon)', meaningHi: 'रात्रि के स्वामी चंद्रमा' },
        ],
        commentaryHi: 'यह विभाजन नहीं बल्कि एकनिष्ठ इष्ट-निष्ठा है—जहाँ समस्त देवशक्तियाँ महामाया में ही समाहित हैं।',
        commentaryEn: 'Expresses single-pointed Iṣṭa-devotion, seeing every cosmic function grounded in the Divine Mother.',
        practiceNote: 'Avoid scattering attention across dozens of goals; honor one clear intention.',
      },
      {
        id: 'ba-7',
        number: 'Śloka 7',
        chapter: 'श्रीभवान्यष्टकम् (श्लोक १–८)',
        sourceCitation: 'Śrī Bhavānī Aṣṭakam · Verse 7',
        sanskrit:
          'विवादे विषादे प्रमादे प्रवासे जले चानले पर्वते शत्रुमध्ये ।\nअरण्ये शरण्ये सदा मां प्रपाहि गतिस्त्वं गतिस्त्वं त्वमेका भवानि ॥७॥',
        transliteration:
          'Vivāde viṣāde pramāde pravāse jale cānale parvate śatrumadhye | araṇye śaraṇye sadā māṁ prapāhi gatis tvaṁ gatis tvaṁ tvam ekā bhavāni',
        hindi:
          'वाद-विवाद में, विषाद में, प्रमाद में, प्रवास (परदेश) में, जल में, अग्नि में, पर्वत पर, शत्रुओं के बीच या गहन वन में—हे शरणागत-रक्षिका! सदा मेरी रक्षा कीजिए; केवल आप ही मेरी गति हैं।',
        english:
          'In dispute, in sorrow, in peril or exile, amidst flood or fire, on steep mountain crags, among foes, or in deep forest—O Refuge of all, protect me ever! You alone are my refuge, O Bhavānī.',
        wordMeanings: [
          { term: 'विषादे', transliteration: 'viṣāde', meaning: 'in despondency / grief', meaningHi: 'विषाद या शोक में' },
          { term: 'प्रपाहि', transliteration: 'prapāhi', meaning: 'guard completely, protect', meaningHi: 'भलीभाँति रक्षा करो' },
        ],
        commentaryHi: 'भौतिक आपदा और मानसिक विषाद—दोनों में माँ की अभय-दृष्टि साधक का संबल है।',
        commentaryEn: 'Unites physical courage and emotional resilience under the Mother’s sheltering presence.',
        practiceNote: 'In moments of sudden stress or anxiety, pause once and silently recite this verse.',
      },
      {
        id: 'ba-8',
        number: 'Śloka 8',
        chapter: 'श्रीभवान्यष्टकम् (श्लोक १–८)',
        sourceCitation: 'Śrī Bhavānī Aṣṭakam · Verse 8',
        sanskrit:
          'अनाथो दरिद्रो जरारोगयुक्तो महाक्षीणदीनः सदा जाड्यवक्त्रः ।\nविपत्तौ प्रविष्टः प्रणष्टः सदाहं गतिस्त्वं गतिस्त्वं त्वमेका भवानि ॥८॥',
        transliteration:
          'Anātho daridro jarārogayukto mahākṣīṇadīnaḥ sadā jāḍyavaktraḥ | vipattau praviṣṭaḥ pranaṣṭaḥ sadāhaṁ gatis tvaṁ gatis tvaṁ tvam ekā bhavāni',
        hindi:
          'मैं अनाथ, दरिद्र, बुढ़ापे और रोग से ग्रस्त, अत्यंत क्षीण, दीन, सदा जड़ता से व्याकुल तथा विपत्ति में फँसकर मानो नष्ट हो चला हूँ—हे भवानी! ऐसे समय में भी केवल एकमात्र आप ही मेरी गति हैं।',
        english:
          'Helpless, impoverished, worn by age and illness, utterly frail and humbled, tongue-tied in bewilderment, fallen into calamity and all but undone—always You are my refuge, You alone are my sole refuge, O Bhavānī.',
        wordMeanings: [
          { term: 'जाड्यवक्त्रः', transliteration: 'jāḍyavaktraḥ', meaning: 'speechless / numb in mind', meaningHi: 'जड़ता से मूक मुख वाला' },
          { term: 'विपत्तौ', transliteration: 'vipattau', meaning: 'in adversity', meaningHi: 'संकट या विपत्ति में' },
        ],
        commentaryHi: 'पूर्ण अष्टक का समापन यह विश्वास जगाता है कि चरम असहायता में भी चेतना की जननी कभी साथ नहीं छोड़तीं।',
        commentaryEn: 'Closes the octad with quiet certainty: even when all human faculties wane, grace remains intact.',
        practiceNote: 'Offer compassion today to anyone facing illness, aging, or loneliness.',
      },
    ],
  },
  {
    id: 'annapurna-stotram',
    title: 'Śrī Annapūrṇā Stotram',
    sanskritTitle: 'श्रीअन्नपूर्णास्तोत्रम् (नित्यानन्दकरी वराभयकरी)',
    hindiTitle: 'आदि शङ्कराचार्य कृत · श्री अन्नपूर्णा स्तोत्रम्',
    category: 'Stotra',
    tradition: 'Kāśī Śākta-Śaiva · Advaita Bhaktimārga',
    universe: 'shakti',
    primaryRealmId: 'sri-vidya',
    secondaryRealmIds: ['stotra-sadhana'],
    sourceLanguage: 'Sanskrit',
    coverageStatus: 'Complete Text',
    fullTextStatus: 'Complete and Source Verified',
    documentedTotalExtent: '12/12 Stanzas (10 Śārdūlavikrīḍita + 2 Closing Anuṣṭubh)',
    era: 'Classical Canon',
    author: 'Ādi Śaṅkarācārya',
    summary:
      'Complete twelve-verse Kāśī hymn by Ādi Śaṅkarācārya praying to Goddess Annapūrṇā—Empress of Kāśī and consort of Viśveśvara—not merely for bread, but for the supreme alms of wisdom and dispassion.',
    summaryHi:
      'काशी की अधीश्वरी और विश्वेश्वर-वल्लभा माँ अन्नपूर्णा की १२ श्लोकों की पूर्ण स्तुति—जिसमें अन्न के साथ-साथ "ज्ञान और वैराग्य की भिक्षा" माँगी जाती है।',
    verses: [
      {
        id: 'ann-1',
        number: 'Śloka 1',
        chapter: 'श्रीअन्नपूर्णास्तोत्रम् (श्लोक १–१२)',
        sourceCitation: 'Śrī Annapūrṇā Stotram · Verse 1',
        sanskrit:
          'नित्यानन्दकरी वराभयकरी सौन्दर्यरत्नाकरी\nनिर्धूताखिलघोरपावनकरी प्रत्यक्षमाहेश्वरी ।\nप्रालेयाचलवंशपावनकरी काशीपुराधीश्वरी\nभिक्षां देहि कृपावलम्बनकरी मातान्नपूर्णेश्वरी ॥१॥',
        transliteration:
          'Nityānandakarī varābhayakarī saundaryaratnākarī nirdhūtākhilaghorapāvanakarī pratyakṣamāheśvarī | prāleyācalavaṁśapāvanakarī kāśīpurādhīśvarī bhikṣāṁ dehi kṛpāvalambanakarī mātānnapūrṇeśvarī',
        hindi:
          'नित्य आनन्द देने वाली, वर और अभय प्रदान करने वाली, सौन्दर्य की रत्नाकर, समस्त घोर पापों को धोकर पावन करने वाली, प्रत्यक्ष माहेश्वरी, हिमालय-वंश को पवित्र करने वाली, काशीपुरी की अधीश्वरी तथा कृपा का सहारा देने वाली हे माता अन्नपूर्णेश्वरी! हमें (ज्ञान-वैराग्य की) भिक्षा दीजिए।',
        english:
          'Bestower of eternal bliss, granter of boons and fearlessness, ocean of radiant beauty, purifier of all grave stains, visible Maheśvarī, sanctifier of Himālaya’s lineage, Empress of Kāśī, pillar of compassion—Mother Annapūrṇeśvarī, grant us sacred alms.',
        wordMeanings: [
          { term: 'वराभयकरी', transliteration: 'varābhayakarī', meaning: 'conferring grace and fearlessness', meaningHi: 'वर और अभय देने वाली' },
          { term: 'प्रालेयाचलः', transliteration: 'prāleyācalaḥ', meaning: 'the snow-clad mountain (Himālaya)', meaningHi: 'हिमालय पर्वत' },
        ],
        commentaryHi: 'प्रत्यक्ष माहेश्वरी कहकर कवि स्पष्ट करते हैं कि काशी में जीवन के पोषण में ही शिव-शक्ति प्रत्यक्ष हैं।',
        commentaryEn: '“Visible Maheśvarī” signals that daily sustenance itself is a direct manifestation of the Divine.',
        practiceNote: 'Pause before your next meal to honor the nourishing grace behind every grain.',
      },
      {
        id: 'ann-2',
        number: 'Śloka 2',
        chapter: 'श्रीअन्नपूर्णास्तोत्रम् (श्लोक १–१२)',
        sourceCitation: 'Śrī Annapūrṇā Stotram · Verse 2',
        sanskrit:
          'नानारत्नविचित्रभूषणकरी हेमाम्बराडम्बरी\nमुक्ताहारविलम्बमानविलसद्वक्षोजकुम्भान्तरी ।\nकाश्मीरागरुवासिता रुचिकरी काशीपुराधीश्वरी\nभिक्षां देहि कृपावलम्बनकरी मातान्नपूर्णेश्वरी ॥२॥',
        transliteration:
          'Nānāratnavicitrabhūṣaṇakarī hemāmbarāḍambarī muktāhāravilambamānavilasadvakṣojakumbhāntarī | kāśmīrāgaruvāsitā rucikarī kāśīpurādhīśvarī bhikṣāṁ dehi kṛpāvalambanakarī mātānnapūrṇeśvarī',
        hindi:
          'अनेक रत्नों के विचित्र आभूषणों से सुशोभित, स्वर्ण-वस्त्रों से आभासित, लहराते मोतियों के हारों से अलंकृत, केसर और अगरु की सुगंध से सुवासित, रुचिमयी, काशीपुरी की अधीश्वरी हे माता अन्नपूर्णेश्वरी! हमें भिक्षा प्रदान कीजिए।',
        english:
          'Adorned with intricate gems and luminous golden robes, graced with cascading pearl garlands, fragrant with saffron and agarwood, radiant Lady of delight, Empress of Kāśī—Mother Annapūrṇeśvarī, grant us sacred alms.',
        wordMeanings: [
          { term: 'हेमाम्बराडम्बरी', transliteration: 'hemāmbarāḍambarī', meaning: 'clad in resplendent golden attire', meaningHi: 'स्वर्णमय वस्त्र धारण करने वाली' },
          { term: 'काश्मीरागरुवासिता', transliteration: 'kāśmīrāgaruvāsitā', meaning: 'scented with Kashmir saffron and agarwood', meaningHi: 'केसर और अगरु से सुवासित' },
        ],
        commentaryHi: 'पूर्णता और समृद्धि की अधिष्ठात्री का राजसी रूप—जहाँ जीवन के अभावों का शमन होता है।',
        commentaryEn: 'Classical dhyāna imagery celebrating abundance, beauty, and nurturing plenitude.',
        practiceNote: 'Share food or warmth generously with someone in need today.',
      },
      {
        id: 'ann-3',
        number: 'Śloka 3',
        chapter: 'श्रीअन्नपूर्णास्तोत्रम् (श्लोक १–१२)',
        sourceCitation: 'Śrī Annapūrṇā Stotram · Verse 3',
        sanskrit:
          'योगानन्दकरी रिपुक्षयकरी धर्मार्थनिष्ठाकरी\nचन्द्रार्कानलभासमानलहरी त्रैलोक्यरक्षाकरी ।\nसर्वैश्वर्यसमस्तवाञ्छितकरी काशीपुराधीश्वरी\nभिक्षां देहि कृपावलम्बनकरी मातान्नपूर्णेश्वरी ॥३॥',
        transliteration:
          'Yogānandakarī ripukṣayakarī dharmārthaniṣṭhākarī candrārkānalabhāsamānalaharī trailokyarakṣākarī | sarvaiśvaryasamastavāñchitakarī kāśīpurādhīśvarī bhikṣāṁ dehi kṛpāvalambanakarī mātānnapūrṇeśvarī',
        hindi:
          'योग का आनन्द देने वाली, आन्तरिक शत्रुओं (काम-क्रोधादि) का क्षय करने वाली, धर्म और अर्थ में निष्ठा जगाने वाली, चन्द्र-सूर्य-अग्नि के समान प्रकाशमान तरंगों वाली, तीनों लोकों की रक्षिका और समस्त ऐश्वर्य व मनोकामना पूर्ण करने वाली हे काशीपुराधीश्वरी माता अन्नपूर्णा! हमें भिक्षा दीजिए।',
        english:
          'Giver of yogic joy, vanquisher of inner foes, steadier of devotion to dharma and purposeful work, shining wave of moon, sun, and fire, protector of the three worlds, fulfiller of noble abundance—Empress of Kāśī, Mother Annapūrṇeśvarī, grant us sacred alms.',
        wordMeanings: [
          { term: 'रिपुक्षयकरी', transliteration: 'ripukṣayakarī', meaning: 'dissolver of adversaries (inner and outer)', meaningHi: 'शत्रुओं (अरिषड्वर्ग) का नाश करने वाली' },
          { term: 'चन्द्रार्कानलः', transliteration: 'candrārkānalaḥ', meaning: 'moon, sun, and fire (the three cosmic lights)', meaningHi: 'चन्द्र, सूर्य और अग्नि' },
        ],
        commentaryHi: 'अन्नपूर्णा केवल रसोई की देवी नहीं, योगानन्द और त्रिभुवन की रक्षिका महाशक्ति हैं।',
        commentaryEn: 'Connects outer nourishment with inner yoga, righteous living, and cosmic protection.',
        practiceNote: 'Let inner steadiness replace impatience during today’s duties.',
      },
      {
        id: 'ann-4',
        number: 'Śloka 4',
        chapter: 'श्रीअन्नपूर्णास्तोत्रम् (श्लोक १–१२)',
        sourceCitation: 'Śrī Annapūrṇā Stotram · Verse 4',
        sanskrit:
          'कैलासाचलकन्दरालयकरी गौरी उमा शङ्करी\nकौमारी निगमार्थगोचरकरी ओङ्कारबीजाक्षरी ।\nमोक्षद्वारकपाटपाटनकरी काशीपुराधीश्वरी\nभिक्षां देहि कृपावलम्बनकरी मातान्नपूर्णेश्वरी ॥४॥',
        transliteration:
          'Kailāsācalakandarālayakarī gaurī umā śaṅkarī kaumārī nigamārthagocarakarī oṅkārabījākṣarī | mokṣadvārakapāṭapāṭanakarī kāśīpurādhīśvarī bhikṣāṁ dehi kṛpāvalambanakarī mātānnapūrṇeśvarī',
        hindi:
          'कैलास पर्वत की गुफाओं को अपना आवास बनाने वाली, गौरी, उमा, शङ्करी, कौमारी, वेदों के गूढ़ अर्थ को प्रत्यक्ष कराने वाली, प्रणव (ॐ) की बीजाक्षरी तथा मोक्ष-द्वार के कपाट खोल देने वाली हे काशीपुरी की अधीश्वरी माता अन्नपूर्णेश्वरी! हमें भिक्षा दीजिए।',
        english:
          'Dweller of Mount Kailāsa’s quiet caves, Gaurī, Umā, Śaṅkarī, ever-youthful Kaumārī, revealer of the Veda’s true meaning, sovereign seed of Oṁkāra, opener of liberation’s sealed doors—Empress of Kāśī, Mother Annapūrṇeśvarī, grant us sacred alms.',
        wordMeanings: [
          { term: 'निगमार्थगोचरकरी', transliteration: 'nigamārthagocarakarī', meaning: 'making the Veda’s essence directly perceived', meaningHi: 'वेदार्थ का प्रत्यक्ष बोध कराने वाली' },
          { term: 'कपाटपाटनकरी', transliteration: 'kapāṭapāṭanakarī', meaning: 'opening wide the bolted gate (of mokṣa)', meaningHi: 'मोक्ष-द्वार के कपाट खोलने वाली' },
        ],
        commentaryHi: 'यहाँ शिव और शक्ति के अद्वैत का सीधा संगम है—माँ अन्नपूर्णा ही कैलासवासिनी उमा शङ्करी हैं।',
        commentaryEn: 'Highlights the Śaiva-Śākta confluence: the Lady of Kāśī is Umā of Kailāsa, opening the gate of freedom.',
        practiceNote: 'Spend a quiet minute listening to the resonance of Oṁ within.',
      },
      {
        id: 'ann-5',
        number: 'Śloka 5',
        chapter: 'श्रीअन्नपूर्णास्तोत्रम् (श्लोक १–१२)',
        sourceCitation: 'Śrī Annapūrṇā Stotram · Verse 5',
        sanskrit:
          'दृश्यादृश्यप्रभूतवाहनकरी ब्रह्माण्डभाण्डोदरी\nलीलानाटकसूत्रभेदनकरी विज्ञानदीपाङ्कुरी ।\nश्रीविश्वेशमनःप्रसादनकरी काशीपुराधीश्वरी\nभिक्षां देहि कृपावलम्बनकरी मातान्नपूर्णेश्वरी ॥५॥',
        transliteration:
          'Dṛśyādṛśyaprabhūtavāhanakarī brahmāṇḍabhāṇḍodarī līlānāṭakasūtrabhedanakarī vijñānadīpāṅkurī | śrīviśveśamanaḥprasādanakarī kāśīpurādhīśvarī bhikṣāṁ dehi kṛpāvalambanakarī mātānnapūrṇeśvarī',
        hindi:
          'दृश्य और अदृश्य समस्त सृष्टि का वहन करने वाली, सम्पूर्ण ब्रह्माण्ड रूपी भाण्ड को अपने उदर में धारण करने वाली, जगत-लीला के नाटक-सूत्र का भेदन (बोध) कराने वाली, विज्ञान-दीप का अंकुर जगाने वाली और श्री विश्वनाथ के मन को प्रसन्न करने वाली हे काशीपुराधीश्वरी माता अन्नपूर्णा! हमें भिक्षा दीजिए।',
        english:
          'Bearer of all things seen and unseen, holding the vast cosmic vessel within Your womb, unraveling the hidden threads of world-play, kindling the radiant sprout of wisdom, delighting the heart of Lord Viśveśa—Empress of Kāśī, Mother Annapūrṇeśvarī, grant us sacred alms.',
        wordMeanings: [
          { term: 'ब्रह्माण्डभाण्डोदरी', transliteration: 'brahmāṇḍabhāṇḍodarī', meaning: 'carrying the entire cosmos within Her womb', meaningHi: 'ब्रह्माण्ड को उदर में धारण करने वाली' },
          { term: 'विज्ञानदीपाङ्कुरी', transliteration: 'vijñānadīpāṅkurī', meaning: 'sparking the flame-bud of realized wisdom', meaningHi: 'ज्ञानदीप को प्रज्वलित करने वाली' },
        ],
        commentaryHi: 'जगत एक लीला-नाटक है और उसका सूत्र तब समझ आता है जब ज्ञान-दीप प्रज्वलित हो।',
        commentaryEn: 'Presents the cosmos as a sacred vessel and luminous drama whose meaning dawns through Vijñāna.',
        practiceNote: 'Step back briefly from daily drama and observe with calm clarity.',
      },
      {
        id: 'ann-6',
        number: 'Śloka 6',
        chapter: 'श्रीअन्नपूर्णास्तोत्रम् (श्लोक १–१२)',
        sourceCitation: 'Śrī Annapūrṇā Stotram · Verse 6',
        sanskrit:
          'उर्वीसर्वजनेश्वरी भगवती मातान्नपूर्णेश्वरी\nवेणीनीलसमानकुन्तलहरी नित्यान्नदानेश्वरी ।\nसर्वानन्दकरी सदाशुभकरी काशीपुराधीश्वरी\nभिक्षां देहि कृपावलम्बनकरी मातान्नपूर्णेश्वरी ॥६॥',
        transliteration:
          'Urvīsarvajaneśvarī bhagavatī mātānnapūrṇeśvarī veṇīnīlasamānakuntalaharī nityānnadāneśvarī | sarvānandakarī sadāśubhakarī kāśīpurādhīśvarī bhikṣāṁ dehi kṛpāvalambanakarī mātānnapūrṇeśvarī',
        hindi:
          'पृथ्वी पर समस्त जनों की ईश्वरी भगवती माता अन्नपूर्णेश्वरी, नील वेणी के समान लहराते केशों वाली, नित्य अन्नदान करने वाली अधीश्वरी, सबको आनन्द और सदा मङ्गल देने वाली हे काशीपुराधीश्वरी! हमें कृपा-भिक्षा दीजिए।',
        english:
          'Sovereign of every being upon earth, Goddess Mother Annapūrṇeśvarī, with dark braided tresses rippling gracefully, eternal Empress of daily nourishment, giver of universal joy and constant auspiciousness—Empress of Kāśī, grant us sacred alms.',
        wordMeanings: [
          { term: 'उर्वी', transliteration: 'urvī', meaning: 'the broad earth', meaningHi: 'पृथ्वी' },
          { term: 'नित्यान्नदानेश्वरी', transliteration: 'nityānnadāneśvarī', meaning: 'Sovereign of perpetual food-giving', meaningHi: 'नित्य अन्नदान की स्वामिनी' },
        ],
        commentaryHi: 'काशी में मान्यता है कि अन्नपूर्णा के आश्रय में कोई भूखा नहीं सोता।',
        commentaryEn: 'Honors the living tradition of Kāśī where Annadāna (the sacred gift of food) is revered as worship.',
        practiceNote: 'Offer gratitude to the hands that grew, cooked, and served your food.',
      },
      {
        id: 'ann-7',
        number: 'Śloka 7',
        chapter: 'श्रीअन्नपूर्णास्तोत्रम् (श्लोक १–१२)',
        sourceCitation: 'Śrī Annapūrṇā Stotram · Verse 7',
        sanskrit:
          'आदिक्षान्तसमस्तवर्णनकरी शम्भोस्त्रिभावाकरी\nकाश्मीरा त्रिजलेश्वरी त्रिलहरी नित्याङ्कुरा शर्वरी ।\nकामाकाङ्क्षकरी जनोदयकरी काशीपुराधीश्वरी\nभिक्षां देहि कृपावलम्बनकरी मातान्नपूर्णेश्वरी ॥७॥',
        transliteration:
          'Ādikṣāntasamastavarṇanakarī śambhostribhāvākarī kāśmīrā trijaleśvarī trilaharī nityāṅkurā śarvarī | kāmākāṅkṣakarī janodayakarī kāśīpurādhīśvarī bhikṣāṁ dehi kṛpāvalambanakarī mātānnapūrṇeśvarī',
        hindi:
          'अ से क्ष तक समस्त मातृका-वर्णों की स्रष्टा, शम्भु के तीन भावों (सत्व-रज-तम / इच्छा-ज्ञान-क्रिया) को प्रकट करने वाली, त्रिवेणी-तीर्थों व तीन लहरी की ईश्वरी, नित्य अंकुरित होने वाली, शुभ कामनाओं को पूर्ण कर जनों का अभ्युदय करने वाली हे काशीपुराधीश्वरी! हमें भिक्षा दीजिए।',
        english:
          'Creator of the entire garland of sacred letters from A to Kṣa, manifesting Śambhu’s threefold powers, Sovereign of the three sacred streams and three waves, ever-sprouting creative night, granter of heartfelt aspirations and human uplift—Empress of Kāśī, grant us sacred alms.',
        wordMeanings: [
          { term: 'आदिक्षान्तवर्ण', transliteration: 'ādikṣāntavarṇa', meaning: 'all Sanskrit letters from A to Kṣa (Mātṛkā)', meaningHi: 'अ से क्ष तक सम्पूर्ण वर्णमाला (मातृका)' },
          { term: 'जनोदयकरी', transliteration: 'janodayakarī', meaning: 'uplifting all people', meaningHi: 'मनुष्यों का अभ्युदय करने वाली' },
        ],
        commentaryHi: '‘आदिक्षान्त समस्त वर्ण’ तन्त्र की मातृका-शक्ति का द्योतक है—वाणी और ध्वनि की समस्त कलाएँ देवी से ही हैं।',
        commentaryEn: '“Letters from A to Kṣa” alludes directly to Tantric Mātṛkā-śakti—Speech and alphabet as Divine Body.',
        practiceNote: 'Speak thoughtfully today, honoring speech as sacred creative energy.',
      },
      {
        id: 'ann-8',
        number: 'Śloka 8',
        chapter: 'श्रीअन्नपूर्णास्तोत्रम् (श्लोक १–१२)',
        sourceCitation: 'Śrī Annapūrṇā Stotram · Verse 8',
        sanskrit:
          'देवी सर्वविचित्ररत्नरचिता दाक्षायणी सुन्दरी\nवामा स्वादुपयोधरा प्रियकरी सौभाग्यमाहेश्वरी ।\nभक्ताभीष्टकरी सदाशुभकरी काशीपुराधीश्वरी\nभिक्षां देहि कृपावलम्बनकरी मातान्नपूर्णेश्वरी ॥८॥',
        transliteration:
          'Devī sarvavicitraratnaracitā dākṣāyaṇī sundarī vāmā svādupayodharā priyakarī saubhāgyamāheśvarī | bhaktābhīṣṭakarī sadāśubhakarī kāśīpurādhīśvarī bhikṣāṁ dehi kṛpāvalambanakarī mātānnapūrṇeśvarī',
        hindi:
          'विचित्र रत्नों से जटित, दाक्षायणी, अतिशय सुन्दरी, वात्सल्यमयी अमृत-स्तनों से पोषण करने वाली, प्रिय करने वाली, सौभाग्य की दात्री माहेश्वरी, भक्तों के अभीष्ट को पूर्ण कर सदा कल्याण करने वाली हे काशीपुराधीश्वरी माता अन्नपूर्णेश्वरी! हमें भिक्षा दीजिए।',
        english:
          'Radiant Goddess arrayed in rare jewels, lovely Dākṣāyaṇī, tender Mother nourishing the universe, affectionate bestower of auspiciousness, Great Sovereign of good fortune, fulfiller of devotees’ highest wishes—Empress of Kāśī, grant us sacred alms.',
        wordMeanings: [
          { term: 'दाक्षायणी', transliteration: 'dākṣāyaṇī', meaning: 'Daughter of Dakṣa (Satī / Pārvatī)', meaningHi: 'दक्ष-पुत्री सती/पार्वती' },
          { term: 'सौभाग्यमाहेश्वरी', transliteration: 'saubhāgyamāheśvarī', meaning: 'Supreme Goddess of spiritual and worldly well-being', meaningHi: 'सौभाग्य की महास्वामिनी' },
        ],
        commentaryHi: 'यहाँ देवी को ‘सौभाग्यमाहेश्वरी’ कहकर श्रीविद्या के कल्याणकारी सौन्दर्य और वात्सल्य का मिलन दिखाया गया है।',
        commentaryEn: 'Blends majestic beauty with nurturing maternal care for seekers.',
        practiceNote: 'Wish quiet well-being for both loved ones and strangers today.',
      },
      {
        id: 'ann-9',
        number: 'Śloka 9',
        chapter: 'श्रीअन्नपूर्णास्तोत्रम् (श्लोक १–१२)',
        sourceCitation: 'Śrī Annapūrṇā Stotram · Verse 9',
        sanskrit:
          'चन्द्रार्कानलकोटिकोटिसदृशा चन्द्रांशुबिम्बाधरी\nचन्द्रार्काग्निसमानकुण्डलधरी चन्द्रार्कवर्णेश्वरी ।\nमालापुस्तकपाशसाङ्कुशधरी काशीपुराधीश्वरी\nभिक्षां देहि कृपावलम्बनकरी मातान्नपूर्णेश्वरी ॥९॥',
        transliteration:
          'Candrārkānalakoṭikoṭisadṛśā candrāṁśubimbādharī candrārkāgnisamānakuṇḍaladharī candrārkavarṇeśvarī | mālāpustakapāśasāṅkuśadharī kāśīpurādhīśvarī bhikṣāṁ dehi kṛpāvalambanakarī mātānnapūrṇeśvarī',
        hindi:
          'करोड़ों चन्द्र-सूर्य-अग्नि के समान दीप्तिमान, चन्द्र-किरण और बिम्बाफल के समान अधरों वाली, सूर्य-चन्द्र-अग्नि तुल्य कुण्डल धारण करने वाली, (चार हाथों में) जपमाला, पुस्तक, पाश और अंकुश धारण करने वाली हे काशीपुराधीश्वरी माता अन्नपूर्णेश्वरी! हमें भिक्षा दीजिए।',
        english:
          'Resplendent as tens of millions of moons, suns, and fires, serene-faced with radiant earrings bright as sun and moon, holding in Her four hands rosary, sacred scripture, noose, and goad—Empress of Kāśī, Mother Annapūrṇeśvarī, grant us sacred alms.',
        wordMeanings: [
          { term: 'मालापुस्तक', transliteration: 'mālāpustaka', meaning: 'rosary (contemplation) and book (knowledge)', meaningHi: 'जपमाला और ज्ञान-ग्रंथ' },
          { term: 'पाशसाङ्कुशधरी', transliteration: 'pāśasāṅkuśadharī', meaning: 'bearing the subtle noose (attraction) and goad (guidance)', meaningHi: 'पाश और अंकुश धारण करने वाली' },
        ],
        commentaryHi: '‘माला, पुस्तक, पाश, अंकुश’—ये चार आयुध साक्षात् श्रीललिता/भुवनेश्वरी तथा सरस्वती-तत्त्व के समन्वय हैं।',
        commentaryEn: 'Rosary, scripture, noose, and goad unite Devī as Knowledge (Vidyā), Attraction (Icchā), and Guidance.',
        practiceNote: 'Honor study (Pustaka) and stillness (Mālā) equally in your day.',
      },
      {
        id: 'ann-10',
        number: 'Śloka 10',
        chapter: 'श्रीअन्नपूर्णास्तोत्रम् (श्लोक १–१२)',
        sourceCitation: 'Śrī Annapūrṇā Stotram · Verse 10',
        sanskrit:
          'क्षत्रत्राणकरी महाभयकरी माता कृपासागरी\nसाक्षान्मोक्षकरी सदा शिवकरी विश्वेश्वरी श्रीधरी ।\nदक्षाक्रन्दकरी निरामयकरी काशीपुराधीश्वरी\nभिक्षां देहि कृपावलम्बनकरी मातान्नपूर्णेश्वरी ॥१०॥',
        transliteration:
          'Kṣatratrāṇakarī mahābhayakarī mātā kṛpāsāgarī sākṣānmokṣakarī sadā śivakarī viśveśvarī śrīdharī | dakṣākrandakarī nirāmayakarī kāśīpurādhīśvarī bhikṣāṁ dehi kṛpāvalambanakarī mātānnapūrṇeśvarī',
        hindi:
          'रक्षकों का त्राण और अधर्मियों को महाभय देने वाली, कृपा की सागर माता, साक्षात् मोक्ष देने वाली, सदा मङ्गल करने वाली विश्वेश्वरी, दक्ष के अहंकार का नाश करने वाली और नीरोग-स्वस्थ बनाने वाली हे काशीपुराधीश्वरी माता अन्नपूर्णेश्वरी! हमें भिक्षा दीजिए।',
        english:
          'Protector of the upright and awe-striking to arrogance, Mother and ocean of mercy, direct giver of liberation, forever doing good, Empress of the universe, humbler of Dakṣa’s pride, restorer of wholeness and health—Empress of Kāśī, grant us sacred alms.',
        wordMeanings: [
          { term: 'कृपासागरी', transliteration: 'kṛpāsāgarī', meaning: 'ocean of compassion', meaningHi: 'करुणा की सागर' },
          { term: 'निरामयकरी', transliteration: 'nirāmayakarī', meaning: 'bestower of freedom from illness and distress', meaningHi: 'रोग-दुःख दूर कर स्वस्थ करने वाली' },
        ],
        commentaryHi: '‘साक्षान्मोक्षकरी सदा शिवकरी’—काशी में अन्न और अभय से आरम्भ होकर यात्रा सीधे मोक्ष तक जाती है।',
        commentaryEn: 'Synthesizes healing, justice, compassion, and final liberation.',
        practiceNote: 'Seek wholeness in body and mind as a gift held in trust.',
      },
      {
        id: 'ann-11',
        number: 'Śloka 11',
        chapter: 'उपसंहार (श्लोक ११–१२)',
        sourceCitation: 'Śrī Annapūrṇā Stotram · Verse 11',
        sanskrit:
          'अन्नपूर्णे सदापूर्णे शङ्करप्राणवल्लभे ।\nज्ञानवैराग्यसिद्ध्यर्थं भिक्षां देहि च पार्वति ॥११॥',
        transliteration:
          'Annapūrṇe sadāpūrṇe śaṅkaraprāṇavallabhe | jñānavairāgyasiddhyarthaṁ bhikṣāṁ dehi ca pārvati',
        hindi:
          'हे अन्नपूर्णे! हे सदा सर्वदा पूर्ण रहने वाली माता! हे शङ्कर के प्राणों की वल्लभा पार्वती! मुझे ज्ञान और वैराग्य की सिद्धि के लिए अपनी कृपा-भिक्षा प्रदान कीजिए।',
        english:
          'O Annapūrṇā, forever full and complete, Beloved of Śaṅkara’s very life-breath! For the fulfillment of wisdom (Jñāna) and serene dispassion (Vairāgya), grant me Your alms, O Pārvatī.',
        wordMeanings: [
          { term: 'सदापूर्णे', transliteration: 'sadāpūrṇe', meaning: 'forever whole / lacking nothing', meaningHi: 'सदा परिपूर्ण रहने वाली' },
          { term: 'ज्ञानवैराग्यसिद्ध्यर्थम्', transliteration: 'jñānavairāgyasiddhyartham', meaning: 'for perfection of wisdom and non-attachment', meaningHi: 'ज्ञान और वैराग्य की सिद्धि के लिए' },
        ],
        commentaryHi: 'स्तोत्र का प्राण-वाक्य—साधक अन्न या वैभव नहीं, बल्कि विवेक (ज्ञान) और अनासक्ति (वैराग्य) माँगता है।',
        commentaryEn: 'The celebrated climax of the hymn: even God-given abundance serves ultimate wisdom and inner freedom.',
        practiceNote: 'Before asking life for more possessions, ask for clarity and lightness of heart.',
      },
      {
        id: 'ann-12',
        number: 'Śloka 12',
        chapter: 'उपसंहार (श्लोक ११–१२)',
        sourceCitation: 'Śrī Annapūrṇā Stotram · Verse 12',
        sanskrit:
          'माता च पार्वती देवी पिता देवो महेश्वरः ।\nबान्धवाः शिवभक्ताश्च स्वदेशो भुवनत्रयम् ॥१२॥',
        transliteration:
          'Mātā ca pārvatī devī pitā devo maheśvaraḥ | bāndhavāḥ śivabhaktāś ca svadeśo bhuvanatrayam',
        hindi:
          'मेरी माता देवी पार्वती हैं, मेरे पिता देव महेश्वर (शिव) हैं, सभी शिवभक्त मेरे बन्धु-बान्धव हैं और ये तीनों लोक ही मेरा अपना स्वदेश (घर) हैं।',
        english:
          'My Mother is Goddess Pārvatī, my Father is Lord Maheśvara; all devotees of Śiva are my kindred, and all three worlds are my homeland.',
        wordMeanings: [
          { term: 'बान्धवाः', transliteration: 'bāndhavāḥ', meaning: 'kinsmen, family', meaningHi: 'भाई-बन्धु / स्वजन' },
          { term: 'स्वदेशो भुवनत्रयम्', transliteration: 'svadeśo bhuvanatrayam', meaning: 'the three worlds are my own homeland', meaningHi: 'तीनों लोक ही मेरा घर हैं' },
        ],
        commentaryHi: 'शैव-शाक्त एकता और विश्व-बन्धुत्व का अमर श्लोक—जहाँ पूरा ब्रह्माण्ड ही एक परिवार बन जाता है।',
        commentaryEn: 'An immortal proclamation of Śiva–Śakti parenthood and universal kinship across the cosmos.',
        practiceNote: 'Carry this sense of belonging everywhere you step today.',
      },
    ],
  },
];


/**
 * Modular Grantha Pair #4: Kālī Kula & Śrī Vidyā Contemplative Gems
 * (Śrī Kālikāṣṭakam + Śrī Lalitā Pañcaratnam).
 * Cleanly mounts 2 complete classical stotras into the Shakti corpus.
 */
export const SHAKTI_PAIR_KALI_SRIVIDYA_GEMS: GranthaPairModule = [
  {
    id: 'kalika-ashtakam',
    title: 'Śrī Kālikāṣṭakam',
    sanskritTitle: 'श्रीकालिकाष्टकम् (गलद्रक्तमुण्डावलीकण्ठमाला)',
    hindiTitle: 'आदि शङ्कराचार्य कृत · श्री कालिकाष्टकम्',
    category: 'Stotra',
    tradition: 'Kālī Kula & Advaita Śākta',
    universe: 'shakti',
    primaryRealmId: 'kali-kula',
    secondaryRealmIds: ['stotra-sadhana'],
    sourceLanguage: 'Sanskrit',
    coverageStatus: 'Complete Text',
    fullTextStatus: 'Complete and Source Verified',
    documentedTotalExtent: '8/8 Stanzas (Complete Bhujaṅgaprayāta Hymn)',
    era: 'Classical Canon',
    author: 'Attributed to Ādi Śaṅkarācārya',
    summary:
      'Eight-stanza Bhujaṅgaprayāta hymn honoring Dakṣiṇā Kālikā—uniting fierce cremation-ground iconography with profound realization that even the gods cannot fathom Her timeless essence.',
    summaryHi:
      'आदि शङ्कराचार्य परम्परा का आठ श्लोकों का तेजस्वी कालिकाष्टक स्तोत्र, जहाँ माँ दक्षिणकालिका के निर्भय तान्त्रिक ध्यान और अद्वैत चिदानन्द स्वरूप की वन्दना की गई है।',
    verses: [
      {
        id: 'kal-1',
        number: 'Śloka 1',
        chapter: 'श्रीकालिकाष्टकम् (श्लोक १–८)',
        sourceCitation: 'Śrī Kālikāṣṭakam · Verse 1',
        sanskrit:
          'गलद्रक्तमुण्डावलीकण्ठमाला महोघोररावा सुदंष्ट्रा कराला ।\nविवस्त्रा श्मशानालया मुक्तकेशी महाकालकामाकुला कालिकेयम् ॥१॥',
        transliteration:
          'Galadraktamuṇḍāvalīkaṇṭhamālā mahoghorarāvā sudaṁṣṭrā karālā | vivastrā śmaśānālayā muktakeśī mahākālakāmākulā kālikeyam',
        hindi:
          'जिनके गले में ताजे रक्त से टपकती हुई मुण्डमाला सुशोभित है, जिनका गम्भीर नाद अत्यंत भयंकर है, जो विकट दंष्ट्राओं और कराल रूप वाली हैं, जो दिगम्बरा, श्मशानवासिनी, मुक्तकेशी तथा महाकाल के साथ आनन्द-लीला में निमग्न हैं—वे ही ये भगवती कालिका हैं।',
        english:
          'Adorned with a garland of freshly dripping skulls, resounding with a thunderous roar, radiant-fanged and fierce, sky-clad, dwelling in the cremation ground, with unbound tresses, absorbed in blissful union with Mahākāla—such is this Mother Kālikā.',
        wordMeanings: [
          { term: 'विवस्त्रा', transliteration: 'vivastrā', meaning: 'unclad, boundless beyond all coverings', meaningHi: 'दिगम्बरा / आवरण-रहित' },
          { term: 'श्मशानालया', transliteration: 'śmaśānālayā', meaning: 'abiding in the cremation ground where illusions dissolve', meaningHi: 'श्मशान (मोह-क्षय भूमि) निवासिनी' },
        ],
        commentaryHi: 'श्मशान और मुक्तकेश अहंकार के पूर्ण विसर्जन तथा आवरण-मुक्त सत्य के प्रतीक हैं।',
        commentaryEn: 'In Kālī Kula contemplation, sky-clad freedom and the cremation ground signify dissolution of all egoic constructs.',
        practiceNote: 'Let go of one subtle mask or pretense you hold today.',
      },
      {
        id: 'kal-2',
        number: 'Śloka 2',
        chapter: 'श्रीकालिकाष्टकम् (श्लोक १–८)',
        sourceCitation: 'Śrī Kālikāṣṭakam · Verse 2',
        sanskrit:
          'भुजे वामयुग्मे शिरोऽसिं दधाना वरं दक्षयुग्मेऽभयं वै तथैव ।\nसुमध्यापि तुङ्गस्तना भारनम्रा लसद्रक्तसृक्कद्वया सुस्मितास्या ॥२॥',
        transliteration:
          'Bhuje vāmayugme śiro’siṁ dadhānā varaṁ dakṣayugme’bhayaṁ vai tathaiva | sumadhyāpi tuṅgastanā bhāranamrā lasadraktasṛkkadvayā susmitāsyā',
        hindi:
          'जो अपने दोनों बाएँ हाथों में खड्ग और मुण्ड धारण करती हैं तथा दोनों दाहिने हाथों में वरद और अभय मुद्रा दिखाती हैं, जिनके अधर-प्रांत से शोभित हास्य झलकता है—ऐसी मुस्कराते मुख वाली माँ कालिका हैं।',
        english:
          'Holding severed head and sword of discernment in Her two left hands, while bestowing boon and fearlessness with Her two right hands—graceful in form, gently smiling even amidst Her awe-inspiring majesty.',
        wordMeanings: [
          { term: 'वरमभयम्', transliteration: 'varam abhayam', meaning: 'gestures of blessing and fearlessness', meaningHi: 'वरद और अभय मुद्रा' },
          { term: 'सुस्मितास्या', transliteration: 'susmitāsyā', meaning: 'having a serene, compassionate smile', meaningHi: 'मधुर मुस्कानयुक्त मुख वाली' },
        ],
        commentaryHi: 'वाम हाथों का खड्ग मोह काटता है, जबकि दक्षिण हाथ सदा भक्त को वर और अभय देते हैं।',
        commentaryEn: 'Balances wisdom’s sword on the left with maternal fearlessness and grace on the right.',
        practiceNote: 'Notice how inner clarity and gentleness work together rather than opposing each other.',
      },
      {
        id: 'kal-3',
        number: 'Śloka 3',
        chapter: 'श्रीकालिकाष्टकम् (श्लोक १–८)',
        sourceCitation: 'Śrī Kālikāṣṭakam · Verse 3',
        sanskrit:
          'शवद्वन्द्वकर्णावतंसा सुकेशी लसत्प्रेतपाणिं प्रयुक्ताञ्चकाञ्ची ।\nशवाकारमञ्चाधिरूढा शिवाभिः चतुर्दिक्षु शब्दायमानाऽभिरेजे ॥३॥',
        transliteration:
          'Śavadvandvakarṇāvataṁsā sukeśī lasatpretapāṇiṁ prayuktāñcakāñcī | śavākāramañcādhirūḍhā śivābhiḥ caturdikṣu śabdāyamānā’bhireje',
        hindi:
          'ताण्डवमय निर्भयता की अधिष्ठात्री, मृत-आवरणों को ही आभूषण बनाकर धारण करने वाली और शवासन मंच (निश्चल शिव-रूप) पर आरूढ़ होकर चारों दिशाओं में गूँजती हुई शिवाओं से सेवित माँ कालिका शोभित हैं।',
        english:
          'Seated high upon the quiet corpse-throne (inert Śiva without Śakti), arrayed with symbolic reminders of impermanence and surrounded on all four sides by the echoing calls of sacred śivās—She shines in sovereign splendor.',
        wordMeanings: [
          { term: 'शवाकारमञ्चः', transliteration: 'śavākāramañcaḥ', meaning: 'corpse-like motionless dais (Śiva-śava)', meaningHi: 'निश्चल शिव-रूप आसन' },
          { term: 'शिवाभिः', transliteration: 'śivābhiḥ', meaning: 'by sacred śivās (cremation-ground jackals / attendants)', meaningHi: 'शिवाओं (सखी-गणों) के द्वारा' },
        ],
        commentaryHi: 'शवाकार मञ्च का गूढ़ अर्थ—शक्ति के बिना शिव निस्पन्द हैं, और कालिका उसी निश्चल आधार पर लीला करती हैं।',
        commentaryEn: 'Symbolic reminder that dynamic Kālī dances upon silent stillness (Śiva as śava).',
        practiceNote: 'Honor quiet stillness underneath all outer activity today.',
      },
      {
        id: 'kal-4',
        number: 'Śloka 4',
        chapter: 'श्रीकालिकाष्टकम् (श्लोक १–८)',
        sourceCitation: 'Śrī Kālikāṣṭakam · Verse 4',
        sanskrit:
          'विरञ्च्यादिदेवास्त्रयस्ते गुणास्त्रीन् समाराध्य कालीं प्रधाना बभूवुः ।\nअनादिं सुरादिं मखादिं भवादिं स्वरूपं त्वदीयं न विन्दन्ति देवाः ॥४॥',
        transliteration:
          'Virañcyādidevās trayas te guṇās trīn samārādhya kālīṁ pradhānā babhūvuḥ | anādiṁ surādiṁ makhādiṁ bhavādiṁ svarūpaṁ tvadīyaṁ na vindanti devāḥ',
        hindi:
          'ब्रह्मा, विष्णु और महेश तीनों देव सत्व-रज-तम तीन गुणों में स्थित होकर जिन काली की आराधना करके सृष्टि-पालन-संहार के प्रमुख बने; हे अनादि, देवताओं और यज्ञों तथा जगत की आदि-कारण माँ! देवता भी आपके वास्तविक स्वरूप को नहीं जान पाते।',
        english:
          'Brahmā, Viṣṇu, and Rudra attained supremacy over the three guṇas only by worshipping You, O Kālī; yet even those gods cannot fully fathom Your beginningless essence—source of deities, sacred offerings, and cosmic becoming.',
        wordMeanings: [
          { term: 'समाराध्य', transliteration: 'samārādhya', meaning: 'having worshipped thoroughly', meaningHi: 'सम्यक् आराधना करके' },
          { term: 'अनादिम्', transliteration: 'anādim', meaning: 'without origin or beginning', meaningHi: 'आदि-रहित / अनादि' },
        ],
        commentaryHi: 'यहाँ से स्तोत्र के अमूल्य ध्रुवपद—"स्वरूपं त्वदीयं न विन्दन्ति देवाः"—का आरम्भ होता है।',
        commentaryEn: 'Introduces the celebrated refrain declaring Mahākālī beyond the comprehension even of cosmic deities.',
        practiceNote: 'Approach life’s mystery with awe rather than the need to label everything.',
      },
      {
        id: 'kal-5',
        number: 'Śloka 5',
        chapter: 'श्रीकालिकाष्टकम् (श्लोक १–८)',
        sourceCitation: 'Śrī Kālikāṣṭakam · Verse 5',
        sanskrit:
          'जगन्मोहिनीयं तु वाग्वादिनीयं सुहृत्पोषिणी शत्रुसंहारणीया ।\nवचस्तम्भनीयं किमुच्चाटनीया स्वरूपं त्वदीयं न विन्दन्ति देवाः ॥५॥',
        transliteration:
          'Jaganmohinīyaṁ tu vāgvādinīyaṁ suhṛtpoṣiṇī śatrusaṁhāraṇīyā | vacastambhanīyaṁ kim uccāṭanīyā svarūpaṁ tvadīyaṁ na vindanti devāḥ',
        hindi:
          'ये जगत को मोहित करने वाली महामाया हैं या वाक्-प्रदायिनी सरस्वती? सज्जनों का पोषण करने वाली हैं या शत्रुओं का संहार करने वाली? वाणी को स्तम्भित करने वाली हैं या अविद्या को हटाने वाली? देवता भी आपका सत्य स्वरूप नहीं जानते।',
        english:
          'Is She world-enchanting Māyā or eloquent Vāgvādinī, nourisher of the gentle or destroyer of darkness, silence-inducer or dispeller of inertia? Even the gods cannot exhaust Your manifold nature.',
        wordMeanings: [
          { term: 'जगन्मोहिनी', transliteration: 'jaganmohinī', meaning: 'deluder / enchanter of the world', meaningHi: 'जगत को मोहित करने वाली' },
          { term: 'सुहृत्पोषिणी', transliteration: 'suhṛtpoṣiṇī', meaning: 'nurturing compassionate hearts', meaningHi: 'सज्जनों का पोषण करने वाली' },
        ],
        commentaryHi: 'समस्त तान्त्रिक शक्तियाँ—वाक्, शान्ति, रक्षा और निग्रह—एक ही पराम्बा की लीलारूप हैं।',
        commentaryEn: 'Resolves apparent polarities—speech and silence, tenderness and rigor—into one supreme Power.',
        practiceNote: 'Speak with clarity today, and listen with equal patience.',
      },
      {
        id: 'kal-6',
        number: 'Śloka 6',
        chapter: 'श्रीकालिकाष्टकम् (श्लोक १–८)',
        sourceCitation: 'Śrī Kālikāṣṭakam · Verse 6',
        sanskrit:
          'इयं स्वर्गदात्री पुनः कल्पवल्ली मनोजास्तु कामान् यथार्थं प्रकुर्यात् ।\nतथा ते कृतार्था भवन्तीति नित्यं स्वरूपं त्वदीयं न विन्दन्ति देवाः ॥६॥',
        transliteration:
          'Iyaṁ svargadātrī punaḥ kalpavallī manojās tu kāmān yathārthaṁ prakuryāt | tathā te kṛtārthā bhavantīti nityaṁ svarūpaṁ tvadīyaṁ na vindanti devāḥ',
        hindi:
          'ये स्वर्ग प्रदान करने वाली कल्पलता हैं, जो मन की पवित्र कामनाओं को यथार्थ रूप से पूर्ण कर देती हैं और भक्त सदा कृतार्थ होते रहते हैं—तथापि हे माँ, देवता भी आपके पूर्ण स्वरूप को नहीं जान पाते।',
        english:
          'She is the wish-fulfilling celestial vine bestowing harmony and elevating worthy inner aspirations, so that devotees feel fulfilled—yet even the gods cannot fathom Your real nature.',
        wordMeanings: [
          { term: 'कल्पवल्ली', transliteration: 'kalpavallī', meaning: 'wish-fulfilling creeper of grace', meaningHi: 'इच्छा पूर्ण करने वाली कल्पलता' },
          { term: 'कृतार्थाः', transliteration: 'kṛtārthāḥ', meaning: 'fulfilled, having realized life’s purpose', meaningHi: 'जीवन में सफल व तृप्त' },
        ],
        commentaryHi: 'भक्त की सात्त्विक कामनाओं को पूर्ण करते हुए भी देवी स्वयं निष्काम और अतीत बनी रहती हैं।',
        commentaryEn: 'Shows grace meeting seekers where they are, while the Divine Essence stays infinite.',
        practiceNote: 'Refine one sincere intention today until it aligns with inner peace.',
      },
      {
        id: 'kal-7',
        number: 'Śloka 7',
        chapter: 'श्रीकालिकाष्टकम् (श्लोक १–८)',
        sourceCitation: 'Śrī Kālikāṣṭakam · Verse 7',
        sanskrit:
          'सुरापानमत्ता सुभक्तानुरक्ता लसत्पूतचित्ते सदाविर्भवन्ती ।\nजपध्यानपूजासुधाधौतपङ्का स्वरूपं त्वदीयं न विन्दन्ति देवाः ॥७॥',
        transliteration:
          'Surāpānamattā subhaktānuraktā lasatpūtacitte sadāvirbhavantī | japadhyānapūjāsudhādhautapaṅkā svarūpaṁ tvadīyaṁ na vindanti devāḥ',
        hindi:
          'आनन्द-रस (ब्रह्मानन्द) में मग्न, अपने सच्चे भक्तों पर अनुराग रखने वाली, उज्ज्वल और पवित्र चित्त में सदा प्रकट होने वाली तथा जप, ध्यान और पूजा रूपी अमृत से मलिनता को धोने वाली माँ—आपका स्वरूप देवताओं के लिए भी अज्ञेय है।',
        english:
          'Intoxicated with supreme bliss, deeply tender toward sincere devotees, forever shining forth inside a radiant purified heart, washing away every stain through the nectar of japa, meditation, and worship—even the gods cannot fathom Your true being.',
        wordMeanings: [
          { term: 'लसत्पूतचित्ते', transliteration: 'lasatpūtacitte', meaning: 'in a luminous, purified mind', meaningHi: 'उज्ज्वल एवं पवित्र हृदय में' },
          { term: 'सुधाधौतपङ्का', transliteration: 'sudhādhautapaṅkā', meaning: 'cleansing worldly mire with nectar', meaningHi: 'अमृत से मल को धोने वाली' },
        ],
        commentaryHi: 'यहाँ बाहरी भय का रूप सीधे कोमल आन्तरिक भक्ति में परिणत हो जाता है—माँ शुद्ध चित्त में सहज ही प्रकट होती हैं।',
        commentaryEn: 'Reveals the tender heart of Kālī devotion: fierce symbolism yields directly to luminosity in a clear mind.',
        practiceNote: 'Wash away yesterday’s lingering regret with a calm minute of mantra or breath.',
      },
      {
        id: 'kal-8',
        number: 'Śloka 8',
        chapter: 'श्रीकालिकाष्टकम् (श्लोक १–८)',
        sourceCitation: 'Śrī Kālikāṣṭakam · Verse 8',
        sanskrit:
          'चिदानन्दकन्दं हसन्मन्दमन्दं शरच्चन्द्रकोटिप्रभापुञ्जबिम्बम् ।\nमुनीनां कवीनां हृदि द्योतयन्तं स्वरूपं त्वदीयं न विन्दन्ति देवाः ॥८॥',
        transliteration:
          'Cidānandakandaṁ hasanmandamandaṁ śaraccandrakoṭiprabhāpuñjabimbam | munīnāṁ kavīnāṁ hṛdi dyotayantaṁ svarūpaṁ tvadīyaṁ na vindanti devāḥ',
        hindi:
          'चेतना और आनन्द का आदि मूल, मंद-मंद मुस्कराता हुआ, करोड़ों शरद-पूर्णिमा के चन्द्रमाओं के समान प्रकाशपुंज और मुनियों व ऋषि-कवियों के हृदय में जगमगाता हुआ—हे माँ, आपका यह परम स्वरूप देवता भी पूरी तरह नहीं जान पाते।',
        english:
          'Root-source of Consciousness and Bliss, smiling gently, radiant as the gathered light of ten million autumn moons, shining silently inside the hearts of sages and seer-poets—even the gods cannot fathom Your real nature.',
        wordMeanings: [
          { term: 'चिदानन्दकन्दम्', transliteration: 'cidānandakandam', meaning: 'root-bulb of Consciousness and Bliss', meaningHi: 'चेतना और आनन्द का मूल स्रोत' },
          { term: 'हृदि द्योतयन्तम्', transliteration: 'hṛdi dyotayantam', meaning: 'illuminating from within the heart', meaningHi: 'हृदय के भीतर प्रकाशित होते हुए' },
        ],
        commentaryHi: 'अद्भुत समापन—जो श्लोक १ में घोर श्मशानवासिनी थीं, वही श्लोक ८ में करोड़ों शरद-चन्द्रों सी मधुर चिदानन्द ज्योति बन जाती हैं।',
        commentaryEn: 'A breathtaking arc: the fierce cremation-ground Goddess of verse 1 stands unveiled in verse 8 as gentle autumn-moon Cit-Ānanda within every sage’s heart.',
        practiceNote: 'Sit quietly and feel gentle luminosity rather than striving to attain something distant.',
      },
    ],
  },
  {
    id: 'lalita-pancharatnam',
    title: 'Śrī Lalitā Pañcaratnam',
    sanskritTitle: 'श्रीललितापञ्चरत्नम् (प्रातः स्मरामि ललितावदनारविन्दम्)',
    hindiTitle: 'आदि शङ्कराचार्य कृत · श्री ललिता पञ्चरत्नम्',
    category: 'Stotra',
    tradition: 'Śrī Vidyā · Advaita Bhaktimārga',
    universe: 'shakti',
    primaryRealmId: 'sri-vidya',
    secondaryRealmIds: ['stotra-sadhana'],
    sourceLanguage: 'Sanskrit',
    coverageStatus: 'Complete Text',
    fullTextStatus: 'Complete and Source Verified',
    documentedTotalExtent: '6/6 Stanzas (5 Vasantatilakā Ratna Verses + Phalaśruti)',
    era: 'Classical Canon',
    author: 'Ādi Śaṅkarācārya',
    summary:
      'Beloved morning meditation of five Vasantatilakā jewels (plus Phalaśruti) by Ādi Śaṅkarācārya—moving inward from Lalitā Tripurasundarī’s serene face and lotus feet to non-dual remembrance of Her sacred names.',
    summaryHi:
      'आदि शङ्कराचार्य विरचित प्रातःकालीन पञ्चरत्न स्तोत्र—जो माँ ललिता त्रिपुरसुन्दरी के मुखारविन्द से लेकर चरणारविन्द और वाणी के नाम-स्मरण तक साधना को एकसूत्र में पिरोता है।',
    verses: [
      {
        id: 'lpr-1',
        number: 'Śloka 1',
        chapter: 'श्रीललितापञ्चरत्नम् (प्रातःस्मरणम्)',
        sourceCitation: 'Śrī Lalitā Pañcaratnam · Verse 1',
        sanskrit:
          'प्रातः स्मरामि ललितावदनारविन्दं बिम्बाधरं पृथुलमौक्तिकशोभिनासम् ।\nआकर्णदीर्घनयनं मणिकुण्डलाढ्यं मन्दस्मितं मृगमदोज्ज्वलफालदेशम् ॥१॥',
        transliteration:
          'Prātaḥ smarāmi lalitāvadanāravindaṁ bimbādharaṁ pṛthulamauktikaśobhināsam | ākarṇadīrghanayanaṁ maṇikuṇḍalāḍhyaṁ mandasmitaṁ mṛgamadojjvalaphāladeśam',
        hindi:
          'मैं प्रातःकाल माँ ललिता के मुख-कमल का स्मरण करता हूँ—जो बिम्बाफल के समान अरुण अधर, सुंदर मोती से शोभित नासिका, कानों तक फैले विशाल नेत्र, रत्नजटित कुण्डलों से अलंकृत, मधुर मंद मुस्कान तथा कस्तूरी-तिलक से उज्ज्वल ललाट वाले हैं।',
        english:
          'At dawn I meditate upon Lalitā’s lotus face—with lips crimson as the bimba fruit, nose graced by a luminous pearl, long compassionate eyes reaching toward Her ears, radiant jeweled earrings, a gentle smile, and a forehead glowing with sacred tilaka.',
        wordMeanings: [
          { term: 'वदनारविन्दम्', transliteration: 'vadanāravindam', meaning: 'lotus-like face', meaningHi: 'कमल के समान मुख' },
          { term: 'मन्दस्मितम्', transliteration: 'mandasmitam', meaning: 'gentle serene smile', meaningHi: 'मधुर मंद मुस्कान' },
        ],
        commentaryHi: '‘प्रातः स्मरामि’ से प्रारम्भ यह स्तोत्र जागते ही प्रथम विचार में देवी के सौम्य प्रसाद को आमंत्रित करता है।',
        commentaryEn: 'Anchors the first waking moment in serenity, beauty, and unhurried presence.',
        practiceNote: 'Begin tomorrow morning with one calm remembrance before reaching for news or tasks.',
      },
      {
        id: 'lpr-2',
        number: 'Śloka 2',
        chapter: 'श्रीललितापञ्चरत्नम् (प्रातःस्मरणम्)',
        sourceCitation: 'Śrī Lalitā Pañcaratnam · Verse 2',
        sanskrit:
          'प्रातर्भजामि ललिताभुजकल्पवल्लीं रत्नाङ्गुलीयलसदङ्गुलिपल्लवाढ्याम् ।\nमाणिक्यहेमवलयाङ्गदशोभमानां पुण्ड्रेक्षुचापकुसुमेषुसृणीर्दधानाम् ॥२॥',
        transliteration:
          'Prātar bhajāmi lalitābhujakalpavallīṁ ratnāṅgulīyalasad-aṅgulipallavāḍhyām | māṇikyahemavalayāṅgadaśobhamānāṁ puṇḍrekṣucāpakusumeṣusṛṇīr dadhānām',
        hindi:
          'मैं प्रातःकाल माँ ललिता की कल्पलता-समान भुजाओं का भजन करता हूँ—जो रत्न-मुद्रिकाओं से दमकती पल्लव-समान कोमल अंगुलियों, माणिक्य और स्वर्ण के कंकण-केयूर से सुशोभित हैं तथा ईख का धनुष, पुष्पबाण, पाश और अंकुश धारण करती हैं।',
        english:
          'At dawn I revere Lalitā’s wish-fulfilling creeper arms—graced with jeweled rings on tender leaf-like fingers, adorned with ruby and gold bracelets, and holding the sugarcane bow (mind), five flower-arrows (senses), noose (affection), and goad (discernment).',
        wordMeanings: [
          { term: 'पुण्ड्रेक्षुचापः', transliteration: 'puṇḍrekṣucāpaḥ', meaning: 'sugarcane bow (symbolizing the cosmic mind)', meaningHi: 'गन्ने का धनुष (मन का प्रतीक)' },
          { term: 'कुसुमेषुसृणीः', transliteration: 'kusumeṣusṛṇīḥ', meaning: 'flower-arrows (five subtle senses) and goad', meaningHi: 'पुष्पबाण और अंकुश' },
        ],
        commentaryHi: 'श्रीविद्या में इक्षु-धनुष मन का और पाँच पुष्पबाण पाँच ज्ञान-तन्मात्राओं का प्रतीक हैं।',
        commentaryEn: 'Classical Śrī Vidyā emblems transforming mind and five senses into instruments of grace.',
        practiceNote: 'Use sight, sound, and speech today as mindful offerings rather than distractions.',
      },
      {
        id: 'lpr-3',
        number: 'Śloka 3',
        chapter: 'श्रीललितापञ्चरत्नम् (प्रातःस्मरणम्)',
        sourceCitation: 'Śrī Lalitā Pañcaratnam · Verse 3',
        sanskrit:
          'प्रातर्नमामि ललिताचरणारविन्दं भक्तेष्टदाननिरतं भवसिन्धुपोतम् ।\nपद्मासनादिसुरनायकपूजनीयं पद्माङ्कुशध्वजसुदर्शनलाञ्छनाढ्यम् ॥३॥',
        transliteration:
          'Prātar namāmi lalitācaraṇāravindaṁ bhakteṣṭadānanirataṁ bhavasindhupotam | padmāsanādisuranāyakapūjanīyaṁ padmāṅkuśadhvajasudarśanalāñchanāḍhyam',
        hindi:
          'मैं प्रातःकाल माँ ललिता के चरण-कमलों को प्रणाम करता हूँ—जो भक्तों को अभीष्ट देने में तत्पर हैं, संसार-सागर पार कराने के लिए नौका हैं, ब्रह्मादि देवताओं द्वारा पूजित हैं और पद्म, अंकुश, ध्वज व सुदर्शन चिह्नों से अंकित हैं।',
        english:
          'At dawn I bow before Lalitā’s lotus feet—ever intent on fulfilling devotees’ highest good, the steady vessel crossing the ocean of becoming, adored by Brahmā and the guardians of heaven, bearing the auspicious marks of lotus, goad, banner, and discus.',
        wordMeanings: [
          { term: 'भवसिन्धुपोतम्', transliteration: 'bhavasindhupotam', meaning: 'ferry-boat across the ocean of saṁsāra', meaningHi: 'भवसागर पार करने की नौका' },
          { term: 'लाञ्छनाढ्यम्', transliteration: 'lāñchanāḍhyam', meaning: 'rich with sacred auspicious marks', meaningHi: 'पावन मांगलिक चिह्नों से युक्त' },
        ],
        commentaryHi: 'मुख (स्मरण) से भुजा (कर्म) और अब चरण (शरणागति)—साधना के तीनों आयाम पूर्ण होते हैं।',
        commentaryEn: 'Moves from contemplative vision and consecrated action to humble grounding at the Lotus Feet.',
        practiceNote: 'Step onto the floor each morning with quiet gratitude for the path ahead.',
      },
      {
        id: 'lpr-4',
        number: 'Śloka 4',
        chapter: 'श्रीललितापञ्चरत्नम् (प्रातःस्मरणम्)',
        sourceCitation: 'Śrī Lalitā Pañcaratnam · Verse 4',
        sanskrit:
          'प्रातः स्तुवे परशिवां ललितां भवानीं त्रय्यन्तवेद्यविभवां करुणानवद्याम् ।\nविश्वस्य सृष्टिविलयस्थितिहेतुभूतां विश्वेश्वरीं निगमवाङ्मनसातिदूराम् ॥४॥',
        transliteration:
          'Prātaḥ stuve paraśivāṁ lalitāṁ bhavānīṁ trayyantavedyavibhavāṁ karuṇānavadyām | viśvasya sṛṣṭivilayasthitihetubhūtāṁ viśveśvarīṁ nigamavāṅmanasātidūrām',
        hindi:
          'मैं प्रातःकाल परशिवा ललिता भवानी की स्तुति करता हूँ—जिनकी महिमा वेदान्त से जानी जाती है, जो दोषरहित करुणा की मूर्ति हैं, विश्व की उत्पत्ति, स्थिति और लय की कारण हैं तथा वेद, वाणी और मन से भी अतीत विश्वेश्वरी हैं।',
        english:
          'At dawn I praise Lalitā Bhavānī, inseparable from Paraśiva—whose glory shines through the summit of the Vedas, pure and unstained in compassion, sole ground of the universe’s creation, sustenance, and dissolution, Empress of all yet beyond speech and thought.',
        wordMeanings: [
          { term: 'परशिवाम्', transliteration: 'paraśivām', meaning: 'supreme non-dual Śivā', meaningHi: 'परम शिवस्वरूपा शिवा' },
          { term: 'त्रय्यन्तवेद्यविभवाम्', transliteration: 'trayyantavedyavibhavām', meaning: 'whose splendor is known through Vedānta (Upaniṣads)', meaningHi: 'वेदान्त से जानने योग्य महिमा वाली' },
        ],
        commentaryHi: '‘परशिवां ललिताम्’—यहाँ साकार रूप और निराकार वेदान्त-ब्रह्म एक ही सत्य में विलीन हो जाते हैं।',
        commentaryEn: 'Unites loving devotion to Lalitā with non-dual Vedāntic truth beyond words and mind.',
        practiceNote: 'Remember that beneath every image, the living Presence itself is infinite.',
      },
      {
        id: 'lpr-5',
        number: 'Śloka 5',
        chapter: 'श्रीललितापञ्चरत्नम् (प्रातःस्मरणम्)',
        sourceCitation: 'Śrī Lalitā Pañcaratnam · Verse 5',
        sanskrit:
          'प्रातर्वदामि ललिते तव पुण्यनाम कामेश्वरीति कमलेति महेश्वरीति ।\nश्रीशाम्भवीति जगतां जननी परेति वाग्देवतेति वचसा त्रिपुरेश्वरीति ॥५॥',
        transliteration:
          'Prātar vadāmi lalite tava puṇyanāma kāmeśvarīti kamaleti maheśvarīti | śrīśāmbhavīti jagatāṁ jananī pareti vāgdevateti vacasā tripureśvarīti',
        hindi:
          'हे ललिते! प्रातःकाल मैं अपनी वाणी से आपके परम पावन नामों का उच्चारण करता हूँ—कामेश्वरी, कमला, महेश्वरी, श्रीशाम्भवी, जगज्जननी, परा, वाग्देवता और त्रिपुरेश्वरी।',
        english:
          'At dawn I speak aloud Your sacred names, O Lalitā—Kāmeśvarī, Kamalā, Maheśvarī, Śrī Śāmbhavī, Mother of the worlds, Parā, Goddess of Wisdom-Speech, and Tripureśvarī.',
        wordMeanings: [
          { term: 'पुण्यनाम', transliteration: 'puṇyanāma', meaning: 'purifying sacred name', meaningHi: 'पावनकारी दिव्य नाम' },
          { term: 'त्रिपुरेश्वरी', transliteration: 'tripureśvarī', meaning: 'Sovereign across waking, dream, and deep sleep', meaningHi: 'तीनों अवस्थाओं की अधीश्वरी' },
        ],
        commentaryHi: 'स्मरण (१), भजन (२), नमन (३), स्तुति (४) और वचन/नाम-जप (५)—शरीर, मन और वाणी सबकी समग्र साधना।',
        commentaryEn: 'Completes the fivefold morning discipline uniting vision, devotion, humility, contemplation, and speech.',
        practiceNote: 'Choose one sacred name to carry lightly in speech and thought today.',
      },
      {
        id: 'lpr-6',
        number: 'Śloka 6 (Phalaśruti)',
        chapter: 'फलश्रुतिः',
        sourceCitation: 'Śrī Lalitā Pañcaratnam · Verse 6',
        sanskrit:
          'यः श्लोकपञ्चकमिदं ललिताम्बिकायाः सौभाग्यदं सुललितं पठति प्रभाते ।\nतस्मै ददाति ललिता झटिति प्रसन्ना विद्यां श्रियं विमलसौख्यमनन्तकीर्तिम् ॥६॥',
        transliteration:
          'Yaḥ ślokapañcakam idaṁ lalitāmbikāyāḥ saubhāgyadaṁ sulalitaṁ paṭhati prabhāte | tasmai dadāti lalitā jhaṭiti prasannā vidyāṁ śriyaṁ vimalasaukhyam anantakīrtim',
        hindi:
          'जो प्रातःकाल माँ ललिताम्बिका के इस सौभाग्यदायक और मधुर पाँच-श्लोकों के स्तोत्र का पाठ करता है, उस पर शीघ्र प्रसन्न होकर माँ ललिता विद्या, श्री (समृद्धि), निर्मल आनन्द और अनन्त यश प्रदान करती हैं।',
        english:
          'Whoever recites at daybreak this auspicious, graceful pentad of verses praising Mother Lalitāmbikā—delighted immediately, Lalitā bestows illuminating wisdom, grace-filled abundance, pure untroubled joy, and enduring nobility.',
        wordMeanings: [
          { term: 'झटिति प्रसन्ना', transliteration: 'jhaṭiti prasannā', meaning: 'swiftly pleased / immediately gracious', meaningHi: 'शीघ्र ही प्रसन्न होकर' },
          { term: 'विमलसौख्यम्', transliteration: 'vimalasaukhyam', meaning: 'spotless inner happiness', meaningHi: 'निर्मल व शुद्ध सुख' },
        ],
        commentaryHi: '‘विद्या, श्री और विमल सौख्य’—जहाँ बाह्य वैभव भी निर्मल विवेक से युक्त होता है।',
        commentaryEn: 'Balances illuminated knowledge (Vidyā), grace-filled well-being (Śrī), and spotless joy.',
        practiceNote: 'Read this closing promise gently as an invitation to live with clarity and generosity.',
      },
    ],
  },
];

/**
 * Sample Chapter Batch structure showing how large Shakta texts / Tantras
 * can expand cleanly without duplicating IDs or breaking primary realm totals.
 */
export const SHAKTI_CHAPTER_BATCHES: GranthaChapterBatch[] = [
  {
    targetGranthaId: 'devi-mahatmyam',
    batchLabel: 'Adhyāya 11 · Nārāyaṇī Stuti Closing Selection',
    verses: [
      {
        id: 'dm-11-10',
        number: '11.10',
        chapter: 'नारायणी स्तुति (अध्याय ११)',
        sourceCitation: 'Devī Māhātmyam (Mārkaṇḍeya Purāṇa) 11.10',
        sanskrit: 'सर्वमङ्गलमाङ्गल्ये शिवे सर्वार्थसाधिके ।\nशरण्ये त्र्यम्बके गौरि नारायणि नमोऽस्तु ते ॥१०॥',
        transliteration:
          'Sarvamaṅgala-māṅgalye śive sarvārtha-sādhike | śaraṇye tryambake gauri nārāyaṇi namo’stu te',
        hindi:
          'हे नारायणी! आप सब प्रकार के मंगलों में परम मंगलरूप हैं, कल्याणमयी शिवा हैं, समस्त पुरुषार्थों को सिद्ध करने वाली, शरणागतवत्सला, त्रिनेत्रा और गौरी हैं—आपको हमारा नमन है।',
        english:
          'O auspiciousness of all auspicious things, O Śivā who accomplishes every worthy end, O refuge, three-eyed Gaurī Nārāyaṇī—salutations unto You.',
        commentaryHi: 'देवी माहात्म्य की सबसे सर्वव्यापी प्रार्थना—जहाँ देवी को ही शिव की शक्तिरूपिणी "शिवा" कहा गया है।',
        commentaryEn: 'Addresses the Mother directly as Śivā—the auspicious feminine fullness of Śiva.',
        practiceNote: 'Offer goodwill to everyone around you as a living prayer of auspiciousness.',
      },
    ],
  },
  DEVYAPARADHA_COMPLETE_BATCH,
];
