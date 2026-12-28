export type AppView = 'sanctum' | 'mahakosh' | 'sadhana' | 'archive';

export type DarshanSubView =
  | 'overview'
  | 'shiva-tattva'
  | 'tattvas'
  | 'agamas'
  | 'acharyas'
  | 'timeline'
  | 'jyotirlingas'
  | 'map';

export type SacredFrequency = 136.1 | 432 | 528 | 963;

export type StoneFinish = 'krishnashila' | 'sphatika' | 'panchadhatu' | 'narmadeshwar';

export type LanguageMode = 'all' | 'sanskrit' | 'hindi' | 'english';

export type ShaivaRealmId =
  | 'kashmir-shaivism'
  | 'shaiva-siddhanta'
  | 'shaiva-puranas'
  | 'vedic-shaiva'
  | 'agama-tantra'
  | 'pashupata'
  | 'nath-shaiva'
  | 'tamil-shaiva';

export interface ShivTheme {
  id: string;
  name: string;
  sanskritName: string;
  mantraMotto: string;
  hindiMeaning: string;
  description: string;
  canvas: string;
  surface: string;
  surfaceElevated: string;
  inkPrimary: string;
  inkSecondary: string;
  inkMuted: string;
  accent: string;
  gold: string;
  auraGlow: string;
  stoneFinish: StoneFinish;
  keyLightHex: string;
  rimLightHex: string;
  fogHex: string;
  isCustom?: boolean;
}

export type FullTextCompletionStatus =
  | 'Not Started'
  | 'Source Identification in Progress'
  | 'Original Text Partially Imported'
  | 'Original Text Imported — Verification Pending'
  | 'Original Text Verified — Translation Pending'
  | 'Translation Partially Complete'
  | 'Complete and Source Verified';

export interface GranthaChapterInventoryItem {
  section: string;
  title: string;
  titleLocal?: string;
  documentedExtent: string;
  importedCount: number;
  summary: string;
  status: 'Complete' | 'Partial' | 'Pending Import';
}

export interface GranthaVerificationMeta {
  editionName: string;
  editorOrTranslator: string;
  publisherDetails: string;
  volumePageRefs: string;
  manuscriptRefs?: string;
  variantsAndRecensions: string;
  verifiedScope: string;
  incompleteScope: string;
}

export interface ScriptureVerse {
  id: string;
  number: string;
  chapter?: string;
  displayChapter?: string;
  sourceCitation?: string;
  sanskrit: string;
  originalTamilText?: string;
  originalTamilChapter?: string;
  sanskritTranslation?: string;
  sanskritTranslationNote?: string;
  isSanskritTranslationOfTamil?: boolean;
  transliteration: string;
  hindi: string;
  english: string;
  wordMeanings?: {
    term: string;
    meaning: string;
    meaningHi?: string;
    transliteration?: string;
    grammarNote?: string;
  }[];
  commentaryHi: string;
  commentaryEn: string;
  bhashyaTitle?: string;
  bhashyaAuthor?: string;
  bhashyaEra?: string;
  bhashyaSanskrit?: string;
  bhashyaNoteHi?: string;
  bhashyaNoteEn?: string;
  practiceNote: string;
}

export type UniverseId = 'shiva' | 'shakti' | 'sangam';

export type ShaktiRealmId =
  | 'sri-vidya'
  | 'kali-kula'
  | 'devi-puranas'
  | 'shakta-upanishads'
  | 'shakta-tantra'
  | 'stotra-sadhana';

