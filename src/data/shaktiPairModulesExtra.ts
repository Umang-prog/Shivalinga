import { type GranthaPairModule } from '../types/shiva';

/**
 * Modular Grantha Pair #5: Taittirīya Āraṇyaka / Mahānārāyaṇa Upaniṣad Devī Hymns
 * (Śrī Durgā Sūktam + Śrī Medhā Sūktam).
 * Cleanly mounts 2 complete canonical Upaniṣadic-Vedic texts into Shakti Universe.
 */
export const SHAKTI_PAIR_TAITTIRIYA_SUKTAS: GranthaPairModule = [
  {
    id: 'durga-suktam',
    title: 'Śrī Durgā Sūktam',
    sanskritTitle: 'श्रीदुर्गासूक्तम् (तैत्तिरीयारण्यकम् १०.२)',
    hindiTitle: 'कृष्णयजुर्वेद · श्री दुर्गा सूक्तम् (महानारायण उपनिषद्)',
    category: 'Veda',
    tradition: 'Kṛṣṇa Yajurveda · Mahānārāyaṇa Upaniṣad',
    universe: 'shakti',
    primaryRealmId: 'shakta-upanishads',
    secondaryRealmIds: ['devi-puranas', 'stotra-sadhana'],
    sourceLanguage: 'Sanskrit',
    coverageStatus: 'Complete Text',
    fullTextStatus: 'Complete and Source Verified',
    documentedTotalExtent: '8/8 Mantras (TĀ 10.2.1–7 + Durgā Gāyatrī)',
    era: 'Vedic / Late Brāhmaṇa-Upaniṣad Canon',
    author: 'Kṛṣṇa Yajurveda · Taittirīya Śākhā',
    summary:
      'Celebrated Vedic-Upaniṣadic hymn from Taittirīya Āraṇyaka (Mahānārāyaṇa Upaniṣad), invoking Agni-Durgā—Radiant One shining with austere light—to ferry seekers safely across every perilous crossing.',
    summaryHi:
      'तैत्तिरीयारण्यक (महानारायण उपनिषद् १०.२) का प्रसिद्ध वैदिक-औपनिषद सूक्त, जिसमें तप से प्रकाशित अग्निवर्णा माँ दुर्गा से जीवन की समस्त दुर्गम बाधाओं से पार लगाने की प्रार्थना की गई है।',
    verses: [
      {
        id: 'dgs-1',
        number: 'Mantra 1',
        chapter: 'तैत्तिरीयारण्यकम् १०.२ (ऋग्वेद १.९९.१)',
        sourceCitation: 'Taittirīya Āraṇyaka 10.2.1 (Ṛgveda 1.99.1)',
        sanskrit:
          'जातवेदसे सुनवाम सोममरातीयतो निदहाति वेदः ।\nस नः पर्षदति दुर्गाणि विश्वा नावेव सिन्धुं दुरितात्यग्निः ॥१॥',
        transliteration:
          'Jātavedase sunavāma somam arātīyato nidahāti vedaḥ | sa naḥ parṣad ati durgāṇi viśvā nāveva sindhuṁ duritāty agniḥ',
        hindi:
          'हम सर्वज्ञ जातवेदा अग्नि (और उनकी चिन्मयी शक्ति) के लिए सोम-रस अर्पित करते हैं—वे हमारे द्वेषी व अज्ञान के संचय को भस्म करें। जैसे नौका नदी के पार उतारती है, वैसे ही अग्निदेव हमें समस्त दुर्गम संकटों और कष्टों से पार ले जाएँ।',
        english:
          'Unto Jātavedas, Knower of all beings, we press the pure Soma-offering; may He consume the stores of hostility. Like a steady boat bearing travelers across a rushing river, may the Sacred Fire carry us beyond every impassable trial and distress.',
        wordMeanings: [
          { term: 'जातवेदसे', transliteration: 'jātavedase', meaning: 'to the all-knowing Fire', meaningHi: 'सर्वज्ञ जातवेदा के लिए' },
          { term: 'नावेव सिन्धुम्', transliteration: 'nāveva sindhum', meaning: 'just as a boat crosses a river', meaningHi: 'जैसे नाव नदी को पार करती है' },
        ],
        commentaryHi: 'ऋग्वेद १.९९.१ का यह एकमात्र मंत्र आगे के दुर्गा-सूक्त की आध्यात्मिक आधारशिला बनता है।',
        commentaryEn: 'Originally Ṛgveda 1.99.1, this mantra seeds the entire Durgā Sūktam with the metaphor of crossing safely by boat.',
        practiceNote: 'Imagine today’s hardest obstacle as a river already bridged by quiet clarity.',
      },
      {
        id: 'dgs-2',
        number: 'Mantra 2',
        chapter: 'तैत्तिरीयारण्यकम् १०.२ (महानारायणोपनिषद्)',
        sourceCitation: 'Taittirīya Āraṇyaka 10.2.2',
        sanskrit:
          'तामग्निवर्णां तपसा ज्वलन्तीं वैरोचनीं कर्मफलेषु जुष्टाम् ।\nदुर्गां देवीं शरणमहं प्रपद्ये सुतरसि तरसे नमः ॥२॥',
        transliteration:
          'Tām agnivarṇāṁ tapasā jvalantīṁ vairocanīṁ karmaphaleṣu juṣṭām | durgāṁ devīṁ śaraṇam ahaṁ prapadye sutarasi tarase namaḥ',
        hindi:
          'अग्नि के समान दीप्तिमान वर्ण वाली, तप के तेज से प्रज्वलित, प्रकाशस्वरूपिणी (वैरोचनी) तथा कर्मफलों की अधिष्ठात्री उन माँ दुर्गा देवी की शरण में मैं जाता हूँ—हे सुगमता से पार उतारने वाली तरण-शक्ति! आपको नमन है।',
        english:
          'To Her who glows with the hue of Sacred Fire, blazing with luminous discipline, Daughter of Radiance, revered as the inner truth of all fruits of action—I take refuge in Goddess Durgā; salutations to the swift Power who carries safely across.',
        wordMeanings: [
          { term: 'तपसा ज्वलन्तीम्', transliteration: 'tapasā jvalantīm', meaning: 'radiant with inner spiritual heat/clarity', meaningHi: 'तप के तेज से दमकती हुई' },
          { term: 'सुतरसि तरसे नमः', transliteration: 'sutarasi tarase namaḥ', meaning: 'salutations to You who swiftly ferry across', meaningHi: 'पार लगाने वाली शक्ति को नमस्कार' },
        ],
        commentaryHi: 'यहाँ वैदिक ‘अग्नि’ साक्षात् ‘दुर्गा देवी’—कठिन से कठिन भवसागर पार कराने वाली शरण-शक्ति—के रूप में प्रकट होती हैं।',
        commentaryEn: 'Explicitly reveals the Vedic Fire as Goddess Durgā—the luminous power of refuge and inner crossing.',
        practiceNote: 'Dedicate the outcome of your efforts today to the Higher Order rather than anxious control.',
      },
      {
        id: 'dgs-3',
        number: 'Mantra 3',
        chapter: 'तैत्तिरीयारण्यकम् १०.२ (ऋग्वेद १.१८९.२)',
        sourceCitation: 'Taittirīya Āraṇyaka 10.2.3 (Ṛgveda 1.189.2)',
        sanskrit:
          'अग्ने त्वं पारया नव्यो अस्मान्त्स्वस्तिभिरति दुर्गाणि विश्वा ।\nपूश्च पृथ्वी बहुला न उर्वी भवा तोकाय तनयाय शंयोः ॥३॥',
        transliteration:
          'Agne tvaṁ pārayā navyo asmān svastibhir ati durgāṇi viśvā | pūś ca pṛthvī bahulā na urvī bhavā tokāya tanayāya śaṁyoḥ',
        hindi:
          'हे नित्य नवीन स्तुति-योग्य अग्ने! आप कल्याणमय उपायों से हमें समस्त दुर्गम बाधाओं से पार ले चलें। हमारे लिए आप विशाल, सुदृढ़ और विस्तृत रक्षा-दुर्ग बनें तथा हमारी संतान और भावी पीढ़ियों के लिए सुख-शान्ति-कल्याण स्वरूप हों।',
        english:
          'O ever-renewed Fire, bear us safely across all rugged obstacles through blessings of well-being. Be for us a broad, steadfast, enveloping citadel of protection, and grant peace and wholeness to our children and generations to come.',
        wordMeanings: [
          { term: 'पूश्च पृथ्वी', transliteration: 'pūś ca pṛthvī', meaning: 'vast fortress / protective refuge', meaningHi: 'विशाल व सुरक्षित दुर्ग' },
          { term: 'शंयोः', transliteration: 'śaṁyoḥ', meaning: 'peace and freedom from distress', meaningHi: 'शान्ति एवं कल्याण' },
        ],
        commentaryHi: 'वैदिक प्रार्थना केवल व्यक्तिगत मुक्ति नहीं, बल्कि समाज और आने वाली पीढ़ियों के कल्याण (शंयोः) का आवाहन करती है।',
        commentaryEn: 'Extends sanctuary beyond the solitary self to family, household, and future generations.',
        practiceNote: 'Wish real safety and peace today for children and elders alike.',
      },
      {
        id: 'dgs-4',
        number: 'Mantra 4',
        chapter: 'तैत्तिरीयारण्यकम् १०.२ (ऋग्वेद ५.४.९)',
        sourceCitation: 'Taittirīya Āraṇyaka 10.2.4 (Ṛgveda 5.4.9)',
        sanskrit:
          'विश्वानि नो दुर्गहा जातवेदः सिन्धुं न नावा दुरितातिपर्षि ।\nअग्ने अत्रिवन्मनसा गृणानोऽस्माकं बोध्यविता तनूनाम् ॥४॥',
        transliteration:
          'Viśvāni no durgahā jātavedaḥ sindhuṁ na nāvā duritātiparṣi | agne atri-van manasā gṛṇāno’smākaṁ bodhy avitā tanūnām',
        hindi:
          'हे जातवेदा अग्ने! जैसे नाव नदी पार कराती है, वैसे ही आप हमें समस्त दुर्गम संकटों और कुमार्गों से पार लगाएँ। महर्षि अत्रि के समान विशुद्ध मन से स्तुति किए जाने पर, हे प्रभु, आप हमारे शरीर और प्राणों के जागरूक रक्षक बनें।',
        english:
          'O Jātavedas, carry us past all treacherous chasms and missteps as a vessel crosses a stream. Praised in heartfelt stillness like sage Atri’s hymn, awake as the watchful guardian of our very life and bodies.',
        wordMeanings: [
          { term: 'अत्रिवन्मनसा', transliteration: 'atrivan manasā', meaning: 'with a focused, contemplative mind like Ṛṣi Atri', meaningHi: 'ऋषि अत्रि के समान एकाग्र मन से' },
          { term: 'अविता तनूनाम्', transliteration: 'avitā tanūnām', meaning: 'guardian of our living forms', meaningHi: 'हमारे शरीर व प्राणों के रक्षक' },
        ],
        commentaryHi: '‘अत्रिवन्मनसा’—बाहरी कर्मकाण्ड से भी बड़ा आन्तरिक हृदय का भाव और एकाग्र मन है।',
        commentaryEn: 'Highlights sincerity of mind (“with Atri’s inner focus”) over mechanical ritual.',
        practiceNote: 'Check in gently with your breath and posture as sacred vessels of awareness.',
      },
      {
        id: 'dgs-5',
        number: 'Mantra 5',
        chapter: 'तैत्तिरीयारण्यकम् १०.२',
        sourceCitation: 'Taittirīya Āraṇyaka 10.2.5',
        sanskrit:
          'पृतनाजितं सहमानमुग्रमग्निं हुवेम परमात्सधस्थात् ।\nस नः पर्षदति दुर्गाणि विश्वा क्षामद्देवो अति दुरितात्यग्निः ॥५॥',
        transliteration:
          'Pṛtanājitaṁ sahamānam ugram agniṁ huvema paramāt sadhasthāt | sa naḥ parṣad ati durgāṇi viśvā kṣāmad devo ati duritāty agniḥ',
        hindi:
          'समस्त शत्रु-सेनाओं को जीतने वाले, अपराजेय और तेजस्वी अग्निदेव का हम परम धाम से आवाहन करते हैं। वे प्रकाशमय देव (अग्नि-दुर्गा) हमारी दुर्बलताओं को क्षमा करते हुए हमें समस्त दुर्गम बाधाओं से पार लगाएँ।',
        english:
          'From the supreme seat of stillness we invoke the unconquered, mighty, radiant Fire-Power who overcomes every inner host of shadow. May that forgiving Lord bear us safely past all impenetrable trials.',
        wordMeanings: [
          { term: 'परमात्सधस्थात्', transliteration: 'paramāt sadhasthāt', meaning: 'from the highest shared abode', meaningHi: 'परम आध्यात्मिक धाम से' },
          { term: 'क्षामद्देवः', transliteration: 'kṣāmad devaḥ', meaning: 'forgiving and compassionate Deity', meaningHi: 'क्षमाशील देव' },
        ],
        commentaryHi: 'प्रबल शक्ति (उग्र) और करुणापूर्ण क्षमा (क्षामत्)—दोनों एक ही परमात्म-तेज में बसते हैं।',
        commentaryEn: 'Unites fearless strength with forgiving grace in a single luminous invocation.',
        practiceNote: 'Release harsh self-judgment; ask for quiet courage instead.',
      },
      {
        id: 'dgs-6',
        number: 'Mantra 6',
        chapter: 'तैत्तिरीयारण्यकम् १०.२ (ऋग्वेद ८.११.१०)',
        sourceCitation: 'Taittirīya Āraṇyaka 10.2.6 (Ṛgveda 8.11.10)',
        sanskrit:
          'प्रत्नोषि कमीड्यो अध्वरेषु सनाच्च होता नव्यश्च सत्सि ।\nस्वां चाग्ने तनुवं पिप्रयस्वास्मभ्यं च सौभगमायजस्व ॥६॥',
        transliteration:
          'Pratnoṣi kam īḍyo adhvareṣu sanāc ca hotā navyaś ca satsi | svāṁ cāgne tanuvaṁ piprayasvāsmabhyaṁ ca saubhagam āyajasva',
        hindi:
          'हे अग्ने! आप यज्ञों में अनादि काल से स्तुति के योग्य हैं और सनातन होते हुए भी नित्य नवीन होता-रूप में विराजमान हैं। आप अपने तेजस्वी स्वरूप को प्रसन्न करें और हमें सच्चा सौभाग्य व कल्याण प्रदान करें।',
        english:
          'From time immemorial You are praised in sacred offerings—ancient and yet forever newly present as the inner Invoker. Rejoice in Your own luminous nature, and bring genuine blessedness into our lives.',
        wordMeanings: [
          { term: 'सनाच्च नव्यश्च', transliteration: 'sanāc ca navyaś ca', meaning: 'both timelessly ancient and ever new', meaningHi: 'अनादि (पुरातन) तथा नित्य नवीन' },
          { term: 'सौभगम्', transliteration: 'saubhagam', meaning: 'auspicious grace and inner richness', meaningHi: 'पावन सौभाग्य व मङ्गल' },
        ],
        commentaryHi: '‘सनात् च नव्यः च’—सत्य की पहचान यही है कि वह सबसे प्राचीन होते हुए भी हर क्षण एकदम ताजा अनुभव होता है।',
        commentaryEn: 'Captures the paradox of eternal Truth: older than memory yet vividly fresh right now.',
        practiceNote: 'Look at something familiar today as if encountering it for the first time.',
      },
      {
        id: 'dgs-7',
        number: 'Mantra 7',
        chapter: 'तैत्तिरीयारण्यकम् १०.२',
        sourceCitation: 'Taittirīya Āraṇyaka 10.2.7',
        sanskrit:
          'गोभिर्जुष्टमयुजो निषिक्तं तवेन्द्र विष्णोरनुसञ्चरेम ।\nनाकस्य पृष्ठमभिसंवसानो वैष्णवीं लोक इह मादयन्ताम् ॥७॥',
        transliteration:
          'Gobhir juṣṭam ayujo niṣiktaṁ tavendra viṣṇor anusañcarema | nākasya pṛṣṭham abhisaṁvasāno vaiṣṇavīṁ loka iha mādayantām',
        hindi:
          'हे इन्द्र और सर्वव्यापक विष्णु-तेज! दिव्य किरणों और वाक्-ज्ञान से सेवित इस अनन्य योग-पथ का हम अनुसरण करें। उच्चतम आनंद-धाम का अनुभव करते हुए साधक यहीं इसी जीवन में पावन तृप्ति व ब्रह्म-आनन्द प्राप्त करें।',
        english:
          'Illuminated by radiant rays of wisdom and undivided clarity, may we walk in harmony with Your all-pervading Presence. Abiding at the summit of sorrowless light, may seekers rejoice in fullness even here in this life.',
        wordMeanings: [
          { term: 'गोभिर्जुष्टम्', transliteration: 'gobhir juṣṭam', meaning: 'graced by sacred light-rays / wisdom speech', meaningHi: 'दिव्य किरणों व ज्ञानवाणी से सेवित' },
          { term: 'इह मादयन्ताम्', transliteration: 'iha mādayantām', meaning: 'rejoice right here (in embodied life)', meaningHi: 'यहीं इसी लोक में आनन्दित हों' },
        ],
        commentaryHi: '‘इह मादयन्ताम्’—महानारायण उपनिषद् का दिव्य संदेश कि आनन्द कहीं मृत्यु के बाद नहीं, यहीं इसी जीवन में है।',
        commentaryEn: 'Affirms that liberated joy is tasted here and now (“iha”), not postponed to an unseen hereafter.',
        practiceNote: 'Seek one quiet drop of contentment in your actual present moment.',
      },
      {
        id: 'dgs-8',
        number: 'Mantra 8 (Durgā Gāyatrī)',
        chapter: 'तैत्तिरीयारण्यकम् १०.१ (दुर्गा गायत्री)',
        sourceCitation: 'Taittirīya Āraṇyaka 10.1.7 (Mahānārāyaṇa Upaniṣad)',
        sanskrit:
          'कात्यायनाय विद्महे कन्यकुमारी धीमहि ।\nतन्नो दुर्गिः प्रचोदयात् ॥८॥',
        transliteration:
          'Kātyāyanāya vidmahe kanyakumārī dhīmahi | tanno durgiḥ pracodayāt',
        hindi:
          'हम कात्यायनी महादेवी का ज्ञानपूर्वक चिन्तन करते हैं और विशुद्ध कन्याकुमारी-चेतना का ध्यान करते हैं—वे माँ दुर्गा हमारी बुद्धि को सत्य की ओर प्रेरित करें।',
        english:
          'We attune our knowing to Kātyāyanī; we meditate upon the ever-pure, unconquered Virgin Radiance; may Goddess Durgā illuminate and inspire our intellect.',
        wordMeanings: [
          { term: 'कात्यायनाय विद्महे', transliteration: 'kātyāyanāya vidmahe', meaning: 'may we realize Kātyāyanī', meaningHi: 'माँ कात्यायनी का सम्यक् बोध करें' },
          { term: 'प्रचोदयात्', transliteration: 'pracodayāt', meaning: 'may She inspire and awaken (understanding)', meaningHi: 'बुद्धि को सन्मार्ग पर प्रेरित करें' },
        ],
        commentaryHi: 'वैदिक परम्परा की प्राचीनतम देवी-गायत्री, जो कात्यायनी, कन्याकुमारी और दुर्गा को एक ही प्रज्ञा-ज्योति में जोड़ती है।',
        commentaryEn: 'One of the oldest Vedic Devī Gāyatrī mantras, uniting clarity, fearlessness, and inspired intelligence.',
        practiceNote: 'Repeat this three-line Gāyatrī silently three times before beginning important study or work.',
      },
    ],
  },
  {
    id: 'medha-suktam',
    title: 'Śrī Medhā Sūktam',
    sanskritTitle: 'श्रीमेधासूक्तम् (तैत्तिरीयारण्यकम् १०.४०–४२)',
    hindiTitle: 'कृष्णयजुर्वेद · श्री मेधा सूक्तम् (महानारायण उपनिषद्)',
    category: 'Veda',
    tradition: 'Kṛṣṇa Yajurveda · Mahānārāyaṇa Upaniṣad',
    universe: 'shakti',
    primaryRealmId: 'shakta-upanishads',
    secondaryRealmIds: ['stotra-sadhana'],
    sourceLanguage: 'Sanskrit',
    coverageStatus: 'Complete Text',
    fullTextStatus: 'Complete and Source Verified',
    documentedTotalExtent: '6/6 Mantras (TĀ 10.40–42 Complete Hymn to Medhā Devī)',
    era: 'Vedic / Upaniṣadic Canon',
    author: 'Kṛṣṇa Yajurveda · Taittirīya Śākhā',
    summary:
      'Luminous Upaniṣadic-Vedic hymn honoring Medhā Devī—the divine Goddess of retentive intelligence, creative insight, and clear speech—invoking Her radiant presence into mind, senses, and life.',
    summaryHi:
      'तैत्तिरीयारण्यक (महानारायण उपनिषद् १०.४०–४२) का दिव्य ज्ञान-सूक्त, जो धारणाशक्ति, विवेक और ऋषि-प्रज्ञा की अधिष्ठात्री माँ मेधा देवी का आवाहन करता है।',
    verses: [
      {
        id: 'med-1',
        number: 'Mantra 1',
        chapter: 'तैत्तिरीयारण्यकम् १०.४०',
        sourceCitation: 'Taittirīya Āraṇyaka 10.40.1',
        sanskrit:
          'मेधा देवी जुषमाणा न आगाद्विश्वाची भद्रा सुमनस्यमाना ।\nत्वया जुष्टा नुदमाना दुरुक्तान् बृहद्वदेम विदथे सुवीराः ॥१॥',
        transliteration:
          'Medhā devī juṣamāṇā na āgād viśvācī bhadrā sumanasyamānā | tvayā juṣṭā nudamānā duruktān bṛhad vadema vidathe suvīrāḥ',
        hindi:
          'सर्वव्यापिनी, मङ्गलमयी और प्रसन्न मन वाली माँ मेधा देवी कृपापूर्वक हमारे पास पधारें। हे देवी! आपकी कृपा से अनुगृहीत होकर तथा कटु व असत्य वचनों का त्याग करते हुए, हम ज्ञानी सभा में निर्भयतापूर्वक महान सत्य का उच्चारण करें।',
        english:
          'May Goddess Medhā—all-pervading, auspicious, gracious of heart—draw near to us joyfully. Favored by You and casting off harsh or misleading speech, may we, strong in quiet courage, speak luminous truth in the gathering of wisdom.',
        wordMeanings: [
          { term: 'विश्वाची', transliteration: 'viśvācī', meaning: 'all-pervading / flowing everywhere', meaningHi: 'सर्वत्र व्याप्त होने वाली' },
          { term: 'बृहद्वदेम', transliteration: 'bṛhad vadema', meaning: 'may we speak lofty, expansive truth', meaningHi: 'महान व सत्य वाणी बोलें' },
        ],
        commentaryHi: 'मेधा केवल परीक्षा की स्मृति नहीं, बल्कि प्रसन्न मन से निकली सत्य, मधुर और निर्भय वाणी है।',
        commentaryEn: 'Defines intelligence (Medhā) not merely as data recall, but joyful discernment and truthful speech.',
        practiceNote: 'Pause before speaking in a discussion today; choose words that clarify rather than wound.',
      },
      {
        id: 'med-2',
        number: 'Mantra 2',
        chapter: 'तैत्तिरीयारण्यकम् १०.४०',
        sourceCitation: 'Taittirīya Āraṇyaka 10.40.2',
        sanskrit:
          'त्वया जुष्ट ऋषिर्भवति देवि त्वया ब्रह्मागतश्रीरुत त्वया ।\nत्वया जुष्टश्चित्रं विन्दते वसु सा नो जुषस्व द्रविणो न मेधे ॥२॥',
        transliteration:
          'Tvayā juṣṭa ṛṣir bhavati devi tvayā brahmāgataśrīr uta tvayā | tvayā juṣṭaś citraṁ vindate vasu sā no juṣasva draviṇo na medhe',
        hindi:
          'हे देवी! आपकी कृपा से ही साधक ऋषि (मन्त्रद्रष्टा) बनता है, आपकी कृपा से ही ब्रह्मज्ञानी दिव्य श्री से युक्त होता है और अनेकविध श्रेष्ठ ज्ञान-धन प्राप्त करता है। हे ज्ञान-निधि माँ मेधे! आप हम पर प्रसन्न हों।',
        english:
          'Graced by You, O Goddess, one awakens as a Seer (Ṛṣi); through You the knower of Brahman shines with inner splendor; blessed by You one discovers wondrous treasures of insight. O bountiful Medhā, delight in our offering.',
        wordMeanings: [
          { term: 'ऋषिर्भवति', transliteration: 'ṛṣir bhavati', meaning: 'becomes a seer of truth', meaningHi: 'सत्य का दृष्टा ऋषि बनता है' },
          { term: 'चित्रं वसु', transliteration: 'citraṁ vasu', meaning: 'wondrous spiritual & intellectual treasure', meaningHi: 'अद्भुत ज्ञान-संपदा' },
        ],
        commentaryHi: 'ऋषित्व किसी जन्म का एकाधिकार नहीं—विशुद्ध मेधा के उदय से प्रत्येक साधक सत्य का द्रष्टा बन सकता है।',
        commentaryEn: 'Declares seerhood (“ṛṣi”) accessible to anyone touched by awakened Medhā.',
        practiceNote: 'Honor moments of sudden clarity as gifts to be cultivated through humility.',
      },
      {
        id: 'med-3',
        number: 'Mantra 3',
        chapter: 'तैत्तिरीयारण्यकम् १०.४१',
        sourceCitation: 'Taittirīya Āraṇyaka 10.41.1',
        sanskrit:
          'मेधां म इन्द्रो ददातु मेधां देवी सरस्वती ।\nमेधां मे अश्विना उभावाधत्तां पुष्करस्रजा ॥३॥',
        transliteration:
          'Medhāṁ ma indro dadātu medhāṁ devī sarasvatī | medhāṁ me aśvinā ubhāv ādhattāṁ puṣkarasrajā',
        hindi:
          'इन्द्रदेव (मन और इन्द्रियों के स्वामी) मुझे मेधा प्रदान करें, ज्ञानमयी देवी सरस्वती मुझे मेधा दें, तथा नील कमलों की माला धारण करने वाले दोनों अश्विनीकुमार (प्राण-वैद्य) मेरे भीतर दिव्य मेधा की स्थापना करें।',
        english:
          'May Indra (Lord of radiant senses) bestow Medhā upon me; may Goddess Sarasvatī grant me luminous wisdom; and may both Aśvin healers, garlanded with blue lotuses, establish clear intelligence within me.',
        wordMeanings: [
          { term: 'पुष्करस्रजा', transliteration: 'puṣkarasrajā', meaning: 'garlanded with blue lotuses', meaningHi: 'कमलों की माला से सुशोभित' },
          { term: 'आधत्ताम्', transliteration: 'ādhattām', meaning: 'may the two establish firmly', meaningHi: 'सुदृढ़ स्थापित करें' },
        ],
        commentaryHi: 'संकल्प-शक्ति (इन्द्र), वाक्-ज्ञान (सरस्वती) और प्राण-स्वास्थ्य (अश्विनीकुमार)—इन तीनों के संयोग से बुद्धि खिलती है।',
        commentaryEn: 'Integrates willpower (Indra), learning (Sarasvatī), and holistic vitality (Aśvins) as pillars of clear thought.',
        practiceNote: 'Remember that rest and fresh breath nourish clear thinking as much as study does.',
      },
      {
        id: 'med-4',
        number: 'Mantra 4',
        chapter: 'तैत्तिरीयारण्यकम् १०.४१',
        sourceCitation: 'Taittirīya Āraṇyaka 10.41.2',
        sanskrit:
          'अप्सरासु च या मेधा गन्धर्वेषु च यन्मनः ।\nदैवी मेधा सरस्वती सा मां मेधा सुरभिर्जुषतां स्वाहा ॥४॥',
        transliteration:
          'Apsarāsu ca yā medhā gandharveṣu ca yan manaḥ | daivī medhā sarasvatī sā māṁ medhā surabhir juṣatāṁ svāhā',
        hindi:
          'अप्सराओं में जो कला-सौन्दर्यमयी मेधा है और गन्धर्वों में जो संगीत-रसमय मन है—वही दिव्य, सुवासित मेधा सरस्वती मुझ पर प्रसन्न हों, इस भाव से मैं स्वयं को समर्पित (स्वाहा) करता हूँ।',
        english:
          'That grace of artistry shining among the celestial Apsaras, and that musical sensitivity dwelling in the Gandharvas—may that radiant, fragrant divine Medhā-Sarasvatī delight in me! Svāhā.',
        wordMeanings: [
          { term: 'सुरभिः', transliteration: 'surabhiḥ', meaning: 'fragrant, refining, auspicious', meaningHi: 'सुगन्धित एवं पावन करने वाली' },
          { term: 'दैवी मेधा सरस्वती', transliteration: 'daivī medhā sarasvatī', meaning: 'divine Sarasvatī as aesthetic & contemplative intelligence', meaningHi: 'दिव्य मेधारूपिणी सरस्वती' },
        ],
        commentaryHi: 'अद्भुत उपनिषद्-दृष्टि: मेधा केवल शुष्क तर्क नहीं, अपितु कला, सौन्दर्य और संगीत की रसमयी प्रज्ञा भी है।',
        commentaryEn: 'A rare holistic verse uniting logical intellect with poetry, beauty, music, and harmony.',
        practiceNote: 'Appreciate beauty in music, art, or nature today as an expression of Sarasvatī.',
      },
      {
        id: 'med-5',
        number: 'Mantra 5',
        chapter: 'तैत्तिरीयारण्यकम् १०.४१',
        sourceCitation: 'Taittirīya Āraṇyaka 10.41.3',
        sanskrit:
          'आ मां मेधा सुरभिर्विश्वरूपा हिरण्यवर्णा जगती जगम्या ।\nऊर्जस्वती पयसा पिन्वमाना सा मां मेधा सुप्रतीका जुषन्ताम् ॥५॥',
        transliteration:
          'Ā māṁ medhā surabhir viśvarūpā hiraṇyavarṇā jagatī jagamyā | ūrjasvatī payasā pinvamānā sā māṁ medhā supratīkā juṣantām',
        hindi:
          'सुगन्धित, विश्वरूपा, स्वर्ण-समान दीप्तिमान, जगत के सब जीवों तक सहज गमन करने वाली, ओजस्विनी, जीवन-रस से परिपूर्ण और सुन्दर स्वरूप वाली माँ मेधा सर्वत्र से मेरे भीतर पधारें और प्रसन्न हों।',
        english:
          'May fragrant, all-formed, golden-hued Medhā—moving swiftly across the living world, overflowing with vitality and nourishing sap, gracious in countenance—enter my awareness and bless me.',
        wordMeanings: [
          { term: 'हिरण्यवर्णा', transliteration: 'hiraṇyavarṇā', meaning: 'golden-radiant, luminous', meaningHi: 'स्वर्ण के समान तेजोमयी' },
          { term: 'ऊर्जस्वती', transliteration: 'ūrjasvatī', meaning: 'brimming with creative vitality', meaningHi: 'ऊर्जा व ओज से भरी हुई' },
        ],
        commentaryHi: 'यहाँ बुद्धि को जड़ विचार नहीं बल्कि स्वर्ण-सी जीवन्त और पोषक मातृ-ऊर्जा के रूप में देखा गया है।',
        commentaryEn: 'Envisions intelligence as warm, golden, life-nourishing Mother energy rather than cold abstraction.',
        practiceNote: 'Approach learning with curiosity and warmth rather than dry strain.',
      },
      {
        id: 'med-6',
        number: 'Mantra 6',
        chapter: 'तैत्तिरीयारण्यकम् १०.४२',
        sourceCitation: 'Taittirīya Āraṇyaka 10.42.1',
        sanskrit:
          'मयि मेधां मयि प्रजां मय्यग्निस्तेजो दधातु\nमयि मेधां मयि प्रजां मयीन्द्र इन्द्रियं दधातु\nमयि मेधां मयि प्रजां मयि सूर्यो भ्राजो दधातु ॥६॥',
        transliteration:
          'Mayi medhāṁ mayi prajāṁ mayy agnis tejo dadhātu | mayi medhāṁ mayi prajāṁ mayīndra indriyaṁ dadhātu | mayi medhāṁ mayi prajāṁ mayi sūryo bhrājo dadhātu',
        hindi:
          'मुझमें मेधा और सृजन-सामर्थ्य (प्रजा) हो—अग्निदेव मुझमें तेज धारण कराएँ; मुझमें मेधा और सृजन-शक्ति हो—इन्द्रदेव मेरी इन्द्रियों को शक्ति दें; मुझमें मेधा और सृजन-शक्ति हो—सूर्यदेव मुझमें ज्ञान का भ्राजमान प्रकाश स्थापित करें।',
        english:
          'May Sacred Fire instill bright ardor along with wisdom and creative flourishing within me; may Indra instill steady vigor in my senses along with wisdom; may the Sun instill luminous clarity along with wisdom within me.',
        wordMeanings: [
          { term: 'भ्राजः', transliteration: 'bhrājaḥ', meaning: 'radiant brilliance / clarity', meaningHi: 'उज्ज्वल कान्ति व प्रकाश' },
          { term: 'प्रजाम्', transliteration: 'prajām', meaning: 'creative progeny / constructive legacy', meaningHi: 'सृजन एवं सन्ति-परम्परा' },
        ],
        commentaryHi: 'मेधा, तेज, इन्द्रिय-संयम और सूर्य-सी प्रखर स्पष्टता—समृद्ध एवं जागृत जीवन की चार त्रयी प्रार्थनाएँ।',
        commentaryEn: 'Closes the hymn with a tripartite alignment of inner fire (Tejas), sensory vigor (Indriya), and solar clarity (Bhrāja).',
        practiceNote: 'Step outside briefly into morning daylight while reflecting on inner clarity.',
      },
    ],
  },
];

