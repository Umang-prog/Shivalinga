import { type MantraEntry, type ShaktiRealm, type ShaktiRealmId } from '../types/shiva';

export const SHAKTI_REALMS: ShaktiRealm[] = [
  {
    id: 'sri-vidya',
    title: 'Śrī Vidyā & Trika-Śākta',
    sanskrit: 'श्रीविद्या एवं कौल दर्शन',
    region: 'Kāñcī, Kāśmīra & Śṛṅgerī',
    era: 'Classical Āgamic Canon',
    accentHex: '#E6C27A',
    summaryEn:
      'Sacred geometry of the Śrī Cakra, Pañcadaśī contemplation, and non-dual recognition of Lalitā Tripurasundarī as Vimarśa-Śakti.',
    summaryHi:
      'श्रीचक्र की पवित्र ज्यामिति, पञ्चदशी उपासना और विमर्श-शक्ति रूपा ललिता त्रिपुरसुन्दरी का अद्वैत दर्शन।',
    coreTexts: ['Saundarya Laharī', 'Śrī Lalitā Sahasranāma', 'Kāmakalāvilāsa', 'Śrī Annapūrṇā Stotram', 'Śrī Lalitā Pañcaratnam'],
    keyConcepts: ['Śrī Cakra', 'Vimarśa', 'Kāmakalā', 'Bindu & Trikoṇa'],
  },
  {
    id: 'kali-kula',
    title: 'Kālī Kula & Krama',
    sanskrit: 'कालीकुल एवं क्रम संप्रदाय',
    region: 'Kāmarūpa, Bengal & Kashmir',
    era: 'Early–Medieval Tantric Era',
    accentHex: '#E0533C',
    summaryEn:
      'Non-dual worship of Ādyā Mahākālī as infinite sovereign Consciousness transcending and dissolving time (Kāla).',
    summaryHi:
      'काल को अपने भीतर समाहित करने वाली आद्या महाकाली की अद्वैत और निर्भय तंत्र उपासना।',
    coreTexts: ['Karpūrādi Stotram', 'Ādyā Stotram', 'Śrī Kālikāṣṭakam'],
    keyConcepts: ['Mahākālī', 'Dakṣiṇā Kālikā', 'Time Dissolution', 'Śava-Sādhana'],
  },
  {
    id: 'devi-puranas',
    title: 'Devī Purāṇic Tradition',
    sanskrit: 'देवी माहात्म्य एवं भागवत',
    region: 'Pan-Indian Śākta Canon',
    era: 'Classical Purāṇic Period',
    accentHex: '#DF7F4C',
    summaryEn:
      'The radiant Mahādevī epics revealing Parāśakti as awareness, compassion, sustenance, and liberating wisdom in every being.',
    summaryHi:
      'समस्त प्राणियों में चेतना, बुद्धि, क्षमा और शक्ति के रूप में विराजमान महादेवी के महापुराण।',
    coreTexts: ['Devī Māhātmyam (Saptaśatī)', 'Devī Gītā (Devī Bhāgavata)', 'Śrī Mahālakṣmī Aṣṭakam'],
    keyConcepts: ['Mahākālī-Mahālakṣmī-Mahāsarasvatī', 'Virāṭ Rūpa', 'Jagadambā'],
  },
  {
    id: 'shakta-upanishads',
    title: 'Śākta Upaniṣads',
    sanskrit: 'शाक्त उपनिषद् वाङ्मय',
    region: 'Vedic & Atharvavedic Canon',
    era: 'Upaniṣadic Era',
    accentHex: '#E6C27A',
    summaryEn:
      'Principal Upaniṣads identifying Tripurā, Bhāvanā, and Parā Devī directly with non-dual Ātman-Brahman.',
    summaryHi:
      'त्रिपुरा, भावना और परा देवी को साक्षात् अद्वैत ब्रह्म के रूप में प्रतिपादित करने वाले प्रमुख उपनिषद्।',
    coreTexts: ['Bahvṛcopaniṣad', 'Devī Atharvaśīrṣam', 'Bhāvanopaniṣad', 'Śrī Durgā Sūktam', 'Śrī Medhā Sūktam'],
    keyConcepts: ['Brahmātmaikya', 'Internal Śrī Cakra', 'Devī Svarūpa'],
  },
  {
    id: 'shakta-tantra',
    title: 'Śākta Tantras & Āgamas',
    sanskrit: 'शाक्त तंत्र एवं आगम',
    region: 'Himalayas, Assam & South India',
    era: '7th–14th Century CE',
    accentHex: '#D17A8E',
    summaryEn:
      'Foundational Tantric compendia systematizing the Kaula path, body-cosmos homology, initiation, and awareness ritual.',
    summaryHi:
      'कौल मार्ग, पिण्ड-ब्रह्माण्ड ऐक्य, दीक्षा और अंतर्यजन का प्रतिपादन करने वाले शाक्त तंत्र शास्त्र।',
    coreTexts: ['Kulārṇava Tantra', 'Vāmakeśvarīmatam'],
    keyConcepts: ['Antaryāga', 'Kaulācāra', 'Guru-Śiṣya', 'Kūṭa Mantra'],
  },
  {
    id: 'stotra-sadhana',
    title: 'Sūktas & Devī Stotras',
    sanskrit: 'वैदिक सूक्त एवं स्तोत्र रत्न',
    region: 'Pan-Indian Devotional Heritage',
    era: 'Vedic to Classical CE',
    accentHex: '#EA9064',
    summaryEn:
      'Sacred Vedic hymns to Vāk and Rātri alongside classical poetic prayers celebrating the Mother’s forgiving grace.',
    summaryHi:
      'वागाम्भृणी देवी सूक्त, रात्रि सूक्त तथा माता की अनंत करुणा का गुणगान करने वाले स्तोत्र।',
    coreTexts: [
      'Vāgāmbhṛṇīya Devī Sūktam',
      'Rātri Sūktam (RV 10.127)',
      'Mahiṣāsuramardinī Stotram',
      'Devyaparādha Kṣamāpana Stotram',
      'Śrī Bhavānī Aṣṭakam',
      'Śraddhā Sūktam (RV 10.151)',
    ],
    keyConcepts: ['Vāk-Śakti', 'Abheda Bhakti', 'Kṣamāpana', 'Sarvāntaryāmitā'],
  },
];

