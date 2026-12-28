import { type ManuscriptWitness } from '../types/shiva';

/**
 * Rebuilt Manuscript Archive — Actual Physical Handwritten Manuscript Witnesses ONLY.
 *
 * Strict Authenticity Policy:
 * - A Granth (authored literary work) lives in Granth Mahakosh (GRANTHAS).
 * - A Manuscript Witness here represents a specific physical handwritten codex,
 *   palm-leaf bundle, or documented historical apograph held by an identifiable
 *   institution with a traceable catalogue shelfmark or microfilm reel.
 * - No printed editions are masqueraded as handwritten manuscripts.
 * - No manuscript scans, folio numbers, shelfmarks, dates, or transcriptions
 *   are invented or fabricated. Unavailable items are marked explicitly.
 */
export const MANUSCRIPT_WITNESSES: ManuscriptWitness[] = [
  {
    id: 'ms-nak-1-277',
    title: 'Niśvāsatattvasaṃhitā — Codex Unicus Palm-Leaf Manuscript',
    sanskritOrLocalTitle: 'निःश्वासतत्त्वसंहिता · NAK 1-277',
    siglum: 'N',
    associatedGranthaId: 'nihsvasa-tattva-samhita',
    associatedGranthaTitle: 'Niḥśvāsa Tattva Saṁhitā',
    realmId: 'agama-tantra',
    realmLabel: 'Agama and Tantra',
    originalText: null,
    verifiedTranscription: null,
    transcriptionStatusNote:
      'Folio-level diplomatic transcription is pending: no actual manuscript folio from NAK 1-277 has been directly examined and transcribed inside this app. The published critical edition is available separately in Goodall et al. (2015) and Kafle (2015).',
    script: 'Early Licchavi / Transitional Gupta (early Nepalese)',
    language: 'Sanskrit',
    transliteration: null,
    folioReference: '114 palm-leaf folios (complete codex bundle covering five constituent books)',
    textSectionReference: 'Niśvāsamukha, Mūlasūtra, Nayasūtra, Uttarasūtra, and Guhyasūtra',
    facsimileAvailable: false,
    facsimileStatusNote:
      'No open digital facsimile is embedded here. Preserved via Nepal-German Manuscript Preservation Project (NGMPP) microfilm reel A 41/14.',
    repository: 'National Archives, Kathmandu (Rāṣṭriya Abhilekhālaya)',
    catalogueNumber: 'NAK 1-277',
    microfilmOrAltId: 'NGMPP Reel A 41/14',
    secondaryIdentifierNote:
      'Secondary-source discrepancy recorded: some published scholarly studies cite this codex as "NAK 1-227" while the institutional NGMPP/NAK inventory records "NAK 1-277" (microfilm A 41/14). NAK 1-277 / NGMPP A 41/14 is retained as the primary identifier without silently changing either reference.',
    material: 'Palm leaf (tālapatra)',
    witnessKind: 'Ancient / Historical Manuscript',
    estimatedDate: 'c. 9th century CE',
    dateBasis: 'Paleographic assessment & institutional catalogue metadata (Goodall et al., 2015; NGMPP)',
    variantsAndCondition:
      'Archival witness preserving archaic Sanskrit syntax and early Mantramārga stratification. Contains damaged edges and scriptural passages requiring editorial emendation in critical editions; direct folio collation is pending here.',
    editionComparisonNote:
      'This physical codex is distinct from the printed critical editions (Goodall et al. 2015, IFP/EFEO; Kafle 2015, Leiden) and from its 20th-century paper apographs (NAK 5-2401 and Wellcome Sanskrit MS I.33).',
    catalogueStatus: 'Catalogue Verified',
    facsimileStatus: 'Microfilm Catalogued (No Public Scan)',
    transcriptionStatus: 'Folio-Level Diplomatic Transcription Pending',
    collationStatus: 'Published Critical Edition Referenced (App Collation Pending)',
    scholarlySources: [
      'Nepal-German Manuscript Preservation Project (NGMPP) / Universität Hamburg Catalogue Entry: NAK 1-277, Reel A 41/14.',
      'Dominic Goodall, Alexis Sanderson, Harunaga Isaacson, Diwakar Acharya, Peter Bisschop, et al. (2015). The Niśvāsatattvasaṃhitā: The Earliest Surviving Śaiva Tantra, Vol. 1. IFP / EFEO, Pondicherry.',
      'Nirajan Kafle (2015). Niśvāsamukha: The Introductory Book of the Niśvāsatattvasaṃhitā. Doctoral Dissertation, Leiden University (notes secondary reference NAK 1-227 alongside NGMPP A 41/14).',
    ],
    provenanceNote:
      'Preserved at the National Archives, Kathmandu (Nepal) under shelfmark NAK 1-277 (114 palm-leaf folios). Microfilmed by NGMPP under reel A 41/14. Serves as the ancient archetype (codex unicus) from which later 20th-century paper copies were separately prepared.',
  },
  {
    id: 'ms-nak-5-2401',
    title: 'Niśvāsatattvasaṃhitā — Separate 20th-Century Paper Apograph',
    sanskritOrLocalTitle: 'निःश्वासतत्त्वसंहिता · NAK 5-2401 (कागज़ प्रतिलिपि)',
    siglum: 'A',
    associatedGranthaId: 'nihsvasa-tattva-samhita',
    associatedGranthaTitle: 'Niḥśvāsa Tattva Saṁhitā',
    realmId: 'agama-tantra',
    realmLabel: 'Agama and Tantra',
    originalText: null,
    verifiedTranscription: null,
    transcriptionStatusNote:
      'Folio-level diplomatic transcription is pending: individual pages of paper apograph NAK 5-2401 have not yet been directly examined and transcribed here.',
    script: 'Devanāgarī',
    language: 'Sanskrit',
    transliteration: null,
    folioReference: 'Individual folio range pending direct consultation of microfilm reel A 159/18',
    textSectionReference: 'Modern Devanāgarī paper apograph copied from palm-leaf archetype NAK 1-277',
    facsimileAvailable: false,
    facsimileStatusNote:
      'No open digital facsimile is embedded here. Microfilmed under NGMPP reel A 159/18.',
    repository: 'National Archives, Kathmandu (Rāṣṭriya Abhilekhālaya)',
    catalogueNumber: 'NAK 5-2401',
    microfilmOrAltId: 'NGMPP Reel A 159/18',
    secondaryIdentifierNote:
      'Physical-object distinction: NAK 5-2401 (Devanāgarī paper copy in Kathmandu) is a separate physical manuscript from (1) the 9th-century palm-leaf archetype NAK 1-277 / NGMPP A 41/14, and (2) the distinct 20th-century paper apograph Wellcome Collection Sanskrit MS I.33 (MS Indic δ 41) preserved separately in London.',
    material: 'Paper (modern apograph transcript)',
    witnessKind: 'Modern Paper Apograph (Copy)',
    estimatedDate: '20th century CE',
    dateBasis: 'Documented scholarly catalogue record (copy of NAK 1-277)',
    variantsAndCondition:
      'As a modern hand-copy (apograph) transcribed from palm-leaf codex NAK 1-277, it introduces occasional Devanāgarī misreadings of archaic Nepalese ligatures while occasionally recording letters visible prior to subsequent leaf abrasion of NAK 1-277.',
    editionComparisonNote:
      'Three distinct objects kept strictly separate in editorial apparatuses: (a) palm-leaf codex NAK 1-277, (b) Kathmandu paper apograph NAK 5-2401, and (c) London paper apograph Wellcome Sanskrit MS I.33 (MS Indic δ 41), all distinct from printed critical editions.',
    catalogueStatus: 'Catalogue Verified',
    facsimileStatus: 'Microfilm Catalogued (No Public Scan)',
    transcriptionStatus: 'Folio-Level Diplomatic Transcription Pending',
    collationStatus: 'Published Critical Edition Referenced (App Collation Pending)',
    scholarlySources: [
      'Nepal-German Manuscript Preservation Project (NGMPP): NAK 5-2401, Reel A 159/18.',
      'Dominic Goodall et al. (2015). The Niśvāsatattvasaṃhitā, Vol. 1. IFP / EFEO, Pondicherry.',
      'Nirajan Kafle (2015). Niśvāsamukha Critical Edition & Study. Leiden University.',
    ],
    provenanceNote:
      'Housed physically at the National Archives, Kathmandu under its own shelfmark NAK 5-2401 (NGMPP Reel A 159/18). Copied in the 20th century from NAK 1-277; related in textual descent—but physically separate from—both NAK 1-277 (Kathmandu) and Wellcome Collection Sanskrit MS I.33 / MS Indic δ 41 (London).',
  },
  {
    id: 'ms-nak-2-229',
    title: 'Early Skandapurāṇa — Dated Palm-Leaf Manuscript (Siglum S1)',
    sanskritOrLocalTitle: 'स्कन्दपुराणम् · NAK 2-229 (S1)',
    siglum: 'S1',
    associatedGranthaId: 'skanda-purana',
    associatedGranthaTitle: 'Skanda Purāṇa',
    realmId: 'shaiva-puranas',
    realmLabel: 'Shaiva Puranas',
    originalText: null,
    verifiedTranscription: null,
    transcriptionStatusNote:
      'Folio-level diplomatic transcription is pending: no leaf of S1 has been directly transcribed here. Note that the Devanāgarī verses in the Granth Mahakosh reader for Skanda Purāṇa derive from the later printed Kedāra Khaṇḍa edition, NOT from S1.',
    script: 'Transitional Gupta / Early Licchavi script',
    language: 'Sanskrit',
    transliteration: null,
    folioReference: 'Individual folio mapping awaiting direct collation against the Groningen critical edition',
    textSectionReference: 'Early Skandapurāṇa recension (distinct from the later multi-khaṇḍa printed Skanda Purāṇa)',
    facsimileAvailable: false,
    facsimileStatusNote:
      'No open digital scan is embedded here. Microfilmed by NGMPP under reel B 11/4.',
    repository: 'National Archives, Kathmandu',
    catalogueNumber: 'NAK 2-229',
    microfilmOrAltId: 'NGMPP Reel B 11/4',
    material: 'Palm leaf (tālapatra), historically bundled alongside other early manuscripts',
    witnessKind: 'Ancient / Historical Manuscript',
    estimatedDate: '810/811 CE (Licchavi Era 234)',
    dateBasis: 'Dated colophon in Licchavi era year 234 (widely recognized as the oldest known dated Purāṇa manuscript)',
    variantsAndCondition:
      'Represents an early, tightly unified stratum reflecting early Pāśupata Śaivism and North Indian sacred geography, substantially different in scope and wording from later printed vulgate editions.',
    editionComparisonNote:
      'Crucial distinction: this physical codex preserves the "Early Skandapurāṇa" critically edited by Adriaensen, Bakker & Isaacson (Egbert Forsten / Brill), NOT the later printed Veṅkaṭeśvara / Kedāra Khaṇḍa recension.',
    catalogueStatus: 'Catalogue Verified',
    facsimileStatus: 'Microfilm Catalogued (No Public Scan)',
    transcriptionStatus: 'Folio-Level Diplomatic Transcription Pending',
    collationStatus: 'Published Critical Edition Referenced (App Collation Pending)',
    scholarlySources: [
      'Rob Adriaensen, Hans T. Bakker & Harunaga Isaacson (1998). The Skandapurāṇa, Volume I: Adhyāyas 1–25. Egbert Forsten, Groningen.',
      'Hans T. Bakker, Peter C. Bisschop & Yuko Yokochi (eds.). The Skandapurāṇa Critical Edition Series. Brill.',
      'Nepal-German Manuscript Preservation Project (NGMPP) Microfilm Reel B 11/4.',
    ],
    provenanceNote:
      'Held at the National Archives, Kathmandu (Nepal). Dated by explicit colophon to 810/811 CE and microfilmed under NGMPP B 11/4.',
  },
  {
    id: 'ms-nak-5-893',
    title: 'Kiraṇatantra (Kiraṇāgama) — Dated Palm-Leaf Manuscript (Siglum N)',
    sanskritOrLocalTitle: 'किरणतन्त्रम् · NAK 5-893 (N)',
    siglum: 'N',
    associatedGranthaId: 'kirana-agama',
    associatedGranthaTitle: 'Kiraṇa Āgama (Kiraṇatantra)',
    realmId: 'agama-tantra',
    realmLabel: 'Agama and Tantra',
    originalText: null,
    verifiedTranscription: null,
    transcriptionStatusNote:
      'Folio-level diplomatic transcription is pending: no leaf of NAK 5-893 has been directly transcribed here. The Vidyāpāda verse in Granth Mahakosh derives from the edited text rather than direct leaf transcription.',
    script: 'Early Nepalese / Licchavi-type script',
    language: 'Sanskrit',
    transliteration: null,
    folioReference: 'Incomplete palm-leaf pothī; exact folio citations awaiting consultation of Goodall (1998) apparatus',
    textSectionReference: 'Early Śaiva Siddhānta Kiraṇatantra root text (incomplete)',
    facsimileAvailable: false,
    facsimileStatusNote:
      'No open digital image is embedded here. Microfilmed by NGMPP under reel A 40/3.',
    repository: 'National Archives, Kathmandu',
    catalogueNumber: 'NAK 5-893',
    microfilmOrAltId: 'NGMPP Reel A 40/3',
    secondaryIdentifierNote:
      'Cross-indexed in some scholarly microfiche/catalogue notes as NGMPP A 40/23.',
    material: 'Palm leaf (tālapatra pothī)',
    witnessKind: 'Ancient / Historical Manuscript',
    estimatedDate: '923/924 CE (Nepālasaṁvat 44)',
    dateBasis: 'Dated colophon in Nepāla Saṁvat 44 (documented in Goodall, 1998)',
    variantsAndCondition:
      'Incomplete codex preserving archaic readings predating South Indian Grantha transmission and serving as a chronological anchor against Bhaṭṭa Rāmakaṇṭha’s 10th-century Kiraṇavṛtti.',
    editionComparisonNote:
      'Primary Nepalese root witness (N) collated against South Indian Grantha manuscripts and printed Devakottai/Pondicherry editions in Dominic Goodall’s critical edition (IFP/EFEO, 1998).',
    catalogueStatus: 'Catalogue Verified',
    facsimileStatus: 'Microfilm Catalogued (No Public Scan)',
    transcriptionStatus: 'Folio-Level Diplomatic Transcription Pending',
    collationStatus: 'Published Critical Edition Referenced (App Collation Pending)',
    scholarlySources: [
      'Dominic Goodall (1998). Bhaṭṭa Rāmakaṇṭha’s Commentary on the Kiraṇatantra, Vol. I (Chapters 1–6). IFP / EFEO, Pondicherry.',
      'Nepal-German Manuscript Preservation Project (NGMPP), National Archives Kathmandu shelfmark NAK 5-893.',
    ],
    provenanceNote:
      'Preserved in the National Archives, Kathmandu (Nepal). One of the earliest securely dated surviving manuscripts of a canonical Śaiva Siddhānta Āgama.',
  },
  {
    id: 'ms-eap1217-1-2',
    title: 'Tiruvācagam (Eighth Tirumurai) — Tamil University Palm-Leaf Codex',
    sanskritOrLocalTitle: 'திருவாசகம் · EAP1217/1/2',
    associatedGranthaId: 'tiruvacagam',
    associatedGranthaTitle: 'Tiruvācagam (Tirumurai 8)',
    realmId: 'tamil-shaiva',
    realmLabel: 'Tamil Shaiva Literature',
    originalText: null,
    verifiedTranscription: null,
    transcriptionStatusNote:
      'Folio-level diplomatic transcription is pending: individual palm-leaf scans of EAP1217/1/2 have not yet been directly examined and transcribed here. Granth Mahakosh preserves edited Tamil text separately.',
    script: 'Tamil',
    language: 'Tamil',
    transliteration: null,
    folioReference: '388 palm leaves (includes chapter index at end)',
    textSectionReference: '51 chapters · 658 stanzas describing 38 Śiva temples',
    facsimileAvailable: true,
    facsimileStatusNote:
      'Digital facsimile hosted externally by the British Library Endangered Archives Programme (Project EAP1217) in partnership with Tamil University, Thanjavur.',
    repository: 'Tamil University Palm-Leaf Manuscripts Collection, Thanjavur (digitized via British Library EAP)',
    catalogueNumber: 'EAP1217/1/2',
    microfilmOrAltId: 'Project EAP1217',
    material: 'Palm leaf (ōlai)',
    witnessKind: 'Ancient / Historical Manuscript',
    estimatedDate: '18th century CE',
    dateBasis: 'Documented in British Library Endangered Archives Programme catalogue record EAP1217/1/2',
    variantsAndCondition:
      'Complete manuscript extent reported as 388 leaves with closing chapter index. Individual leaf condition, lacunae, and orthographical variants awaiting visual collation.',
    editionComparisonNote:
      'Distinct 18th-century physical witness separate both from the Early 20th-century EAP810/1/1/120 witness and from modern printed editions of the 8th Tirumurai.',
    catalogueStatus: 'Catalogue Verified',
    facsimileStatus: 'Digitized Facsimile Linked',
    transcriptionStatus: 'Folio-Level Diplomatic Transcription Pending',
    collationStatus: 'Textual Collation Pending',
    scholarlySources: [
      'British Library Endangered Archives Programme — Project EAP1217: Palm-leaf Manuscripts in the Tamil University, India (Record EAP1217/1/2).',
    ],
    collectionUrl: 'https://eap.bl.uk/archive-file/EAP1217-1-2',
    provenanceNote:
      'Physical manuscript housed at the Palm-leaf Manuscript Department, Tamil University, Thanjavur, Tamil Nadu; open-access digital facsimile hosted by the British Library Endangered Archives Programme.',
  },
  {
    id: 'ms-eap1217-1-2653',
    title: 'Tirumantiram (Tenth Tirumurai) — Tamil University Palm-Leaf Witness',
    sanskritOrLocalTitle: 'திருமந்திரம் · EAP1217/1/2653',
    associatedGranthaId: 'tirumantiram',
    associatedGranthaTitle: 'Tirumantiram (Tirumurai 10)',
    realmId: 'tamil-shaiva',
    realmLabel: 'Tamil Shaiva Literature',
    originalText: null,
    verifiedTranscription: null,
    transcriptionStatusNote:
      'Folio-level diplomatic transcription is pending: individual palm-leaf scans of EAP1217/1/2653 have not yet been directly examined and transcribed here. Granth Mahakosh preserves edited canonical verses separately.',
    script: 'Tamil',
    language: 'Tamil',
    transliteration: null,
    folioReference: 'Folio count & chapter coverage awaiting visual inspection of EAP1217/1/2653 images',
    textSectionReference: 'Tirumantiram (exact tantra/verse span in this witness pending collation)',
    facsimileAvailable: true,
    facsimileStatusNote:
      'Digital facsimile hosted externally within British Library Endangered Archives Programme Project EAP1217 (Tamil University, Thanjavur).',
    repository: 'Tamil University Palm-Leaf Manuscripts Collection, Thanjavur (digitized via British Library EAP)',
    catalogueNumber: 'EAP1217/1/2653',
    microfilmOrAltId: 'Project EAP1217',
    material: 'Palm leaf (ōlai)',
    witnessKind: 'Ancient / Historical Manuscript',
    estimatedDate: 'Undated in summary metadata (awaiting colophon inspection)',
    dateBasis: 'Not specified in catalogue summary — left honestly unestimated',
    variantsAndCondition:
      'Exact leaf count, scribal date, damage, and textual variants relative to printed Tirumantiram editions have not yet been audited.',
    editionComparisonNote:
      'Physical palm-leaf bundle preserved independently of the standardized modern 9-Tantra printed editions.',
    catalogueStatus: 'Catalogue Verified',
    facsimileStatus: 'Digitized Facsimile Linked',
    transcriptionStatus: 'Folio-Level Diplomatic Transcription Pending',
    collationStatus: 'Textual Collation Pending',
    scholarlySources: [
      'British Library Endangered Archives Programme — Project EAP1217: Palm-leaf Manuscripts in the Tamil University, India (Record EAP1217/1/2653).',
    ],
    collectionUrl: 'https://eap.bl.uk/archive-file/EAP1217-1-2653',
    provenanceNote:
      'Held by the Palm-leaf Manuscript Department, Tamil University, Thanjavur, and preserved digitally through the British Library Endangered Archives Programme.',
  },
  {
    id: 'ms-eap810-1-1-120',
    title: 'Tiruvācakam — Mohana Raj Collection Palm-Leaf Witness (EAP810)',
    sanskritOrLocalTitle: 'திருவாசகம் · EAP810/1/1/120',
    associatedGranthaId: 'tiruvacagam',
    associatedGranthaTitle: 'Tiruvācagam (Tirumurai 8)',
    realmId: 'tamil-shaiva',
    realmLabel: 'Tamil Shaiva Literature',
    originalText: null,
    verifiedTranscription: null,
    transcriptionStatusNote:
      'Folio-level diplomatic transcription is pending: individual palm-leaf scans of EAP810/1/1/120 have not yet been directly examined and transcribed here.',
    script: 'Tamil',
    language: 'Tamil',
    transliteration: null,
    folioReference: 'Talipot palm leaves numbered 1–78 plus 1 damaged introductory leaf (catalogue extent)',
    textSectionReference: 'Tiruvācagam verses (exact hymn/stanza span awaiting folio-by-folio collation)',
    facsimileAvailable: true,
    facsimileStatusNote:
      'Digital facsimile hosted externally under British Library Endangered Archives Programme Project EAP810 (Mohana Raj Collection, Kanniyakumari District).',
    repository: 'Mohana Raj Collection, Kanniyakumari District, Tamil Nadu (digitized via British Library EAP810)',
    catalogueNumber: 'EAP810/1/1/120',
    microfilmOrAltId: 'Project EAP810 (Preservation of Siddha medicine collection)',
    material: 'Talipot palm leaf (Corypha umbraculifera)',
    witnessKind: 'Ancient / Historical Manuscript',
    estimatedDate: 'Early 20th century',
    dateBasis: 'Documented in British Library Endangered Archives Programme catalogue record EAP810/1/1/120',
    variantsAndCondition:
      'Contains leaves numbered 1 to 78 alongside an additional heavily damaged preliminary leaf. Separate physical witness from 18th-century EAP1217/1/2; textual variants awaiting visual collation.',
    editionComparisonNote:
      'Kept strictly separate from both the 18th-century Tamil University codex (EAP1217/1/2, 388 leaves) and modern printed editions of the 8th Tirumurai.',
    catalogueStatus: 'Catalogue Verified',
    facsimileStatus: 'Digitized Facsimile Linked',
    transcriptionStatus: 'Folio-Level Diplomatic Transcription Pending',
    collationStatus: 'Textual Collation Pending',
    scholarlySources: [
      'British Library Endangered Archives Programme — Project EAP810 (Mohana Raj Collection, Kanniyakumari District), Record EAP810/1/1/120 (Early 20th century).',
    ],
    collectionUrl: 'https://eap.bl.uk/archive-file/EAP810-1-1-120',
    provenanceNote:
      'Private family/practitioner collection of Mohana Raj, Kanniyakumari District, Tamil Nadu; digitized through British Library Endangered Archives Programme Project EAP810 as an independent physical witness separate from EAP1217/1/2.',
  },
];