export interface Grantha {
  id: string;
  title: string;
  sanskritTitle: string;
  hindiTitle: string;
  alternateTitles?: string[];
  category: 'Upanishad' | 'Veda' | 'Sutra' | 'Tantra' | 'Purana' | 'Agama' | 'Stotra';
  tradition: string;
  universe?: UniverseId;
  realmId?: ShaivaRealmId;
  primaryRealmId?: string;
  secondaryRealmIds?: string[];
  additionalRealmIds?: ShaivaRealmId[];
  sourceLanguage?: 'Sanskrit' | 'Tamil' | 'Sanskrit & Tamil';
  coverageStatus?:
    | 'Complete Text'
    | 'Selected Primary Passages'
    | 'Excerpted Source Text'
    | 'Bibliographic Information Only';
  fullTextStatus?: FullTextCompletionStatus;
  documentedTotalExtent?: string;
  openingInvocationNote?: string;
  concludingPassageNote?: string;
  coverageNote?: string;
  extentNote?: string;
  hindiTranslationAvailable?: boolean;
  hindiTranslationProvenance?: string;
  englishTranslationProvenance?: string;
  sanskritTitleDisplay?: string;
  sanskritTranslationProvenance?: string;
  philosophicalOverviewEn?: string;
  philosophicalOverviewHi?: string;
  chapterStructure?: ArchiveChapter[];
  chapterInventory?: GranthaChapterInventoryItem[];
  commentaryRefs?: ArchiveCommentaryRef[];
  editionRefs?: ArchiveEditionRef[];
  verificationMeta?: GranthaVerificationMeta;
  relatedWorkTitles?: string[];
  relatedGranthaIds?: string[];
  migratedFromArchiveId?: string;
  era: string;
  author?: string;
  summary: string;
  summaryHi: string;
  verses: ScriptureVerse[];
}

export interface ShaktiRealm {
  id: ShaktiRealmId;
  title: string;
  sanskrit: string;
  region: string;
  era: string;
  accentHex: string;
  summaryEn: string;
  summaryHi: string;
  coreTexts: string[];
  keyConcepts: string[];
}

export type TattvaDivision = 'Śuddha (Pure)' | 'Śuddha-Aśuddha (Mixed)' | 'Aśuddha (Manifest)';