export const SHAKTI_MANTRAS: MantraEntry[] = [
  {
    id: 'shakti-navarna',
    name: 'Navārṇa Mahāmantra',
    sanskrit: 'ॐ ऐं ह्रीं क्लीं चामुण्डायै विच्चे ॥',
    transliteration: 'Om Aiṁ Hrīṁ Klīṁ Cāmuṇḍāyai Vicce',
    source: 'Devī Māhātmyam · Caṇḍī Tradition',
    meaningHi: 'महासरस्वती (ऐं), महालक्ष्मी (ह्रीं) और महाकाली (क्लीं) स्वरूपा जगदम्बा चामुण्डा को नमन।',
    meaningEn: 'Invocation uniting Mahāsarasvatī (Aiṁ), Mahālakṣmī (Hrīṁ), and Mahākālī (Klīṁ) in awakened awareness.',
    context: 'Primary nine-syllable contemplative mantra of the Devī Māhātmyam.',
  },
  {
    id: 'shakti-panchadashi',
    name: 'Śrī Vidyā Bālā / Hṛdaya',
    sanskrit: 'ॐ ऐं क्लीं सौः त्रिपुरसुन्दर्यै नमः ॥',
    transliteration: 'Om Aiṁ Klīṁ Sauḥ Tripurasundaryai Namaḥ',
    source: 'Vāmakeśvarīmatam · Śrī Vidyā',
    meaningHi: 'तीनों लोकों और तीनों अवस्थाओं (जाग्रत-स्वप्न-सुषुप्ति) से अतीत त्रिपुरसुन्दरी माँ को प्रणाम।',
    meaningEn: 'Contemplative salutation to Lalitā Tripurasundarī luminous across the three states of consciousness.',
    context: 'Preparatory Bālā Tripurasundarī dhyāna of the Śrī Vidyā tradition.',
  },
  {
    id: 'shakti-sarva-mangala',
    name: 'Sarva-Maṅgala Prārthanā',
    sanskrit: 'सर्वमङ्गलमाङ्गल्ये शिवे सर्वार्थसाधिके । शरण्ये त्र्यम्बके गौरि नारायणि नमोऽस्तु ते ॥',
    transliteration: 'Sarva-maṅgala-māṅgalye śive sarvārtha-sādhike | śaraṇye tryambake gauri nārāyaṇi namo’stu te',
    source: 'Devī Māhātmyam 11.10',
    meaningHi: 'समस्त मंगलों में परम मंगल, शिवस्वरूपा, सब अर्थों को सिद्ध करने वाली हे शरणदायिनी माँ गौरी, आपको नमन।',
    meaningEn: 'Auspiciousness within all auspicious things, auspicious Śivā who fulfills every worthy aim, three-eyed Mother—salutations to You.',
    context: 'Beloved universal invocation from the Nārāyaṇī Stuti of Chapter 11.',
  },
  {
    id: 'shakti-kali-dhyana',
    name: 'Ādyā Kālī Praṇāma',
    sanskrit: 'ॐ क्रीं कालिकायै नमः ॥',
    transliteration: 'Om Krīṁ Kālikāyai Namaḥ',
    source: 'Kālī Kula Tradition',
    meaningHi: 'काल और अज्ञान का समूल रूपान्तरण करने वाली आद्या महाकाली को नमस्कार।',
    meaningEn: 'Reverence to Ādyā Kālikā whose luminous power dissolves time-bound fear.',
    context: 'Seed sound (Kūṭa) contemplation of Kālī Kula.',
  },
  {
    id: 'shakti-devimahatmyam-5',
    name: 'Citi-Rūpā Vandanā',
    sanskrit: 'या देवी सर्वभूतेषु चेतनेत्यभिधीयते । नमस्तस्यै नमस्तस्यै नमस्तस्यै नमो नमः ॥',
    transliteration: 'Yā devī sarvabhūteṣu cetanety abhidhīyate | namas tasyai namas tasyai namas tasyai namo namaḥ',
    source: 'Devī Māhātmyam 5.17–19',
    meaningHi: 'जो देवी समस्त प्राणियों में "चेतना" के रूप में विराजती हैं, उन्हें बारंबार नमस्कार है।',
    meaningEn: 'To that Goddess who abides in all beings as living Consciousness—salutations again and again.',
    context: 'Aparājitā hymn recognizing conscious awareness itself as the Mother.',
  },
];

