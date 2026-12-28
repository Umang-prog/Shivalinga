import { ALL_36_TATTVA_FOLIOS } from './tattvaFolios';
import {
  type MantraEntry,
  type SangamConfluenceLink,
  type SangamDoctrine,
  type SangamTattvaBridge,
} from '../types/shiva';

const TATTVA_BRIDGE_EXTRAS: Record<
  number,
  {
    shivaPoleTitle: string;
    shivaPoleHi: string;
    shivaPoleEn: string;
    shaktiPoleTitle: string;
    shaktiPoleHi: string;
    shaktiPoleEn: string;
    sangamSynthesisHi: string;
    sangamSynthesisEn: string;
    shivaGranthaId: string;
    shaktiGranthaId: string;
  }
> = {
  1: {
    shivaPoleTitle: 'Parama Prakāśa (परम प्रकाश)',
    shivaPoleHi: 'निर्विकल्प शुद्ध चेतना-प्रकाश जहाँ कोई भेद नहीं।',
    shivaPoleEn: 'Unconditioned luminous light of pure awareness prior to any division.',
    shaktiPoleTitle: 'Parāśakti Anuttarā (अनुत्तरा शक्ति)',
    shaktiPoleHi: 'स्वयं को जानने की वह आद्या क्षमता जो प्रकाश से अभिन्न है।',
    shaktiPoleEn: 'Latent self-knowing power resting undivided inside pure light.',
    sangamSynthesisHi: 'जैसे सूर्य और उसका ताप अलग नहीं, वैसे शिव-प्रकाश और शक्ति-स्पन्द एक ही परम सत्य हैं।',
    sangamSynthesisEn: 'As light and warmth in one flame, Prakāśa (Śiva) and Vimarśa (Śakti) abide as a single undivided Absolute.',
    shivaGranthaId: 'shiva-sutras',
    shaktiGranthaId: 'kamakalavilasa',
  },
  2: {
    shivaPoleTitle: 'Śāmbhava Svātantrya (स्वातन्त्र्य)',
    shivaPoleHi: 'परम शिव की असीम स्वाधीनता और संवेदन।',
    shivaPoleEn: 'Unfettered sovereignty of pure awareness holding infinite potential.',
    shaktiPoleTitle: 'Parā Vimarśa / Kāmakalā (विमर्श-आनन्द)',
    shaktiPoleHi: '"मैं हूँ" का आनंदमयी आत्म-बोध और सृष्टि का प्रथम स्पन्दन।',
    shaktiPoleEn: 'Radiant self-reflection ("I Am") sparkling as the primal joyful pulse.',
    sangamSynthesisHi: 'शिव शक्ति के दर्पण में अपना स्वरूप देखते हैं; यहीं अद्वैत में सृष्टि का बीज जागता है।',
    sangamSynthesisEn: 'Śiva beholds Himself in the spotless mirror of Śakti; awareness tastes its own fullness.',
    shivaGranthaId: 'spanda-karikas',
    shaktiGranthaId: 'saundarya-lahari',
  },
  3: {
    shivaPoleTitle: 'Sadāśiva · Icchā Prabala (इच्छा)',
    shivaPoleHi: '"मैं यह हूँ" — विषय की ओर प्रथम करुणामयी उन्मुखता।',
    shivaPoleEn: 'Clear "I am This" holding the nascent cosmos lightly in will.',
    shaktiPoleTitle: 'Icchā Śakti · Vāmā (वामा शक्ति)',
    shaktiPoleHi: 'संकल्प को आकार देने वाली सृजनोन्मुखी मातृ-ऊर्जा।',
    shaktiPoleEn: 'Will-power ready to project worlds smoothly out of unity.',
    sangamSynthesisHi: 'सदाशिव की संकल्प-दृष्टि और वामा शक्ति के संयोग से शान्त सृष्टि-इच्छा जन्म लेती है।',
    sangamSynthesisEn: 'Sovereign subjectivity and maternal creative urge align as serene Cosmic Will.',
    shivaGranthaId: 'ishvara-pratyabhijna',
    shaktiGranthaId: 'bahvrica-upanishad',
  },
  4: {
    shivaPoleTitle: 'Īśvara · Jñāna Prabala (ज्ञान)',
    shivaPoleHi: '"यह मैं हूँ" — जगत को स्पष्ट स्व-स्वरूप जानने वाला बोध।',
    shivaPoleEn: 'Clear radiant knowing ("This universe is Myself").',
    shaktiPoleTitle: 'Jñāna Śakti · Jyeṣṭhā (ज्येष्ठा शक्ति)',
    shaktiPoleHi: 'प्रत्येक रूप के भीतर व्यवस्था और प्रज्ञा भरने वाली शक्ति।',
    shaktiPoleEn: 'Discerning wisdom sustaining cosmic order and luminosity.',
    sangamSynthesisHi: 'ज्ञेय और ज्ञाता की पूर्ण समता—ईश्वर ज्ञान और ज्येष्ठा प्रज्ञा का संगम।',
    sangamSynthesisEn: 'World-appearance and self-knowledge stand balanced like two wings of one bird.',
    shivaGranthaId: 'tantraloka',
    shaktiGranthaId: 'devi-gita',
  },
  5: {
    shivaPoleTitle: 'Śuddhavidyā · Sadvidyā',
    shivaPoleHi: '"अहम्-इदम्" का समतुल्य और अद्वैत दर्शन।',
    shivaPoleEn: 'Balanced perception honoring both "I" and "Cosmos" as one.',
    shaktiPoleTitle: 'Kriyā Śakti · Raudrī (रौद्री शक्ति)',
    shaktiPoleHi: 'संकल्प और ज्ञान को जीवंत कर्म में रूपांतरित करने की क्षमता।',
    shaktiPoleEn: 'Creative power translating pure knowing into living action.',
    sangamSynthesisHi: 'जहाँ भिन्नता दिखने पर भी एकता का बोध कभी न टूटे—वही शुद्धविद्या संगम है।',
    sangamSynthesisEn: 'Diversity shines clearly without ever breaking the felt thread of unity.',
    shivaGranthaId: 'pratyabhijnahrdayam',
    shaktiGranthaId: 'lalita-sahasranama',
  },
};

