export interface TamilVerseSanskritRecord {
  sanskritTranslation: string;
  displayChapter: string;
  sanskritTranslationNote: string;
}

export const TAMIL_GRANTHA_DISPLAY_META: Record<
  string,
  {
    sanskritTitleDisplay: string;
    sanskritTranslationProvenance: string;
  }
> = {
  'shiva-jnana-bodham': {
    sanskritTitleDisplay: 'शिवज्ञानबोधम्',
    sanskritTranslationProvenance:
      'Faithful editorial Sanskrit prose rendering of the 12 canonical Tamil sūtras of Meykaṇḍa Dēvar (distinct from the separate Sanskrit Rauravāgama recension). Original Tamil text and chapter headings are preserved internally.',
  },
  tirumantiram: {
    sanskritTitleDisplay: 'तिरुमन्दिरम् (दशम तिरुमुरै)',
    sanskritTranslationProvenance:
      'Faithful editorial Sanskrit prose rendering of Tirumūlar’s original Tamil stanzas; not a historical Sanskrit source text. Original Tamil text is preserved internally.',
  },
  tevaram: {
    sanskritTitleDisplay: 'तेवारम् (पदिकम् १.०१)',
    sanskritTranslationProvenance:
      'Faithful editorial Sanskrit prose rendering of Tiruñānacampantar’s original Tamil patikam verses; not a historical Sanskrit composition. Original Tamil text is preserved internally.',
  },
  tiruvacagam: {
    sanskritTitleDisplay: 'तिरुवाचगम् (शिवपुराणम्)',
    sanskritTranslationProvenance:
      'Faithful editorial Sanskrit prose rendering of Māṇikkavācakar’s original Tamil Śivapurāṇam invocation; not a historical Sanskrit composition. Original Tamil text is preserved internally.',
  },
  'sivajnana-siddhiyar': {
    sanskritTitleDisplay: 'शिवज्ञान सिद्धियार्',
    sanskritTranslationProvenance:
      'Faithful editorial Sanskrit prose rendering of Aruḷnandi Śivācārya’s original Tamil viruttam verses; not a historical Sanskrit source text. Original Tamil text is preserved internally.',
  },
  'unmai-vilakkam': {
    sanskritTitleDisplay: 'उण्मै विलक्कम्',
    sanskritTranslationProvenance:
      'Faithful editorial Sanskrit prose rendering of Manavācakam Kaṭantār’s original Tamil veṇpā stanzas; not a historical Sanskrit source text. Original Tamil text is preserved internally.',
  },
  tiruvarutpayan: {
    sanskritTitleDisplay: 'तिरुवरुट्पयन्',
    sanskritTranslationProvenance:
      'Faithful editorial Sanskrit prose rendering of Umāpati Śivācārya’s original Tamil kuṟaḷ veṇpā couplets; not a historical Sanskrit source text. Original Tamil text is preserved internally.',
  },
  sivaprakasam: {
    sanskritTitleDisplay: 'शिवप्रकाशम्',
    sanskritTranslationProvenance:
      'Faithful editorial Sanskrit prose rendering of Umāpati Śivācārya’s original Tamil viruttam stanzas; not a historical Sanskrit source text. Original Tamil text is preserved internally.',
  },
};

const EDITORIAL_NOTE =
  'Faithful Sanskrit prose translation of the Tamil original (editorial rendering, not historical Sanskrit source text).';