export const SHAKTI_CONCEPT_ARTICLES = [
  {
    id: 'vimarsha-shakti',
    title: 'Vimarśa & Parāśakti',
    sanskrit: 'विमर्श एवं पराशक्ति',
    domain: 'Śrī Vidyā Metaphysics',
    summaryEn: 'Awareness knowing itself—dynamic self-reflexive luminosity holding the mirror of creation.',
    summaryHi: 'स्वयं को जानने वाली चिति-शक्ति—जो बिना किसी बाह्य उपकरण के संपूर्ण विश्व को अपने में स्फुरित करती है।',
  },
  {
    id: 'sri-chakra-geometry',
    title: 'Śrī Cakra (Nava-Āvaraṇa)',
    sanskrit: 'श्रीचक्र नवरत्न रचना',
    domain: 'Sacred Mandalic Architecture',
    summaryEn: 'Four Śiva-triangles and five Śakti-triangles converging around the quiet luminous Bindu.',
    summaryHi: 'चार ऊर्ध्वमुखी शिव-त्रिकोण और पाँच अधोमुखी शक्ति-त्रिकोणों के संयोग से निर्मित ब्रह्माण्डीय श्रीचक्र।',
  },
  {
    id: 'panca-mahabhuta-devi',
    title: 'Devi in Every Living Faculty',
    sanskrit: 'सर्वभूतेषु मातृरूपम्',
    domain: 'Mārkaṇḍeya Purāṇa',
    summaryEn: 'Awareness, intelligence, stillness, compassion, hunger, strength, and peace honored as manifestations of the Goddess.',
    summaryHi: 'बुद्धि, चेतना, धृति, शांति, दया और स्मृति—दैनिक अनुभव की प्रत्येक वृत्ति देवी की ही अभिव्यक्ति है।',
  },
] as const;

export const SHAKTI_MYTH_REALMS_ORDER: readonly ShaktiRealmId[] = SHAKTI_REALMS.map((r) => r.id);