export interface SangamTattvaBridge {
  number: number;
  sanskrit: string;
  name: string;
  division: TattvaDivision;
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

export interface SangamDoctrine {
  id: string;
  title: string;
  sanskrit: string;
  subtitle: string;
  summaryHi: string;
  summaryEn: string;
  bodyHi: string;
  bodyEn: string;
  primarySourceShiva: { granthaId: string; label: string; verseRef: string };
  primarySourceShakti: { granthaId: string; label: string; verseRef: string };
  contemplationHi: string;
  contemplationEn: string;
}

export interface SangamConfluenceLink {
  id: string;
  theme: string;
  sanskrit: string;
  dialogueHi: string;
  dialogueEn: string;
  shivaTarget: {
    granthaId: string;
    realmId: ShaivaRealmId;
    title: string;
    sanskritTitle: string;
    anchorNote: string;
  };
  shaktiTarget: {
    granthaId: string;
    realmId: ShaktiRealmId;
    title: string;
    sanskritTitle: string;
    anchorNote: string;
  };
}

export interface GranthaChapterBatch {
  targetGranthaId: string;
  batchLabel: string;
  verses: ScriptureVerse[];
  markComplete?: boolean;
}

export type GranthaPairModule = [Grantha, Grantha];

export interface CatalogueRecord {
  id: string;
  title: string;
  sanskritTitle: string;
  realmId: ShaivaRealmId;
  realmLabel: string;
  kind: 'Primary Text' | 'Commentary (Bhāṣya/Ṭīkā)' | 'Prakaraṇa' | 'Āgama / Tantra' | 'Purāṇa' | 'Hymn / Stotra' | 'Regional Literature';
  era: string;
  author: string;
  summaryEn: string;
  summaryHi: string;
  linkedGranthaId?: string;
  status: 'Reader Available' | 'Bibliographic Record';
}

export interface ArchivePassage {
  id: string;
  ref: string;
  chapterTitle: string;
  originalText: string;
  transliteration: string;
  hindi: string;
  english: string;
  wordMeanings?: { term: string; meaning: string }[];
  explanationHi: string;
  explanationEn: string;
  bhashyaTitle?: string;
  bhashyaAuthor?: string;
  bhashyaEra?: string;
  bhashyaNoteHi?: string;
  bhashyaNoteEn?: string;
  sourceCitation: string;
}

export interface ArchiveChapter {
  section: string;
  title: string;
  titleLocal?: string;
  summary: string;
  hasDigitizedSample?: boolean;
}

export interface ArchiveCommentaryRef {
  title: string;
  author: string;
  era: string;
  notes: string;
}

export interface ArchiveEditionRef {
  edition: string;
  details: string;
  repository?: string;
}

export interface ArchiveManuscriptDetail {
  id: string;
  sourceLanguage: 'Sanskrit' | 'Tamil';
  digitizationStatus: 'Full Original Text Available' | 'Partial Original Text Available' | 'Bibliographic Information Only';
  hindiTranslationAvailable: boolean;
  statusNote: string;
  extentNote: string;
  chapters: ArchiveChapter[];
  passages: ArchivePassage[];
  philosophicalOverviewEn: string;
  philosophicalOverviewHi: string;
  commentaries: ArchiveCommentaryRef[];
  relatedWorks: string[];
  editions: ArchiveEditionRef[];
}

export type ManuscriptCatalogueStatus =
  | 'Catalogue Verified'
  | 'Catalogue Verification Pending';

export type ManuscriptFacsimileStatus =
  | 'Digitized Facsimile Linked'
  | 'Microfilm Catalogued (No Public Scan)'
  | 'Facsimile Unavailable';

export type ManuscriptTranscriptionStatus =
  | 'Folio-Level Diplomatic Transcription Pending'
  | 'Diplomatic Transcription Verified';

export type ManuscriptCollationStatus =
  | 'Textual Collation Pending'
  | 'Published Critical Edition Referenced (App Collation Pending)'
  | 'Textual Collation Verified';

export interface ManuscriptWitness {
  id: string;
  /** 1. Manuscript title */
  title: string;
  sanskritOrLocalTitle?: string;
  siglum?: string;
  /** 2. Associated Granth */
  associatedGranthaId: string;
  associatedGranthaTitle: string;
  realmId: ShaivaRealmId;
  realmLabel: string;
  /** 3–4. Original manuscript text & verified transcription (null when unavailable) */
  originalText: string | null;
  verifiedTranscription: string | null;
  transcriptionStatusNote: string;
  /** 5–7. Script, language & transliteration */
  script: string;
  language: 'Sanskrit' | 'Tamil' | 'Sanskrit & Tamil';
  transliteration: string | null;
  /** 8–9. Folio/page & chapter/section/verse references */
  folioReference: string;
  textSectionReference: string;
  /** 10. Original manuscript scan / facsimile metadata (never fabricated) */
  facsimileAvailable: boolean;
  facsimileStatusNote: string;
  facsimileUrl?: string;
  /** 11–12. Repository & catalogue/shelfmark */
  repository: string;
  catalogueNumber: string;
  microfilmOrAltId?: string;
  secondaryIdentifierNote?: string;
  /** 13–14. Material & documented estimated date */
  material: string;
  witnessKind: 'Ancient / Historical Manuscript' | 'Modern Paper Apograph (Copy)';
  estimatedDate: string;
  dateBasis: string;
  /** 15. Textual variants, damage & editorial comparison */
  variantsAndCondition: string;
  editionComparisonNote: string;
  /** 16. Separated verification statuses, scholarly sources & provenance */
  catalogueStatus: ManuscriptCatalogueStatus;
  facsimileStatus: ManuscriptFacsimileStatus;
  transcriptionStatus: ManuscriptTranscriptionStatus;
  collationStatus: ManuscriptCollationStatus;
  scholarlySources: string[];
  collectionUrl?: string;
  provenanceNote: string;
}

export interface ShaivaRealm {
  id: ShaivaRealmId;
  title: string;
  sanskrit: string;
  region: string;
  era: string;
  accentHex: string;
  summaryEn: string;
  summaryHi: string;
  coreTexts: string[];
  keyConcepts: string[];
}

export interface KnowledgeStream {
  id: string;
  title: string;
  sanskrit: string;
  subtitle: string;
  readTime: string;
  summaryEn: string;
  summaryHi: string;
  relatedTexts: string[];
  targetView: AppView;
  darshanSub?: DarshanSubView;
}

export interface ConceptArticle {
  id: string;
  title: string;
  sanskrit: string;
  domain: string;
  summaryEn: string;
  summaryHi: string;
  detailedEn: string;
  detailedHi: string;
  traditionNotes: { tradition: string; view: string }[];
  relatedConcepts: string[];
  sourceRefs: string[];
}

export interface AcharyaEntry {
  id: string;
  name: string;
  sanskrit: string;
  tradition: string;
  realmId?: ShaivaRealmId;
  era: string;
  region: string;
  keyWorks: string[];
  contributionEn: string;
  contributionHi: string;
}

export interface TimelineEvent {
  id: string;
  period: string;
  title: string;
  sanskrit: string;
  tradition: string;
  summaryEn: string;
  summaryHi: string;
}

export interface MantraEntry {
  id: string;
  name: string;
  sanskrit: string;
  transliteration: string;
  source: string;
  meaningHi: string;
  meaningEn: string;
  context: string;
}

export interface ShivalingaPartInfo {
  id: 'rudra' | 'vishnu' | 'brahma';
  sanskrit: string;
  name: string;
  tattvaRange: string;
  geometry: string;
  element: string;
  meaningEn: string;
  meaningHi: string;
  mantra: string;
}

export interface AgamaEntry {
  id: number;
  sanskrit: string;
  name: string;
  group: 'Shiva Agamas' | 'Rudra Agamas';
  focus: string;
  focusHi: string;
}

export interface JyotirlingaEntry {
  id: number;
  name: string;
  sanskrit: string;
  location: string;
  state: string;
  essenceHi: string;
  essenceEn: string;
  mantra: string;
}

export interface TattvaEntry {
  number: number;
  sanskrit: string;
  name: string;
  division: 'Śuddha (Pure)' | 'Śuddha-Aśuddha (Mixed)' | 'Aśuddha (Manifest)';
  meaningHi: string;
  meaningEn: string;
  positionNote?: string;
  relatedTattvas?: string;
  sourceTexts?: string;
  traditionDiff?: string;
}

export interface RudraEntry {
  id: number;
  name: string;
  sanskrit: string;
  aspectEn: string;
  aspectHi: string;
  mantra: string;
}

export interface PanchaBhootaEntry {
  syllable: string;
  devanagari: string;
  element: string;
  elementHi: string;
  temple: string;
  sense: string;
  meaningHi: string;
  meaningEn: string;
  color: string;
}

export interface StudyNote {
  id: string;
  title: string;
  body: string;
  relatedRef?: string;
  updatedAt: string;
}

export interface UserPreferences {
  fontScale: 'normal' | 'large' | 'xlarge';
  showTransliteration: boolean;
  showHindi: boolean;
  showEnglish: boolean;
  showCommentary: boolean;
  showBhashya?: boolean;
  showPadartha?: boolean;
  defaultLanguage?: 'hindi' | 'english';
  readingTheme?: 'dark' | 'bhojpatra';
  splashDismissed: boolean;
}

export interface AcharyaResponse {
  title: string;
  sanskritQuote: string;
  sanskritSource: string;
  hindiCommentary: string;
  englishCommentary: string;
  sadhanaPractice: string;
}

export interface SadhanaStats {
  totalBeads: number;
  totalMalas: number;
  todayBeads: number;
  streakDays: number;
  lastDate: string;
  totalMeditationMinutes: number;
}