function getDivisionPoleDefaults(t: (typeof ALL_36_TATTVA_FOLIOS)[number]) {
  if (t.number === 6) {
    return {
      shivaPoleTitle: 'Māyā-Śāśaka (माया-साक्षी)',
      shivaPoleHi: 'सीमा और भेद दिखाते हुए भी स्वयं अलिप्त रहने वाली चेतना।',
      shivaPoleEn: 'Witness consciousness remaining untouched while appearing limited.',
      shaktiPoleTitle: 'Māyā Śakti · Viṣṇumāyā (महामाया)',
      shaktiPoleHi: 'अनंत को मापने और नाना रूप रचने वाली अद्भुत कलाकार शक्ति।',
      shaktiPoleEn: 'Wonder-working power measuring the infinite into myriad finite forms.',
      sangamSynthesisHi: 'माया कोई शत्रु नहीं, शिव की ही वह स्वातंत्र्य-लीला है जिसे देवी महामाया चलाती हैं।',
      sangamSynthesisEn: 'Māyā is not an alien foe, but Śiva’s own creative play enacted by Mahāmāyā.',
      shivaGranthaId: 'svetasvatara-upanishad',
      shaktiGranthaId: 'devi-mahatmyam',
    };
  }
  if (t.division === 'Śuddha-Aśuddha (Mixed)') {
    return {
      shivaPoleTitle: `Paśu-Vimarśa (${t.name})`,
      shivaPoleHi: 'असीम चेतना द्वारा स्वेच्छा से धारण की गई मर्यादा।',
      shivaPoleEn: 'Infinite consciousness playfully accepting finite focus.',
      shaktiPoleTitle: 'Kañcuka-Niyantrī (कञ्चुक शक्ति)',
      shaktiPoleHi: 'समय, स्थान, कला, विद्या और राग की लय को सँभालने वाली शक्ति।',
      shaktiPoleEn: 'Creative power weaving sequence, rhythm, yearning, and discernment.',
      sangamSynthesisHi: 'प्रत्येक कञ्चुक बंधन भी साधक के लिए शिव-शक्ति के पुनर्मिलन की सीढ़ी बन जाता है।',
      sangamSynthesisEn: 'Even the veils of time and space act as mirrors guiding finite life back to fullness.',
      shivaGranthaId: 'vijnana-bhairava',
      shaktiGranthaId: 'bhavanopanishad',
    };
  }
  if (t.number <= 16) {
    return {
      shivaPoleTitle: `Sākṣī Puruṣa (${t.name})`,
      shivaPoleHi: 'मन, बुद्धि और अहंकार के भीतर अचल साक्षी प्रकाश।',
      shivaPoleEn: 'Silent witnessing light steady behind intellect and mind.',
      shaktiPoleTitle: `Buddhi-Cetanā Rūpā (${t.name})`,
      shaktiPoleHi: 'बुद्धि, स्मृति, धारणा और विवेक के रूप में धड़कती जीवंत देवी।',
      shaktiPoleEn: 'Devī vibrating directly as intelligence, discernment, and clarity.',
      sangamSynthesisHi: 'विवेक (शक्ति) और मौन साक्षीपन (शिव) एक साथ परिपक्व होकर समता लाते हैं।',
      sangamSynthesisEn: 'Lucid intelligence (Śakti) and quiet witnessing (Śiva) mature together as inner clarity.',
      shivaGranthaId: 'kaivalya-upanishad',
      shaktiGranthaId: 'devi-upanishad',
    };
  }
  return {
    shivaPoleTitle: `Pañca-Sākṣī (${t.name})`,
    shivaPoleHi: 'प्रत्येक इन्द्रिय और भूत-तत्व का शांत आधार।',
    shivaPoleEn: 'Quiet ground upholding every sense faculty and physical element.',
    shaktiPoleTitle: `Sarvabhūta-Rūpā (${t.name})`,
    shaktiPoleHi: 'स्पन्दन, रस, ऊष्मा, प्राण और पृथ्वी बनकर प्रवाहित मातृ-ऊर्जा।',
    shaktiPoleEn: 'Living Mother unfolding directly as space, breath, warmth, water, and earth.',
    sangamSynthesisHi: 'शरीर, इन्द्रियाँ और पंचमहाभूत जड़ नहीं—शिव-शक्ति का दृश्य संगीत हैं।',
    sangamSynthesisEn: 'Senses and elements are living liturgy: Śiva as quiet sky, Śakti as vibrant earth.',
    shivaGranthaId: 'shri-rudram',
    shaktiGranthaId: 'devi-suktam-rv',
  };
}

