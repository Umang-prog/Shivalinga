import { type JyotirlingaEntry, type TattvaEntry } from '../types/shiva';

export const DWADASHA_JYOTIRLINGA_VERSE = `सौराष्ट्रे सोमनाथं च श्रीशैले मल्लिकार्जुनम् ।
उज्जयिन्यां महाकालमोङ्कारममलेश्वरम् ॥१॥
परल्यां वैद्यनाथं च डाकिन्यां भीमशङ्करम् ।
सेतुबन्धे तु रामेशं नागेशं दारुकावने ॥२॥
वाराणस्यां तु विश्वेशं त्र्यम्बकं गौतमीतटे ।
हिमालये तु केदारं घुश्मेशं च शिवालये ॥३॥`;

export const TWELVE_JYOTIRLINGAS: JyotirlingaEntry[] = [
  { id: 1, name: 'Somnātha', sanskrit: 'सोमनाथ', location: 'Prabhas Patan', state: 'Gujarat', essenceHi: 'चन्द्रदेव के तप से प्रकट प्रथम ज्योतिर्लिंग—पुनर्निर्माण और अमर श्रद्धा का प्रतीक।', essenceEn: 'First Jyotirlinga emerging to restore the waning Moon—emblem of renewal and grace.', mantra: 'ॐ श्री सोमनाथाय नमः' },
  { id: 2, name: 'Mallikārjuna', sanskrit: 'मल्लिकार्जुन', location: 'Srisailam', state: 'Andhra Pradesh', essenceHi: 'शिव और पार्वती (मल्लिका-अर्जुन) का संयुक्त निवास—शक्तिपीठ और ज्योतिर्लिंग का दुर्लभ संगम।', essenceEn: 'Rare confluence of Jyotirlinga and Shakti Peetha uniting Shiva and Parvati on Nallamala hill.', mantra: 'ॐ श्री मल्लिकार्जुनाय नमः' },
  { id: 3, name: 'Mahākāleśvara', sanskrit: 'महाकालेश्वर', location: 'Ujjain', state: 'Madhya Pradesh', essenceHi: 'एकमात्र दक्षिणमुखी ज्योतिर्लिंग—काल से परे भस्म आरती का पावन धाम।', essenceEn: 'Sole south-facing Jyotirlinga, sovereign over Time (Kāla) and sacred midnight Bhasma Aarti.', mantra: 'ॐ श्री महाकालेश्वराय नमः' },
  { id: 4, name: 'Oṁkāreśvara', sanskrit: 'ओङ्कारेश्वर', location: 'Mandhata Island, Narmada', state: 'Madhya Pradesh', essenceHi: 'नर्मदा नदी के बीच ॐ आकार के द्वीप पर स्थित स्वयंभू प्रणव ज्योतिर्लिंग।', essenceEn: 'Island sanctuary shaped naturally like the sacred syllable Om amidst the Narmada river.', mantra: 'ॐ श्री ओङ्कारेश्वराय नमः' },
  { id: 5, name: 'Kedāranātha', sanskrit: 'केदारनाथ', location: 'Garhwal Himalayas', state: 'Uttarakhand', essenceHi: 'हिमालय की उच्च बर्फीली चोटियों में स्थित वैराग्य और तप का सर्वोच्च शिखर।', essenceEn: 'High Himalayan sanctum standing amid glacial silence as the crown of ascetic stillness.', mantra: 'ॐ श्री केदारनाथाय नमः' },
  { id: 6, name: 'Bhīmaśaṅkara', sanskrit: 'भीमशङ्कर', location: 'Sahyadri Hills', state: 'Maharashtra', essenceHi: 'सह्याद्रि वनों के मध्य स्थित भीमा नदी का उद्गम और धर्म-रक्षक ज्योतिर्लिंग।', essenceEn: 'Forested Sahyadri shrine honoring fierce compassion protecting the sacred natural order.', mantra: 'ॐ श्री भीमशङ्कराय नमः' },
  { id: 7, name: 'Kāśī Viśvanātha', sanskrit: 'काशी विश्वनाथ', location: 'Varanasi', state: 'Uttar Pradesh', essenceHi: 'मोक्षदायिनी काशी में गंगा तट पर स्थित विश्व के स्वामी—अनादि ज्ञान की राजधानी।', essenceEn: 'Axis of eternal learning beside the Ganges, where Shiva whispers the Tāraka Mantra of liberation.', mantra: 'ॐ श्री विश्वनाथाय नमः' },
  { id: 8, name: 'Tryambakeśvara', sanskrit: 'त्र्यम्बकेश्वर', location: 'Nashik (Godavari Origin)', state: 'Maharashtra', essenceHi: 'ब्रह्मा, विष्णु और रुद्र—तीनों को समाहित करने वाला त्रिमूर्ति ज्योतिर्लिंग।', essenceEn: 'Unique three-faced sanctuary symbolizing Brahmā, Viṣṇu, and Rudra beside river Godāvarī.', mantra: 'ॐ श्री त्र्यम्बकेश्वराय नमः' },
  { id: 9, name: 'Vaidyanātha', sanskrit: 'वैद्यनाथ', location: 'Deoghar / Parli', state: 'Jharkhand', essenceHi: 'शारीरिक, मानसिक और आध्यात्मिक ताप हरने वाले आदि-वैद्य शिव का धाम।', essenceEn: 'Shrine of the Supreme Healer restoring wholeness across body, breath, and spirit.', mantra: 'ॐ श्री वैद्यनाथाय नमः' },
  { id: 10, name: 'Nāgeśvara', sanskrit: 'नागेश्वर', location: 'Darukavana', state: 'Gujarat', essenceHi: 'विष और भय से रक्षा करने वाले नागों के स्वामी का कल्याणकारी ज्योतिर्लिंग।', essenceEn: 'Refuge of fearless equanimity guarding seekers against inner poison and illusion.', mantra: 'ॐ श्री नागेश्वराय नमः' },
  { id: 11, name: 'Rāmeśvara', sanskrit: 'रामेश्वरम्', location: 'Rameswaram Island', state: 'Tamil Nadu', essenceHi: 'श्रीराम द्वारा सेतुबंध पर प्रतिष्ठित शिव-विष्णु अद्वैत एकता का महाधाम।', essenceEn: 'Consecrated by Śrī Rāma along the southern ocean—monument to unified devotion.', mantra: 'ॐ श्री रामेश्वराय नमः' },
  { id: 12, name: 'Ghṛṣṇeśvara', sanskrit: 'घृष्णेश्वर', location: 'Verul (Ellora)', state: 'Maharashtra', essenceHi: 'द्वादश ज्योतिर्लिंगों की पूर्णाहुति—निःस्वार्थ भक्ति से प्रकट पावन मंदिर।', essenceEn: 'Twelfth luminous shrine adjacent to Ellora caves, celebrating quiet unwavering devotion.', mantra: 'ॐ श्री घृष्णेश्वराय नमः' },
];