/**
 * Modular Grantha Pair #6: Padma Purāṇa Mahālakṣmī Stotra & Ṛgvedic Śraddhā Sūktam
 * (Śrī Mahālakṣmī Aṣṭakam + Śraddhā Sūktam RV 10.151).
 * Expands Devī Purāṇic & Vedic Devī hymns with complete, source-verified texts.
 */
export const SHAKTI_PAIR_LAKSHMI_SHRADDHA: GranthaPairModule = [
  {
    id: 'mahalakshmi-ashtakam',
    title: 'Śrī Mahālakṣmī Aṣṭakam',
    sanskritTitle: 'श्रीमहालक्ष्म्यष्टकम् (नमस्तेऽस्तु महामाये)',
    hindiTitle: 'पद्मपुराणान्तर्गत · श्री महालक्ष्म्यष्टकम्',
    category: 'Purana',
    tradition: 'Padma Purāṇa · Śākta-Vaiṣṇava Stotra',
    universe: 'shakti',
    primaryRealmId: 'devi-puranas',
    secondaryRealmIds: ['stotra-sadhana', 'sri-vidya'],
    sourceLanguage: 'Sanskrit',
    coverageStatus: 'Complete Text',
    fullTextStatus: 'Complete and Source Verified',
    documentedTotalExtent: '11/11 Stanzas (8 Aṣṭakam + 3 Phalaśruti from Padma Purāṇa)',
    era: 'Classical Purāṇic Corpus',
    author: 'Indra-kṛta · Padma Purāṇa Tradition',
    summary:
      'Complete eleven-stanza Purāṇic hymn honoring Mahālakṣmī not merely as fortune, but as Mahāmāyā, Ādyā Śakti, Siddhi-Buddhi-pradā, and Parabrahma-svarūpiṇī—Mother of both worldly abundance and liberation.',
    summaryHi:
      'पद्मपुराण के अंतर्गत देवराज इन्द्र द्वारा गाया गया ११ श्लोकों का पूर्ण महालक्ष्म्यष्टक—जो माँ महालक्ष्मी की स्तुति महामाया, आद्यशक्ति, सिद्धि-बुद्धि-प्रदायिनी तथा परब्रह्म-स्वरूपिणी के रूप में करता है।',
    verses: [
      {
        id: 'mla-1',
        number: 'Śloka 1',
        chapter: 'श्रीमहालक्ष्म्यष्टकम् (पद्मपुराणम्)',
        sourceCitation: 'Padma Purāṇa · Śrī Mahālakṣmī Aṣṭakam, Verse 1',
        sanskrit:
          'नमस्तेऽस्तु महामाये श्रीपीठे सुरपूजिते ।\nशङ्खचक्रगदाहस्ते महालक्ष्मि नमोऽस्तु ते ॥१॥',
        transliteration:
          'Namaste’stu mahāmāye śrīpīṭhe surapūjite | śaṅkhacakragadāhaste mahālakṣmi namo’stu te',
        hindi:
          'हे श्रीपीठ पर विराजमान, देवताओं द्वारा पूजित महामाया! अपने हाथों में शङ्ख, चक्र और गदा धारण करने वाली हे माँ महालक्ष्मी, आपको मेरा बारंबार नमस्कार है।',
        english:
          'Salutations to You, O Mahāmāyā, dwelling in the sacred Śrī-Pīṭha and adored by the gods; O Mahālakṣmī holding conch, discus, and mace, salutations unto You.',
        wordMeanings: [
          { term: 'महामाये', transliteration: 'mahāmāye', meaning: 'O Great Sovereign of Cosmic Creative Power', meaningHi: 'हे महामाया स्वरूपा' },
          { term: 'श्रीपीठे', transliteration: 'śrīpīṭhe', meaning: 'enthroned in the sacred seat of Śrī', meaningHi: 'पावन श्रीपीठ में विराजमान' },
        ],
        commentaryHi: 'पहले ही श्लोक में लक्ष्मी को ‘महामाया’ कहकर शाक्त देवी-माहात्म्य के साथ अद्वैत एकता दिखाई गई है।',
        commentaryEn: 'Immediately hails Mahālakṣmī as Mahāmāyā—linking wealth and auspiciousness directly to Parāśakti.',
        practiceNote: 'Begin work today with gratitude, seeing right livelihood itself as sacred.',
      },
      {
        id: 'mla-2',
        number: 'Śloka 2',
        chapter: 'श्रीमहालक्ष्म्यष्टकम् (पद्मपुराणम्)',
        sourceCitation: 'Padma Purāṇa · Śrī Mahālakṣmī Aṣṭakam, Verse 2',
        sanskrit:
          'नमस्ते गरुडारूढे कोलासुरभयङ्करि ।\nसर्वपापहरे देवि महालक्ष्मि नमोऽस्तु ते ॥२॥',
        transliteration:
          'Namaste garuḍārūḍhe kolāsurabhayaṅkari | sarvapāpahare devi mahālakṣmi namo’stu te',
        hindi:
          'गरुड़ पर आरूढ़, कोलासुर को भय देने वाली तथा भक्तों के समस्त पापों व तापों को हरने वाली हे देवी महालक्ष्मी, आपको नमस्कार है।',
        english:
          'Salutations to You who ride upon Garuḍa, awe-inspiring to arrogance (Kolāsura), and remover of all stains and sorrows—O Goddess Mahālakṣmī, salutations unto You.',
        wordMeanings: [
          { term: 'गरुडारूढे', transliteration: 'garuḍārūḍhe', meaning: 'mounted upon Garuḍa (symbol of Veda-wings)', meaningHi: 'गरुड़ पर आरूढ़' },
          { term: 'सर्वपापहरे', transliteration: 'sarvapāpahare', meaning: 'dispeller of all inner faults', meaningHi: 'समस्त पापों को हरने वाली' },
        ],
        commentaryHi: 'करुणा के साथ अन्याय के विरुद्ध निर्भय संहार-शक्ति भी देवी में निहित है।',
        commentaryEn: 'Combines swift protective speed (Garuḍa) with purification of inner and outer disorder.',
        practiceNote: 'Stand firm against unfairness while keeping your own motive clean.',
      },
      {
        id: 'mla-3',
        number: 'Śloka 3',
        chapter: 'श्रीमहालक्ष्म्यष्टकम् (पद्मपुराणम्)',
        sourceCitation: 'Padma Purāṇa · Śrī Mahālakṣmī Aṣṭakam, Verse 3',
        sanskrit:
          'सर्वज्ञे सर्ववरदे सर्वदुष्टभयङ्करि ।\nसर्वदुःखहरे देवि महालक्ष्मि नमोऽस्तु ते ॥३॥',
        transliteration:
          'Sarvajñe sarvavarade sarvaduṣṭabhayaṅkari | sarvaduḥkhahare devi mahālakṣmi namo’stu te',
        hindi:
          'हे सर्वज्ञा, सबको वर देने वाली, दुष्ट प्रवृत्तियों का नाश करने वाली और समस्त दुःखों को हर लेने वाली देवी महालक्ष्मी! आपको मेरा नमन है।',
        english:
          'O All-knowing One, bestower of every noble blessing, terror to malice and remover of every sorrow—O Goddess Mahālakṣmī, salutations unto You.',
        wordMeanings: [
          { term: 'सर्वज्ञे', transliteration: 'sarvajñe', meaning: 'All-knowing Wisdom', meaningHi: 'सब कुछ जानने वाली' },
          { term: 'सर्वदुःखहरे', transliteration: 'sarvaduḥkhahare', meaning: 'healer of all grief and pain', meaningHi: 'समस्त दुःखों को हरने वाली' },
        ],
        commentaryHi: 'लक्ष्मी केवल धन नहीं—वे सर्वज्ञा (समग्र ज्ञान) और सर्वदुःख-हारिणी करुणा हैं।',
        commentaryEn: 'Honors Lakṣmī as Sarvajñā (Omniscient Wisdom) first, before material blessing.',
        practiceNote: 'Offer quiet comfort to anyone carrying silent grief around you.',
      },
      {
        id: 'mla-4',
        number: 'Śloka 4',
        chapter: 'श्रीमहालक्ष्म्यष्टकम् (पद्मपुराणम्)',
        sourceCitation: 'Padma Purāṇa · Śrī Mahālakṣmī Aṣṭakam, Verse 4',
        sanskrit:
          'सिद्धिबुद्धिप्रदे देवि भुक्तिमुक्तिप्रदायिनि ।\nमन्त्रमूर्ते सदा देवि महालक्ष्मि नमोऽस्तु ते ॥४॥',
        transliteration:
          'Siddhibuddhiprade devi bhuktimuktipradāyini | mantramūrte sadā devi mahālakṣmi namo’stu te',
        hindi:
          'सिद्धि और सद्बुद्धि प्रदान करने वाली, इहलोक में सुखी जीवन (भुक्ति) तथा अन्ततः मुक्ति भी देने वाली, सदा मन्त्रमयी स्वरूप वाली हे देवी महालक्ष्मी! आपको नमस्कार है।',
        english:
          'Bestower of attainment (Siddhi) and clear discernment (Buddhi), giver of both joyful flourishing in life (Bhukti) and supreme liberation (Mukti), forever embodied in sacred Mantra—O Mahālakṣmī, salutations unto You.',
        wordMeanings: [
          { term: 'भुक्तिमुक्तिप्रदायिनि', transliteration: 'bhuktimuktipradāyini', meaning: 'granting both earthly grace and spiritual freedom', meaningHi: 'भुक्ति (भोग-सुख) और मुक्ति दोनों देने वाली' },
          { term: 'मन्त्रमूर्ते', transliteration: 'mantramūrte', meaning: 'whose living form is sacred Mantra', meaningHi: 'मन्त्रमयी स्वरूप वाली' },
        ],
        commentaryHi: '‘भुक्तिमुक्तिप्रदायिनि’—शाक्त दर्शन का स्वर्णिम सूत्र, जहाँ संसार का सुख और मोक्ष दोनों परस्पर विरोधी नहीं हैं।',
        commentaryEn: 'Signature Śākta synthesis: inner awakening need not despise harmonious life in the world.',
        practiceNote: 'Ask for clarity (Buddhi) whenever seeking success (Siddhi).',
      },
      {
        id: 'mla-5',
        number: 'Śloka 5',
        chapter: 'श्रीमहालक्ष्म्यष्टकम् (पद्मपुराणम्)',
        sourceCitation: 'Padma Purāṇa · Śrī Mahālakṣmī Aṣṭakam, Verse 5',
        sanskrit:
          'आद्यन्तरहिते देवि आद्यशक्ति महेश्वरि ।\nयोगजे योगसम्भूते महालक्ष्मि नमोऽस्तु ते ॥५॥',
        transliteration:
          'Ādyantarahite devi ādyaśakti maheśvari | yogaje yogasambhūte mahālakṣmi namo’stu te',
        hindi:
          'हे आदि और अन्त से रहित देवी! हे आद्यशक्ति महेश्वरी! योग से प्रकट होने वाली और योग-चेतना में विराजमान हे माँ महालक्ष्मी, आपको प्रणाम है।',
        english:
          'O Goddess without beginning or end, Primal Power, Supreme Sovereign Maheśvarī, born of cosmic union and shining through Yoga—O Mahālakṣmī, salutations unto You.',
        wordMeanings: [
          { term: 'आद्यन्तरहिते', transliteration: 'ādyantarahite', meaning: 'timeless, free of start or finish', meaningHi: 'आदि और अंत से रहित' },
          { term: 'योगसम्भूते', transliteration: 'yogasambhūte', meaning: 'born/realized in meditative union', meaningHi: 'योग से प्रकट होने वाली' },
        ],
        commentaryHi: '‘योगजे योगसम्भूते’—बाहरी वैभव तभी टिकता है जब भीतर योग और सन्तुलन हो।',
        commentaryEn: 'Connects outer abundance directly to timeless Ādyā Śakti and inner Yogic poise.',
        practiceNote: 'Bring a few breaths of yogic stillness between busy tasks today.',
      },
      {
        id: 'mla-6',
        number: 'Śloka 6',
        chapter: 'श्रीमहालक्ष्म्यष्टकम् (पद्मपुराणम्)',
        sourceCitation: 'Padma Purāṇa · Śrī Mahālakṣmī Aṣṭakam, Verse 6',
        sanskrit:
          'स्थूलसूक्ष्ममहारौद्रे महाशक्ति महोदरे ।\nमहापापहरे देवि महालक्ष्मि नमोऽस्तु ते ॥६॥',
        transliteration:
          'Sthūlasūkṣmamahāraudre mahāśakti mahodare | mahāpāpahare devi mahālakṣmi namo’stu te',
        hindi:
          'स्थूल, सूक्ष्म और कारण रूप से व्याप्त, अधर्म के प्रति महारौद्र, अनन्त महाशक्ति से युक्त, विशाल ब्रह्माण्ड को अपने उदर में धारण करने वाली और महापापों को नष्ट करने वाली हे महालक्ष्मी! आपको नमन है।',
        english:
          'Pervading gross and subtle realms alike, awe-inspiring against delusion, infinite Power holding the cosmos within Your vast womb, absolver of even deepest shadows—O Mahālakṣmī, salutations unto You.',
        wordMeanings: [
          { term: 'स्थूलसूक्ष्म', transliteration: 'sthūlasūkṣma', meaning: 'pervading both tangible matter and subtle mind', meaningHi: 'स्थूल और सूक्ष्म दोनों लोकों में व्याप्त' },
          { term: 'महोदरे', transliteration: 'mahodare', meaning: 'holding all worlds within Her boundless womb', meaningHi: 'सम्पूर्ण विश्व को धारण करने वाली' },
        ],
        commentaryHi: 'लक्ष्मी के भीतर ही महाकाली (रौद्र) और महासरस्वती (सूक्ष्म) दोनों की महाशक्तियाँ समाहित हैं।',
        commentaryEn: 'Reveals that Lakṣmī embraces both subtle transcendence and cosmic vastness.',
        practiceNote: 'Let petty irritations dissolve in awareness of how vast this universe really is.',
      },
      {
        id: 'mla-7',
        number: 'Śloka 7',
        chapter: 'श्रीमहालक्ष्म्यष्टकम् (पद्मपुराणम्)',
        sourceCitation: 'Padma Purāṇa · Śrī Mahālakṣmī Aṣṭakam, Verse 7',
        sanskrit:
          'पद्मासनस्थिते देवि परब्रह्मस्वरूपिणि ।\nपरमेशि जगन्मातर्महालक्ष्मि नमोऽस्तु ते ॥७॥',
        transliteration:
          'Padmāsanasthite devi parabrahmasvarūpiṇi | parameśi jaganmātar mahālakṣmi namo’stu te',
        hindi:
          'कमल के आसन पर विराजमान, साक्षात् परब्रह्म की स्वरूपिणी, सर्वेश्वर-शक्त्यात्मिका और सम्पूर्ण जगत की जननी हे माँ महालक्ष्मी! आपको मेरा नमस्कार है।',
        english:
          'Seated serenely upon the lotus, very essence of the Supreme Absolute (Parabrahman), Supreme Sovereign and Universal Mother—O Mahālakṣmī, salutations unto You.',
        wordMeanings: [
          { term: 'पद्मासनस्थिते', transliteration: 'padmāsanasthite', meaning: 'poised gracefully on the lotus', meaningHi: 'कमल पर विराजमान' },
          { term: 'परब्रह्मस्वरूपिणि', transliteration: 'parabrahmasvarūpiṇi', meaning: 'whose very nature is Parabrahman', meaningHi: 'साक्षात् परब्रह्म स्वरूपा' },
        ],
        commentaryHi: 'अष्टक का दार्शनिक शिखर—‘परब्रह्मस्वरूपिणि जगन्मातः’—जहाँ निर्गुण ब्रह्म और करुण जगन्माता अभिन्न हैं।',
        commentaryEn: 'Philosophical zenith: equates the lotus-seated Goddess directly with non-dual Parabrahman.',
        practiceNote: 'Just as a lotus rises clean above muddy water, act in the world without clinging.',
      },
      {
        id: 'mla-8',
        number: 'Śloka 8',
        chapter: 'श्रीमहालक्ष्म्यष्टकम् (पद्मपुराणम्)',
        sourceCitation: 'Padma Purāṇa · Śrī Mahālakṣmī Aṣṭakam, Verse 8',
        sanskrit:
          'श्वेताम्बरधरे देवि नानालङ्कारभूषिते ।\nजगत्स्थिते जगन्मातर्महालक्ष्मि नमोऽस्तु ते ॥८॥',
        transliteration:
          'Śvetāmbaradhare devi nānālaṅkārabhūṣite | jagatsthite jaganmātar mahālakṣmi namo’stu te',
        hindi:
          'शुभ्र वस्त्र धारण करने वाली (सत्त्वगुणमयी), विविध दिव्य अलङ्कारों से सुशोभित, सम्पूर्ण जगत में सर्वत्र व्याप्त हे जगज्जननी महालक्ष्मी! आपको नमस्कार है।',
        english:
          'Arrayed in spotless white robes of purity and adorned with varied beauty, abiding within every atom of the universe as Universal Mother—O Mahālakṣmī, salutations unto You.',
        wordMeanings: [
          { term: 'श्वेताम्बरधरे', transliteration: 'śvetāmbaradhare', meaning: 'clad in pure white (signifying Sattva purity)', meaningHi: 'शुद्ध श्वेत वस्त्र धारण करने वाली' },
          { term: 'जगत्स्थिते', transliteration: 'jagatsthite', meaning: 'sustaining and abiding inside the world', meaningHi: 'जगत के कण-कण में स्थित' },
        ],
        commentaryHi: '‘श्वेताम्बरधरे’ से संकेत है कि सच्ची लक्ष्मी पवित्र आचरण, स्वच्छता और सात्त्विकता में ही निवास करती हैं।',
        commentaryEn: 'White garments signify Sattva—reminding seekers that true prosperity thrives alongside integrity.',
        practiceNote: 'Clear one small cluttered space around you today as an outer offering to Śrī.',
      },
      {
        id: 'mla-9',
        number: 'Śloka 9 (Phalaśruti)',
        chapter: 'फलश्रुतिः (श्लोक ९–११)',
        sourceCitation: 'Padma Purāṇa · Śrī Mahālakṣmī Aṣṭakam, Verse 9',
        sanskrit:
          'महालक्ष्म्यष्टकं स्तोत्रं यः पठेद्भक्तिमान्नरः ।\nसर्वसिद्धिमवाप्नोति राज्यं प्राप्नोति सर्वदा ॥९॥',
        transliteration:
          'Mahālakṣmyaṣṭakaṁ stotraṁ yaḥ paṭhed bhaktimān naraḥ | sarvasiddhim avāpnoti rājyaṁ prāpnoti sarvadā',
        hindi:
          'जो भक्तिमान मनुष्य इस महालक्ष्म्यष्टक स्तोत्र का श्रद्धापूर्वक पाठ करता है, वह समस्त कार्य-सिद्धियों को प्राप्त करता है और जीवन में सदा स्वाभिमानपूर्ण समृद्धि पाता है।',
        english:
          'Whoever recites this eight-versed hymn to Mahālakṣmī with sincere devotion attains fulfillment in worthy endeavors and enduring dignity and sovereignty.',
        wordMeanings: [
          { term: 'भक्तिमान्', transliteration: 'bhaktimān', meaning: 'endowed with heartfelt devotion', meaningHi: 'श्रद्धा व भक्ति से युक्त' },
          { term: 'सर्वसिद्धिम्', transliteration: 'sarvasiddhim', meaning: 'all-round accomplishment', meaningHi: 'समस्त सिद्धि एवं सफलता' },
        ],
        commentaryHi: 'यहाँ ‘राज्यं प्राप्नोति’ का आन्तरिक अर्थ आत्म-संयम और जीवन पर स्वाधीन अधिकार भी है।',
        commentaryEn: 'Highlights inner self-mastery (“sovereignty”) alongside outer harmony.',
        practiceNote: 'Pair your daily aspirations with sincere gratitude for what already supports you.',
      },
      {
        id: 'mla-10',
        number: 'Śloka 10 (Phalaśruti)',
        chapter: 'फलश्रुतिः (श्लोक ९–११)',
        sourceCitation: 'Padma Purāṇa · Śrī Mahālakṣmī Aṣṭakam, Verse 10',
        sanskrit:
          'एककाले पठेन्नित्यं महापापविनाशनम् ।\nद्विकालं यः पठेन्नित्यं धनधान्यसमन्वितः ॥१०॥',
        transliteration:
          'Ekakāle paṭhen nityaṁ mahāpāpavināśanam | dvikālaṁ yaḥ paṭhen nityaṁ dhanadhānyasamanvitaḥ',
        hindi:
          'जो नित्य एक बार इसका पाठ करता है, उसके बड़े से बड़े दोष व मानसिक भार नष्ट हो जाते हैं; जो नित्य दो बार इसका पाठ करता है, वह अन्न और वैभव से सदा परिपूर्ण रहता है।',
        english:
          'Reciting it once daily dissolves grave stains and burdens of mind; reciting it twice daily brings steady sufficiency of nourishment and resources.',
        wordMeanings: [
          { term: 'एककाले', transliteration: 'ekakāle', meaning: 'once each day', meaningHi: 'प्रतिदिन एक समय' },
          { term: 'धनधान्यसमन्वितः', transliteration: 'dhanadhānyasamanvitaḥ', meaning: 'blessed with steady sustenance and harvest', meaningHi: 'धन और अन्न से परिपूर्ण' },
        ],
        commentaryHi: 'नित्य नियम (अभ्यास) से चित्त की दरिद्रता दूर होती है और सन्तुष्टि आती है।',
        commentaryEn: 'Honors steady daily remembrance as the quiet secret of lasting abundance.',
        practiceNote: 'Keep one small daily rhythm consistent rather than chasing sudden extremes.',
      },
      {
        id: 'mla-11',
        number: 'Śloka 11 (Phalaśruti)',
        chapter: 'फलश्रुतिः (श्लोक ९–११)',
        sourceCitation: 'Padma Purāṇa · Śrī Mahālakṣmī Aṣṭakam, Verse 11',
        sanskrit:
          'त्रिकालं यः पठेन्नित्यं महाशत्रुविनाशनम् ।\nमहालक्ष्मीर्भवेन्नित्यं प्रसन्ना वरदा शुभा ॥११॥',
        transliteration:
          'Trikālaṁ yaḥ paṭhen nityaṁ mahāśatruvināśanam | mahālakṣmīr bhaven nityaṁ prasannā varadā śubhā',
        hindi:
          'जो प्रतिदिन तीन बार इसका पाठ करता है, उसके आन्तरिक व बाह्य महाशत्रुओं का नाश होता है और वरदायिनी कल्याणमयी माँ महालक्ष्मी उस पर सदा प्रसन्न रहती हैं।',
        english:
          'For one who recites it three times daily, formidable obstacles fall away—and Mahālakṣmī, gracious, boon-bestowing, and all-auspicious, remains forever serene and present.',
        wordMeanings: [
          { term: 'प्रसन्ना वरदा शुभा', transliteration: 'prasannā varadā śubhā', meaning: 'serenely pleased, boon-giving, all-auspicious', meaningHi: 'सदा प्रसन्न, वरदायिनी और मङ्गलमयी' },
        ],
        commentaryHi: '‘प्रसन्ना वरदा शुभा’—माँ की प्रसन्नता ही जीवन का सबसे बड़ा वैभव है।',
        commentaryEn: 'Closes the Purāṇic hymn resting in the serene grace of the Mother.',
        practiceNote: 'Share part of your good fortune generously to keep abundance flowing.',
      },
    ],
  },
  {
    id: 'shraddha-suktam',
    title: 'Śraddhā Sūktam',
    sanskritTitle: 'श्रद्धा सूक्तम् (ऋग्वेद १०.१५१)',
    hindiTitle: 'ऋग्वेद १०.१५१ · ऋषिका श्रद्धा कामायनी',
    category: 'Veda',
    tradition: 'Ṛgveda Brahmavidyā · Ṛṣikā Canon',
    universe: 'shakti',
    primaryRealmId: 'stotra-sadhana',
    secondaryRealmIds: ['shakta-upanishads'],
    sourceLanguage: 'Sanskrit',
    coverageStatus: 'Complete Text',
    fullTextStatus: 'Complete and Source Verified',
    documentedTotalExtent: '5/5 Mantras (Complete Ṛgveda 10.151)',
    era: 'Early–Middle Ṛgvedic Canon',
    author: 'Brahmavādinī Ṛṣikā Śraddhā Kāmāyanī',
    summary:
      'Complete five-mantra Ṛgvedic hymn composed by woman seer Śraddhā Kāmāyanī—honoring Śraddhā (luminous inner trust and devotion) as the sacred Goddess who ignites the inner fire and crowns every noble aspiration.',
    summaryHi:
      'ब्रह्मवादिनी ऋषिका श्रद्धा कामायनी द्वारा रचित ऋग्वेद (१०.१५१) का पूर्ण पाँच मंत्रों का सूक्त, जो आध्यात्मिक विश्वास व निष्ठा की अधिष्ठात्री देवी "श्रद्धा" का गुणगान करता है।',
    verses: [
      {
        id: 'shs-1',
        number: 'Mantra 1',
        chapter: 'ऋग्वेद १०.१५१',
        sourceCitation: 'Ṛgveda Saṁhitā 10.151.1',
        sanskrit:
          'श्रद्धयाग्निः समिध्यते श्रद्धया हूयते हविः ।\nश्रद्धां भगस्य मूर्धनि वचसा वेदयामसि ॥१॥',
        transliteration:
          'Śraddhayāgniḥ samidhyate śraddhayā hūyate haviḥ | śraddhāṁ bhagasya mūrdhani vacasā vedayāmasi',
        hindi:
          'श्रद्धा के द्वारा ही पवित्र अग्नि प्रज्वलित होती है और श्रद्धा के द्वारा ही आहुति अर्पित की जाती है। हम समस्त सौभाग्य व दिव्य ऐश्वर्य के शिखर पर विराजमान देवी श्रद्धा का अपनी वाणी से गुणगान करते हैं।',
        english:
          'Through Śraddhā (radiant trust) the sacred Fire is kindled; through Śraddhā every offering is poured. With clear speech we proclaim Śraddhā enthroned at the very summit of all blessedness.',
        wordMeanings: [
          { term: 'श्रद्धया', transliteration: 'śraddhayā', meaning: 'by luminous trust / heartfelt conviction', meaningHi: 'श्रद्धा के द्वारा' },
          { term: 'भगस्य मूर्धनि', transliteration: 'bhagasya mūrdhani', meaning: 'at the crown of all grace and abundance', meaningHi: 'सौभाग्य के शिखर पर' },
        ],
        commentaryHi: 'गीता और उपनिषदों में ‘श्रद्धा’ का मूल यही वैदिक मंत्र है—बिना आन्तरिक निष्ठा के कोई साधना प्रज्वलित नहीं होती।',
        commentaryEn: 'Seminal Vedic revelation identifying inward trust—not outer form—as what kindles sacred fire.',
        practiceNote: 'Begin one small daily action with undivided heart rather than half-hearted habit.',
      },
      {
        id: 'shs-2',
        number: 'Mantra 2',
        chapter: 'ऋग्वेद १०.१५१',
        sourceCitation: 'Ṛgveda Saṁhitā 10.151.2',
        sanskrit:
          'प्रियं श्रद्धे ददतः प्रियं श्रद्धे दिदासतः ।\nप्रियं भोजेषु यज्वस्विदं म उदितं कृधि ॥२॥',
        transliteration:
          'Priyaṁ śraddhe dadataḥ priyaṁ śraddhe didāsataḥ | priyaṁ bhojeṣu yajvasv idaṁ ma uditaṁ kṛdhi',
        hindi:
          'हे देवी श्रद्धे! दान देने वाले को कल्याणकारी प्रिय फल मिले और दान देने की सदिच्छा रखने वाले का भी हित हो। उदार यजमानों और साधकों के मध्य मेरी यह प्रार्थना सार्थक और फलवती हो।',
        english:
          'O Śraddhā, bless the one who gives, and bless equally the one who sincerely longs to give; among generous hearts and steadfast seekers, make this spoken prayer fruitful and dear.',
        wordMeanings: [
          { term: 'ददतः दिदासतः', transliteration: 'dadataḥ didāsataḥ', meaning: 'both the giver and the one desiring to give', meaningHi: 'दान करने वाले और दान की इच्छा रखने वाले' },
          { term: 'उदितम्', transliteration: 'uditam', meaning: 'spoken prayer / aspiration', meaningHi: 'कहा गया वचन या प्रार्थना' },
        ],
        commentaryHi: 'गूढ़ संवेदना: ‘दिदासतः’ कहकर वेद देने की सच्ची भावना (इच्छा) का भी उतना ही सम्मान करते हैं जितना वास्तविक दान का।',
        commentaryEn: 'Remarkably tender insight: honors not only wealth given away, but even a poor heart’s pure desire to help.',
        practiceNote: 'Value sincere intention in yourself and others even when resources feel small.',
      },
      {
        id: 'shs-3',
        number: 'Mantra 3',
        chapter: 'ऋग्वेद १०.१५१',
        sourceCitation: 'Ṛgveda Saṁhitā 10.151.3',
        sanskrit:
          'यथा देवा असुरेषु श्रद्धामुग्रेषु चक्रिरे ।\nएवं भोजेषु यज्वस्वस्माकमुदितं कृधि ॥३॥',
        transliteration:
          'Yathā devā asureṣu śraddhām ugreṣu cakrire | evaṁ bhojeṣu yajvasv asmākam uditaṁ kṛdhi',
        hindi:
          'जैसे देवताओं ने प्रबल असुरों के सामने भी अडिग श्रद्धा धारण करके धर्म की विजय पाई, वैसे ही हे माँ श्रद्धे, उदार साधकों के बीच हमारी सत्प्रार्थना को अटल व सफल बनाइए।',
        english:
          'Just as the luminous gods held steadfast trust even amidst fierce adversity, so too among generous seekers make our earnest words enduring and effective.',
        wordMeanings: [
          { term: 'उग्रेषु', transliteration: 'ugreṣu', meaning: 'amid formidable forces / adversity', meaningHi: 'प्रबल संकटों के बीच' },
          { term: 'चक्रिरे', transliteration: 'cakrire', meaning: 'upheld / forged', meaningHi: 'धारण किया' },
        ],
        commentaryHi: 'कठिन परिस्थितियों में न डगमगाने वाला साहस ही वैदिक ‘श्रद्धा’ का वास्तविक अर्थ है।',
        commentaryEn: 'Defines Śraddhā as fearless inner steadiness when facing overwhelming difficulty.',
        practiceNote: 'Refuse cynicism during challenging times; keep faith with quiet constructive action.',
      },
      {
        id: 'shs-4',
        number: 'Mantra 4',
        chapter: 'ऋग्वेद १०.१५१',
        sourceCitation: 'Ṛgveda Saṁhitā 10.151.4',
        sanskrit:
          'श्रद्धां देवा यजमाना वायुगोपा उपासते ।\nश्रद्धां हृदय्ययाकूत्या श्रद्धया विन्दते वसु ॥४॥',
        transliteration:
          'Śraddhāṁ devā yajamānā vāyugopā upāsate | śraddhāṁ hṛdayyayākūtyā śraddhayā vindate vasu',
        hindi:
          'प्राण-वायु से रक्षित देवता और साधकजन जिस श्रद्धा की उपासना करते हैं, उस देवी श्रद्धा की आराधना हृदय की गहनतम आकांक्षा (हृदय्यया आकूत्या) से की जाती है—और श्रद्धा के द्वारा ही साधक वास्तविक जीवन-संपदा प्राप्त करता है।',
        english:
          'Guarded by living Breath (Vāyu), both deities and seekers worship Śraddhā; through the deepest longing of the heart She is honored—and through Śraddhā alone one discovers true enduring treasure.',
        wordMeanings: [
          { term: 'हृदय्यया आकूत्या', transliteration: 'hṛdayyayākūtyā', meaning: 'with the innermost yearning of the heart', meaningHi: 'हृदय के गहनतम संकल्प व भाव से' },
          { term: 'वायुगोपाः', transliteration: 'vāyugopāḥ', meaning: 'sheltered by living Breath (Prāṇa)', meaningHi: 'प्राण-वायु से रक्षित' },
        ],
        commentaryHi: '‘हृदय्यया आकूत्या’—श्रद्धा कोई आँख मूँदकर मान लेना नहीं, बल्कि हृदय की गहनतम प्राणवान् अभीप्सा है।',
        commentaryEn: 'Clarifies that Vedic Śraddhā is heart-born aspiration guarded by Prāṇa, not blind dogma.',
        practiceNote: 'Notice what your heart genuinely longs for beneath surface distractions.',
      },
      {
        id: 'shs-5',
        number: 'Mantra 5',
        chapter: 'ऋग्वेद १०.१५१',
        sourceCitation: 'Ṛgveda Saṁhitā 10.151.5',
        sanskrit:
          'श्रद्धां प्रातर्हवामहे श्रद्धां मध्यन्दिनं परि ।\nश्रद्धां सूर्यस्य निम्रुचि श्रद्धे श्रद् धापयेह नः ॥५॥',
        transliteration:
          'Śraddhāṁ prātar havāmahe śraddhāṁ madhyandinaṁ pari | śraddhāṁ sūryasya nimruci śraddhe śrad dhāpayeha naḥ',
        hindi:
          'हम प्रातःकाल श्रद्धा का आवाहन करते हैं, मध्याह्न में श्रद्धा का स्मरण करते हैं और सूर्यास्त के समय भी श्रद्धा को पुकारते हैं—हे देवी श्रद्धे! आप हमारे भीतर यहीं अटूट विश्वास और सत्य-निष्ठा स्थापित करें।',
        english:
          'We invoke Śraddhā at sunrise, we call upon Śraddhā through midday, and at the setting of the sun we invoke Śraddhā—O Śraddhā, plant living trust and steadiness deep within us here.',
        wordMeanings: [
          { term: 'सूर्यस्य निम्रुचि', transliteration: 'sūryasya nimruci', meaning: 'at sunset / twilight', meaningHi: 'सूर्यास्त के समय' },
          { term: 'श्रद् धापय', transliteration: 'śrad dhāpaya', meaning: 'establish steadfast trust in the heart', meaningHi: 'हृदय में सत्य-निष्ठा स्थापित करो' },
        ],
        commentaryHi: 'प्रातः, मध्याह्न और सायं—तीनों संध्याओं में प्रज्ञा और विश्वास को जगाए रखने का अद्वितीय वैदिक समापन।',
        commentaryEn: 'Rounds the full arc of a day—dawn, noon, dusk—into continuous remembrance of inner trust.',
        practiceNote: 'Mark morning, noon, and evening today with a single quiet breath of grounded gratitude.',
      },
    ],
  },
];
