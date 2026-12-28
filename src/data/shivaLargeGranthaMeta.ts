import { type Grantha, type ScriptureVerse } from '../types/shiva';

export type LargeShivaGranthaId =
  | 'atharvashiras-upanishad'
  | 'tiruvarutpayan'
  | 'unmai-vilakkam'
  | 'shri-rudram'
  | 'svetasvatara-upanishad'
  | 'pashupata-sutra'
  | 'goraksha-shatakam'
  | 'vijnana-bhairava'
  | 'ishvara-pratyabhijna'
  | 'hatha-yoga-pradipika'
  | 'kirana-agama'
  | 'sivajnana-siddhiyar'
  | 'sivaprakasam'
  | 'tevaram'
  | 'tiruvacagam';

export function verseSortKey(id: string): number {
  if (id === 'kau-5b') return 5.5;
  if (id === 'spr-payiram') return 0.5;
  if (id === 'sjs-kappu') return 1;
  if (id.startsWith('sjs-para-')) return parseInt(id.slice(9), 10) || 999999;
  if (id === 'sjs-1-1') return 1021;
  if (id === 'sjs-1-2') return 1021.1;
  if (id === 'sjs-1-3') return 1021.2;
  if (id === 'sjs-2-1') return 1090.5;
  if (id.startsWith('sjs-supa-')) return 1000 + (parseInt(id.slice(9), 10) || 999999);
  if (id === 'tev-1-1-3-can') return 1000103.5;
  if (id === 'tev-1-1-4-can') return 1000104.5;
  if (id === 'tvg-1-1') return 10001;
  if (id === 'tvg-1-18-25') return 10006;
  if (id === 'tvg-1-6-10') return 10011;
  if (id === 'tvg-ach-1') return 510000;
  if (id.endsWith('-mula')) {
    const base = verseSortKey(id.slice(0, -5));
    return base === 999999 ? 999999 : base - 0.5;
  }
  const parts = id.split('-').slice(1).map((p) => parseInt(p, 10));
  if (parts.length === 0 || parts.some((n) => Number.isNaN(n))) return 999999;
  if (id.startsWith('tev-') && parts.length === 3) {
    return parts[0] * 1000000 + parts[1] * 100 + parts[2];
  }
  if (id.startsWith('tvg-') && parts.length === 2) {
    return parts[0] * 10000 + parts[1];
  }
  if (id.startsWith('spka-') && parts.length === 1) return 1000 + parts[0];
  if (parts.length === 3) return parts[0] * 100000 + parts[1] * 1000 + parts[2];
  return parts.length === 2 ? parts[0] * 1000 + parts[1] : parts[0];
}

export function assembleLargeGrantha(
  meta: Omit<Grantha, 'verses'>,
  verses: ScriptureVerse[]
): Grantha {
  return {
    ...meta,
    verses: [...verses].sort((a, b) => verseSortKey(a.id) - verseSortKey(b.id)),
  };
}

