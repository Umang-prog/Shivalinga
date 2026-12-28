import { ArrowLeft, BookOpen, FileText, ScrollText } from 'lucide-react';
import { type ManuscriptWitness, type ShaivaRealmId } from '../types/shiva';

interface ManuscriptWitnessDetailViewProps {
  witness: ManuscriptWitness;
  onBack: () => void;
  onOpenGrantha: (granthaId: string) => void;
  onOpenTradition?: (realmId: ShaivaRealmId) => void;
}

export function ManuscriptWitnessDetailView({
  witness,
  onBack,
  onOpenGrantha,
  onOpenTradition,
}: ManuscriptWitnessDetailViewProps) {
  return (
    <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 pt-5 pb-28 space-y-6">
      {/* Top Return Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 min-h-[40px] text-xs font-sans-ui font-medium text-[var(--gold)] hover:text-[var(--gold-bright)] cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Manuscript Archive
        </button>
        <div className="flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={() => onOpenGrantha(witness.associatedGranthaId)}
            className="text-xs font-sans-ui font-medium text-[var(--gold)] hover:text-[var(--gold-bright)] cursor-pointer"
          >
            Open Granth: {witness.associatedGranthaTitle} →
          </button>
          {onOpenTradition && (
            <button
              type="button"
              onClick={() => onOpenTradition(witness.realmId)}
              className="text-xs font-sans-ui text-[var(--ink-secondary)] hover:text-[var(--gold)] cursor-pointer"
            >
              {witness.realmLabel} Library →
            </button>
          )}
        </div>
      </div>

      {/* A. Manuscript Identity Dossier */}
      <header className="relative rounded-3xl overflow-hidden border border-[#C9A255]/45 bg-[#0B0D14] text-[#F4EDE0] shadow-[0_14px_38px_rgba(4,6,14,0.36)]">
        <img
          src="/src/assets/images/opt/scene_palm_manuscript.webp"
          alt="Illuminated ancient palm-leaf manuscript"
          decoding="async"
          referrerPolicy="no-referrer"
          className="pointer-events-none absolute inset-0 w-full h-full object-cover object-center opacity-35"
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(11,13,20,0.68) 0%, rgba(11,13,20,0.92) 72%, rgba(11,13,20,0.98) 100%)',
          }}
        />
        <div className="relative z-10 p-6 sm:p-8 space-y-5">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-sans-ui">
            <span className="text-[#E5C784]">
              Section A · Manuscript Identity · {witness.witnessKind}
            </span>
            <span className="text-[#D9822B] font-medium">
              {witness.catalogueStatus}
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-display font-semibold text-[#F7E8C6] leading-tight">
            {witness.title}
          </h1>
          {witness.sanskritOrLocalTitle && (
            <p className="font-devanagari text-base sm:text-lg text-[#E5C784]">
              {witness.sanskritOrLocalTitle}
            </p>
          )}
        </div>

        <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 py-4 border-y border-[#C9A255]/25 text-xs font-sans-ui">
          <div>
            <dt className="text-[#B8AF9E]">Associated Granth</dt>
            <dd className="mt-0.5">
              <button
                type="button"
                onClick={() => onOpenGrantha(witness.associatedGranthaId)}
                className="text-[#E5C784] hover:text-[#F7E8C6] font-medium text-left cursor-pointer"
              >
                {witness.associatedGranthaTitle} →
              </button>
            </dd>
          </div>
          <div>
            <dt className="text-[#B8AF9E]">Language &amp; Script</dt>
            <dd className="text-[#F4EDE0] font-medium mt-0.5">
              {witness.language} · {witness.script}
            </dd>
          </div>
          <div>
            <dt className="text-[#B8AF9E]">Catalogue / Shelfmark</dt>
            <dd className="text-[#F4EDE0] font-medium mt-0.5">
              {witness.catalogueNumber}
              {witness.siglum ? ` (Siglum ${witness.siglum})` : ''}
            </dd>
          </div>
          <div>
            <dt className="text-[#B8AF9E]">Holding Repository</dt>
            <dd className="text-[#F4EDE0] font-medium mt-0.5">
              {witness.repository}
            </dd>
          </div>
        </dl>

        {(witness.microfilmOrAltId || witness.secondaryIdentifierNote) && (
          <div className="space-y-1.5 text-xs font-sans-ui">
            {witness.microfilmOrAltId && (
              <p className="text-[#CEC5B4]">
                <span className="text-[#E5C784] font-medium">Microfilm / Project ID:</span>{' '}
                {witness.microfilmOrAltId}
              </p>
            )}
            {witness.secondaryIdentifierNote && (
              <p className="text-[#B8AF9E] leading-relaxed">
                <span className="text-[#E5C784] font-medium">Identifier &amp; Physical Object Note:</span>{' '}
                {witness.secondaryIdentifierNote}
              </p>
            )}
          </div>
        )}

        {/* Separated Verification Statuses (Catalogue · Facsimile · Transcription · Collation) */}
        <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-4 border-t border-[#C9A255]/25 text-xs font-sans-ui">
          <div className="rounded-xl p-3 bg-[#121520]/82 border border-[#C9A255]/25 space-y-0.5">
            <dt className="text-[#B8AF9E]">1. Catalogue Verification</dt>
            <dd className="text-[#E5C784] font-medium">{witness.catalogueStatus}</dd>
          </div>
          <div className="rounded-xl p-3 bg-[#121520]/82 border border-[#C9A255]/25 space-y-0.5">
            <dt className="text-[#B8AF9E]">2. Facsimile Availability</dt>
            <dd className="text-[#F4EDE0] font-medium">{witness.facsimileStatus}</dd>
          </div>
          <div className="rounded-xl p-3 bg-[#121520]/82 border border-[#C9A255]/25 space-y-0.5">
            <dt className="text-[#B8AF9E]">3. Transcription Verification</dt>
            <dd className="text-[#CEC5B4] font-medium">{witness.transcriptionStatus}</dd>
          </div>
          <div className="rounded-xl p-3 bg-[#121520]/82 border border-[#C9A255]/25 space-y-0.5">
            <dt className="text-[#B8AF9E]">4. Textual Collation</dt>
            <dd className="text-[#CEC5B4] font-medium">{witness.collationStatus}</dd>
          </div>
        </dl>
        </div>
      </header>

      {/* B. Original Manuscript */}
      <section className="matrix-panel rounded-2xl p-5 sm:p-6 space-y-4">
        <div>
          <p className="text-xs font-devanagari text-[var(--gold)]">मूल हस्तलिखित पाण्डुलिपि</p>
          <h2 className="text-lg font-display font-semibold text-[var(--ink-primary)]">
            B. Original Manuscript &amp; Physical Witness
          </h2>
        </div>

        <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-sans-ui">
          <div className="rounded-xl p-3.5 bg-[var(--surface-subtle)] border border-[var(--border-subtle)] space-y-1">
            <dt className="text-[var(--ink-muted)]">Material</dt>
            <dd className="text-[var(--ink-primary)] font-medium">{witness.material}</dd>
          </div>
          <div className="rounded-xl p-3.5 bg-[var(--surface-subtle)] border border-[var(--border-subtle)] space-y-1">
            <dt className="text-[var(--ink-muted)]">Documented Date</dt>
            <dd className="text-[var(--ink-primary)] font-medium">{witness.estimatedDate}</dd>
            <dd className="text-[11px] text-[var(--ink-muted)] leading-snug">{witness.dateBasis}</dd>
          </div>
          <div className="rounded-xl p-3.5 bg-[var(--surface-subtle)] border border-[var(--border-subtle)] space-y-1">
            <dt className="text-[var(--ink-muted)]">Folio / Extent Reference</dt>
            <dd className="text-[var(--ink-primary)] font-medium">{witness.folioReference}</dd>
          </div>
        </dl>

        <div className="rounded-xl p-4 bg-[var(--surface-subtle)] border border-[var(--border-subtle)] space-y-2">
          <div className="flex items-center gap-2 text-xs font-sans-ui font-semibold text-[var(--celestial)]">
            <ScrollText className="w-4 h-4" />
            {witness.facsimileAvailable
              ? 'Digital Facsimile Available at Holding Institution'
              : 'No Public Facsimile Scan Embedded'}
          </div>
          <p className="text-xs font-sans-ui text-[var(--ink-secondary)] leading-relaxed">
            {witness.facsimileStatusNote}
          </p>
          {witness.collectionUrl && (
            <p className="text-xs font-sans-ui text-[var(--gold)] break-all pt-1">
              Digital Record Reference: {witness.collectionUrl}
            </p>
          )}
        </div>
      </section>

      {/* C. Verified Text */}
      <section className="matrix-panel rounded-2xl p-5 sm:p-6 space-y-4">
        <div>
          <p className="text-xs font-devanagari text-[var(--gold)]">सत्यापित पाठ एवं प्रतिलेखन</p>
          <h2 className="text-lg font-display font-semibold text-[var(--ink-primary)]">
            C. Verified Manuscript Transcription
          </h2>
        </div>

        <div className="text-xs font-sans-ui text-[var(--ink-secondary)] space-y-1">
          <p>
            <span className="text-[var(--gold)] font-medium">Section / Text Coverage:</span>{' '}
            {witness.textSectionReference}
          </p>
          <p>
            <span className="text-[var(--gold)] font-medium">Folio Reference:</span>{' '}
            {witness.folioReference}
          </p>
        </div>

        {witness.originalText || witness.verifiedTranscription ? (
          <div className="rounded-xl p-4 bg-[var(--surface-subtle)] border border-[var(--border-subtle)] space-y-3">
            {witness.originalText && (
              <p className="font-devanagari text-lg text-[var(--ink-primary)] leading-[1.9] whitespace-pre-line">
                {witness.originalText}
              </p>
            )}
            {witness.verifiedTranscription && (
              <p className="text-xs sm:text-sm font-sans-ui text-[var(--ink-secondary)] leading-relaxed whitespace-pre-line">
                {witness.verifiedTranscription}
              </p>
            )}
            {witness.transliteration && (
              <p className="text-xs italic text-[var(--ink-muted)] leading-relaxed whitespace-pre-line">
                {witness.transliteration}
              </p>
            )}
          </div>
        ) : (
          <div className="rounded-xl p-4 bg-[var(--surface-subtle)] border border-[var(--border-subtle)] space-y-2">
            <div className="flex items-center gap-2 text-xs font-sans-ui font-semibold text-[var(--gold)]">
              <FileText className="w-4 h-4" />
              Diplomatic Transcription Unavailable / Pending Verification
            </div>
            <p className="text-xs font-sans-ui text-[var(--ink-secondary)] leading-relaxed">
              {witness.transcriptionStatusNote}
            </p>
          </div>
        )}
      </section>

      {/* D. Textual Verification */}
      <section className="matrix-panel-subtle rounded-2xl p-5 sm:p-6 space-y-4">
        <div>
          <p className="text-xs font-devanagari text-[var(--gold)]">पाठ-समीक्षा एवं पाठान्तर</p>
          <h2 className="text-lg font-display font-semibold text-[var(--ink-primary)]">
            D. Textual Verification &amp; Edition Comparison
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-sans-ui">
          <div className="rounded-xl p-4 border border-[var(--border-subtle)] bg-[var(--surface-elevated)] space-y-1.5">
            <p className="font-semibold text-[var(--gold)]">
              Manuscript Condition &amp; Variants
            </p>
            <p className="text-[var(--ink-secondary)] leading-relaxed">
              {witness.variantsAndCondition}
            </p>
          </div>
          <div className="rounded-xl p-4 border border-[var(--border-subtle)] bg-[var(--surface-elevated)] space-y-1.5">
            <p className="font-semibold text-[var(--celestial)]">
              Distinction from Published Editions
            </p>
            <p className="text-[var(--ink-secondary)] leading-relaxed">
              {witness.editionComparisonNote}
            </p>
          </div>
        </div>

        <div className="space-y-2 pt-2">
          <p className="text-xs font-sans-ui font-semibold text-[var(--gold)]">
            Scholarly &amp; Verification References
          </p>
          <ul className="space-y-1.5 text-xs font-sans-ui text-[var(--ink-secondary)]">
            {witness.scholarlySources.map((src) => (
              <li
                key={src}
                className="pb-1.5 border-b border-[var(--border-subtle)] last:border-b-0 last:pb-0 leading-relaxed"
              >
                {src}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* E. Provenance */}
      <section className="matrix-panel-subtle rounded-2xl p-5 sm:p-6 space-y-3">
        <div>
          <p className="text-xs font-devanagari text-[var(--gold)]">संग्रहण एवं उत्पत्ति प्रमाण</p>
          <h2 className="text-lg font-display font-semibold text-[var(--ink-primary)]">
            E. Provenance &amp; Institutional Record
          </h2>
        </div>

        <dl className="space-y-2.5 text-xs font-sans-ui">
          <div>
            <dt className="text-[var(--ink-muted)]">Holding Institution</dt>
            <dd className="text-[var(--ink-primary)] font-medium mt-0.5">{witness.repository}</dd>
          </div>
          <div>
            <dt className="text-[var(--ink-muted)]">Catalogue Record</dt>
            <dd className="text-[var(--ink-primary)] mt-0.5">
              {witness.catalogueNumber}
              {witness.microfilmOrAltId ? ` · ${witness.microfilmOrAltId}` : ''}
            </dd>
          </div>
          {witness.collectionUrl && (
            <div>
              <dt className="text-[var(--ink-muted)]">Digital Collection URL</dt>
              <dd className="text-[var(--celestial)] break-all mt-0.5">{witness.collectionUrl}</dd>
            </div>
          )}
          <div>
            <dt className="text-[var(--ink-muted)]">Provenance Documentation</dt>
            <dd className="text-[var(--ink-secondary)] leading-relaxed mt-0.5">
              {witness.provenanceNote}
            </dd>
          </div>
        </dl>

        <div className="pt-3 border-t border-[var(--border-subtle)]">
          <button
            type="button"
            onClick={() => onOpenGrantha(witness.associatedGranthaId)}
            className="inline-flex items-center gap-1.5 text-xs font-sans-ui font-medium text-[var(--gold)] hover:text-[var(--gold-bright)] cursor-pointer"
          >
            <BookOpen className="w-3.5 h-3.5" />
            Read associated Granth in Granth Mahakosh: {witness.associatedGranthaTitle} →
          </button>
        </div>
      </section>
    </div>
  );
}