export const SANGAM_36_TATTVA_BRIDGES: SangamTattvaBridge[] = ALL_36_TATTVA_FOLIOS.map((t) => {
  const override = TATTVA_BRIDGE_EXTRAS[t.number] ?? getDivisionPoleDefaults(t);
  return {
    number: t.number,
    sanskrit: t.sanskrit,
    name: t.name,
    division: t.division,
    ...override,
  };
});

export const SANGAM_DOCTRINES: SangamDoctrine[] = [
  {
    id: 'prakasha-vimarsha',
    title: 'Prakāśa & Vimarśa',
    sanskrit: 'प्रकाश-विमर्श सामरस्यम्',
    subtitle: 'Pure Light & Self-Reflexive Awareness',
    summaryHi:
      'जड़ प्रकाश अपना अनुभव स्वयं नहीं कर सकता; शिव यदि अचल प्रकाश (प्रकाशात्मा) हैं तो शक्ति उसी प्रकाश का आत्म-विमर्श (स्वयं को जानने की ज्योति) हैं।',
    summaryEn:
      'Mere physical light cannot know that it shines; Śiva is pure Luminosity (Prakāśa) and Śakti is His own living Self-Recognition (Vimarśa).',
    bodyHi:
      'कश्मीर प्रत्यभिज्ञा दर्शन और श्रीविद्या दोनों इस सत्य पर एकमत हैं कि "अप्रकाशात्मक" कुछ भी सत्तावान नहीं हो सकता, और केवल जड़ दर्पण भी आत्मबोध नहीं कर सकता। प्रकाश जब स्वयं को "अहम्" के रूप में अनुभव करता है, वही विमर्श शक्ति है। इस संगम में शिव और शक्ति दो अलग इकाइयाँ नहीं, बल्कि एक ही चैतन्य की दो अविभाज्य धाराएँ हैं।',
    bodyEn:
      'Across both Kashmir Pratyabhijñā and Śrī Vidyā, consciousness is never static stone nor blind storm. Prakāśa (Śiva) gives reality its undeniable "Is-ness", while Vimarśa (Śakti) gives it living freedom, joy, and self-recognition. Without Vimarśa, Prakāśa would remain insentient like a crystal; without Prakāśa, Vimarśa would have nothing to illuminate.',
    primarySourceShiva: {
      granthaId: 'pratyabhijnahrdayam',
      label: 'Pratyabhijñāhṛdayam',
      verseRef: 'Sūtra 1–2',
    },
    primarySourceShakti: {
      granthaId: 'kamakalavilasa',
      label: 'Kāmakalāvilāsa',
      verseRef: 'Kārikā 1–2',
    },
    contemplationHi:
      'किसी विचार को देखे बिना उस "देखने वाले उजाले" और "जानने की जीवंत शक्ति" को एक साथ महसूस करें।',
    contemplationEn:
      'Notice the clear light of attention and the quiet knowing of that attention in the same instant.',
  },
  {
    id: 'shiva-shakti-abheda',
    title: 'Śiva–Śakti Abheda',
    sanskrit: 'शिव-शक्त्योरभेदः · शक्तितः शिवः',
    subtitle: 'Undivided Non-Duality of Being & Power',
    summaryHi:
      '"शिवः शक्त्या युक्तो यदि भवति शक्तः प्रभवितुम्"—शक्ति के बिना शिव स्पन्दन नहीं कर सकते और शिव के बिना शक्ति का कोई आधार नहीं।',
    summaryEn:
      'As Ādi Śaṅkara sings in Saundarya Laharī and Śiva Sūtrāṇi confirms from Kailāsa, neither pole stands apart—one breath held in two complementary movements.',
    bodyHi:
      'शैव और शाक्त ग्रंथों का अद्भुत संगम यह है कि शैव परंपरा शक्ति को "स्वातंत्र्य" या "चिति" कहती है और शाक्त परंपरा शिव को "बिन्दु" या "अधिष्ठान" कहकर उसी एकता को पूजती है। द्वैत केवल नामों में है; अनुभव में शिव और शक्ति अग्न्यौष्ण्यवत् (अग्नि और उष्णता की तरह) अभिन्न हैं।',
    bodyEn:
      'Whenever Śaiva texts honor Śakti as Svātantrya (Creative Freedom) and Śākta texts honor Śiva as Bindu or the spotless throne (Śrī Siṁhāsana), both point toward identical non-duality. Like fire and heat, ocean and wave, or word and meaning, Śiva and Śakti dissolve artificial hierarchy into living wholeness.',
    primarySourceShiva: {
      granthaId: 'shiva-sutras',
      label: 'Śiva Sūtrāṇi',
      verseRef: '1.1 & 3.1',
    },
    primarySourceShakti: {
      granthaId: 'saundarya-lahari',
      label: 'Saundarya Laharī',
      verseRef: 'Śloka 1',
    },
    contemplationHi:
      'श्वास के बाहर जाने (शक्ति-प्रसार) और भीतर ठहरने (शिव-विश्राम) के संधि-बिन्दु को शांत देखें।',
    contemplationEn:
      'Watch the quiet turning-point between exhalation (outward grace) and stillness (inner ground).',
  },
  {
    id: 'ardhanarishvara-mandala',
    title: 'Ardhanārīśvara & Śrī Cakra',
    sanskrit: 'अर्धनारीश्वर-श्रीचक्र समन्वयः',
    subtitle: 'Symmetric Geometry of Union',
    summaryHi:
      'ऊर्ध्वमुखी चार शिव-त्रिकोण और अधोमुखी पाँच शक्ति-त्रिकोणों के मिलन से श्रीचक्र बनता है, और हृदय में यही अर्धनारीश्वर सत्य रूप लेता है।',
    summaryEn:
      'Four upward Śiva triangles and five downward Śakti triangles interlace inside the Śrī Cakra just as stillness and energy share one Ardhanārīśvara form.',
    bodyHi:
      'आगम वास्तु में शिवलिंग का अचल निराकार स्तम्भ (निष्कल) और उसकी आधारभूत जलहरी या योनि-पीठ (सकल) भी अर्धनारीश्वर संगम का ही ज्यामितीय रूप हैं। एक पक्ष अनंत आकाश है तो दूसरा पक्ष जीवन को थामने वाली करुणा।',
    bodyEn:
      'Both Śākta Śrī Cakra yantra (four upward fire-triangles intersecting five downward water-triangles) and Āgamic Shivalinga architecture express the exact same symmetry: transcendent stillness cradled harmoniously inside compassionate manifestation.',
    primarySourceShiva: {
      granthaId: 'shiva-purana',
      label: 'Śiva Purāṇa · Vidyeśvara Saṁhitā',
      verseRef: '9.30–31',
    },
    primarySourceShakti: {
      granthaId: 'vamakesvarimata',
      label: 'Vāmakeśvarīmatam',
      verseRef: 'Paṭala 1.1',
    },
    contemplationHi:
      'अपने भीतर दृढ़ धैर्य (शिव) और कोमल करुणा (शक्ति) दोनों को संतुलित स्थान दें।',
    contemplationEn:
      'Hold steady resilience and tender compassion together as one poised stance.',
  },
  {
    id: 'kundalini-cidakasha',
    title: 'Kuṇḍalinī & Cidākāśa',
    sanskrit: 'कुण्डलिनी एवं चिदाकाश-प्रवेशः',
    subtitle: 'Ascending Breath Meeting Boundless Space',
    summaryHi:
      'सुषुम्ना मार्ग से ऊर्ध्वारोहण करती कुण्डलिनी शक्ति जब सहस्रार चिदाकाश के शिव-बिन्दु से मिलती है, तभी जीव का संकुचित भाव समाप्त होता है।',
    summaryEn:
      'In Haṭha Yoga, Vijñāna Bhairava, and Śākta Tantras alike, awakened Prāṇa-Kuṇḍalinī rises smoothly along the central channel until it rests effortlessly in Sahasrāra stillness.',
    bodyHi:
      'हठयोग प्रदीपिका और विज्ञान भैरव में श्वास व प्राण का मध्य मार्ग (सुषुम्ना) वास्तव में शिव-शक्ति के मिलन की प्रयोगशाला है। भावनोपनिषद् इसी को नौ-द्वार शरीर के भीतर श्रीचक्र-आराधना के रूप में सिखाती है।',
    bodyEn:
      'Both Nāth yogis and Śrī Vidyā contemplatives read the subtle central spine not as an esoteric abstraction, but as an intimate meeting-ground where rising breath warmth melts directly into open spaciousness.',
    primarySourceShiva: {
      granthaId: 'hatha-yoga-pradipika',
      label: 'Haṭha Yoga Pradīpikā',
      verseRef: '3.104–112',
    },
    primarySourceShakti: {
      granthaId: 'bhavanopanishad',
      label: 'Bhāvanopaniṣad',
      verseRef: 'Sūtra 1–2',
    },
    contemplationHi:
      'रीढ़ को सहज सीधा रखकर श्वास को नाभि से हृदय और भ्रूमध्य तक शांत प्रवाहित होने दें।',
    contemplationEn:
      'Let upright posture allow breath to soften naturally upward without strain.',
  },
];