/**
 * Transparent register of Granthas that have NOT yet been paired with an
 * individually verified physical handwritten manuscript shelfmark in this app.
 * We explicitly refuse to invent placeholder manuscripts or treat printed editions
 * (such as KSTS XXIII, TSS 143, or Ānandāśrama 49) as handwritten manuscripts.
 */
export interface UnverifiedWitnessNote {
  granthaId: string;
  granthaTitle: string;
  note: string;
}

export const GRANTHAS_AWAITING_MANUSCRIPT_WITNESSES: UnverifiedWitnessNote[] = [
  {
    granthaId: 'tantraloka',
    granthaTitle: 'Tantrāloka',
    note: 'Awaiting verified individual Śāradā shelfmarks from ORL Srinagar / BORI Pune. KSTS Vol. XXIII (1918–1938) is a printed edition, not a physical manuscript.',
  },
  {
    granthaId: 'sivadristi',
    granthaTitle: 'Śivadṛṣṭi',
    note: 'Awaiting individual Śāradā/Devanāgarī witness shelfmarks collated in Nemec (2011) and KSTS Vol. LIV.',
  },
  {
    granthaId: 'pashupata-sutra',
    granthaTitle: 'Pāśupata Sūtra',
    note: 'TSS No. 143 (R. Ananthakrishna Sastri, 1940) is a printed critical edition based on a Travancore/Trivandrum manuscript whose exact institutional shelfmark awaits direct verification.',
  },
  {
    granthaId: 'kamika-agama',
    granthaTitle: 'Kāmika Āgama',
    note: 'Awaiting direct verification of individual IFP/EFEO Pondicherry Grantha palm-leaf shelfmarks specific to Pūrvakāmika (avoiding conflation with Mṛgendrapaddhati transcripts such as IFP T. 1021).',
  },
  {
    granthaId: 'sivajnana-siddhiyar',
    granthaTitle: 'Śivajñāna Siddhiyār',
    note: 'Awaiting individual Tamil palm-leaf shelfmark verification (GOML Chennai / Tamil University / EAP).',
  },
  {
    granthaId: 'unmai-vilakkam',
    granthaTitle: 'Unmai Vilakkam',
    note: 'Awaiting individual Tamil palm-leaf shelfmark verification.',
  },
  {
    granthaId: 'tiruvarutpayan',
    granthaTitle: 'Tiruvarutpayan',
    note: 'Awaiting individual Tamil palm-leaf shelfmark verification.',
  },
  {
    granthaId: 'sivaprakasam',
    granthaTitle: 'Śivaprakāśam',
    note: 'Awaiting individual Tamil palm-leaf shelfmark verification.',
  },
  {
    granthaId: 'linga-purana',
    granthaTitle: 'Liṅga Purāṇa',
    note: 'Awaiting individual verified palm-leaf/paper manuscript shelfmark (distinct from Veṅkaṭeśvara / Ānandāśrama printed editions).',
  },
  {
    granthaId: 'vayu-purana',
    granthaTitle: 'Vāyu Purāṇa',
    note: 'Awaiting individual verified manuscript shelfmark (distinct from Ānandāśrama No. 49 printed edition).',
  },
  {
    granthaId: 'kurma-purana',
    granthaTitle: 'Kūrma Purāṇa',
    note: 'Awaiting individual verified manuscript shelfmark (distinct from All-India Kashiraj Trust printed critical edition).',
  },
];

export function getWitnessesByGranthaId(granthaId: string): ManuscriptWitness[] {
  return MANUSCRIPT_WITNESSES.filter((w) => w.associatedGranthaId === granthaId);
}

export function getWitnessesByRealm(realmId: string): ManuscriptWitness[] {
  return MANUSCRIPT_WITNESSES.filter((w) => w.realmId === realmId);
}