export const TAMIL_TO_SANSKRIT_BY_VERSE_ID: Record<string, TamilVerseSanskritRecord> = {
  // ==================== ŚIVA JÑĀNA BODHAM (12/12 Complete) ====================
  'sjb-1': {
    sanskritTranslation:
      'सः सा तद् इति निर्दिश्यमानं त्रयमिदं जगत् सृष्टि-स्थिति-संहारात्मक-त्रिक्रियावशत्वात्, स्वमलावरणात् लयं गत्वा पुनः प्रभवति; तस्यादिर्हरोऽन्तश्च इति प्राज्ञाः प्रवदन्ति।',
    displayChapter: 'प्रथम सूत्रम् · पति-सद्भावः (Existence of Pati)',
    sanskritTranslationNote: EDITORIAL_NOTE,
  },
  'sjb-2': {
    sanskritTranslation:
      'तदेव च स्वयं सन् परमशिवः पुण्य-पाप-रूप-द्विविधकर्मणोरनुगुणं जीवानां गमनागमने स्वेच्छयाज्ञया कारयन् तैः साकं वियोगमन्तरेण अद्वैतभावेन तिष्ठति।',
    displayChapter: 'द्वितीय सूत्रम् · अद्वैत-सम्बन्धः (Advaitic Relation)',
    sanskritTranslationNote: EDITORIAL_NOTE,
  },
  'sjb-3': {
    sanskritTranslation:
      '‘अस्ति नास्ति’ इति वचनात्, ‘ममेदं शरीरम्’ इति व्यपदेशात्, पञ्चेन्द्रियाणां स्वाप-निरोध-ज्ञानात्, निद्रायां भोजनादि-चेष्टा-अभावात्, उपदेशेन च बोधोदयात्, मायानिर्मित-यन्त्ररूपे देहेऽस्मिन् तद्व्यतिरिक्तः चेतन आत्मा विद्यते।',
    displayChapter: 'तृतीय सूत्रम् · आत्म-सद्भावः (Reality of the Soul)',
    sanskritTranslationNote: EDITORIAL_NOTE,
  },
  'sjb-4': {
    sanskritTranslation:
      'मनो-बुद्ध्यहङ्कार-चित्त-रूपेषु अन्तःकरणेषु कश्चन एको नात्मा; तैः संयुक्तोऽप्यात्मा सहज-आणवमलावरणात् स्वतः न जानाति; अमात्यैः सह राज्यं शासत् नृप इव अन्तःकरणैर्युतः सन् जाग्रदादि-पञ्चावस्थासु वर्तते।',
    displayChapter: 'लक्षण-प्रकरणम् · Ilakkaṇaviyal (Sūtras 4–6)',
    sanskritTranslationNote: EDITORIAL_NOTE,
  },
  'sjb-5': {
    sanskritTranslation:
      'यथा शरीरे स्थितानि त्वग्-रसना-चक्षुः-घ्राण-श्रोत्राणि पञ्चेन्द्रियाणि आत्म-संयोगमन्तरेण स्वयं विषयम् अवगन्तुं न शक्नुवन्ति, तथैव आत्मापि शिवस्य अनुग्रहरूप-चित्तेजसा विना स्वतः न जानाति; अयस्कान्त-सन्निधौ लौहवत् तदीयानुग्रह-सन्निधानादेव तानि चेष्टन्ते।',
    displayChapter: 'लक्षण-प्रकरणम् · Ilakkaṇaviyal (Sūtras 4–6)',
    sanskritTranslationNote: EDITORIAL_NOTE,
  },
  'sjb-6': {
    sanskritTranslation:
      'बुद्धीन्द्रिय-वेद्यं दृश्यजातं विकारित्वाद् असद् इति, सर्वथा वेदितुम् अशक्यं तु शून्यत्वेन न विद्यते इति च स्थिते, ताभ्यां प्रकाराभ्यां विलक्षणं शिवतत्त्वमेव नित्यं ‘सत्’ रूपम्; एवं सदसद्-भेदेन द्विविधं तत्त्वं शास्त्रेषु विद्वांसः कीर्तयन्ति।',
    displayChapter: 'लक्षण-प्रकरणम् · Ilakkaṇaviyal (Sūtras 4–6)',
    sanskritTranslationNote: EDITORIAL_NOTE,
  },
  'sjb-7': {
    sanskritTranslation:
      'परमस्य सतः समक्षं सर्वमपि असत्प्रपञ्चं शून्यप्रायम् अतः सन्नासद् अनुभवति; जडत्वाद् असदपि न किञ्चिद् जानाति; तस्मात् सदसदनुभव-द्विविध-बोध-शक्तिमान् उभय-विलक्षणः चेतन एवात्मा।',
    displayChapter: 'साधन-प्रकरणम् · Cātaṉaviyal (Sūtras 7–9)',
    sanskritTranslationNote: EDITORIAL_NOTE,
  },
  'sjb-8': {
    sanskritTranslation:
      '‘पञ्चेन्द्रिय-व्याध-मध्ये संवृद्धस्त्वं स्वमूलं विस्मृतवानसि’ इति परिपक्वतपोऽनुसारम् आदिगुरुः शिव एव सद्गुरुरूपेणाविर्भूय आत्मने बोधं ददाति; ततः अन्यत्व-भ्रमे निरस्ते आत्मा हरस्य चरणकमलं प्राप्नोति।',
    displayChapter: 'साधन-प्रकरणम् · Cātaṉaviyal (Sūtras 7–9)',
    sanskritTranslationNote: EDITORIAL_NOTE,
  },
  'sjb-9': {
    sanskritTranslation:
      'चर्मचक्षुर्भिः पाशबद्ध-बुद्ध्या च अग्राह्यं परमं पतिं ज्ञाननेत्रेण अन्तश्चित्ते अन्विष्यन्, मृगतृष्णिकावद् असत्ये पाश-प्रपञ्चे विगते सति शिवः शीतला छाया इव प्रकाशते; तस्य स्थिरानुभूतये पञ्चाक्षरमन्त्रं यथाविधि जपेत्।',
    displayChapter: 'साधन-प्रकरणम् · Cātaṉaviyal (Sūtras 7–9)',
    sanskritTranslationNote: EDITORIAL_NOTE,
  },
  'sjb-10': {
    sanskritTranslation:
      'यथा स एव स्वयं जीवः इति अद्वैतभावेन स स्थितः, तेनैव मार्गेण आत्मा अहङ्कारं त्यक्त्वा शिवेन एकीभूय ईश्वराज्ञा-सेवायां यदि तिष्ठति, तदा आणवमल-माया-बलवत्कर्माणि नश्यन्ति।',
    displayChapter: 'फल-प्रकरणम् · Payaṉiyal (Sūtras 10–12)',
    sanskritTranslationNote: EDITORIAL_NOTE,
  },
  'sjb-11': {
    sanskritTranslation:
      'यथा पश्यते चक्षुषे अन्तरात् प्रकाशयन् आत्मा वर्तते, तथैव जानन्तम् आत्मानमपि अन्तरात् प्रकाशयन् हरः प्रकाशते; एतद् अनुभूय आत्मा अविच्छिन्न-अनन्य-भक्त्या शिवचरणयोः नित्यं रमते।',
    displayChapter: 'फल-प्रकरणम् · Payaṉiyal (Sūtras 10–12)',
    sanskritTranslationNote: EDITORIAL_NOTE,
  },
  'sjb-12': {
    sanskritTranslation:
      'परमशिवस्य रक्ताम्बुज-तुल्य-चरणप्राप्ति-प्रतिबन्धक-मलानि प्रक्षाल्य, शिवभक्त-सङ्गे निवसन्, मोहरहित-विशुद्ध-प्रेम-परिपूर्णानां भक्तानां वेषं शिवालयं च उभयं साक्षाद् हर-स्वरूपम् एव मत्वा सम्यग् अर्चयेत्।',
    displayChapter: 'फल-प्रकरणम् · Payaṉiyal (Sūtras 10–12)',
    sanskritTranslationNote: EDITORIAL_NOTE,
  },

  // ==================== TIRUMANTIRAM ====================
  'tm-270': {
    sanskritTranslation:
      'प्रेम च शिवश्च द्वयम् इति अविवेकिनो वदन्ति; विशुद्धं प्रेम एव साक्षात् शिव इति न कोऽपि जानाति। यदा ‘प्रेम एव शिवः’ इति तत्वतः विज्ञायते, तदा साधकाः प्रेममये शिवे एव शान्ताः प्रतिष्ठिता भवन्ति।',
    displayChapter: 'प्रथम तन्त्रम् · प्रेम-तत्वम् (Anbuṭaimai)',
    sanskritTranslationNote: EDITORIAL_NOTE,
  },
  'tm-1823': {
    sanskritTranslation:
      'हृदयं विशालं देवगृहं, मांसमयोऽयं देहश्च आलयः; परमवदान्याय प्रभवे मुखमेव गोपुरद्वारम्। विशुद्ध-विवेकवतां साधकानां जीवात्मा एव शिवलिङ्गं, पञ्चेन्द्रियाणि च तत्र प्रज्वलन्तः अक्षया मणिदीपाः।',
    displayChapter: 'सप्तम तन्त्रम् · शिवपूजा (Śivapūjai)',
    sanskritTranslationNote: EDITORIAL_NOTE,
  },
  'tm-2104': {
    sanskritTranslation:
      'एकमेव मनुष्यकुलम्, एक एव च परमो देवः शिवः। कल्याणं नित्यं चिन्तयत, ततो मृत्युभयं न भविष्यति। बहिर्गत्वा प्राप्तव्यं किमपि स्थानं नास्ति; स्वकीये एव समाहिते चित्ते स्थित्वा तं स्मृत्वा अमृतत्वं लभध्वम्।',
    displayChapter: 'सप्तम तन्त्रम् · हितोपदेशः (Itōpatēcam)',
    sanskritTranslationNote: EDITORIAL_NOTE,
  },

  // ==================== TĒVĀRAM ====================
  'tev-1-1-1': {
    sanskritTranslation:
      'कुण्डलशोभित-कर्णः, वृषभारूढः, शिरसि निर्मलं श्वेत-चन्द्रं धारयन्, श्मशान-भस्मानुलिप्तः, मम चित्तहारकः सः—यः पुरा कमलासनं ब्रह्माणम् अर्चयन्तम् अनुगृहीतवान्, कीर्तिमति ब्रह्मपुरे निवसन् स एव अयं परमः प्रभुः खलु!',
    displayChapter: 'ब्रह्मपुर-पदिकम् · Paṇ: Naṭṭapāṭai',
    sanskritTranslationNote: EDITORIAL_NOTE,
  },
  'tev-1-1-2': {
    sanskritTranslation:
      'कच्छपास्थि-युवनाग-वराहदन्तादि-विभूषितः, शुष्क-कपालपात्रेण भिक्षामटन् अहङ्कारं हरन्, मम मानसं चोरयन्—यस्य चरणकमलं वेदशास्त्रज्ञाः महापुरुषाः प्राञ्जलयो नमन्ति सः वृषभवाहनः ब्रह्मपुर-निवासी प्रभुः एव खलु!',
    displayChapter: 'ब्रह्मपुर-पदिकम् · Paṇ: Naṭṭapāṭai',
    sanskritTranslationNote: EDITORIAL_NOTE,
  },

  // ==================== TIRUVĀCAGAM ====================
  'tvg-1-1': {
    sanskritTranslation:
      '‘नमः शिवाय’ इति मन्त्रस्य जयः स्यात्! नाथस्य चरणयोः जयः स्यात्! निमेषमात्रमपि मम हृदयाद् अनपेतस्य चरणयोः जयः स्यात्! कोकळि-क्षेत्रे मां स्वीकृतवतः सद्गुरुमणेः चरणयोः जयः स्यात्! आगमरूपेण स्थित्वा अमृतवद् आस्वाद्यमानस्य एकस्य अनेकस्य च परमेश्वरस्य पादौ जयताम्!',
    displayChapter: 'शिवपुराणम् · मङ्गलाचरणम् (Opening Invocation)',
    sanskritTranslationNote: EDITORIAL_NOTE,
  },

  // ==================== ŚIVAJÑĀNA SIDDHIYĀR ====================
  'sjs-kappu': {
    sanskritTranslation:
      'शशिखण्ड-कोन्द्रै-पुष्प-गङ्गा-लसज्जटाधरेण शिवेन प्रदत्तस्य एकदन्तस्य द्विकर्णस्य त्रिमदस्य गजवक्त्रस्य पञ्चकरस्य महागणपतेः चरणकमलानि ये द्रवद्भक्ति-हृदयेन अहर्निशम् अविरतम् आराधयन्ति, तेषां चित्तकौटिल्यं विनश्यति, ब्रह्मा-विष्ण्वोः ऐश्वर्यमपि तेषां पुरतः तुच्छायते।',
    displayChapter: 'प्रस्तावना · मङ्गलाचरणम् (Kāppu Invocation)',
    sanskritTranslationNote: EDITORIAL_NOTE,
  },
  'sjs-1-1': {
    sanskritTranslation:
      '‘अयं पुरुषः’, ‘इयं स्त्री’, ‘इदं वस्तु’ इति प्रपञ्च्यमानं सर्वं जगत् नियतक्रमेण उत्पद्यते, तिष्ठति, विलीयते च; अतः तस्य कर्ता एको नित्यः अपेक्ष्यते। सः स्वयम् अनादि-मुक्त-चिद्रूपः सन् सर्वस्य आदिर्अन्तश्च भूत्वा विराजते।',
    displayChapter: 'प्रथम सूत्रम् · जगत्सृष्टिः ईश्वरश्च (Supakkam)',
    sanskritTranslationNote: EDITORIAL_NOTE,
  },

  // ==================== UṆMAI VIḶAKKAM ====================
  'uv-1': {
    sanskritTranslation:
      'समृद्धिप्रदेषु आगमेषु प्रतिपादितं तत्वार्थं स्खलनमन्तरेण ‘सत्यप्रकाश’ (उण्मै विलक्कम्) इति नाम्ना प्रकटीकर्तुम्, बन्धविमुक्तये सन्ध्यारुणवर्णं लम्बोदरं पञ्चकरं गजाननं स्वबुद्धौ वयं धारयामः।',
    displayChapter: 'मङ्गलाचरणम् · गणेश स्तुतिः (Kāppu Invocation)',
    sanskritTranslationNote: EDITORIAL_NOTE,
  },
  'uv-35': {
    sanskritTranslation:
      'नटराजस्य हस्ते स्थिते डमरौ सृष्टिरुदेति; अभय-मुद्रायां स्थिति-पालनं तिष्ठति; वह्नौ संहारः प्रवर्तते; भूमौ दृढं निहिते पादपद्मे तिरोधानं वर्तते; उद्धृते च पादपद्मे मोक्षः अनुग्रहश्च सन्निहितौ—तमेव मुमुक्षुः उपासीत।',
    displayChapter: 'नटराज-दर्शनम् · पञ्चकृत्यानि (Five Cosmic Acts)',
    sanskritTranslationNote: EDITORIAL_NOTE,
  },

  // ==================== TIRUVARUṬPAYAN (Chapter 1 Complete 10/10) ====================
  'tvp-1-1': {
    sanskritTranslation:
      'यथा स्वरेषु ‘अ’-कारः प्राणवत् सर्वव्यञ्जनेषु व्याप्य तिष्ठति, तथा अनुपमः परमेश्वरः शुद्ध-चेतनारूपेण सर्वत्र परिपूर्णः सन् विराजते।',
    displayChapter: 'प्रथमः अध्यायः · पति-स्वरूपम् (Patimutu-nilai 1–10)',
    sanskritTranslationNote: EDITORIAL_NOTE,
  },
  'tvp-1-2': {
    sanskritTranslation:
      'नित्य-जीवेभ्यः स्वस्यैव परमं कल्याणरूपं पदं प्रदातुं या अनुग्रह-शक्तिः प्रवर्तते, तया अस्माकं स्वामी शिवः कदापि न भिद्यते।',
    displayChapter: 'प्रथमः अध्यायः · पति-स्वरूपम् (Patimutu-nilai 1–10)',
    sanskritTranslationNote: EDITORIAL_NOTE,
  },
  'tvp-1-3': {
    sanskritTranslation:
      'महत्त्वे, सूक्ष्मत्वे, अपार-करुणायां, मोक्षफलस्य च दुर्लभत्वे—एतेषु सर्वथा उपमानरहितः अद्वितीयः स एव ईश्वरः।',
    displayChapter: 'प्रथमः अध्यायः · पति-स्वरूपम् (Patimutu-nilai 1–10)',
    sanskritTranslationNote: EDITORIAL_NOTE,
  },
  'tvp-1-4': {
    sanskritTranslation:
      'यः सर्वान् लोकान् सृष्ट्वा, पालयित्वा, मलानां विनाशाय स्वेन सह संहरति, स एव अविनाशी परमः आश्रयः।',
    displayChapter: 'प्रथमः अध्यायः · पति-स्वरूपम् (Patimutu-nilai 1–10)',
    sanskritTranslationNote: EDITORIAL_NOTE,
  },
  'tvp-1-5': {
    sanskritTranslation:
      'सः अरूपः रूपवांश्च सन्, तत्वदर्शिनां कृते शुद्ध-बोधरूपं दिव्यं स्वरूपं दधानः सर्वदा विद्यते।',
    displayChapter: 'प्रथमः अध्यायः · पति-स्वरूपम् (Patimutu-nilai 1–10)',
    sanskritTranslationNote: EDITORIAL_NOTE,
  },
  'tvp-1-6': {
    sanskritTranslation:
      'असङ्ख्येयानां जीवानां चित्ते प्रविश्य अनुभवं प्रददतः अस्माकं प्रभोः उपरि अन्यः कश्चन नियामकः नास्ति।',
    displayChapter: 'प्रथमः अध्यायः · पति-स्वरूपम् (Patimutu-nilai 1–10)',
    sanskritTranslationNote: EDITORIAL_NOTE,
  },
  'tvp-1-7': {
    sanskritTranslation:
      'स्वर्गवासिभिः देवैरपि दुष्प्राप्यः सः परमेश्वरोऽनन्यभक्तेभ्यः अखण्ड-ज्ञानरूपेण सन्निहितः कदापि न अपसरति।',
    displayChapter: 'प्रथमः अध्यायः · पति-स्वरूपम् (Patimutu-nilai 1–10)',
    sanskritTranslationNote: EDITORIAL_NOTE,
  },
  'tvp-1-8': {
    sanskritTranslation:
      'यथा तप्ते जले अग्नि-तेजः एकीभूय व्याप्नोति, तथा सः सर्वत्र सर्वेषु पदार्थेषु एकरसः सन् तिष्ठन् अपि स्वतन्त्रः अद्वितीयश्च वर्तते।',
    displayChapter: 'प्रथमः अध्यायः · पति-स्वरूपम् (Patimutu-nilai 1–10)',
    sanskritTranslationNote: EDITORIAL_NOTE,
  },
  'tvp-1-9': {
    sanskritTranslation:
      'विमुखेभ्यः उदासीन इव, अभिमुखेभ्यस्तु परम-हितकारी, छलरहितः पक्षपातशून्यश्च—तस्य नाम ‘शङ्करः’ इति प्रथितम्।',
    displayChapter: 'प्रथमः अध्यायः · पति-स्वरूपम् (Patimutu-nilai 1–10)',
    sanskritTranslationNote: EDITORIAL_NOTE,
  },
  'tvp-1-10': {
    sanskritTranslation:
      'सदा ध्यायतां हृदये निःसन्देहं चैतन्यरूपेण विद्यमानः सः जन्म-मरण-रूप-दीर्घ-रोगस्य अमोघम् औषधम् अस्ति।',
    displayChapter: 'प्रथमः अध्यायः · पति-स्वरूपम् (Patimutu-nilai 1–10)',
    sanskritTranslationNote: EDITORIAL_NOTE,
  },

  // ==================== ŚIVAPRAKĀŚAM ====================
  'spr-payiram': {
    sanskritTranslation:
      'परम-ज्योतिःस्वरूपः अनुग्रह-ज्ञानमूर्तिश्च भूत्वा, सर्वलोक-रक्षिण्या उमादेव्याः समक्षं, कोन्द्रै-पुष्प-अर्धचन्द्र-गङ्गा-फणिधर-शोभित-जटाजूटः सन्, भयानक-संसार-प्रवाह-निवृत्तये सभायां दिव्यं नृत्यं कुर्वतः नटराजस्य पादकमलानि शिरसा बुद्ध्या च वयं प्रणमामः।',
    displayChapter: 'प्रस्तावना · नटराज स्तुतिः (Praise of Naṭarāja)',
    sanskritTranslationNote: EDITORIAL_NOTE,
  },
  'spr-89': {
    sanskritTranslation:
      'अनन्तजन्मप्रदाः सञ्चितकर्मराशयः अग्नौ भृष्ट-बीजवत् क्षणात् नश्यन्ति; प्रारब्धकर्माणि शरीर-स्थित्या सह फलदानेन क्षीयन्ते; यदि च किञ्चित् आगामी कर्म उदेति, तर्हि सूर्यप्रकाश-पुरतः अन्धकारवत् ज्ञान-तेजसा भस्मीभवति।',
    displayChapter: 'सत्य-अधिकारः · कर्म-मल-निवृत्तिः (Uṇmai)',
    sanskritTranslationNote: EDITORIAL_NOTE,
  },
};

export {
  getDisplaySanskritTitle,
  getReadableChapterTitle,
  getReadableVerseText,
  isTranslatedFromTamil,
} from './granthaTextUtils';
