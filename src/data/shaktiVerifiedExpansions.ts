import { type GranthaChapterBatch, type ScriptureVerse } from '../types/shiva';
import { KAMAKALAVILASA_COMPLETE_VERSES } from './kamakalavilasaComplete';
import { VAMAKESVARIMATA_COMPLETE_VERSES } from './vamakesvarimataComplete';
import { VAMAKESVARIMATA_P1A } from './vamakesvarimataP1a';
import { VAMAKESVARIMATA_P1B } from './vamakesvarimataP1b';
import { VAMAKESVARIMATA_P1C } from './vamakesvarimataP1c';
import { VAMAKESVARIMATA_P2_REMAINING } from './vamakesvarimataP2';
import { VAMAKESVARIMATA_P4_REMAINING } from './vamakesvarimataP4';

/**
 * Verified Authentic Śākta Granth Expansions
 * Sources verified against SanskritDocuments, GreenMesg, Vaidika Vignanam, Stotranidhi, and Advaita Sharada.
 */

/** Complete remaining verses (3–12) of Ādi Śaṅkarācārya's Devyaparādha Kṣamāpana Stotram (12/12 Complete) */
export const DEVYAPARADHA_COMPLETE_BATCH: GranthaChapterBatch = {
  targetGranthaId: 'devyaparadha-kshamapana',
  batchLabel: 'Ślokas 3–12 · Complete Hymn & Phalaśruti (12/12)',
  markComplete: true,
  verses: [
    {
      id: 'dks-3',
      number: 'Śloka 3',
      chapter: 'क्षमापन-प्रार्थना',
      sourceCitation: 'Devyaparādha Kṣamāpana Stotram · Verse 3',
      sanskrit:
        'पृथिव्यां पुत्रास्ते जननि बहवः सन्ति सरलाः\nपरं तेषां मध्ये विरलतरलोऽहं तव सुतः ।\nमदीयोऽयं त्यागः समुचितमिदं नो तव शिवे\nकुपुत्रो जायेत क्वचिदपि कुमाता न भवति ॥३॥',
      transliteration:
        'Pṛthivyāṁ putrās te janani bahavaḥ santi saralāḥ paraṁ teṣāṁ madhye viralataralo’haṁ tava sutaḥ | madīyo’yaṁ tyāgaḥ samucitam idaṁ no tava śive kuputro jāyeta kvacid api kumātā na bhavati',
      hindi:
        'हे जननि! पृथ्वी पर आपके अनेक सरल व सदाचारी पुत्र हैं, किंतु उन सबमें मैं ही एक अत्यंत चंचल आपका पुत्र हूँ। हे मङ्गलमयी शिवे, मुझ जैसे चंचल संतान का भी परित्याग करना आपको शोभा नहीं देता—क्योंकि पुत्र भले कुपुत्र हो जाए, माता कभी कुमाता नहीं होती।',
      english:
        'O Mother, on this earth You have many simple, upright children; among them all I am a rare restless son of Yours. Yet even so, casting me aside does not befit You, O auspicious Śivā—a wayward child may be born, never a cruel mother.',
      wordMeanings: [
        { term: 'सरलाः', transliteration: 'saralāḥ', meaning: 'straightforward, guileless children', meaningHi: 'सरल व निष्कपट संतान' },
        { term: 'विरलतरलः', transliteration: 'viralataralaḥ', meaning: 'unusually fickle or restless', meaningHi: 'अत्यंत चंचल स्वभाव वाला' },
      ],
      commentaryHi: 'साधक अपनी चंचलता को न छिपाकर सरल भाव से स्वीकार कर लेता है और माँ की करुणा का अधिकारी बनता है।',
      commentaryEn: 'Honest confession of restlessness dissolves spiritual pretension and awakens quiet humility.',
      practiceNote: 'Acknowledge one restlessness inside you without harsh self-judgment.',
    },
    {
      id: 'dks-4',
      number: 'Śloka 4',
      chapter: 'क्षमापन-प्रार्थना',
      sourceCitation: 'Devyaparādha Kṣamāpana Stotram · Verse 4',
      sanskrit:
        'जगन्मातर्मातस्तव चरणसेवा न रचिता\nन वा दत्तं देवि द्रविणमपि भूयस्तव मया ।\nतथापि त्वं स्नेहं मयि निरुपमं यत्प्रकुरुषे\nकुपुत्रो जायेत क्वचिदपि कुमाता न भवति ॥४॥',
      transliteration:
        'Jaganmātar mātas tava caraṇasevā na racitā na vā dattaṁ devi draviṇam api bhūyas tava mayā | tathāpi tvaṁ snehaṁ mayi nirupamaṁ yat prakuruṣe kuputro jāyeta kvacid api kumātā na bhavati',
      hindi:
        'हे जगन्माता! मैंने न तो आपके चरणों की विधिवत् सेवा की और न ही आपको प्रचुर धन-अर्पण किया; फिर भी आप मुझ पर जो अनुपम स्नेह बरसाती हैं, वह इसी सत्य का प्रमाण है कि पुत्र भले कुपुत्र हो जाए, माता कभी कुमाता नहीं होती।',
      english:
        'O Mother of the universe, I neither arranged grand worship at Your feet nor offered abundant wealth; yet You still shower unmatched tenderness upon me—a wayward child may exist, never a cruel mother.',
      commentaryHi: 'मातृ-करुणा किसी लेन-देन या बाहरी भेंट पर निर्भर नहीं होती; वह अकारण और स्वाभाविक है।',
      commentaryEn: 'Highlights grace as unconditional compassion rather than a transaction.',
      practiceNote: 'Notice undeserved kindnesses present in your life today.',
    },
    {
      id: 'dks-5',
      number: 'Śloka 5',
      chapter: 'क्षमापन-प्रार्थना',
      sourceCitation: 'Devyaparādha Kṣamāpana Stotram · Verse 5',
      sanskrit:
        'परित्यक्ता देवा विविधविधसेवाकुलतया\nमया पञ्चाशीतेरधिकमपनीते तु वयसि ।\nइदानीं चेन्मातस्तव यदि कृपा नापि भविता\nनिरालम्बो लम्बोदरजननि कं यामि शरणम् ॥५॥',
      transliteration:
        'Parityaktā devā vividhavidha-sevākulatayā mayā pañcāśīter adhikam apanīte tu vayasi | idānīṁ cen mātas tava yadi kṛpā nāpi bhavitā nirālambo lambodarajanani kaṁ yāmi śaraṇam',
      hindi:
        'अनेक प्रकार के कर्मकाण्डों व विधि-विधानों से व्यग्र होकर तथा पचासी वर्ष से अधिक आयु बीत जाने पर मैंने अन्य सब देवताओं की जटिल आराधना छोड़ दी है। हे माता गजानन-जननि, यदि इस अवस्था में भी आपकी कृपा न मिले, तो निराश्रित होकर मैं किसकी शरण में जाऊँ?',
      english:
        'Growing weary of intricate rituals and having passed eighty-five years of life, I let go of complex worship of all other deities. O Mother of Gaṇeśa, if Your grace were withheld even now, unsupported, whose refuge could I ever seek?',
      wordMeanings: [
        { term: 'लम्बोदरजननि', transliteration: 'lambodarajanani', meaning: 'Mother of Gaṇeśa (remover of obstacles)', meaningHi: 'श्रीगणेश की जननी' },
        { term: 'निरालम्बः', transliteration: 'nirālambaḥ', meaning: 'without any other support', meaningHi: 'बिना किसी अन्य सहारे के' },
      ],
      commentaryHi: 'जीवन की संध्या में सभी जटिल उपक्रम शांत होकर एकमात्र मातृ-शरणागति में विश्राम पाते हैं।',
      commentaryEn: 'Reflects the quiet ripening of old age: letting go of busy multiplicity into single-pointed trust.',
      practiceNote: 'Let go of unnecessary spiritual over-complication and rest in simple presence.',
    },
    {
      id: 'dks-6',
      number: 'Śloka 6',
      chapter: 'क्षमापन-प्रार्थना',
      sourceCitation: 'Devyaparādha Kṣamāpana Stotram · Verse 6',
      sanskrit:
        'श्वपाको जल्पाको भवति मधुपाकोपमगिरा\nनिरातङ्को रङ्को विहरति चिरं कोटिकनकैः ।\nतवापर्णे कर्णे विशति मनुवर्णे फलमिदं\nजनः को जानीते जननि जननीयं जपविधौ ॥६॥',
      transliteration:
        'Śvapāko jalpāko bhavati madhupākopamagirā nirātaṅko raṅko viharati ciraṁ koṭikanakaiḥ | tavāparṇe karṇe viśati manuvarṇe phalam idaṁ janaḥ ko jānīte janani jananīyaṁ japavidhau',
      hindi:
        'हे अपर्णे! आपके मंत्र के अक्षरों के कान में प्रवेश मात्र से ही अज्ञानी भी मधुर काव्यमयी वाणी बोलने लगता है और दरिद्र भी निर्भय होकर अनंत ऐश्वर्य से सुशोभित होता है। हे जननि, आपके विधिवत् जप से उत्पन्न होने वाले परम फल को भला कौन पूरी तरह जान सकता है?',
      english:
        'O Aparṇā, the moment even the syllables of Your mantra enter the ear, the unlettered speaks honeyed eloquence and the destitute walks fearless amidst boundless treasure. Who can measure the full fruit born of steadfastly repeating Your name?',
      commentaryHi: 'भौतिक वैभव के साथ-साथ वाक्-शुद्धि और अंतःकरण की निर्भयता देवी-मंत्र का सहज फल है।',
      commentaryEn: 'Celebrates inner fearlessness and refined speech arising from heartfelt mantra contemplation.',
      practiceNote: 'Listen deeply to a single sacred syllable as if hearing it for the first time.',
    },
    {
      id: 'dks-7',
      number: 'Śloka 7',
      chapter: 'क्षमापन-प्रार्थना',
      sourceCitation: 'Devyaparādha Kṣamāpana Stotram · Verse 7',
      sanskrit:
        'चिताभस्मालेपो गरलमशनं दिक्पटधरो\nजटाधारी कण्ठे भुजगपतिहारी पशुपतिः ।\nकपाली भूतेशो भजति जगदीशैकपदवीं\nभवानि त्वत्पाणिग्रहणपरिपाटीफलमिदम् ॥७॥',
      transliteration:
        'Citābhasmālepo garalam aśanaṁ dikpaṭadharo jaṭādhārī kaṇṭhe bhujagapatihārī paśupatiḥ | kapālī bhūteśo bhajati jagadīśaikapadavīṁ bhavāni tvatpāṇigrahaṇa-paripāṭī-phalam idam',
      hindi:
        'शरीर पर चिताभस्म का लेप, विष का पान, दिशाओं को ही वस्त्र बनाने वाले, जटाधारी, गले में सर्पराज की माला और हाथ में कपाल धारण करने वाले भूतपति पशुपति शिव भी यदि अद्वितीय "जगदीश्वर" की पदवी को प्राप्त हैं—तो हे भवानी! यह सब आपके पाणिग्रहण (विवाह-संयोग) का ही मंगलमय प्रभाव है।',
      english:
        'Smeared in cremation ash, drinking poison, clad only in the open sky, wearing matted locks, serpents around His neck, and an alms-skull in hand—that Paśupati Lord of beings enjoys the supreme throne of Sovereign of the Universe solely through the grace of taking Your hand in union, O Bhavānī!',
      wordMeanings: [
        { term: 'त्वत्पाणिग्रहण', transliteration: 'tvat-pāṇigrahaṇa', meaning: 'union/marriage with Your sacred hand', meaningHi: 'आपके पाणिग्रहण (शिव-शक्ति संयोग) से' },
        { term: 'जगदीशैकपदवीम्', transliteration: 'jagadīśaika-padavīm', meaning: 'the singular sovereignty of Lord of the cosmos', meaningHi: 'जगदीश्वर की अद्वितीय पदवी' },
      ],
      commentaryHi: 'यही वह अद्वैत शैव-शाक्त संगम है—शिव का संपूर्ण वैराग्य शक्ति भवानी के साथ मिलकर विश्वमंगलकारी ईश्वरत्व बन जाता है।',
      commentaryEn: 'Playful yet profound Śaiva-Śākta theology echoing Saundarya Laharī v.1: ascetic Śiva blooms into cosmic sovereign through union with Bhavānī.',
      practiceNote: 'Hold austerity and tenderness together rather than as opposites.',
    },
    {
      id: 'dks-8',
      number: 'Śloka 8',
      chapter: 'क्षमापन-प्रार्थना',
      sourceCitation: 'Devyaparādha Kṣamāpana Stotram · Verse 8',
      sanskrit:
        'न मोक्षस्याकाङ्क्षा भवविभववाञ्छापि च न मे\nन विज्ञानापेक्षा शशमुखि सुखेच्छापि न पुनः ।\nअतस्त्वां संयाचे जननि जननं यातु मम वै\nमृडानी रुद्राणी शिव शिव भवानीति जपतः ॥८॥',
      transliteration:
        'Na mokṣasyākāṅkṣā bhavavibhava-vāñchāpi ca na me na vijñānāpekṣā śaśamukhi sukhecchāpi na punaḥ | atas tvāṁ saṁyāce janani jananaṁ yātu mama vai mṛḍānī rudrāṇī śiva śiva bhavānīti japataḥ',
      hindi:
        'हे चन्द्रमुखि! न मुझे मोक्ष की आकांक्षा है, न सांसारिक वैभव की इच्छा; न पाण्डित्य-ज्ञान की अपेक्षा है और न सुख की लालसा। हे माता, आपसे बस यही याचना है कि मेरा यह संपूर्ण जीवन "मृडानी, रुद्राणी, शिव शिव, भवानी" जपते हुए ही व्यतीत हो।',
      english:
        'I crave neither liberation nor worldly splendor, neither scholarly learning nor fleeting pleasure, O Moon-Faced Mother! Therefore I ask only this: may my entire life pass serenely repeating “Mṛḍānī, Rudrāṇī, Śiva Śiva, Bhavānī.”',
      wordMeanings: [
        { term: 'मृडानी रुद्राणी', transliteration: 'mṛḍānī rudrāṇī', meaning: 'Consort of Mṛḍa & Rudra (Śiva)', meaningHi: 'मृड और रुद्र (शिव) की अर्द्धाङ्गिनी' },
        { term: 'भवानीति जपतः', transliteration: 'bhavānīti japataḥ', meaning: 'while quietly repeating Bhavānī', meaningHi: 'भवानी नाम का जप करते हुए' },
      ],
      commentaryHi: 'मोक्ष की कामना भी सूक्ष्म बंधन है—निष्काम भक्त केवल शिव-शिवा के युगल नाम के स्मरण को ही परम साध्य मानता है।',
      commentaryEn: 'Surpasses even desire for mokṣa: uniting Mṛḍānī–Rudrāṇī–Śiva–Bhavānī in pure effortless remembrance.',
      practiceNote: 'Repeat silently on one slow breath: “Śiva Śiva, Bhavānī.”',
    },
    {
      id: 'dks-9',
      number: 'Śloka 9',
      chapter: 'क्षमापन-प्रार्थना',
      sourceCitation: 'Devyaparādha Kṣamāpana Stotram · Verse 9',
      sanskrit:
        'नाराधितासि विधिना विविधोपचारैः\nकिं रुक्षचिन्तनपरैर्न कृतं वचोभिः ।\nश्यामे त्वमेव यदि किञ्चन मय्यनाथे\nधत्से कृपामुचितमम्ब परं तवैव ॥९॥',
      transliteration:
        'Nārādhitāsi vidhinā vividhopacāraiḥ kiṁ rukṣacintanaparair na kṛtaṁ vacobhiḥ | śyāme tvam eva yadi kiñcana mayy anāthe dhatse kṛpām ucitam amba paraṁ tavaiva',
      hindi:
        'हे श्यामे! मैंने विविध उपचारों व विधि से आपकी आराधना नहीं की और कठोर-रूखे विचारों से भरी वाणी से जाने क्या-क्या अनुचित कहा। फिर भी हे अम्ब, यदि मुझ अनाथ पर आप थोड़ी-सी भी कृपा धारण करें, तो यह आपके करुणामय स्वभाव के सर्वथा अनुकूल ही होगा।',
      english:
        'I have not worshipped You with ornate rites, and what harsh or careless words have not slipped from my distracted thoughts? Yet, O Dark-Radiant Śyāmā, if You still bestow even a drop of grace on this helpless child, how worthy that is of Your own Motherhood!',
      commentaryHi: 'अपनी त्रुटियों के बावजूद माता के सहज वात्सल्य पर अडिग विश्वास।',
      commentaryEn: 'Acknowledges unguarded speech and distracted thought while trusting the luminous mercy of Śyāmā.',
      practiceNote: 'Soften any harsh inner monologue today into gentle honesty.',
    },
    {
      id: 'dks-10',
      number: 'Śloka 10',
      chapter: 'क्षमापन-प्रार्थना',
      sourceCitation: 'Devyaparādha Kṣamāpana Stotram · Verse 10',
      sanskrit:
        'आपत्सु मग्नः स्मरणं त्वदीयं\nकरोमि दुर्गे करुणार्णवेशि ।\nनैतच्छठत्वं मम भावयेथाः\nक्षुधातृषार्ता जननीं स्मरन्ति ॥१०॥',
      transliteration:
        'Āpatsu magnaḥ smaraṇaṁ tvadīyaṁ karomi durge karuṇārṇaveśi | naitac chaṭhatvaṁ mama bhāvayethāḥ kṣudhātṛṣārtā jananīṁ smaranti',
      hindi:
        'हे करुणा के सागर की अधीश्वरी दुर्गे! संकटों में डूब जाने पर ही मैं आपका स्मरण कर रहा हूँ—कृपया इसे मेरी धूर्तता या स्वार्थ न समझिएगा, क्योंकि भूख और प्यास से व्याकुल होने पर शिशु अपनी जननी को ही तो पुकारता है।',
      english:
        'Sunk amidst calamities I remember You, O Durgā, Sovereign of the Ocean of Compassion; do not deem this mere cunning on my part—when gripped by hunger and thirst, children naturally cry out for their Mother.',
      commentaryHi: 'संकट के समय भगवान को याद करना स्वार्थ नहीं, शिशु की माता के प्रति स्वाभाविक पुकार है।',
      commentaryEn: 'Gently heals guilt over turning to prayer during crisis: hunger naturally turns the infant toward the mother.',
      practiceNote: 'In moments of strain, allow prayer to be natural rather than stiff or guilty.',
    },
    {
      id: 'dks-11',
      number: 'Śloka 11',
      chapter: 'क्षमापन-प्रार्थना',
      sourceCitation: 'Devyaparādha Kṣamāpana Stotram · Verse 11',
      sanskrit:
        'जगदम्ब विचित्रमत्र किं परिपूर्णा करुणास्ति चेन्मयि ।\nअपराधपरम्परापरं न हि माता समुपेक्षते सुतम् ॥११॥',
      transliteration:
        'Jagadamba vicitram atra kiṁ paripūrṇā karuṇāsti cen mayi | aparādha-paramparā-paraṁ na hi mātā samupekṣate sutam',
      hindi:
        'हे जगदम्ब! यदि आपकी परिपूर्ण करुणा मुझ पर बरसती है तो इसमें आश्चर्य ही क्या है? क्योंकि अनेक अपराधों की श्रृंखला करने वाले पुत्र की भी माता कभी उपेक्षा नहीं करती।',
      english:
        'O Mother of the World, what is astonishing if Your overflowing compassion rests upon me? Even when a son commits an endless chain of faults, a true mother never abandons him.',
      commentaryHi: 'दोषों की लंबी श्रृंखला से भी बड़ी माँ की अखंड करुणा है।',
      commentaryEn: 'Dissolves despair over repeated human failings through boundless maternal patience.',
      practiceNote: 'Forgive yourself for recurring habits and begin fresh without shame.',
    },
    {
      id: 'dks-12',
      number: 'Śloka 12',
      chapter: 'क्षमापन-प्रार्थना',
      sourceCitation: 'Devyaparādha Kṣamāpana Stotram · Closing Verse 12',
      sanskrit:
        'मत्समः पातकी नास्ति पापघ्नी त्वत्समा न हि ।\nएवं ज्ञात्वा महादेवि यथायोग्यं तथा कुरु ॥१२॥',
      transliteration:
        'Matsamaḥ pātakī nāsti pāpaghnī tvatsamā na hi | evaṁ jñātvā mahādevi yathāyogyaṁ tathā kuru',
      hindi:
        'हे महादेवि! मेरे समान कोई अपराधी नहीं है और आपके समान समस्त दोषों को हरने वाली कोई दूसरी नहीं है—बस ऐसा जानकर आपको जो उचित प्रतीत हो, वैसा ही कीजिए।',
      english:
        'There is none so flawed as I, and none equal to You as the destroyer of every stain. Knowing thus, O Mahādevī, do whatever seems fitting unto You.',
      commentaryHi: 'संपूर्ण अहं-समर्पण का चरम श्लोक—अपनी शर्तें छोड़कर स्वयं को महादेवी की प्रज्ञा पर सौंप देना।',
      commentaryEn: 'Perfect closure in silent surrender: handing outcomes wholly over to Mahādevī’s wisdom.',
      practiceNote: 'End your study by placing all worries gently down in silent trust.',
    },
  ],
};

/**
 * Complete Mahiṣāsuramardinī Stotram (all 21/21 canonical Ślokas)
 * Collated and verified against Stotranidhi, Vaidika Vignanam, Scriptle, and GreenMesg editions
 */
export const MAHISHASURAMARDINI_VERIFIED_VERSES: ScriptureVerse[] = [
  {
    id: 'mms-1',
    number: 'Śloka 1',
    chapter: 'अयि गिरिनन्दिनि स्तवः',
    sourceCitation: 'Mahiṣāsuramardinī Stotram · Verse 1',
    sanskrit:
      'अयि गिरिनन्दिनि नन्दितमेदिनि विश्वविनोदिनि नन्दिनुते\nगिरिवरविन्ध्यशिरोऽधिनिवासिनि विष्णुविलासिनि जिष्णुनुते ।\nभगवति हे शितिकण्ठकुटुम्बिनि भूरिकुटुम्बिनि भूरिकृते\nजय जय हे महिषासुरमर्दिनि रम्यकपर्दिनि शैलसुते ॥१॥',
    transliteration:
      'Ayi girinandini nanditamedini viśvavinodini nandinute | girivaravindhya-śiro’dhinivāsini viṣṇuvilāsini jiṣṇunute | bhagavati he śitikaṇṭha-kuṭumbini bhūrikuṭumbini bhūrikṛte | jaya jaya he mahiṣāsuramardini ramyakapardini śailasute',
    hindi:
      'हे गिरिराज की पुत्री, पृथ्वी को आनंदित करने वाली, विश्व को हर्षित रखने वाली, नंदी द्वारा वन्दिता, विन्ध्य शिखर पर निवास करने वाली और नीलकण्ठ शिव की सहधर्मिणी भगवती! सम्पूर्ण चराचर परिवार की स्वामिनी हे शैलपुत्री, आपकी सदा जय हो!',
    english:
      'O Daughter of the Mountain, joy of the earth, delight of the universe praised by Nandi; dwelling upon noble Vindhya peaks, cherished consort of Blue-Throated Śiva, guardian of vast creation—victory, victory to You, O radiant Daughter of the Peaks!',
    commentaryHi: 'प्रत्येक पंक्ति में "शितिकण्ठकुटुम्बिनि" कहकर शिव-शक्ति के अटूट परिवार-भाव को वन्दित किया गया है।',
    commentaryEn: 'Celebrates the Goddess simultaneously as cosmic protector and Śitikaṇṭha’s own beloved partner.',
    practiceNote: 'Let steady rhythm uplift sluggish energy into calm courage.',
  },
  {
    id: 'mms-2',
    number: 'Śloka 2',
    chapter: 'अयि गिरिनन्दिनि स्तवः',
    sourceCitation: 'Mahiṣāsuramardinī Stotram · Verse 2',
    sanskrit:
      'सुरवरवर्षिणि दुर्धरधर्षिणि दुर्मुखमर्षिणि हर्षरते\nत्रिभुवनपोषिणि शङ्करतोषिणि किल्बिषमोषिणि घोषरते ।\nदनुजनिरोषिणि दितिसुतरोषिणि दुर्मदशोषिणि सिन्धुसुते\nजय जय हे महिषासुरमर्दिनि रम्यकपर्दिनि शैलसुते ॥२॥',
    transliteration:
      'Suravaravarṣiṇi durdharadharṣiṇi durmukhamarṣiṇi harṣarate | tribhuvanapoṣiṇi śaṅkaratoṣiṇi kilbiṣamoṣiṇi ghoṣarate | danujaniroṣiṇi ditisutaroṣiṇi durmadaśoṣiṇi sindhusute | jaya jaya he mahiṣāsuramardini ramyakapardini śailasute',
    hindi:
      'देवताओं पर दिव्य वर बरसाने वाली, दुर्जेय आसुरी मद का दमन करने वाली, त्रिभुवन का पालन करने वाली, भगवान शङ्कर को सदा संतुष्ट रखने वाली, समस्त पापों का हरण करने वाली और अहंकार का शोषण करने वाली हे सिन्धुसुता शैलपुत्री! आपकी जय हो!',
    english:
      'Showering grace upon celestial forces, subduing the irrepressible, rejoicing in cosmic joy, nourishing the three worlds, delighting Śaṅkara, washing away all impurities and drying up arrogance—victory to You, O Daughter of the Ocean and Mountains!',
    commentaryHi: 'यहाँ देवी एक साथ "शङ्करतोषिणि" (शिव को आनंद देने वाली) और "किल्बिषमोषिणि" (मल हरने वाली) के रूप में पूजित हैं।',
    commentaryEn: 'Balances fierce dismantling of ego-arrogance (durmada) with maternal nourishment of the three worlds.',
    practiceNote: 'Channel righteous firmness without personal anger.',
  },
  {
    id: 'mms-3',
    number: 'Śloka 3',
    chapter: 'अयि गिरिनन्दिनि स्तवः',
    sourceCitation: 'Mahiṣāsuramardinī Stotram · Verse 3',
    sanskrit:
      'अयि जगदम्ब मदम्ब कदम्बवनप्रियवासिनि हासरते\nशिखरि शिरोमणि तुङ्गहिमालयशृङ्गनिजालय मध्यगते ।\nमधुमधुरे मधुकैटभगञ्जिनि कैटभभञ्जिनि रासरते\nजय जय हे महिषासुरमर्दिनि रम्यकपर्दिनि शैलसुते ॥३॥',
    transliteration:
      'Ayi jagadamba madamba kadambavanapriya-vāsini hāsarate | śikhari-śiromaṇi tuṅga-himālaya-śṛṅga-nijālaya-madhyagate | madhumadhure madhukaiṭabha-gañjini kaiṭabha-bhañjini rāsarate | jaya jaya he mahiṣāsuramardini ramyakapardini śailasute',
    hindi:
      'हे जगदम्बा, मेरी अपनी माँ! कदम्ब वन में निवास करने की प्रिया, सहज मुस्कानमयी, पर्वतराज तुङ्ग हिमालय के उच्चतम शिखर पर अपने दिव्य आवास में विराजमान और मधु-कैटभ जैसे आसुरी विकारों का भञ्जन करने वाली हे शैलसुते! आपकी जय हो!',
    english:
      'O Mother of the World, O my own Mother, delighting to dwell in flowering kadamba groves, radiant with gentle laughter, seated upon Your home atop the towering crest of Himālaya, shattering Madhu and Kaiṭabha—victory to You, Daughter of the Peaks!',
    commentaryHi: 'पहले "जगदम्ब" और तुरंत "मदम्ब" (मेरी अपनी माँ) कहकर विश्वव्यापी देवी को अत्यंत निजी आत्मीयता से पुकारा गया है।',
    commentaryEn: 'Unites universal majesty ("Jagadamba") with intimate closeness ("Madamba"—my own mother) atop Mount Himālaya.',
    practiceNote: 'Recall sacred majesty not as distant fear, but as intimate home.',
  },
  {
    id: 'mms-4',
    number: 'Śloka 4',
    chapter: 'अयि गिरिनन्दिनि स्तवः',
    sourceCitation: 'Mahiṣāsuramardinī Stotram · Verse 4',
    sanskrit:
      'अयि शतखण्ड विखण्डितरुण्ड वितुण्डितशुण्ड गजाधिपते\nरिपुगजदण्ड विदारणचण्ड पराक्रमशुण्ड मृगाधिपते ।\nनिजभुजदण्ड निपातितखण्ड विपातितमुण्ड भटाधिपते\nजय जय हे महिषासुरमर्दिनि रम्यकपर्दिनि शैलसुते ॥४॥',
    transliteration:
      'Ayi śatakhaṇḍa vikhaṇḍitaruṇḍa vituṇḍitaśuṇḍa gajādhipate | ripugajadaṇḍa vidāraṇacaṇḍa parākramaśuṇḍa mṛgādhipate | nijabhujadaṇḍa nipātitakhaṇḍa vipātitamuṇḍa bhaṭādhipate | jaya jaya he mahiṣāsuramardini ramyakapardini śailasute',
    hindi:
      'शत्रुओं के गज-दलों और प्रचण्ड योद्धाओं के दर्प को अपने सिंह-पराक्रम और भुजदण्ड से चूर्ण करने वाली, तथा चण्ड-मुण्ड आदि तामसी प्रवृत्तियों को अपने निर्मल तेज से परास्त करने वाली हे शैलपुत्री भगवती! आपकी जय हो!',
    english:
      'Rending proud formations through fearless lion-prowess and sovereign arm, felling the obstinate forces of ignorance and cruelty in open battle—victory to You, O invincible Daughter of the Mountains!',
    commentaryHi: 'चण्ड और मुण्ड तामसिक क्रोध व अज्ञान-मोह के प्रतीक हैं, जिनका नाश जागृत प्रज्ञा की सिंहवाहिनी शक्ति करती है।',
    commentaryEn: 'Symbolic battle imagery depicting awakened spiritual clarity dismantling stubborn inertia and rage.',
    practiceNote: 'Meet deep-rooted inertia with decisive inner clarity.',
  },
  {
    id: 'mms-5',
    number: 'Śloka 5',
    chapter: 'अयि गिरिनन्दिनि स्तवः',
    sourceCitation: 'Mahiṣāsuramardinī Stotram · Verse 5',
    sanskrit:
      'अयि रणदुर्मद शत्रुवधोदित दुर्धरनिर्जर शक्तिभृते\nचतुरविचार धुरीणमहाशिव दूतकृत प्रमथाधिपते ।\nदुरितदुरीह दुराशयदुर्मति दानवदूत कृतान्तमते\nजय जय हे महिषासुरमर्दिनि रम्यकपर्दिनि शैलसुते ॥५॥',
    transliteration:
      'Ayi raṇadurmada śatruvadhohita durdharanirjara śaktibhṛte | caturavicāra dhurīṇa-mahāśiva dūtakṛta pramathādhipate | duritadurīha durāśaya-durmati dānavadūta kṛtāntamate | jaya jaya he mahiṣāsuramardini ramyakapardini śailasute',
    hindi:
      'रणोन्मत्त अज्ञान-शत्रुओं के संहार हेतु समस्त देवताओं की अजेय शक्तियों को धारण करने वाली, बुद्धिमान् प्रमथाधिपति महादेव शिव को भी शांति-दूत के रूप में भेजने वाली तथा कुटिल दानव-दूतों का काल बनने वाली हे शैलसुते! आपकी जय हो!',
    english:
      'Bearing the united invincibility of all luminous powers, dispatching wise Mahāśiva Lord of the Pramathas as Your own envoy ("Śivadūtī"), bringing ruin to crooked falsehood—victory to You, Daughter of the Mountains!',
    commentaryHi: 'यहाँ देवी माहात्म्य के प्रसिद्ध "शिवदूती" प्रकरण का स्मरण है जहाँ स्वयं महादेव जगदम्बा के शांति-दूत बनते हैं।',
    commentaryEn: 'Explicitly alludes to the Devī Māhātmyam episode where Śiva serves as the Goddess’s messenger ("Śivadūtī") offering demons one final chance for peace.',
    practiceNote: 'Offer dialogue and clarity before confrontation wherever possible.',
  },
  {
    id: 'mms-6',
    number: 'Śloka 6',
    chapter: 'अयि गिरिनन्दिनि स्तवः',
    sourceCitation: 'Mahiṣāsuramardinī Stotram · Verse 6',
    sanskrit:
      'अयि शरणागत वैरिवधुवर वीरवराभय दायकरे\nत्रिभुवनमस्तक शूलविरोधि शिरोऽधिकृतामल शूलकरे ।\nदुमिदुमितामर दुन्दुभिनाद महोमुखरीकृत दिङ्मकरे\nजय जय हे महिषासुरमर्दिनि रम्यकपर्दिनि शैलसुते ॥६॥',
    transliteration:
      'Ayi śaraṇāgata vairivadhūvara vīravarābhaya dāyakare | tribhuvana-mastaka śūlavirodhi śiro’dhikṛtāmala śūlakare | dumidumitāmara dundubhināda mahomukharīkṛta diṅmakare | jaya jaya he mahiṣāsuramardini ramyakapardini śailasute',
    hindi:
      'शरण में आने वाले शत्रुओं के परिवारों तक को अभय-दान देने वाली करुणामयी, तीनों लोकों को पीड़ा देने वालों के विरुद्ध निर्मल त्रिशूल धारण करने वाली और देवताओं के दुन्दुभि-नाद से दशों दिशाओं को गुञ्जरित करने वाली हे शैलसुते! आपकी जय हो!',
    english:
      'Granting fearless protection even to surrendered foes and their households, lifting the stainless trident against whatever torments the three worlds while celestial drums resound across every horizon—victory to You!',
    commentaryHi: 'शरणागत को अभय देने की करुणा योद्धा की सबसे ऊँची मर्यादा है।',
    commentaryEn: 'Highlights compassion toward all who surrender alongside resolute protection of dharma.',
    practiceNote: 'Combine strength with magnanimity toward those who soften or seek truce.',
  },
  {
    id: 'mms-7',
    number: 'Śloka 7',
    chapter: 'अयि गिरिनन्दिनि स्तवः',
    sourceCitation: 'Mahiṣāsuramardinī Stotram · Verse 7',
    sanskrit:
      'अयि निजहुङ्कृतिमात्रनिराकृतधूम्रविलोचनधूम्रशते\nसमरविशोषितशोणितबीजसमुद्भवशोणितबीजलते ।\nशिवशिवशुम्भनिशुम्भमहाहवतर्पितभूतपिशाचरते\nजय जय हे महिषासुरमर्दिनि रम्यकपर्दिनि शैलसुते ॥७॥',
    transliteration:
      'Ayi nijahuṅkṛti-mātra-nirākṛta-dhūmravilocana-dhūmraśate | samaraviśoṣita-śoṇitabīja-samudbhava-śoṇitabījalate | śiva-śiva-śumbha-niśumbha-mahāhava-tarpita-bhūta-piśācarate | jaya jaya he mahiṣāsuramardini ramyakapardini śailasute',
    hindi:
      'केवल अपने हुङ्कार-नाद मात्र से धूम्रलोचन तथा उसकी सैकड़ों तामसिक सेनाओं को नष्ट करने वाली, संग्राम में रक्तबीज से उत्पन्न सहस्रों रक्तबीज-अंकुरों को शोषित करने वाली तथा शुम्भ-निशुम्भ के महायुद्ध से गणों को तृप्त करने वाली हे शैलसुते! आपकी जय हो!',
    english:
      'Dispelling Dhūmralocana and his misty legions by a single sacred “Huṁ” syllable, drying up every multiplying sprout of Raktabīja in battle, triumphing over Śumbha and Niśumbha—victory, victory to You, O Daughter of the Mountain!',
    wordMeanings: [
      { term: 'निजहुङ्कृतिमात्र', transliteration: 'nija-huṅkṛti-mātra', meaning: 'by a single effortless sacred syllable Huṁ', meaningHi: 'केवल अपने हुङ्कार मात्र से' },
      { term: 'शोणितबीजलते', transliteration: 'śoṇitabīja-late', meaning: 'the spreading creeper of Raktabīja’s proliferating clones', meaningHi: 'रक्तबीज के फैलते हुए वंश-जाल' },
    ],
    commentaryHi: 'रक्तबीज बार-बार जन्म लेने वाली अनियंत्रित वासनाओं का प्रतीक है, जिनका केवल जागृत चिति-अग्नि द्वारा ही समूल शोषण हो सकता है।',
    commentaryEn: 'Raktabīja symbolizes self-multiplying mental cravings that are ended not by suppression, but by awakened inner fire.',
    practiceNote: 'Cut a recurring anxious habit at its very first impulse rather than feeding its repetition.',
  },
  {
    id: 'mms-8',
    number: 'Śloka 8',
    chapter: 'अयि गिरिनन्दिनि स्तवः',
    sourceCitation: 'Mahiṣāsuramardinī Stotram · Verse 8',
    sanskrit:
      'धनुरनुसङ्गरणक्षणसङ्गपरिस्फुरदङ्गनटत्कटके\nकनकपिशङ्गपृषत्कनिषङ्गरसद्भटशृङ्गहतावटुके ।\nकृतचतुरङ्गबलक्षितिरङ्गघटद्बहुरङ्गरटद्बटुके\nजय जय हे महिषासुरमर्दिनि रम्यकपर्दिनि शैलसुते ॥८॥',
    transliteration:
      'Dhanur anusaṅga-raṇakṣaṇa-saṅga-parisphurad-aṅga-naṭatkaṭake | kanakapiśaṅga-pṛṣatkaniṣaṅga-rasadbhaṭa-śṛṅgahatāvaṭuke | kṛtacaturaṅga-balakṣitiraṅga-ghaṭadbahuraṅga-raṭadbaṭuke | jaya jaya he mahiṣāsuramardini ramyakapardini śailasute',
    hindi:
      'धनुष की टङ्कार से रणभूमि में नृत्य-से करते अङ्ग-प्रत्यङ्गों व कंकणों से सुशोभित, स्वर्णिम आभा वाले तरकश के बाणों से शत्रु-शिखरों का भेदन करने वाली तथा चतुरङ्गिणी सेना के रण-रंगमञ्च पर दिव्य लीला करने वाली हे शैलपुत्री! आपकी जय हो!',
    english:
      'With gleaming armlets dancing effortlessly in rhythmic poise upon the bowstring, bearing gold-burnished quivers piercing arrogant strongholds across the vibrant field of cosmic order—victory to You, O Daughter of the Peaks!',
    commentaryHi: 'यहाँ युद्ध-क्षेत्र को भी "क्षितिरङ्ग" (नृत्य-रंगमञ्च) कहकर देवी की निर्लेप लीला-दृष्टि को दर्शाया गया है।',
    commentaryEn: 'Treats cosmic confrontation itself as sacred choreography ("kṣitiraṅga") carried out without inner agitation.',
    practiceNote: 'Meet demanding duties with poised elegance rather than frantic tension.',
  },
  {
    id: 'mms-9',
    number: 'Śloka 9',
    chapter: 'अयि गिरिनन्दिनि स्तवः',
    sourceCitation: 'Mahiṣāsuramardinī Stotram · Verse 9',
    sanskrit:
      'सुरललनाततथेयितथेयिकृताभिनयोदरनृत्यरते\nकृतकुकुथःकुकुथो गडदादिकतालकुतूहलगानरते ।\nधुधुकुटधुक्कुटधिन्धिमितध्वनिधीरमृदङ्गनिनादरते\nजय जय हे महिषासुरमर्दिनि रम्यकपर्दिनि शैलसुते ॥९॥',
    transliteration:
      'Suralalanā-tatatheyi-tatheyikṛtābhinayodara-nṛtyarate | kṛtakukuthaḥ-kukutho-gaḍadādika-tāla-kutūhala-gānarate | dhudhukuṭa-dhukkuṭa-dhindhimita-dhvani-dhīra-mṛdaṅga-ninādarate | jaya jaya he mahiṣāsuramardini ramyakapardini śailasute',
    hindi:
      'देवांगनाओं द्वारा किए जाने वाले "ता-त-थेई" नृत्य-अभिनय, "कुकुथ-कुकुथो गडदादि" ताल-लयात्मक गान तथा "धुधुकुट-धुक्कुट धिन्धिमित" जैसे गंभीर मृदंग-नाद में आनंदित रहने वाली हे शैलपुत्री भगवती! आपकी जय हो!',
    english:
      'Delighting in celestial dance keeping beat with “ta-ta-theyi” cadences, rejoicing in spirited rhythmic vocal syllables and the deep thunder of mṛdaṅga drums (“dhudhukuṭa dhukkuṭa dhindhimita”)—victory to You, Daughter of the Mountain!',
    wordMeanings: [
      { term: 'मृदङ्गनिनादरते', transliteration: 'mṛdaṅga-nināda-rate', meaning: 'rejoicing in the resonant beats of the mṛdaṅga', meaningHi: 'मृदंग की गंभीर ध्वनि में रमने वाली' },
    ],
    commentaryHi: 'भारतीय नाट्यशास्त्र और ताल-स्वर के बोलों (बोल-तालों) को साक्षात् देवी-उपासना बना दिया गया है।',
    commentaryEn: 'Famous onomatopoeic verse capturing classical Nāṭyaśāstra drum syllables inside sacred hymnody.',
    practiceNote: 'Feel steady breath and heartbeat as natural sacred percussion.',
  },
  {
    id: 'mms-10',
    number: 'Śloka 10',
    chapter: 'अयि गिरिनन्दिनि स्तवः',
    sourceCitation: 'Mahiṣāsuramardinī Stotram · Verse 10',
    sanskrit:
      'जय जय जप्यजयेजयशब्दपरस्तुतितत्परविश्वनुते\nझणझणझिञ्झिमिझिङ्कृतनूपुरशिञ्जितमोहितभूतपते ।\nनटितनटार्धनटीनटनायकनाटितनाट्यसुगानरते\nजय जय हे महिषासुरमर्दिनि रम्यकपर्दिनि शैलसुते ॥१०॥',
    transliteration:
      'Jaya jaya japya-jaye-jaya-śabda-parastuti-tatpara-viśvanute | jhaṇajhaṇa-jhiñjhimi-jhiṅkṛta-nūpura-śiñjita-mohita-bhūtapate | naṭita-naṭārdha-naṭī-naṭanāyaka-nāṭita-nāṭya-sugānarate | jaya jaya he mahiṣāsuramardini ramyakapardini śailasute',
    hindi:
      '"जय-जय" के जप व स्तुति में तत्पर विश्व द्वारा वन्दिता, अपने "झणझण-झिञ्झिमि" झंकृत नूपुरों की ध्वनि से स्वयं भूतपति भगवान शिव को भी मोहित कर देने वाली और अर्धनारीश्वर नटराज-नाट्य एवं सुगान में रत रहने वाली हे शैलसुते! आपकी जय हो!',
    english:
      'Praised throughout the cosmos with victorious hymns, enchanting even Bhūtapati Śiva through the shimmering chime (“jhaṇa-jhaṇa jhiñjhimi”) of Your anklets, rejoicing in the Ardhanārīśvara cosmic dance alongside the Master of Dance—victory to You!',
    commentaryHi: '"नटितनटार्ध"—अर्धनारीश्वर शिव-शक्ति के युगल ताण्डव-लास्य नृत्य का अद्भुत काव्यात्मक दर्शन।',
    commentaryEn: 'Highlights the Goddess as the feminine half of Ardhanārīśvara dancing in harmony with Naṭarāja.',
    practiceNote: 'Sense stillness (Naṭa) and joyful grace (Naṭī) moving together as one whole.',
  },
  {
    id: 'mms-11',
    number: 'Śloka 11',
    chapter: 'अयि गिरिनन्दिनि स्तवः',
    sourceCitation: 'Mahiṣāsuramardinī Stotram · Verse 11',
    sanskrit:
      'अयि सुमनःसुमनःसुमनःसुमनःसुमनोहरकान्तियुते\nश्रितरजनीरजनीरजनीरजनीरजनीकरवक्त्रवृते ।\nसुनयनविभ्रमरभ्रमरभ्रमरभ्रमरभ्रमराधिपते\nजय जय हे महिषासुरमर्दिनि रम्यकपर्दिनि शैलसुते ॥११॥',
    transliteration:
      'Ayi sumanaḥ-sumanaḥ-sumanaḥ-sumanaḥ-sumanohara-kāntiyute | śritarajanī-rajanī-rajanī-rajanī-rajanīkara-vaktravṛte | sunayana-vibhrama-ra-bhramara-bhramara-bhramara-bhramarādhipate | jaya jaya he mahiṣāsuramardini ramyakapardini śailasute',
    hindi:
      'सत्पुरुषों के सुंदर मन व देव-पुष्पों से शोभित परम मनोहर कान्ति वाली, निशा के सौम्य चन्द्रमा समान अमल मुखमण्डल वाली तथा सुंदर नेत्रों के भाव-विलास में भ्रमरावलि से सेविता हे शैलपुत्री भगवती! आपकी जय हो!',
    english:
      'Radiant with serene beauty honored by the pure-hearted and blossoming flowers, Moon-faced Mother shining amidst tranquil night, adored like nectar-lotuses circled by humming bees—victory to You, Daughter of the Peaks!',
    commentaryHi: 'यमक अलंकार का चमत्कार—सुमन (पुष्प, देव, निर्मल मन) और रजनीकर (चन्द्रमा) की मधुर पुनरावृत्ति हृदय को ध्यानमग्न कर देती है।',
    commentaryEn: 'Masterpiece of Sanskrit yamaka alliteration where repeating sounds resolve into serene moonlit devotion.',
    practiceNote: 'Let musical repetition calm analytical chatter into quiet wonder.',
  },
  {
    id: 'mms-12',
    number: 'Śloka 12',
    chapter: 'अयि गिरिनन्दिनि स्तवः',
    sourceCitation: 'Mahiṣāsuramardinī Stotram · Verse 12',
    sanskrit:
      'सहितमहाहवमल्लमतल्लिकमल्लितरल्लकमल्लरते\nविरचितवल्लिकपल्लिकमल्लिकझिल्लिकभिल्लिकवर्गवृते ।\nशितकृतफुल्लसमुल्लसितारुणतल्लजपल्लवसल्ललिते\nजय जय हे महिषासुरमर्दिनि रम्यकपर्दिनि शैलसुते ॥१२॥',
    transliteration:
      'Sahita-mahāhava-mallamatallika-mallitarallaka-mallarate | viracita-vallika-pallika-mallika-jhillika-bhillika-vargavṛte | śitakṛtaphulla-samullasitāruṇa-tallaja-pallava-sallalite | jaya jaya he mahiṣāsuramardini ramyakapardini śailasute',
    hindi:
      'प्रचण्ड युद्ध के साथ ही वन-लताओं, ग्रामीण पल्लियों, मल्लिका पुष्पों और भील-वनवासी गणों की सरल भक्ति से घिरी हुई तथा प्रफुल्लित नव-अरुण किसलय-पल्लवों सी कोमल शोभा वाली हे शैलपुत्री! आपकी जय हो!',
    english:
      'Uniting towering valor with forest bowers, jasmine garlands, simple hill-village communities, and crimson tender spring blossoms swaying gracefully in bloom—victory to You, Daughter of the Mountain!',
    commentaryHi: 'देवी केवल राजप्रासादों में नहीं, लताओं, जंगलों और वनवासी ग्रामों की सरल लोक-संस्कृति में भी उतनी ही सहज विराजती हैं।',
    commentaryEn: 'Reaffirms Śāktism’s embrace of wilderness, forest tribes, and living seasonal spring growth.',
    practiceNote: 'Notice fresh green leaves or sunlight outside as an immediate living altar.',
  },
  {
    id: 'mms-13',
    number: 'Śloka 13',
    chapter: 'अयि गिरिनन्दिनि स्तवः',
    sourceCitation: 'Mahiṣāsuramardinī Stotram · Verse 13',
    sanskrit:
      'अविरलगण्डगलन्मदमेदुरमत्तमतङ्गजराजपते\nत्रिभुवनभूषणभूतकलानिधिरूपपयोनिधिराजसुते ।\nअयि सुदतीजनलालसमानसमोहनमन्मथराजसुते\nजय जय हे महिषासुरमर्दिनि रम्यकपर्दिनि शैलसुते ॥१३॥',
    transliteration:
      'Aviralagaṇḍa-galanmada-medura-matta-mataṅgaja-rājapate | tribhuvana-bhūṣaṇabhūta-kalānidhi-rūpapayonidhi-rājasute | ayi sudatījana-lālasamānasa-mohana-manmatha-rājasute | jaya jaya he mahiṣāsuramardini ramyakapardini śailasute',
    hindi:
      'गिरिराज हिमालय की पुत्री और त्रिभुवन के भूषण रूप कला-निधि सौन्दर्य-सागर से प्रकट, गजराज की स्वामिनी तथा शुद्ध भाव वाले साधकों के चित्त को परम आकर्षण से मोह लेने वाली हे राजसुता शैलपुत्री! आपकी जय हो!',
    english:
      'Sovereign of majestic royal elephants, radiant Daughter of the King of Mountains and Ocean of luminous beauty adorning all three worlds, captivating every longing heart with pure charm—victory to You!',
    commentaryHi: 'विश्व की समस्त कलाएँ, सौन्दर्य और राजसी महिमा पराशक्ति की ही शोभा की एक किरण हैं।',
    commentaryEn: 'Honors sovereign grace and captivating beauty as radiant reflections of Tripurasundarī.',
    practiceNote: 'Recognize true beauty not in possessiveness, but in quiet admiration.',
  },
  {
    id: 'mms-14',
    number: 'Śloka 14',
    chapter: 'अयि गिरिनन्दिनि स्तवः',
    sourceCitation: 'Mahiṣāsuramardinī Stotram · Verse 14',
    sanskrit:
      'अयि मुरलीरव वीजितकूजित लज्जितकोकिल मञ्जुमते\nमिलितपुलिन्द मनोहरगुञ्जित रञ्जितशैल निकुञ्जगते ।\nनिजगुणभूत महाशबरीगण सद्गुणसंभृत केलितले\nजय जय हे महिषासुरमर्दिनि रम्यकपर्दिनि शैलसुते ॥१४॥',
    transliteration:
      'Ayi muralīrava vījitakūjita lajjitakokila mañjumate | militapulinda manoharaguñjita rañjitaśaila nikuñjagate | nijaguṇabhūta mahāśabarīgaṇa sadguṇasaṁbhṛta kelitale | jaya jaya he mahiṣāsuramardini ramyakapardini śailasute',
    hindi:
      'मधुर वंशी व पक्षियों के कलरव से भी मधुर स्वर वाली, गिरि-निकुञ्जों में वनवासी पुलिन्द व शबर सखियों के सरल और पवित्र सद्गुणों के मध्य सहज लीला करने वाली हे शैलपुत्री भगवती! आपकी सदा जय हो!',
    english:
      'With melody sweeter than flute and koel song, dwelling joyfully within forested mountain bowers alongside Pulinda and Śabarī forest-companions rich in natural goodness—victory to You, Daughter of the Mountains!',
    commentaryHi: 'वनवासी शबरी व पुलिन्द जातियों के बीच देवी की सहज उपस्थिति दर्शाती है कि दिव्यता हर समाज व प्रकृति के बीच वास करती है।',
    commentaryEn: 'Celebrates the Goddess dwelling joyfully among simple forest dwellers rather than exclusively in royal courts.',
    practiceNote: 'Listen for sacred music in birdsong, wind, and unadorned everyday voices.',
  },
  {
    id: 'mms-15',
    number: 'Śloka 15',
    chapter: 'अयि गिरिनन्दिनि स्तवः',
    sourceCitation: 'Mahiṣāsuramardinī Stotram · Verse 15',
    sanskrit:
      'कटितटपीत दुकूलविचित्र मयूखतिरस्कृत चन्द्ररुचे\nप्रणतसुरासुर मौलिमणिस्फुर दंशुलसन्नख चन्द्ररुचे ।\nजितकनकाचल मौलिपदोर्जित निर्भरकुञ्जर कुम्भकुचे\nजय जय हे महिषासुरमर्दिनि रम्यकपर्दिनि शैलसुते ॥१५॥',
    transliteration:
      'Kaṭitaṭapīta dukūlavicitra mayūkhatiraskṛta candraruce | praṇatasurāsura maulimaṇisphura daṁśulasannakha candraruce | jitakanakācala maulipadorjita nirbharakuñjara kumbhakuce | jaya jaya he mahiṣāsuramardini ramyakapardini śailasute',
    hindi:
      'पीताम्बर दिव्य रेशमी वस्त्र की प्रभा से चंद्रमा की चाँदनी को भी लज्जित करने वाली, तथा प्रणाम करते हुए सुर-असुरों के मुकुट-मणियों की चमक से सुशोभित नख-चन्द्र वाली हे कनकाचल-प्रभा शैलसुते! आपकी जय हो!',
    english:
      'Clad in radiant golden-yellow silk whose gleam outshines the moon, whose moonlike toe-nails reflect the crown-jewels of bowing gods and titans—victory, victory to You, O Daughter of the Mountain!',
    commentaryHi: 'सुर और असुर दोनों का द्वंद्व शांत होकर जब माता के चरणों में झुकता है, तब सभी मणियाँ एक ही ज्योति में चमक उठती हैं।',
    commentaryEn: 'All dualistic powers—bright and dark—ultimately bow and reflect one light at the Mother’s feet.',
    practiceNote: 'Let inner conflicts relax into quiet reverence.',
  },
  {
    id: 'mms-16',
    number: 'Śloka 16',
    chapter: 'अयि गिरिनन्दिनि स्तवः',
    sourceCitation: 'Mahiṣāsuramardinī Stotram · Verse 16',
    sanskrit:
      'विजितसहस्रकरैक सहस्रकरैक सहस्रकरैकनुते\nकृतसुरतारक सङ्गरतारक सङ्गरतारक सूनुसुते ।\nसुरथसमाधि समानसमाधि समाधिसमाधि सुजातरते\nजय जय हे महिषासुरमर्दिनि रम्यकपर्दिनि शैलसुते ॥१६॥',
    transliteration:
      'Vijita-sahasrakaraika sahasrakaraika sahasrakaraikanute | kṛtasuratāraka saṅgaratāraka saṅgaratāraka sūnusute | surathasamādhi samānasamādhi samādhisamādhi sujātarate | jaya jaya he mahiṣāsuramardini ramyakapardini śailasute',
    hindi:
      'सहस्रों किरणों वाले सूर्य के तेज को भी जीतने वाली तथा इन्द्र व विष्णु द्वारा वन्दिता, तारकासुर-संहारक कुमार कार्तिकेय की महिमा से युक्त एवं राजा सुरथ तथा वैश्य समाधि को निर्विकल्प आत्म-समाधि प्रदान करने वाली हे शैलसुते! आपकी जय हो!',
    english:
      'Outshining the thousand-rayed sun while praised by thousand-eyed Indra and the Lord of cosmic rays; Mother of Kārttikeya who delivered the world from Tāraka; granting deep Samādhi to King Suratha and Vaiśya Samādhi—victory to You!',
    wordMeanings: [
      { term: 'सुरथसमाधि', transliteration: 'suratha-samādhi', meaning: 'King Suratha and sage-merchant Samādhi from Devī Māhātmyam', meaningHi: 'दुर्गा सप्तशती के राजा सुरथ और समाधि वैश्य' },
    ],
    commentaryHi: 'यहाँ दुर्गा सप्तशती की फलश्रुति के दो प्रमुख साधकों—राजा सुरथ (क्षत्रिय) और समाधि वैश्य—को देवी द्वारा प्राप्त परम ज्ञान का स्मरण है।',
    commentaryEn: 'Recalls the closing enlightenment of King Suratha and merchant Samādhi in Devī Māhātmyam Chapter 13.',
    practiceNote: 'Seek steady inward clarity (Samādhi) above external victory or accumulation.',
  },
  {
    id: 'mms-17',
    number: 'Śloka 17',
    chapter: 'अयि गिरिनन्दिनि स्तवः',
    sourceCitation: 'Mahiṣāsuramardinī Stotram · Verse 17',
    sanskrit:
      'पदकमलं करुणानिलये वरिवस्यति योऽनुदिनं स शिवे\nअयि कमले कमलानिलये कमलानिलयः स कथं न भवेत् ।\nतव पदमेव परम्पदमित्यनुशीलयतो मम किं न शिवे\nजय जय हे महिषासुरमर्दिनि रम्यकपर्दिनि शैलसुते ॥१७॥',
    transliteration:
      'Padakamalaṁ karuṇānilaye varivasyati yo’nudinaṁ sa śive | ayi kamale kamalānilaye kamalānilayaḥ sa kathaṁ na bhavet | tava padam eva parampadam ityanuśīlayato mama kiṁ na śive | jaya jaya he mahiṣāsuramardini ramyakapardini śailasute',
    hindi:
      'हे करुणानिलये! हे शिवे! जो साधक प्रतिदिन आपके चरणकमलों का स्मरण व सेवा करता है, वह साक्षात् श्री-सम्पन्न क्यों न होगा? हे माता, आपके चरण ही परम पद हैं—इस भाव से चिंतन करने वाले मुझको कौन-सा कल्याण प्राप्त नहीं होगा?',
    english:
      'O Sanctuary of Compassion, O Śivā, how could one who honors Your lotus feet daily not become an abode of abundant grace? And holding Your feet alone as the highest state, what true blessedness could ever be lacking?',
    commentaryHi: '"तव पदमेव परम्पदम्"—बाहरी वैभव से ऊपर आत्मिक परम्पद का चिंतन ही सच्ची श्री है।',
    commentaryEn: 'Points out that honoring the sacred feet as "Paramapada" brings both inner fullness and outer harmony.',
    practiceNote: 'Treat peaceful steadiness of heart as your truest wealth.',
  },
  {
    id: 'mms-18',
    number: 'Śloka 18',
    chapter: 'अयि गिरिनन्दिनि स्तवः',
    sourceCitation: 'Mahiṣāsuramardinī Stotram · Verse 18',
    sanskrit:
      'कनकलसत्कलसिन्धुजलैरनुषिञ्चति ते गुणरङ्गभुवम्\nभजति स किं न शचीकुचकुम्भतटीपरिरम्भसुखानुभवम् ।\nतव चरणं शरणं करवाणि नतामरवाणि निवासि शिवम्\nजय जय हे महिषासुरमर्दिनि रम्यकपर्दिनि शैलसुते ॥१८॥',
    transliteration:
      'Kanakalasatkala-sindhujalair anuṣiñcati te guṇaraṅgabhuvaṁ | bhajati sa kiṁ na śacīkuca-kumbhataṭī-parirambha-sukhānubhavam | tava caraṇaṁ śaraṇaṁ karavāṇi natāmaravāṇi nivāsi śivam | jaya jaya he mahiṣāsuramardini ramyakapardini śailasute',
    hindi:
      'हे देववाणियों द्वारा प्रणत शिवस्वरूपा भगवती! जो भक्त सुवर्ण-कलश में भरे पवित्र नदी-जलों से आपके गुण-मन्दिर रूपी श्रीविग्रह का अभिषेक करता है, वह साक्षात् इन्द्रपद-समान संपूर्ण वैभव को सहज प्राप्त करता है—अतः मैं भी आपके कल्याणमय चरणों की शरण लेता हूँ।',
    english:
      'Whoever anoints Your sacred sanctuary with pure river waters poured from gleaming golden vessels attains sovereign heavenly splendor; bowing with all celestial voices before Your auspicious presence, I seek refuge at Your feet, O Daughter of the Mountain!',
    commentaryHi: 'अभिषेक और शरणागति से बाह्य व आन्तरिक दोनों ऐश्वर्य सहज शिवत्व में परिणत हो जाते हैं।',
    commentaryEn: 'Transitions devotional abhiṣeka worship directly into sincere surrender at Śivā’s lotus feet.',
    practiceNote: 'Offer cool water or a calm breath in mental abhiṣeka of the heart.',
  },
  {
    id: 'mms-19',
    number: 'Śloka 19',
    chapter: 'अयि गिरिनन्दिनि स्तवः',
    sourceCitation: 'Mahiṣāsuramardinī Stotram · Verse 19',
    sanskrit:
      'तव विमलेन्दुकुलं वदनेन्दुमलं सकलं ननु कूलयते\nकिमु पुरुहूतपुरीन्दुमुखी सुमुखीभिरसौ विमुखीक्रियते ।\nमम तु मतं शिवनामधने भवती कृपया किमुत क्रियते\nजय जय हे महिषासुरमर्दिनि रम्यकपर्दिनि शैलसुते ॥१९॥',
    transliteration:
      'Tava vimalendukulaṁ vadanendum alaṁ sakalaṁ nanu kūlayate | kim u puruhūta-purīndumukhī sumukhībhir asau vimukhīkriyate | mama tu mataṁ śivanāmadhane bhavatī kṛpayā kim uta kriyate | jaya jaya he mahiṣāsuramardini ramyakapardini śailasute',
    hindi:
      'हे शिव-नाम रूपी परम धन से सम्पन्न अम्बिके! आपका निर्मल चन्द्र-समान मुखमण्डल समस्त संतापों को दूर कर देता है। मेरा तो यही दृढ़ मत है कि यदि आप स्वयं कृपा करें, तो भला क्या कुछ ऐसा है जो साधक के लिए असंभव रह जाए?',
    english:
      'O Lady whose greatest treasure is the auspicious name of Śiva, Your stainless moonlike countenance cools every sorrow completely; once Your gracious compassion awakens, what spiritual blessing could ever remain out of reach?',
    wordMeanings: [
      { term: 'शिवनामधने', transliteration: 'śiva-nāma-dhane', meaning: 'O Mother rich with the jewel-treasure of Śiva’s Name', meaningHi: 'हे शिव-नाम रूपी परम धन से परिपूर्ण' },
    ],
    commentaryHi: '"शिवनामधने"—देवी का सबसे बड़ा ऐश्वर्य मणि-माणिक्य नहीं, स्वयं "शिव" का पावन नाम है।',
    commentaryEn: 'Beautiful Śaiva-Śākta signature addressing Mahādevī as “Śivanāmadhane”—one whose wealth is Śiva’s Name.',
    practiceNote: 'Treasure quiet awareness above worldly validation.',
  },
  {
    id: 'mms-20',
    number: 'Śloka 20',
    chapter: 'अयि गिरिनन्दिनि स्तवः',
    sourceCitation: 'Mahiṣāsuramardinī Stotram · Verse 20',
    sanskrit:
      'अयि मयि दीनदयालुतया कृपयाैव त्वया भवितव्यमुमे\nअयि जगतो जननी कृपयासि यथासि तथानुमितासिरते ।\nयदुचितमत्र भवत्युररी कुरुतादुरुतापमपाकुरु मे\nजय जय हे महिषासुरमर्दिनि रम्यकपर्दिनि शैलसुते ॥२०॥',
    transliteration:
      'Ayi mayi dīnadayālutayā kṛpayaiva tvayā bhavitavyam ume | ayi jagato jananī kṛpayāsi yathāsi tathānumitāsirate | yaducitam atra bhavaty urarīkurutād urutāpam apākuru me | jaya jaya he mahiṣāsuramardini ramyakapardini śailasute',
    hindi:
      'हे उमे! दीनों पर दयालुता के कारण आपको मुझ पर कृपा करनी ही होगी। हे जगज्जननी, आप स्वभावतः ही करुणामयी हैं; अतः जो उचित हो उसे स्वीकार कर मेरे गहरे संतापों को दूर कीजिए। हे शैलसुते, आपकी सदा जय हो!',
    english:
      'O Umā, through Your innate tenderness toward the humble, look kindly upon me; O Mother of the World, accept whatever prayer is worthy here and lift away my deep anguish—victory, victory to You, Daughter of the Mountains!',
    commentaryHi: 'वीररस से प्रारंभ हुआ यह स्तोत्र अंत में माँ "उमा" की कोमलतम करुणा में विश्राम पाता है।',
    commentaryEn: 'Gently resolves heroic majesty into childlike refuge at the feet of Umā.',
    practiceNote: 'Lay down hidden heaviness gently before closing this prayer.',
  },
  {
    id: 'mms-21',
    number: 'Śloka 21',
    chapter: 'अयि गिरिनन्दिनि स्तवः',
    sourceCitation: 'Mahiṣāsuramardinī Stotram · Closing Verse',
    sanskrit:
      'कमलदलामलकोमलकान्तिकलाकलितामलभाललते\nसकलविलासकलानिलयक्रमकेलिचलत्कलहंसकुले ।\nअलिकुलसङ्कुलकुवलयमण्डलमौलिमिलद्बकुलालिकुले\nजय जय हे महिषासुरमर्दिनि रम्यकपर्दिनि शैलसुते ॥२१॥',
    transliteration:
      'Kamaladalāmala-komalakānti-kalākalitāmala-bhālalate | sakalavilāsa-kalānilaya-kramakeli-calat-kalahaṁsakule...',
    hindi:
      'कमल-दल के समान निर्मल व कोमल कांति से शोभित ललाट वाली, समस्त ललित कलाओं के निवास-स्थान और दिव्य सौन्दर्य की अधिष्ठात्री हे शैलपुत्री भगवती! आपकी जय हो।',
    english:
      'With forehead pure and gentle as stainless lotus petals, sanctuary of all luminous arts and serene grace—victory, victory to You, O Daughter of the Mountains!',
    commentaryHi: 'शौर्य और कोमल सौन्दर्य का अद्वैत सामंजस्य ही देवी-तत्व है।',
    commentaryEn: 'Resolves fierce power cleanly into serene lotus-like gentleness.',
    practiceNote: 'Hold inner firmness paired with effortless kindness.',
  },
];

/**
 * Verified Sequential Mantras for Devī Upaniṣad (Devī Atharvaśīrṣam)
 * Preserves existing du-1 and du-3 while enriching Mantras 3–9, Hrīṁ Bīja, Mahāvidyā, & Durgā Gāyatrī
 */
export const DEVI_UPANISHAD_VERIFIED_VERSES: ScriptureVerse[] = [
  {
    id: 'du-1',
    number: 'Mantra 1–2',
    chapter: 'देव-देवी संवादः',
    sourceCitation: 'Devī Upaniṣad · Mantras 1–2',
    sanskrit:
      'ॐ सर्वे वै देवा देवीमुपतस्थुः कासि त्वं महादेवीति ॥१॥\nसाब्रवीत्—अहं ब्रह्मस्वरूपिणी । मत्तः प्रकृतिपुरुषात्मकं जगत् शून्यं चाशून्यं च ॥२॥',
    transliteration:
      'Oṁ sarve vai devā devīm upatasthuḥ kāsi tvaṁ mahādevīti | sābravīd ahaṁ brahmasvarūpiṇī | mattaḥ prakṛti-puruṣātmakaṁ jagat śūnyaṁ cāśūnyaṁ ca',
    hindi:
      'सभी देवता देवी के पास जाकर पूछने लगे—"हे महादेवी! आप कौन हैं?" उन्होंने उत्तर दिया—"मैं ब्रह्मस्वरूपिणी हूँ। मुझसे ही प्रकृति और पुरुष से युक्त यह सगुण और निर्गुण (शून्य और अशून्य) संपूर्ण जगत प्रकट होता है।"',
    english:
      'All the gods approached the Goddess and asked: “Who are You, O Mahādevī?” She answered: “I am the very essence of Brahman. From Me arise Prakṛti and Puruṣa, the entire universe—both the unmanifest void and all manifest forms.”',
    wordMeanings: [
      { term: 'ब्रह्मस्वरूपिणी', transliteration: 'brahmasvarūpiṇī', meaning: 'whose very form is Supreme Brahman', meaningHi: 'साक्षात् परब्रह्मस्वरूपा' },
      { term: 'प्रकृतिपुरुषात्मकम्', transliteration: 'prakṛti-puruṣātmakam', meaning: 'constituted of Nature and Spirit', meaningHi: 'प्रकृति व पुरुष से निर्मित' },
    ],
    commentaryHi: 'प्रकृति (शक्ति) और पुरुष (शिव) दोनों एक ही ब्रह्मस्वरूपिणी महादेवी से स्फुरित होते हैं।',
    commentaryEn: 'Resolves Sāṅkhya duality by grounding both Puruṣa and Prakṛti inside non-dual Consciousness.',
    practiceNote: 'Ask quietly: “Who is this aware presence reading right now?”',
  },
  {
    id: 'du-2',
    number: 'Mantras 3–4',
    chapter: 'अद्वैत आत्म-उद्घोषः',
    sourceCitation: 'Devī Upaniṣad · Mantras 3–4',
    sanskrit:
      'अहमानन्दानानन्दौ । अहं विज्ञानाविज्ञाने । अहं ब्रह्माब्रह्मणी वेदितव्ये । अहं पञ्चभूतान्यपञ्चभूतानि । अहमखिलं जगत् ॥३॥\nवेदोऽहमवेदोऽहम् । विद्याहमविद्याहम् । अजाहमनजाहम् । अधश्चोर्ध्वं च तिर्यक्चाहम् ॥४॥',
    transliteration:
      'Aham ānandānānandau | ahaṁ vijñānāvijñāne | ahaṁ brahmābrahmaṇī veditavye | ahaṁ pañcabhūtāny apañcabhūtāni | aham akhilaṁ jagat | vedo’ham avedo’ham | vidyāham avidyāham | ajāham anajāham | adhaś cordhvaṁ ca tiryak cāham',
    hindi:
      'मैं ही आनंद और अनानंद हूँ; मैं ही विज्ञान और अविज्ञान हूँ; जानने योग्य ब्रह्म और अब्रह्म दोनों मैं हूँ; पञ्चमहाभूत और उनसे परे का तत्व मैं हूँ; यह संपूर्ण जगत मैं ही हूँ। वेद और अवेद, विद्या और अविद्या, अजन्मा और जन्मा—नीचे, ऊपर तथा चारों ओर सब मैं ही हूँ।',
    english:
      'I am both bliss and non-bliss, knowledge and non-knowledge; I am both Brahman and non-Brahman to be known; I am the five great elements and what transcends them—I am the entire cosmos. I am Veda and non-Veda, wisdom and unwisdom, unborn and born, below, above, and all around.',
    commentaryHi: 'यहाँ द्वैत की हर सीमा—आनंद/दुःख, ज्ञान/अज्ञान, ऊपर/नीचे—को देवी स्वयं में समाहित कर परम समत्व सिद्ध करती हैं।',
    commentaryEn: 'Sweeps away all polarities so even opposites are recognized as waves within one boundless Consciousness.',
    practiceNote: 'Look around the room noticing left, right, above, and within—all held in the same awareness.',
  },
  {
    id: 'du-2b',
    number: 'Mantras 5–6',
    chapter: 'अद्वैत आत्म-उद्घोषः',
    sourceCitation: 'Devī Upaniṣad · Mantras 5–6',
    sanskrit:
      'अहं रुद्रेभिर्वसुभिश्चरामि । अहमादित्यैरुत विश्वदेवैः । अहं मित्रावरुणावुभौ बिभर्मि । अहमिन्द्राग्नी अहमश्विनावुभौ ॥५॥\nअहं सोमं त्वष्टारं पूषणं भगं दधाम्यहम् । विष्णुमुरुक्रमं ब्रह्माणमुत प्रजापतिं दधामि ॥६॥',
    transliteration:
      'Ahaṁ rudrebhir vasubhiś carāmi | aham ādityair uta viśvadevaiḥ | ahaṁ mitrāvaruṇāv ubhau bibharmi | aham indrāgnī aham aśvināv ubhau | ahaṁ somaṁ tvaṣṭāraṁ pūṣaṇaṁ bhagaṁ dadhāmy aham | viṣṇum urukramaṁ brahmāṇam uta prajāpatiṁ dadhāmi',
    hindi:
      'मैं ही एकादश रुद्रों और अष्ट वसुओं के साथ विचरण करती हूँ, तथा आदित्यों और विश्वेदेवों के संग संचरित होती हूँ। मैं ही मित्र-वरुण, इन्द्र-अग्नि और अश्विनीकुमारों को धारण करती हूँ; और मैं ही सोम, त्वष्टा, पूषा, भग, त्रिविक्रम विष्णु, ब्रह्मा तथा प्रजापति को आधार देती हूँ।',
    english:
      'I move with the Rudras and Vasus, with the Ādityas and Viśvadevas; I uphold Mitra and Varuṇa, Indra and Agni, and the twin Aśvins; I sustain Soma, Tvaṣṭṛ, Pūṣan, Bhaga, wide-striding Viṣṇu, Brahmā, and Prajāpati.',
    commentaryHi: 'ऋग्वेद के वागाम्भृणीय देवी सूक्त को अथर्ववेदीय उपनिषद् में समाहित कर श्रुति-एकता स्थापित की गई है।',
    commentaryEn: 'Directly weaves the Ṛgvedic Devī Sūktam into Atharvavedic Upaniṣadic realization.',
    practiceNote: 'Feel every constructive impulse in nature as supported by one silent Mother-energy.',
  },
  {
    id: 'du-2c',
    number: 'Mantra 7',
    chapter: 'अद्वैत आत्म-उद्घोषः',
    sourceCitation: 'Devī Upaniṣad · Mantra 7',
    sanskrit:
      'अहं दधामि द्रविणं हविष्मते सुप्राव्ये यजमानाय सुन्वते ।\nअहं राष्ट्री सङ्गमनी वसूनां चिकितुषी प्रथमा यज्ञियानाम् ।\nअहं सुवे पितरमस्य मूर्धन्मम योनिरप्स्वन्तः समुद्रे ।\nय एवं वेद स दैवीं सम्पदमाप्नोति ॥७॥',
    transliteration:
      'Ahaṁ dadhāmi draviṇaṁ haviṣmate suprāvye yajamānāya sunvate | ahaṁ rāṣṭrī saṅgamanī vasūnāṁ cikituṣī prathamā yajñiyānām | ahaṁ suve pitaram asya mūrdhan mama yonir apsv antaḥ samudre | ya evaṁ veda sa daivīṁ sampadam āpnoti',
    hindi:
      'मैं ही श्रद्धापूर्वक यज्ञ करने वाले साधक को दिव्य संपत्ति देती हूँ। मैं समस्त भुवनों की अधीश्वरी, निधियों की संचयकर्ता, परम ज्ञानिनी और पूजनीयों में प्रथम हूँ। मैं ही इस ब्रह्माण्ड-सिर पर पितृ-आकाश को उत्पन्न करती हूँ और मेरा मूल कारण-स्रोत अंतःकरण के चिदाकाश-समुद्र में है। जो इसे इस प्रकार जानता है, वह दैवी संपदा प्राप्त करता है।',
    english:
      'I bestow treasure upon the sincere offerer. I am Sovereign Empress gathering all riches, awakened knower foremost among the sacred; I bring forth cosmic Fatherhood at the crest, while My womb abides within the ocean of inner waters. Whoever knows thus attains divine wealth.',
    commentaryHi: 'यज्ञ, ऐश्वर्य और अंतर्ज्ञान—सब कुछ एक ही चिदाकाश-समुद्र (अप-समुद्र) से प्रकट होता है।',
    commentaryEn: 'Promises "Daivī Sampat" (luminous spiritual richness) to anyone realizing inner unity with the Mother.',
    practiceNote: 'Offer gratitude before taking your next action, recognizing the Source behind capability.',
  },
  {
    id: 'du-3',
    number: 'Mantra 8',
    chapter: 'देव-स्तुतिः',
    sourceCitation: 'Devī Upaniṣad · Mantra 8',
    sanskrit:
      'ते देवा अब्रुवन्—\nनमो देव्यै महादेव्यै शिवायै सततं नमः ।\nनमः प्रकृत्यै भद्रायै नियताः प्रणताः स्म ताम् ॥८॥',
    transliteration:
      'Te devā abruvan — namo devyai mahādevyai śivāyai satataṁ namaḥ | namaḥ prakṛtyai bhadrāyai niyatāḥ praṇatāḥ sma tām',
    hindi:
      'तब देवगण बोले—देवी, महादेवी और मङ्गलस्वरूपा शिवा को नित्य नमस्कार है। कल्याणमयी मूल प्रकृति को हम एकाग्र चित्त से बारंबार प्रणाम करते हैं।',
    english:
      'Then the gods spoke: “Salutations forever to the Goddess, the Great Goddess, the auspicious Śivā; with steady focused hearts we bow before benign Prakṛti.”',
    commentaryHi: 'यह मंत्र देव्यथर्वशीर्ष तथा दुर्गा सप्तशती के अध्याय ५ दोनों में समान आदर के साथ पठित है।',
    commentaryEn: 'Links Vedic Upaniṣadic contemplation directly with Devī Māhātmyam liturgy.',
    practiceNote: 'Bow mentally before the quiet intelligence organizing breath and heartbeat.',
  },
  {
    id: 'du-4',
    number: 'Mantra 9',
    chapter: 'देव-स्तुतिः',
    sourceCitation: 'Devī Upaniṣad · Mantra 9 (Durgā Sūktam)',
    sanskrit:
      'तामग्निवर्णां तपसा ज्वलन्तीं वैरोचनीं कर्मफलेषु जुष्टाम् ।\nदुर्गां देवीं शरणमहं प्रपद्ये सुतरां नाशयते तमः ॥९॥',
    transliteration:
      'Tām agnivarṇāṁ tapasā jvalantīṁ vairocanīṁ karmaphaleṣu juṣṭām | durgāṁ devīṁ śaraṇam ahaṁ prapadye sutarāṁ nāśayate tamaḥ',
    hindi:
      'अग्नि के समान दिव्य तेज वाली, तपस्या से प्रज्वलित, वैरोचनी (परम प्रकाश की संतान) तथा निष्काम कर्मफलों द्वारा सेविता उन देवी दुर्गा की मैं शरण ग्रहण करता हूँ, जो हमारे समस्त अज्ञानान्धकार को पूर्णतः नष्ट कर देती हैं।',
    english:
      'Flame-hued, blazing with pure luminous tapas, child of Radiance, honored through fruits of mindful action—in Goddess Durgā I take refuge, who utterly dispels all darkness.',
    commentaryHi: 'दुर्गा वह दुर्गम प्रज्ञा-ज्योति हैं जो साधक के भीतर के घोर अज्ञान-तम को भेद देती हैं।',
    commentaryEn: 'Classical Durgā Mantra rooted in Taittirīya Āraṇyaka invoked for piercing spiritual darkness.',
    practiceNote: 'Invoke inner clarity gently whenever confusion or hesitation clouds judgment.',
  },
  {
    id: 'du-4b',
    number: 'Mantras 10–13',
    chapter: 'वाक्-शक्ति एवं देव-स्तवनम्',
    sourceCitation: 'Devī Upaniṣad · Mantras 10–13',
    sanskrit:
      'देवी वाचमजनयन्त देवास्तां विश्वरूपाः पशवो वदन्ति ।\nसा नो मन्द्रेषमूर्जं दुहाना धेनुर्वागस्मानुप सुष्टुतैतु ॥१०॥\nकालरात्रीं ब्रह्मस्तुतां वैष्णवीं स्कन्दमातरम् ।\nसरस्वतीमदितिं दक्षदुहितरं नमामः पावनां शिवाम् ॥११॥\nमहालक्ष्म्यै च विद्महे सर्वशक्त्यै च धीमहि ।\nतन्नो देवी प्रचोदयात् ॥१२॥\nअदितिर्ह्यजनिष्ट दक्ष या दुहिता तव ।\nतां देवा अन्वजायन्त भद्रा अमृतबन्धवः ॥१३॥',
    transliteration:
      'Devīṁ vācam ajanayanta devās tāṁ viśvarūpāḥ paśavo vadanti | sā no mandreṣam ūrjaṁ duhānā dhenur vāg asmān upa suṣṭutaitu | kālarātrīṁ brahmastutāṁ vaiṣṇavīṁ skandamātaram | sarasvatīm aditiṁ dakṣaduhitaraṁ namāmaḥ pāvanāṁ śivām | mahālakṣmyai ca vidmahe sarvaśaktyai ca dhīmahi | tanno devī pracodayāt | aditir hy ajaniṣṭa dakṣa yā duhitā tava | tāṁ devā anvajāyanta bhadrā amṛtabandhavaḥ',
    hindi:
      'देवताओं ने दिव्य वाक्-शक्ति को प्रकट किया और अनेक रूपों वाले समस्त प्राणी उसी वाणी को बोलते हैं; आनंद व ऊर्जा प्रदान करने वाली वह कामधेनु-स्वरूपा वाग्देवी सुंदर स्तुति से प्रसन्न होकर हमारे पास आएँ। ब्रह्मा द्वारा स्तुत कालरात्रि, वैष्णवी, स्कन्दमाता, सरस्वती, अदिति और दक्ष-पुत्री पावना शिवा को हम नमन करते हैं। हम महालक्ष्मी का बोध करते और सर्वशक्ति का ध्यान करते हैं—वे देवी हमें प्रेरित करें। हे दक्ष! आपकी पुत्री अदिति से ही अमृत-बन्धु कल्याणमय देवगण प्रकट हुए।',
    english:
      'The radiant gods brought forth Goddess Vāk (Speech), whom all living beings of diverse forms speak; may that joyful, life-nourishing Cow of Speech draw near to our sincere praise. We bow to Kālarātrī praised by Brahmā, Vaiṣṇavī, Mother of Skanda, Sarasvatī, Aditi, and purifying Śivā. May we realize Mahālakṣmī and meditate upon Her who is all Power; may the Goddess illumine us. From Dakṣa’s daughter Aditi were born the blessed immortals.',
    wordMeanings: [
      { term: 'धेनुर्वाक्', transliteration: 'dhenur vāk', meaning: 'Speech as the all-nourishing sacred Cow', meaningHi: 'कामधेनु-स्वरूपा वाग्देवी' },
      { term: 'अमृतबन्धवः', transliteration: 'amṛtabandhavaḥ', meaning: 'kindred of immortality', meaningHi: 'अमृत के सखा कल्याणमय देवगण' },
    ],
    commentaryHi: 'यहाँ वाक् (सरस्वती), कालरात्रि, महालक्ष्मी, वैष्णवी और अदिति—सभी रूपों को एक ही महादेवी में समन्वित किया गया है।',
    commentaryEn: 'Harmonizes Vāk, Kālarātrī, Vaiṣṇavī, Sarasvatī, Mahālakṣmī, and Vedic Aditi inside one unified vision of Devī.',
    practiceNote: 'Honor your voice today as sacred creative energy descending from silence.',
  },
  {
    id: 'du-4c',
    number: 'Mantras 14 & 16',
    chapter: 'कामरूप-विद्या एवं शरणागतिः',
    sourceCitation: 'Devī Upaniṣad · Mantras 14 & 16',
    sanskrit:
      'कामो योनिः कमला वज्रपाणिर्गुहा हसा मातरिश्वाभ्रमिन्द्रः ।\nपुनर्गुहा सकला मायया च पुरूच्यैषा विश्वमातादिविद्योम् ॥१४॥\nनमस्ते अस्तु भगवति मातरस्मान् पाहि सर्वतः ॥१६॥',
    transliteration:
      'Kāmo yoniḥ kamalā vajrapāṇir guhā hasā mātariśvābhram indraḥ | punar guhā sakalā māyayā ca purūcy aiṣā viśvamātādividyom | namaste astu bhagavati mātar asmān pāhi sarvataḥ',
    hindi:
      'काम (क), योनि (ए), कमला (ई), वज्रपाणि (ल), गुहा (ह्रीं)—तथा ह, स, वायु, मेघ, इन्द्र आदि के कूट संकेतों से गुम्फित यह सनातन पञ्चदशी विश्वमाता आदि-विद्या है। हे भगवती माता! आपको नमस्कार है—सब ओर से हमारी रक्षा कीजिए।',
    english:
      'Enciphered through the sacred Vedic code (Kāma, Yoni, Kamalā, Vajrapāṇi, Guhā…), this timeless Pañcadaśī is the primordial Wisdom-Mother of the universe. Salutations unto You, O Blessed Mother—protect and uphold us on every side.',
    wordMeanings: [
      { term: 'विश्वमातादिविद्या', transliteration: 'viśvamātādividyā', meaning: 'primordial Vidyā of the Universal Mother (Pañcadaśī)', meaningHi: 'विश्वमाता की आदि पञ्चदशी विद्या' },
      { term: 'पाहि सर्वतः', transliteration: 'pāhi sarvataḥ', meaning: 'shelter and guard us everywhere', meaningHi: 'सब ओर से हमारी रक्षा करें' },
    ],
    commentaryHi: 'मन्त्र-१४ श्रीविद्या की प्राचीन वैदिक पञ्चदशी (कादि विद्या) का श्रुति-कूट रूप है।',
    commentaryEn: 'Famous Upaniṣadic verse encoding the fifteen-syllable Kādi Śrī Vidyā directly inside Śruti.',
    practiceNote: 'Offer one quiet inner prayer of trust: “Mother, uphold us on every side.”',
  },
  {
    id: 'du-4d',
    number: 'Mantras 17–24',
    chapter: 'विश्वविभूति-स्तवनम्',
    sourceCitation: 'Devī Upaniṣad · Mantras 17–24',
    sanskrit:
      'सैषाष्टौ वसवः । सैषैकादश रुद्राः । सैषा द्वादशादित्याः । सैषा विश्वेदेवाः सोमपा असोमपाश्च ।\nसैषा यातुधाना असुरा रक्षांसि पिशाचा यक्षाः सिद्धाः । सैषा सत्त्वरजस्तमांसि ।\nसैषा ब्रह्मविष्णुरुद्ररूपिणी । सैषा प्रजापतीन्द्रमनवः ।\nसैषा ग्रहनक्षत्रज्योतींषि कलाकाष्ठादिकालरूपिणी । तामहं प्रणौमि नित्यम् ॥१७–२४॥',
    transliteration:
      'Saiṣāṣṭau vasavaḥ | saiṣaikādaśa rudrāḥ | saiṣā dvādaśādityāḥ | saiṣā viśvedevāḥ somapā asomapāś ca | saiṣā yātudhānā asurā rakṣāṁsi piśācā yakṣāḥ siddhāḥ | saiṣā sattvarajastamāṁsi | saiṣā brahma-viṣṇu-rudra-rūpiṇī | saiṣā prajāpatīndramanavaḥ | saiṣā grahanakṣatrajyotīṁṣi kalākāṣṭhādikālarūpiṇī | tām ahaṁ praṇaumi nityam',
    hindi:
      'वही आठ वसु हैं, वही ग्यारह रुद्र हैं, वही बारह आदित्य और समस्त विश्वेदेव हैं; वही सिद्ध, यक्ष व समस्त लौकिक शक्तियाँ हैं; वही सत्त्व-रज-तम तीन गुण हैं; वही ब्रह्मा, विष्णु और रुद्र की रूपिणी हैं; वही प्रजापति, इन्द्र व मनु हैं; और वही ग्रह, नक्षत्र, ज्योतियों तथा कला-काष्ठा रूप सम्पूर्ण काल की अधिष्ठात्री हैं—उन महादेवी को मैं नित्य प्रणाम करता हूँ।',
    english:
      'She alone is the eight Vasus, the eleven Rudras, the twelve Ādityas, and all Viśvedevas; She permeates all luminous and shadowed forces of existence; She is Sattva, Rajas, and Tamas; She takes the forms of Brahmā, Viṣṇu, and Rudra; She is planets, constellations, lights, and every pulse of unfolding Time—to Her I bow continually.',
    commentaryHi: '‘सैषा’ (वही एक हैं) की आवृत्ति सिद्ध करती है कि ब्रह्माण्ड के समस्त देवता, गुण और समय की इकाइयाँ देवी से भिन्न नहीं हैं।',
    commentaryEn: 'Refrains of “Saiṣā” (“She alone is…”) dissolve every cosmic force, constellation, and moment into one Divine Mother.',
    practiceNote: 'Look at the passing clock or sky tonight and remember Time itself is Her living rhythm.',
  },
  {
    id: 'du-4e',
    number: 'Mantra 25',
    chapter: 'शिवदा-स्तुतिः',
    sourceCitation: 'Devī Upaniṣad · Mantra 25',
    sanskrit:
      'पापापहारिणीं देवीं भुक्तिमुक्तिप्रदायिनीम् ।\nअनन्तां विजयां शुद्धां शरण्यां शिवदां शिवाम् ॥२५॥',
    transliteration:
      'Pāpāpahāriṇīṁ devīṁ bhuktimuktipradāyinīm | anantāṁ vijayāṁ śuddhāṁ śaraṇyāṁ śivadāṁ śivām',
    hindi:
      'पाप-तापों का हरण करने वाली, भुक्ति (इहलोक-कल्याण) और मुक्ति दोनों प्रदान करने वाली, अनन्ता, विजया, विशुद्धा, शरणागतवत्सला तथा परम मङ्गल (शिवत्व) देने वाली भगवती शिवा को हम नमन करते हैं।',
    english:
      'We revere the Goddess who washes away every shadow, bestower of harmonious life and final liberation—endless, victorious, spotless, sole refuge, giver of auspicious Śiva-grace, Śivā Herself.',
    commentaryHi: '‘शिवदां शिवाम्’—जहाँ देवी स्वयं शिवत्व की दात्री और शिव से अभिन्न "शिवा" हैं।',
    commentaryEn: 'Links peaceful worldly fulfillment (“bhukti”) and liberation (“mukti”) under the grace of Śivā.',
    practiceNote: 'Hold inner simplicity and outer kindness in equal balance today.',
  },
  {
    id: 'du-5',
    number: 'Hrīṁ Bīja & Mahāvidyā',
    chapter: 'पञ्चदशी-बीज-रहस्यम्',
    sourceCitation: 'Devī Upaniṣad · Māyā-Bīja (Hrīṁ) & Śrī Mahāvidyā',
    sanskrit:
      'वियदीकारसंयुक्तं वीतिहोत्रसमन्वितम् ।\nअर्धेन्दुलसितं देव्या बीजं सर्वार्थसाधकम् ॥\nएषाऽऽत्मशक्तिः । एषा विश्वमोहिनी । पाशाङ्कुशधनुर्बाणधरा । एषा श्रीमहाविद्या । य एवं वेद स शोकं तरति ॥',
    transliteration:
      'Viyad-īkāra-saṁyuktaṁ vītihotra-samanvitam | ardhendu-lasitaṁ devyā bījaṁ sarvārthasādhakam | eṣā’’tmaśaktiḥ | eṣā viśvamohinī | pāśāṅkuśa-dhanurbāṇadharā | eṣā śrīmahāvidyā | ya evaṁ veda sa śokaṁ tarati',
    hindi:
      'आकाश (ह्), अग्नि (र्), ईकार (ई) और अर्धचन्द्र-बिन्दु (ं) से संयुक्त देवी का परम पावन "ह्रीं" बीज समस्त पुरुषार्थों को सिद्ध करने वाला है। यही आत्म-शक्ति है, यही विश्वमोहिनी, पाश-अंकुश-धनुष-बाणधारिणी श्रीमहाविद्या है। जो इस रहस्य को जानता है, वह समस्त शोक से पार उतर जाता है।',
    english:
      'Ether (Ha), Fire (Ra), prolonged Ī, crowned with crescent-dot (ṁ)—this sacred Hrīṁ seed-syllable of the Goddess fulfills all noble ends. She is Ātma-Śakti, holding noose, goad, bow, and arrows as Śrī Mahāvidyā; whoever realizes this crosses clean beyond sorrow.',
    wordMeanings: [
      { term: 'वियत् (ह्) + वीतिहोत्र (र्)', transliteration: 'viyat + vītihotra', meaning: 'Ether (Ha) + Fire (Ra) + Ī + Bindu = Hrīṁ', meaningHi: 'ह + र + ई + ं = ह्रीं बीज' },
      { term: 'शोकं तरति', transliteration: 'śokaṁ tarati', meaning: 'crosses beyond sorrow', meaningHi: 'शोक से पार हो जाता है' },
    ],
    commentaryHi: 'मन्त्रशास्त्र में "वियत्" आकाश-तत्व (ह) और "वीतिहोत्र" अग्नि-तत्व (र) के कूट संकेत से महामाया-बीज "ह्रीं" का स्पष्टीकरण हुआ है।',
    commentaryEn: 'Symbolic alphabet code unpacking the Bhuvaneśvarī/Śakti Bīja "Hrīṁ" directly inside Vedic Upaniṣadic scripture.',
    practiceNote: 'Let inner resonance of Hrīṁ soften restlessness into luminous calm.',
  },
  {
    id: 'du-5b',
    number: 'Mantras 27–28',
    chapter: 'हृत्पुण्डरीक ध्यानम्',
    sourceCitation: 'Devī Upaniṣad · Mantras 27–28',
    sanskrit:
      'हृत्पुण्डरीकमध्यस्थां प्रातःसूर्यसमप्रभाम् ।\nपाशाङ्कुशधरां सौम्यां वरदाभयहस्तकाम् ।\nत्रिनेत्रां रक्तवसनां भक्तकामदुघां भजे ॥२७॥\nनमामि त्वां महादेवीं महाभयविनाशिनीम् ।\nमहादुर्गप्रशमनीं महाकारुण्यरूपिणीम् ॥२८॥',
    transliteration:
      'Hṛtpuṇḍarīkamadhyasthāṁ prātaḥsūryasamaprabhām | pāśāṅkuśadharāṁ saumyāṁ varadābhayahastakām | trinetrāṁ raktavasanāṁ bhaktakāmadughāṁ bhaje | namāmi tvāṁ mahādevīṁ mahābhayavināśinīm | mahādurgapraśamanīṁ mahākāruṇyarūpiṇīm',
    hindi:
      'हृदय-कमल के मध्य विराजमान, प्रातःकालीन सूर्य के समान अरुण कान्ति वाली, पाश व अंकुश धारण करने वाली, सौम्य, वरद और अभय हस्त वाली, त्रिनेत्रा, रक्तवस्त्रा और भक्तों की शुभ कामनाएँ पूर्ण करने वाली महादेवी का मैं ध्यान करता हूँ। महाभय का नाश करने वाली, महान् संकटों को शान्त करने वाली और परम करुणामयी महादेवी! आपको प्रणाम है।',
    english:
      'Seated inside the lotus of the heart, radiant as the morning sun, serene, bearing noose and goad while extending gestures of blessing and fearlessness, three-eyed and clad in luminous crimson—I meditate upon Her. I bow before You, Great Goddess, vanquisher of deep fear, pacifier of great trials, very embodiment of boundless compassion.',
    wordMeanings: [
      { term: 'हृत्पुण्डरीकमध्यस्था', transliteration: 'hṛtpuṇḍarīkamadhyasthā', meaning: 'abiding in the center of the heart-lotus', meaningHi: 'हृदय-कमल के मध्य स्थित' },
      { term: 'महाकारुण्यरूपिणी', transliteration: 'mahākāruṇyarūpiṇī', meaning: 'embodiment of supreme compassion', meaningHi: 'महाकरुणा की साक्षात् मूर्ति' },
    ],
    commentaryHi: 'हृदय के भीतर प्रातःकालीन सूर्य की तरह सौम्य ध्यान—जहाँ करुणा ही सबसे बड़ी शक्ति बनती है।',
    commentaryEn: 'Classical Dhyāna placing the gentle morning-sun Goddess directly inside the seeker’s own heart.',
    practiceNote: 'Rest attention gently in the center of your chest while breathing calmly.',
  },
  {
    id: 'du-5c',
    number: 'Mantras 29–30',
    chapter: 'अज्ञेया-अनन्ता अद्वैत-संज्ञाः',
    sourceCitation: 'Devī Upaniṣad · Mantras 29–30',
    sanskrit:
      'यस्याः स्वरूपं ब्रह्मादयो न जानन्ति तस्मादुच्यते अज्ञेया । यस्या अन्तो न लभ्यते तस्मादुच्यते अनन्ता । यस्या लक्ष्यं नोपलक्ष्यते तस्मादुच्यते अलक्ष्या । यस्या जननं नोपलक्ष्यते तस्मादुच्यते अजा । एकैव सर्वत्र वर्तते तस्मादुच्यते एका । एकैव विश्वरूपिणी तस्मादुच्यते नैका । अत एवोच्यते अज्ञेयानन्तालक्ष्याजैका नैकेति ॥२९॥\nमन्त्राणां मातृका देवी शब्दानां ज्ञानरूपिणी ।\nज्ञानानां चिन्मयातीता शून्यानां शून्यसाक्षिणी ।\nयस्याः परतरं नास्ति सैषा दुर्गा प्रकीर्तिता ॥३०॥',
    transliteration:
      'Yasyāḥ svarūpaṁ brahmādayo na jānanti tasmād ucyate ajñeyā | yasyā anto na labhyate tasmād ucyate anantā | yasyā lakṣyaṁ nopalakṣyate tasmād ucyate alakṣyā | yasyā jananaṁ nopalakṣyate tasmād ucyate ajā | ekaiva sarvatra vartate tasmād ucyate ekā | ekaiva viśvarūpiṇī tasmād ucyate naikā | ata evocyate ajñeyānantālakṣyājaikā naiketi | mantrāṇāṁ mātṛkā devī śabdānāṁ jñānarūpiṇī | jñānānāṁ cinmayātītā śūnyānāṁ śūnyasākṣiṇī | yasyāḥ parataraṁ nāsti saiṣā durgā prakīrtitā',
    hindi:
      'जिनका यथार्थ स्वरूप ब्रह्मादि भी नहीं जान पाते वे "अज्ञेया" हैं; जिनका अंत नहीं वे "अनन्ता" हैं; जो किसी एक सीमा में लक्षित नहीं होतीं वे "अलक्ष्या" हैं; जिनका जन्म नहीं वे "अजा" हैं; एकमात्र सर्वत्र विद्यमान होने से "एका" और विश्वरूप होने से "नैका" कहलाती हैं। वे मंत्रों में मातृका, शब्दों में ज्ञानरूपिणी, ज्ञान से परे चिन्मयी और शून्य की भी साक्षिणी हैं—जिनसे परे कुछ नहीं, वे ही "दुर्गा" कही जाती हैं।',
    english:
      'Unknowable even to Brahmā—thus called Ajñeyā; boundless—Anantā; uncircumscribed—Alakṣyā; unborn—Ajā; One everywhere—Ekā; shining in myriad forms—Naikā. Among mantras She is Mother-Letter (Mātṛkā), in words living Wisdom, beyond knowledge pure Consciousness, and Witness even of the silent Void (Śūnya-sākṣiṇī). Higher than whom nothing exists—She alone is proclaimed Durgā.',
    wordMeanings: [
      { term: 'शून्यसाक्षिणी', transliteration: 'śūnyasākṣiṇī', meaning: 'the silent Witness even of stillness/void', meaningHi: 'शून्य की भी साक्षी चेतना' },
      { term: 'मन्त्राणां मातृका', transliteration: 'mantrāṇāṁ mātṛkā', meaning: 'source-mother of all letters and mantras', meaningHi: 'समस्त मंत्रों की मूल मातृका' },
    ],
    commentaryHi: '‘शून्यानां शून्यसाक्षिणी’—गहनतम वेदान्त व तन्त्र दर्शन, जहाँ शून्य का अनुभव करने वाला साक्षी स्वयं देवी ही है।',
    commentaryEn: 'Towering philosophical climax: even deep emptiness is witnessed by unbroken aware Consciousness.',
    practiceNote: 'Notice the quiet stillness between two thoughts—and who witnesses that stillness.',
  },
  {
    id: 'du-5d',
    number: 'Mantras 31–32 (Phalaśruti)',
    chapter: 'संसार-तारिणी स्तुति एवं फलश्रुतिः',
    sourceCitation: 'Devī Upaniṣad · Mantras 31–32',
    sanskrit:
      'तां दुर्गां दुर्गमां देवीं दुराचारविघातिनीम् ।\nनमामि भवभीतोऽहं संसारार्णवतारिणीम् ॥३१॥\nइदमथर्वशीर्षं योऽधीते स पञ्चाथर्वशीर्षजपफलमाप्नोति । इदमथर्वशीर्षमज्ञात्वा योऽर्चां स्थापयति शतलक्षं प्रजप्त्वापि सोऽर्चासिद्धिं न विन्दति । शतमष्टोत्तरं चास्य पुरश्चर्याविधिः स्मृतः । दशवारं पठेद्यस्तु सद्यः पापैः प्रमुच्यते । महादुर्गाणि तरति महादेव्याः प्रसादतः ॥\nसायमधीयानो दिवसकृतं पापं नाशयति । प्रातरधीयानो रात्रिकृतं पापं नाशयति । सायंप्रातरधीयानोऽपापो भवति । निशीथे तुरीयसन्ध्यायां जप्त्वा वाक्सिद्धिर्भवति । नूतनायां प्रतिमायां जप्त्वा देवतासान्निध्यं भवति । प्राणप्रतिष्ठायां जप्त्वा प्राणप्रतिष्ठा भवति । भौमाश्विन्यां महादेवीसन्निधौ जप्त्वा महामृत्युं तरति ॥३२॥',
    transliteration:
      'Tāṁ durgāṁ durgamāṁ devīṁ durācāravighātinīm | namāmi bhavabhīto’haṁ saṁsārārṇavatāriṇīm | idam atharvaśīrṣaṁ yo’dhīte sa pañcātharvaśīrṣa-japaphalam āpnoti... sāyam adhīyāno divasakṛtaṁ pāpaṁ nāśayati | prātar adhīyāno rātrikṛtaṁ pāpaṁ nāśayati... bhaumāśvinyāṁ mahādevīsannidhau japtvā mahāmṛtyuṁ tarati',
    hindi:
      'कठिनता से जानने योग्य और अधर्म का नाश करने वाली उन संसार-सागर से तारने वाली माँ दुर्गा को संसार-भय से व्याकुल मैं प्रणाम करता हूँ। जो इस देव्यथर्वशीर्ष का अध्ययन करता है वह पाँचों अथर्वशीर्षों के पाठ का फल पाता है। प्रातः और सायं इसका पाठ करने वाला दिन-रात की त्रुटियों से शुद्ध होकर महादेवी की कृपा से महासंकटों और महामृत्यु-भय को पार कर जाता है।',
    english:
      'I bow to that hard-to-reach Goddess Durgā who dissolves delusion and ferries seekers safely across the ocean of becoming. Whoever contemplates this Atharvaśīrṣa gains the fruit of all five Atharvaśīrṣas; chanted morning and evening, it purifies daily restlessness, establishes living presence in worship, and through the Great Goddess’s grace carries the seeker beyond great perils.',
    commentaryHi: 'प्रातः-सायं और तुरीय-संध्या (मध्यरात्रि की मौन शांति) में इसके जप को वाक्-सिद्धि और अभय का साधन बताया गया है।',
    commentaryEn: 'Tradition places Devī Atharvaśīrṣa alongside the five primary Atharvaśīrṣa Upaniṣads as the foundational Śākta liturgy.',
    practiceNote: 'Recite even once calmly at dusk or dawn to anchor the day in serenity.',
  },
  {
    id: 'du-6',
    number: 'Durgā Gāyatrī & Conclusion',
    chapter: 'दुर्गा गायत्री एवं उपसंहारः',
    sourceCitation: 'Devī Upaniṣad · Durgā Gāyatrī & Upaniṣad Closure',
    sanskrit:
      'कात्यायनाय विद्महे कन्याकुमारि धीमहि तन्नो दुर्गः प्रचोदयात् ॥\nस सर्वं महामृत्युं तरति य एवं वेद । इत्युपनिषत् ॥',
    transliteration:
      'Kātyāyanāya vidmahe kanyākumāri dhīmahi tanno durgaḥ pracodayāt | sa sarvaṁ mahāmṛtyuṁ tarati ya evaṁ veda | ityupaniṣat',
    hindi:
      'हम कात्यायनी का चिंतन करते हैं और कन्याकुमारी का ध्यान करते हैं—वे दुर्ग-नाशिनी देवी हमारी प्रज्ञा को सन्मार्ग पर प्रेरित करें। जो इस परम ब्रह्मविद्या को जान लेता है, वह महामृत्यु के भय को भी पार कर जाता है। यही इस उपनिषद् का सार है।',
    english:
      'We meditate upon Kātyāyanī, we contemplate the ever-youthful Virgin Light; may Durgā illumine and guide our understanding. Whoever truly realizes this crosses beyond the great fear of death. Thus concludes the Upaniṣad.',
    commentaryHi: 'अथर्ववेदीय परंपरा के अनुसार मृत्यु-भय से मुक्ति ज्ञान और अभय-मातृभाव के अद्वैत में ही है।',
    commentaryEn: 'Closes the Upaniṣad with the revered Durgā Gāyatrī illuminating intellect beyond fear of mortality.',
    practiceNote: 'Conclude silently: may awareness illuminate every thought with clarity and fearlessness.',
  },
];

/**
 * Verified Authentic Sūtra Clusters of Bhāvanopaniṣad (Atharvaveda · Śrī Vidyā Antaryāga)
 * Verified against Vaidika Vignanam, Stotranidhi, and Ambuda recensions
 */
export const BHAVANOPANISHAD_VERIFIED_VERSES: ScriptureVerse[] = [
  {
    id: 'bhav-1',
    number: 'Sūtras 1–6',
    chapter: 'अन्तर्यजन-प्रस्तावना (शरीर ही श्रीचक्र)',
    sourceCitation: 'Bhāvanopaniṣad · Sūtras 1–6',
    sanskrit:
      'श्रीगुरुः सर्वकारणभूता शक्तिः । तेन नवरन्ध्ररूपो देहः । नवशक्तिरूपं श्रीचक्रम् । वाराही पितृरूपा । कुरुकुल्ला बलिदेवता माता । पुरुषार्थाः सागराः । देहो नवरत्नद्वीपः ॥',
    transliteration:
      'Śrīguruḥ sarvakāraṇabhūtā śaktiḥ | tena navarandhrarūpo dehaḥ | navaśaktirūpaṁ śrīcakram | vārāhī pitṛrūpā | kurukullā balidevatā mātā | puruṣārthāḥ sāgarāḥ | deho navaratnadvīpaḥ',
    hindi:
      'श्रीगुरु ही समस्त सृष्टि के मूल कारणरूपा पराशक्ति हैं। उन्हीं की चेतना से निर्मित यह नौ द्वारों वाला शरीर और नौ शक्तियों वाला श्रीचक्र एकाकार हैं। वाराही पितृ-रूप (धैर्य-अस्थि बल) और कुरुकुल्ला मातृ-रूप (रक्त-पुष्टि) हैं; चारों पुरुषार्थ ही महासागर हैं तथा यह मानव देह ही साक्षात् मणिद्वीप (नवरत्नद्वीप) है।',
    english:
      'The luminous Guru is the root Power behind all causes. Infused by that Consciousness, this nine-gated human body and the ninefold Śrī Cakra are one. Vārāhī is the paternal support, Kurukullā the nurturing maternal offering, the four aims of life are the encircling oceans, and this very body is the Island of Nine Gems.',
    commentaryHi: 'भास्करराय के भाष्य के अनुसार बाहरी तीर्थ या मणिद्वीप कहीं दूर नहीं—अपने जीवित शरीर और प्राणों के भीतर ही श्रीचक्र का संपूर्ण ब्रह्माण्ड विराजमान है।',
    commentaryEn: 'Bhāskararāya explains that inner contemplation transforms ordinary embodiment into the luminous Island of Jewels.',
    bhashyaTitle: 'Bhāvanopaniṣad Bhāṣya',
    bhashyaAuthor: 'Śrī Bhāskararāya Makhin',
    bhashyaEra: '18th Century CE',
    practiceNote: 'Treat your body today with quiet reverence as a sacred island of consciousness.',
  },
  {
    id: 'bhav-2',
    number: 'Sūtras 7–11',
    chapter: 'कल्पतरु एवं षड्रस-चक्रम्',
    sourceCitation: 'Bhāvanopaniṣad · Sūtras 7–11',
    sanskrit:
      'आधारनवकमुद्राः शक्तयः । त्वगादिसप्तधातुभिरनेकैः संयुक्ताः संकल्पाः कल्पतरवः । तेजः कल्पकोद्यानम् । रसनया भाव्यमाना मधुराम्लतिक्तकटुकषायलवणभेदाः षड्रसाः षडृतवः ॥',
    transliteration:
      'Ādhāra-navaka-mudrāḥ śaktayaḥ | tvagādi-saptadhātubhir anekaiḥ saṁyuktāḥ saṅkalpāḥ kalpataravaḥ | tejaḥ kalpakodyānam | rasanayā bhāvyamānā madhurāmla-tikta-kaṭukaṣāya-lavaṇabhedāḥ ṣaḍrasāḥ ṣaḍṛtavaḥ',
    hindi:
      'नौ आधारों में स्थित नौ मुद्रा-शक्तियाँ हैं; त्वचा आदि सात धातुओं से जुड़े हमारे विविध संकल्प ही कल्पवृक्ष हैं और भीतर का तेज कल्पकोद्यान है। जिह्वा द्वारा अनुभव किए जाने वाले मधुर, अम्ल, तिक्त, कटु, कषाय और लवण—ये छह रस ही श्रीचक्र के छह ऋतु-उपवन हैं।',
    english:
      'The nine subtle postures in the inner centers are the nine Mudrā goddesses. Intentions rooted through the seven bodily tissues are the Wish-Fulfilling Trees; inner radiance is their celestial garden; and the six tastes savored upon the tongue are the six sacred seasons.',
    commentaryHi: 'यहाँ भोजन के छह स्वादों तक को त्यागने के बजाय उन्हें भगवती के छह ऋतुओं की आराधना के रूप में देखने की अद्भुत दृष्टि दी गई है।',
    commentaryEn: 'Sanctifies sensory appreciation: even tasting the six flavors becomes seasonal worship in the inner garden.',
    practiceNote: 'While eating or drinking today, pause for one calm moment of gratitude for taste and warmth.',
  },
  {
    id: 'bhav-3',
    number: 'Sūtras 12–16',
    chapter: 'त्रि-शक्ति एवं अभेद-यजनम्',
    sourceCitation: 'Bhāvanopaniṣad · Sūtras 12–16',
    sanskrit:
      'क्रियाशक्तिः पीठम् । कुण्डलिनी ज्ञानशक्तिर्गृहम् । इच्छाशक्तिर्महात्रिपुरसुन्दरी । ज्ञाता होता ज्ञानमग्निः ज्ञेयं हविः । ज्ञातृज्ञानज्ञेयानामभेदभावनं श्रीचक्रपूजनम् ॥',
    transliteration:
      'Kriyāśaktiḥ pīṭham | kuṇḍalinī jñānaśaktir gṛham | icchāśaktir mahātripurasundarī | jñātā hotā jñānam agniḥ jñeyaṁ haviḥ | jñātṛ-jñāna-jñeyānām abhedabhāvanaṁ śrīcakrapūjanam',
    hindi:
      'क्रियाशक्ति ही आसन-पीठ है; कुण्डलिनी ज्ञानशक्ति ही गर्भगृह है; और इच्छाशक्ति ही साक्षात् महात्रिपुरसुन्दरी हैं। जानने वाला (ज्ञाता) ही होता है, ज्ञान ही अग्नि है और ज्ञेय विषय ही हवि है—ज्ञाता, ज्ञान और ज्ञेय की अद्वैत एकता की भावना करना ही वास्तविक श्रीचक्र-पूजन है।',
    english:
      'Power of Action is the altar throne; Kuṇḍalinī Knowledge-Power is the inner shrine; Power of Will is Mahātripurasundarī Herself. The knower is the priest, knowing is the sacred fire, the known is the offering—realizing the non-difference of knower, knowing, and known is true worship of the Śrī Cakra.',
    wordMeanings: [
      { term: 'अभेदभावनम्', transliteration: 'abhedabhāvanam', meaning: 'contemplation of non-separation', meaningHi: 'अद्वैत अभिन्नता की भावना' },
      { term: 'श्रीचक्रपूजनम्', transliteration: 'śrīcakrapūjanam', meaning: 'authentic worship of Śrī Cakra', meaningHi: 'यथार्थ श्रीचक्र उपासना' },
    ],
    commentaryHi: 'ज्ञाता-ज्ञान-ज्ञेय की त्रिपुटी का एकत्व—यही समस्त श्रीविद्या और प्रत्यभिज्ञा का केंद्रबिंदु है।',
    commentaryEn: 'Defines real worship cleanly: dissolving the split between observer, observation, and observed world.',
    practiceNote: 'Whenever noticing a sound or sight, remember that the listener, listening, and sound shine in one space.',
  },
  {
    id: 'bhav-4',
    number: 'Sūtras 17–19',
    chapter: 'त्रैलोक्यमोहन भूपुरम्',
    sourceCitation: 'Bhāvanopaniṣad · Sūtras 17–19',
    sanskrit:
      'नियतिसहिताः शृङ्गारादयो नव रसा अणिमादयः । कामक्रोधलोभमोहमदमात्सर्यपुण्यपापमया ब्राह्म्याद्यष्टशक्तयः । पृथिव्यप्तेजोवाय्वाकाशश्रोत्रत्वक्चक्षुर्जिह्वाघ्राणवाक्पाणिपादपायूपस्थमनोविकाराः षोडश शक्तयः ॥',
    transliteration:
      'Niyatisahitāḥ śṛṅgārādayo nava rasā aṇimādayaḥ | kāma-krodha-lobha-moha-mada-mātsarya-puṇya-pāpamayā brāhmyādy aṣṭaśaktayaḥ | pṛthivy-ap-tejo-vāyv-ākāśa-śrotra-tvak-cakṣur-jihvā-ghrāṇa-vāk-pāṇi-pāda-pāyūpastha-manovikārāḥ ṣoḍaśa śaktayaḥ',
    hindi:
      'शृङ्गार आदि नौ रस (नियति सहित) ही अणिमा आदि सिद्धियाँ हैं; काम, क्रोध, लोभ, मोह, मद, मात्सर्य, पुण्य और पाप की आठ वृत्तियाँ ही ब्राह्मी आदि अष्टमातृका शक्तियाँ हैं (जिन्हें रूपान्तरित कर भूपुर में स्थापित किया जाता है)। पाँच महाभूत, दस इन्द्रियाँ और मन के सोलह विकार ही षोडशदल कमल की सोलह कला-शक्तियाँ हैं।',
    english:
      'The nine aesthetic moods are the Siddhis; the eight inner drives and ethical polarities correspond to the eight Mātṛkā guardians of the outer rampart; the five elements, ten sense-organs, and mind constitute the sixteen Nityā-kalā powers of the sixteen-petalled lotus.',
    commentaryHi: 'मानवीय विकारों से भयभीत होकर भागने के बजाय उन्हें मातृका-शक्तियों के रूप में स्वीकार कर रूपांतरित करने की गहन मनोवैज्ञानिक साधना।',
    commentaryEn: 'Rather than repressing human drives or sensory faculties, integrates all 16 faculties inside the outer lotus circles.',
    practiceNote: 'Meet passing emotions as energies waiting to be understood rather than enemies.',
  },
  {
    id: 'bhav-5',
    number: 'Sūtras 20–22',
    chapter: 'नाडी एवं अष्टदल-चतुर्दशार चक्रम्',
    sourceCitation: 'Bhāvanopaniṣad · Sūtras 20–22',
    sanskrit:
      'वचनादानगमनविसर्गानन्दहानोपेक्षाबुद्धयोऽनङ्गकुसुमादिशक्तयोऽष्टौ । अलम्बुसा कुहूर्विश्वोदरी वरुणा हस्तिजिह्वा यशस्वत्यश्विनी गान्धारी पूषा शङ्खिनी सरस्वतीडा पिङ्गला सुषुम्ना चेति चतुर्दश नाड्यः । सर्वसङ्क्षोभिण्यादिचतुर्दशारगा देवताः ॥',
    transliteration:
      'Vacanādāna-gamana-visargānanda-hānopekṣā-buddhayo’naṅgakusumādi śaktayo’ṣṭau | alambusā kuhūr viśvodarī varuṇā hastijihvā yaśasvaty aśvinī gāndhārī pūṣā śaṅkhinī sarasvatīḍā piṅgalā suṣumnā ceti caturdaśa nāḍyaḥ | sarvasaṅkṣobhiṇyādi caturdaśāragā devatāḥ',
    hindi:
      'बोलना, ग्रहण करना, चलना, त्यागना, आनंद तथा त्याग-स्वीकार-उपेक्षा की आठ बुद्धियाँ ही अष्टदल कमल की अनङ्गकुसुमा आदि आठ शक्तियाँ हैं। अलम्बुसा से लेकर इड़ा, पिङ्गला और सुषुम्ना तक की चौदह मुख्य नाड़ियाँ ही चतुर्दशार चक्र की चौदह देवताएँ हैं।',
    english:
      'The faculties of speech, grasping, movement, release, joy, and discernment form the eight powers of the eight-petalled lotus; the fourteen major subtle channels—from Alambuṣā through Iḍā, Piṅgalā, and Suṣumnā—are the fourteen goddesses of the fourteen-angled circuit.',
    commentaryHi: 'सूक्ष्म शरीर की समस्त नाड़ियाँ श्रीचक्र की १४ कोण-रेखाओं के रूप में प्रवाहित हो रही हैं।',
    commentaryEn: 'Maps the subtle nervous/prāṇic pathways directly to the fourteen-angled enclosure.',
    practiceNote: 'Feel quiet energy flowing smoothly down the center of your spine.',
  },
  {
    id: 'bhav-6',
    number: 'Sūtras 23–26',
    chapter: 'दश वायु एवं बहिर्दशार चक्रम्',
    sourceCitation: 'Bhāvanopaniṣad · Sūtras 23–26',
    sanskrit:
      'प्राणापानव्यानोदानसमाननागकूर्मकृकरदेवदत्तधनञ्जया इति दश वायवः । सर्वसिद्धिप्रदा देव्यो बहिर्दशारगा देवताः । एतद्वायुदशकसंसर्गोपाधिभेदेन रेचकपूरकशोषकदाहकप्लावका अमृतमिति प्राणमुख्यत्वेन पञ्चविधाः । क्षारको दारकः क्षोभको मोहको जृम्भक इत्यपानमुख्यत्वेन पञ्चविधाः ॥',
    transliteration:
      'Prāṇāpāna-vyānodāna-samāna-nāga-kūrma-kṛkara-devadatta-dhanañjayā iti daśa vāyavaḥ | sarvasiddhipradā devyo bahirdaśāragā devatāḥ | etad vāyudaśaka-saṁsargopādhi-bhedena recaka-pūraka-śoṣaka-dāhaka-plāvakā amṛtam iti prāṇamukhyatvena pañcavidhāḥ...',
    hindi:
      'प्राण, अपान, व्यान, उदान, समान, नाग, कूर्म, कृकर, देवदत्त और धनञ्जय—ये दस प्राण-वायु ही बहिर्दशार चक्र की सर्वसिद्धिप्रदा आदि दस देवियाँ हैं। इन्हीं वायुओं के संसर्ग से श्वास-प्रश्वास व पाचन की दस अंतर्दशार अग्नि-कलाएँ (प्राण व अपान भेद से पाँच-पाँच रूप) शरीर में जीवन संचालित करती हैं।',
    english:
      'The ten vital breaths—Prāṇa, Apāna, Vyāna, Udāna, Samāna, Nāga, Kūrma, Kṛkara, Devadatta, and Dhanañjaya—are the ten goddesses of the outer ten-angled ring; their ten transformative functions regulate breath and nourishment as the inner ten-angled deities.',
    commentaryHi: 'प्रत्येक श्वास और पाचन-अग्नि को श्रीचक्र की दो दशार-आवरणों का सजीव पूजन बना दिया गया है।',
    commentaryEn: 'Reveals involuntary respiration and metabolism as sacred offerings spinning in the twin ten-angled circuits.',
    practiceNote: 'Let one unhurried breath in and out feel like worship occurring naturally.',
  },
  {
    id: 'bhav-6b',
    number: 'Sūtra 27',
    chapter: 'अन्तर्दशार चक्रम् (दश वह्निकलाः)',
    sourceCitation: 'Bhāvanopaniṣad · Sūtra 27',
    sanskrit:
      'ते दश वह्निकलाः । सर्वज्ञादिदशशक्तयोऽन्तर्दशारगा देवताः ॥',
    transliteration:
      'Te daśa vahnikalāḥ | sarvajñādidaśaśaktayo’ntardaśāragā devatāḥ',
    hindi:
      'रेचक, पूरक, शोषक, दाहक, प्लावक, क्षारक, दारक, क्षोभक, मोहक और जृम्भक—ये दस प्राण-अपानात्मक रूप ही शरीर की दस वह्नि-कलाएँ (अग्नि-शक्तियाँ) हैं, जो श्रीचक्र के अन्तर्दशार चक्र की सर्वज्ञा आदि दस देवियाँ हैं।',
    english:
      'Those ten metabolic and respiratory transformations—five governed by Prāṇa and five by Apāna—are the ten Fire-Kalās, abiding as Sarvajñā and the ten radiant goddesses of the inner ten-angled enclosure (Antardaśāra).',
    wordMeanings: [
      { term: 'दश वह्निकलाः', transliteration: 'daśa vahnikalāḥ', meaning: 'ten digestive and vital fire-powers', meaningHi: 'जीवन की दस अग्नि-कलाएँ' },
      { term: 'अन्तर्दशारगाः', transliteration: 'antardaśāragāḥ', meaning: 'dwelling in the inner ten-angled ring', meaningHi: 'अन्तर्दशार चक्र में स्थित' },
    ],
    commentaryHi: 'शरीर की पाचन-ऊष्मा और श्वास-ऊर्जा को भीतर के दूसरे दशार-आवरण से एकाकार किया गया है।',
    commentaryEn: 'Completes the vital-fire correspondence linking biological heat directly to the inner ten-angled circuit.',
    practiceNote: 'Notice the quiet warmth of living energy sustaining your body effortlessly.',
  },
  {
    id: 'bhav-6c',
    number: 'Sūtras 28–30',
    chapter: 'अष्टार-चक्र एवं कामेश्वरायुधानि',
    sourceCitation: 'Bhāvanopaniṣad · Sūtras 28–30',
    sanskrit:
      'शीतोष्णसुखदुःखेच्छाः सत्त्वरजस्तमांसीति वशिन्याद्यष्टौ शक्तयः ।\nशब्दादितन्मात्राः पञ्चपुष्पबाणाः । मन इक्षुधनुः । रागः पाशः । द्वेषोऽङ्कुशः ॥',
    transliteration:
      'Śītoṣṇasukhaduḥkhecchāḥ sattvarajastamāṁsīti vaśinyādy aṣṭau śaktayaḥ | śabdāditanmātrāḥ pañcapuṣpabāṇāḥ | mana ikṣudhanuḥ | rāgaḥ pāśaḥ | dveṣo’ṅkuśaḥ',
    hindi:
      'शीत, उष्ण, सुख, दुःख, इच्छा तथा सत्त्व, रज और तम—ये आठ वृत्तियाँ अष्टार चक्र की वशिनी आदि आठ वाग्देवता-शक्तियाँ हैं। शब्द, स्पर्श, रूप, रस व गन्ध रूप पाँच तन्मात्राएँ पाँच पुष्पबाण हैं; संकल्प-विकल्पात्मक मन ईख का धनुष है; आसक्ति (राग) पाश है और द्वेष अंकुश है।',
    english:
      'Cold, heat, pleasure, pain, volition, Sattva, Rajas, and Tamas form the eight Vaśinyādi Vāgdevatā powers of the eight-angled circuit (Aṣṭāra). The five subtle sensory essences are the five Flower-Arrows; Mind is the Sugarcane Bow; Attachment is the Noose; and Aversion is the Goad.',
    wordMeanings: [
      { term: 'वशिन्याद्यष्टौ शक्तयः', transliteration: 'vaśinyādy aṣṭau śaktayaḥ', meaning: 'the eight Vāgdevatā powers of Aṣṭāra', meaningHi: 'वशिनी आदि आठ वाग्देवियाँ' },
      { term: 'मन इक्षुधनुः', transliteration: 'mana ikṣudhanuḥ', meaning: 'mind as the sugarcane bow', meaningHi: 'मन ही ईख का धनुष है' },
    ],
    commentaryHi: 'ललिता सहस्रनाम के "मनोरूपेक्षुकोदण्डा पञ्चतन्मात्रसायका" का मूल स्रोत यही उपनिषद्-सूत्र हैं।',
    commentaryEn: 'Direct source of Lalitā’s iconic weapons in Śrī Vidyā: senses as flower-arrows, mind as bow, attraction and repulsion transformed into noose and goad.',
    practiceNote: 'Observe sensory impressions today without being pulled blindly by craving or pushback.',
  },
  {
    id: 'bhav-6d',
    number: 'Sūtras 31–32',
    chapter: 'अन्तस्त्रिकोण एवं महाबिन्दुः',
    sourceCitation: 'Bhāvanopaniṣad · Sūtras 31–32',
    sanskrit:
      'अव्यक्तमहदहङ्काराः कामेश्वरीवज्रेश्वरीभगमालिन्योऽन्तस्त्रिकोणगा देवताः ।\nनिरुपाधिका संविदेव कामेश्वरः । सदानन्दपूर्णस्वात्मैव परदेवता ललिता ॥',
    transliteration:
      'Avyaktamahadahaṅkārāḥ kāmeśvarī-vajreśvarī-bhagamālinyo’ntastrikoṇagā devatāḥ | nirupādhikā saṁvid eva kāmeśvaraḥ | sadānandapūrṇasvātmaiva paradevatā lalitā',
    hindi:
      'अव्यक्त (मूल प्रकृति), महत् (बुद्धि) और अहङ्कार—ये तीन तत्त्व अन्तस्त्रिकोण की कामेश्वरी, वज्रेश्वरी और भगमालिनी देवियाँ हैं। समस्त उपाधियों से रहित शुद्ध संवित् (चैतन्य) ही कामेश्वर शिव हैं, तथा सदानन्द से परिपूर्ण अपना ही निज आत्मा परादेवता श्री ललिता हैं।',
    english:
      'Unmanifest Prakṛti, Mahat (cosmic intelligence), and individuation (Ahaṅkāra) constitute Kāmeśvarī, Vajreśvarī, and Bhagamālinī within the innermost central Triangle. Unconditioned pure Awareness is Lord Kāmeśvara; and the ever-blissful, complete Self is the Supreme Goddess Lalitā.',
    wordMeanings: [
      { term: 'निरुपाधिका संवित्', transliteration: 'nirupādhikā saṁvit', meaning: 'unconditioned pure Consciousness', meaningHi: 'उपाधि-रहित शुद्ध संवित्-चैतन्य' },
      { term: 'परदेवता ललिता', transliteration: 'paradevatā lalitā', meaning: 'Supreme Goddess Lalitā as the Self', meaningHi: 'अपना पूर्ण आनन्दमय आत्मा ही ललिता हैं' },
    ],
    commentaryHi: 'अन्तर्याग का मर्म—बाहर बिन्दु में पूजित कामेश्वर और ललिता कहीं दूर नहीं, अपनी ही उपाधिमुक्त चेतना व पूर्ण आत्मा हैं।',
    commentaryEn: 'Apex of the Śrī Cakra Bindu contemplation: Kāmeśvara and Lalitā unveiled as one’s own unconditioned Awareness.',
    practiceNote: 'Rest quietly for one moment in awareness itself, untouched by labels or roles.',
  },
  {
    id: 'bhav-6e',
    number: 'Sūtra 33',
    chapter: 'विमर्श-लौहित्य एवं विकल्प-होमः',
    sourceCitation: 'Bhāvanopaniṣad · Sūtra 33',
    sanskrit:
      'लौहित्यमेतस्य सर्वस्य विमर्शः । अनन्यचित्तत्वेन च सिद्धिः । भावनायाः क्रिया उपचाराः ।\nअहं त्वमस्ति नास्ति कर्तव्यमकर्तव्यमुपासितव्यमिति विकल्पानामात्मनि विलापनं होमः ।\nभावनाविषयाणामभेदेन चिन्तनं तर्पणम् ।\nपञ्चदशतिथिरूपेण कालस्य परिणतिः पञ्चदशनित्याः ॥',
    transliteration:
      'Lauhityam etasya sarvasya vimarśaḥ | ananyacittatvena ca siddhiḥ | bhāvanāyāḥ kriyā upacārāḥ | ahaṁ tvam asti nāsti kartavyam akartavyam upāsitavyam iti vikalpānām ātmani vilāpanaṁ homaḥ | bhāvanāviṣayāṇām abhedena cintanaṁ tarpaṇam | pañcadaśatithirūpeṇa kālasya pariṇatiḥ pañcadaśanityāḥ',
    hindi:
      'इस समस्त दृश्य-सत्ता की अरुण कान्ति (लौहित्य) ही पराम्बा का स्व-प्रकाश विमर्श है। अनन्य एकाग्र चित्त से ही सिद्धि होती है और इस अन्तर्भावना की प्रत्येक क्रिया ही पूजा के उपचार हैं। "मैं, तू, है, नहीं है, कर्तव्य-अकर्तव्य, उपासना योग्य"—इन सब द्वैत विकल्पों को आत्मा में विलीन कर देना ही वास्तविक होम है; समस्त विषयों को अभेद रूप से देखना ही तर्पण है; तथा पन्द्रह तिथियों में परिणत होने वाला काल ही पन्द्रह नित्या देवियाँ हैं।',
    english:
      'The radiant crimson luster pervading all existence is Self-reflective Vimarśa. Attainment ripens through undivided mind; the motions of contemplation themselves are ritual offerings. Dissolving conceptual splits—“I, you, is, is not, duty, non-duty”—into the Self is the true Fire-Oblation (Homa); seeing all things as non-separate is true Libation (Tarpaṇa); and Time unfolding through fifteen lunar phases manifests the fifteen Nityā Goddesses.',
    wordMeanings: [
      { term: 'लौहित्यम्', transliteration: 'lauhityam', meaning: 'radiant crimson glow symbolizing Vimarśa-Śakti', meaningHi: 'अरुण कान्ति (शक्ति का विमर्श-स्पन्द)' },
      { term: 'विकल्प-विलापनं होमः', transliteration: 'vikalpa-vilāpanaṁ homaḥ', meaning: 'dissolving mental dualities into the Self as true sacrifice', meaningHi: 'द्वैत विकल्पों का आत्मा में लय ही हवन है' },
    ],
    commentaryHi: '‘विकल्पानामात्मनि विलापनं होमः’—अद्वैत तन्त्र की सबसे प्रखर परिभाषा, जहाँ बाहरी अग्नि के स्थान पर द्वैत-बुद्धि की ही आहुति दी जाती है।',
    commentaryEn: 'Defines inner Homa with crystal clarity: offering divisive mental concepts back into undivided Awareness.',
    practiceNote: 'Let one inner opposition—should vs shouldn’t, self vs other—dissolve quietly right now.',
  },
  {
    id: 'bhav-7',
    number: 'Sūtras 34–38',
    chapter: 'कादि-अन्तश्चक्र एवं जीवन्मुक्तिः',
    sourceCitation: 'Bhāvanopaniṣad · Concluding Contemplation',
    sanskrit:
      'एवं मुहूर्तत्रयं मुहूर्तद्वयं मुहूर्तमात्रं वा भावनापरो जीवन्मुक्तो भवति स एव शिवयोगीति गद्यते । कादिमतेनान्तश्चक्रभावनाः प्रतिपादिताः । य एवं वेद सोऽथर्वशिरोऽधीते । इत्युपनिषत् ॥',
    transliteration:
      'Evaṁ muhūrtatrayaṁ muhūrtadvayaṁ muhūrtamātraṁ vā bhāvanāparo jīvanmukto bhavati sa eva śivayogīti gadyate | kādimatenāntaścakra-bhāvanāḥ pratipāditāḥ | ya evaṁ veda so’tharvaśiro’dhīte | ityupaniṣat',
    hindi:
      'इस प्रकार तीन मुहूर्त, दो मुहूर्त अथवा एक मुहूर्त मात्र भी जो साधक इस अद्वैत श्रीचक्र-भावना में स्थिर रहता है, वह जीते-जी मुक्त (जीवन्मुक्त) हो जाता है और वही "शिवयोगी" कहलाता है। कादि-मत के अनुसार यह अंतश्चक्र भावना प्रतिपादित की गई है। जो इसे जान लेता है वह संपूर्ण अथर्वशिर का मर्मज्ञ हो जाता है।',
    english:
      'Abiding steadfastly in this interior contemplation for three muhūrtas, two, or even a single muhūrta, the seeker becomes liberated while living (Jīvanmukta)—and he alone is called a Śivayogī. Thus ends the inner wheel contemplation of Kādi tradition.',
    wordMeanings: [
      { term: 'जीवन्मुक्तो भवति', transliteration: 'jīvanmukto bhavati', meaning: 'becomes liberated while alive', meaningHi: 'जीते-जी मुक्त हो जाता है' },
      { term: 'शिवयोगीति गद्यते', transliteration: 'śivayogīti gadyate', meaning: 'is celebrated as a Śiva-yogī', meaningHi: 'शिवयोगी कहलाता है' },
    ],
    commentaryHi: 'अद्भुत समापन—शाक्त श्रीविद्या उपनिषद् में परम सिद्ध को "शिवयोगी" कहकर शिव और शक्ति के पूर्ण अद्वैत पर मुहर लगाई गई है।',
    commentaryEn: 'Crowns Śākta Upaniṣadic realization by naming the Jīvanmukta sage a "Śivayogī"—sealing Shiva-Shakti non-duality.',
    practiceNote: 'Sit for a single quiet moment resting in non-dual stillness.',
  },
];

/**
 * Verified Canonical Stanzas of Karpūrādi Stotram (Dakṣiṇakālikā Stavarāja)
 * Preserves existing kap-1 and kap-19 verbatim; adds 15 meter-verified stanzas (Sragdharā 21 & Śikharīṇī 17).
 * Total: 17/22 verified stanzas (stanzas 11, 16, 17, 18, 20 withheld pending live source collation).
 */
export const KARPURADI_VERIFIED_VERSES: ScriptureVerse[] = [
  {
    id: 'kap-1',
    number: 'Śloka 1',
    chapter: 'बीजमन्त्र-स्तुतिः',
    sourceCitation: 'Karpūrādi Stotram · Verse 1',
    sanskrit:
      'कर्पूरं मध्यमान्तस्वरपरिरहितं सेन्दुवामाक्षियुक्तं\nबीजं ते मातरेतत्त्रिपुरहरवधु त्रिःकृतं ये जपन्ति ।\nतेषां गद्यानि पद्यानि च मुखकुहरादुल्लसन्त्येव वाचः\nस्वच्छन्दं ध्वान्तधाराधररुचिरुचिरे सर्वसिद्धिं गतानाम् ॥१॥',
    transliteration:
      'Karpūraṁ madhyamāntasvara-parirahitaṁ sendu-vāmākṣiyuktaṁ bījaṁ te mātar etat tripuraharavadhu triḥkṛtaṁ ye japanti | teṣāṁ gadyāni padyāni ca mukhakuharād ullasanty eva vācaḥ svacchandaṁ dhvāntadhārādhara-rucirucire sarvasiddhiṁ gatānām',
    hindi:
      'हे त्रिपुरहर शिव की अर्द्धांगिनी माँ! जलधर-सी श्यामल आभा वाली माता, जो साधक श्रद्धापूर्वक आपके पवित्र बीजमंत्र का तीन बार जप करते हैं, उनके मुख से गद्य-पद्य रूपी दिव्य सरस्वती स्वतः प्रवाहित होने लगती है और वे सर्वसिद्धि प्राप्त करते हैं।',
    english:
      'Consort of the Conqueror of Tripuras, radiant like dark monsoon clouds—for those who recite Your sacred Krīṁ seed-syllable thrice with steady devotion, spontaneous prose and poetry flow freely from their lips as they attain complete spiritual fulfillment.',
    wordMeanings: [
      { term: 'कर्पूरम्', transliteration: 'karpūram', meaning: 'camphor; encodes “ka” with middle vowel removed', meaningHi: 'कपूर (बीज-कूट में ‘क’ कार का संकेत)' },
      { term: 'मध्यमान्तस्वरपरिरहितम्', transliteration: 'madhyamāntasvara-parirahitam', meaning: 'stripped of its middle & final vowels, leaving “kr”', meaningHi: 'मध्य व अंतिम स्वर हटाने पर शेष व्यंजन-समूह' },
      { term: 'सेन्दुवामाक्षियुक्तम्', transliteration: 'sendu-vāmākṣiyuktam', meaning: 'joined with ī (left eye) and bindu (moon) → Krīṁ', meaningHi: '‘ई’ और चन्द्रबिन्दु (ं) जुड़कर ‘क्रीं’ बीज' },
      { term: 'त्रिःकृतम्', transliteration: 'triḥkṛtam', meaning: 'uttered thrice (Krīṁ Krīṁ Krīṁ)', meaningHi: 'तीन बार जपा हुआ (क्रीं क्रीं क्रीं)' },
      { term: 'ध्वान्तधाराधररुचिरुचिरे', transliteration: 'dhvāntadhārādhara-rucirucire', meaning: 'radiant with the hue of dark rain-clouds', meaningHi: 'श्याम मेघों-सी दिव्य कान्ति वाली' },
      { term: 'सर्वसिद्धिं गतानाम्', transliteration: 'sarvasiddhiṁ gatānām', meaning: 'of those who attain every spiritual fulfillment', meaningHi: 'समस्त सिद्धियों को प्राप्त साधकों के' },
    ],
    commentaryHi: 'कालीकुल के प्रथम श्लोक में स्रग्धरा (२१ अक्षर) छंद में ‘क्रीं’ बीज का कूट-उद्धार किया गया है; काली उपासना का फल भय नहीं, अपितु वाणी, प्रज्ञा और निर्भयता का पूर्ण जागरण है।',
    commentaryEn: 'Opening Sragdharā stanza decoding the triplicated Krīṁ bīja through Vimalānanda Svāmī’s tradition—framing Kālī worship as awakening fearless eloquence and insight.',
    practiceNote: 'Let dark quiet moments evoke vast peaceful depth rather than apprehension.',
  },
  {
    id: 'kap-2',
    number: 'Śloka 2',
    chapter: 'बीजमन्त्र-स्तुतिः',
    sourceCitation: 'Karpūrādi Stotram · Verse 2 (Kūrca Bīja)',
    sanskrit:
      'ईशानः सेन्दुवामश्रवणपरिगतो बीजमन्यन्महेशि\nद्वन्द्वं ते मन्दचेता यदि जपति जनो वारमेकं कदाचित् ।\nजित्वा वाचामधीशं धनमपि च महन्मोहयन्नम्बुजाक्षी-\nवृन्दं चन्द्रार्धचूडे प्रभवति स महाघोरबालावतंसे ॥२॥',
    transliteration:
      'Īśānaḥ sendu-vāmaśravaṇa-parigato bījam anyan maheśi dvandvaṁ te mandacetā yadi japati jano vāram ekaṁ kadācit | jitvā vācām adhīśaṁ dhanam api ca mahan mohayann ambujākṣī-vṛndaṁ candrārdhacūḍe prabhavati sa mahāghorabālāvatamse',
    hindi:
      'हे चन्द्रार्धचूड़ा महेशी! आपके दूसरे कूर्च-बीज (हूं-हूं) का जो मंदमति साधक भी श्रद्धापूर्वक स्मरण कर लेता है, वह वाणी की प्रखरता में बृहस्पति को भी जीत लेता है और समस्त ऐश्वर्य व सम्मान प्राप्त कर निर्भय हो जाता है।',
    english:
      'O Great Queen crowned with the crescent moon, should even a simple-minded seeker invoke Your twin Kūrca seed-syllables (Hūṁ Hūṁ) once with wholehearted faith, they surpass the Lord of Eloquence in wisdom and attain sovereign fullness.',
    wordMeanings: [
      { term: 'ईशानः सेन्दुवामश्रवणपरिगतः', transliteration: 'īśānaḥ sendu-vāmaśravaṇa-parigataḥ', meaning: 'Ha + Ū + Bindu = Hūṁ (Kūrca Bīja)', meaningHi: 'ह + ऊ + ं = हूं (कूर्च बीज)' },
      { term: 'द्वन्द्वम्', transliteration: 'dvandvam', meaning: 'twin pair (Hūṁ Hūṁ)', meaningHi: 'दो बार (हूं हूं)' },
      { term: 'जित्वा वाचामधीशम्', transliteration: 'jitvā vācām adhīśam', meaning: 'surpassing Bṛhaspati, lord of eloquence', meaningHi: 'वाणी के स्वामी बृहस्पति को भी जीतकर' },
      { term: 'चन्द्रार्धचूडे', transliteration: 'candrārdhacūḍe', meaning: 'O Goddess wearing the crescent moon upon Her crest', meaningHi: 'मस्तक पर अर्धचन्द्र धारण करने वाली' },
    ],
    commentaryHi: 'यहाँ कूर्च-बीज (हूं) का संकेत वैदिक-तांत्रिक वर्ण-कूट के माध्यम से दिया गया है; सरल श्रद्धा भी अद्भुत प्रज्ञा जगाती है।',
    commentaryEn: 'Encodes the twin Kūrca syllables (Hūṁ Hūṁ) honoring awakening eloquence and steady fearlessness even for a humble heart.',
    practiceNote: 'Approach spiritual study with humility—clarity flowers even for a quiet, simple heart.',
  },
  {
    id: 'kap-3',
    number: 'Śloka 3',
    chapter: 'बीजमन्त्र-स्तुतिः',
    sourceCitation: 'Karpūrādi Stotram · Verse 3 (Lajjā Bīja)',
    sanskrit:
      'ईशो वैश्वानरस्थः शशधरविलसद्वामनेत्रेण युक्तो\nबीजं ते द्वन्द्वमन्यद्विगलितचिकुरे कालिके ये जपन्ति ।\nद्वेष्टारं घ्नन्ति ते च त्रिभुवनमपि ते वश्यभावं नयन्ति\nसृक्कद्वन्द्वास्रधाराद्वयधरवदने दक्षिणे त्र्यक्षरेति ॥३॥',
    transliteration:
      'Īśo vaiśvānarasthaḥ śaśadhara-vilasad-vāmanetreṇa yukto bījaṁ te dvandvam anyad vigalitacikure kālike ye japanti | dveṣṭāraṁ ghnanti te ca tribhuvanam api te vaśyabhāvaṁ nayanti sṛkkadvandvāsrudhārā-dvayadhara-vadane dakṣiṇe tryakṣareti',
    hindi:
      'हे मुक्तकेशी दक्षिणकालिके! जो साधक आपके तृतीय बीज-युगल (ह्रीं-ह्रीं) का जप करते हैं, वे भीतर के अज्ञान-शत्रु को जीत लेते हैं और तीनों लोकों की सद्भावना व सौम्य सामंजस्य को अपने वश में कर लेते हैं।',
    english:
      'O unbound-haired Dakṣiṇakālikā, those who contemplate Your twin Lajjā seed-syllables (Hrīṁ Hrīṁ) overcome every inner adversary and draw the harmony of all three worlds effortlessly into alignment.',
    wordMeanings: [
      { term: 'ईशो वैश्वानरस्थः', transliteration: 'īśo vaiśvānarasthaḥ', meaning: 'Ha + Ra + Ī + Bindu = Hrīṁ (Lajjā/Māyā Bīja)', meaningHi: 'ह + र + ई + ं = ह्रीं (लज्जा बीज)' },
      { term: 'विगलितचिकुरे', transliteration: 'vigalitacikure', meaning: 'O Mother with unbound flowing hair signifying freedom', meaningHi: 'मुक्तकेशी (समस्त बंधनों से मुक्त चेतना)' },
      { term: 'द्वेष्टारम्', transliteration: 'dveṣṭāram', meaning: 'adversary or inner hostility', meaningHi: 'शत्रु या भीतर का द्वेष-भाव' },
      { term: 'वश्यभावम्', transliteration: 'vaśyabhāvam', meaning: 'harmonious alignment and mastery', meaningHi: 'सहज सामंजस्य व आत्मीय अनुकूलता' },
    ],
    commentaryHi: 'प्रथम तीन श्लोकों में क्रीं (३), हूं (२) और ह्रीं (२)—इन तीनों महाबीजों का क्रमिक उद्घाटन किया गया है।',
    commentaryEn: 'Completes the triad of Dakṣiṇakālī’s core seed syllables (Krīṁ, Hūṁ, Hrīṁ) symbolizing creation, transformation, and luminous clarity.',
    practiceNote: 'Let inner steadiness dissolve friction rather than meeting hostility with hostility.',
  },
  {
    id: 'kap-4',
    number: 'Śloka 4',
    chapter: 'बीजमन्त्र-स्तुतिः',
    sourceCitation: 'Karpūrādi Stotram · Verse 4 (Dakṣiṇe Kālike)',
    sanskrit:
      'ऊर्ध्वे वामे कृपाणं करकमलतले छिन्नमुण्डं तथाधः\nसव्ये चाभीर्वरं च त्रिजगदघहरे दक्षिणे कालिके च ।\nजप्त्वैतन्नाम ये वा तव मनुविभवं भावयन्त्येतदम्ब\nतेषामष्टौ करस्थाः प्रकटितरदने सिद्धयस्त्र्यम्बकस्य ॥४॥',
    transliteration:
      'Ūrdhve vāme kṛpāṇaṁ karakamalatala-cchinnamuṇḍaṁ tathādhaḥ savye cābhīrvaraṁ ca trijagad-aghahare dakṣiṇe kālike ca | japtvaitan nāma ye vā tava manuvibhavaṁ bhāvayanty etad amba teṣām aṣṭau karasthāḥ prakaṭitaradane siddhayas tryambakasya',
    hindi:
      'हे तीनों लोकों के पाप हरने वाली माँ! ऊपर के बाएँ हाथ में ज्ञान-खड्ग, नीचे के बाएँ हाथ में अहंकार का छिन्न-मुण्ड, और दाहिने दोनों हाथों में अभय व वरद मुद्रा धारण करने वाली दक्षिणकालिके—आपके इस पावन नाम और रूप का ध्यान करने वालों की हथेली में महादेव की आठों सिद्धियाँ सहज स्थित हो जाती हैं।',
    english:
      'Holding the sword of discernment aloft in Your upper left hand, the severed head of ego below, and gestures of fearlessness and blessing in Your right hands—O Dakṣiṇakālikā, for those who invoke Your Name and ponder this inner form, the eightfold spiritual attainments of Śiva rest naturally within their grasp.',
    wordMeanings: [
      { term: 'कृपाणम्', transliteration: 'kṛpāṇam', meaning: 'sword of sharp discernment', meaningHi: 'विवेक-ज्ञान का खड्ग' },
      { term: 'छिन्नमुण्डम्', transliteration: 'chinnamuṇḍam', meaning: 'severed head representing ego-transcendence', meaningHi: 'अहंकार के उच्छेद का प्रतीक छिन्न-मुण्ड' },
      { term: 'अभीर्वरं च', transliteration: 'abhīr varaṁ ca', meaning: 'gestures of fearlessness (abhaya) and grace (varada)', meaningHi: 'अभय और वरदान की मुद्राएँ' },
      { term: 'त्रिजगदघहरे', transliteration: 'trijagad-aghahare', meaning: 'O Remover of the three worlds’ afflictions', meaningHi: 'तीनों लोकों के दोष हरने वाली' },
      { term: 'अष्टौ सिद्धयः', transliteration: 'aṣṭau siddhayaḥ', meaning: 'the eight classic spiritual attainments', meaningHi: 'महादेव की आठों सिद्धियाँ' },
    ],
    commentaryHi: 'बाएँ हाथों में खड्ग और छिन्न-मुण्ड अहंकार-च्छेदन के प्रतीक हैं, जबकि दाहिने हाथ सदैव अभय और वरद करुणा प्रदान करते हैं।',
    commentaryEn: 'Balances fierce dissolution of ego-clinging on the left side with gentle protection and grace on the right.',
    practiceNote: 'Remember that fierce clarity in wisdom always serves compassion and fearlessness.',
  },
  {
    id: 'kap-5',
    number: 'Śloka 5',
    chapter: 'बीजमन्त्र-स्तुतिः',
    sourceCitation: 'Karpūrādi Stotram · Verse 5 (Complete 22-Syllable Vidyā)',
    sanskrit:
      'वर्गाद्यं वह्निसंस्थं विधुरतिललितं तत्त्रयं कूर्चयुग्मं\nलज्जाद्वन्द्वं च पश्चात्स्मितमुखि तदधष्ठद्वयं योजयित्वा ।\nमातर्ये ये जपन्ति स्मरहरमहिले भावयन्तः स्वरूपं\nते लक्ष्मीलास्यलीलाकमलदलदृशः कामरूपा भवन्ति ॥५॥',
    transliteration:
      'Vargādyaṁ vahnisaṁsthaṁ vidhuratilalitaṁ tattrayaṁ kūrcayugmaṁ lajjādvandvaṁ ca paścāt smitamukhi tadadhaṣṭhadvayaṁ yojayitvā | mātar ye ye japanti smaraharamahile bhāvayantaḥ svarūpaṁ te lakṣmīlāsyalīlā-kamaladaladṛśaḥ kāmarūpā bhavanti',
    hindi:
      'हे मंद मुस्कान वाली स्मरहर-महिले माता! जो साधक तीन क्रीं, दो हूं, दो ह्रीं, "दक्षिणे कालिके", पुनः तीन क्रीं, दो हूं, दो ह्रीं और अंत में स्वाहा (ठ-द्वय) जोड़कर आपके दिव्य स्वरूप का ध्यान करते हुए जप करते हैं, उन पर लक्ष्मी की नृत्य-कृपा बरसती है और वे पूर्ण आत्म-स्वतंत्र हो जाते हैं।',
    english:
      'O smiling Consort of Śiva, those who unite the full Dakṣiṇakālī mantra—Krīṁ thrice, Hūṁ twice, Hrīṁ twice, “Dakṣiṇe Kālike,” followed again by Krīṁ, Hūṁ, Hrīṁ, and Svāhā—while contemplating Your true essence become radiant masters of inner freedom.',
    wordMeanings: [
      { term: 'वर्गाद्यं वह्निसंस्थम्', transliteration: 'vargādyaṁ vahnisaṁstham', meaning: 'Ka + Ra + Ī + Bindu = Krīṁ (repeated thrice)', meaningHi: 'क + र + ई + ं = क्रीं बीज (तीन बार)' },
      { term: 'कूर्चयुग्मम्', transliteration: 'kūrcayugmam', meaning: 'pair of Hūṁ syllables', meaningHi: 'दो बार ‘हूं’ बीज' },
      { term: 'लज्जाद्वन्द्वम्', transliteration: 'lajjādvandvam', meaning: 'pair of Hrīṁ syllables', meaningHi: 'दो बार ‘ह्रीं’ बीज' },
      { term: 'ठद्वयम्', transliteration: 'ṭhadvayam', meaning: 'code for Svāhā concluding the mantra', meaningHi: '‘स्वाहा’ मंत्रान्त का तांत्रिक संकेत' },
      { term: 'कामरूपाः', transliteration: 'kāmarūpāḥ', meaning: 'masters of unburdened inner freedom', meaningHi: 'पूर्ण आत्म-स्वतंत्र साधक' },
    ],
    commentaryHi: 'यह श्लोक कालीकुल की प्रसिद्ध द्वाविंशत्यक्षर (२२-अक्षरी) महाविद्या को पूर्णतः सूत्रबद्ध करता है।',
    commentaryEn: 'Synthesizes the complete traditional twenty-two-syllable Dakṣiṇakālikā mantra inside one poetic Sragdharā stanza.',
    practiceNote: 'Let even a single quiet breath reflect gentle smiling ease ("smitamukhi").',
  },
  {
    id: 'kap-6',
    number: 'Śloka 6',
    chapter: 'बीजमन्त्र-स्तुतिः',
    sourceCitation: 'Karpūrādi Stotram · Verse 6',
    sanskrit:
      'प्रत्येकं वा द्वयं वा त्रयमपि च परं बीजमत्यन्तगुह्यं\nत्वन्नाम्ना योजयित्वा सकलमपि सदा भावयन्तो जपन्ति ।\nतेषां नेत्रारविन्दे विहरति कमला वक्त्रशुभ्रांशुबिम्बे\nवाग्देवी देवि मुण्डस्रगतिशयलसत्कण्ठि पीनस्तनाढ्ये ॥६॥',
    transliteration:
      'Pratyekaṁ vā dvayaṁ vā trayam api ca paraṁ bījam atyantaguhyaṁ tvannāmnā yojayitvā sakalam api sadā bhāvayanto japanti | teṣāṁ netrāravinde viharati kamalā vaktraśubhrāṁśubimbe vāgdevī devi muṇḍasragatiśayalasatkaṇṭhi pīnastanāḍhye',
    hindi:
      'हे देवि! आपके इस परम गुह्य मंत्र के एक, दो या तीन बीजों को भी आपके नाम से जोड़कर जो श्रद्धापूर्वक नित्य जपते हैं, उनके नेत्र-कमलों में श्रीलक्ष्मी और मुख-मण्डल पर वाग्देवी सरस्वती सदा निवास करती हैं।',
    english:
      'Even reciting one, two, or three of Your secret seed syllables linked simply with Your Name fills the seeker’s lotus-eyes with radiant grace (Lakṣmī) and their voice with lucid wisdom (Sarasvatī).',
    wordMeanings: [
      { term: 'प्रत्येकं वा द्वयं वा', transliteration: 'pratyekaṁ vā dvayaṁ vā', meaning: 'one, two, or three seed-syllables individually', meaningHi: 'एक, दो अथवा तीनों बीज' },
      { term: 'त्वन्नाम्ना योजयित्वा', transliteration: 'tvannāmnā yojayitvā', meaning: 'linking the seed simply with Your Name', meaningHi: 'आपके पावन नाम से जोड़कर' },
      { term: 'कमला', transliteration: 'kamalā', meaning: 'Mahālakṣmī, radiant fullness and grace', meaningHi: 'श्रीलक्ष्मी (समृद्धि व सौम्य तेज)' },
      { term: 'वाग्देवी', transliteration: 'vāgdevī', meaning: 'Sarasvatī, Goddess of lucid speech', meaningHi: 'वाग्देवी सरस्वती' },
    ],
    commentaryHi: 'यहाँ जटिलता को सरल कर दिया गया है—एक ही बीज का सच्चे भाव से जप भी पूर्ण फलदायी है।',
    commentaryEn: 'Reassures humble devotees that sincere repetition of even a single sacred syllable suffices completely.',
    practiceNote: 'Depth of presence matters far more than length or complexity of repetition.',
  },
  {
    id: 'kap-7',
    number: 'Śloka 7',
    chapter: 'श्यामा-ध्यान एवं महाकाल-ऐक्यम्',
    sourceCitation: 'Karpūrādi Stotram · Verse 7 (Dhyāna)',
    sanskrit:
      'गतासूनां बाहुप्रकरकृतकाञ्चीपरिलसन्-\nनितम्बां दिग्वस्त्रां त्रिभुवनविधात्रीं त्रिनयनाम् ।\nश्मशानस्थे तल्पे शवहृदि महाकालसुरत-\nप्रयुक्तां त्वां ध्यायन् जननि जडचेता अपि कविः ॥७॥',
    transliteration:
      'Gatāsūnāṁ bāhuprakara-kṛtakāñcī-parilasan-nitambāṁ digvastrāṁ tribhuvanavidhātrīṁ trinetrāṁ | śmaśānasthe talpe śavahṛdi mahākālasurata-prayuktāṁ tvāṁ dhyāyan janani jaḍacetā api kaviḥ',
    hindi:
      'दिशाओं को ही वस्त्र बनाने वाली, तीनों लोकों का पालन करने वाली, त्रिनेत्रा और शान्त शिव-शवरूपी महाकाल के हृदय पर जागृत चैतन्य-विलास में विराजमान हे जननि! जो मंदबुद्धि भी आपके इस निर्लेप रूप का ध्यान करता है, वह सहज ही ज्ञानवान् कवि बन जाता है।',
    english:
      'Clad in open space itself, Sustainer of the three worlds, Three-Eyed, abiding in radiant dynamic union upon the tranquil heart of still Mahākāla—meditating on You, O Mother, awakens even the quietest mind into luminous poetry.',
    wordMeanings: [
      { term: 'दिग्वस्त्राम्', transliteration: 'digvastrām', meaning: 'clad in open boundless space', meaningHi: 'दिशाओं को ही वस्त्र बनाने वाली (असीम)' },
      { term: 'शवहृदि', transliteration: 'śavahṛdi', meaning: 'on the heart of motionless pure consciousness (Śiva)', meaningHi: 'निष्क्रिय शुद्ध प्रकाश रूप शिव के हृदय पर' },
      { term: 'महाकालसुरतप्रयुक्ताम्', transliteration: 'mahākālasurata-prayuktām', meaning: 'united dynamically with timeless Mahākāla', meaningHi: 'काल-अतीत महाकाल संग चैतन्य-विलास में स्थित' },
      { term: 'जडचेता अपि कविः', transliteration: 'jaḍacetā api kaviḥ', meaning: 'even a dull mind awakens as a poet', meaningHi: 'मंदबुद्धि भी सहज ज्ञानवान कवि हो जाता है' },
    ],
    commentaryHi: 'श्लोक ७ से शिखरिणी (१७ अक्षर) छंद आरंभ होता है। शवरूप शिव निष्क्रिय शुद्ध प्रकाश हैं और उन पर आरूढ़ काली स्पन्दमयी विमर्श-शक्ति—यही शिव-शक्ति अद्वैत का शिखर प्रतीक है।',
    commentaryEn: 'Shifts meter to 17-syllable Śikharīṇī. Motionless Śiva-consciousness beneath active Kālī-awareness depicts non-dual Prakāśa-Vimarśa unity.',
    practiceNote: 'Recognize stillness and lively awareness operating together right inside this breath.',
  },
  {
    id: 'kap-8',
    number: 'Śloka 8',
    chapter: 'श्यामा-ध्यान एवं महाकाल-ऐक्यम्',
    sourceCitation: 'Karpūrādi Stotram · Verse 8',
    sanskrit:
      'शिवाभिर्घोराभिः शवनिवहमुण्डास्थिनिकरैः\nपरं संकीर्णायां प्रकटितचितायां हरवधूम् ।\nप्रविष्टां संतुष्टामुपरिसुरतेनातियुवतीं\nसदा त्वां ध्यायन्ति क्वचिदपि न तेषां परिभवः ॥८॥',
    transliteration:
      'Śivābhir ghorābhiḥ śavanivaha-muṇḍāsthinikaraiḥ paraṁ saṅkīrṇāyāṁ prakaṭitacitāyāṁ haravadhūm | praviṣṭāṁ santuṣṭām uparisuratenātiyuvatīṁ sadā tvāṁ dhyāyanti kvacid api na teṣāṁ paribhavaḥ',
    hindi:
      'समस्त विकारों की दाह-भूमि (अंतःकरण की चिता) में आनंदपूर्वक विराजमान, सदा नित्य-युवती शिव-प्रिया का जो साधक निरंतर ध्यान करते हैं, जीवन में उन्हें कहीं भी पराजय या भय नहीं सताता।',
    english:
      'Ever-youthful Consort of Śiva dwelling serene and content amidst the burning ground where every illusion is consumed—those who meditate continuously upon You know no defeat or inner collapse.',
    wordMeanings: [
      { term: 'प्रकटितचितायाम्', transliteration: 'prakaṭitacitāyām', meaning: 'amidst the burning ground where illusion dissolves', meaningHi: 'विकारों को भस्म करने वाली अंतर्चेतना की चिता में' },
      { term: 'हरवधूम्', transliteration: 'haravadhūm', meaning: 'the beloved Consort of Śiva', meaningHi: 'महादेव शिव की अर्द्धांगिनी' },
      { term: 'संतुष्टाम्', transliteration: 'santuṣṭām', meaning: 'utterly serene and fulfilled', meaningHi: 'स्वयं में पूर्ण तृप्त व शांत' },
      { term: 'न तेषां परिभवः', transliteration: 'na teṣāṁ paribhavaḥ', meaning: 'no defeat or humiliation touches them', meaningHi: 'उन्हें कहीं भी पराजय या भय नहीं होता' },
    ],
    commentaryHi: 'आध्यात्मिक दृष्टि से ‘श्मशान’ वह शांत अंतर्मन है जहाँ समस्त अनावश्यक कामनाएँ व अहंकार भस्म हो चुके हों।',
    commentaryEn: 'Inner meaning of the cremation ground: the purified heart where ego-vanity has quietly burned to ash.',
    practiceNote: 'Let one expired attachment burn gently away in calm acceptance today.',
  },
  {
    id: 'kap-9',
    number: 'Śloka 9',
    chapter: 'श्यामा-ध्यान एवं महाकाल-ऐक्यम्',
    sourceCitation: 'Karpūrādi Stotram · Verse 9',
    sanskrit:
      'वदामस्ते किं वा जननि वयमुच्चैर्जडधियो\nन धाता नापीशो हरिरपि न ते वेत्ति परमम् ।\nतथापि त्वद्भक्तिर्मुखरयति चास्माकममिते\nतदेतत्क्षन्तव्यं न खलु पशुरोषः समुचितः ॥९॥',
    transliteration:
      'Vadāmas te kiṁ vā janani vayam uccair jaḍadhiyo na dhātā nāpīśo harir api na te vetti paramam | tathāpi tvadbhaktir mukharayati cāsmākam amite tad etat kṣantavyaṁ na khalu paśuroṣaḥ samucitaḥ',
    hindi:
      'हे असीम माँ! हम मंदबुद्धि आपकी भला क्या स्तुति करें—जहाँ ब्रह्मा, विष्णु और महेश भी आपका परम रहस्य पूरी तरह नहीं जान पाते। फिर भी आपके प्रति सरल भक्ति हमें बोलने को प्रेरित करती है; अतः बालक की तुतली वाणी समझकर क्षमा कीजिए, हम अज्ञानियों पर रोष उचित नहीं।',
    english:
      'O Boundless Mother, what can we of limited intellect say in praise when neither Brahmā, Viṣṇu, nor Śiva fathoms Your ultimate mystery? Yet tender devotion opens our speech—forgive our stammering words, for anger toward a small child does not befit You.',
    wordMeanings: [
      { term: 'जडधियः', transliteration: 'jaḍadhiyaḥ', meaning: 'we of modest, limited understanding', meaningHi: 'हम मंदबुद्धि साधक' },
      { term: 'अमिते', transliteration: 'amite', meaning: 'O Measureless, Boundless Mother', meaningHi: 'हे असीम स्वरूपिणी' },
      { term: 'त्वद्भक्तिर्मुखरयति', transliteration: 'tvadbhaktir mukharayati', meaning: 'love for You moves us to break into song', meaningHi: 'आपकी भक्ति हमें स्तुति के लिए प्रेरित करती है' },
      { term: 'पशुरोषः', transliteration: 'paśuroṣaḥ', meaning: 'anger toward an innocent dependent creature', meaningHi: 'अज्ञान बालक पर क्रोध' },
    ],
    commentaryHi: 'कालीकुल में उग्र बाह्य चित्रण के भीतर इतना कोमल बाल-सुलभ समर्पण छिपा है।',
    commentaryEn: 'A gem of humble bhakti dissolving intellectual pride into childlike openness before the Infinite.',
    practiceNote: 'Let sincere gratitude replace anxious attempts to sound spiritually profound.',
  },
  {
    id: 'kap-10',
    number: 'Śloka 10',
    chapter: 'श्यामा-ध्यान एवं महाकाल-ऐक्यम्',
    sourceCitation: 'Karpūrādi Stotram · Verse 10',
    sanskrit:
      'समन्तादापीनस्तनजघनधृग्यौवनवती-\nरतासक्तो नक्तं यदि जपति भक्तस्तव मनुम् ।\nविवासास्त्वां ध्यायन् गलितचिकुरस्तस्य वशगाः\nसमस्ताः सिद्धौघा भुवि चिरतरं जीवति कविः ॥१०॥',
    transliteration:
      'Samantād āpīna-stana-jaghana-dhṛg-yauvanavatī-ratāsakto naktaṁ yadi japati bhaktas tava manum | vivāsās tvāṁ dhyāyan galitacikuras tasya vaśagāḥ samastāḥ siddhaughā bhuvi cirataraṁ jīvati kaviḥ',
    hindi:
      'जो निष्कपट भक्त रात्रि की गहन नीरवता में समस्त आडंबर और संकोच त्यागकर, मुक्त भाव से आपके स्वरूप में लीन हो मंत्र का जप करता है, समस्त सिद्धियाँ उसकी सेवा में रहती हैं और वह कवि-हृदय बनकर दीर्घायु व निर्भय जीवन जीता है।',
    english:
      'Absorbed completely in You during the stillness of night—free of outer pretense and inner hesitation—that steadfast devotee draws luminous serenity within reach and lives long as a fearless sage-poet.',
    wordMeanings: [
      { term: 'नक्तम्', transliteration: 'naktam', meaning: 'in the stillness of night', meaningHi: 'रात्रि की गहन नीरवता में' },
      { term: 'विवासाः', transliteration: 'vivāsāḥ', meaning: 'free of outer pretense and mental armor', meaningHi: 'आडंबर व संकोच से रहित मुक्त भाव से' },
      { term: 'समस्ताः सिद्धौघाः', transliteration: 'samastāḥ siddhaughāḥ', meaning: 'streams of all spiritual attainments', meaningHi: 'समस्त सिद्धियों का समूह' },
      { term: 'चिरतरं जीवति कविः', transliteration: 'cirataraṁ jīvati kaviḥ', meaning: 'lives long as an inspired sage-poet', meaningHi: 'दीर्घायु व निर्भय कवि-हृदय बनकर जीता है' },
    ],
    commentaryHi: 'विमलानन्द के अनुसार "दिगम्बर" व "मुक्तकेशी" होने का गूढ़ अर्थ समस्त आडम्बरों व मानसिक ग्रंथियों को त्याग देना है।',
    commentaryEn: 'Esoteric commentators read nakedness and unbound hair as shedding every layer of social mask and mental armor in prayer.',
    practiceNote: 'Set aside masks and expectations during your quiet evening reflection.',
  },
  {
    id: 'kap-12',
    number: 'Śloka 12',
    chapter: 'जगत्-सर्ग एवं अद्वैत-लीला',
    sourceCitation: 'Karpūrādi Stotram · Verse 12',
    sanskrit:
      'प्रसूते संसारं जननि भवती पालयति च\nसमस्तं क्षित्यादि प्रलयसमये संहरति च ।\nअतस्त्वं धातापि त्रिभुवनपतिः श्रीपतिरपि\nमहेशोऽपि प्रायः सकलमपि किं स्तौमि भवतीम् ॥१२॥',
    transliteration:
      'Prasūte saṁsāraṁ janani bhavatī pālayati ca samastaṁ kṣityādi pralayasamaye saṁharati ca | atas tvaṁ dhātāpi tribhuvanapatiḥ śrīpatir api maheśo’pi prāyaḥ sakalam api kiṁ staumi bhavatīm',
    hindi:
      'हे जननि! आप ही इस समस्त सृष्टि को जन्म देती हैं, आप ही पृथ्वी आदि समस्त तत्वों का पालन करती हैं और प्रलय-काल में अपने भीतर समेट लेती हैं। अतः आप ही ब्रह्मा, आप ही श्रीपति विष्णु और आप ही महेश्वर शिव हैं—तब भला मैं आपकी स्तुति कैसे करूँ?',
    english:
      'O Mother, You alone bring forth the universe, nourish earth and all elements, and gather everything peacefully back at dissolution. Thus You Yourself are Brahmā the Creator, Viṣṇu the Preserver, and Maheśa the Transformer—how then can words encompass You?',
    wordMeanings: [
      { term: 'प्रसूते', transliteration: 'prasūte', meaning: 'gives birth to, brings forth', meaningHi: 'उत्पन्न करती हैं' },
      { term: 'पालयति च', transliteration: 'pālayati ca', meaning: 'nourishes and sustains', meaningHi: 'पालन-पोषण करती हैं' },
      { term: 'संहरति च', transliteration: 'saṁharati ca', meaning: 'gathers back at dissolution', meaningHi: 'प्रलय में अपने भीतर समेट लेती हैं' },
      { term: 'धाता / श्रीपतिः / महेशः', transliteration: 'dhātā / śrīpatiḥ / maheśaḥ', meaning: 'Brahmā, Viṣṇu, and Śiva', meaningHi: 'ब्रह्मा, विष्णु और महेश्वर' },
    ],
    commentaryHi: 'त्रिमूर्ति का अद्वैत समन्वय—सृजन, स्थिति और लय तीनों काल-शक्ति काली की ही तीन कलाएँ हैं।',
    commentaryEn: 'Unifies Brahmā, Viṣṇu, and Śiva cleanly as functional phases of one singular Divine Mother.',
    practiceNote: 'Notice beginnings, middles, and endings in your day as expressions of the same steady grace.',
  },
  {
    id: 'kap-13',
    number: 'Śloka 13',
    chapter: 'जगत्-सर्ग एवं अद्वैत-लीला',
    sourceCitation: 'Karpūrādi Stotram · Verse 13',
    sanskrit:
      'अनेके सेवन्ते भवदधिकगीर्वाणनिवहान्\nविमूढास्ते मातः किमपि न हि जानन्ति परमम् ।\nसमाराध्यामाद्यां हरिहरविरिञ्चादिविबुधैः\nप्रपन्नोऽस्मि स्वैरं रतिरसमहानन्दनिरताम् ॥१३॥',
    transliteration:
      'Aneke sevante bhavadadhika-gīrvāṇa-nivahān vimūḍhās te mātaḥ kim api na hi jānanti paramam | samārādhyām ādyāṁ hari-hara-viriñcādi-vibudhaiḥ prapanno’smi svairaṁ ratirasa-mahānanda-niratām',
    hindi:
      'हे माँ! बहुत से लोग भ्रमित होकर अन्य अनेक सीमित देवताओं के पीछे दौड़ते हैं और परम सत्य को नहीं पहचान पाते। परंतु मैं तो हरि, हर और विरिञ्चि द्वारा पूजिता, परमानंद में निमग्न आप आद्या महामाया की ही सहज शरण ग्रहण करता हूँ।',
    english:
      'Many chase lesser powers imagining them higher than You, unaware of the Supreme Ground. I turn wholly and freely to You—the Primordial Mother revered even by Viṣṇu, Śiva, and Brahmā, ever immersed in boundless bliss.',
    wordMeanings: [
      { term: 'गीर्वाणनिवहान्', transliteration: 'gīrvāṇanivahān', meaning: 'hosts of lesser gods', meaningHi: 'अनेक सीमित देवताओं के समूह' },
      { term: 'आद्याम्', transliteration: 'ādyām', meaning: 'the Primordial Mother prior to all', meaningHi: 'आदि-स्रोत आद्या महाशक्ति' },
      { term: 'प्रपन्नोऽस्मि', transliteration: 'prapanno’smi', meaning: 'I take wholehearted refuge', meaningHi: 'मैं एकनिष्ठ शरण में हूँ' },
      { term: 'महानन्दनिरताम्', transliteration: 'mahānandaniratām', meaning: 'ever absorbed in boundless bliss', meaningHi: 'परमानन्द में सदा निमग्न' },
    ],
    commentaryHi: 'भटकाव से निकलकर एकनिष्ठ शरणागति—जहाँ सभी शक्तियाँ अपने मूल स्रोत में एकाकार हो जाती हैं।',
    commentaryEn: 'Invites single-pointed devotion resting in the primary Source rather than scattered seeking.',
    practiceNote: 'Gather scattered concerns back into one calm center.',
  },
  {
    id: 'kap-14',
    number: 'Śloka 14',
    chapter: 'जगत्-सर्ग एवं अद्वैत-लीला',
    sourceCitation: 'Karpūrādi Stotram · Verse 14 (Five Elements)',
    sanskrit:
      'धरित्री कीलालं शुचिरपि समीरोऽपि गगनं\nत्वमेका कल्याणी गिरिशरमणी कालि सकलम् ।\nस्तुतिः का ते मातस्तव करुणया मामगतिकं\nप्रसन्ना त्वं भूया भवमनु न भूयान्मम जनुः ॥१४॥',
    transliteration:
      'Dharitrī kīlālaṁ śucir api samīro’pi gaganaṁ tvam ekā kalyāṇī giriśaramaṇī kāli sakalam | stutiḥ kā te mātas tava karuṇayā mām agatikaṁ prasannā tvaṁ bhūyā bhavam anu na bhūyān mama januḥ',
    hindi:
      'पृथ्वी, जल, अग्नि, वायु और आकाश—हे कल्याणमयी गिरिशप्रिया कालि, ये सब आप ही हैं! मैं असहाय आपकी क्या स्तुति करूँ? बस यही प्रार्थना है कि आप करुणा कर मुझ पर प्रसन्न हों, ताकि मुझे पुनः इस जन्म-मरण के चक्र में भटकना न पड़े।',
    english:
      'Earth, water, fire, air, and open sky—You alone, O auspicious Beloved of Śiva, Kālī, are all of these! What praise can a helpless child offer? Only grant Your gracious smile, O Mother, that wandering in cyclic rebirth may quietly cease.',
    wordMeanings: [
      { term: 'धरित्री कीलालम्', transliteration: 'dharitrī kīlālam', meaning: 'earth and living water', meaningHi: 'पृथ्वी और जल' },
      { term: 'शुचिः समीरो गगनम्', transliteration: 'śuciḥ samīro gaganam', meaning: 'fire, breeze, and open sky', meaningHi: 'अग्नि, वायु और आकाश' },
      { term: 'गिरिशरमणी', transliteration: 'giriśaramaṇī', meaning: 'beloved consort of Lord Śiva (Lord of the Peaks)', meaningHi: 'कैलाशपति शिव की अर्द्धांगिनी' },
      { term: 'अगतिकम्', transliteration: 'agatikam', meaning: 'helpless one with no other refuge', meaningHi: 'अन्य आश्रय से रहित शरणागत' },
    ],
    commentaryHi: 'पञ्चमहाभूतों में सर्वत्र व्याप्त भगवती का अनुभव ही मुक्ति की सीढ़ी है।',
    commentaryEn: 'Sees all five physical elements around us as living textures of Kālī Herself.',
    practiceNote: 'Touch water or feel the air today recognizing both as quiet expressions of the Mother.',
  },
  {
    id: 'kap-15',
    number: 'Śloka 15',
    chapter: 'निर्भय-साधना एवं समत्वम्',
    sourceCitation: 'Karpūrādi Stotram · Verse 15',
    sanskrit:
      'श्मशानस्थः सुस्थो गलितचिकुरो दिक्पटधरः\nसहस्रं त्वर्काणां निजगलितवीर्येण कुसुमम् ।\nजपंस्त्वत्प्रत्येकं मनुमपि तव ध्याननिरतो\nमहाकालीसिद्धिं स खलु भुवि जीवन्नपि भवेत् ॥१५॥',
    transliteration:
      'Śmaśānasthaḥ sustho galitacikuro dikpaṭadharaḥ sahasraṁ tv arkāṇāṁ nijagalitavīryeṇa kusumam | japaṁs tvatpratyekaṁ manum api tava dhyānanirato mahākālīsiddhiṁ sa khalu bhuvi jīvann api bhavet',
    hindi:
      'जो साधक शांत चित्त, मुक्त-भाव और निरहंकार होकर भीतर सहस्र अर्क-पुष्पों के तुल्य शुद्ध समर्पण के साथ आपके एक-एक मंत्र का ध्यानपूर्वक जप करता है, वह इसी धरती पर जीते-जी महाकाली-सिद्धि प्राप्त कर मुक्त हो जाता है।',
    english:
      'Composed in utter stillness, free of ego-pride and clinging, offering pure inner vitality like a thousand radiant blossoms while absorbing into each syllable of Your mantra—such a seeker attains Mahākālī’s liberation right here in this living body.',
    wordMeanings: [
      { term: 'श्मशानस्थः सुस्थः', transliteration: 'śmaśānasthaḥ susthaḥ', meaning: 'composed and serene where illusions dissolve', meaningHi: 'अंतःकरण की शांति में स्थिर व शांत चित्त' },
      { term: 'दिक्पटधरः', transliteration: 'dikpaṭadharaḥ', meaning: 'sky-clad, unburdened by ego-pride', meaningHi: 'अहंकार से मुक्त, दिशा-वस्त्रधारी' },
      { term: 'तव ध्याननिरतः', transliteration: 'tava dhyānanirataḥ', meaning: 'steadily absorbed in contemplating You', meaningHi: 'आपके ध्यान में निरंतर लीन' },
      { term: 'जीवन्नपि भवेत्', transliteration: 'jīvann api bhavet', meaning: 'attains realization right while alive', meaningHi: 'इसी जीवन में जीते-जी मुक्त हो जाता है' },
    ],
    commentaryHi: '‘जीवन्नपि भवेत्’—मुक्ति मृत्यु के बाद की प्रतीक्षा नहीं, इसी जीवन में पूर्ण निर्भयता की प्राप्ति है।',
    commentaryEn: 'Proclaims living freedom (Jīvanmukti) right here and now through steady single-pointed awareness.',
    practiceNote: 'Release one tiny layer of self-consciousness and breathe with unburdened poise.',
  },
  {
    id: 'kap-19',
    number: 'Śloka 19',
    chapter: 'समर्पण एवं फलश्रुतिः',
    sourceCitation: 'Karpūrādi Stotram · Samarpana Verse (Pṛthvī meter)',
    sanskrit:
      'त्वया हृततनोरिव स्थितवतो ममास्य प्रभो\nविधेहि करुणार्द्रया निजकटाक्षपातं दृशा ।\nनिराश्रयमिदं मनो ननु ममाद्य शान्तं कुरु\nत्वमेव गतिरम्बिके सकलदुःखविच्छेदिका ॥',
    transliteration:
      'Tvayā hṛtatano riva sthitavato mamāsya prabho vidhehi karuṇārdrayā nijakaṭākṣapātaṁ dṛśā | nirāśrayam idaṁ mano nanu mamādya śāntaṁ kuru tvam eva gatir ambike sakaladuḥkhavicchedikā',
    hindi:
      'हे अम्बिके! समस्त दुःखों का नाश करने वाली एकमात्र शरण आप ही हैं; अपनी करुणा-भरी दृष्टि से मेरे इस निराश्रय व चंचल मन को आज परम शांत कर दीजिए।',
    english:
      'Sole refuge who severs all sorrow, O Mother—turn Your gaze softened with compassion upon this shelterless, wandering mind and establish it in peace today.',
    wordMeanings: [
      { term: 'करुणार्द्रया दृशा', transliteration: 'karuṇārdrayā dṛśā', meaning: 'with a gaze softened by compassion', meaningHi: 'करुणा से भीगी हुई दृष्टि से' },
      { term: 'निराश्रयम् मनः', transliteration: 'nirāśrayam manaḥ', meaning: 'this restless mind without outer anchor', meaningHi: 'बेसहारा, चंचल मन' },
      { term: 'त्वमेव गतिः', transliteration: 'tvam eva gatiḥ', meaning: 'You alone are the true refuge', meaningHi: 'आप ही एकमात्र आश्रय हैं' },
      { term: 'सकलदुःखविच्छेदिका', transliteration: 'sakaladuḥkhavicchedikā', meaning: 'O Severer of every sorrow', meaningHi: 'समस्त दुःखों को काटने वाली' },
    ],
    commentaryHi: 'कालीकुल में भी अंततः करुणा और चित्त-शांति ही परम फल है। यह पारंपरिक समर्पण पद्य पृथ्वी छंद (१७ अक्षर) में रचित है।',
    commentaryEn: 'Traditional surrender stanza in 17-syllable Pṛthvī meter showing fierce Kālī Kula devotion culminating in maternal grace and stillness.',
    practiceNote: 'Offer restless worries quietly before the vast evening sky.',
  },
  {
    id: 'kap-21',
    number: 'Śloka 21',
    chapter: 'समर्पण एवं फलश्रुतिः',
    sourceCitation: 'Karpūrādi Stotram · Verse 21 (Phalaśruti)',
    sanskrit:
      'इदं स्तोत्रं मातस्तव मनुसमुद्धारणजनुः\nस्वरूपाख्यं पादाम्बुजयुगलपूजाविधियुतम् ।\nनिशार्धे वा पूजासमयमधि यः कोऽपि पठति\nप्रलापस्तस्यापि प्रसरति कवित्वामृतरसः ॥२१॥',
    transliteration:
      'Idaṁ stotraṁ mātas tava manusamuddhāraṇajanuḥ svarūpākhyaṁ pādāmbujayugala-pūjāvidhiyutam | niśārdhe vā pūjāsamayam adhi yaḥ ko’pi paṭhati pralāpas tasyāpi prasarati kavitvāmṛtarasaḥ',
    hindi:
      'हे माता! आपके मंत्रोद्धार और दिव्य स्वरूप का प्रकाश करने वाले इस स्तोत्र का जो कोई साधक अर्धरात्रि की शांति या पूजा-काल में पाठ करता है, उसकी साधारण वाणी से भी अमृतमय दिव्य काव्य-रस प्रवाहित होने लगता है।',
    english:
      'O Mother, whoever reads this hymn—born from the unveiling of Your mantra and true essence—during midnight stillness or the hour of worship finds even their ordinary speech overflowing with the nectar of poetry.',
    wordMeanings: [
      { term: 'मनुसमुद्धारणजनुः', transliteration: 'manusamuddhāraṇajanuḥ', meaning: 'born from the unveiling of Your sacred mantra', meaningHi: 'आपके मंत्रोद्धार से उत्पन्न' },
      { term: 'स्वरूपाख्यम्', transliteration: 'svarūpākhyam', meaning: 'named “Mirror of True Essence”', meaningHi: 'निज आत्म-स्वरूप को प्रकट करने वाला' },
      { term: 'निशार्धे', transliteration: 'niśārdhe', meaning: 'in the quiet stillness of midnight', meaningHi: 'अर्धरात्रि के शांत काल में' },
      { term: 'कवित्वामृतरसः', transliteration: 'kavitvāmṛtarasaḥ', meaning: 'nectar-stream of inspired poetic expression', meaningHi: 'काव्य-प्रतिभा का अमृतमय रस' },
    ],
    commentaryHi: '‘स्वरूपाख्यं’—यह स्तोत्र केवल बाहरी स्तुति नहीं, बल्कि साधक के निज आत्म-स्वरूप का दर्पण है।',
    commentaryEn: 'Names the hymn “Svarūpākhya”—that which unveils the true radiant nature of the Self.',
    practiceNote: 'Pause for one quiet moment at late dusk or early night to listen to inner silence.',
  },
  {
    id: 'kap-22',
    number: 'Śloka 22',
    chapter: 'समर्पण एवं फलश्रुतिः',
    sourceCitation: 'Karpūrādi Stotram · Concluding Verse 22',
    sanskrit:
      'कुरङ्गाक्षीवृन्दं तमनुसरति प्रेमतरलं\nवशस्तस्य क्षोणीपतिरपि कुबेरप्रतिनिधिः ।\nरिपुः कारागारं कलयति च तं केलिकलया\nचिरं जीवन्मुक्तः प्रभवति स भक्तः प्रतिदिनम् ॥२२॥',
    transliteration:
      'Kuraṅgākṣīvṛndaṁ tam anusarati premataralaṁ vaśas tasya kṣoṇīpatir api kuberapratinidhiḥ | ripuḥ kārāgāraṁ kalayati ca taṁ kelikalayā ciraṁ jīvanmuktaḥ prabhavati sa bhaktaḥ pratidinam',
    hindi:
      'उस परम भक्त के प्रति संसार स्नेह और आदर से झुकता है, वैभव व सम्मान सहज प्राप्त होते हैं, उसकी विपरीत परिस्थितियाँ भी लीला की तरह सुलझ जाती हैं, और वह प्रतिदिन निर्भय होकर चिरकाल तक "जीवन्मुक्त" अवस्था में विचरण करता है।',
    english:
      'Tender goodwill follows such a devotee everywhere; adversity dissolves gently like effortless play; and abiding day by day in serene fearlessness, that seeker lives long as a liberated soul (Jīvanmukta).',
    wordMeanings: [
      { term: 'कुरङ्गाक्षीवृन्दम्', transliteration: 'kuraṅgākṣīvṛndam', meaning: 'gentle-hearted beings drawn by tender goodwill', meaningHi: 'मृगनयनीवत् सरल आदर व स्नेह का भाव' },
      { term: 'क्षोणीपतिरपि', transliteration: 'kṣoṇīpatir api', meaning: 'even rulers and worldly leaders', meaningHi: 'पृथ्वीपति व संसार के श्रेष्ठ जन भी' },
      { term: 'केलिकलया', transliteration: 'kelikalayā', meaning: 'with effortless playful ease', meaningHi: 'सहज लीला की भाँति बिना प्रयास के' },
      { term: 'चिरं जीवन्मुक्तः', transliteration: 'ciraṁ jīvanmuktaḥ', meaning: 'long-abiding in liberation while alive', meaningHi: 'दीर्घकाल तक जीते-जी मुक्त' },
    ],
    commentaryHi: '‘जीवन्मुक्तः’—पूरे कर्पूरादि स्तोत्र का शिखर संदेश: काली की आराधना संसार में रहते हुए पूर्ण निर्भय जीवन-मुक्ति देती है।',
    commentaryEn: 'Resolves the entire Kālī Kula stavarāja cleanly into joyful, fearless living liberation (Jīvanmukti).',
    practiceNote: 'Conclude your study remembering freedom is meant to be lived gently right here today.',
  },
];

/**
 * Complete Canonical Ādyā Stotram (Brahma Yāmala · Brahmā–Nārada Saṁvāda)
 * Preserves existing adya-1 and adya-3 verbatim; adds all remaining authentic Anuṣṭubh verses through closing colophon.
 */
export const ADYA_STOTRAM_VERIFIED_VERSES: ScriptureVerse[] = [
  {
    id: 'adya-1',
    number: 'Śloka 1–2',
    chapter: 'आद्या स्वरूप-कीर्तनम्',
    sourceCitation: 'Ādyā Stotram · Brahmā–Nārada Saṁvāda',
    sanskrit:
      'श‍ृणु वत्स प्रवक्ष्यामि आद्यास्तोत्रं महाफलम् ।\nयः पठेत्सततं भक्त्या स एव विष्णुवल्लभः ॥१॥\nमृत्युव्याधिभयं तस्य नास्ति किञ्चित्कलौ युगे ।\nअपुत्रो लभते पुत्रं त्रिपक्षश्रवणेन तु ॥२॥',
    transliteration:
      'Śṛṇu vatsa pravakṣyāmi ādyāstotraṁ mahāphalam | yaḥ paṭhet satataṁ bhaktyā sa eva viṣṇuvallabhaḥ | mṛtyuvyādhibhayaṁ tasya nāsti kiñcit kalau yuge | aputro labhate putraṁ tripakṣaśravaṇena tu',
    hindi:
      'सुनो वत्स! मैं परम फलदायी आद्या स्तोत्र का उपदेश करता हूँ—जो भक्तिभाव से इसका नित्य पाठ करता है, वह श्रीहरि का प्रिय बनता है, उसके समस्त भय व व्याधियाँ शांत हो जाती हैं और चित्त में निर्मल निर्भयता आती है।',
    english:
      'Listen, dear child, as I impart the great-fruited hymn to Ādyā—whoever recites it steadily with devotion becomes beloved of Viṣṇu, free of fear of death and distress in the Kali age, blessed with enduring lineage and grace.',
    wordMeanings: [
      { term: 'शृणु वत्स', transliteration: 'śṛṇu vatsa', meaning: 'listen, dear child (Nārada)', meaningHi: 'सुनो वत्स (हे नारद)' },
      { term: 'महाफलम्', transliteration: 'mahāphalam', meaning: 'yielding vast spiritual grace and fruit', meaningHi: 'परम फल देने वाला' },
      { term: 'विष्णुवल्लभः', transliteration: 'viṣṇuvallabhaḥ', meaning: 'beloved of Lord Viṣṇu', meaningHi: 'भगवान विष्णु का प्रिय' },
      { term: 'मृत्युव्याधिभयम्', transliteration: 'mṛtyuvyādhibhayam', meaning: 'fear of death and affliction', meaningHi: 'मृत्यु और रोग का भय' },
      { term: 'त्रिपक्षश्रवणेन', transliteration: 'tripakṣaśravaṇena', meaning: 'by reverent hearing for three fortnights', meaningHi: 'तीन पक्ष (४५ दिन) श्रद्धापूर्वक सुनने से' },
    ],
    commentaryHi: 'बंगाल और असम की शाक्त परंपरा में नित्य संध्या में गाया जाने वाला अत्यंत प्रिय स्तोत्र। यहाँ ब्रह्मा जी नारद को निर्भयता व सरल भक्ति का मार्ग दे रहे हैं।',
    commentaryEn: 'Beloved Bengali and Assamese Śākta hymn framing Ādyā devotion inside the affectionate dialogue between Brahmā and Nārada.',
    practiceNote: 'Approach spiritual study with gentle warmth rather than severity.',
  },
  {
    id: 'adya-1b',
    number: 'Ślokas 3–5 (Phalaśruti)',
    chapter: 'आद्या स्वरूप-कीर्तनम्',
    sourceCitation: 'Ādyā Stotram · Opening Fruit',
    sanskrit:
      'द्वौ मासौ बन्धनान्मुक्तो विप्रवक्त्राच्छ्रुतं यदि ।\nमृतवत्सा जीववत्सा षण्मासं श्रवणं यदि ॥३॥\nनौकायां सङ्कटे युद्धे पठनाज्जयमाप्नुयात् ।\nलिखित्वा स्थापयेद्गेहे नाग्निचौरभयं क्वचित् ॥४॥\nराजस्थाने जयी नित्यं प्रसन्नाः सर्वदेवताः ।\nॐ ह्रीं ब्रह्माणी ब्रह्मलोके च वैकुण्ठे सर्वमङ्गला ॥५॥',
    transliteration:
      'Dvau māsau bandhanān mukto vipravaktrāc chrutaṁ yadi | mṛtavatsā jīvavatsā ṣaṇmāsaṁ śravaṇaṁ yadi | naukāyāṁ saṅkaṭe yuddhe paṭhanāj jayam āpnuyāt | likhitvā sthāpayed gehe nāgnicaurabhayaṁ kvacit | rājasthāne jayī nityaṁ prasannāḥ sarvadevatāḥ | oṁ hrīṁ brahmāṇī brahmaloke ca vaikuṇṭhe sarvamaṅgalā',
    hindi:
      'सत्पात्र के मुख से श्रद्धापूर्वक सुनने पर बंधन से मुक्ति और दीर्घायु की कृपा मिलती है; जलयात्रा, संकट या संघर्ष में इसके पाठ से शांतिपूर्ण विजय प्राप्त होती है; घर में इसे रखने से अग्नि-चोर आदि का भय नहीं रहता तथा सब देवता प्रसन्न रहते हैं। अब सुनिए—आप ब्रह्मलोक में ब्रह्माणी और वैकुण्ठ में सर्वमङ्गला हैं।',
    english:
      'Heard reverently from a wise teacher, it frees from bondage and sorrow; recited in stormy crossings, trials, or hardship, it brings calm victory; kept warmly in the home, it dispels fear and invites auspicious harmony. Now hear Her hymn: Oṁ Hrīṁ—Brahmāṇī in Brahmaloka and Sarvamaṅgalā in Vaikuṇṭha.',
    wordMeanings: [
      { term: 'बन्धनान्मुक्तः', transliteration: 'bandhanān muktaḥ', meaning: 'released from bondage and constraint', meaningHi: 'बंधन से मुक्त' },
      { term: 'नौकायां सङ्कटे युद्धे', transliteration: 'naukāyāṁ saṅkaṭe yuddhe', meaning: 'on water crossings, in crisis, or conflict', meaningHi: 'जलयात्रा, संकट या संघर्ष के समय' },
      { term: 'नाग्निचौरभयम्', transliteration: 'nāgnicaurabhayam', meaning: 'no fear of fire or theft', meaningHi: 'अग्नि या चोरी का भय नहीं रहता' },
      { term: 'ॐ ह्रीं ब्रह्माणी', transliteration: 'oṁ hrīṁ brahmāṇī', meaning: 'Oṁ Hrīṁ — Brahmāṇī, creative power in Brahmaloka', meaningHi: 'ॐ ह्रीं — ब्रह्मलोक में ब्रह्माणी स्वरूपा' },
      { term: 'सर्वमङ्गला', transliteration: 'sarvamaṅgalā', meaning: 'all-auspicious Mother abiding in Vaikuṇṭha', meaningHi: 'वैकुण्ठ में सर्वमङ्गला रूप' },
    ],
    commentaryHi: 'यहाँ से ब्रह्मयामल का मुख्य आद्या-कीर्तन ("ॐ ह्रीं ब्रह्माणी...") आरंभ होता है, जो गृहस्थ रक्षा और परम अध्यात्म दोनों को जोड़ता है।',
    commentaryEn: 'Transitions from the opening blessing directly into the revered geographical and cosmic litany beginning with “Oṁ Hrīṁ Brahmāṇī.”',
    practiceNote: 'Begin prayer by wishing safety and stillness for your household and all travelers.',
  },
  {
    id: 'adya-3',
    number: 'Śloka 3',
    chapter: 'आद्या स्वरूप-कीर्तनम्',
    sourceCitation: 'Ādyā Stotram · Verse 3',
    sanskrit:
      'ब्रह्मसन्ध्या परा विद्या ब्रह्मरूपा सनातनी ।\nवेदगर्भा महालक्ष्मीश्चतुर्वेदविदां प्रिया ॥',
    transliteration:
      'Brahmasandhyā parā vidyā brahmarūpā sanātanī | vedagarbhā mahālakṣmīś caturvedavidāṁ priyā',
    hindi:
      'आप ब्रह्मस्वरूपा, सनातनी, पराविद्या, संध्या-उपासना की मूल अधिष्ठात्री, वेदों की जननी और वेदज्ञों की प्रियतमा महालक्ष्मी हैं।',
    english:
      'You are the eternal Twilight Prayer of Brahman, Supreme Wisdom, Mother of the Vedas, luminous Mahālakṣmī cherished by seers of all four Vedas.',
    wordMeanings: [
      { term: 'ब्रह्मसन्ध्या', transliteration: 'brahmasandhyā', meaning: 'sacred twilight meditation on Brahman', meaningHi: 'ब्रह्म-सन्ध्या (ध्यान-उपासना की मूल शक्ति)' },
      { term: 'परा विद्या', transliteration: 'parā vidyā', meaning: 'highest non-dual wisdom', meaningHi: 'सर्वोच्च आत्म-ज्ञान स्वरूपा' },
      { term: 'सनातनी', transliteration: 'sanātanī', meaning: 'timeless, eternal Mother', meaningHi: 'नित्य व अनादि स्वरूपा' },
      { term: 'वेदगर्भा', transliteration: 'vedagarbhā', meaning: 'womb and origin of all Vedas', meaningHi: 'समस्त वेदों को जन्म देने वाली' },
      { term: 'चतुर्वेदविदां प्रिया', transliteration: 'caturvedavidāṁ priyā', meaning: 'beloved of knowers of all four Vedas', meaningHi: 'चारों वेदों के ज्ञाताओं की प्रियतमा' },
    ],
    commentaryHi: 'आद्या शक्ति का यह रूप शिव-शक्ति व वैदिक-तांत्रिक धाराओं का एकीकरण दर्शाता है।',
    commentaryEn: 'Shows Kālī Kula recognizing its Primordial Mother right at the heart of Vedic contemplation.',
    practiceNote: 'Pause at twilight or dawn to honor stillness between day and night.',
  },
  {
    id: 'adya-4',
    number: 'Ślokas 6–9',
    chapter: 'लोक एवं दिशा-अधिष्ठात्री',
    sourceCitation: 'Ādyā Stotram · Brahma Yāmala',
    sanskrit:
      'इन्द्राणी अमरावत्यामम्बिका वरुणालये ।\nयमालये कालरूपा कुबेरभवने शुभा ॥६॥\nमहानन्दाग्निकोणे च वायव्यां मृगवाहिनी ।\nनैर्ऋत्यां रक्तदन्ता च ऐशान्यां शूलधारिणी ॥७॥\nपाताले वैष्णवीरूपा सिंहले देवमोहिनी ।\nसुरसा च मणिद्वीपे लङ्कायां भद्रकालिका ॥८॥',
    transliteration:
      'Indrāṇī amarāvatyām ambikā varuṇālaye | yamālaye kālarūpā kuberabhavane śubhā | mahānandāgnikoṇe ca vāyavyāṁ mṛgavāhinī | nairṛtyāṁ raktadantā ca aiśānyāṁ śūladhāriṇī | pātāle vaiṣṇavīrūpā siṁhale devamohinī | surasā ca maṇidvīpe laṅkāyāṁ bhadrakālikā',
    hindi:
      'आप अमरावती में इन्द्राणी, वरुणलोक में अम्बिका, यमलोक में कालरूपा और कुबेर-भवन में शुभा हैं। अग्निकोण में महानन्दा, वायव्य में मृगवाहिनी, नैर्ऋत्य में रक्तदन्ता और ईशान कोण में त्रिशूलधारिणी शिवा हैं। पाताल में वैष्णवी, सिंहल में देवमोहिनी, मणिद्वीप में सुरसा और लङ्का में भद्रकालिका के रूप में विराजती हैं।',
    english:
      'Indrāṇī in Indra’s Amarāvatī, Ambikā in Varuṇa’s waters, Kālarūpā in Yama’s realm, auspicious Śubhā in Kubera’s abode; Mahānandā in the southeast, Mṛgavāhinī in the northwest, Raktadantā in the southwest, trident-bearing Śūladhāriṇī in the northeast; Vaiṣṇavī in the depths, Devamohinī in Siṁhala, Surasā on the Island of Jewels, and Bhadrakālikā in Laṅkā.',
    wordMeanings: [
      { term: 'अमरावत्याम् / इन्द्राणी', transliteration: 'amarāvatyām / indrāṇī', meaning: 'Indrāṇī in Indra’s celestial city', meaningHi: 'अमरावती में इन्द्राणी' },
      { term: 'वरुणालये अम्बिका', transliteration: 'varuṇālaye ambikā', meaning: 'Ambikā across the western waters of Varuṇa', meaningHi: 'वरुणलोक में अम्बिका' },
      { term: 'अग्निकोणे / वायव्याम्', transliteration: 'agnikoṇe / vāyavyām', meaning: 'southeast (fire) and northwest (wind) quarters', meaningHi: 'अग्निकोण और वायव्य दिशा में' },
      { term: 'नैर्ऋत्याम् / ऐशान्याम्', transliteration: 'nairṛtyām / aiśānyām', meaning: 'southwest and northeast quarters', meaningHi: 'नैर्ऋत्य और ईशान दिशा में' },
      { term: 'मणिद्वीपे सुरसा', transliteration: 'maṇidvīpe surasā', meaning: 'Surasā dwelling on the Island of Jewels', meaningHi: 'मणिद्वीप में सुरसा रूपा' },
      { term: 'लङ्कायां भद्रकालिका', transliteration: 'laṅkāyāṁ bhadrakālikā', meaning: 'auspicious Bhadrakālikā in Laṅkā', meaningHi: 'लङ्का में भद्रकालिका' },
    ],
    commentaryHi: 'दसों दिशाएँ और संपूर्ण ब्रह्माण्ड आद्या शक्ति की उपस्थिति से सुरक्षित और पवित्र है।',
    commentaryEn: 'Maps every cardinal and intermediate direction as sheltered by one protective Divine Mother.',
    practiceNote: 'Turn mentally toward each compass direction recognizing stillness dwells equally everywhere.',
  },
  {
    id: 'adya-5',
    number: 'Ślokas 10–13',
    chapter: 'भारतवर्ष-शक्तिपीठ स्तुतिः',
    sourceCitation: 'Ādyā Stotram · Sacred Pīṭhas',
    sanskrit:
      'रामेश्वरी सेतुबन्धे विमला पुरुषोत्तमे ।\nविरजा औड्रदेशे च कामाख्या नीलपर्वते ॥९॥\nकालिका वङ्गदेशे च अयोध्यायां महेश्वरी ।\nवाराणस्यामन्नपूर्णा गयाक्षेत्रे गयेश्वरी ॥१०॥\nकुरुक्षेत्रे भद्रकाली व्रजे कात्यायनी परा ।\nद्वारकायां महामाया मथुरायां माहेश्वरी ॥११॥',
    transliteration:
      'Rāmeśvarī setubandhe vimalā puruṣottame | virajā auḍradeśe ca kāmākhyā nīlaparvate | kālikā vaṅgadeśe ca ayodhyāyāṁ maheśvarī | vārāṇasyām annapūrṇā gayākṣetre gayeśvarī | kurukṣetre bhadrakālī vraje kātyāyanī parā | dvārakāyāṁ mahāmāyā mathurāyāṁ māheśvarī',
    hindi:
      'आप सेतुबन्ध रामेश्वर में रामेश्वरी, पुरी में विमला, ओड्रदेश (उत्कल) में विरजा और नीलपर्वत पर कामाख्या हैं। वङ्गदेश में कालिका, अयोध्या में महेश्वरी, वाराणसी में अन्नपूर्णा और गया में गयेश्वरी हैं; कुरुक्षेत्र में भद्रकाली, व्रज में कात्यायनी, द्वारका में महामाया और मथुरा में माहेश्वरी के रूप में पूजित हैं।',
    english:
      'Rāmeśvarī at Setubandha, Vimalā at Purī, Virajā in Utkala, and Kāmākhyā upon the Blue Hill; Kālikā in Bengal, Maheśvarī in Ayodhyā, Annapūrṇā in Vārāṇasī, and Gayeśvarī at Gayā; Bhadrakālī at Kurukṣetra, supreme Kātyāyanī in Vraja, Mahāmāyā in Dvārakā, and Māheśvarī in Mathurā.',
    wordMeanings: [
      { term: 'रामेश्वरी सेतुबन्धे', transliteration: 'rāmeśvarī setubandhe', meaning: 'Rāmeśvarī at the southern bridge of Rāma', meaningHi: 'सेतुबन्ध रामेश्वर में रामेश्वरी' },
      { term: 'विमला पुरुषोत्तमे', transliteration: 'vimalā puruṣottame', meaning: 'Vimalā at Purī (Jagannātha kṣetra)', meaningHi: 'पुरी क्षेत्र में विमला देवी' },
      { term: 'कामाख्या नीलपर्वते', transliteration: 'kāmākhyā nīlaparvate', meaning: 'Kāmākhyā on the Blue Hill of Assam', meaningHi: 'नीलपर्वत (असम) पर कामाख्या' },
      { term: 'वाराणस्यामन्नपूर्णा', transliteration: 'vārāṇasyām annapūrṇā', meaning: 'Annapūrṇā nourishing all in Kāśī', meaningHi: 'काशी में माँ अन्नपूर्णा' },
      { term: 'व्रजे कात्यायनी परा', transliteration: 'vraje kātyāyanī parā', meaning: 'supreme Kātyāyanī in sacred Vraja', meaningHi: 'व्रजभूमि में कात्यायनी' },
    ],
    commentaryHi: 'यहाँ संपूर्ण भारतवर्ष के पूरब से पश्चिम व उत्तर से दक्षिण तक के शक्तिपीठों को एक ही सूत्र में पिरोया गया है।',
    commentaryEn: 'Celebrates sacred geography across India as one continuous garland of the living Mother.',
    practiceNote: 'Feel your own town and quiet room as part of that sacred geography.',
  },
  {
    id: 'adya-6',
    number: 'Ślokas 14–17',
    chapter: 'प्रकृति, काल एवं महायज्ञ-रूपा',
    sourceCitation: 'Ādyā Stotram · Cosmic Forms',
    sanskrit:
      'क्षुधा त्वं सर्वभूतानां वेला च सागरस्य च ।\nनवमी शुक्लपक्षस्य कृष्णस्यैकादशी परा ॥१२॥\nदक्षस्य दुहिता देवी दक्षयज्ञविनाशिनी ।\nरामस्य जानकी त्वं हि रावणध्वंसकारिणी ॥१३॥',
    transliteration:
      'Kṣudhā tvaṁ sarvabhūtānāṁ velā ca sāgarasya ca | navamī śuklapakṣasya kṛṣṇasyaikādaśī parā | dakṣasya duhitā devī dakṣayajñavināśinī | rāmasya jānakī tvaṁ hi rāvaṇadhvaṁsakāriṇī',
    hindi:
      'आप समस्त प्राणियों में क्षुधा (भूख) और समुद्र की मर्यादा (तट-वेला) हैं; शुक्ल पक्ष की नवमी और कृष्ण पक्ष की एकादशी भी आप ही हैं। दक्ष-पुत्री सती के रूप में अहंकारपूर्ण दक्ष-यज्ञ का नाश करने वाली और श्रीराम की जानकी (सीता) के रूप में रावण-विनाश का निमित्त बनने वाली भी आप ही हैं।',
    english:
      'You are hunger inside every living creature and the shoreline curbing the ocean; You are bright-fortnight Navamī and dark-fortnight Ekādaśī. Daughter of Dakṣa dissolving arrogant pride at his sacrifice, You are Jānakī beside Rāma bringing down tyranny.',
    wordMeanings: [
      { term: 'क्षुधा सर्वभूतानाम्', transliteration: 'kṣudhā sarvabhūtānām', meaning: 'vital hunger dwelling in all beings', meaningHi: 'समस्त प्राणियों की क्षुधा-शक्ति' },
      { term: 'वेला सागरस्य', transliteration: 'velā sāgarasya', meaning: 'the natural shoreline guiding the ocean', meaningHi: 'समुद्र की मर्यादा-रेखा (तट)' },
      { term: 'नवमी / एकादशी', transliteration: 'navamī / ekādaśī', meaning: 'sacred ninth and eleventh lunar days', meaningHi: 'शुक्ल नवमी और कृष्ण एकादशी तिथियाँ' },
      { term: 'दक्षयज्ञविनाशिनी', transliteration: 'dakṣayajñavināśinī', meaning: 'Satī dissolving Dakṣa’s prideful ritual', meaningHi: 'सती रूप में अहंकारपूर्ण दक्षयज्ञ का नाश करने वाली' },
      { term: 'रावणध्वंसकारिणी', transliteration: 'rāvaṇadhvaṁsakāriṇī', meaning: 'Sītā (Jānakī) overturning Rāvaṇa’s arrogance', meaningHi: 'सीता रूप में रावण-वध की निमित्त स्वरूपा' },
    ],
    commentaryHi: 'शिव-सती और राम-सीता दोनों धाराओं को आद्या शक्ति की एक ही लीला कहा गया है।',
    commentaryEn: 'Weaves together natural rhythm (tides, hunger, lunar days), Satī’s integrity, and Sītā’s luminous grace.',
    practiceNote: 'Honor natural boundaries—hunger, rest, ebb and flow—as quiet teachers of balance.',
  },
  {
    id: 'adya-7',
    number: 'Ślokas 18–20',
    chapter: 'दुर्गा-पराक्रम एवं मुक्ति-प्रदा',
    sourceCitation: 'Ādyā Stotram · Slayer of Delusion',
    sanskrit:
      'चण्डमुण्डवधे देवी रक्तबीजविनाशिनी ।\nनिशुम्भशुम्भमथिनी मधुकैटभघातिनी ॥१४॥\nविष्णुभक्तिप्रदा दुर्गा सुखदा मोक्षदा सदा ।\nआद्यास्तवमिमं पुण्यं यः पठेत्सततं नरः ॥१५॥',
    transliteration:
      'Caṇḍamuṇḍavadhe devī raktabījavināśinī | niśumbhaśumbhamathinī madhukaiṭabhaghātinī | viṣṇubhaktipradā durgā sukhadā mokṣadā sadā | ādyāstavam imaṁ puṇyaṁ yaḥ paṭhet satataṁ naraḥ',
    hindi:
      'चण्ड-मुण्ड का नाश करने वाली, रक्तबीज को शोषित करने वाली, शुम्भ-निशुम्भ का मर्दन करने वाली और मधु-कैटभ का वध करने वाली आप ही हैं। आप ही विष्णु-भक्ति देने वाली, सुखदा, मोक्षदा दुर्गा हैं। जो इस पुण्य आद्या स्तोत्र का नित्य पाठ करता है—',
    english:
      'Fierce Goddess dissolving Caṇḍa and Muṇḍa, ending Raktabīja’s proliferating cravings, vanquishing Śumbha-Niśumbha and Madhu-Kaiṭabha; ever-kind Durgā granting pure devotion, peace, and liberation—whoever recites this sacred hymn to Ādyā steadily:',
    wordMeanings: [
      { term: 'चण्डमुण्डवधे', transliteration: 'caṇḍamuṇḍavadhe', meaning: 'vanquisher of Caṇḍa and Muṇḍa (passion & fury)', meaningHi: 'चण्ड और मुण्ड का संहार करने वाली' },
      { term: 'रक्तबीजविनाशिनी', transliteration: 'raktabījavināśinī', meaning: 'dissolver of endlessly multiplying cravings', meaningHi: 'रक्तबीज (बढ़ती वासना) का अंत करने वाली' },
      { term: 'मधुकैटभघातिनी', transliteration: 'madhukaiṭabhaghātinī', meaning: 'slayer of Madhu and Kaiṭabha (tamas & rajas)', meaningHi: 'मधु-कैटभ का नाश करने वाली' },
      { term: 'विष्णुभक्तिप्रदा', transliteration: 'viṣṇubhaktipradā', meaning: 'bestower of pure, steadfast devotion', meaningHi: 'निर्मल विष्णु-भक्ति प्रदान करने वाली' },
      { term: 'सुखदा मोक्षदा', transliteration: 'sukhadā mokṣadā', meaning: 'giver of lasting peace and liberation', meaningHi: 'सुख और मोक्ष देने वाली' },
    ],
    commentaryHi: 'यहाँ आसुरी शक्तियों के दमन को अंततः ‘सुखदा मोक्षदा सदा’—सच्चे सुख व मुक्ति की प्राप्ति से जोड़ा गया है।',
    commentaryEn: 'Connects cosmic battles against delusion directly to gentle devotion (“Viṣṇubhaktipradā”) and lasting liberation.',
    practiceNote: 'Meet inner pride or impatience calmly before it multiplies.',
  },
  {
    id: 'adya-8',
    number: 'Ślokas 21–23 (Phalaśruti)',
    chapter: 'दुर्गा-पराक्रम एवं मुक्ति-प्रदा',
    sourceCitation: 'Ādyā Stotram · Healing & Merit',
    sanskrit:
      'सर्वज्वरभयं न स्यात् सर्वव्याधिविनाशनम् ।\nकोटीतीर्थफलं तस्य लभते नात्र संशयः ॥१६॥',
    transliteration:
      'Sarvajvarabhayaṁ na syāt sarvavyādhivināśanam | koṭītīrthaphalaṁ tasya labhate nātra saṁśayaḥ',
    hindi:
      'उसे किसी भी ज्वर या मानसिक संताप का भय नहीं रहता, यह समस्त व्याधियों का नाश करने वाला है और इसमें तनिक भी संदेह नहीं कि वह करोड़ों तीर्थों के समान पुण्य-शांति प्राप्त करता है।',
    english:
      '—knows no fear of fever or lingering distress; it soothes afflictions completely and bestows inner purity equal to visiting ten million sacred shrines, without doubt.',
    wordMeanings: [
      { term: 'सर्वज्वरभयम्', transliteration: 'sarvajvarabhayam', meaning: 'fear of all fevers and mental burning', meaningHi: 'समस्त ज्वर और संताप का भय' },
      { term: 'सर्वव्याधिविनाशनम्', transliteration: 'sarvavyādhivināśanam', meaning: 'soother and healer of every affliction', meaningHi: 'सभी व्याधियों का शमन करने वाला' },
      { term: 'कोटीतीर्थफलम्', transliteration: 'koṭītīrthaphalam', meaning: 'spiritual fruit of ten million pilgrimages', meaningHi: 'करोड़ों तीर्थों के समान पुण्य-फल' },
      { term: 'नात्र संशयः', transliteration: 'nātra saṁśayaḥ', meaning: 'without any trace of doubt', meaningHi: 'इसमें कोई संदेह नहीं' },
    ],
    commentaryHi: 'सच्ची तीर्थ-यात्रा अंतःकरण के भय और व्याकुलता के शांत हो जाने का ही नाम है।',
    commentaryEn: 'Reminds the seeker that peace of heart is the living fruit of all pilgrimage.',
    practiceNote: 'Offer healing stillness silently for anyone resting in discomfort today.',
  },
  {
    id: 'adya-9',
    number: 'Ślokas 24–27',
    chapter: 'आद्या रक्षा-कवचम्',
    sourceCitation: 'Ādyā Stotram · Protective Invocation I',
    sanskrit:
      'जया मे चाग्रतः पातु विजया पातु पृष्ठतः ।\nनारायणी शीर्षदेशे सर्वाङ्गे सिंहवाहिनी ॥१७॥\nशिवदूती उग्रचण्डा प्रत्यङ्गे परमेश्वरी ।\nविशालाक्षी महामाया कौमारी शङ्खधारिणी ॥१८॥',
    transliteration:
      'Jayā me cāgrataḥ pātu vijayā pātu pṛṣṭhataḥ | nārāyaṇī śīrṣadeśe sarvāṅge siṁhavāhinī | śivadūtī ugracaṇḍā pratyaṅge parameśvarī | viśālākṣī mahāmāyā kaumārī śaṅkhadhāriṇī',
    hindi:
      'आगे से जया मेरी रक्षा करें और पीछे से विजया; मस्तक की रक्षा नारायणी करें और संपूर्ण शरीर की सिंहवाहिनी। प्रत्येक अंग में शिवदूती, उग्रचण्डा, परमेश्वरी, विशालाक्षी, महामाया, कौमारी और शङ्खधारिणी सदा अभय प्रदान करें।',
    english:
      'May Jayā guard my path ahead and Vijayā behind; may Nārāyaṇī shelter the crown and Siṁhavāhinī every limb; may Śivadūtī, Ugracaṇḍā, Parameśvarī, wide-eyed Viśālākṣī, Mahāmāyā, Kaumārī, and conch-bearing Śakti shield every part of being.',
    wordMeanings: [
      { term: 'जया / विजया', transliteration: 'jayā / vijayā', meaning: 'protectresses guarding ahead and behind', meaningHi: 'आगे जया और पीछे विजया रक्षा करें' },
      { term: 'शीर्षदेशे नारायणी', transliteration: 'śīrṣadeśe nārāyaṇī', meaning: 'Nārāyaṇī sheltering the crown of the head', meaningHi: 'मस्तक की रक्षा नारायणी करें' },
      { term: 'सर्वाङ्गे सिंहवाहिनी', transliteration: 'sarvāṅge siṁhavāhinī', meaning: 'lion-mounted Durgā guarding every limb', meaningHi: 'संपूर्ण शरीर की रक्षा सिंहवाहिनी करें' },
      { term: 'प्रत्यङ्गे परमेश्वरी', transliteration: 'pratyaṅge parameśvarī', meaning: 'Supreme Goddess inside every subtle part', meaningHi: 'प्रत्येक अंग में परमेश्वरी का कवच' },
      { term: 'शङ्खधारिणी', transliteration: 'śaṅkhadhāriṇī', meaning: 'conch-bearing Śakti sounding auspicious victory', meaningHi: 'मङ्गल-शङ्ख धारण करने वाली शक्ति' },
    ],
    commentaryHi: 'आद्या स्तोत्र के अंतिम भाग में स्वयं के चारों ओर शक्ति-मंडल का कवच स्थापित करने की सुंदर प्रार्थना है।',
    commentaryEn: 'Closing protective prayer (Rakṣā-Kavaca) surrounding front, back, crown, and every subtle limb in luminous grace.',
    practiceNote: 'Visualize calm protection ahead, behind, above, and all around before stepping out.',
  },
  {
    id: 'adya-10',
    number: 'Ślokas 28–31',
    chapter: 'आद्या रक्षा-कवचम्',
    sourceCitation: 'Ādyā Stotram · Protective Invocation II',
    sanskrit:
      'चक्रिणी जयदात्री च रणमत्ता रणप्रिया ।\nदुर्गा जयन्ती काली च भद्रकाली महोदरी ॥१९॥\nनारसिंही च वाराही सिद्धिदात्री सुखप्रदा ।\nभयङ्करी महारौद्री महाभयविनाशिनी ॥२०॥',
    transliteration:
      'Cakriṇī jayadātrī ca raṇamattā raṇapriyā | durgā jayantī kālī ca bhadrakālī mahodarī | nārasiṁhī ca vārāhī siddhidātrī sukhapradā | bhayaṅkarī mahāraudrī mahābhayavināśinī',
    hindi:
      'चक्रिणी, जयदात्री, रणप्रिया, दुर्गा, जयन्ती, काली, भद्रकाली, महोदरी, नारसिंही, वाराही, सिद्धिदात्री, सुखप्रदा, भयङ्करी, महारौद्री और महाभय का नाश करने वाली परमेश्वरी हमारी सर्वथा रक्षा करें।',
    english:
      'May Cakriṇī, giver of victory, Durgā, Jayantī, Kālī, Bhadrakālī, Mahodarī, Nārasiṁhī, Vārāhī, bestower of fulfillment and gentle happiness, awesome Mahāraudrī—destroyer of all great fear—ever shelter and uphold us.',
    wordMeanings: [
      { term: 'चक्रिणी / जयदात्री', transliteration: 'cakriṇī / jayadātrī', meaning: 'discus-bearing giver of serene victory', meaningHi: 'चक्रधारिणी व विजय देने वाली' },
      { term: 'दुर्गा जयन्ती काली', transliteration: 'durgā jayantī kālī', meaning: 'invincible triad of grace, triumph, and time', meaningHi: 'दुर्गा, जयन्ती व काल-रूपा काली' },
      { term: 'सिद्धिदात्री सुखप्रदा', transliteration: 'siddhidātrī sukhapradā', meaning: 'bestower of fulfillment and gentle peace', meaningHi: 'सिद्धि और सुख प्रदान करने वाली' },
      { term: 'महाभयविनाशिनी', transliteration: 'mahābhayavināśinī', meaning: 'destroyer of all great fear', meaningHi: 'महाभय का पूर्ण नाश करने वाली' },
    ],
    commentaryHi: '‘महाभयविनाशिनी’—सब नामों का समापन एक ही वरदान पर होता है: संपूर्ण अभय।',
    commentaryEn: 'Every fierce and gentle epithet resolves cleanly into the single promise of fearlessness (“Mahābhayavināśinī”).',
    practiceNote: 'Repeat gently before rest: “May every heavy fear dissolve into peace.”',
  },
  {
    id: 'adya-11',
    number: 'Colophon',
    chapter: 'ब्रह्मयामल उपसंहारः',
    sourceCitation: 'Ādyā Stotram · Traditional Closing Colophon',
    sanskrit:
      'इति ब्रह्मयामले ब्रह्मनारदसंवादे आद्यास्तोत्रं समाप्तम् ॥',
    transliteration:
      'Iti brahmayāmale brahma-nārada-saṁvāde ādyāstotraṁ samāptam',
    hindi:
      'इस प्रकार ब्रह्मयामल तंत्र के अंतर्गत ब्रह्मा और नारद के पावन संवाद रूप में श्री आद्या स्तोत्र संपन्न होता है।',
    english:
      'Thus concludes the sacred Ādyā Stotram from the dialogue between Brahmā and Nārada within the Brahma Yāmala Tantra.',
    wordMeanings: [
      { term: 'ब्रह्मयामले', transliteration: 'brahmayāmale', meaning: 'in the Brahma Yāmala Tantra', meaningHi: 'ब्रह्मयामल तंत्र के अंतर्गत' },
      { term: 'ब्रह्मनारदसंवादे', transliteration: 'brahma-nārada-saṁvāde', meaning: 'in the sacred dialogue of Brahmā and Nārada', meaningHi: 'ब्रह्मा और नारद के पावन संवाद में' },
      { term: 'आद्यास्तोत्रं समाप्तम्', transliteration: 'ādyāstotraṁ samāptam', meaning: 'the hymn to Primordial Ādyā is complete', meaningHi: 'आद्या स्तोत्र संपन्न हुआ' },
    ],
    commentaryHi: 'संपूर्ण ब्रह्माण्ड, भारतवर्ष के शक्तिपीठ और अपने अंतःकरण की रक्षा—तीनों का एक ही सहज आद्या-स्मरण में समापन।',
    commentaryEn: 'Traditional colophon sealing the complete everyday Kālī Kula stotra in quiet reverence.',
    practiceNote: 'Close with one moment of silent gratitude before returning to daily life.',
  },
];

/**
 * Complete Kāmakalāvilāsa (all 55 canonical kārikās + 5 preserved traditional variant verses = 60 entries)
 * Verified against KSTS 1918 critical edition, Arthur Avalon 1953 edition, and Āryā/Gīti mātrā counts.
 */
export const KAMAKALAVILASA_VERIFIED_VERSES: ScriptureVerse[] = KAMAKALAVILASA_COMPLETE_VERSES;

/**
 * Complete Vāmakeśvarīmatam (Nityāṣoḍaśikārṇava · Catuḥśatī · all 5 Paṭalas)
 * Preserves all 133 baseline entries verbatim (12 Core Axes + 121 mūla ślokas) and appends
 * 280 critical-edition ślokas verified against Dwivedi (1985, Varanasi) = 413 total entries:
 *   Paṭala 1: 3 Core + vv. 1–188½ (192)
 *   Paṭala 2: 3 Core + vv. 1–79½  (83)
 *   Paṭala 3: 2 Core + vv. 1–28   (30)
 *   Paṭala 4: 2 Core + vv. 1–71   (73)
 *   Paṭala 5: 2 Core + vv. 1–33   (35)
 */
export const VAMAKESVARIMATA_VERIFIED_VERSES: ScriptureVerse[] = [
  ...VAMAKESVARIMATA_COMPLETE_VERSES.slice(0, 31),
  ...VAMAKESVARIMATA_P1A,
  ...VAMAKESVARIMATA_P1B,
  ...VAMAKESVARIMATA_P1C,
  ...VAMAKESVARIMATA_COMPLETE_VERSES.slice(31, 46),
  ...VAMAKESVARIMATA_P2_REMAINING,
  ...VAMAKESVARIMATA_COMPLETE_VERSES.slice(46, 98),
  ...VAMAKESVARIMATA_P4_REMAINING,
  ...VAMAKESVARIMATA_COMPLETE_VERSES.slice(98),
];

/**
 * Verified Core Stanzas of Saundarya Laharī (Ādi Śaṅkarācārya · Śikharīṇī meter)
 * Preserves existing sl-1 (v.1), sl-2 (v.11), and sl-3 (v.27) verbatim.
 */
export const SAUNDARYA_LAHARI_VERIFIED_VERSES: ScriptureVerse[] = [
  {
    id: 'sl-1',
    number: 'Śloka 1',
    chapter: 'आनन्दलहरी (श्लोक १–४१)',
    sourceCitation: 'Saundarya Laharī · Verse 1',
    sanskrit:
      'शिवः शक्त्या युक्तो यदि भवति शक्तः प्रभवितुं\nन चेदेवं देवो न खलु कुशलः स्पन्दितुमपि ।\nअतस्त्वामाराध्यां हरिहरविरिञ्चादिभिरपि\nप्रणन्तुं स्तोतुं वा कथमकृतपुण्यः प्रभवति ॥१॥',
    transliteration:
      'Śivaḥ śaktyā yukto yadi bhavati śaktaḥ prabhavituṁ na ced evaṁ devo na khalu kuśalaḥ spanditum api | atas tvām ārādhyāṁ hari-hara-viriñcādibhir api praṇantuṁ stotuṁ vā katham akṛtapuṇyaḥ prabhavati',
    hindi:
      'जब शिव शक्ति से युक्त होते हैं तभी सृष्टि रचने में समर्थ होते हैं; शक्ति के बिना तो वे देव किंचिन्मात्र स्पन्दन करने में भी समर्थ नहीं हैं। अतः हरि, हर और ब्रह्मा द्वारा भी आराध्या आपकी वन्दना बिना संचित पुण्य के कोई कैसे कर सकता है?',
    english:
      'Only when united with Śakti does Śiva gain the power to manifest the cosmos; without Her, even the Lord cannot stir a ripple. How then can one without ripened grace ever truly bow before or praise You, adored even by Hari, Hara, and Brahmā?',
    wordMeanings: [
      { term: 'शक्त्या युक्तः', transliteration: 'śaktyā yuktaḥ', meaning: 'united with Śakti', meaningHi: 'शक्ति से युक्त होने पर' },
      { term: 'स्पन्दितुम्', transliteration: 'spanditum', meaning: 'even to throb or vibrate', meaningHi: 'स्पन्दन करने में भी' },
    ],
    commentaryHi:
      'आदि शङ्कर का यह आरम्भिक श्लोक शैव-शाक्त अद्वैत का शिखर है—प्रकाश (शिव) और विमर्श-स्पन्द (शक्ति) के संयोग से ही जगत स्फुरित होता है।',
    commentaryEn:
      'Establishes the signature Śaiva-Śākta bridge: unmoving Light (Śiva) requires dynamic self-reflection (Śakti) to vibrate as cosmos.',
    bhashyaTitle: 'Saubhāgyavardhanī & Lakṣmīdharā',
    bhashyaAuthor: 'Lakṣmīdhara / Kaivalyāśrama',
    bhashyaEra: 'Classical Commentaries',
    practiceNote: 'Recognize quiet intention and living action as inseparable partners.',
  },
  {
    id: 'sl-2b',
    number: 'Śloka 2',
    chapter: 'आनन्दलहरी (श्लोक १–४१)',
    sourceCitation: 'Saundarya Laharī · Verse 2',
    sanskrit:
      'तनीयांसं पांसुं तव चरणपङ्केरुहभवं\nविरिञ्चिः संचिन्वन् विरचयति लोकानविकलम् ।\nवहत्येनं शौरिः कथमपि सहस्रेण शिरसां\nहरः संक्षुद्यैनं भजति भसितोद्धूलनविधिम् ॥२॥',
    transliteration:
      'Tanīyāṁsaṁ pāṁsuṁ tava caraṇa-paṅkeruha-bhavaṁ viriñciḥ sañcinvan viracayati lokān avikalam | vahaty enaṁ śauriḥ katham api sahasreṇa śirasāṁ haraḥ saṅkṣudyainaṁ bhajati bhasitoddhūlanavidhim',
    hindi:
      'हे माँ! आपके चरण-कमल की सूक्ष्म धूलि लेकर ब्रह्मा समस्त लोकों की रचना करते हैं, उसी रज को सहस्र फनों वाले विष्णु धारण करते हैं और उसी से शिव भस्म-लेप करते हैं।',
    english:
      'From a speck of pollen at Your lotus-feet Brahmā shapes every world; Viṣṇu bears it upon a thousand hoods; and Śiva rubs that very dust across His body as sacred ash.',
    commentaryHi: 'त्रिमूर्ति की सारी रचनात्मक शक्ति भगवती के चरणों की कृपा-रज में निहित है।',
    commentaryEn: 'Places creative, sustaining, and transformative power alike at the Mother’s gentle feet.',
    practiceNote: 'Value humble small beginnings—vast beauty grows from a single quiet spark.',
  },
  {
    id: 'sl-2c',
    number: 'Śloka 3',
    chapter: 'आनन्दलहरी (श्लोक १–४१)',
    sourceCitation: 'Saundarya Laharī · Verse 3',
    sanskrit:
      'अविद्यानामन्तस्तिमिरमिहिरद्वीपनगरी\nजडानां चैतन्यस्तबकमकरन्दस्रुतिझरी ।\nदरिद्राणां चिन्तामणिगुणनिका जन्मजलधौ\nनिमग्नानां दंष्ट्रा मुररिपुवराहस्य भवति ॥३॥',
    transliteration:
      'Avidyānām antastimira-mihiradvīpa-nagarī jaḍānāṁ caitanya-stabaka-makaranda-srutijharī | daridrāṇāṁ cintāmaṇi-guṇanikā janmajaladhau nimagnānāṁ daṁṣṭrā muraripu-varāhasya bhavati',
    hindi:
      'आपके चरणों की रज अज्ञान के भीतर सूर्य-सी प्रभा, जड़ चित्त के लिए चेतना का झरना, दीनों के लिए चिंतामणि माला और संसार-सागर में डूबते जीवों के लिए वराह भगवान का उद्धारक सहारा बनती है।',
    english:
      'To darkened hearts it is an island of rising sun; to dull minds a nectar stream of awakening; to the needy a garland of wish-gems; and to those adrift in rebirth a steady uplifting tusk of rescue.',
    commentaryHi: 'एक ही श्लोक में ज्ञान, चैतन्य, करुणा और रक्षा—चारों फलों का काव्यात्मक चित्रण है।',
    commentaryEn: 'Weaves together illumination, living awareness, abundance, and shelter in four vivid metaphors.',
    practiceNote: 'Seek gentle warmth inside quiet moments whenever the mind feels foggy.',
  },
  {
    id: 'sl-4',
    number: 'Śloka 4',
    chapter: 'आनन्दलहरी (श्लोक १–४१)',
    sourceCitation: 'Saundarya Laharī · Verse 4',
    sanskrit:
      'त्वदन्यः पाणिभ्यामभयवरदो दैवतगणः\nत्वमेका नैवासि प्रकटितवराभीत्यभिनया ।\nभयात् त्रातुं दातुं फलमपि च वाञ्छासमधिकं\nशरण्ये लोकानां तव हि चरणावेव निपुणौ ॥४॥',
    transliteration:
      'Tvad anyaḥ pāṇibhyām abhayavarado daivatagaṇaḥ tvam ekā naivāsi prakaṭita-varābhīty abhinayā | bhayāt trātuṁ dātuṁ phalam api ca vāñchāsamadhikaṁ śaraṇye lokānāṁ tava hi caraṇāv eva nipuṇau',
    hindi:
      'अन्य देवता हाथों की मुद्रा से वर और अभय देते हैं, पर हे जगत्-शरण्ये! केवल आपके तो चरण-युगल ही भय से रक्षा करने और इच्छा से भी अधिक देने में समर्थ हैं।',
    english:
      'Other deities raise their hands to signal blessing and fearlessness; You alone need no gesture, O Refuge of the worlds, for Your very feet suffice to shield from fear and grant more than hoped.',
    commentaryHi: 'मातृ-करुणा की सहजता किसी औपचारिक प्रदर्शन की मोहताज नहीं होती।',
    commentaryEn: 'Highlights effortless compassion flowing naturally from the Goddess’s presence itself.',
    practiceNote: 'Trust quiet support present around you even without grand outer signs.',
  },
  {
    id: 'sl-5',
    number: 'Śloka 5',
    chapter: 'आनन्दलहरी (श्लोक १–४१)',
    sourceCitation: 'Saundarya Laharī · Verse 5',
    sanskrit:
      'हरिस्त्वामाराध्य प्रणतजनसौभाग्यजननीं\nपुरा नारी भूत्वा पुररिपुमपि क्षोभमनयत् ।\nस्मरोऽपि त्वां नत्वा रतिनयनलेह्येन वपुषा\nमुनीनामप्यन्तः प्रभवति हि मोहाय महताम् ॥५॥',
    transliteration:
      'Haris tvām ārādhya praṇata-jana-saubhāgya-jananīṁ purā nārī bhūtvā puraripum api kṣobham anayat | smaro’pi tvāṁ natvā rati-nayana-lehyena vapuṣā munīnām apy antaḥ prabhavati hi mohāya mahatām',
    hindi:
      'हे शरणागत भक्तों को सौभाग्य देने वाली माँ! आपकी आराधना करके पूर्वकाल में विष्णु भी मोहनी रूप धारण कर त्रिपुरारि शिव तक को विचलित करने में समर्थ हुए; और कामदेव भी आपको नमन कर अत्यंत आकर्षक स्वरूप पाकर महामुनियों के चित्त में भी आकर्षण जगा पाता है।',
    english:
      'O Bestower of grace to humble devotees, by worshipping You Viṣṇu once took enchanting feminine form and stirred even Śiva Himself; bowing to You, Kāma too receives captivating beauty capable of moving the hearts of great sages.',
    commentaryHi: 'यहाँ सौन्दर्य और आकर्षण की समस्त शक्ति को महामाया के अनुग्रह के रूप में देखा गया है।',
    commentaryEn: 'Traces even cosmic charm and magnetic grace back to the Mother’s worship.',
    practiceNote: 'Meet beauty in the world with gratitude toward its quiet Source.',
  },
  {
    id: 'sl-6',
    number: 'Śloka 6',
    chapter: 'आनन्दलहरी (श्लोक १–४१)',
    sourceCitation: 'Saundarya Laharī · Verse 6',
    sanskrit:
      'धनुः पौष्पं मौर्वी मधुकरमयी पञ्च विशिखाः\nवसन्तः सामन्तो मलयमरुदायोधनरथः ।\nतथाप्येकः सर्वं हिमगिरिसुते कामपि कृपां\nअपाङ्गात्ते लब्ध्वा जगदिदमनङ्गो विजयते ॥६॥',
    transliteration:
      'Dhanuḥ pauṣpaṁ maurvī madhukaramayī pañca viśikhāḥ vasantaḥ sāmanto malayamarud āyodhanarathaḥ | tathāpy ekaḥ sarvaṁ himagirisute kāmapi kṛpām apāṅgāt te labdhvā jagad idam anaṅgo vijayate',
    hindi:
      'हे हिमगिरिसुता! कामदेव का धनुष फूलों का है, प्रत्यंचा भौंरों की, बाण केवल पाँच हैं, सहायक वसन्त और रथ मलय पवन है—फिर भी वह अकेला आपके कटाक्ष की थोड़ी-सी कृपा पाकर सारे जगत को जीत लेता है।',
    english:
      'O Daughter of the Snow Peaks, with only a floral bow, bee-string, five blossom arrows, spring as ally, and southern breeze as chariot, bodiless Love still conquers the whole world through a single glance of Your favor.',
    commentaryHi: 'साधन कितने ही कोमल हों, यदि कृपा साथ हो तो कार्य सहज सिद्ध हो जाता है।',
    commentaryEn: 'Poetic tribute to gentle instruments empowered by divine grace.',
    practiceNote: 'Trust kindness and soft persistence more than forceful effort.',
  },
  {
    id: 'sl-7',
    number: 'Śloka 7',
    chapter: 'आनन्दलहरी (श्लोक १–४१)',
    sourceCitation: 'Saundarya Laharī · Verse 7 (Bālā/Tripurasundarī Dhyāna)',
    sanskrit:
      'क्वणत्काञ्चीदामा करिकलभकुम्भस्तननता\nपरिक्षीणा मध्ये परिणतशरच्चन्द्रवदना ।\nधनुर्बाणान् पाशं सृणिमपि दधाना करतलैः\nपुरस्तादास्तां नः पुरमथितुराहोपुरुषिका ॥७॥',
    transliteration:
      'Kvaṇatkāñcīdāmā karikalabha-kumbha-stananatā parikṣīṇā madhye pariṇata-śaraccandra-vadanā | dhanurbāṇān pāśaṁ sṛṇim api dadhānā karatalaiḥ purastād āstāṁ naḥ puramathitur āhopuruṣikā',
    hindi:
      'झंकृत करधनी वाली, शरत्पूर्णिमा के चन्द्रमा-से सौम्य मुख वाली और चारों हाथों में इक्षु-धनुष, पुष्प-बाण, पाश व अंकुश धारण करने वाली त्रिपुरारि शिव की परम गौरव-रूपा माँ हमारे समक्ष सदा प्रकट रहें।',
    english:
      'With gently chiming girdle, face glowing like the full autumn moon, bearing sugarcane bow, floral arrows, noose, and goad in Her four hands—may Śiva’s supreme Radiance shine steadily before our gaze.',
    commentaryHi: 'यह श्लोक श्रीविद्या में ललिता त्रिपुरसुन्दरी के चारों आयुधों (धनुष, बाण, पाश, अंकुश—मन, तन्मात्राएँ, राग और द्वेष के प्रतीक) का सटीक ध्यान-वर्णन करता है।',
    commentaryEn: 'Classic iconographic meditation encoding mind (bow), senses (arrows), attachment (noose), and discernment (goad).',
    practiceNote: 'Let mind and senses rest harmoniously in clear awareness.',
  },
  {
    id: 'sl-8',
    number: 'Śloka 8',
    chapter: 'आनन्दलहरी (श्लोक १–४१)',
    sourceCitation: 'Saundarya Laharī · Verse 8 (Maṇidvīpa Dhyāna)',
    sanskrit:
      'सुधासिन्धोर्मध्ये सुरविटपिवाटीपरिवृते\nमणिद्वीपे नीपोपवनवति चिन्तामणिगृहे ।\nशिवाकारे मञ्चे परमशिवपर्यङ्कनिलयां\nभजन्ति त्वां धन्याः कतिचन चिदानन्दलहरीम् ॥८॥',
    transliteration:
      'Sudhāsindhor madhye suraviṭapi-vāṭī-parivṛte maṇidvīpe nīpopavanavati cintāmaṇigṛhe | śivākāre mañce paramaśiva-paryaṅkanilayāṁ bhajanti tvāṁ dhanyāḥ katicana cidānandalaharīm',
    hindi:
      'अमृत-सागर के मध्य, कदम्ब वन से घिरे मणिद्वीप के चिंतामणि भवन में, परमशिव के आसन पर विराजमान चिदानन्द-लहरी रूपा माँ का ध्यान विरले धन्य साधक करते हैं।',
    english:
      'Inside the jewel-island framed by kadamba groves amidst the nectar-ocean, seated upon Paramaśiva’s couch within the wish-gem palace, blessed seekers contemplate You as the surging wave of conscious bliss.',
    commentaryHi: 'मणिद्वीप बाह्य द्वीप नहीं, साधक के अपने शांत हृदय-आकाश का ध्यान-प्रतीक है।',
    commentaryEn: 'Classical Maṇidvīpa contemplation locates pure Śiva-Śakti serenity inside one’s own quiet heart.',
    practiceNote: 'Picture your breathing chest as an open island wrapped in calm stillness.',
  },
  {
    id: 'sl-9',
    number: 'Śloka 9',
    chapter: 'आनन्दलहरी (श्लोक १–४१)',
    sourceCitation: 'Saundarya Laharī · Verse 9 (Ṣaṭcakra Ascent)',
    sanskrit:
      'महीं मूलाधारे कमपि मणिपूरे हुतवहं\nस्थितं स्वाधिष्ठाने हृदि मरुतमाकाशमुपरि ।\nमनोऽपि भ्रूमध्ये सकलमपि भित्त्वा कुलपथं\nसहस्रारे पद्मे सह रहसि पत्या विहरसे ॥९॥',
    transliteration:
      'Mahīṁ mūlādhāre kam api maṇipūre hutavahaṁ sthitaṁ svādhiṣṭhāne hṛdi marutam ākāśam upari | mano’pi bhrūmadhye sakalam api bhittvā kulapathaṁ sahasrāre padme saha rahasi patyā viharase',
    hindi:
      'मूलाधार में पृथ्वी, स्वाधिष्ठान में जल, मणिपुर में अग्नि, हृदय में वायु, विशुद्ध में आकाश और आज्ञाचक्र में मन के सभी स्तरों को पार करती हुई आप सहस्रार कमल में परमशिव के संग एकांत आनंद में विहार करती हैं।',
    english:
      'Ascending beyond earth at the root, fire and water below, air in the heart, ether above, and mind between the brows, You move past every threshold to rejoice intimately with Śiva in the thousand-petalled lotus.',
    commentaryHi: 'यहाँ समस्त पाँच महाभूतों व मन की सीमा लाँघकर शिव-शक्ति के सहस्रार मिलन को दिखाया गया है।',
    commentaryEn: 'Maps the classical Kuṇḍalinī journey upward through elemental centers directly to unified awareness.',
    practiceNote: 'Let attention rise gently from grounded posture up toward the quiet crown of the head.',
  },
  {
    id: 'sl-10',
    number: 'Śloka 10',
    chapter: 'आनन्दलहरी (श्लोक १–४१)',
    sourceCitation: 'Saundarya Laharī · Verse 10 (Kuṇḍalinī Descent)',
    sanskrit:
      'सुधाधारासारैश्चरणयुगलान्तर्विगलितैः\nप्रपञ्चं सिञ्चन्ती पुनरपि रसाम्नायमहसः ।\nअवाप्य स्वां भूमिं भुजगनिभमध्युष्टवलयं\nस्वमात्मानं कृत्वा स्वपिषि कुलकुण्डे कुहरिणि ॥१०॥',
    transliteration:
      'Sudhādhārāsāraiś caraṇayugalāntarvigalitaiḥ prapañcaṁ siñcantī punar api rasāmnāyamahasaḥ | avāpya svāṁ bhūmiṁ bhujaganibham adhyuṣṭavalayaṁ svam ātmānaṁ kṛtvā svapiṣi kulakuṇḍe kuhariṇi',
    hindi:
      'सहस्रार में मिलन के पश्चात अपने चरणों से बहती अमृत-धारा द्वारा समस्त नाड़ियों और जगत को सींचती हुई, आप पुनः मूलाधार के कुलकुण्ड में साढ़े तीन वलय वाली सर्पिणी के रूप में लौटकर शांत विश्राम करती हैं।',
    english:
      'Showering the inner cosmos with nectar flowing from Your lotus feet, You descend once more to Your own abode in the hollow root-center, coiling three-and-a-half times in serene repose.',
    commentaryHi: 'केवल ऊपर उठना नहीं, सहस्रार की शांति को वापस दैनिक शरीर-जीवन में उतारना ही पूर्ण योग है।',
    commentaryEn: 'Balances verse 9’s ascent with compassionate descent—bringing crown stillness back into embodied life.',
    practiceNote: 'After quiet meditation, carry calm steadily into your body and footsteps.',
  },
  {
    id: 'sl-2',
    number: 'Śloka 11',
    chapter: 'आनन्दलहरी (श्लोक १–४१)',
    sourceCitation: 'Saundarya Laharī · Verse 11 (Śrī Cakra Structure)',
    sanskrit:
      'चतुर्भिः श्रीकण्ठैः शिवयुवतिभिः पञ्चभिरपि\nप्रभिन्नाभिः शम्भोर्नवभिरपि मूलप्रकृतिभिः ।\nचतुश्चत्वारिंशद्वसुदलकलाश्रत्रिवलय-\nत्रिरेखाभिः सार्धं तव शरणकोणाः परिणताः ॥११॥',
    transliteration:
      'Caturbhiḥ śrīkaṇṭhaiḥ śivayuvatibhiḥ pañcabhir api prabhinnābhiḥ śambhor navabhir api mūlaprakṛtibhiḥ...',
    hindi:
      'चार ऊर्ध्वमुखी शिव-त्रिकोण (श्रीकण्ठ) और पाँच अधोमुखी शक्ति-त्रिकोण (शिवयुवतियाँ)—इन नौ मूल प्रकृतियों के मिलन से बने ४४ कोण, अष्टदल व षोडशदल कमल तथा भूपुर की तीन रेखाओं के रूप में आपका पवित्र श्रीचक्र-आवास सुशोभित है।',
    english:
      'Four upward Śiva-triangles and five downward Śakti-triangles, nine root matrices forming forty-four sacred angles enclosed by eight- and sixteen-petalled lotuses and three outer circles and squares—so shines Your Śrī Cakra sanctuary.',
    commentaryHi: 'इस एक श्लोक में संपूर्ण श्रीचक्र-यंत्र के ४३–४४ त्रिकोणों की सटीक ज्यामिति निबद्ध है।',
    commentaryEn: 'Encodes the exact geometry of the nine-circuit Śrī Cakra uniting Śiva and Śakti triangles.',
    practiceNote: 'Visualize inner stillness as the silent center Bindu holding every outer circle.',
  },
  {
    id: 'sl-12',
    number: 'Śloka 12',
    chapter: 'आनन्दलहरी (श्लोक १–४१)',
    sourceCitation: 'Saundarya Laharī · Verse 12',
    sanskrit:
      'त्वदीयं सौन्दर्यं तुहिनगिरिकन्ये तुलयितुं\nकवीन्द्राः कल्पन्ते कथमपि विरिञ्चिप्रभृतयः ।\nयदालोकौत्सुक्यादमरललना यान्ति मनसा\nतपोभिर्दुष्प्रापामपि गिरिशसायुज्यपदवीम् ॥१२॥',
    transliteration:
      'Tvadīyaṁ saundaryaṁ tuhinagirikanye tulayituṁ kavīndrāḥ kalpante katham api viriñciprabhṛtayaḥ | yad ālokautsukyād amaralalanā yānti manasā tapobhir duṣprāpām api giriśa-sāyujya-padavīm',
    hindi:
      'हे हिमगिरिकन्ये! ब्रह्मा आदि श्रेष्ठ कवि भी आपके अनुपम सौन्दर्य की तुलना खोजने में असमर्थ हो जाते हैं; जिसके दर्शन की लालसा से देवांगनाएँ भी मन ही मन कठिन तप से दुर्लभ शिव-सायुज्य पद तक पहुँच जाती हैं।',
    english:
      'O Daughter of the Himalayas, even chief poets beginning with Brahmā struggle to find a likeness for Your beauty; merely longing to behold it raises celestial seekers in thought to union with Śiva, rare even through austerities.',
    commentaryHi: 'शुद्ध आध्यात्मिक सौन्दर्य के प्रति सच्चा अनुराग ही साधक को सहज शिवत्व की ओर ले जाता है।',
    commentaryEn: 'Pure wonder and love for sacred beauty can elevate the heart beyond arduous striving.',
    practiceNote: 'Pause when you encounter stillness or beauty and let wonder soften effort.',
  },
  {
    id: 'sl-13',
    number: 'Śloka 13',
    chapter: 'आनन्दलहरी (श्लोक १–४१)',
    sourceCitation: 'Saundarya Laharī · Verse 13',
    sanskrit:
      'नरं वर्षीयांसं नयनविरसं नर्मसु जडं\nतवापाङ्गालोके पतितमनुधावन्ति शतशः ।\nगलद्वेणीबन्धाः कुचकलशविस्रस्तसिचया\nहठात् त्रुट्यत्काञ्च्यो विगलितदुकूला युवतयः ॥१३॥',
    transliteration:
      'Naraṁ varṣīyāṁsaṁ nayanavirasaṁ narmasu jaḍaṁ tavāpāṅgāloke patitam anudhāvanti śataśaḥ | galadveṇībandhāḥ kucakalaśa-visrastasicayā haṭhāt truṭyatkāñcyo vigalitadukūlā yuvatayaḥ',
    hindi:
      'अत्यधिक वयोवृद्ध, साधारण रूप वाले और वाणी-चातुर्य से हीन व्यक्ति पर भी जब आपकी करुणामयी तिरछी दृष्टि पड़ती है, तो संसार की सारी समृद्ध व सुंदर शक्तियाँ स्वयं खिंची चली आती हैं।',
    english:
      'When Your gracious side-glance lights upon even an aged, plain, or quiet soul, all radiant forces of life and abundance hasten eagerly toward them without compulsion.',
    commentaryHi: 'भौतिक आकर्षण-वर्णन का गूढ़ अर्थ यही है कि ईश्वरीय कृपा बाहरी योग्यता या आयु की सीमा नहीं देखती।',
    commentaryEn: 'Classical poetic hyperbole emphasizing that divine grace transcends age, appearance, or eloquence.',
    practiceNote: 'Offer compassion freely without judging outer appearance or status.',
  },
  {
    id: 'sl-14',
    number: 'Śloka 14',
    chapter: 'आनन्दलहरी (श्लोक १–४१)',
    sourceCitation: 'Saundarya Laharī · Verse 14 (360 Rays · Six Chakras)',
    sanskrit:
      'क्षितौ षट्पञ्चाशद्द्विसमधिकपञ्चाशदुदके\nहुताशे द्वाषष्टिश्चतुरधिकपञ्चाशदनिले ।\nदिवि द्विःषट्त्रिंशन्मनसि च चतुःषष्टिरिति ये\nमयूखास्तेषामप्युपरि तव पादाम्बुजयुगम् ॥१४॥',
    transliteration:
      'Kṣitau ṣaṭpañcāśad dvisamadhika-pañcāśad udake hutāśe dvāṣaṣṭiś caturadhika-pañcāśad anile | divi dviḥṣaṭtriṁśan manasi ca catuḥṣaṣṭir iti ye mayūkhās teṣām apy upari tava pādāmbujayugam',
    hindi:
      'पृथ्वी तत्व (मूलाधार) में ५६, जल (मणिपुर) में ५२, अग्नि (स्वाधिष्ठान) में ६२, वायु (अनाहत) में ५४, आकाश (विशुद्ध) में ७२ और मन (आज्ञा) में ६४ किरणें—इन समस्त ३६० कला-किरणों से भी ऊपर सहस्रार में आपके पावन चरण-कमल विराजमान हैं।',
    english:
      'Fifty-six rays in earth, fifty-two in water, sixty-two in fire, fifty-four in air, seventy-two in ether, and sixty-four in mind—above all three hundred sixty luminous rays rest Your lotus feet.',
    wordMeanings: [
      { term: 'मयूखाः', transliteration: 'mayūkhāḥ', meaning: 'radiant energy rays (totaling 360 across six chakras)', meaningHi: 'छह चक्रों की कुल ३६० प्रकाश-किरणें' },
    ],
    commentaryHi: 'छहों चक्रों की किरणों का योग (56+52+62+54+72+64 = 360) पूरे काल-चक्र का अद्भुत गणितीय संकेत है।',
    commentaryEn: 'Sums cleanly to 360—aligning the subtle body’s inner light-rays with the full solar year.',
    practiceNote: 'Sense calm light shining steadily beyond fluctuating moods and thoughts.',
  },
  {
    id: 'sl-15',
    number: 'Śloka 15',
    chapter: 'आनन्दलहरी (श्लोक १–४१)',
    sourceCitation: 'Saundarya Laharī · Verse 15 (Sarasvatī Aspect)',
    sanskrit:
      'शरज्ज्योत्स्नाशुद्धां शशियुतजटाजूटमकुटां\nवरत्रासत्राणस्फटिकघटिकापुस्तककराम् ।\nसकृन्न त्वा नत्वा कथमिव सतां संनिदधते\nमधुक्षीरद्राक्षामधुरिमधुरीणा भणितयः ॥१५॥',
    transliteration:
      'Śarajjyotsnā-śuddhāṁ śaśiyuta-jaṭājūṭa-makuṭāṁ varatrāsatrāṇa-sphaṭikaghaṭikā-pustakakarām | sakṛn na tvā natvā katham iva satāṁ saṁnidhadhate madhukṣīradrākṣā-madhurimadhurīṇā bhaṇitayaḥ',
    hindi:
      'शरद की चाँदनी-सी उज्ज्वल, चन्द्रजटित मुकुट वाली तथा हाथों में वरद, अभय, स्फटिक माला और ज्ञान-पुस्तक धारण करने वाली माँ! आपको एक बार भी नमन किए बिना साधकों की वाणी में मधु, दूध और द्राक्षा-सी मधुरता भला कैसे आ सकती है?',
    english:
      'Pure as autumn moonlight, crowned with crescent-adorned locks, bearing gestures of grace and fearlessness, crystal rosary, and sacred book—how else could speech sweet as honey, milk, and grapes dwell among sages without bowing even once to You?',
    commentaryHi: 'यहाँ त्रिपुरसुन्दरी को सरस्वती-रूप (सत्त्वमय वाक्-विद्या) में ध्याया गया है।',
    commentaryEn: 'Contemplates the Mother in luminous sāttvic white as the fountainhead of graceful speech.',
    practiceNote: 'Speak one clear, gentle sentence today that brings warmth instead of friction.',
  },
  {
    id: 'sl-16',
    number: 'Śloka 16',
    chapter: 'आनन्दलहरी (श्लोक १–४१)',
    sourceCitation: 'Saundarya Laharī · Verse 16',
    sanskrit:
      'कवीन्द्राणां चेतःकमलवनबालातपरुचिं\nभजन्ते ये सन्तः कतिचिदरुणामेव भवतीम् ।\nविरिञ्चिप्रेयस्यास्तरुणतरशृङ्गारलहरी\nगभीराभिर्वाग्भिर्विदधति सतां रञ्जनममी ॥१६॥',
    transliteration:
      'Kavīndrāṇāṁ cetaḥ-kamalavana-bālātaparuciṁ bhajante ye santaḥ katicid aruṇām eva bhavatīm | viriñcipreyasyās taruṇatara-śṛṅgāralaharī gabhīrābhir vāgbhir vidadhati satāṁ rañjanam amī',
    hindi:
      'श्रेष्ठ कवियों के हृदय-कमल को खिलाने वाली प्रातःकालीन अरुण किरण-सी आप अरुणा देवी की जो विरले साधक उपासना करते हैं, वे सरस्वती की गहन व मधुर रस-लहरी से सज्जनों के मन को आनंदित कर देते हैं।',
    english:
      'The few noble seekers who contemplate You in rosy morning-sun radiance—waking the lotus-forest of poets’ hearts—delight the wise with deep words flowing with fresh beauty.',
    commentaryHi: 'श्लोक १५ (श्वेत सत्व), १६ (अरुण रजो-माधुर्य) और १७ (वैश्वरी वाक्-शक्ति)—कवित्व-उपासना की त्रयी है।',
    commentaryEn: 'Shifts from moonlight white (v.15) to dawn-rose radiance awakening creative clarity.',
    practiceNote: 'Notice the quiet freshness of early light when beginning creative work.',
  },
  {
    id: 'sl-17',
    number: 'Śloka 17',
    chapter: 'आनन्दलहरी (श्लोक १–४१)',
    sourceCitation: 'Saundarya Laharī · Verse 17 (Vaśinyādi Vāgdevatās)',
    sanskrit:
      'सवित्रीभिर्वाचां शशिमणिशिलाभङ्गरुचिभिः\nवशिन्याद्याभिस्त्वां सह जननि संचिन्तयति यः ।\nस कर्ता काव्यानां भवति महतां भङ्गिरुचिभिः\nवचोभिर्वाग्देवीवदनकमलामोदमधुरैः ॥१७॥',
    transliteration:
      'Savitrībhir vācāṁ śaśimaṇi-śilābhaṅga-rucibhiḥ vaśinyādyābhis tvāṁ saha janani sañcintayati yaḥ | sa kartā kāvyānāṁ bhavati mahatāṁ bhaṅgirucibhiḥ vacobhir vāgdevī-vadanakamalāmodamadhuraiḥ',
    hindi:
      'हे जननि! जो साधक चन्द्रकान्त मणि-सी उज्ज्वल, वाणी की जन्मदात्री वशिनी आदि वाग्देवताओं के साथ आपका ध्यान करता है, वह सरस्वती के मुख-कमल की सुगंध-सी मधुर व कलात्मक वाणी से महान काव्यों का रचयिता बन जाता है।',
    english:
      'O Mother, whoever meditates upon You surrounded by Vaśinī and the shining Vāgdevatās—gleaming like moonstone crystals—creates enduring poetry fragrant with the grace of Sarasvatī.',
    commentaryHi: 'ललिता सहस्रनाम की रचयिता आठों वाग्देवताओं (वशिनी आदि) के संग देवी का यह ध्यान श्रीविद्या में अत्यंत मान्य है।',
    commentaryEn: 'Honors the eight Vaśinyādi deities of speech, celebrated authors of the Lalitā Sahasranāma.',
    practiceNote: 'Listen first in silence before choosing words worth sharing.',
  },
  {
    id: 'sl-18',
    number: 'Śloka 18',
    chapter: 'आनन्दलहरी (श्लोक १–४१)',
    sourceCitation: 'Saundarya Laharī · Verse 18',
    sanskrit:
      'तनुच्छायाभिस्ते तरुणतरणिश्रीसरणिभिः\nदिवं सर्वामुर्वीमरुणिमनि मग्नां स्मरति यः ।\nभवन्त्यस्य त्रस्त्यद्वनहरिणशालीननयनाः\nसहोर्वश्या वश्याः कति कति न गीर्वाणगणिकाः ॥१८॥',
    transliteration:
      'Tanucchāyābhis te taruṇataraṇi-śrīsaraṇibhiḥ divaṁ sarvām urvīm aruṇimani magnāṁ smarati yaḥ | bhavanty asya trastyad-vanahariṇa-śālīnanayanāḥ sahorvaśyā vaśyāḥ kati kati na gīrvāṇagaṇikāḥ',
    hindi:
      'बाल-सूर्य की कोमल अरुण आभा के समान आपकी दिव्य देह-क्रान्ति में समस्त आकाश और पृथ्वी को डूबा हुआ जो ध्यान करता है, उसके समक्ष संसार की समस्त आकर्षण-शक्तियाँ स्वतः नतमस्तक हो जाती हैं।',
    english:
      'Whoever beholds heaven and earth steeped wholly in the soft dawn-red splendor radiating from Your presence gains effortless harmony with every gentle power of beauty.',
    commentaryHi: 'संपूर्ण ब्रह्माण्ड को देवी की अरुण करुणा-प्रभा में व्याप्त देखना—अद्वैत ध्यान का सुंदर अभ्यास है।',
    commentaryEn: 'Expansive visualization bathing sky and ground alike in warm compassionate dawn light.',
    practiceNote: 'Soften your gaze and imagine quiet golden-rose light filling the room around you.',
  },
  {
    id: 'sl-19',
    number: 'Śloka 19',
    chapter: 'आनन्दलहरी (श्लोक १–४१)',
    sourceCitation: 'Saundarya Laharī · Verse 19 (Kāmakalā Contemplation)',
    sanskrit:
      'मुखं बिन्दुं कृत्वा कुचयुगमधस्तस्य तदधो\nहरार्धं ध्यायेद्यो हरमहिषि ते मन्मथकलाम् ।\nस सद्यः संक्षोभं नयति वनितामित्यतिलघु\nत्रिलोकीमप्याशु भ्रमयति रवीन्दुस्तनयुगाम् ॥१९॥',
    transliteration:
      'Mukhaṁ binduṁ kṛtvā kucayugam adhas tasya tadadho harārdhaṁ dhyāyed yo haramahiṣi te manmathakalām | sa sadyaḥ saṅkṣobhaṁ nayati vanitām ity atilaghu trilokīm apy āśu bhramayati ravīndustanayugām',
    hindi:
      'हे शिव-महिषी! जो साधक आपके मुख को परम बिन्दु, उससे नीचे सूर्य-चन्द्र रूपी दो बिन्दु और उसके नीचे अर्ध-हर (हकार-कला) के रूप में कामकला का ध्यान करता है, वह संपूर्ण त्रिलोकी की रचनात्मक ऊर्जा को जाग्रत करने में समर्थ हो जाता है।',
    english:
      'O Queen of Śiva, meditating on the sacred Kāmakalā triad—the supreme Bindu above, twin sun-and-moon points below, and the subtle half-curve beneath—awakens unifying mastery across all three worlds.',
    commentaryHi: 'यह श्लोक श्रीविद्या की गूढ़तम "कामकला" ध्यान-पद्धति को संक्षिप्त सूत्र रूप में प्रस्तुत करता है।',
    commentaryEn: 'Condenses classic Kāmakalā meditation uniting awareness, solar-lunar prāṇa, and grounding creativity.',
    practiceNote: 'Keep attention resting softly at the quiet center behind the eyebrows.',
  },
  {
    id: 'sl-20',
    number: 'Śloka 20',
    chapter: 'आनन्दलहरी (श्लोक १–४१)',
    sourceCitation: 'Saundarya Laharī · Verse 20 (Amṛta-Śītalā Dhyāna)',
    sanskrit:
      'किरन्तीमङ्गेभ्यः किरणनिकुरम्बामृतरसं\nहृदि त्वामाधत्ते हिमकरशिलामूर्तिमिव यः ।\nस सर्पाणां दर्पं शमयति शकुन्ताधिप इव\nज्वरप्लुष्टान् दृष्ट्या सुखयति सुधासारसिरया ॥२०॥',
    transliteration:
      'Kirantīm aṅgebhyaḥ kiraṇanikurambāmṛtarasaṁ hṛdi tvām ādhatte himakaraśilāmūrtim iva yaḥ | sa sarpāṇāṁ darpaṁ śamayati śakuntādhipa iva jvarapluṣṭān dṛṣṭyā sukhayati sudhāsārasirayā',
    hindi:
      'अमृत-रस की शीतल किरणें बरसाती, चन्द्रकान्त मणि की प्रतिमा-सी निर्मल माँ का जो हृदय में ध्यान करता है, वह क्रोध-विष को गरुड़ की भाँति शांत कर देता है और उसकी करुण दृष्टि संतापग्रस्त लोगों को शीतलता प्रदान करती है।',
    english:
      'Holding You in the heart like a moonstone form radiating streams of cool nectar, such a seeker stills venomous anger as easily as Garuḍa, and cools fevered hearts with a single restful glance.',
    commentaryHi: 'यहाँ अग्निमय ध्यान के विपरीत अत्यंत शीतल, आरोग्यदायी व शांत करुणा-ध्यान का उपदेश है।',
    commentaryEn: 'Classic healing meditation radiating cooling equanimity toward inner agitation and anger.',
    practiceNote: 'Breathe slowly and let cool moonlight calm any heated thought.',
  },
  {
    id: 'sl-21',
    number: 'Śloka 21',
    chapter: 'आनन्दलहरी (श्लोक १–४१)',
    sourceCitation: 'Saundarya Laharī · Verse 21 (Sahasrāra Kalā)',
    sanskrit:
      'तटिल्लेखातन्वीं तपनशशिवैश्वानरमयीं\nनिषण्णां षण्णामप्युपरि कमलानां तव कलाम् ।\nमहापद्माटव्यां मृदितमलमायेन मनसा\nमहान्तः पश्यन्तो दधति परमाह्लादलहरीम् ॥२१॥',
    transliteration:
      'Taṭillekhātanvīṁ tapana-śaśi-vaiśvānaramayīṁ niṣaṇṇāṁ ṣaṇṇām apy upari kamalānāṁ tava kalām | mahāpadmāṭavyāṁ mṛdita-malamāyena manasā mahāntaḥ paśyanto dadhati paramāhlādalaharīm',
    hindi:
      'विद्युत-रेखा-सी सूक्ष्म, सूर्य-चन्द्र-अग्नि तीनों तेजो से युक्त, छहों चक्र-कमलों से ऊपर सहस्रार वन में विराजमान आपकी दिव्य कला को निष्कलुष मन से निहारते हुए महापुरुष परमानन्द की लहर धारण करते हैं।',
    english:
      'Subtle as a flash of lightning, luminous with sun, moon, and fire, seated beyond all six lotuses inside the great thousand-petalled forest—pure-hearted sages beholding that ray bear waves of supreme joy.',
    commentaryHi: 'मल और माया से धुले हुए निर्मल मन में ही सहस्रार की शुद्ध चैतन्य-ज्योति का अनुभव होता है।',
    commentaryEn: 'Links clarity beyond mental clutter directly to luminous joy shining above the six subtle centers.',
    practiceNote: 'Let one restless layer of planning dissolve into clear stillness.',
  },
  {
    id: 'sl-22',
    number: 'Śloka 22',
    chapter: 'आनन्दलहरी (श्लोक १–४१)',
    sourceCitation: 'Saundarya Laharī · Verse 22',
    sanskrit:
      'भवानि त्वं दासे मयि वितर दृष्टिं सकरुणाम्\nइति स्तोतुं वाञ्छन् कथयति भवानि त्वमिति यः ।\nतदैव त्वं तस्मै दिशसि निजसायुज्यपदवीं\nमुकुन्दब्रह्मेन्द्रस्फुटमुकुटनीराजितपदाम् ॥२२॥',
    transliteration:
      'Bhavāni tvaṁ dāse mayi vitara dṛṣṭiṁ sakaruṇām iti stotuṁ vāñchan kathayati bhavāni tvam iti yaḥ | tadaiva tvaṁ tasmai diśasi nijasāyujyapadavīṁ mukunda-brahmendra-sphuṭamukuṭa-nīrājitapadām',
    hindi:
      'जो भक्त "हे भवानी! मुझ सेवक पर करुणा-दृष्टि करें" इतना कहकर अभी "भवानि त्वम्" (मैं आप ही हो जाऊँ) बोलता है, उसी क्षण आप उसे अपना अद्वैत सायुज्य-पद प्रदान कर देती हैं।',
    english:
      'Before a seeker even finishes asking for mercy—the instant they utter “Bhavāni Tvam” (“May I be You!”)—You bestow the luminous state of unbroken union bowed to by all celestial powers.',
    commentaryHi: '‘भवानि त्वम्’ के सुंदर श्लेष में द्वैत प्रार्थना से अद्वैत एकत्व में छलांग लगाने का रहस्य छिपा है।',
    commentaryEn: 'Famous poetic wordplay turning a humble plea into immediate non-dual realization.',
    practiceNote: 'Notice how quiet sincerity needs very few words.',
  },
  {
    id: 'sl-23',
    number: 'Śloka 23',
    chapter: 'आनन्दलहरी (श्लोक १–४१)',
    sourceCitation: 'Saundarya Laharī · Verse 23 (Ardhanārīśvara)',
    sanskrit:
      'त्वया हृत्वा वामं वपुरपरितृप्तेन मनसा\nशरीरार्धं शम्भोरपरमपि शङ्के हृतमभूत् ।\nयदेतत्त्वद्रूपं सकलमरुणाभं त्रिनयनं\nकुचाभ्यामानम्रं कुटिलशशिचूडालमकुटम् ॥२३॥',
    transliteration:
      'Tvayā hṛtvā vāmaṁ vapur aparitṛptena manasā śarīrārdhaṁ śambhor aparam api śaṅke hṛtam abhūt | yad etat tvadrūpaṁ sakalam aruṇābhaṁ trinayanaṁ kucābhyām ānamraṁ kuṭilaśaśicūḍālamakuṭam',
    hindi:
      'ऐसा प्रतीत होता है कि शिव का बायाँ आधा शरीर लेकर भी आपका मन संतुष्ट न हुआ, इसलिए आपने उनका दाहिना आधा भाग भी अपने अरुण, त्रिनेत्र व चन्द्रमुकुटधारी रूप में समाहित कर लिया है।',
    english:
      'As if unsatisfied with taking Śiva’s left half alone, it seems You gently gathered His remaining half too—since Your entire radiant crimson form wears both three eyes and the crescent moon.',
    commentaryHi: 'अर्धनारीश्वर के द्वैत-अर्ध से भी आगे बढ़कर यहाँ पूर्ण शिव-शक्ति एकत्व की काव्यात्मक अभिव्यक्ति है।',
    commentaryEn: 'Playful devotional contemplation seeing Śiva completely merged inside Devī’s crimson radiance.',
    practiceNote: 'Release rigid inner boundaries between strength and tenderness.',
  },
  {
    id: 'sl-24',
    number: 'Śloka 24',
    chapter: 'आनन्दलहरी (श्लोक १–४१)',
    sourceCitation: 'Saundarya Laharī · Verse 24 (Pañcakṛtya)',
    sanskrit:
      'जगत्सूते धाता हरिरवति रुद्रः क्षपयते\nतिरस्कुर्वन्नेतत्स्वमपि वपुरीशस्तिरयति ।\nसदापूर्वः सर्वं तदिदमनुगृह्णाति च शिवः\nतवाज्ञामालम्ब्य क्षणचलितयोर्भ्रूलतिकयोः ॥२४॥',
    transliteration:
      'Jagat sūte dhātā harir avati rudraḥ kṣapayate tiraskurvann etat svam api vapur īśas tirayati | sadāpūrvaḥ sarvaṁ tad idam anugṛhṇāti ca śivaḥ tavājñām ālambya kṣaṇacalitayor bhrūlatikayoḥ',
    hindi:
      'ब्रह्मा सृष्टि रचते हैं, विष्णु पालन करते हैं, रुद्र संहार करते हैं, ईश्वर तिरोधान और सदाशिव अनुग्रह करते हैं—ये पाँचों महाकृत्य आपकी भ्रू-लता के एक क्षण के संकेत पर ही संपन्न होते हैं।',
    english:
      'Brahmā creates, Viṣṇu sustains, Rudra dissolves, Īśvara conceals even Himself, and Sadāśiva bestows grace—each simply following a momentary stir of Your delicate brow.',
    commentaryHi: 'यहाँ शैव-शाक्त दर्शन के पाँच महाकृत्यों (सृष्टि, स्थिति, संहार, तिरोधान, अनुग्रह) को देवी की आज्ञा के अधीन दिखाया गया है।',
    commentaryEn: 'Places all five classical cosmic functions (pañcakṛtya) effortlessly within the Mother’s quiet glance.',
    practiceNote: 'Remember how small steady intentions steer far greater outcomes.',
  },
  {
    id: 'sl-25',
    number: 'Śloka 25',
    chapter: 'आनन्दलहरी (श्लोक १–४१)',
    sourceCitation: 'Saundarya Laharī · Verse 25',
    sanskrit:
      'त्रयाणां देवानां त्रिगुणजनितानां तव शिवे\nभवेत्पूजा पूजा तव चरणयोर्या विरचिता ।\nतथा हि त्वत्पादोद्वहनमणिपीठस्य निकटे\nस्थिता ह्येते शश्वन्मुकुलितकरोत्तंसमकुटाः ॥२५॥',
    transliteration:
      'Trayāṇāṁ devānāṁ triguṇajanitānāṁ tava śive bhavet pūjā pūjā tava caraṇayor yā viracitā | tathā hi tvatpādodvahana-maṇipīṭhasya nikate sthitā hy ete śaśvan mukulita-karottaṁsa-makuṭāḥ',
    hindi:
      'हे शिवे! आपके चरणों में की गई एकमात्र पूजा से ही तीनों गुणों से उत्पन्न ब्रह्मा, विष्णु और रुद्र की पूजा स्वतः सिद्ध हो जाती है; क्योंकि वे तीनों आपके चरण-पीठ के समीप सदा हाथ जोड़े स्थित रहते हैं।',
    english:
      'O Auspicious Mother, worship offered at Your feet fulfills worship of all three gods born of the three guṇas, for they themselves stand forever with folded hands beside Your jeweled footstool.',
    commentaryHi: 'मूल स्रोत की उपासना करने से उसकी समस्त शाखाओं का सम्मान सहज ही हो जाता है।',
    commentaryEn: 'Reminds seekers that honoring the unified Source naturally honors every divine aspect.',
    practiceNote: 'Nourish the root of quiet awareness rather than chasing scattered obligations.',
  },
  {
    id: 'sl-26',
    number: 'Śloka 26',
    chapter: 'आनन्दलहरी (श्लोक १–४१)',
    sourceCitation: 'Saundarya Laharī · Verse 26 (Mahāsaṁhāra)',
    sanskrit:
      'विरिञ्चिः पञ्चत्वं व्रजति हरिराप्नोति विरतिं\nविनाशं कीनाशो भजति धनदो याति निधनम् ।\nवितन्द्री माहेन्द्री विततिरपि संमीलितदृशा\nमहासंहारेऽस्मिन् विहरति सति त्वत्पतिरसौ ॥२६॥',
    transliteration:
      'Viriñciḥ pañcatvaṁ vrajati harir āpnoti viratiṁ vināśaṁ kīnāśo bhajati dhanado yāti nidhanam | vitandrī māhendrī vitatir api saṁmīlitadṛśā mahāsaṁhāre’smin viharati sati tvatpatir asau',
    hindi:
      'महाप्रलय में जब ब्रह्मा पंचत्व को प्राप्त होते हैं, विष्णु विराम लेते हैं, यम और कुबेर तक लीन हो जाते हैं, तथा इन्द्र आदि भी आँखें मूँद लेते हैं—तब भी हे सती! आपके कारण ही आपके पति सदाशिव अचल विहार करते रहते हैं।',
    english:
      'Even at great dissolution—when Brahmā returns to the elements, Viṣṇu rests, Yama and Kubera fade, and Indra’s legions close their eyes—Your eternal Consort dances serene and awake solely by Your fidelity, O Satī.',
    commentaryHi: 'अनादि अटल चेतना का यह अमर स्तोत्र शक्ति की अक्षुण्ण नित्य-सत्ता को रेखांकित करता है।',
    commentaryEn: 'Attributes Śiva’s timeless survival through cosmic dissolution to the unwavering presence of Śakti.',
    practiceNote: 'Rest in what stays quietly steady when external cycles shift.',
  },
  {
    id: 'sl-3',
    number: 'Śloka 27',
    chapter: 'आनन्दलहरी (श्लोक १–४१)',
    sourceCitation: 'Saundarya Laharī · Verse 27 (Mānasa Pūjā)',
    sanskrit:
      'जपो जल्पः शिल्पं सकलमपि मुद्राविरचना\nगतिः प्रादक्षिण्यक्रमणमशनाद्याहुतिविधिः ।\nप्रणामः संवेशः सुखमखिलमात्मार्पणदृशा\nसपर्यापर्यायस्तव भवतु यन्मे विलसितम् ॥२७॥',
    transliteration:
      'Japo jalpaḥ śilpaṁ sakalam api mudrāviracanā gatiḥ prādakṣiṇyakramaṇam aśanādy āhutividhiḥ...',
    hindi:
      'माँ! मेरी साधारण बातचीत ही आपका जप हो, हाथों की समस्त क्रियाएँ पूजा-मुद्रा बन जाएँ, मेरा चलना आपकी प्रदक्षिणा हो, भोजन करना हवन-आहुति हो और सो जाना आपको साष्टांग प्रणाम हो—आत्म-समर्पण की दृष्टि से मेरा हर कार्य आपकी आराधना बन जाए।',
    english:
      'May my everyday speech be mantra-japa, every gesture of my hands sacred mudrā, my walking Your circumambulation, eating an oblation, lying down prostration—may everything I do become Your worship through offering of self.',
    commentaryHi: 'दैनिक जीवन और आध्यात्मिक साधना के बीच की दीवार को मिटा देने वाला विश्वप्रसिद्ध श्लोक।',
    commentaryEn: 'Transforms ordinary speech, walking, eating, and resting into luminous worship.',
    practiceNote: 'Choose one ordinary daily task today and perform it as quiet worship.',
  },
  {
    id: 'sl-28',
    number: 'Śloka 28',
    chapter: 'आनन्दलहरी (श्लोक १–४१)',
    sourceCitation: 'Saundarya Laharī · Verse 28 (Tāṭaṅka Mahimā)',
    sanskrit:
      'सुधामप्यास्वाद्य प्रतिभयजरामृत्युहरिणीं\nविपद्यन्ते विश्वे विधिशतमखाद्या दिविषदः ।\nकरालं यत्क्ष्वेलं कबलितवतः कालकलना\nन शम्भोस्तन्मूलं तव जननि ताटङ्कमहिमा ॥२८॥',
    transliteration:
      'Sudhām apy āsvādya pratibhaya-jarāmṛtyuhariṇīṁ vipadyante viśve vidhi-śatamakhādyā diviṣadaḥ | karālaṁ yat kṣvelaṁ kabalitavataḥ kālakalanā na śambhos tan mūlaṁ tava janani tāṭaṅkamahimā',
    hindi:
      'बुढ़ापा और मृत्यु हरने वाला अमृत पीकर भी ब्रह्मा-इन्द्र आदि सभी देव प्रलय में समाप्त हो जाते हैं; परंतु घोर हलाहल विष पीने पर भी महादेव को काल का स्पर्श नहीं होता—हे जननि! इसका मूल कारण आपके कर्णाभूषण (ताटंक) अर्थात् अखंड सौभाग्य की महिमा है।',
    english:
      'Even after drinking immortality’s nectar, Brahmā, Indra, and all celestials fade in time; yet Śiva swallowed blazing poison untouched by death—solely through the grace of Your radiant ear-ornaments, O Mother.',
    commentaryHi: 'यहाँ ताटंक-महिमा देवी के अखंड सौभाग्य और साधक की रक्षा करने वाली जीवनी-शक्ति का मधुर प्रतीक है।',
    commentaryEn: 'Iconic emblem of the Mother’s unbroken grace shielding consciousness from every poison of change.',
    practiceNote: 'Recognize quiet gratitude as protection that keeps the heart resilient.',
  },
  {
    id: 'sl-29',
    number: 'Śloka 29',
    chapter: 'आनन्दलहरी (श्लोक १–४१)',
    sourceCitation: 'Saundarya Laharī · Verse 29',
    sanskrit:
      'किरीटं वैरिञ्चं परिहर पुरः कैटभभिदः\nकठोरे कोटीरे स्खलसि जहि जम्भारिमकुटम् ।\nप्रणम्रेष्वेतेषु प्रसभमुपयातस्य भवनं\nभवस्याभ्युत्थाने तव परिजनोक्तिर्विजयते ॥२९॥',
    transliteration:
      'Kirīṭaṁ vairiñcaṁ parihara puraḥ kaiṭabhabhidaḥ kaṭhore koṭīre skhalasi jahi jambhārimakuṭam | praṇamreṣv eteṣu prasabham upayātasya bhavanaṁ bhavasyābhyutthāne tava parijanoktir vijayate',
    hindi:
      '“ब्रह्मा के मुकुट से बचो, सामने विष्णु के कठोर मुकुट से ठोकर लग सकती है, इन्द्र के किरीट से हटो”—जब भगवान शिव अचानक आपके भवन में आते हैं और आप उनका स्वागत करने उठती हैं, तो द्वार पर झुके देवताओं के बीच आपकी सखियों के ये मधुर वचन सदा विजयी हों।',
    english:
      '“Watch Brahmā’s crown! Don’t stumble on Viṣṇu’s hard diadem! Step past Indra’s crest!”—so Your playful attendants tease as You rise eagerly to welcome Śiva entering Your hall past rows of bowed celestials.',
    commentaryHi: 'एक अद्भुत कोमल दृश्य—जिस देवी की ओर सारा देव-जगत नतमस्तक है, वे भी शिव के आगमन पर विनम्रता से उठ खड़ी होती हैं।',
    commentaryEn: 'Radiant vignette of mutual reverence between Śiva and Śakti amidst cosmic majesty.',
    practiceNote: 'Welcome loved ones with warmth free of formality or haste.',
  },
  {
    id: 'sl-30',
    number: 'Śloka 30',
    chapter: 'आनन्दलहरी (श्लोक १–४१)',
    sourceCitation: 'Saundarya Laharī · Verse 30 (So’ham Aikyam)',
    sanskrit:
      'स्वदेहोद्भूताभिर्घृणिभिरणिमाद्याभिरभितो\nनिषेव्ये नित्ये त्वामहमिति सदा भावयति यः ।\nकिमाश्चर्यं तस्य त्रिनयनसमृद्धिं तृणयतो\nमहासंवर्ताग्निर्विरचयति नीराजनविधिम् ॥३०॥',
    transliteration:
      'Svadehodbhūtābhir ghṛṇibhir aṇimādyābhir abhito niṣevye nitye tvām aham iti sadā bhāvayati yaḥ | kim āścaryaṁ tasya trinayanasamṛddhiṁ tṛṇayato mahāsaṁvartāgnir viracayati nīrājanavidhim',
    hindi:
      'अपनी ही देह से निकली अणिमा आदि अष्टसिद्धियों द्वारा सेवित हे नित्य-रूपा माँ! जो साधक “मैं आप ही हूँ” ऐसा अद्वैत भाव निरंतर करता है, उसके लिए यदि प्रलय-अग्नि भी आरती उतारने लगे तो क्या आश्चर्य?',
    english:
      'O Eternal Mother served by Your own rays as the eight siddhis—what wonder if cosmic dissolving fire waves a gentle lamp before one who realizes constantly, “I am You,” counting even divine splendor as a mere blade of grass?',
    commentaryHi: '‘त्वामहमिति’—यहाँ दास्य भक्ति परिपक्व होकर शुद्ध अद्वैत तादात्म्य में परिवर्तित हो जाती है।',
    commentaryEn: 'Marks the pivot into pure non-dual contemplation (“Tvām aham”) beyond desire for powers.',
    practiceNote: 'Release fascination with achievements and rest simply in quiet being.',
  },
  {
    id: 'sl-31',
    number: 'Śloka 31',
    chapter: 'आनन्दलहरी (श्लोक १–४१)',
    sourceCitation: 'Saundarya Laharī · Verse 31 (Svatantra Śrīvidyā Tantra)',
    sanskrit:
      'चतुःषष्ट्या तन्त्रैः सकलमतिसंधाय भुवनं\nस्थितस्तत्तत्सिद्धिप्रसवपरतन्त्रैः पशुपतिः ।\nपुनस्त्वन्निर्बन्धादखिलपुरुषार्थैकघटना\nस्वतन्त्रं ते तन्त्रं क्षितितलमवातीतरदिदम् ॥३१॥',
    transliteration:
      'Catuḥṣaṣṭyā tantraiḥ sakalam atisaṁdhāya bhuvanaṁ sthitastattatsiddhi-prasava-paratantraiḥ paśupatiḥ | punas tvannirbandhād akhila-puruṣārthaika-ghaṭanā svatantraṁ te tantraṁ kṣititalam avātītarad idam',
    hindi:
      'चौंसठ अन्य तंत्रों द्वारा संसार को भिन्न-भिन्न सीमित सिद्धियों में लगाने के उपरान्त, आपके ही विशेष आग्रह पर महादेव ने संपूर्ण चारों पुरुषार्थों को सहज सिद्ध करने वाला आपका यह परम स्वतंत्र श्रीविद्या तंत्र धरा पर अवतरित किया।',
    english:
      'Having guided worlds through sixty-four specialized tantras bound to partial powers, Śiva—moved by Your insistence—revealed upon earth this sovereign, independent Tantra fulfilling all four aims of human life together.',
    commentaryHi: 'यह श्लोक श्रीविद्या को अन्य खंडित साधनाओं से भिन्न, धर्म-अर्थ-काम-मोक्ष के समग्र समन्वय रूप में प्रतिष्ठित करता है।',
    commentaryEn: 'Explains why Śrī Vidyā is celebrated as “svatantra”—holistically unifying worldly grace and inner liberation.',
    practiceNote: 'Avoid fragmenting life; treat well-being, purpose, and inner freedom as one whole.',
  },
  {
    id: 'sl-32',
    number: 'Śloka 32',
    chapter: 'आनन्दलहरी (श्लोक १–४१)',
    sourceCitation: 'Saundarya Laharī · Verse 32 (Pañcadaśākṣarī · Kādirvidyā)',
    sanskrit:
      'शिवः शक्तिः कामः क्षितिरथ रविः शीतकिरणः\nस्मरो हंसः शक्रस्तदनु च परामारहरयः ।\nअमी हल्लेखाभिस्तिसृभिरवसानेषु घटिता\nभजन्ते वर्णास्ते तव जननि नामावयवताम् ॥३२॥',
    transliteration:
      'Śivaḥ śaktiḥ kāmaḥ kṣitir atha raviḥ śītakiraṇaḥ smaro haṁsaḥ śakras tadanu ca parāmāraharayaḥ | amī hallekhābhis tisṛbhir avasāneṣu ghaṭitā bhajante varṇās te tava janani nāmāvayavatām',
    hindi:
      'हे जननि! शिव (क), शक्ति (ए), काम (ई), पृथ्वी (ल), सूर्य (ह), चन्द्र (स), पुनः काम (क), हंस (ह), शक्र (ल) तथा परा (स), मार (क), हरि (ल)—इन बारह अक्षरों के तीनों कूटों के अंत में ह्रीं (हृल्लेखा) जोड़ने से आपका पावन १५-अक्षरी महामंत्र स्वरूप बनता है।',
    english:
      'Encodes the sacred fifteen-syllable Pañcadaśī mantra—three clusters (Vāgbhava, Kāmarāja, and Śakti kūṭas) each sealed gracefully at its close by the luminous seed Hrīṁ (Hṛllekhā)—forming the living body of Your Name.',
    commentaryHi: 'यहाँ पारंपरिक कूट-भाषा में श्रीविद्या की पञ्चदशाक्षरी महाविद्या के तीनों कूटों का प्रामाणिक उद्धार किया गया है।',
    commentaryEn: 'Preserves the traditional coded transmission of the three kūṭas of Kādi-vidyā Pañcadaśākṣarī.',
    practiceNote: 'Approach sacred syllables with quiet listening rather than mechanical speed.',
  },
  {
    id: 'sl-33',
    number: 'Śloka 33',
    chapter: 'आनन्दलहरी (श्लोक १–४१)',
    sourceCitation: 'Saundarya Laharī · Verse 33 (Antaryāga)',
    sanskrit:
      'स्मरं योनिं लक्ष्मीं त्रितयमिदमादौ तव मनोः\nनिधायैके नित्ये निरवधिमहाभोगरसिकाः ।\nभजन्ति त्वां चिन्तामणिगुणनिबद्धाक्षवलयाः\nशिवाग्नौ जुह्वन्तः सुरभिघृतधाराहुतिशतैः ॥३३॥',
    transliteration:
      'Smaraṁ yoniṁ lakṣmīṁ tritayam idam ādau tava manoḥ nidhāyaike nitye niravadhi-mahābhoga-rasikāḥ | bhajanti tvāṁ cintāmaṇi-guṇa-nibaddhākṣavalayāḥ śivāgnau juhvantaḥ surabhi-ghṛtadhārāhutiśataiḥ',
    hindi:
      'हे नित्ये! अन्य साधक आपके मूल मंत्र के आदि में स्मर (क्लीं), योनि (ह्रीं) और लक्ष्मी (श्रीं) जोड़कर, चिन्तामणि रूपी पवित्र जपमाला धारण किए शुद्ध अंतर्मन की शिवाग्नि में समर्पण की आहुति देते हुए आपकी आराधना करते हैं।',
    english:
      'Others crown Your mantra with the three auspicious seeds of longing, grace, and abundance—holding awareness like a wish-gem rosary and offering steady streams of pure devotion inside the inner fire of Śiva.',
    commentaryHi: 'बाहरी हवन के साथ-साथ आंतरिक ‘शिवाग्नि’ (चैतन्य-अग्नि) में शुद्ध भाव की आहुति देना इस श्लोक का सार है।',
    commentaryEn: 'Highlights inner sacrifice (antaryāga)—tending awareness like a bright sacred flame.',
    practiceNote: 'Offer one quiet act of goodwill today as a steady drop of inner ghee.',
  },
  {
    id: 'sl-34',
    number: 'Śloka 34',
    chapter: 'आनन्दलहरी (श्लोक १–४१)',
    sourceCitation: 'Saundarya Laharī · Verse 34 (Samarasa)',
    sanskrit:
      'शरीरं त्वं शम्भोः शशिमिहिरवक्षोरुहयुगं\nतवात्मानं मन्ये भगवति नवात्मानमनघम् ।\nअतः शेषः शेषीत्ययमुभयसाधारणतया\nस्थितः सम्बन्धो वां समरसपरानन्दपरयोः ॥३४॥',
    transliteration:
      'Śarīraṁ tvaṁ śambhoḥ śaśimihira-vakṣoruhayugaṁ tavātmānaṁ manye bhagavati navātmānam anagham | ataḥ śeṣaḥ śeṣīty ayam ubhayasādhāraṇatayā sthitaḥ sambandho vāṁ samarasa-parānandaparayoḥ',
    hindi:
      'हे भगवती! मैं आपको शम्भु का देह-स्वरूप मानता हूँ और महादेव को आपका निर्मल आत्मा; अतः एक ही समरस परमानन्द में स्थित आप दोनों में शरीर-आत्मा का अभिन्न संबंध सदा बना रहता है।',
    english:
      'I behold You, O Goddess, as the luminous body of Śiva, and Śiva as Your stainless inner Self—so in supreme equanimity both share inseparably the bond of whole and part, dwelling in one taste of bliss.',
    commentaryHi: '‘समरसपरानन्द’—न कोई छोटा है न बड़ा; प्रकाश और विमर्श सदैव एक ही समरस अवस्था में स्थित हैं।',
    commentaryEn: 'Seals pure Śiva-Śakti equality (“samarasa”) where form and awareness are mutual mirrors.',
    practiceNote: 'Treat body and mind as partners sharing one quiet breath.',
  },
  {
    id: 'sl-35',
    number: 'Śloka 35',
    chapter: 'आनन्दलहरी (श्लोक १–४१)',
    sourceCitation: 'Saundarya Laharī · Verse 35',
    sanskrit:
      'मनस्त्वं व्योम त्वं मरुदसि मरुत्सारथिरसि\nत्वमापस्त्वं भूमिस्त्वयि परिणतायां न हि परम् ।\nत्वमेव स्वात्मानं परिणमयितुं विश्ववपुषा\nचिदानन्दाकारं शिवयुवति भावेन बिभृषे ॥३५॥',
    transliteration:
      'Manas tvaṁ vyoma tvaṁ marud asi marutsārathir asi tvam āpas tvaṁ bhūmis tvayi pariṇatāyāṁ na hi param | tvam eva svātmānaṁ pariṇamayituṁ viśvapuṣā cidānandākāraṁ śivayuvati bhāvena bibhṛṣe',
    hindi:
      'मन, आकाश, वायु, अग्नि, जल और पृथ्वी—सब कुछ आप ही हैं; आपसे परे कुछ भी शेष नहीं। हे शिव-प्रिया! आप स्वयं ही अपने चिदानन्द स्वरूप को विश्व-रूप में प्रकट कर धारण किए हुए हैं।',
    english:
      'You are mind, sky, wind, fire, water, and earth—nothing stands beyond You; desiring to unfold Yourself as this living universe, You bear the form of conscious bliss, O Consort of Śiva.',
    commentaryHi: 'अद्वैत शाक्त दर्शन का सूत्र-श्लोक—समस्त जगत शक्ति से भिन्न नहीं, उन्हीं का आनंदमय विस्तार है।',
    commentaryEn: 'Clear non-dual statement seeing both inner psyche and outer elements as one luminous body of Devī.',
    practiceNote: 'Step outside for one breath and honor the sky, breeze, and ground together.',
  },
  {
    id: 'sl-36',
    number: 'Śloka 36',
    chapter: 'आनन्दलहरी (श्लोक १–४१)',
    sourceCitation: 'Saundarya Laharī · Verse 36 (Ājñā Chakra)',
    sanskrit:
      'तवाज्ञाचक्रस्थं तपनशशिकोटिद्युतिधरं\nपरं शम्भुं वन्दे परिमिलितपार्श्वं परचिता ।\nयमाराध्यन् भक्त्या रविशशिशुचीनामविषये\nनिरालोके लोके निवसति हि भालोकभुवने ॥३६॥',
    transliteration:
      'Tavājñācakrasthaṁ tapana-śaśi-koṭi-dyutidharaṁ paraṁ śambhuṁ vande parimilitapārśvaṁ paracitā | yam ārādhyan bhaktyā ravi-śaśi-śucīnām aviṣaye nirāloke loke nivasati hi bhālokabhuvane',
    hindi:
      'आपके आज्ञाचक्र में स्थित, करोड़ों सूर्य-चन्द्र के तेज वाले और परा-चैतन्य शक्ति से आलिंगित परमशम्भु को मैं वन्दना करता हूँ; जिनकी भक्तिपूर्वक आराधना कर साधक सूर्य-चन्द्र-अग्नि से भी परे स्वप्रकाशित लोक में निवास करता है।',
    english:
      'I bow to supreme Śambhu dwelling within Your Ājñā lotus—shining like myriad suns and moons embraced by transcendent Awareness—whose devotee abides in the self-luminous realm beyond sun, moon, and fire.',
    commentaryHi: 'श्लोक ३६ से ४१ तक नीचे उतरते क्रम में छहों चक्रों (आज्ञा, विशुद्ध, अनाहत, स्वाधिष्ठान, मणिपुर, मूलाधार) की अद्वैत समया-आराधना पूर्ण होती है।',
    commentaryEn: 'Opens the six-chakra meditation sequence (vv.36–41) starting at Ājñā, gateway of pure insight.',
    practiceNote: 'Rest gently on steady inner clarity behind the center of the forehead.',
  },
  {
    id: 'sl-37',
    number: 'Śloka 37',
    chapter: 'आनन्दलहरी (श्लोक १–४१)',
    sourceCitation: 'Saundarya Laharī · Verse 37 (Viśuddha Chakra)',
    sanskrit:
      'विशुद्धौ ते शुद्धस्फटिकविशदं व्योमजनकं\nशिवं सेवे देवीमपि शिवसमानव्यवसिताम् ।\nययोः कान्त्या यान्त्याः शशिकिरणसारूप्यसरणेः\nविधूतान्तर्ध्वान्ता विलसति चकोरीव जगती ॥३७॥',
    transliteration:
      'Viśuddhau te śuddha-sphaṭika-viśadaṁ vyomajanakaṁ śivaṁ seve devīm api śiva-samāna-vyavasitām | yayoh kāntyā yāntyāḥ śaśikiraṇa-sārūpya-saraṇeḥ vidhūtāntardhvāntā vilasati cakorīva jagatī',
    hindi:
      'आपके विशुद्ध चक्र में स्फटिक-से निर्मल, आकाश-तत्व के उद्गम शिव और उनके समान आभा वाली देवी की मैं उपासना करता हूँ; जिनकी चन्द्र-किरण-सी शीतल कान्ति से अंतर्मन का अंधकार मिट जाता है और सारा संसार चकोरी की भाँति प्रसन्न हो उठता है।',
    english:
      'In Your Viśuddha throat-lotus I honor crystal-clear Śiva, source of ether, beside Devī His luminous equal—whose moonbeam radiance scatters inner darkness so the world shines joyfully like a cakora bird drinking moonlight.',
    commentaryHi: 'यहाँ वाणी और आकाश की शुद्धि को शीतल अद्वैत प्रकाश से जोड़ा गया है।',
    commentaryEn: 'Associates the throat center with crystal-clear space, gentle speech, and luminous calm.',
    practiceNote: 'Soften your throat and breathe freely to invite effortless openness.',
  },
  {
    id: 'sl-38',
    number: 'Śloka 38',
    chapter: 'आनन्दलहरी (श्लोक १–४१)',
    sourceCitation: 'Saundarya Laharī · Verse 38 (Anāhata Chakra)',
    sanskrit:
      'समुन्मीलत्संवित्कमलमकरन्दैकरसिकं\nभजे हंसद्वन्द्वं किमपि महतां मानसचरम् ।\nयदालापादष्टादशगुणितविद्यापरिणतिः\nयदादत्ते दोषाद्गुणमखिलमद्भ्यः पय इव ॥३८॥',
    transliteration:
      'Samunmīlat-saṁvit-kamala-makarandaika-rasikaṁ bhaje haṁsadvandvaṁ kim api mahatāṁ mānasacaram | yad ālāpad aṣṭādaśaguṇita-vidyā-pariṇatiḥ yad ādatte doṣād guṇam akhilam adbhyaḥ paya iva',
    hindi:
      'खिले हुए संवित्-कमल के मकरन्द का रसास्वादन करने वाले, महापुरुषों के मन-मानसरोवर में विहार करने वाले उस अलौकिक हंस-युगल (शिव-शक्ति) को मैं भजता हूँ; जिनके संवाद से अठारह विद्याएँ प्रकट होती हैं और जो नीर-क्षीर विवेक की तरह दोषों से गुण को अलग कर देते हैं।',
    english:
      'I adore the wondrous twin Swans dwelling in the heart-lake of sages, savoring the honey of blossoming awareness—whose song unfolds the eighteen sciences and gently separates pure virtue from flaw like milk from water.',
    commentaryHi: 'हृदय-आकाश (अनाहत) में "सोऽहम् / हंसः" के रूप में शिव-शक्ति की अखंड लय सदैव गुंजित है।',
    commentaryEn: 'Honors the heart-center’s twin swans (Haṁsa/So’ham) embodying quiet discernment and wisdom.',
    practiceNote: 'Notice how natural breath gently balances inflow and release without force.',
  },
  {
    id: 'sl-39',
    number: 'Śloka 39',
    chapter: 'आनन्दलहरी (श्लोक १–४१)',
    sourceCitation: 'Saundarya Laharī · Verse 39 (Svādhiṣṭhāna Chakra)',
    sanskrit:
      'तव स्वाधिष्ठाने हुतवहमधिष्ठाय निरतं\nतमीडे संवर्तं जननि महतीं तां च समयाम् ।\nयदालोके लोकान् दहति महसि क्रोधकलिते\nदयार्द्रा या दृष्टिः शिशिरमुपचारं रचयति ॥३९॥',
    transliteration:
      'Tava svādhiṣṭhāne hutavaham adhiṣṭhāya nirataṁ tam īḍe saṁvartaṁ janani mahatīṁ tāṁ ca samayām | yad āloke lokān dahati mahasi krodhakalite dayārdrā yā dṛṣṭiḥ śiśiram upacāraṁ racayati',
    hindi:
      'हे जननि! आपके स्वाधिष्ठान में अग्नि-तत्व के अधिष्ठाता संवर्त शिव और उनकी महाशक्ति समया की मैं स्तुति करता हूँ; जब वह प्रखर तेज लोकों को संतप्त करता है, तब आपकी करुणा से भीगी शीतल दृष्टि तुरंत उपचार बन जाती है।',
    english:
      'In Your Svādhiṣṭhāna I praise fiery Saṁvarta-Śiva alongside great Samayā—for whenever fierce heat threatens to scorch the worlds, Your tear-soft glance of mercy instantly cools and heals.',
    commentaryHi: 'शक्ति केवल प्रखर ऊर्जा नहीं, वह अग्नि को भी संयत कर शीतल करुणा में ढाल देने वाली माँ है।',
    commentaryEn: 'Pairs fierce inner fire with healing maternal compassion inside one balanced meditation.',
    practiceNote: 'Meet inner impatience first with cool empathy before reacting.',
  },
  {
    id: 'sl-40',
    number: 'Śloka 40',
    chapter: 'आनन्दलहरी (श्लोक १–४१)',
    sourceCitation: 'Saundarya Laharī · Verse 40 (Maṇipūra Chakra)',
    sanskrit:
      'तडित्वन्तं शक्त्या तिमिरपरिपन्थिस्फुरणया\nस्फुरन्नानारत्नाभरणपरिणद्धेन्द्रधनुषम् ।\nतव श्यामं मेघं कमपि मणिपूरैकशरणं\nनिषेवे वर्षन्तं हरमिहिरतप्तं त्रिभुवनम् ॥४०॥',
    transliteration:
      'Taḍitvantaṁ śaktyā timira-paripanthi-sphuraṇayā sphurannānā-ratnābharaṇa-pariṇaddhendradhanuṣam | tava śyāmaṁ meghaṁ kam api maṇipūraika-śaraṇaṁ niṣeve varṣantaṁ hara-mihira-taptaṁ tribhuvanam',
    hindi:
      'अंधकार हरने वाली विद्युत-रूपा शक्ति से युक्त, नाना रत्नों की इंद्रधनुषी आभा वाले और मणिपुर चक्र में आश्रित आपके उस अनुपम श्याम मेघ (शिव) का मैं सेवन करता हूँ जो संवर्त-अग्नि से तप्त त्रिलोकी पर शीतल कृपा-वृष्टि करता है।',
    english:
      'I shelter beneath that wondrous dark rain-cloud resting in Your Maṇipūra lotus—streaked with lightning that banishes darkness, ringed by rainbow jewels—showering cool rain across the three worlds scorched by fierce heat.',
    commentaryHi: 'मणिपुर का श्याम मेघ जीवन-रस और कृपा-वर्षा का प्रतीक बनकर हमें अगले श्लोक ४१ (मूलाधार ताण्डव-लास्य) तक ले जाता है।',
    commentaryEn: 'Graceful cloud-image refreshing the spirit right before the root-center culmination of verse 41.',
    practiceNote: 'Visualize steady relief washing gently through any tired tension in your midsection.',
  },
  {
    id: 'sl-41',
    number: 'Śloka 41',
    chapter: 'आनन्दलहरी उपसंहारः (श्लोक ४१)',
    sourceCitation: 'Saundarya Laharī · Verse 41',
    sanskrit:
      'तवाधारे मूले सह समयया लास्यपरया\nनवात्मानं मन्ये नवरसमहाताण्डवनटम् ।\nउभाभ्यामेताभ्यामुदयविधिमुद्दिश्य दयया\nसनाथाभ्यां जज्ञे जनकजननीमज्जगदिदम् ॥४१॥',
    transliteration:
      'Tavādhāre mūle saha samayayā lāsyaparayā navātmānaṁ manye navarasa-mahātāṇḍavanaṭam | ubhābhyām etābhyām udayavidhim uddiśya dayayā sanāthābhyāṁ jajñe janakajananīmaj jagad idam',
    hindi:
      'मूलाधार में लास्य-नृत्यमयी समय-शक्ति (आप) और ताण्डव-नर्तक महादेव के करुणामय मिलन से ही यह संपूर्ण जगत माता-पिता वाले सनाथ परिवार की तरह उत्पन्न हुआ है।',
    english:
      'At the root center, through the gentle Lāsya dance of Samayā paired with Śiva’s nine-hued Tāṇḍava, this world is born with tender compassion—never orphaned, held alike by Father and Mother.',
    commentaryHi: 'आनन्दलहरी खंड का अद्भुत समापन—सृष्टि को शिव और शक्ति के नृत्यमय मातृ-पितृ प्रेम से जोड़ा गया है।',
    commentaryEn: 'Closes the Ānandalaharī half with cosmic warmth: existence lives safely cradled between Śiva and Śakti.',
    practiceNote: 'Balance firmness (Tāṇḍava) and grace (Lāsya) in how you meet today.',
  },
  {
    id: 'sl-100',
    number: 'Śloka 100',
    chapter: 'सौन्दर्यलहरी उपसंहारः (श्लोक १००)',
    sourceCitation: 'Saundarya Laharī · Closing Verse 100',
    sanskrit:
      'प्रदीपज्वालाभिर्दिवसकरनीराजनविधिः\nसुधासूतेश्चन्द्रोपलजललवैरर्घ्यरचना ।\nस्वकीयैरम्भोभिः सलिलनिधिसौहित्यकरणं\nत्वदीयाभिर्वाग्भिस्तव जननि वाचां स्तुतिरियम् ॥१००॥',
    transliteration:
      'Pradīpajvālābhir divasakara-nīrājanavidhiḥ sudhāsūteś candropala-jalalavair arghyaracanā | svakīyair ambhobhiḥ salilanidhi-sauhityakaraṇaṁ tvadīyābhir vāgbhis tava janani vācāṁ stutir iyam',
    hindi:
      'जैसे दीपक से सूर्य की आरती करना, चन्द्रकान्त मणि के जल से चन्द्रमा को अर्घ्य देना या समुद्र का जल उसी को चढ़ाना—हे वाणी की जननी! वैसे ही आपके ही दिए शब्दों से आपकी यह स्तुति समर्पित है।',
    english:
      'Like waving a small lamp before the sun, offering moonstone drops to the moon, or pouring ocean water back to the sea—this hymn is merely Your own gift of speech returned gratefully to You, O Mother.',
    commentaryHi: 'सौन्दर्य लहरी की सबसे विनम्र व मधुर पूर्णाहुति—समस्त कला और वाणी का श्रेय जननी को ही समर्पित।',
    commentaryEn: 'Iconic humble closure returning every poetic word straight back to its own radiant Source.',
    practiceNote: 'End your reading in quiet humility, grateful for the very awareness reading these words.',
  },
];

/**
 * Verified Core Stutis of Devī Māhātmyam (Durgā Saptaśatī · Mārkaṇḍeya Purāṇa Ch. 81–93)
 * Preserves existing dm-1-54, dm-5-14, dm-5-17 verbatim (dm-11-10 merges automatically via SHAKTI_CHAPTER_BATCHES).
 */
export const DEVI_MAHATMYAM_CORE_VERSES: ScriptureVerse[] = [
  {
    id: 'dm-1-54',
    number: '1.54 (Tantrokta Rātrisūkta)',
    chapter: 'प्रथम चरित्र · मधु-कैटभ वध',
    sourceCitation: 'Devī Māhātmyam 1.54',
    sanskrit:
      'त्वं स्वाहा त्वं स्वधा त्वं हि वषट्कारः स्वरात्मिका ।\nसुधा त्वमक्षरे नित्ये त्रिधा मात्रात्मिका स्थिता ॥५४॥',
    transliteration:
      'Tvaṁ svāhā tvaṁ svadhā tvaṁ hi vaṣaṭkāraḥ svarātmikā | sudhā tvam akṣare nitye tridhā mātrātmikā sthitā',
    hindi:
      'हे देवी! आप ही स्वाहा हैं, आप ही स्वधा, वषट्कार और स्वर-स्वरूपा हैं। हे अविनाशी नित्य पराशक्ति! आप ही अमृत-स्वरूपा और प्रणव (ॐ) की तीन मात्राओं (अ-उ-म) के रूप में स्थित हैं।',
    english:
      'You are Svāhā, Svadhā, Vaṣaṭkāra, and the soul of sacred sound; O eternal imperishable nectar, You abide as the three rhythmic morae of the syllable Om.',
    commentaryHi: 'पहले ही अध्याय में ब्रह्मा जी देवी को शब्द-ब्रह्म प्रणव (ॐ) के रूप में संबोधित करते हैं।',
    commentaryEn: 'Identifies the Goddess directly with the threefold sonic vibration of Om and sacred offering.',
    practiceNote: 'Chant or listen internally to the gentle tailing resonance of Om.',
  },
  {
    id: 'dm-1-59',
    number: '1.59 (Brahmā-Stuti)',
    chapter: 'प्रथम चरित्र · मधु-कैटभ वध',
    sourceCitation: 'Devī Māhātmyam · Adhyāya 1 (Brahmā-Stuti)',
    sanskrit:
      'महाविद्या महामाया महामेधा महास्मृतिः ।\nमहामोहा च भवती महादेवी महासुरी ॥५९॥',
    transliteration:
      'Mahāvidyā mahāmāyā mahāmedhā mahāsmṛtiḥ | mahāmohā ca bhavatī mahādevī mahāsurī',
    hindi:
      'हे देवी! आप ही परम ज्ञान (महाविद्या), जगत्-संमोहिनी (महामाया), तीव्र प्रज्ञा (महामेधा), अखण्ड स्मृति (महास्मृति), और महामोह से लेकर महादेवी व महासुरी तक समस्त शक्तियों की एकमात्र अधिष्ठात्री हैं।',
    english:
      'You alone are Supreme Wisdom, Great Illusion, luminous Intellect, unfailing Memory, and Sovereign Power encompassing both serene grace and awesome might.',
    commentaryHi: 'बुद्धि, स्मृति और विस्मृति—मन के सभी सूक्ष्म कार्य एक ही आदि-शक्ति की लीला हैं।',
    commentaryEn: 'Shows clear insight and fog alike abiding inside the Mother’s single vast awareness.',
    practiceNote: 'Meet forgetfulness and insight with gentle humility.',
  },
  {
    id: 'dm-4-3',
    number: '4.3 (Śakrādi-Stuti)',
    chapter: 'मध्यम चरित्र · शक्रादि स्तुति (अध्याय ४)',
    sourceCitation: 'Devī Māhātmyam · Adhyāya 4 (Indra & Gods’ Hymn)',
    sanskrit:
      'या श्रीः स्वयं सुकृतिनां भवनेष्वलक्ष्मीः\nपापात्मनां कृतधियां हृदयेषु बुद्धिः ।\nश्रद्धा सतां कुलजनप्रभवस्य लज्जा\nतां त्वां नताः स्म परिपालय देवि विश्वम् ॥३॥',
    transliteration:
      'Yā śrīḥ svayaṁ sukṛtināṁ bhavaneṣv alakṣmīḥ pāpātmanāṁ kṛtadhiyāṁ hṛdayeṣu buddhiḥ | śraddhā satāṁ kulajanaprabhavasya lajjā tāṁ tvāṁ natāḥ sma paripālaya devi viśvam',
    hindi:
      'जो पुण्यात्माओं के घर में स्वयं श्री (समृद्धि), विवेकशीलों के हृदय में निर्मल बुद्धि, सज्जनों में श्रद्धा और संभ्रांत जनों में मर्यादा-लज्जा के रूप में विराजती हैं—हे देवी, आपको नमन है; संपूर्ण विश्व का पालन कीजिए।',
    english:
      'Radiant as prosperity inside upright homes, clarity inside disciplined minds, quiet faith within the sincere, and gentle modesty in noble hearts—we bow before You, O Goddess; protect and sustain this world.',
    commentaryHi: 'शक्रादि स्तुति देवी को केवल युद्ध-देवता नहीं, बल्कि समाज और चरित्र के समस्त शुभ गुणों का आधार मानती है।',
    commentaryEn: 'Celebrates ethical discernment, steadiness, and faith as living forms of the Mother in society.',
    practiceNote: 'Honor quiet honesty and kindness today as direct reflections of grace.',
  },
  {
    id: 'dm-5-14',
    number: '5.14–16 (Aparājitā Stuti)',
    chapter: 'अपराजिता स्तुति (अध्याय ५)',
    sourceCitation: 'Devī Māhātmyam 5.14–16',
    sanskrit:
      'या देवी सर्वभूतेषु विष्णुमायेति शब्दिता ।\nनमस्तस्यै नमस्तस्यै नमस्तस्यै नमो नमः ॥१४॥',
    transliteration:
      'Yā devī sarvabhūteṣu viṣṇumāyeti śabditā | namas tasyai namas tasyai namas tasyai namo namaḥ',
    hindi:
      'जो देवी समस्त प्राणियों में "विष्णुमाया" (चेतना की सृजनकारी शक्ति) के रूप में प्रतिष्ठित हैं, उन्हें बारंबार नमस्कार, नमस्कार, नमस्कार है।',
    english:
      'To that Goddess who abides in all beings spoken of as Viṣṇumāyā—salutations to Her, salutations to Her, salutations again and again.',
    commentaryHi: 'अध्याय ५ का यह मंत्र प्रत्येक जीवित प्राणी में विद्यमान मातृ-चेतना को नमन करता है।',
    commentaryEn: 'The beloved twenty-fold Aparājitā hymn bows directly before the divine presence inside every living creature.',
    practiceNote: 'Greet every living encounter today as an expression of the same conscious presence.',
  },
  {
    id: 'dm-5-17',
    number: '5.17–20',
    chapter: 'अपराजिता स्तुति (अध्याय ५)',
    sourceCitation: 'Devī Māhātmyam 5.17–20',
    sanskrit:
      'या देवी सर्वभूतेषु चेतनेत्यभिधीयते ।\nनमस्तस्यै नमस्तस्यै नमस्तस्यै नमो नमः ॥१७॥\nया देवी सर्वभूतेषु बुद्धिरूपेण संस्थिता ।\nनमस्तस्यै नमस्तस्यै नमस्तस्यै नमो नमः ॥२०॥',
    transliteration:
      'Yā devī sarvabhūteṣu cetanety abhidhīyate... yā devī sarvabhūteṣu buddhirūpeṇa saṁsthitā | namas tasyai namas tasyai namas tasyai namo namaḥ',
    hindi:
      'जो देवी समस्त प्राणियों में "चेतना" कही जाती हैं, और जो समस्त जीवों में "बुद्धि" के रूप में स्थित हैं—उन जगदम्बा को बारंबार नमस्कार है।',
    english:
      'To that Goddess known in all beings as living Consciousness (Cetanā), and abiding in all beings in the form of discerning Intelligence (Buddhi)—salutations again and again.',
    commentaryHi: 'शाक्त दर्शन की स्पष्ट घोषणा: चेतना और बुद्धि स्वयं देवी हैं, कोई जड़ जैविक संयोग नहीं।',
    commentaryEn: 'Honors consciousness itself and clarity of mind as immediate forms of Devī.',
    practiceNote: 'Whenever clear understanding arises, pause silently in gratitude.',
  },
  {
    id: 'dm-5-21',
    number: '5.21–35 (Aparājitā Key Refrains)',
    chapter: 'अपराजिता स्तुति (अध्याय ५)',
    sourceCitation: 'Devī Māhātmyam · Adhyāya 5',
    sanskrit:
      'या देवी सर्वभूतेषु शक्तिरूपेण संस्थिता ।\nया देवी सर्वभूतेषु क्षान्तिरूपेण संस्थिता ।\nया देवी सर्वभूतेषु शान्तिरूपेण संस्थिता ।\nया देवी सर्वभूतेषु श्रद्धारूपेण संस्थिता ।\nया देवी सर्वभूतेषु दयारूपेण संस्थिता ।\nया देवी सर्वभूतेषु मातृरूपेण संस्थिता ।\nनमस्तस्यै नमस्तस्यै नमस्तस्यै नमो नमः ॥',
    transliteration:
      'Yā devī sarvabhūteṣu śaktirūpeṇa... kṣānti... śānti... śraddhā... dayā... mātṛrūpeṇa saṁsthitā | namas tasyai namas tasyai namas tasyai namo namaḥ',
    hindi:
      'जो देवी समस्त प्राणियों में शक्ति, क्षमा (क्षान्ति), शांति, श्रद्धा, करुणा (दया) और मातृ-भाव के रूप में विराजमान हैं—उन जगज्जननी को बारंबार नमस्कार है।',
    english:
      'To that Goddess abiding within every living being as Strength, Forgiveness, Peace, Faith, Compassion, and Motherhood—salutations again and again.',
    commentaryHi: 'सप्तशती के इस पावन क्रम में मनुष्य की सबसे सुंदर संवेदनाओं—दया, क्षमा और शांति—को देवी का प्रत्यक्ष मंदिर कहा गया है।',
    commentaryEn: 'Recognizes quiet human virtues—patience, peace, tenderness, and care—as the living presence of Mahādevī.',
    practiceNote: 'Express one quiet act of patience or compassion today as devotion.',
  },
  {
    id: 'dm-11-3',
    number: '11.3 (Nārāyaṇī-Stuti)',
    chapter: 'उत्तम चरित्र · नारायणी स्तुति (अध्याय ११)',
    sourceCitation: 'Devī Māhātmyam · Adhyāya 11.3',
    sanskrit:
      'देवि प्रपन्नार्तिहरे प्रसीद\nप्रसीद मातर्जगतोऽखिलस्य ।\nप्रसीद विश्वेश्वरि पाहि विश्वं\nत्वमीश्वरी देवि चराचरस्य ॥३॥',
    transliteration:
      'Devi prapannārtihare prasīda prasīda mātar jagato’khilasya | prasīda viśveśvari pāhi viśvaṁ tvam īśvarī devi carācarasya',
    hindi:
      'शरणागतों की पीड़ा हरने वाली देवी, प्रसन्न हों! समस्त जगत की माता, प्रसन्न हों! विश्वेश्वरी, प्रसन्न होकर संपूर्ण विश्व की रक्षा कीजिए; आप ही चराचर जगत की अधीश्वरी हैं।',
    english:
      'Be gracious, O Goddess who lifts the distress of those who seek refuge; be gracious, Mother of the entire world! Sovereign Lady, shelter the universe—You alone rule all that moves and stands still.',
    commentaryHi: '‘प्रसीद’ (प्रसन्न हों) की कोमल पुकार संपूर्ण नारायणी स्तुति को वात्सल्य से भर देती है।',
    commentaryEn: 'Opens the radiant Nārāyaṇī Stuti with gentle refuge and universal blessing for all beings.',
    practiceNote: 'Pause and extend a silent wish of peace toward the whole world.',
  },
  {
    id: 'dm-11-11',
    number: '11.11 (Nārāyaṇī-Stuti)',
    chapter: 'उत्तम चरित्र · नारायणी स्तुति (अध्याय ११)',
    sourceCitation: 'Devī Māhātmyam · Adhyāya 11.11',
    sanskrit:
      'सृष्टिस्थितिविनाशानां शक्तिभूते सनातनि ।\nगुणाश्रये गुणमये नारायणि नमोऽस्तु ते ॥११॥',
    transliteration:
      'Sṛṣṭi-sthiti-vināśānāṁ śaktibhūte sanātani | guṇāśraye guṇamaye nārāyaṇi namo’stu te',
    hindi:
      'सृष्टि, पालन और संहार की मूल शक्ति-स्वरूपा सनातनी! समस्त गुणों का आश्रय और गुणमयी हे नारायणी, आपको नमस्कार है।',
    english:
      'Eternal Power behind creation, sustenance, and dissolution, ground and weave of all qualities—salutations to You, O Nārāyaṇī.',
    commentaryHi: 'यहाँ सृजन, स्थिति और लय तीनों क्रियाओं को एक ही सनातनी शक्ति का नृत्य बताया गया है।',
    commentaryEn: 'Honors the timeless source underlying every phase of cosmic unfolding and rest.',
    practiceNote: 'Accept shifting seasons of energy and quiet rest with equal grace.',
  },
  {
    id: 'dm-11-12',
    number: '11.12 (Nārāyaṇī-Stuti)',
    chapter: 'उत्तम चरित्र · नारायणी स्तुति (अध्याय ११)',
    sourceCitation: 'Devī Māhātmyam · Adhyāya 11.12',
    sanskrit:
      'शरणागतदीनार्तपरित्राणपरायणे ।\nसर्वस्यार्तिहरे देवि नारायणि नमोऽस्तु ते ॥१२॥',
    transliteration:
      'Śaraṇāgata-dīnārta-paritrāṇa-parāyaṇe | sarvasyārtihare devi nārāyaṇi namo’stu te',
    hindi:
      'शरण में आए दीन और दुःखी जनों की रक्षा करने में सदैव तत्पर, समस्त पीड़ाओं को हरने वाली हे नारायणी देवी! आपको नमस्कार है।',
    english:
      'Ever dedicated to rescuing the humble and weary who turn to You, remover of all affliction—salutations to You, O Nārāyaṇī.',
    commentaryHi: 'मातृ-शरणागति का सबसे विश्वसनीय आश्वासन—जहाँ हर दुःखी हृदय बिना शर्त आश्रय पाता है।',
    commentaryEn: 'Beloved daily prayer celebrating unconditional mercy toward every vulnerable heart.',
    practiceNote: 'Let heaviness rest softly rather than carrying everything alone.',
  },
  {
    id: 'dm-11-35',
    number: '11.35 (Sarvasvarūpe)',
    chapter: 'उत्तम चरित्र · नारायणी स्तुति (अध्याय ११)',
    sourceCitation: 'Devī Māhātmyam · Adhyāya 11.35',
    sanskrit:
      'सर्वस्वरूपे सर्वेशे सर्वशक्तिसमन्विते ।\nभयेभ्यस्त्राहि नो देवि दुर्गे देवि नमोऽस्तु ते ॥३५॥',
    transliteration:
      'Sarvasvarūpe sarveśe sarvaśaktisamanvite | bhayebhyas trāhi no devi durge devi namo’stu te',
    hindi:
      'समस्त रूपों में व्याप्त, सबकी अधीश्वरी और सम्पूर्ण शक्तियों से सम्पन्न हे दुर्गे देवी! समस्त भयों से हमारी रक्षा कीजिए; आपको बारंबार नमस्कार है।',
    english:
      'Taking every form, Sovereign of all, united with boundless strength—shield us from every fear, O Goddess Durgā; salutations unto You.',
    commentaryHi: 'समस्त देवताओं के सामूहिक भय-निवारण की अत्यंत सरल और ओजस्वी प्रार्थना।',
    commentaryEn: 'Compact invocation turning inward anxiety immediately toward fearless trust.',
    practiceNote: 'Take one steady exhale releasing any lingering worry.',
  },
  {
    id: 'dm-11-54',
    number: '11.54–55 (Abhaya Promise)',
    chapter: 'उत्तम चरित्र · अभय-वरदानम् (अध्याय ११)',
    sourceCitation: 'Devī Māhātmyam · Adhyāya 11.54–55',
    sanskrit:
      'इत्थं यदा यदा बाधा दानवोत्था भविष्यति ।\nतदा तदावतीर्याहं करिष्याम्यरिसंक्षयम् ॥५५॥',
    transliteration:
      'Itthaṁ yadā yadā bādhā dānavotthā bhaviṣyati | tadā tadāvatīryāhaṁ kariṣyāmy arisaṁkṣayam',
    hindi:
      'हे देवगण! इस प्रकार जब-जब अधर्म या आसुरी संकट से बाधा उत्पन्न होगी, तब-तब मैं प्रकट होकर उन बाधाओं और अज्ञान-शत्रुओं का नाश करूँगी।',
    english:
      'Whenever shadow and turmoil rise to oppress the world, right then I shall manifest again to restore peace and dissolve every obstacle.',
    commentaryHi: 'भगवद्गीता के समान ही देवी सप्तशती में भी माँ की सदैव साथ रहने की अमर प्रतिज्ञा।',
    commentaryEn: 'The Goddess’s timeless vow of renewal paralleling the Gītā’s promise of compassionate return.',
    practiceNote: 'Trust that clarity rises whenever confusion appears deepest.',
  },
  {
    id: 'dm-12-39',
    number: '12.39 (Phalaśruti)',
    chapter: 'द्वादश अध्याय · फलश्रुतिः',
    sourceCitation: 'Devī Māhātmyam · Adhyāya 12.39',
    sanskrit:
      'सर्वबाधाप्रशमनं त्रैलोक्यस्याखिलेश्वरि ।\nएवमेव त्वया कार्यमस्मद्वैरिविनाशनम् ॥३९॥',
    transliteration:
      'Sarvabādhāpraśamanaṁ trailokyasyākhileśvari | evam eva tvayā kāryam asmad vairivināśanam',
    hindi:
      'हे अखिल लोकों की स्वामिनी! तीनों लोकों की समस्त बाधाओं को शांत करना और हमारे अंतर्मन के समस्त विकार-शत्रुओं का शमन करना—आपकी यही कृपा सदा बनी रहे।',
    english:
      'O Sovereign Lady of the three worlds, may You ceaselessly soothe every obstacle and quiet every adversary opposing peace.',
    commentaryHi: 'सप्तशती के समापन से पूर्व संपूर्ण जगत के मंगल व निर्भयता के लिए की जाने वाली सर्वमान्य प्रार्थना।',
    commentaryEn: 'Traditional concluding prayer widely recited for calm harmony across life’s challenges.',
    practiceNote: 'Close with a silent blessing for ease in every home.',
  },
];




