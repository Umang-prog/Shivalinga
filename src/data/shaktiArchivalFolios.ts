/**
 * Independent Archival Folios for Shakti Universe (completely separate from Shiv witnesses & verse payloads)
 */
export interface ShaktiArchivalFolio {
  id: string;
  title: string;
  catalogueNumber: string;
  repository: string;
  script: string;
  material: string;
  estimatedDate: string;
  associatedGranthaId: string;
  associatedGranthaTitle: string;
  summary: string;
}

export const SHAKTI_ARCHIVAL_FOLIOS: ShaktiArchivalFolio[] = [
  {
    id: 'shakti-ms-nak-vamakesvari',
    title: 'Nityāṣoḍaśikārṇava · Nepalese Palm-Leaf Witness',
    catalogueNumber: 'NAK 5-486 · NGMPP A 45/12',
    repository: 'National Archives, Kathmandu',
    script: 'Nepālākṣara (Newari)',
    material: 'Birch-seasoned Palm Leaf (Tālapatra)',
    estimatedDate: '12th–14th Century CE',
    associatedGranthaId: 'vamakesvarimata',
    associatedGranthaTitle: 'Vāmakeśvarīmatam (Nityāṣoḍaśikārṇava)',
    summary:
      'Early Himalayan palm-leaf witness of the foundational Śrī Vidyā Tantra preserving textual variants consulted in modern critical editions.',
  },
  {
    id: 'shakti-ms-adyar-saundarya',
    title: 'Saundarya Laharī with Lakṣmīdharā · Grantha Script Codex',
    catalogueNumber: 'Adyar TR 682 / Palm-Leaf 23-G-14',
    repository: 'Adyar Library & Research Centre, Chennai',
    script: 'Grantha',
    material: 'South Indian Śrī Tālapatra',
    estimatedDate: '17th Century CE',
    associatedGranthaId: 'saundarya-lahari',
    associatedGranthaTitle: 'Saundarya Laharī',
    summary:
      'Classical Southern Grantha-script palm-leaf manuscript preserving all 100 stanzas alongside Lakṣmīdhara’s commentary.',
  },
];