export const LARGE_SHIVA_GRANTHA_META: Record<LargeShivaGranthaId, Omit<Grantha, 'verses'>> = {
  "svetasvatara-upanishad": {
    "id": "svetasvatara-upanishad",
    "title": "Śvetāśvatara Upaniṣad",
    "sanskritTitle": "श्वेताश्वतर उपनिषद्",
    "hindiTitle": "श्वेताश्वतर उपनिषद् (कृष्ण यजुर्वेद)",
    "category": "Upanishad",
    "tradition": "Vedānta & Primal Shaivism",
    "era": "Classical Upaniṣadic Canon",
    "summary": "One of the principal Upanishads unveiling Rudra-Shiva as the all-pervading inner witness dwelling quietly within the cave of every heart.",
    "summaryHi": "प्रमुख उपनिषदों में श्रेष्ठ, जो रुद्र-शिव को प्रत्येक प्राणी के हृदय-गुहा में निवास करने वाले सर्वव्यापी परमात्मा के रूप में प्रतिष्ठित करता है।",
    "realmId": "vedic-shaiva",
    "sourceLanguage": "Sanskrit",
    "coverageStatus": "Complete Text",
    "coverageNote": "Opening Taittirīya Śānti-pāṭha plus all 113/113 canonical mantras across 6 Adhyāyas (16 + 17 + 21 + 22 + 14 + 23), audited with Padārtha, Hindi/English translations, and classical commentary notes.",
    "relatedGranthaIds": [
      "shri-rudram",
      "kaivalya-upanishad",
      "atharvashiras-upanishad"
    ],
    "alternateTitles": [
      "Śvetāśvataropaniṣad",
      "श्वेताश्वतरोपनिषत्",
      "Black Yajurveda Upaniṣad"
    ],
    "fullTextStatus": "Complete and Source Verified",
    "documentedTotalExtent": "6 Adhyāyas · 113 mantras (preceded by Taittirīya Śānti-pāṭha; 114 reader entries total)",
    "openingInvocationNote": "Begins with Taittirīya Śānti-pāṭha (“Oṁ saha nāvavatu...”) followed by Adhyāya 1.1 (“Brahmavādino vadanti: kiṁ kāraṇaṁ brahma...”).",
    "concludingPassageNote": "Concludes at 6.23 celebrating supreme devotion (parā bhakti) to God and Guru.",
    "hindiTranslationProvenance": "Original editorial Hindi aligned strictly to canonical Sanskrit text and classical Vedānta/Śaiva glosses.",
    "englishTranslationProvenance": "Original editorial English aligned to public-domain Ānandāśrama Vol. 17 Sanskrit text.",
    "hindiTranslationAvailable": true,
    "chapterInventory": [
      {
        "section": "Śānti-pāṭha",
        "title": "Taittirīya Invocation",
        "titleLocal": "शान्तिपाठः",
        "documentedExtent": "1 invocation",
        "importedCount": 1,
        "summary": "Opening guru–disciple prayer (“Oṁ saha nāvavatu...”).",
        "status": "Complete"
      },
      {
        "section": "Adhyāya 1",
        "title": "Brahma-Jijñāsā & Wheel of Brahman",
        "titleLocal": "प्रथम अध्याय (१६ मंत्र)",
        "documentedExtent": "16 mantras",
        "importedCount": 16,
        "summary": "Examines primal causes, reveals Hara (1.10), and teaches Praṇava contemplation.",
        "status": "Complete"
      },
      {
        "section": "Adhyāya 2",
        "title": "Prāṇāyāma & Yoga Discipline",
        "titleLocal": "द्वितीय अध्याय (१७ मंत्र)",
        "documentedExtent": "17 mantras",
        "importedCount": 17,
        "summary": "Savitṛ prayers, seated posture (2.8), inner light-signs (2.11), and element harmony.",
        "status": "Complete"
      },
      {
        "section": "Adhyāya 3",
        "title": "Rudra-Śiva as Universal Witness",
        "titleLocal": "तृतीय अध्याय (२१ मंत्र)",
        "documentedExtent": "21 mantras",
        "importedCount": 21,
        "summary": "Proclaims One Rudra without a second (3.2), omnipresent Śiva (3.11), and subtle Self (3.20).",
        "status": "Complete"
      },
      {
        "section": "Adhyāya 4",
        "title": "Māyā, Prakṛti & Subtle Śiva",
        "titleLocal": "चतुर्थ अध्याय (२२ मंत्र)",
        "documentedExtent": "22 mantras",
        "importedCount": 22,
        "summary": "Two birds (4.6), Māyā & Maheśvara (4.10), supreme peace (4.14), and Dakṣiṇāmūrti prayer (4.21).",
        "status": "Complete"
      },
      {
        "section": "Adhyāya 5",
        "title": "Vidyā-Avidyā & Subtle Jīva",
        "titleLocal": "पञ्चम अध्याय (१४ मंत्र)",
        "documentedExtent": "14 mantras",
        "importedCount": 14,
        "summary": "Distinguishes knowledge/ignorance, subtle journey of the soul (5.9), and bhāva-grāhya Śiva (5.14).",
        "status": "Complete"
      },
      {
        "section": "Adhyāya 6",
        "title": "Parama Maheśvara & Parā Bhakti",
        "titleLocal": "षष्ठ अध्याय (२३ मंत्र)",
        "documentedExtent": "23 mantras",
        "importedCount": 23,
        "summary": "Supreme Witness (6.11), self-shining Light (6.14), refuge (6.18), and Parā Bhakti finale (6.23).",
        "status": "Complete"
      }
    ],
    "commentaryRefs": [
      {
        "title": "Śvetāśvataropaniṣad Bhāṣya",
        "author": "Attributed to Ādi Śaṅkarācārya (and Vijñānātman / Śaṅkarānanda Dīpikās)",
        "era": "8th–14th Century CE",
        "notes": "Ānandāśrama Vol. 17 preserves the classical Advaita commentaries."
      }
    ],
    "editionRefs": [
      {
        "edition": "Ānandāśrama Sanskrit Series Vol. 17 & Gita Press Īśādi Nau Upaniṣad",
        "details": "Critical Devanagari Sanskrit text with traditional bhāṣya/dīpikā.",
        "repository": "Ānandāśrama Poona / Gita Press / Sanskrit Wikisource"
      }
    ],
    "verificationMeta": {
      "editionName": "Ānandāśrama Vol. 17 (Śvetāśvataropaniṣat) / sa.wikisource.org / upanishads.org.in",
      "editorOrTranslator": "Ānandāśrama Pandits (1905 public domain)",
      "publisherDetails": "Ānandāśrama Press, Poona (1905)",
      "volumePageRefs": "Śānti-pāṭha + 6 Adhyāyas (113 mantras total = 114 passages)",
      "variantsAndRecensions": "Audit corrected web-scan OCR glitches: 3.5 रुद्रा→रुद्र, 3.6 गिरिशतं→गिरिशन्त, 3.12 सत्वस्यैष→सत्त्वस्यैष, 4.17 मनसामिप्लुतो→मनसाभिक्लृप्तो, 4.19 न तस्य नाम महति→न तस्य प्रतिमा अस्ति, 4.20 मनसामिक्लुप्तो→हृदिस्थं मनसा य एनमेवं, 4.21 य ते→यत्ते, 4.22 सदम त्वा→सदमित्त्वा, 6.13 तत्कालं→तत्कारणं, 6.19 निष्कलऺ निष्क्रियमन्तं→निष्कलं निष्क्रियं शान्तं, and 6.21 तपःप्रभावाद्देवप्रसादाच्च... अत्याश्रमिभ्यः.",
      "verifiedScope": "100% complete — Śānti-pāṭha plus all 113/113 mantras verified across Adhyāyas 1–6 with Padārtha, Hindi/English meanings, and commentary notes.",
      "incompleteScope": "None — 100% complete and source-verified."
    }
  },
  "shri-rudram": {
    "id": "shri-rudram",
    "title": "Śrī Rudram (Śatarudrīya)",
    "sanskritTitle": "श्री रुद्रम् (शतरुद्रीय)",
    "hindiTitle": "श्री रुद्रम् (तैत्तिरीय संहिता)",
    "category": "Veda",
    "tradition": "Vedic Shaivism (Kṛṣṇa Yajurveda)",
    "era": "Taittirīya Saṁhitā 4.5",
    "summary": "The timeless Vedic hymn venerating Rudra-Shiva as present across nature, fire, stillness, mountain, dawn, and living consciousness.",
    "summaryHi": "कृष्ण यजुर्वेद की तैत्तिरीय संहिता का महान स्तोत्र, जहाँ रुद्र-शिव को प्रकृति के प्रत्येक रूप, अग्नि, पवन, पर्वत और जीवन में व्याप्त माना गया है।",
    "realmId": "vedic-shaiva",
    "additionalRealmIds": [
      "pashupata"
    ],
    "sourceLanguage": "Sanskrit",
    "coverageStatus": "Complete Text",
    "coverageNote": "All 22/22 canonical Anuvākas complete — Namakam (Taittirīya Saṁhitā 4.5.1–11) and Camakam (Taittirīya Saṁhitā 4.7.1–11) — verified, audited, and ordered sequentially with Padārtha and Sāyaṇa/Bhaṭṭa Bhāskara notes.",
    "relatedGranthaIds": [
      "svetasvatara-upanishad",
      "rudrashtakam",
      "pashupata-sutra"
    ],
    "alternateTitles": [
      "Śatarudrīya",
      "Namakam & Camakam",
      "श्रीरुद्रप्रश्नः (तैत्तिरीय संहिता ४.५ व ४.७)"
    ],
    "fullTextStatus": "Complete and Source Verified",
    "documentedTotalExtent": "11 Anuvākas of Namakam (TS 4.5) + 11 Anuvākas of Camakam (TS 4.7) = 22 Anuvākas",
    "openingInvocationNote": "Begins with Namakam Anuvāka 1 (“Oṁ namo bhagavate rudrāya | namaste rudra manyava...”).",
    "concludingPassageNote": "Namakam closes at TS 4.5.11 (“Namo rudrebhyo ye pṛthivyām... taṁ vo jambhe dadhāmi”); Camakam concludes at TS 4.7.11 (“...bhuvanaś cādhipatiś ca”).",
    "hindiTranslationProvenance": "Original editorial Hindi grounded in Sāyaṇācārya and Bhaṭṭa Bhāskara Miśra Vedic bhāṣyas.",
    "englishTranslationProvenance": "Original editorial English grounded in Taittirīya Saṁhitā 4.5 & 4.7 public-domain text.",
    "hindiTranslationAvailable": true,
    "chapterInventory": [
      {
        "section": "TS 4.5.1–3",
        "title": "Namakam Anuvākas 1–3 (Pacification & Omnipresence)",
        "titleLocal": "नमक अनुवाक १–३",
        "documentedExtent": "3 anuvākas",
        "importedCount": 3,
        "summary": "Complete opening 16 mantras, nature & directions litany, and radical non-dual salutations.",
        "status": "Complete"
      },
      {
        "section": "TS 4.5.4–7",
        "title": "Namakam Anuvākas 4–7 (Artisans, Pairs & Elements)",
        "titleLocal": "नमक अनुवाक ४–७",
        "documentedExtent": "4 anuvākas",
        "importedCount": 4,
        "summary": "Honors craftspeople, classic paired Śaiva epithets, sound/echo, weather, and dwelling.",
        "status": "Complete"
      },
      {
        "section": "TS 4.5.8–11",
        "title": "Namakam Anuvākas 8–11 (Pañcākṣara & Closing)",
        "titleLocal": "नमक अनुवाक ८–११ (पञ्चाक्षरी)",
        "documentedExtent": "4 anuvākas",
        "importedCount": 4,
        "summary": "Enshrines “Namaḥ śivāya ca śivatarāya ca” (8), homes & leaves (9), 12 healing stanzas (10), and 10-direction close (11).",
        "status": "Complete"
      },
      {
        "section": "TS 4.7.1–4",
        "title": "Camakam Anuvākas 1–4 (Vitality, Dharma & Harvest)",
        "titleLocal": "चमक अनुवाक १–४",
        "documentedExtent": "4 anuvākas",
        "importedCount": 4,
        "summary": "Invokes prāṇa, truth, fearlessness, bright dawns, shared meals, and twelve grains.",
        "status": "Complete"
      },
      {
        "section": "TS 4.7.5–8",
        "title": "Camakam Anuvākas 5–8 (Earth, Deities & Vessels)",
        "titleLocal": "चमक अनुवाक ५–८",
        "documentedExtent": "4 anuvākas",
        "importedCount": 4,
        "summary": "Blesses minerals, herbs, Vedic pantheon with Indra, Soma cups, and sacred instruments.",
        "status": "Complete"
      },
      {
        "section": "TS 4.7.9–11",
        "title": "Camakam Anuvākas 9–11 (Offering & Numeric Finale)",
        "titleLocal": "चमक अनुवाक ९–११",
        "documentedExtent": "3 anuvākas",
        "importedCount": 3,
        "summary": "“Yajñena kalpantām”, cattle & “Āyur yajñena”, and odd/even series (1–33, 4–48) to Adhipati.",
        "status": "Complete"
      }
    ],
    "commentaryRefs": [
      {
        "title": "Vedarthaprakāśa & Jñānayajña Bhāṣya",
        "author": "Sāyaṇācārya (14th c.) & Bhaṭṭa Bhāskara Miśra (11th c.)",
        "era": "Classical Vedic Commentaries",
        "notes": "Provide padapāṭha, svara accents, and ritual-spiritual etymologies on Taittirīya Saṁhitā."
      }
    ],
    "editionRefs": [
      {
        "edition": "Kṛṣṇa Yajurveda Taittirīya Saṁhitā (TS 4.5 & 4.7) — Ānandāśrama Vol. 42",
        "details": "Critical Sanskrit text with Sāyaṇa Bhāṣya (plain Devanagari rendered for crisp reader legibility).",
        "repository": "Ānandāśrama Poona / TITUS / Sanskrit Wikisource / Vignanam"
      }
    ],
    "verificationMeta": {
      "editionName": "Taittirīya Saṁhitā (Kāṇḍa 4, Prapāṭhaka 5 & 7) — Ānandāśrama Vol. 42",
      "editorOrTranslator": "Kāśīnātha Śāstrī Āgāśe (Ānandāśrama public-domain edition)",
      "publisherDetails": "Ānandāśrama, Poona (1900–1908)",
      "volumePageRefs": "TS 4.5 (Namakam, 11 anuvākas) & TS 4.7 (Camakam, 11 anuvākas) = 22 total",
      "variantsAndRecensions": "Plain Devanagari omits Vedic svara accent marks for clear digital reading. Śukla Yajurveda Vājasaneyi Adhyāya 16/18 recensions are kept strictly distinct. Audit replaced broken ID rud-cam-1-1 with numeric rud-1-1..rud-1-11 & rud-2-1..rud-2-11, fixed Anuvāka 1 mantra indices, preserved TS 4.5.8 reading “नमः शङ्गाय च पशुपतये च”, and corrected web-scan typos (सष्पिञ्जराय→सस्पिञ्जराय, तीक्ष्योषवे→तीक्ष्णेषवे, ररुत्याय→स्रुत्याय, सुधाय→सूद्याय, बब्लुशाय→बभ्लुशाय, शीघ्रियाय).",
      "verifiedScope": "100% complete — all 22/22 Anuvākas (Namakam 11 + Camakam 11) verified sequentially.",
      "incompleteScope": "None — 100% complete and source-verified."
    }
  },
  "vijnana-bhairava": {
    "id": "vijnana-bhairava",
    "title": "Vijñāna Bhairava Tantra",
    "sanskritTitle": "विज्ञान भैरव तंत्र",
    "hindiTitle": "विज्ञान भैरव तंत्र (११२ धारणाएँ)",
    "category": "Tantra",
    "tradition": "Rudrayāmala Tantra",
    "era": "8th Century CE",
    "summary": "An intimate dialogue between Bhairava and Bhairavi offering 112 direct experiential gateways into timeless non-dual presence.",
    "summaryHi": "भैरव और भैरवी के मध्य दिव्य संवाद, जिसमें ११२ प्रत्यक्ष ध्यान विधियाँ (युक्तियाँ) श्वास, ध्वनि, मौन और जीवन के हर क्षण को समाधि बनाती हैं।",
    "realmId": "kashmir-shaivism",
    "additionalRealmIds": [
      "agama-tantra"
    ],
    "sourceLanguage": "Sanskrit",
    "coverageStatus": "Complete Text",
    "coverageNote": "All 161 verified entries (vv. 1–160 + colophon 161) audited against sa.wikisource.org & KSTS VIII (Uddyota/Vivṛti).",
    "relatedGranthaIds": [
      "kirana-agama",
      "shiva-sutras",
      "spanda-karikas"
    ],
    "alternateTitles": [
      "Vijñāna Bhairava Tantra",
      "Śiva-Jñāna-Upaniṣad (Bhairava Section of Rudrayāmala)",
      "विज्ञानभैरवतन्त्रम्"
    ],
    "fullTextStatus": "Complete and Source Verified",
    "documentedTotalExtent": "161 verified entries (160 verses + closing colophon; KSTS VIII/IX cite 161–163 depending on half-verse splits at vv. 7, 23, and 158)",
    "openingInvocationNote": "Begins with Bhairavī’s inquiry (vv. 1–23) questioning what Bhairava’s ultimate non-dual essence is beyond ritual cosmology.",
    "concludingPassageNote": "Closes with the fruit of non-dual practice, Bhairavī’s joyful bow, and traditional colophon (vv. 157–161).",
    "hindiTranslationProvenance": "Editorial Hindi aligned to Kṣemarāja’s Uddyota & Śivopādhyāya’s Vivṛti terminology.",
    "englishTranslationProvenance": "Editorial contemplative English grounded in KSTS VIII Sanskrit edition.",
    "hindiTranslationAvailable": true,
    "chapterInventory": [
      {
        "section": "Verses 1–23",
        "title": "Upodghāta: Bhairavī’s Philosophical Inquiry",
        "titleLocal": "उपोद्घात (श्लोक १–२३)",
        "documentedExtent": "23 verses",
        "importedCount": 23,
        "summary": "Devī asks whether Truth lies in mantras, 36 tattvas, or transcendent fullness beyond them.",
        "status": "Complete"
      },
      {
        "section": "Verses 24–137",
        "title": "112 Contemplative Dhāraṇās (Yuktis)",
        "titleLocal": "११२ ध्यान-धारणाएँ (श्लोक २४–१३७)",
        "documentedExtent": "114 verses",
        "importedCount": 114,
        "summary": "Complete sequence of direct gateways via breath pauses, central channel, sound resonance, voidness, joy, and everyday experience.",
        "status": "Complete"
      },
      {
        "section": "Verses 138–161",
        "title": "Paramārtha, Concluding Dialogue & Colophon",
        "titleLocal": "परमार्थ एवं उपसंहार (श्लोक १३८–१६१)",
        "documentedExtent": "24 entries",
        "importedCount": 24,
        "summary": "Redefines worship, homa, japa, and dhyāna in purely non-dual interior terms and closes with the colophon.",
        "status": "Complete"
      }
    ],
    "commentaryRefs": [
      {
        "title": "Vijñānabhairava Uddyota (उद्द्योत) & Vivṛti (विवृति)",
        "author": "Ācārya Kṣemarāja / Śivopādhyāya",
        "era": "11th c. CE (Uddyota) & 18th c. CE (Vivṛti)",
        "notes": "Kṣemarāja commented up to v. 23–24; Śivopādhyāya completed the commentary on the full text (KSTS VIII)."
      },
      {
        "title": "Vijñānakaumudī (विज्ञानकौमुदी)",
        "author": "Ānanda Bhaṭṭa",
        "era": "Early Modern Kashmir Tradition",
        "notes": "Independent lucid Sanskrit gloss printed in KSTS IX."
      }
    ],
    "editionRefs": [
      {
        "edition": "Kashmir Series of Texts and Studies (KSTS) Vols. VIII & IX",
        "details": "Ed. Mukunda Rāma Śāstrī, Srinagar (1918), public-domain print; digitized at sa.wikisource.org.",
        "repository": "KSTS VIII–IX / sa.wikisource.org"
      }
    ],
    "verificationMeta": {
      "editionName": "KSTS Vol. VIII: Vijñāna-Bhairava with Commentary partly by Kṣemarāja and partly by Śivopādhyāya",
      "editorOrTranslator": "Mahāmahopādhyāya Pandit Mukunda Rāma Śāstrī (1918)",
      "publisherDetails": "Tatva-Vivechaka Press, Bombay / Kashmir State Research Dept. (1918)",
      "volumePageRefs": "161 verified entries (vv. 1–160 + colophon 161)",
      "variantsAndRecensions": "Printed editions cite 161–163 depending on half-verse splits at vv. 7, 23, and 158; duplicate Wikisource v. 135/136 reconciled, missing v. 66 restored, and OCR typos corrected.",
      "verifiedScope": "All 161 entries verified verbatim with Sanskrit text, IAST, Hindi, English, Padārtha, commentary, and practice notes.",
      "incompleteScope": "None (all 161 extant entries complete)."
    }
  },
  "atharvashiras-upanishad": {
    "id": "atharvashiras-upanishad",
    "title": "Atharvaśiras Upaniṣad",
    "sanskritTitle": "अथर्वशिरस् उपनिषद्",
    "hindiTitle": "अथर्वशिरस् उपनिषद् (रुद्र प्रश्न)",
    "category": "Upanishad",
    "tradition": "Atharvaveda & Pāśupata Roots",
    "realmId": "vedic-shaiva",
    "era": "Classical Upaniṣadic Canon",
    "summary": "Ancient dialogue in which the celestials ask Rudra “Who are You?”, receiving the fearless non-dual declaration of eternal presence.",
    "summaryHi": "वह प्राचीन उपनिषद संवाद जहाँ देवगण रुद्र से पूछते हैं “आप कौन हैं?” और रुद्र अपने अद्वैत नित्य स्वरूप का उद्घोष करते हैं।",
    "additionalRealmIds": [
      "pashupata"
    ],
    "sourceLanguage": "Sanskrit",
    "coverageStatus": "Complete Text",
    "coverageNote": "All 7 prose & verse Khaṇḍas (21 sequential passages) complete, audited, and source-verified.",
    "relatedGranthaIds": [
      "kaivalya-upanishad",
      "pashupata-sutra",
      "shri-rudram"
    ],
    "alternateTitles": [
      "Atharvaśiropaniṣat",
      "अथर्वशिरउपनिषत्",
      "Rudropaniṣad"
    ],
    "fullTextStatus": "Complete and Source Verified",
    "documentedTotalExtent": "7 prose & verse Khaṇḍas (21 sequential passages across dialogue, hymn, etymologies, Pāśupata vow & phalaśruti)",
    "openingInvocationNote": "Opens with celestials questioning Rudra (“Oṁ devā ha vai svargaṁ lokam āyan...”).",
    "concludingPassageNote": "Closes with the triple-recitation phalaśruti and double truth seal (“Oṁ satyam, Oṁ satyam || 7 || Ity atharvaśira upaniṣat samāptā”).",
    "hindiTranslationProvenance": "Editorial Hindi aligned to Upaniṣad Brahma Yogin’s Sanskrit Vivaraṇa & Nārāyaṇa’s Dīpikā.",
    "englishTranslationProvenance": "Editorial English following Adyar Śaiva Upaniṣads edition (1925).",
    "hindiTranslationAvailable": true,
    "chapterInventory": [
      {
        "section": "Khaṇḍa 1",
        "title": "“Ko Bhavān?” Dialogue & Non-Dual Self-Declaration",
        "titleLocal": "प्रथमः खण्डः (रुद्र-प्रश्न)",
        "documentedExtent": "3 passages",
        "importedCount": 3,
        "summary": "Celestials question Rudra; timeless tri-kāla declaration, cosmic self-manifestation, vision, meditation, and praise.",
        "status": "Complete"
      },
      {
        "section": "Khaṇḍa 2",
        "title": "Omnipresent Rudra-Stuti (“Yo Vai Rudraḥ”)",
        "titleLocal": "द्वितीयः खण्डः (रुद्र-स्तुति)",
        "documentedExtent": "4 passages",
        "importedCount": 4,
        "summary": "Hymn saluting Rudra as Brahmā, Viṣṇu, Skanda, Indra, Agni, Vāyu, Sūrya, Soma, eight planets, three vyāhṛtis, earth, waters, and death.",
        "status": "Complete"
      },
      {
        "section": "Khaṇḍa 3",
        "title": "Oṅkāra Identity Chain & Name Etymologies",
        "titleLocal": "तृतीयः खण्डः (ओङ्कार व निरुक्ति)",
        "documentedExtent": "9 passages",
        "importedCount": 9,
        "summary": "Full Oṅkāra→Maheśvara identity chain and “atha kasmād ucyate” etymologies for Oṅkāra, Praṇava, Sarvavyāpī, Ananta, Tāram, Śuklam, Sūkṣmam, Vaidyutam, Paraṁ Brahma, Ekaḥ, Rudra, Īśāna, Maheśvara & Mahādeva.",
        "status": "Complete"
      },
      {
        "section": "Khaṇḍa 4",
        "title": "One Rudra Without a Second",
        "titleLocal": "चतुर्थः खण्डः (एक एव रुद्रः)",
        "documentedExtent": "1 mantra",
        "importedCount": 1,
        "summary": "“Eko rudro na dvitīyāya tasmai...” (corrected from prior typo sañcukopānta-kāle → sañcukocānta-kāle).",
        "status": "Complete"
      },
      {
        "section": "Khaṇḍa 5",
        "title": "Pāśupata Bhasma-Vrata",
        "titleLocal": "पञ्चमः खण्डः (पाशुपत व्रत)",
        "documentedExtent": "1 passage",
        "importedCount": 1,
        "summary": "Complete sacred-ash teaching covering five elements, mind, senses, and liberation from paśu-pāśa bondage.",
        "status": "Complete"
      },
      {
        "section": "Khaṇḍa 6",
        "title": "Atharvaṇaḥ Śiraḥ & Devakośa",
        "titleLocal": "षष्ठः खण्डः (देवकोश)",
        "documentedExtent": "1 verse",
        "importedCount": 1,
        "summary": "Uniting crown and heart via upward prāṇa as the treasury of the gods (“Mūrdhānam asya saṁsevyāpy atharvā...”).",
        "status": "Complete"
      },
      {
        "section": "Khaṇḍa 7",
        "title": "Phalaśruti & Triple Truth Seal",
        "titleLocal": "सप्तमः खण्डः (फलश्रुति)",
        "documentedExtent": "2 passages",
        "importedCount": 2,
        "summary": "Fruits of study, seven-generation purification, one/two/three recitations, and closing “Oṁ Satyam, Oṁ Satyam.”",
        "status": "Complete"
      }
    ],
    "commentaryRefs": [
      {
        "title": "Atharvaśiropaniṣad Vivaraṇa & Dīpikā",
        "author": "Upaniṣad Brahma Yogin & Ācārya Nārāyaṇa",
        "era": "18th Century CE / Classical",
        "notes": "Illuminates Praṇava-Rudra identity, Ṛgveda 7.32.22–23 citation, and Pāśupata bhasma-vrata."
      }
    ],
    "editionRefs": [
      {
        "edition": "The Śaiva Upaniṣads with the Commentary of Śrī Upaniṣad-Brahma-Yogin",
        "details": "Ed. A. Mahadeva Sastri, Adyar Library (1925, public domain).",
        "repository": "Adyar Library, Chennai / Archive.org"
      }
    ],
    "verificationMeta": {
      "editionName": "Adyar Library Śaiva Upaniṣads (1925)",
      "editorOrTranslator": "Pandit A. Mahadeva Sastri",
      "publisherDetails": "Adyar Library and Research Centre, Madras (1925)",
      "volumePageRefs": "Atharvaśiropaniṣat, Khaṇḍas 1–7 (21 sequential passages)",
      "variantsAndRecensions": "Audit fixes applied: (1) removed non-canonical asu-3-1 (\"Satyam Śivam Sundaram\" motto); (2) removed duplicate excerpt asu-1-2; (3) corrected OCR error sañcukopānta-kāle → sañcukocānta-kāle in Khaṇḍa 4 (noting Śvetāśvatara 3.2 parallel \"tasthuḥ\"); (4) completed truncated Khaṇḍa 5 bhasma-vrata; (5) standardized OCR variants (bhaviṣyāmi, cakṣūṁṣi, agnir iti, parityajya, pavamāno’dhiśīrṣataḥ).",
      "verifiedScope": "All 7 canonical Khaṇḍas (21 passages) audited and verified with full Padārtha & Vivaraṇa/Dīpikā commentary.",
      "incompleteScope": "None (all 7 canonical Khaṇḍas complete)."
    }
  },
  "ishvara-pratyabhijna": {
    "id": "ishvara-pratyabhijna",
    "title": "Īśvara Pratyabhijñā Kārikā",
    "sanskritTitle": "ईश्वर प्रत्यभिज्ञा कारिका",
    "hindiTitle": "ईश्वर प्रत्यभिज्ञा कारिका (आचार्य उत्पलदेव)",
    "category": "Sutra",
    "tradition": "Pratyabhijñā · Kashmir Shaivism",
    "realmId": "kashmir-shaivism",
    "sourceLanguage": "Sanskrit",
    "coverageStatus": "Complete Text",
    "coverageNote": "All 180 distinct verified kārikās across all 4 Adhikāras (Jñāna 83, Kriyā 49, Āgama 30, Tattvasaṅgraha 18) audited against sa.wikisource.org, GRETIL & KSTS XXII–XXXIII.",
    "relatedGranthaIds": [
      "pratyabhijnahrdayam",
      "shiva-sutras",
      "spanda-karikas"
    ],
    "era": "10th Century CE (Ācārya Utpaladeva)",
    "author": "Ācārya Utpaladeva",
    "summary": "Rigorous philosophical masterwork demonstrating that liberation is direct recognition (Pratyabhijñā) of one’s own eternally present Maheśvara-nature.",
    "summaryHi": "आचार्य उत्पलदेव की प्रमाणिक दार्शनिक कृति, जो तर्क और अनुभव दोनों द्वारा सिद्ध करती है कि मुक्ति किसी नई प्राप्ति का नहीं बल्कि अपने अनादि शिव-स्वभाव की पहचान (प्रत्यभिज्ञा) का नाम है।",
    "alternateTitles": [
      "Īśvarapratyabhijñākārikā",
      "ईश्वरप्रत्यभिज्ञाकारिका",
      "Pratyabhijñā Sūtra"
    ],
    "fullTextStatus": "Complete and Source Verified",
    "documentedTotalExtent": "180 distinct kārikās across 4 Adhikāras & 15 Āhnikas (editions count 180–190 depending on maṅgala, colophon, and vṛtti-quoted verse numbering)",
    "openingInvocationNote": "Begins with Jñānādhikāra 1.1.1 (“Kathañcid āsādya maheśvarasya dāsyam...”).",
    "concludingPassageNote": "Closes in Tattvasaṁgrahādhikāra 4.1.18 dedicating the treatise to humanity’s effortless fulfillment.",
    "hindiTranslationProvenance": "Editorial Hindi aligned to Utpaladeva’s Vṛtti & Abhinavagupta’s Vimarśinī.",
    "englishTranslationProvenance": "Editorial philosophical English aligned to KSTS XXII–XXXIII & Torella (1994) Sanskrit text.",
    "hindiTranslationAvailable": true,
    "chapterInventory": [
      {
        "section": "Jñānādhikāra (8 Āhnikas)",
        "title": "Epistemology of Knowledge & Recognition",
        "titleLocal": "ज्ञानाधिकार (१.१–१.८)",
        "documentedExtent": "8 āhnikas (83 kārikās)",
        "importedCount": 83,
        "summary": "Refutes Buddhist momentarism, establishes memory synthesis, Prakāśa-Vimarśa, and interiority of appearances.",
        "status": "Complete"
      },
      {
        "section": "Kriyādhikāra (4 Āhnikas)",
        "title": "Agency, Causation & Action",
        "titleLocal": "क्रियाधिकार (२.१–२.४)",
        "documentedExtent": "4 āhnikas (49 kārikās)",
        "importedCount": 49,
        "summary": "Establishes space-time order, categories, valid means of knowing, and sovereign Will as causation.",
        "status": "Complete"
      },
      {
        "section": "Āgamādhikāra (2 Āhnikas)",
        "title": "36 Tattvas & Levels of Perceivers",
        "titleLocal": "आगमाधिकार (३.१–३.२)",
        "documentedExtent": "2 āhnikas (30 kārikās)",
        "importedCount": 30,
        "summary": "Maps the 36 tattvas, three malas, seven perceiver tiers, and breath-based awakening.",
        "status": "Complete"
      },
      {
        "section": "Tattvasaṁgraha (1 Āhnika)",
        "title": "Direct Path Synthesis",
        "titleLocal": "तत्त्वसंग्रहाधिकार (४.१)",
        "documentedExtent": "1 āhnika (18 kārikās)",
        "importedCount": 18,
        "summary": "Condenses liberation as effortless self-recognition culminating in 4.1.16–4.1.18.",
        "status": "Complete"
      }
    ],
    "commentaryRefs": [
      {
        "title": "Īśvarapratyabhijñā Vimarśinī (Laghvī) & Vivṛtivimarśinī (Bṛhatī)",
        "author": "Ācārya Abhinavagupta",
        "era": "10th–11th Century CE",
        "notes": "Monumental dual commentaries printed in KSTS Vols. XXII, XXXIII, and LX–LXV."
      }
    ],
    "editionRefs": [
      {
        "edition": "KSTS Vols. XXII & XXXIII — Īśvarapratyabhijñā Vimarśinī",
        "details": "Ed. Mukunda Rāma Śāstrī & Madhusūdan Kaul (1918–1921), Srinagar; cross-checked with Torella (1994) / GRETIL / sa.wikisource.org.",
        "repository": "KSTS XXII–XXXIII / sa.wikisource.org"
      }
    ],
    "verificationMeta": {
      "editionName": "KSTS Vols. XXII & XXXIII / Torella (1994) Critical Text",
      "editorOrTranslator": "M. R. Shāstrī (1918), M. Kaul Shāstrī (1921) & R. Torella (1994)",
      "publisherDetails": "Kashmir State Research Department, Srinagar / IsMEO Rome",
      "volumePageRefs": "180 distinct kārikās across all 4 Adhikāras (83 + 49 + 30 + 18)",
      "variantsAndRecensions": "Numbering in Āhnikas 1.5 and 3.2 runs continuously without duplicate Wikisource slots; replaced prior fabricated stub at 4.1.16 with authentic verse “Iti prakaṭito mayā...”.",
      "verifiedScope": "All 180 distinct kārikās verified verbatim with Sanskrit, IAST, Hindi, English, Padārtha, commentary, and practice cues.",
      "incompleteScope": "None (all 4 Adhikāras complete)."
    }
  },
  "pashupata-sutra": {
    "id": "pashupata-sutra",
    "title": "Pāśupata Sūtra",
    "sanskritTitle": "पाशुपत सूत्रम्",
    "hindiTitle": "पाशुपत सूत्रम् (आचार्य लकुलीश · पञ्चार्थ भाष्य परंपरा)",
    "category": "Sutra",
    "tradition": "Pāśupata · Early Historical Shaivism",
    "realmId": "pashupata",
    "sourceLanguage": "Sanskrit",
    "coverageStatus": "Complete Text",
    "coverageNote": "All 167 extant verified sūtras across 5 Adhyāyas (TSS 143 / GRETIL numbering; index 5.29 skipped in source) with Pañcārthabhāṣya notes.",
    "relatedGranthaIds": [
      "shiva-purana",
      "shri-rudram"
    ],
    "era": "c. 2nd Century CE (Ācārya Lakulīśa)",
    "author": "Ācārya Lakulīśa (commentary: Kauṇḍinya)",
    "summary": "Earliest surviving systematic treatise of the Pāśupata Śaiva lineage outlining the five categories: Kārya, Kāraṇa, Yoga, Vidhi, and Duḥkhānta.",
    "summaryHi": "आचार्य लकुलीश से संबद्ध पाशुपत परंपरा का प्राचीनतम सूत्र-ग्रंथ, जो पाँच पदार्थों—कार्य, कारण, योग, विधि और दुःखान्त (परम मोक्ष)—का प्रतिपादन करता है।",
    "alternateTitles": [
      "Pāśupatasūtrāṇi",
      "पाशुपतसूत्राणि",
      "Pañcārtha Sūtra"
    ],
    "fullTextStatus": "Complete and Source Verified",
    "documentedTotalExtent": "167 extant Sanskrit sūtras across 5 Adhyāyas (TSS 143 / GRETIL numbering; 44+27+26+24+46)",
    "openingInvocationNote": "Begins with Sūtra 1.1 (“Athātaḥ paśupateḥ pāśupataṁ yogavidhiṁ vyākhyāsyāmaḥ”).",
    "concludingPassageNote": "Closes at Sūtra 5.47 (“Śivaḥ”) completing the Īśāna Pañcabrahman mantra.",
    "hindiTranslationProvenance": "Editorial Hindi grounded in Kauṇḍinya’s Pañcārthabhāṣya.",
    "englishTranslationProvenance": "Editorial English following R. Ananthakrishna Sastri TSS 143 / GRETIL text.",
    "hindiTranslationAvailable": true,
    "chapterInventory": [
      {
        "section": "Adhyāya 1",
        "title": "Vrata, Bhasmasnāna, Siddhis & Sadyojāta Mantra",
        "titleLocal": "प्रथमोऽध्यायः (१.१–१.४४)",
        "documentedExtent": "44 sūtras",
        "importedCount": 44,
        "summary": "Covers ash bath, sixfold worship, yogic attainments, and the Sadyojāta mantra (1.40–1.44).",
        "status": "Complete"
      },
      {
        "section": "Adhyāya 2",
        "title": "Vāmadeva, Devavat-Pitṛvat & Undivided Devotion",
        "titleLocal": "द्वितीयोऽध्यायः (२.१–२.२७)",
        "documentedExtent": "27 sūtras",
        "importedCount": 27,
        "summary": "Teaches counter-worldly grace, vigilance, deepened tapas, and the Vāmadeva mantra.",
        "status": "Complete"
      },
      {
        "section": "Adhyāya 3",
        "title": "Avyaktaliṅgī, Forbearance & Aghora Mantra",
        "titleLocal": "तृतीयोऽध्यायः (३.१–३.२६)",
        "documentedExtent": "26 sūtras",
        "importedCount": 26,
        "summary": "Concealing outer marks, indifference to praise/scorn, and the Aghora mantra.",
        "status": "Complete"
      },
      {
        "section": "Adhyāya 4",
        "title": "Gūḍhavrata, Blameless Deeds & Tatpuruṣa Mantra",
        "titleLocal": "चतुर्थोऽध्यायः (४.१–४.२४)",
        "documentedExtent": "24 sūtras",
        "importedCount": 24,
        "summary": "Hidden vows, solitary detachment, ethical purity (4.15), and Rudra Gāyatrī.",
        "status": "Complete"
      },
      {
        "section": "Adhyāya 5",
        "title": "Solitude, Duḥkhānta & Īśāna Mantra",
        "titleLocal": "पञ्चमोऽध्यायः (५.१–५.४७)",
        "documentedExtent": "46 sūtras (5.29 skipped in TSS 143 / GRETIL)",
        "importedCount": 46,
        "summary": "Unattached stillness, Oṁ contemplation, Rudra-sāyujya, Duḥkhānta by grace (5.40), and Īśāna mantra.",
        "status": "Complete"
      }
    ],
    "commentaryRefs": [
      {
        "title": "Pañcārthabhāṣya (पञ्चार्थभाष्य)",
        "author": "Ācārya Kauṇḍinya",
        "era": "c. 4th–6th Century CE",
        "notes": "Earliest surviving systematic Śaiva sūtra commentary preserved in TSS 143."
      }
    ],
    "editionRefs": [
      {
        "edition": "Trivandrum Sanskrit Series (TSS) No. 143 — Pasupata Sutras with Pancharthabhashya of Kaundinya",
        "details": "Ed. R. Ananthakrishna Sastri (1940), cross-checked against GRETIL e-text (uni-goettingen.de).",
        "repository": "Oriental Manuscripts Library, Trivandrum (TSS 143) / GRETIL / Wikisource"
      }
    ],
    "verificationMeta": {
      "editionName": "TSS No. 143: Pāśupata Sūtra (GRETIL e-text & Sanskrit Wikisource)",
      "editorOrTranslator": "Pandit R. Ananthakrishna Sastri (1940) / GRETIL encoding",
      "publisherDetails": "Oriental Manuscripts Library, University of Travancore, Trivandrum (1940)",
      "volumePageRefs": "5 Adhyāyas (167 extant verified sūtras: 44+27+26+24+46)",
      "variantsAndRecensions": "GRETIL/TSS 143 skips index 5.29 between maheśvaraḥ (5.28) and śmaśānavāsī (5.30). Minor numbering differences exist against pratīka citations in later digests.",
      "verifiedScope": "All 167 extant sūtras (1.1–1.44, 2.1–2.27, 3.1–3.26, 4.1–4.24, 5.1–5.28, 5.30–5.47) individually verified with Padārtha, Hindi, English, and Kauṇḍinya Bhāṣya notes.",
      "incompleteScope": "None — full audit completed. Replaced superseded lumped entries (1.2–1.7, 1.18–1.20, 1.33–1.38) and corrected misattributed batch verses (old 1.40, 1.27, 5.33) and OCR typos (सद्योजातं, निर्माल्यम्, डुण्डुङ्कार, महानेषः)."
    }
  },
  "goraksha-shatakam": {
    "id": "goraksha-shatakam",
    "title": "Gorakṣa Śatakam",
    "sanskritTitle": "गोरक्ष शतकम्",
    "hindiTitle": "गोरक्ष शतकम् (महायोगी गोरक्षनाथ)",
    "category": "Tantra",
    "tradition": "Nāth Siddha Yoga Tradition",
    "realmId": "nath-shaiva",
    "sourceLanguage": "Sanskrit",
    "coverageStatus": "Complete Text",
    "coverageNote": "All 99 extant verified ślokas in the 101-verse Kaivalyadhama critical edition (GRETIL GorS₁; indices 81 & 95 are absent lacunae in that edition).",
    "relatedGranthaIds": [
      "siddha-siddhanta-paddhati",
      "hatha-yoga-pradipika"
    ],
    "era": "Medieval CE (Gorakṣanātha trad.)",
    "author": "Gorakṣanātha (attributed)",
    "summary": "Foundational hundred-verse Nāth yogic manual unveiling the path of breath, subtle centers, and liberation from worldly bondage.",
    "summaryHi": "नाथ योग परंपरा का प्रामाणिक शतक-ग्रंथ, जो आत्म-बोध और भव-पाश से मुक्ति हेतु विवेक की कुंजी प्रस्तुत करता है।",
    "alternateTitles": [
      "Gorakṣaśatakam",
      "गोरक्षशतकम्",
      "Gorakṣa Paddhati (Part 1)"
    ],
    "fullTextStatus": "Complete and Source Verified",
    "documentedTotalExtent": "99 extant ślokas in the 101-verse Kaivalyadhama critical numbering (indices 81 & 95 absent)",
    "openingInvocationNote": "Opens with Verse 1 (“Om gorakṣaśatakaṁ vakṣye bhavapāśavimuktaye...”).",
    "concludingPassageNote": "Closes at Verse 101 (“Bhavabhayavane vahnir muktisopānamārgataḥ...”).",
    "hindiTranslationProvenance": "Original editorial Hindi aligned to Nātha Siddha Sanskrit terminology.",
    "englishTranslationProvenance": "Original editorial English cross-checked against Kaivalyadhama (Kuvalayananda & Shukla) / GRETIL GorS₁.",
    "hindiTranslationAvailable": true,
    "chapterInventory": [
      {
        "section": "Verses 1–9",
        "title": "Invocation, Ṣaḍaṅga Yoga & Āsanas",
        "titleLocal": "मङ्गलाचरण एवं षडङ्ग योग",
        "documentedExtent": "9 verses",
        "importedCount": 9,
        "summary": "Opening vow, six limbs of Yoga, 84 seats (ṣoḍaśonaṁ śatam), Siddhāsana, and Padmāsana.",
        "status": "Complete"
      },
      {
        "section": "Verses 10–22",
        "title": "Cakras & 72,000 Nāḍīs",
        "titleLocal": "षट्चक्र एवं नाड़ी-विज्ञान",
        "documentedExtent": "13 verses",
        "importedCount": 13,
        "summary": "Ādhāra, Svādhiṣṭhāna, Maṇipūraka, kanda, ten principal nāḍīs, and Iḍā–Piṅgalā–Suṣumṇā.",
        "status": "Complete"
      },
      {
        "section": "Verses 23–31",
        "title": "Ten Vāyus & Awakening of Kuṇḍalinī",
        "titleLocal": "दश वायु एवं कुण्डलिनी",
        "documentedExtent": "9 verses",
        "importedCount": 9,
        "summary": "Five primary and five auxiliary winds, falcon/ball similes, and Kuṇḍalinī ascending Suṣumṇā.",
        "status": "Complete"
      },
      {
        "section": "Verses 32–39",
        "title": "Mudrās & Three Bandhas",
        "titleLocal": "मुद्रा एवं बन्ध",
        "documentedExtent": "8 verses",
        "importedCount": 8,
        "summary": "Mahāmudrā, Khecarī/Nabhomudrā, Uḍḍīyāna, Jālandhara, and Mūlabandha.",
        "status": "Complete"
      },
      {
        "section": "Verses 40–67",
        "title": "Prāṇāyāma, Viparītakaraṇī & Pratyāhāra",
        "titleLocal": "प्राणायाम एवं प्रत्याहार",
        "documentedExtent": "28 verses",
        "importedCount": 28,
        "summary": "Alternate-nostril rhythm, solar/lunar orbs, gentle safety rules, Viśuddha/Anāhata, and nectar poise.",
        "status": "Complete"
      },
      {
        "section": "Verses 68–75",
        "title": "Five Elemental Dhāraṇās",
        "titleLocal": "पञ्चभूत धारणा",
        "documentedExtent": "8 verses",
        "importedCount": 8,
        "summary": "Earth (Laṁ), Water (Vaṁ), Fire (Raṁ), Air (Yaṁ), and Space (Haṁ) concentrations.",
        "status": "Complete"
      },
      {
        "section": "Verses 76–88",
        "title": "Saguṇa & Nirguṇa Dhyāna",
        "titleLocal": "सगुण एवं निर्गुण ध्यान",
        "documentedExtent": "12 extant verses (v. 81 lacuna)",
        "importedCount": 12,
        "summary": "Cakra meditations ascending from Ādhāra to brow and boundless sky-like Self.",
        "status": "Complete"
      },
      {
        "section": "Verses 89–101",
        "title": "Upādhi-Tattva & Samarasa Samādhi",
        "titleLocal": "तत्त्व एवं समाधि सिद्धि",
        "documentedExtent": "12 extant verses (v. 95 lacuna)",
        "importedCount": 12,
        "summary": "Crystal analogy, samarasa unity (v. 94), Brahman absorption, and concluding vow (v. 101).",
        "status": "Complete"
      }
    ],
    "commentaryRefs": [
      {
        "title": "Nātha Siddha Tradition Gloss",
        "author": "Gorakṣanātha Lineage",
        "era": "c. 11th–14th Century CE",
        "notes": "Distinguishes the concise Kaivalyadhama 101-verse critical text from the expanded 200-verse Gorakṣapaddhati."
      }
    ],
    "editionRefs": [
      {
        "edition": "Gorakṣaśataka (Critical Edition, Kaivalyadhama, Lonavla)",
        "details": "Ed. Swami Kuvalayananda & S. A. Shukla (1958), encoded in GRETIL GorS₁.",
        "repository": "Kaivalyadhama Yoga Research Institute / GRETIL / Wikisource"
      }
    ],
    "verificationMeta": {
      "editionName": "Critical Gorakṣaśatakam (Kaivalyadhama / GRETIL GorS₁)",
      "editorOrTranslator": "Swami Kuvalayananda & S. A. Shukla (1958)",
      "publisherDetails": "Kaivalyadhama, Lonavla (cross-checked with Sanskrit Wikisource & GRETIL)",
      "volumePageRefs": "99 extant verified ślokas (1–80, 82–94, 96–101)",
      "variantsAndRecensions": "Verses 81 and 95 are absent lacunae in the Kaivalyadhama GorS₁ critical edition and are deliberately left uninvented. Expanded 200-verse Gorakṣapaddhati recensions are noted separately.",
      "verifiedScope": "All 99 extant verses verified sequentially with Padārtha, Hindi, English, and lineage gloss notes.",
      "incompleteScope": "None — full audit completed. Removed superseded non-canonical batch verses (old HYP-style v. 5/v. 21) and fixed OCR errors (षोडशोनं शतं, हरिताल, समस्तोपाधिविध्वंसि, Yonimadhye, Dugdhe)."
    }
  },
  "hatha-yoga-pradipika": {
    "id": "hatha-yoga-pradipika",
    "title": "Haṭha Yoga Pradīpikā",
    "sanskritTitle": "हठयोग प्रदीपिका",
    "hindiTitle": "हठयोग प्रदीपिका (स्वात्माराम योगी · नाथ परंपरा)",
    "category": "Tantra",
    "tradition": "Nāth Haṭha-Rāja Yoga",
    "realmId": "nath-shaiva",
    "sourceLanguage": "Sanskrit",
    "coverageStatus": "Complete Text",
    "coverageNote": "All 388 distinct verified ślokas across 4 Upadeśas (67 + 78 + 130 + 113) collated from sa.wikisource.org & Kaivalyadhama / Jyotsnā, with Padārtha, Hindi, English, and Jyotsnā notes.",
    "relatedGranthaIds": [
      "goraksha-shatakam",
      "siddha-siddhanta-paddhati"
    ],
    "era": "15th Century CE (Svātmārāma)",
    "author": "Yogī Svātmārāma",
    "summary": "Classic synthesis of the Nāth Haṭha tradition honoring Ādinātha Śiva, Matsyendranātha, and Gorakṣanātha as a stairway to Rāja Yoga.",
    "summaryHi": "आदिनाथ शिव, मत्स्येन्द्रनाथ और गोरक्षनाथ को समर्पित प्रसिद्ध हठयोग ग्रंथ, जो हठयोग को परम राजयोग की सीढ़ी बताता है।",
    "alternateTitles": [
      "Haṭhayogapradīpikā",
      "हठयोगप्रदीपिका",
      "Haṭha-Pradīpikā"
    ],
    "fullTextStatus": "Complete and Source Verified",
    "documentedTotalExtent": "388 distinct ślokas across 4 Upadeśas (Kaivalyadhama lists 389; WS 4.30/4.31 duplicate reconciled)",
    "openingInvocationNote": "Begins with Ādinātha salutation (“Śrī-ādināthāya namo’stu tasmai...”).",
    "concludingPassageNote": "Upadeśa 4 closes affirming that talk of wisdom without central-channel absorption and stillness is mere vanity (“Yāvan naiva praviśati...”).",
    "hindiTranslationProvenance": "Editorial Hindi grounded in Brahmānanda’s Jyotsnā Sanskrit ṭīkā.",
    "englishTranslationProvenance": "Editorial English following Sinh (Sacred Books of the Hindus Vol. 15, 1914 public domain) & Kaivalyadhama.",
    "hindiTranslationAvailable": true,
    "chapterInventory": [
      {
        "section": "Upadeśa 1",
        "title": "Āsana, Yama-Niyama, Diet & Lineage",
        "titleLocal": "प्रथम उपदेश · आसन (६७ श्लोक)",
        "documentedExtent": "67 verses",
        "importedCount": 67,
        "summary": "Invocation to Ādinātha, Siddha lineage, monastery rules, 15 Āsanas, Mitāhāra, and closing stanzas (hyp-1-67 groups the 4 concluding stanzas).",
        "status": "Complete"
      },
      {
        "section": "Upadeśa 2",
        "title": "Prāṇāyāma & Ṣaṭkarma",
        "titleLocal": "द्वितीय उपदेश · प्राणायाम एवं षट्कर्म (७८ श्लोक)",
        "documentedExtent": "78 verses",
        "importedCount": 78,
        "summary": "Nāḍī purification, six cleansing rites, and eight Kumbhakas culminating in Kevala Kumbhaka (all verbatim-verified).",
        "status": "Complete"
      },
      {
        "section": "Upadeśa 3",
        "title": "Mudrās, Bandhas & Kuṇḍalinī",
        "titleLocal": "तृतीय उपदेश · मुद्रा एवं बन्ध (१३० श्लोक)",
        "documentedExtent": "130 verses",
        "importedCount": 130,
        "summary": "Ten classical Mudrās, three Bandhas, Vajrolī/Amarolī, and Śakticālanī awakening Kuṇḍalinī (historical framing with safety notes).",
        "status": "Complete"
      },
      {
        "section": "Upadeśa 4",
        "title": "Samādhi, Laya, Śāmbhavī & Nādānusandhāna",
        "titleLocal": "चतुर्थ उपदेश · समाधि एवं नादानुसन्धान (११३ श्लोक)",
        "documentedExtent": "113 distinct verses",
        "importedCount": 113,
        "summary": "Rāja/Unmanī/Sahaja Samādhi, Śāmbhavī & Khecarī states, four Nāda stages, three knots, and Jīvanmukti.",
        "status": "Complete"
      }
    ],
    "commentaryRefs": [
      {
        "title": "Jyotsnā (ज्योत्स्ना)",
        "author": "Brahmānanda",
        "era": "19th Century CE",
        "notes": "Standard traditional Sanskrit commentary (Adyar Library edition)."
      }
    ],
    "editionRefs": [
      {
        "edition": "Haṭhayogapradīpikā with Jyotsnā (Adyar Library) & SBH Vol. XV (1914)",
        "details": "Swāmī Svātmārāma text in 4 Upadeśas (388 distinct verified ślokas collated against sa.wikisource.org).",
        "repository": "Adyar Library / Kaivalyadhama / sa.wikisource.org"
      }
    ],
    "verificationMeta": {
      "editionName": "sa.wikisource.org / Kaivalyadhama Critical Edition (1970) / Pancham Sinh SBH XV (1914)",
      "editorOrTranslator": "Swami Digambarji & Pt. R. G. Kokaje (Lonavla); Pancham Sinh (Allahabad 1914)",
      "publisherDetails": "Panini Office, Allahabad (1914) / Kaivalyadhama, Lonavla",
      "volumePageRefs": "All 4 Upadeśas complete: 67 + 78 + 130 + 113 = 388 distinct verified ślokas",
      "variantsAndRecensions": "Later compilation manuscripts expand to 10 chapters by absorbing Śivasaṁhitā/Yogabīja material; 4-Upadeśa critical recension followed. Upadeśa 4 duplicate “pranaṣṭaśvāsaniśvāsaḥ” (WS 4.30/4.31) deduplicated; legacy hyp-4-2 misnumbering (which held 4.5) corrected; OCR fixes applied in Upadeśas 3–4 (ऊर्द्व्हास्यो→ऊर्ध्वास्यो, सूर्च्या→सूर्या, नैवोलभ्यते→नैवोपलभ्यते, परमातेति→परमात्मेति, दुन्धुभि→दुन्दुभि, यावद्विदुर्न→यावद्बिन्दुर्न).",
      "verifiedScope": "All 388 distinct ślokas verified verbatim across all 4 Upadeśas with Padārtha, Hindi, English, and Jyotsnā commentary notes.",
      "incompleteScope": "None — full 4-Upadeśa audit completed."
    }
  },
  "unmai-vilakkam": {
    "id": "unmai-vilakkam",
    "title": "Unmai Vilakkam",
    "sanskritTitle": "उण्मै विलक्कम्",
    "hindiTitle": "उण्मै विलक्कम् (मनावाचगम कडन्दार)",
    "category": "Sutra",
    "tradition": "Shaiva Siddhanta (Meykaṇḍa Śāstra)",
    "realmId": "shaiva-siddhanta",
    "additionalRealmIds": [
      "tamil-shaiva"
    ],
    "sourceLanguage": "Tamil",
    "coverageStatus": "Complete Text",
    "coverageNote": "All 55/55 canonical Tamil veṇpā stanzas verified (Kāppu + Special Pāyiram + 53 core dialogue veṇpās, incl. Naṭarāja at exact v. 36), with editorial Sanskrit, IAST, Hindi, English, Padārtha, and concise Siddhānta glosses.",
    "extentNote": "53 Veṇpā quatrains · Question-and-answer primer by Meykaṇḍa’s disciple",
    "hindiTranslationAvailable": true,
    "philosophicalOverviewEn": "Known as “The Exposition of Truth,” Unmai Vilakkam distills the entire Āgamic metaphysics of Shaiva Siddhānta—36 Tattvas, three Malas, Naṭarāja’s dance of five cosmic acts, and the esoteric order of the Pañcākṣara—into fifty-three memorable Tamil Veṇpā stanzas.",
    "philosophicalOverviewHi": "मनवाचकम् कडन्दार द्वारा रचित ५३ तमिल वेणपा छंदों का यह संक्षिप्त ग्रंथ आगम तत्व, नटराज-नृत्य और पंचाक्षर साधना को अत्यंत स्पष्ट रूप से समझाता है।",
    "chapterStructure": [
      {
        "section": "Verses 1–2",
        "title": "Invocation & Purpose of the Treatise",
        "titleLocal": "காப்பு மற்றும் நுதலிய பொருள்",
        "summary": "States that this brief work faithfully mirrors the essence of the Āgamas without omission.",
        "hasDigitizedSample": true
      },
      {
        "section": "Verses 3–22",
        "title": "The 36 Tattvas & Three Malas",
        "titleLocal": "தத்துவங்களின் விளக்கம்",
        "summary": "Categorizes Ātma Tattvas (24), Vidyā Tattvas (7), and Śiva Tattvas (5) alongside Āṇava, Māyā, and Karma."
      },
      {
        "section": "Verses 23–39",
        "title": "Naṭarāja & Pañcākṣara Symbolism",
        "titleLocal": "திருக்கூத்து மற்றும் திருவைந்தெழுத்து",
        "summary": "Decodes the cosmic dance of Śiva (Pañcakṛtya, Verse 35) and the sacred five syllables (Si-Vā-Ya-Na-Ma).",
        "hasDigitizedSample": true
      },
      {
        "section": "Verses 40–53",
        "title": "Advaita Mokṣa & Guru-Liṅga-Saṅgama",
        "titleLocal": "அத்துவித முத்தி",
        "summary": "Describes the state of liberation where the soul rests seamlessly in grace."
      }
    ],
    "commentaryRefs": [
      {
        "title": "Traditional Meykaṇḍa Glosses (Paṭurai / Urai)",
        "author": "C. S. Murugesa Mudaliar & Dharmapuram Scholars",
        "era": "Modern Classical Tradition",
        "notes": "Clear word-by-word Tamil and English annotations aligning each Veṇpā with Āgamic Tattva lists."
      }
    ],
    "editionRefs": [
      {
        "edition": "Tamil Wikisource & Shaivam.org Digital Archive",
        "details": "Complete Tamil Veṇpā edition accessible via the Meykaṇḍa Śāstras collection.",
        "repository": "ta.wikisource.org / shaivam.org"
      }
    ],
    "relatedWorkTitles": [
      "Śiva Jñāna Bodham",
      "Śivajñāna Siddhiyār",
      "Tiruvarutpayan"
    ],
    "relatedGranthaIds": [
      "shiva-jnana-bodham",
      "sivajnana-siddhiyar",
      "tiruvarutpayan"
    ],
    "migratedFromArchiveId": "cat-uv",
    "era": "13th c. CE",
    "author": "Manavācagam Kaḍandār",
    "summary": "Clear primer explaining the 36 Tattvas, Naṭarāja symbolism, and Pañcākṣara.",
    "summaryHi": "३६ तत्वों और नटराज प्रतीकवाद की सरल व्याख्या।",
    "sanskritTitleDisplay": "उण्मै विलक्कम्",
    "sanskritTranslationProvenance": "Faithful editorial Sanskrit prose rendering of Manavācakam Kaṭantār’s original Tamil veṇpā stanzas; not a historical Sanskrit source text. Original Tamil text is preserved internally.",
    "alternateTitles": [
      "உண்மை விளக்கம்",
      "Exposition of Truth",
      "उण्मै विलक्कम्"
    ],
    "fullTextStatus": "Complete and Source Verified",
    "documentedTotalExtent": "55 Tamil veṇpā stanzas (Kāppu + Special Pāyiram + 53 core dialogue veṇpās)",
    "openingInvocationNote": "Begins with Kāppu invocation to Gaṇapati (“Vaṇmaitarum ākamanūl vaitta poruḷ vaḻuvā...”), followed by Special Pāyiram (“Maṉ atikai vāḻum...”).",
    "concludingPassageNote": "Closes with v. 54 (“Vāḻntēṉ aruṭkaṭalē!...”) offering gratitude to Meykaṇḍa Nātha of Tiruveṇṇainallūr.",
    "hindiTranslationProvenance": "Original editorial Hindi aligned strictly to classical Tamil veṇpā grammar.",
    "englishTranslationProvenance": "Original editorial English aligned to Shaivam.org / Tamil Wikisource / Dharmapuram prints.",
    "chapterInventory": [
      {
        "section": "Kāppu & Pāyiram",
        "title": "Opening Invocation & Author Praise",
        "titleLocal": "காப்பு & சிறப்புப் பாயிரம்",
        "documentedExtent": "2 stanzas",
        "importedCount": 2,
        "summary": "Gaṇapati Kāppu (fixed incipit) and colophon praise of Manavācagam Kaṭantār.",
        "status": "Complete"
      },
      {
        "section": "Verses 2–4",
        "title": "Dialogue Opening & Six Questions",
        "titleLocal": "வினா-விடை தொடக்கம்",
        "documentedExtent": "3 stanzas",
        "importedCount": 3,
        "summary": "Authentic pupil address and roadmap of 6 core questions (fabricated uv-2/uv-3 replaced).",
        "status": "Complete"
      },
      {
        "section": "Verses 5–23",
        "title": "36 Tattvas, Āṇava & Karma",
        "titleLocal": "முப்பத்தாறு தத்துவங்கள்",
        "documentedExtent": "19 stanzas",
        "importedCount": 19,
        "summary": "24 Ātma + 7 Vidyā + 5 Śiva tattvas (incl. verified v. 21) plus āṇava and karma.",
        "status": "Complete"
      },
      {
        "section": "Verses 24–30",
        "title": "Nature of the Soul (Cit-Acit)",
        "titleLocal": "ஆன்ம சொரூபம்",
        "documentedExtent": "7 stanzas",
        "importedCount": 7,
        "summary": "Six-taste analogy and vowel “A” simile revealing soul and Lord.",
        "status": "Complete"
      },
      {
        "section": "Verses 31–39",
        "title": "Naṭarāja Dance & Five Cosmic Acts",
        "titleLocal": "திருக்கூத்து தரிசனம்",
        "documentedExtent": "9 stanzas",
        "importedCount": 9,
        "summary": "Pañcākṣara body map (v. 33 restored, duplicate removed) & fivefold dance (exact v. 36).",
        "status": "Complete"
      },
      {
        "section": "Verses 40–45",
        "title": "Pañcākṣara Recitation Method",
        "titleLocal": "திருவைந்தெழுத்து முறை",
        "documentedExtent": "6 stanzas",
        "importedCount": 6,
        "summary": "Subtle “Śivāya Namaḥ” order and mantra as essence of Vedas and Āgamas.",
        "status": "Complete"
      },
      {
        "section": "Verses 46–54",
        "title": "Advaita Mukti & Guru-Liṅga-Saṅgama",
        "titleLocal": "அத்துவித முத்தி & வழிபாடு",
        "documentedExtent": "9 stanzas",
        "importedCount": 9,
        "summary": "Moonlight-in-sun union, eternal triad in mukti, loving devotion, and closing gratitude.",
        "status": "Complete"
      }
    ],
    "verificationMeta": {
      "editionName": "Meykaṇḍa Śāstra Collection — Unmai Viḷakkam (Complete 55 Stanzas)",
      "editorOrTranslator": "Shaivam.org / Tamil Wikisource / Dharmapuram Adheenam classical prints",
      "publisherDetails": "Public-domain Tamil Śaiva Siddhānta editions (shaivam.org & ta.wikisource.org)",
      "volumePageRefs": "Complete: Kāppu (0), Pāyiram (1), and all 53 dialogue veṇpās (vv. 2–54)",
      "variantsAndRecensions": "Prints differ by +1/+2 numbering depending on whether Kāppu and Special Pāyiram are counted; this edition follows Shaivam.org exactly (Naṭarāja dance = v. 36, closing stanza = v. 54). Audit fixes applied: removed fabricated uv-2 & uv-3, removed duplicate Naṭarāja entry at uv-33, restored missing v. 21, and corrected wrong Kāppu incipit note (“Vaṉmīkar...” → “Vaṇmaitarum...”).",
      "verifiedScope": "All 55/55 stanzas complete with original Tamil text, editorial Sanskrit rendering, IAST transliteration, Hindi, English, Padārtha, and concise commentary.",
      "incompleteScope": "None — 100% complete across all sections."
    }
  },
  "tiruvarutpayan": {
    "id": "tiruvarutpayan",
    "title": "Tiruvarutpayan",
    "sanskritTitle": "तिरुवरुट्पयन्",
    "hindiTitle": "तिरुवरुट्पयन् (उमापति शिवाचार्य)",
    "category": "Sutra",
    "tradition": "Shaiva Siddhanta (Meykaṇḍa Śāstra)",
    "realmId": "shaiva-siddhanta",
    "additionalRealmIds": [
      "tamil-shaiva"
    ],
    "sourceLanguage": "Tamil",
    "coverageStatus": "Complete Text",
    "coverageNote": "All 100/100 canonical Tamil kuṟaḷ-veṇpā couplets verified across all 10 chapters (Adhikārams 1–10), with editorial Sanskrit, IAST, Hindi, English, Padārtha, and concise Siddhānta glosses.",
    "extentNote": "10 Adhikārams (chapters) · 100 Kural Veṇpā couplets (Chapter 1 Complete here: 10/10)",
    "hindiTranslationAvailable": true,
    "philosophicalOverviewEn": "Composed in crisp Kural Veṇpā meter reminiscent of the Tirukkural, Tiruvarutpayan (“The Fruit of Divine Grace”) by Umāpati Śivācārya is one of the most distilled philosophical poems of Tamil Shaiva Siddhānta, tracing the soul’s journey from darkness (Iruḷ) into redeeming Grace (Aruḷ).",
    "philosophicalOverviewHi": "उमापति शिवाचार्य द्वारा रचित १०० तमिल सूत्र-दोहों वाला ‘तिरुवरुट्पयन्’ अज्ञान के अंधकार से ईश्वरीय अनुग्रह (अरुल्) के प्रकाश तक की संपूर्ण आध्यात्मिक यात्रा को संक्षिप्त व मार्मिक रूप में दर्शाता है।",
    "chapterStructure": [
      {
        "section": "Chapter 1 (1–10)",
        "title": "Patimutu Nilai (Supreme Nature of the Lord) — Complete Chapter",
        "titleLocal": "பதிமுது நிலை (முழு அதிகாரம் 1–10)",
        "summary": "All 10 couplets establishing Śiva’s omnipresent consciousness, inseparability from Grace, creation-preservation-dissolution, and inner presence.",
        "hasDigitizedSample": true
      },
      {
        "section": "Chapter 2 (11–20)",
        "title": "Uyiravai Nilai (Nature of the Soul)",
        "titleLocal": "உயிரவை நிலை",
        "summary": "Examines the plight of souls enveloped in primordial darkness (Āṇava)."
      },
      {
        "section": "Chapters 3–5 (21–50)",
        "title": "Iruḷmala, Aruḷatu & Aruḷuru Nilai",
        "titleLocal": "இருள்மல, அருளது, அருளுரு நிலை",
        "summary": "How darkness obscures knowledge, how Grace operates secretly, and how the Guru manifests Grace in form."
      },
      {
        "section": "Chapters 6–10 (51–100)",
        "title": "Aṟiyum Neṟi, Pañcākṣara & Aṇaintōr Taṉmai",
        "titleLocal": "அறியும் நெறி முதல் அணைந்தோர் தன்மை வரை",
        "summary": "Path of realization, inner meaning of the five syllables, and the luminous freedom of those united with Grace."
      }
    ],
    "commentaryRefs": [
      {
        "title": "Rev. G. U. Pope English Translation & Notes (1900)",
        "author": "G. U. Pope (with classical Tamil glosses)",
        "era": "1900 CE (Tiruvācagam Appendix)",
        "notes": "Classic historical English rendering accompanying traditional Tamil commentaries."
      }
    ],
    "editionRefs": [
      {
        "edition": "Tamil Wikisource & Shaivam.org Edition",
        "details": "Complete 100-couplet Tamil text across all 10 chapters.",
        "repository": "ta.wikisource.org / shaivam.org"
      }
    ],
    "relatedWorkTitles": [
      "Śivaprakāśam",
      "Śiva Jñāna Bodham",
      "Tiruvācagam"
    ],
    "relatedGranthaIds": [
      "sivaprakasam",
      "shiva-jnana-bodham",
      "unmai-vilakkam"
    ],
    "migratedFromArchiveId": "cat-tvp",
    "era": "14th c. CE",
    "author": "Umāpati Śivācārya",
    "summary": "One hundred concise Tamil couplets examining divine grace (Aruḷ).",
    "summaryHi": "ईश्वरीय अनुग्रह (अरुल्) पर आधारित १०० तमिल सूत्र।",
    "sanskritTitleDisplay": "तिरुवरुट्पयन्",
    "sanskritTranslationProvenance": "Faithful editorial Sanskrit prose rendering of Umāpati Śivācārya’s original Tamil kuṟaḷ veṇpā couplets; not a historical Sanskrit source text. Original Tamil text is preserved internally.",
    "alternateTitles": [
      "திருவருட்பயன்",
      "Fruit of Divine Grace",
      "तिरुवरुट्पयन्"
    ],
    "fullTextStatus": "Complete and Source Verified",
    "documentedTotalExtent": "100 Tamil kuṟaḷ-veṇpā couplets organized across 10 chapters (10 verses per chapter)",
    "openingInvocationNote": "Begins directly with Chapter 1 (Patimutu-nilai, v. 1.1: “Akara uyir pōl aṟivāki eṅkum...”).",
    "concludingPassageNote": "Closes with Chapter 10 (Aṇaintōr-taṉmai, v. 10.10 / kuṟaḷ 100: “Kaḷḷat talaivar tuyarkarutit...”) honoring overflowing compassion.",
    "hindiTranslationProvenance": "Original editorial Hindi aligned strictly to classical Tamil kuṟaḷ grammar and Siddhānta glosses.",
    "englishTranslationProvenance": "Original editorial English aligned to classical Tamil editions (Shaivam.org / Tamil Wikisource; public-domain G. U. Pope 1900 reference).",
    "chapterInventory": [
      {
        "section": "Ch. 1 (1–10)",
        "title": "Patimutu-nilai (Nature of the Supreme)",
        "titleLocal": "பதிமுதுநிலை",
        "documentedExtent": "10 couplets",
        "importedCount": 10,
        "summary": "Śiva as omnipresent Consciousness, inseparable from Grace.",
        "status": "Complete"
      },
      {
        "section": "Ch. 2 (11–20)",
        "title": "Uyiravai-nilai (Condition of Souls)",
        "titleLocal": "உயிரவைநிலை",
        "documentedExtent": "10 couplets",
        "importedCount": 10,
        "summary": "Taxonomy and plight of souls veiled by āṇava-mala (mismatched 2.1 replaced).",
        "status": "Complete"
      },
      {
        "section": "Ch. 3 (21–30)",
        "title": "Irulmala-nilai (Nature of Spiritual Darkness)",
        "titleLocal": "இருள்மலநிலை",
        "documentedExtent": "10 couplets",
        "importedCount": 10,
        "summary": "Obscuring nature of primordial darkness and Māyā as night-lamp.",
        "status": "Complete"
      },
      {
        "section": "Ch. 4 (31–40)",
        "title": "Aruḷatu-nilai (Nature of Divine Grace)",
        "titleLocal": "அருளதுநிலை",
        "documentedExtent": "10 couplets",
        "importedCount": 10,
        "summary": "Grace shining ceaselessly beside souls like daylight.",
        "status": "Complete"
      },
      {
        "section": "Ch. 5 (41–50)",
        "title": "Aruḷuru-nilai (Grace as Guru)",
        "titleLocal": "அருளுருநிலை",
        "documentedExtent": "10 couplets",
        "importedCount": 10,
        "summary": "Unseen Grace manifesting compassionately in human Guru form.",
        "status": "Complete"
      },
      {
        "section": "Ch. 6 (51–60)",
        "title": "Aṟiyu-neṟi (The Path of Realization)",
        "titleLocal": "அறியுநெறி",
        "documentedExtent": "10 couplets",
        "importedCount": 10,
        "summary": "Six eternal truths, equanimity (iruvinai-oppu), and crystal simile.",
        "status": "Complete"
      },
      {
        "section": "Ch. 7 (61–70)",
        "title": "Uyir-viḷakkam (Illumination of the Soul)",
        "titleLocal": "உயிர்விளக்கம்",
        "documentedExtent": "10 couplets",
        "importedCount": 10,
        "summary": "Cool shade of awareness and dissolving inner illusions.",
        "status": "Complete"
      },
      {
        "section": "Ch. 8 (71–80)",
        "title": "Iṉpuṟu-nilai (State of Supreme Bliss)",
        "titleLocal": "இன்புறுநிலை",
        "documentedExtent": "10 couplets",
        "importedCount": 10,
        "summary": "Advaitic union beyond one and two, culminating in pure love.",
        "status": "Complete"
      },
      {
        "section": "Ch. 9 (81–90)",
        "title": "Añceḻuttu-aruḷ-nilai (Grace of the Five Syllables)",
        "titleLocal": "அஞ்செழுத்தருள்நிலை",
        "documentedExtent": "10 couplets",
        "importedCount": 10,
        "summary": "Subtle Pañcākṣara (“Śivāya Namaḥ”) centered on “vā-śi”.",
        "status": "Complete"
      },
      {
        "section": "Ch. 10 (91–100)",
        "title": "Aṇaintōr-taṉmai (Nature of the Liberated)",
        "titleLocal": "அணைந்தோர்தன்மை",
        "documentedExtent": "10 couplets",
        "importedCount": 10,
        "summary": "Serene freedom and overflowing compassion of jīvanmuktas.",
        "status": "Complete"
      }
    ],
    "verificationMeta": {
      "editionName": "Meykaṇḍa Śāstra Collection — Tiruvaruṭpayaṉ (Complete 10 Adhikārams / 100 Kuṟaḷs)",
      "editorOrTranslator": "Traditional Tamil Editions (Shaivam.org / Tamil Wikisource) · G. U. Pope (1900 public-domain reference)",
      "publisherDetails": "Public-domain digital editions (ta.wikisource.org & shaivam.org) / Dharmapuram Adheenam tradition",
      "volumePageRefs": "Complete: Chapters 1–10 (all 100/100 couplets, vv. 1.1–10.10)",
      "variantsAndRecensions": "Minor orthographic variations in sandhi splits across Jaffna, Dharmapuram, and Pope (1900) editions. Audit fixes applied: replaced mismatched tvp-2-1 (“பின்னை நிகழும்...”) with authentic 2.1 (“பிறந்தநாள் மேலும்...”); verified vv. 33, 39 (பூசை), 42, 43, 46 (விடம்நகுலம்), and 81 against Shaivam.org & Tamil Wikisource.",
      "verifiedScope": "All 10 chapters (100/100 couplets) complete with original Tamil text, editorial Sanskrit rendering, IAST transliteration, Hindi, English, Padārtha, and concise Siddhānta commentary.",
      "incompleteScope": "None — 100% complete across all 10 chapters."
    }
  },
  "kirana-agama": {
    "id": "kirana-agama",
    "title": "Kiraṇa Āgama (Kiraṇatantra)",
    "sanskritTitle": "किरणागमः (विद्यापादः)",
    "hindiTitle": "किरणागम (विद्यापाद · पटल १–६)",
    "category": "Agama",
    "tradition": "28 Śaiva Āgamas · Rudra Āgama Group",
    "realmId": "agama-tantra",
    "additionalRealmIds": [
      "shaiva-siddhanta"
    ],
    "sourceLanguage": "Sanskrit",
    "coverageStatus": "Selected Primary Passages",
    "coverageNote": "Complete Vidyāpāda (Paṭalas 1–6: all 169 canonical ślokas plus 4 preserved commentary-aligned baseline entries = 173 entries) verified against GRETIL / Muktabodha e-text (Devakottai 1932 & Goodall 1998 critical Vidyāpāda).",
    "relatedGranthaIds": [
      "shiva-jnana-bodham",
      "vijnana-bhairava",
      "kamika-agama"
    ],
    "era": "Early Medieval CE",
    "author": "Classical Rudra Āgama Corpus",
    "summary": "One of the principal twenty-eight Śaiva Āgamas; its Vidyāpāda investigates Pati, Paśu, Pāśa, bindu, and liberating knowledge (rays dispelling darkness).",
    "summaryHi": "२८ मूल शैव आगमों में प्रमुख रुद्र आगम, जिसका संपूर्ण विद्यापाद (पटल १–६) अज्ञान के अंधकार को भेदने वाली ज्ञान-किरणों द्वारा पति-पशु-पाश, मल और मोक्ष का निरूपण करता है।",
    "alternateTitles": [
      "Kiraṇatantra",
      "किरणागमः / किरणतन्त्रम्",
      "Kiraṇa Mahātantra"
    ],
    "fullTextStatus": "Original Text Partially Imported",
    "documentedTotalExtent": "4 Pādas (Vidyā, Kriyā, Yoga, Caryā) — Vidyāpāda Paṭalas 1–6 complete (169 ślokas); remaining Kriyā/Yoga/Caryā Pādas survive only in manuscript & print fragments not digitized here",
    "openingInvocationNote": "Vidyāpāda Paṭala 1 opens with Garuḍa questioning Bhagavān Śiva atop Kailāsa on the root of bondage and creation.",
    "concludingPassageNote": "Vidyāpāda Paṭala 6 closes expounding the nature of Bindu, Śuddhādhvan, and liberating knowledge.",
    "hindiTranslationProvenance": "Original editorial Hindi aligned strictly to the canonical Sanskrit ślokas and Bhaṭṭa Rāmakaṇṭha’s Kiraṇavṛtti.",
    "englishTranslationProvenance": "Editorial philosophical English preserved on baseline entries; newly expanded Vidyāpāda ślokas provide Devanāgarī Sanskrit & Hindi arth.",
    "hindiTranslationAvailable": true,
    "chapterInventory": [
      {
        "section": "1. Vidyāpāda (Paṭalas 1–6)",
        "title": "Doctrines of Pati, Paśu, Pāśa, Mala, Māyā & Bindu",
        "titleLocal": "विद्यापाद (पटल १–६ पूर्ण)",
        "documentedExtent": "6 paṭalas (169 ślokas)",
        "importedCount": 173,
        "summary": "All 169 ślokas of Vidyāpāda Paṭalas 1–6 complete (+ 4 preserved baseline variants).",
        "status": "Complete"
      },
      {
        "section": "2–4. Kriyā, Yoga & Caryā",
        "title": "Dīkṣā Rituals, Yoga & Initiate Conduct",
        "titleLocal": "क्रिया, योग व चर्या पाद",
        "documentedExtent": "50+ paṭalas",
        "importedCount": 0,
        "summary": "Temple architecture, initiation rites, yogic restraint, and ethical duties (pending digital witness availability).",
        "status": "Pending Import"
      }
    ],
    "commentaryRefs": [
      {
        "title": "Kiraṇavṛtti (किरणवृत्ति)",
        "author": "Bhaṭṭa Rāmakaṇṭha II",
        "era": "10th Century CE",
        "notes": "Monumental dualist Śaiva Siddhānta Sanskrit commentary on Vidyāpāda."
      },
      {
        "title": "Kiraṇapaddhati",
        "author": "Tryambakaśambhu",
        "era": "Medieval Siddhānta Tradition",
        "notes": "Exposition cited in early Nepalese/South Indian ritual manuals."
      }
    ],
    "editionRefs": [
      {
        "edition": "Devakottai Grantha Edition (1932) & IFP/EFEO Critical Edition of Vidyāpāda 1–6 (Dominic Goodall, 1998)",
        "details": "Collates Nepalese dated witness NAK 5-893 (923/924 CE) with South Indian Grantha MSS (GRETIL sa_kiraNatantra1-6).",
        "repository": "IFP/EFEO Pondicherry / GRETIL / Śivāgama Siddhānta Paripālana Saṅgha"
      }
    ],
    "verificationMeta": {
      "editionName": "Kiraṇatantra Vidyāpāda 1–6 (IFP-EFEO Critical Edition 1998 / Devakottai 1932)",
      "editorOrTranslator": "Dominic Goodall (IFP/EFEO 1998); T. R. Pañcāpageśa Śivācārya (Devakottai)",
      "publisherDetails": "IFP & EFEO, Pondicherry / Śivāgama Siddhānta Paripālana Saṅgha",
      "volumePageRefs": "Vidyāpāda Paṭalas 1–6 Complete (169 canonical ślokas + 4 preserved baseline entries = 173 total)",
      "manuscriptRefs": "Physical witness NAK 5-893 / NGMPP A 40/3 (923/924 CE) indexed separately in Manuscript Archive.",
      "variantsAndRecensions": "Nepalese 924 CE codex N preserves archaic readings distinct from later South Indian Grantha transmissions; baseline entries kir-1-14, 1-16, 1-19, 2-1 preserved verbatim alongside canonical -mula counterparts.",
      "verifiedScope": "Vidyāpāda Paṭalas 1–6 (169/169 ślokas) imported in full with Devanāgarī Sanskrit & Hindi arth.",
      "incompleteScope": "Kriyā, Yoga & Caryā Pādas (Paṭalas 7+) pending verified digital text availability."
    }
  },
  "sivajnana-siddhiyar": {
    "id": "sivajnana-siddhiyar",
    "title": "Śivajñāna Siddhiyār",
    "sanskritTitle": "शिवज्ञान सिद्धियार्",
    "hindiTitle": "शिवज्ञान सिद्धियार् (அருள்நந்தி சிவாசாரியார்)",
    "category": "Sutra",
    "tradition": "Shaiva Siddhanta (Meykaṇḍa Śāstra)",
    "realmId": "shaiva-siddhanta",
    "additionalRealmIds": [
      "tamil-shaiva"
    ],
    "sourceLanguage": "Tamil",
    "coverageStatus": "Complete Text",
    "coverageNote": "Complete text: all 628/628 unique canonical stanzas — Kāppu (1) + Parapakkam (300) + Supakkam (327) — plus 3 preserved baseline summary entries (= 631 reader entries total), with Sanskrit prose rendering & Hindi arth.",
    "extentNote": "Parapakkam (301 verses) & Supakkam (328 verses) · Tamil Viruttam meter (Complete)",
    "hindiTranslationAvailable": true,
    "philosophicalOverviewEn": "Composed by Aruḷnandi Śivācārya, the premier disciple of Meykaṇḍa Deva, Śivajñāna Siddhiyār is the grand comprehensive treatise of Tamil Śaiva Siddhānta—refuting fourteen rival Indian philosophies in Parapakkam before expounding the twelve Sūtras of Śivajñāna Bodham in Supakkam.",
    "philosophicalOverviewHi": "मय्कण्डदेव के प्रमुख शिष्य अरुळ्नन्दि शिवाचार्य द्वारा रचित ‘शिवज्ञान सिद्धियार्’ तमिल शैव सिद्धांत का सबसे विशाल प्रमाणिक ग्रंथ है—जिसके परपक्ष में १४ दार्शनिक मतों की समीक्षा व सुपक्ष में १२ सूत्रों का विस्तृत प्रतिपादन है।",
    "chapterStructure": [
      {
        "section": "Pāyiram & Parapakkam (1–301)",
        "title": "Refutation of 14 Philosophical Schools",
        "titleLocal": "பாயிரம் & பரபக்கம் (1–301)",
        "summary": "Kāppu, Pāyiram invocations, and systematic examination of Lokāyata, Bauddha, Jaina, Mīmāṁsā, Śabdabrahmavāda, Māyāvāda, Sāṅkhya, and Pāñcarātra.",
        "hasDigitizedSample": true
      },
      {
        "section": "Supakkam · Pāyiram & Aḷavai (2–20)",
        "title": "Invocation & Pramāṇaviyal (Epistemology)",
        "titleLocal": "சுபக்கம் · பாயிரம் & அளவை",
        "summary": "Benedictions and rigorous Siddhānta epistemology of Pratyakṣa, Anumāna, and Āgama.",
        "hasDigitizedSample": true
      },
      {
        "section": "Supakkam · Sūtras 1–6 (21–248)",
        "title": "Ilakkaṇaviyal (Ontology of Pati, Paśu, Pāśa)",
        "titleLocal": "இலக்கணவியல் (சூத்திரம் 1–6)",
        "summary": "Cosmological proof of God, Advaita relation, karma & māyā, soul nature, 36 tattvas, and divine grace.",
        "hasDigitizedSample": true
      },
      {
        "section": "Supakkam · Sūtras 7–12 (249–328)",
        "title": "Sādhanaviyal & Payaniyal (Path & Liberation)",
        "titleLocal": "சாதனவியல் & பயனியல் (சூத்திரம் 7–12)",
        "summary": "Dīkṣā, Caryā–Kriyā–Yoga–Jñāna, Pañcākṣara meditation, Jīvanmukti, and eternal service.",
        "hasDigitizedSample": true
      }
    ],
    "commentaryRefs": [
      {
        "title": "Śivajñāna Siddhiyār Urai (ஆறு உரைகள்)",
        "author": "Śivāgra Yogin, Maraijñāna Deśikar, Nirambavaḻagiyar & Śivajñāna Yogī",
        "era": "16th–18th Century CE",
        "notes": "Six classical Tamil commentaries expounding every viruttam stanza of Parapakkam and Supakkam."
      },
      {
        "title": "J. M. Nallaswami Pillai Edition & Translation",
        "author": "J. M. Nallaswami Pillai",
        "era": "1913 CE",
        "notes": "Public-domain English & Tamil reference edition from Meykandan Press, Madras."
      }
    ],
    "editionRefs": [
      {
        "edition": "Project Madurai #0255 / Shaivam.org / Tamil Virtual Academy",
        "details": "Complete Parapakkam (301) and Supakkam (328) Tamil viruttam corpus with OCR-verified Shaivam.org cross-checks.",
        "repository": "shaivam.org / Project Madurai / Tamil Virtual Academy"
      }
    ],
    "relatedWorkTitles": [
      "Śiva Jñāna Bodham",
      "Śivaprakāśam",
      "Unmai Vilakkam"
    ],
    "relatedGranthaIds": [
      "shiva-jnana-bodham",
      "sivaprakasam",
      "unmai-vilakkam"
    ],
    "migratedFromArchiveId": "cat-sjs",
    "era": "13th c. CE",
    "author": "Aruḷnandi Śivācārya",
    "summary": "Expansive Tamil verse exposition of the Śiva Jñāna Bodham.",
    "summaryHi": "शिवज्ञान बोधम् का विस्तृत दार्शनिक भाष्य।",
    "sanskritTitleDisplay": "शिवज्ञान सिद्धियार्",
    "sanskritTranslationProvenance": "Faithful editorial Sanskrit prose rendering of Aruḷnandi Śivācārya’s original Tamil viruttam stanzas; not a historical Sanskrit source text. Original Tamil text is preserved internally.",
    "alternateTitles": [
      "Civañāṉa Cittiyār",
      "சிவஞான சித்தியார்",
      "Siddhiyār"
    ],
    "fullTextStatus": "Complete and Source Verified",
    "documentedTotalExtent": "628 unique canonical Tamil viruttam stanzas: Kāppu (1) + Parapakkam (300) + Supakkam (327 unique beyond Kāppu) + 3 preserved thematic entries (= 631 total entries)",
    "openingInvocationNote": "Begins with Pāyiram Kāppu praising Gaṇapati (“Oru kōṭṭaṉ iru ceviyaṉ...”).",
    "concludingPassageNote": "Supakkam closes at Sūtra 12 (v. 328) celebrating Guru-kṛpā by touch, thought, and gaze.",
    "hindiTranslationProvenance": "Original editorial Hindi aligned directly to the Tamil viruttam stanzas and classical Siddhānta glosses.",
    "englishTranslationProvenance": "Editorial English preserved on baseline verses; newly expanded corpus pairs Sanskrit prose rendering & Hindi arth.",
    "chapterInventory": [
      {
        "section": "Parapakkam (1–301)",
        "title": "Kāppu, Pāyiram & Refutation of 14 Schools",
        "titleLocal": "காப்பு & பரபக்கம் (301 பாடல்கள்)",
        "documentedExtent": "301 stanzas",
        "importedCount": 301,
        "summary": "Kāppu, Pāyiram, Lokāyata, 4 Bauddha, Jaina, Ājīvika, Bhaṭṭa, Prabhākara, Śabdabrahmavāda, Māyāvāda, Bhāskara, Sāṅkhya, and Pāñcarātra.",
        "status": "Complete"
      },
      {
        "section": "Supakkam (2–186)",
        "title": "Pāyiram, Aḷavai & Sūtras 1–2",
        "titleLocal": "சுபக்கம் · பாயிரம், அளவை & சூத்திரம் 1–2",
        "documentedExtent": "185 unique canonical + 3 legacy entries",
        "importedCount": 188,
        "summary": "Pramāṇa epistemology, cosmological proofs, Advaita relation, karma & 36 tattvas.",
        "status": "Complete"
      },
      {
        "section": "Supakkam (187–328)",
        "title": "Sūtras 3–12 (Ātma, Grace, Path & Jīvanmukti)",
        "titleLocal": "சுபக்கம் · சூத்திரம் 3–12 (142 பாடல்கள்)",
        "documentedExtent": "142 stanzas",
        "importedCount": 142,
        "summary": "Soul proofs, five avasthās, Pañcākṣara, Dīkṣā, Caryā–Kriyā–Yoga–Jñāna, and Jīvanmukti.",
        "status": "Complete"
      }
    ],
    "verificationMeta": {
      "editionName": "Meykaṇḍa Śāstra Collection — Śivajñāna Siddhiyār (Complete Parapakkam & Supakkam)",
      "editorOrTranslator": "Shaivam.org / Project Madurai #0255 / J. M. Nallaswami Pillai (1913)",
      "publisherDetails": "Public-domain Tamil Śaiva Siddhānta editions / Dharmapuram Adheenam",
      "volumePageRefs": "Complete: 628 unique canonical stanzas + 3 preserved baseline thematic entries = 631 total entries",
      "variantsAndRecensions": "Supakkam 1 duplicates Kāppu (`sjs-kappu`) and is deduplicated so every stanza appears once without loss; OCR fixes verified against Shaivam.org applied in P-43, P-45, P-50, P-53, P-90, P-248, and S-80.",
      "verifiedScope": "All 628 unique canonical stanzas complete with original Tamil text, editorial Sanskrit rendering, and Hindi arth.",
      "incompleteScope": "None — 100% complete across Parapakkam and Supakkam."
    }
  },
  "sivaprakasam": {
    "id": "sivaprakasam",
    "title": "Śivaprakāśam",
    "sanskritTitle": "शिवप्रकाशम्",
    "hindiTitle": "शिवप्रकाशम् (उमापति शिवाचार्य)",
    "category": "Sutra",
    "tradition": "Shaiva Siddhanta (Meykaṇḍa Śāstra)",
    "realmId": "shaiva-siddhanta",
    "additionalRealmIds": [
      "tamil-shaiva"
    ],
    "sourceLanguage": "Tamil",
    "coverageStatus": "Complete Text",
    "coverageNote": "Complete text: all 101/101 canonical stanzas (Kāppu 0 + Verses 1–100) plus 3 preserved baseline counterparts (= 104 reader entries total), with editorial Sanskrit prose & Hindi arth.",
    "extentNote": "100 Viruttam verses + Kāppu · Systematic doctrinal summary in Tamil (Complete)",
    "hindiTranslationAvailable": true,
    "philosophicalOverviewEn": "Composed by Umāpati Śivācārya in 100 lucid Tamil viruttam verses, Śivaprakāśam (‘The Light of Śiva’) is the premier systematic manual of Śaiva Siddhānta synthesizing the 36 tattvas, three malas, ten kāryas of the soul, and the bliss of non-dual Advaita liberation.",
    "philosophicalOverviewHi": "उमापति शिवाचार्य द्वारा रचित १०० तमिल छंदों वाला ‘शिवप्रकाशम्’ शैव सिद्धांत का सुव्यवस्थित सार-ग्रंथ है, जो ३६ तत्व, तीन मल, दश कार्य और अद्वैत मोक्ष का स्पष्ट प्रतिपादन करता है।",
    "chapterStructure": [
      {
        "section": "Kāppu & Pāyiram (0–12)",
        "title": "Invocation & Lineage of Meykaṇḍa",
        "titleLocal": "காப்பு & பாயிரம் (0–12)",
        "summary": "Praises Gaṇapati, Naṭarāja, and the Santāna Ācārya lineage, presenting 100 verses beyond dogma.",
        "hasDigitizedSample": true
      },
      {
        "section": "Potu Adhikāram (13–50)",
        "title": "General Principles of Pati, Paśu & Pāśa",
        "titleLocal": "பொதுவியல் (13–50)",
        "summary": "Exposition of Śiva-Śakti, 36 tattvas, āṇava, māyā, karma, and states of the soul.",
        "hasDigitizedSample": true
      },
      {
        "section": "Uṇmai Adhikāram (51–100)",
        "title": "True Realization, Daśakārya & Mukti",
        "titleLocal": "உண்மையியல் (51–100)",
        "summary": "Ten spiritual states (Daśakārya), Guru’s grace, Pañcākṣara, and non-dual union.",
        "hasDigitizedSample": true
      }
    ],
    "commentaryRefs": [
      {
        "title": "Śivaprakāśa Cittānta Urai (சிவபிரகாச உரை)",
        "author": "Cintāmaṇi / Madhurai Śivaprakāśar & Ilakkaṇam Citambara Nātha",
        "era": "17th–18th Century CE",
        "notes": "Classical Tamil commentaries mapping Potu and Uṇmai sections to Śivajñāna Bodham."
      },
      {
        "title": "H. R. Hoisington & K. Subramania Pillai Studies",
        "author": "H. R. Hoisington (1854 JAOS) / K. Subramania Pillai",
        "era": "19th–20th Century",
        "notes": "Public-domain English reference translations and annotations."
      }
    ],
    "editionRefs": [
      {
        "edition": "Tamil Wikisource / Shaivam.org / Project Madurai #0115",
        "details": "Complete 101 canonical stanzas (Kāppu + 1–100) verified across Dharmapuram Adheenam and Chennai library prints.",
        "repository": "ta.wikisource.org / shaivam.org / Project Madurai"
      }
    ],
    "relatedWorkTitles": [
      "Tiruvarutpayan",
      "Śivajñāna Siddhiyār",
      "Śiva Jñāna Bodham"
    ],
    "relatedGranthaIds": [
      "tiruvarutpayan",
      "sivajnana-siddhiyar",
      "shiva-jnana-bodham"
    ],
    "migratedFromArchiveId": "cat-spr",
    "era": "14th c. CE",
    "author": "Umāpati Śivācārya",
    "summary": "Systematic Tamil manual synthesizing Āgamic metaphysics and liberation.",
    "summaryHi": "शैव सिद्धांत के प्रमुख तत्वों का सुव्यवस्थित संग्रह।",
    "sanskritTitleDisplay": "शिवप्रकाशम्",
    "sanskritTranslationProvenance": "Faithful editorial Sanskrit prose rendering of Umāpati Śivācārya’s original Tamil viruttam stanzas; not a historical Sanskrit source text. Original Tamil text is preserved internally.",
    "alternateTitles": [
      "Civappirakācam",
      "சிவபிரகாசம்",
      "Light of Śiva"
    ],
    "fullTextStatus": "Complete and Source Verified",
    "documentedTotalExtent": "101 canonical Tamil viruttam stanzas (Kāppu + Verses 1–100) + 3 preserved baseline counterparts (= 104 reader entries total)",
    "openingInvocationNote": "Begins with Kāppu praising Vināyaka and Pāyiram praising Naṭarāja and Santāna Ācāryas.",
    "concludingPassageNote": "Closes at Verse 100 summarizing non-dual union beyond three states.",
    "hindiTranslationProvenance": "Original editorial Hindi grounded directly in the Tamil viruttam text.",
    "englishTranslationProvenance": "Editorial English preserved on baseline entries; newly expanded stanzas pair Sanskrit prose rendering & Hindi arth.",
    "chapterInventory": [
      {
        "section": "Kāppu & Pāyiram (0–12)",
        "title": "Invocation & Lineage",
        "titleLocal": "காப்பு & பாயிரம் (0–12)",
        "documentedExtent": "13 stanzas",
        "importedCount": 15,
        "summary": "Complete invocation and Pāyiram (+ preserved baseline spr-payiram & spr-10-mula/spr-10 pair).",
        "status": "Complete"
      },
      {
        "section": "Potu Adhikāram (13–50)",
        "title": "General Principles of Pati, Paśu & Pāśa",
        "titleLocal": "பொதுவியல் (13–50)",
        "documentedExtent": "38 stanzas",
        "importedCount": 39,
        "summary": "All 38 stanzas complete (+ preserved baseline spr-13).",
        "status": "Complete"
      },
      {
        "section": "Uṇmai Adhikāram (51–100)",
        "title": "True Illumination, Dīkṣā & Mukti",
        "titleLocal": "உண்மையியல் (51–100)",
        "documentedExtent": "50 stanzas",
        "importedCount": 50,
        "summary": "All 50 stanzas complete through v. 100.",
        "status": "Complete"
      }
    ],
    "verificationMeta": {
      "editionName": "Meykaṇḍa Śāstra Collection — Śivaprakāśam (Complete Kāppu + 100 Stanzas)",
      "editorOrTranslator": "Shaivam.org / Tamil Wikisource / Project Madurai #0115",
      "publisherDetails": "Public-domain Tamil Śaiva Siddhānta editions / Dharmapuram Adheenam",
      "volumePageRefs": "Complete: 101 canonical stanzas + 3 preserved baseline counterparts = 104 reader entries",
      "variantsAndRecensions": "Pāyiram opening follows Tamil Wikisource & Shaivam.org; baseline IDs spr-payiram, spr-1, spr-10, spr-13, and spr-89 preserved verbatim.",
      "verifiedScope": "All 101 canonical stanzas complete with original Tamil text, editorial Sanskrit rendering, and Hindi arth.",
      "incompleteScope": "None — 100% complete across Pāyiram, Potu, and Uṇmai."
    }
  },
  "tevaram": {
    "id": "tevaram",
    "title": "Tēvāram (Tirumurai 1–7)",
    "sanskritTitle": "தேவாரம் · तेवारम्",
    "hindiTitle": "तेवारम् (संबन्दर, अप्पर एवं सुन्दरर · सप्त तिरुमुरै)",
    "sanskritTitleDisplay": "तेवारम् (सप्त तिरुमुरै)",
    "category": "Stotra",
    "tradition": "Tirumurai 1–7 · Tamil Nāyanmār Canon",
    "realmId": "tamil-shaiva",
    "additionalRealmIds": [
      "shaiva-siddhanta"
    ],
    "sourceLanguage": "Tamil",
    "coverageStatus": "Selected Primary Passages",
    "coverageNote": "9 complete canonical pathikams across Sambandar (1.01, 1.02, 3.49), Appar (4.01, 4.11, 6.98), and Sundarar (7.01, 7.02, 7.100) — 94 full canonical stanzas (+ 2 preserved legacy entries = 96 entries) rendered into Devanagari Sanskrit & Hindi arth.",
    "relatedGranthaIds": [
      "tiruvacagam",
      "tirumantiram"
    ],
    "era": "7th–8th Century CE (Nāyanmār Trio)",
    "author": "Tirujñānasambandar, Tirunāvukkaracar (Appar) & Sundaramūrti Nāyaṉār",
    "summary": "Classic devotional Tamil hymnody of the three Nāyanmārs celebrating sacred Śiva temples across Tamil Nadu.",
    "summaryHi": "संत तिरुज्ञानसंबन्दर, अप्पर और सुन्दरर द्वारा रचित भक्ति-गीतों का महान संग्रह जो दक्षिण भारत के पावन शिव क्षेत्रों की महिमा गाता है।",
    "alternateTitles": [
      "தேவாரம் (திருமுறை 1–7)",
      "Mūvar Tēvāram",
      "First Seven Tirumurais"
    ],
    "fullTextStatus": "Original Text Partially Imported",
    "documentedTotalExtent": "796 Patikams (~8,236 Tamil verses) by Sambandar, Appar & Sundarar; 9 complete pathikams imported (96 entries)",
    "openingInvocationNote": "Tirumurai 1 opens at Tirubrahmapuram (Sīrkāḻi) Patikam 1.01.1 (“Tōṭuṭaiya ceviyaṉ...”).",
    "concludingPassageNote": "Tirumurai 7 closes with Sundarar’s Tirunottittānmalai Kailāsa ascent hymn (7.100.1–10).",
    "hindiTranslationProvenance": "Editorial Hindi and Devanagari Sanskrit rendered directly from Project Madurai Unicode Tamil critical texts.",
    "englishTranslationProvenance": "Editorial English preserved on baseline 5 verses; newly expanded pathikams present Sanskrit rendering & Hindi arth.",
    "hindiTranslationAvailable": true,
    "chapterInventory": [
      {
        "section": "Tirumurais 1–3",
        "title": "Tirujñānasambandar (Patikams 1.01, 1.02, 3.49 Complete)",
        "titleLocal": "तिरुज्ञानसंबन्दर (१.०१, १.०२, ३.४९)",
        "documentedExtent": "384 patikams (33 canonical stanzas + 2 baseline imported)",
        "importedCount": 35,
        "summary": "Complete 11-stanza hymns 1.01 (Tirubrahmapuram), 1.02 (Tiruppukalūr), and 3.49 (Namaccivāya Patikam).",
        "status": "Partial"
      },
      {
        "section": "Tirumurais 4–6",
        "title": "Tirunāvukkaracar / Appar (Patikams 4.01, 4.11, 6.98 Complete)",
        "titleLocal": "तिरुनावुक्करसर / अप्पर (४.०१, ४.११, ६.९८)",
        "documentedExtent": "312 patikams (30 canonical stanzas imported)",
        "importedCount": 30,
        "summary": "Complete 10-stanza hymns 4.01 (Kūṟṟāyiṉavāṟu), 4.11 (Coṟṟuṇai Vētiyaṉ), and 6.98 (Nām Ārkkum Kuṭiyallōm).",
        "status": "Partial"
      },
      {
        "section": "Tirumurai 7",
        "title": "Sundaramūrti Nāyaṉār (Patikams 7.01, 7.02, 7.100 Complete)",
        "titleLocal": "सुन्दरमूर्ति नायनार (७.०१, ७.०२, ७.१००)",
        "documentedExtent": "100 patikams (31 canonical stanzas imported)",
        "importedCount": 31,
        "summary": "Complete hymns 7.01 (Pittā Piṟai Cūṭi, 10 vv.), 7.02 (Tirupparaṅkuṉṟam, 11 vv.), and 7.100 (Kailāsa ascent, 10 vv.).",
        "status": "Partial"
      }
    ],
    "commentaryRefs": [
      {
        "title": "Digital Tēvāram Concordance & Dharmapuram Patikam Introductions",
        "author": "V. M. Subramanya Ayyar / François Gros / Jean-Luc Chevillard",
        "era": "IFP–EFEO Critical Series",
        "notes": "Provides musical paṇ (rāga) classifications and temple-geography apparatus."
      }
    ],
    "editionRefs": [
      {
        "edition": "Project Madurai Digital Tēvāram (pmuni0150, 0173, 0181, 0196, 0207, 0211) & IFP Pondicherry",
        "details": "Critical Unicode Tamil text of Tirumurais 1–7.",
        "repository": "Project Madurai / IFP–EFEO Pondicherry"
      }
    ],
    "verificationMeta": {
      "editionName": "Project Madurai Tēvāram Critical UTF-8 Etexts & IFP/EFEO Concordance",
      "editorOrTranslator": "Dr. K. Kalyanasundaram (Project Madurai) / IFP Pondicherry",
      "publisherDetails": "Project Madurai Digital Archive / Institut Français de Pondichéry",
      "volumePageRefs": "9 complete canonical pathikams (94 canonical stanzas + 2 preserved legacy = 96 entries) across Tirumurais 1, 3, 4, 6, and 7",
      "variantsAndRecensions": "All 5 baseline IDs (tev-1-1-1..4, tev-4-1-1) preserved verbatim; canonical 1.01.3–4 added cleanly alongside legacy placeholders.",
      "verifiedScope": "Patikams 1.01, 1.02, 3.49, 4.01, 4.11, 6.98, 7.01, 7.02, and 7.100 complete sequentially in Sanskrit (Devanagari) & Hindi.",
      "incompleteScope": "Remaining ~8,140 verses across Tirumurais 1–7 require staged multi-volume import."
    }
  },
  "tiruvacagam": {
    "id": "tiruvacagam",
    "title": "Tiruvācagam (Tirumurai 8)",
    "sanskritTitle": "திருவாசகம் · तिरुवाचगम्",
    "hindiTitle": "तिरुवाचगम् (माणिक्कवाचकर · अष्टम तिरुमुरै)",
    "sanskritTitleDisplay": "तिरुवाचगम् (अष्टम तिरुमुरै)",
    "category": "Stotra",
    "tradition": "Tirumurai 8 · Tamil Mystical Bhakti",
    "realmId": "tamil-shaiva",
    "additionalRealmIds": [
      "shaiva-siddhanta"
    ],
    "sourceLanguage": "Tamil",
    "coverageStatus": "Selected Primary Passages",
    "coverageNote": "8 complete core Tirumurai 8 hymns: Śivapurāṇam (all 95 lines), Tiruvempāvai (20 vv.), Tiru Ammāṉai (20 vv.), Tiruppaḷḷieḻucci (10 vv.), Kōyil Mūtta Tiruppatikam (10 vv.), Kōyil Tiruppatikam (10 vv.), Piṭitta Pattu (10 vv.), and Accōppatikam (12 vv.) — 112 entries total rendered into Devanagari Sanskrit & Hindi arth.",
    "relatedGranthaIds": [
      "tevaram",
      "tirumantiram"
    ],
    "era": "9th Century CE (Māṇikkavācakar)",
    "author": "Māṇikkavācakar",
    "summary": "Deeply intimate mystical Tamil hymns chronicling the soul’s awakening from separation into boundless Śiva-grace.",
    "summaryHi": "माणिक्कवाचकर की हृदयस्पर्शी रहस्यमय तमिल रचनाएँ, जो जीवात्मा के विरह से लेकर परम शिव-अनुग्रह में लीन होने तक की यात्रा गाती हैं।",
    "alternateTitles": [
      "திருவாசகம் (எட்டாம் திருமுறை)",
      "Eighth Tirumurai",
      "Sacred Utterances of Māṇikkavācakar"
    ],
    "fullTextStatus": "Original Text Partially Imported",
    "documentedTotalExtent": "51 hymns · 658 numbered units (8 complete core hymns imported = 112 entries)",
    "openingInvocationNote": "Opens with Śivapurāṇam (“Namaccivāya vāḻka! Nātaṉ tāḷ vāḻka!” — all 95 lines imported).",
    "concludingPassageNote": "Closes with Accōppatikam (“Mutti neṟi aṟiyāta mūrkkarōṭu muyalvēṉai...” — all 12 stanzas imported).",
    "hindiTranslationProvenance": "Editorial Hindi and Devanagari Sanskrit rendered directly from Project Madurai Unicode Tamil text.",
    "englishTranslationProvenance": "Editorial English preserved on baseline 4 verses; newly expanded hymns present Sanskrit rendering & Hindi arth.",
    "hindiTranslationAvailable": true,
    "chapterInventory": [
      {
        "section": "Hymn 1 (95 lines)",
        "title": "Śivapurāṇam (Complete)",
        "titleLocal": "शिवपुराणम् (१–९५ पङ्क्तयः)",
        "documentedExtent": "95 akaval lines",
        "importedCount": 19,
        "summary": "Complete 95-line opening invocation of Tiruvācagam (preserving 3 baseline strophes + 16 sequential continuation strophes).",
        "status": "Complete"
      },
      {
        "section": "Hymns 7–8",
        "title": "Tiruvempāvai & Tiru Ammāṉai (Complete)",
        "titleLocal": "तिरुवेम्पावै & तिरु अम्मानै (४० छन्द)",
        "documentedExtent": "40 stanzas (20 + 20)",
        "importedCount": 40,
        "summary": "Complete 20-stanza dawn song of Mārgaḻi (Tiruvempāvai) and 20-stanza ecstatic praise (Tiru Ammāṉai).",
        "status": "Complete"
      },
      {
        "section": "Hymns 20–22 & 37",
        "title": "Tiruppaḷḷieḻucci, Kōyil Patikams & Piṭitta Pattu (Complete)",
        "titleLocal": "तिरुप्पळ्ळियेळुच्चि, कोयिल् पदिकम् एवं पिडित्त पत्तु",
        "documentedExtent": "40 stanzas (10 + 10 + 10 + 10)",
        "importedCount": 40,
        "summary": "Dawn awakening at Peruntuṟai (20), twin temple decades (21–22), and steadfast clinging at Tiruttōṇipuram (37).",
        "status": "Complete"
      },
      {
        "section": "Hymn 51",
        "title": "Accōppatikam (Complete)",
        "titleLocal": "अच्चोप्पतिकम् (१२ छन्द)",
        "documentedExtent": "12 stanzas (+ 1 baseline excerpt)",
        "importedCount": 13,
        "summary": "Concluding song of wonder-filled grace (preserving baseline tvg-ach-1 + all 12 full stanzas 51.01–51.12).",
        "status": "Complete"
      }
    ],
    "commentaryRefs": [
      {
        "title": "Tiruvācagam Virivurai (Tantapāṇi Tēcikar / Maraimalai Aṭikaḷ / Pope 1900)",
        "author": "Classical Tamil Commentators & G. U. Pope",
        "era": "19th–20th c. CE",
        "notes": "Detailed Tamil & English philological notes on Śaiva longing."
      }
    ],
    "editionRefs": [
      {
        "edition": "Project Madurai Tiruvācagam Parts I & II (pmuni0003_01, pmuni0003_02) & G. U. Pope (1900)",
        "details": "Complete public-domain Unicode Tamil text of all 51 Tiruvācagam hymns.",
        "repository": "Project Madurai / Oxford Clarendon Press"
      }
    ],
    "verificationMeta": {
      "editionName": "Project Madurai Tiruvācagam UTF-8 Edition & G. U. Pope Oxford (1900)",
      "editorOrTranslator": "Dr. K. Kalyanasundaram (PM #0003) / Rev. G. U. Pope",
      "publisherDetails": "Project Madurai Digital Archive / Clarendon Press, Oxford",
      "volumePageRefs": "8 complete hymns (1, 7, 8, 20, 21, 22, 37, 51) imported sequentially = 112 entries",
      "variantsAndRecensions": "All 4 baseline IDs (tvg-1-1, tvg-1-6-10, tvg-1-18-25, tvg-ach-1) preserved verbatim in exact reading order; remaining 43 intermediate hymns pending.",
      "verifiedScope": "Hymns 1 (all 95 lines), 7, 8, 20, 21, 22, 37, and 51 complete sequentially in Sanskrit (Devanagari) & Hindi.",
      "incompleteScope": "Hymns 2–6, 9–19, 23–36, and 38–50 pending staged import."
    }
  }
};