export const THIRTY_SIX_TATTVAS: TattvaEntry[] = [
  // Pure Tattvas (Śuddha) — 1 to 5
  { number: 1, sanskrit: 'शिव तत्व', name: 'Śiva', division: 'Śuddha (Pure)', meaningHi: 'शुद्ध प्रकाशात्मक परम चेतना', meaningEn: 'Pure unmanifest luminous awareness (Prakāśa)' },
  { number: 2, sanskrit: 'शक्ति तत्व', name: 'Śakti', division: 'Śuddha (Pure)', meaningHi: 'आत्म-विमर्श और आनंदमयी स्पंद शक्ति', meaningEn: 'Dynamic self-awareness & blissful creative power (Vimarśa)' },
  { number: 3, sanskrit: 'सदाशिव तत्व', name: 'Sadāśiva', division: 'Śuddha (Pure)', meaningHi: '"मैं यह हूँ" — इच्छा शक्ति की प्रधानता', meaningEn: 'Will (Icchā) uniting subject and emerging universe' },
  { number: 4, sanskrit: 'ईश्वर तत्व', name: 'Īśvara', division: 'Śuddha (Pure)', meaningHi: '"यह मैं हूँ" — ज्ञान शक्ति की प्रधानता', meaningEn: 'Knowledge (Jñāna) beholding the cosmos clearly as Self' },
  { number: 5, sanskrit: 'शुद्धविद्या', name: 'Śuddhavidyā', division: 'Śuddha (Pure)', meaningHi: 'भेद में अभेद का सम्यक बोध', meaningEn: 'Balanced perception of unity shining through diversity' },
  // Mixed Tattvas (Śuddha-Aśuddha) — 6 to 12
  { number: 6, sanskrit: 'माया', name: 'Māyā', division: 'Śuddha-Aśuddha (Mixed)', meaningHi: 'असीम को सीमित रूप में दिखाने की शक्ति', meaningEn: 'Power of apparent measurement and differentiation' },
  { number: 7, sanskrit: 'कला', name: 'Kalā', division: 'Śuddha-Aśuddha (Mixed)', meaningHi: 'सीमित कर्तृत्व (कार्य करने की क्षमता)', meaningEn: 'Limitation of infinite authorship into finite action' },
  { number: 8, sanskrit: 'विद्या', name: 'Vidyā', division: 'Śuddha-Aśuddha (Mixed)', meaningHi: 'सीमित ज्ञान शक्ति', meaningEn: 'Limitation of omniscience into finite knowing' },
  { number: 9, sanskrit: 'राग', name: 'Rāga', division: 'Śuddha-Aśuddha (Mixed)', meaningHi: 'सीमित इच्छा और आसक्ति', meaningEn: 'Limitation of fullness into longing and preference' },
  { number: 10, sanskrit: 'काल', name: 'Kāla', division: 'Śuddha-Aśuddha (Mixed)', meaningHi: 'समय, भूत-वर्तमान-भविष्य की प्रतीति', meaningEn: 'Limitation of eternity into sequence and time' },
  { number: 11, sanskrit: 'नियति', name: 'Niyati', division: 'Śuddha-Aśuddha (Mixed)', meaningHi: 'कारण-कार्य और स्थान की सीमा', meaningEn: 'Limitation of freedom into spatial order and causality' },
  { number: 12, sanskrit: 'पुरुष', name: 'Puruṣa', division: 'Śuddha-Aśuddha (Mixed)', meaningHi: 'संकुचित जीवात्मा (भोक्ता)', meaningEn: 'Shiva experiencing Himself as the individual experiencer' },
  // Manifest Tattvas (Aśuddha) — 13 to 36 (grouped cleanly)
  { number: 13, sanskrit: 'प्रकृति', name: 'Prakṛti', division: 'Aśuddha (Manifest)', meaningHi: 'सत्व, रजस, तमस की साम्यावस्था', meaningEn: 'Primal equilibrium of sattva, rajas, and tamas' },
  { number: 14, sanskrit: 'बुद्धि', name: 'Buddhi', division: 'Aśuddha (Manifest)', meaningHi: 'निश्चयात्मक विवेक और प्रज्ञा', meaningEn: 'Discerning intellect and reflective awareness' },
  { number: 15, sanskrit: 'अहंकार', name: 'Ahaṅkāra', division: 'Aśuddha (Manifest)', meaningHi: 'व्यक्तिगत "मैं" का अभिमान', meaningEn: 'Individualized sense of separate identity' },
  { number: 16, sanskrit: 'मनस्', name: 'Manas', division: 'Aśuddha (Manifest)', meaningHi: 'संकल्प-विकल्प और संवेदना समन्वय', meaningEn: 'Synthesizing sensory mind of thought and emotion' },
  { number: 17, sanskrit: 'पञ्च ज्ञानेन्द्रिय (१७–२१)', name: '5 Jñānendriyas', division: 'Aśuddha (Manifest)', meaningHi: 'श्रोत्र, त्वक्, चक्षु, रसना, घ्राण', meaningEn: 'Faculties of hearing, touch, sight, taste, and smell' },
  { number: 22, sanskrit: 'पञ्च कर्मेन्द्रिय (२२–२६)', name: '5 Karmendriyas', division: 'Aśuddha (Manifest)', meaningHi: 'वाक्, पाणि, पाद, पायु, उपस्थ', meaningEn: 'Faculties of speech, grasping, movement, release, creation' },
  { number: 27, sanskrit: 'पञ्च तन्मात्रा (२७–३१)', name: '5 Tanmātras', division: 'Aśuddha (Manifest)', meaningHi: 'शब्द, स्पर्श, रूप, रस, गन्ध', meaningEn: 'Subtle essences of sound, touch, form, taste, fragrance' },
  { number: 32, sanskrit: 'आकाश', name: 'Ākāśa', division: 'Aśuddha (Manifest)', meaningHi: 'अनंत अवकाश / शून्य तत्व', meaningEn: 'Ether / boundless space holding all vibration' },
  { number: 33, sanskrit: 'वायु', name: 'Vāyu', division: 'Aśuddha (Manifest)', meaningHi: 'प्राण और गतिशील पवन तत्व', meaningEn: 'Air / subtle motion and vital breath' },
  { number: 34, sanskrit: 'तेजस् (अग्नि)', name: 'Tejas (Agni)', division: 'Aśuddha (Manifest)', meaningHi: 'प्रकाश, ऊष्मा और रूपांतरण शक्ति', meaningEn: 'Fire / radiance, perception, and transformation' },
  { number: 35, sanskrit: 'आपः (जल)', name: 'Āpas (Water)', division: 'Aśuddha (Manifest)', meaningHi: 'रस, प्रवाह और संजोने की शक्ति', meaningEn: 'Water / fluidity, cohesion, and nourishment' },
  { number: 36, sanskrit: 'पृथ्वी', name: 'Pṛthvī', division: 'Aśuddha (Manifest)', meaningHi: 'स्थिरता, रूप और भौतिक आधार', meaningEn: 'Earth / tangible solidity grounding the cosmos' },
];