export const SANGAM_CONFLUENCE_LINKS: SangamConfluenceLink[] = [
  {
    id: 'conf-prakash-vimarsha',
    theme: 'Non-Dual Consciousness & Self-Recognition',
    sanskrit: 'चैतन्य-विमर्श संवादः',
    dialogueHi:
      'शिव सूत्र की "चैतन्यमात्मा" और कामकलाविलास की "शिवरूपविमर्शनिर्मलादर्शः"—दोनों एक ही सत्य के दो छोर हैं।',
    dialogueEn:
      'Śiva Sūtrāṇi declares “Consciousness is the Self,” while Kāmakalāvilāsa reveals Śakti as the spotless mirror in which Śiva beholds His own face.',
    shivaTarget: {
      granthaId: 'shiva-sutras',
      realmId: 'kashmir-shaivism',
      title: 'Śiva Sūtrāṇi',
      sanskritTitle: 'शिव सूत्राणि',
      anchorNote: 'Sūtra 1.1 · Caitanyam Ātmā',
    },
    shaktiTarget: {
      granthaId: 'kamakalavilasa',
      realmId: 'sri-vidya',
      title: 'Kāmakalāvilāsa',
      sanskritTitle: 'कामकलाविलासः',
      anchorNote: 'Kārikā 1–2 · Prakāśa & Vimarśa',
    },
  },
  {
    id: 'conf-vedic-hymns',
    theme: 'Vedic Cosmic Presence: Rudra & Vāk',
    sanskrit: 'वैदिक रुद्र-वाक् संगमः',
    dialogueHi:
      'तैत्तिरीय संहिता का श्री रुद्रम् सर्वत्र शिव देखता है, और ऋग्वेद का देवी सूक्तम् उसी शक्ति को रुद्र के धनुष की प्रत्यंचा घोषित करता है।',
    dialogueEn:
      'Śrī Rudram bows before Rudra permeating mountain, fire, and river, while Devī Sūktam (RV 10.125.6) proclaims: “I bend the bow for Rudra.”',
    shivaTarget: {
      granthaId: 'shri-rudram',
      realmId: 'vedic-shaiva',
      title: 'Śrī Rudram (Śatarudrīya)',
      sanskritTitle: 'श्री रुद्रम्',
      anchorNote: 'Namakam 8.1 · Namaḥ Śivāya',
    },
    shaktiTarget: {
      granthaId: 'devi-suktam-rv',
      realmId: 'stotra-sadhana',
      title: 'Vāgāmbhṛṇīya Devī Sūktam',
      sanskritTitle: 'देवी सूक्तम् (ऋग्वेद १०.१२५)',
      anchorNote: 'Mantra 6 · Ahaṁ Rudrāya Dhanur Ā Tanomi',
    },
  },
  {
    id: 'conf-inner-temple',
    theme: 'Breath, Body Sanctuary & Contemplation',
    sanskrit: 'अन्तर्याग एवं ध्यान-युक्ति',
    dialogueHi:
      'विज्ञान भैरव श्वास और इन्द्रियों से ध्यान खोलता है; कुलार्णव तंत्र व भावनोपनिषद् इसी देह को जीवंत श्रीचक्र-मंदिर मानते हैं।',
    dialogueEn:
      'Vijñāna Bhairava opens awareness inside breath turning-points, while Kulārṇava Tantra & Bhāvanopaniṣad celebrate the body itself as the living sanctuary.',
    shivaTarget: {
      granthaId: 'vijnana-bhairava',
      realmId: 'kashmir-shaivism',
      title: 'Vijñāna Bhairava Tantra',
      sanskritTitle: 'विज्ञान भैरव तंत्र',
      anchorNote: '112 Dhāraṇās · Śakti Saṅgama',
    },
    shaktiTarget: {
      granthaId: 'kularnava-tantra',
      realmId: 'shakta-tantra',
      title: 'Kulārṇava Tantra',
      sanskritTitle: 'कुलार्णव तन्त्रम्',
      anchorNote: 'Ullāsa 9.41 · Deho Devālayaḥ',
    },
  },
  {
    id: 'conf-puranic-maya',
    theme: 'Niṣkala-Sakala & Mahāmāyā Cosmos',
    sanskrit: 'सकल-निष्कल एवं जगदम्बा लीला',
    dialogueHi:
      'शिव पुराण में शिव अपने निष्कल व सकल स्वरूप बताते हैं, और देवी गीता में भुवनेश्वरी स्वयं को निर्गुण परब्रह्म व सगुण जगत बताती हैं।',
    dialogueEn:
      'Śiva Purāṇa explains formless Niṣkala and manifest Sakala unity, harmonized with Devī Gītā’s Virāṭ revelation of Bhuvaneśvarī as undivided Cit-Saṁvit.',
    shivaTarget: {
      granthaId: 'shiva-purana',
      realmId: 'shaiva-puranas',
      title: 'Śiva Purāṇa',
      sanskritTitle: 'शिव पुराण',
      anchorNote: 'Vidyeśvara 9.30 · Sakala-Niṣkala',
    },
    shaktiTarget: {
      granthaId: 'devi-gita',
      realmId: 'devi-puranas',
      title: 'Devī Gītā',
      sanskritTitle: 'देवी गीता',
      anchorNote: 'Skandha 7.32 · Aham Evāsa Pūrvam',
    },
  },
];

export const SANGAM_MANTRAS: MantraEntry[] = [
  {
    id: 'sangam-hrim-namah-shivaya',
    name: 'Śiva–Śakti Samarasya',
    sanskrit: 'ॐ ह्रीं नमः शिवाय ॥',
    transliteration: 'Om Hrīṁ Namaḥ Śivāya',
    source: 'Śrī Vidyā & Pañcākṣara Confluence',
    meaningHi: 'शक्ति-बीज (ह्रीं) और परम कल्याणकारी शिव (नमः शिवाय) की अद्वैत एकता को नमन।',
    meaningEn: 'Uniting Śakti’s luminous heart-seed (Hrīṁ) seamlessly with auspicious Pañcākṣara stillness.',
    context: 'Contemplated across Kashmir Trika and Śākta-Śaiva temples as one balanced breath.',
  },
  {
    id: 'sangam-ardhanarishvara',
    name: 'Ardhanārīśvara Praṇāma',
    sanskrit: 'ॐ अर्धनारीश्वराय शिवाय शक्त्यै च नमः ॥',
    transliteration: 'Om Ardhanārīśvarāya Śivāya Śaktyai ca Namaḥ',
    source: 'Śaiva–Śākta Āgamic Heritage',
    meaningHi: 'अर्धनारीश्वर स्वरूप में अभिन्न विराजमान परम शिव और पराशक्ति को नमन।',
    meaningEn: 'Bow to Ardhanārīśvara holding unchanging light and dynamic grace in one form.',
    context: 'Balances inner masculine steadiness and feminine warmth inside meditation.',
  },
  {
    id: 'sangam-hamsa-soham',
    name: 'Haṁsa · So’ham Prāṇa Sangam',
    sanskrit: 'सः (हं) शिवः — अहं (सः) शक्तिः ॥',
    transliteration: 'Saḥ (Haṁ) Śivaḥ — Ahaṁ (Saḥ) Śaktiḥ · Ajapā Gāyatrī',
    source: 'Vijñāna Bhairava & Bhāvanopaniṣad',
    meaningHi: 'प्रत्येक आती-जाती श्वास (हंसः / सोऽहम्) में शिव और शक्ति का अविराम नित्य संगम।',
    meaningEn: 'Every natural inhalation and exhalation breathes the silent dialogue of Śiva and Śakti.',
    context: 'Continuous effortless breath awareness shared by both Śaiva and Śākta yoga.',
  },
];
