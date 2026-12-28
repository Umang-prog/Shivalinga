import { useState } from 'react';
import { ArrowLeft, BookOpen } from 'lucide-react';
import { ARCHIVE_MANUSCRIPT_DETAILS } from '../data/archiveManuscripts';
import { type CatalogueRecord, type ShaivaRealmId } from '../types/shiva';

interface ArchiveManuscriptDetailViewProps {
  record: CatalogueRecord;
  onBack: () => void;
  onOpenTradition?: (realmId: ShaivaRealmId) => void;
}

export function ArchiveManuscriptDetailView({
  record,
  onBack,
  onOpenTradition,
}: ArchiveManuscriptDetailViewProps) {
  const detail = ARCHIVE_MANUSCRIPT_DETAILS[record.id];
  const [selectedPassageIdx, setSelectedPassageIdx] = useState(0);
  const [showTransliteration, setShowTransliteration] = useState(true);

  if (!detail) {
    return (
      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 pt-5 pb-28 space-y-5">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 min-h-[40px] text-xs font-sans-ui font-medium text-[var(--gold)] hover:text-[var(--gold-bright)] cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Manuscript Archive
        </button>
        <div className="matrix-panel rounded-3xl p-6 space-y-3">
          <h1 className="text-2xl font-display font-semibold text-[var(--ink-primary)]">
            {record.title}
          </h1>
          <p className="font-devanagari text-base text-[var(--gold)]">
            {record.sanskritTitle}
          </p>
          <p className="text-xs font-sans-ui text-[var(--ink-muted)]">
            Bibliographic Record — Verified original source text has not yet been digitized here.
          </p>
        </div>
      </div>
    );
  }

  const hasPassages = detail.passages.length > 0;
  const activePassage = hasPassages
    ? detail.passages[Math.min(selectedPassageIdx, detail.passages.length - 1)]
    : null;

  return (
    <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 pt-5 pb-28 space-y-6">
      {/* Top Return Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 min-h-[40px] text-xs font-sans-ui font-medium text-[var(--gold)] hover:text-[var(--gold-bright)] cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Archive
        </button>
        {onOpenTradition && (
          <button
            type="button"
            onClick={() => onOpenTradition(record.realmId)}
            className="text-xs font-sans-ui text-[var(--ink-secondary)] hover:text-[var(--gold)] cursor-pointer"
          >
            Open {record.realmLabel} Library →
          </button>
        )}
      </div>

      {/* A. Manuscript Identity & Historical Information */}
      <header className="matrix-plaque rounded-3xl p-6 sm:p-8 space-y-5">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-sans-ui">
            <span className="text-[var(--celestial)]">
              {record.realmLabel} · {record.kind}
            </span>
            <span
              className={
                detail.digitizationStatus === 'Bibliographic Information Only'
                  ? 'text-[var(--ink-muted)] font-medium'
                  : 'text-[var(--gold)] font-medium'
              }
            >
              {detail.digitizationStatus}
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-display font-semibold text-gold-sculpted leading-tight">
            {record.title}
          </h1>
          <p className="font-devanagari text-lg text-[var(--gold)]">
            {record.sanskritTitle}
          </p>
        </div>

        <dl className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-4 border-y border-[var(--border-subtle)] text-xs font-sans-ui">
          <div>
            <dt className="text-[var(--ink-muted)]">Author / Attribution</dt>
            <dd className="text-[var(--ink-primary)] font-medium mt-0.5">{record.author}</dd>
          </div>
          <div>
            <dt className="text-[var(--ink-muted)]">Historical Era</dt>
            <dd className="text-[var(--ink-primary)] font-medium mt-0.5">{record.era}</dd>
          </div>
          <div>
            <dt className="text-[var(--ink-muted)]">Source Language</dt>
            <dd className="text-[var(--ink-primary)] font-medium mt-0.5">{detail.sourceLanguage}</dd>
          </div>
          <div>
            <dt className="text-[var(--ink-muted)]">Hindi Translation</dt>
            <dd className="text-[var(--ink-primary)] font-medium mt-0.5">
              {detail.hindiTranslationAvailable ? 'Available (passages)' : 'Unavailable'}
            </dd>
          </div>
        </dl>

        <div className="space-y-2 text-xs font-sans-ui">
          <p className="text-[var(--ink-secondary)]">
            <span className="text-[var(--gold)] font-medium">Extent:</span> {detail.extentNote}
          </p>
          <p className="text-[var(--ink-muted)] leading-relaxed">{detail.statusNote}</p>
        </div>
      </header>

      {/* B & D. Original Source Text, Readable Passages & Direct Hindi Translation */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-3 px-0.5">
          <div>
            <p className="text-xs font-devanagari text-[var(--gold)]">
              {detail.sourceLanguage === 'Tamil'
                ? 'மூல தமிழ் பாடம் एवं हिन्दी अर्थ'
                : 'मूल संस्कृत पाठ एवं हिन्दी अर्थ'}
            </p>
            <h2 className="text-lg sm:text-xl font-display font-semibold text-[var(--ink-primary)]">
              Original Source Text &amp; Passages
            </h2>
          </div>
          {hasPassages && (
            <button
              type="button"
              onClick={() => setShowTransliteration((v) => !v)}
              className={`min-h-[34px] px-3 rounded-lg text-xs font-sans-ui border cursor-pointer transition-colors ${
                showTransliteration
                  ? 'border-[var(--gold)] bg-[var(--gold-soft)] text-[var(--gold)] font-medium'
                  : 'border-[var(--border-subtle)] text-[var(--ink-muted)]'
              }`}
            >
              IAST Transliteration
            </button>
          )}
        </div>

        {!hasPassages ? (
          <div className="matrix-panel rounded-2xl p-6 space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-sans-ui font-semibold text-[var(--gold)]">
              <BookOpen className="w-4 h-4" />
              Original Text Not Yet Digitized
            </div>
            <p className="text-xs sm:text-sm font-sans-ui text-[var(--ink-secondary)] leading-relaxed">
              This manuscript survives in an academic critical edition that is not openly transcribed verbatim in public digital repositories. Rather than inventing or approximating original Sanskrit verses, this record preserves verified structural metadata, historical context, manuscript shelfmarks, and published edition citations.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {detail.passages.length > 1 && (
              <div className="flex flex-wrap gap-2">
                {detail.passages.map((p, idx) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setSelectedPassageIdx(idx)}
                    className={`min-h-[36px] px-3.5 rounded-lg text-xs font-sans-ui border cursor-pointer transition-colors ${
                      idx === selectedPassageIdx
                        ? 'border-[var(--gold)] bg-[var(--gold)] text-[var(--gold-ink)] font-semibold'
                        : 'border-[var(--border-subtle)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                    }`}
                  >
                    {p.ref}
                  </button>
                ))}
              </div>
            )}

            {activePassage && (
              <article className="matrix-panel rounded-3xl p-5 sm:p-7 space-y-5">
                <header className="text-center space-y-1 pb-4 border-b border-[var(--border-subtle)]">
                  <p className="text-xs font-sans-ui text-[var(--celestial)]">
                    {activePassage.chapterTitle}
                  </p>
                  <p className="text-xs font-sans-ui text-[var(--gold)] font-medium">
                    {record.title} · {activePassage.ref}
                  </p>
                </header>

                <div className="py-1.5 px-1 text-center space-y-3">
                  <p className="font-devanagari text-lg sm:text-xl text-[var(--ink-primary)] leading-[1.95] whitespace-pre-line break-words [overflow-wrap:anywhere]">
                    {activePassage.originalText}
                  </p>
                  {showTransliteration && (
                    <p className="text-xs sm:text-sm italic text-[var(--ink-muted)] max-w-2xl mx-auto leading-relaxed whitespace-pre-line break-words [overflow-wrap:anywhere]">
                      {activePassage.transliteration}
                    </p>
                  )}
                </div>

                {/* Word-by-word meanings (Padārtha) where available */}
                {activePassage.wordMeanings && activePassage.wordMeanings.length > 0 && (
                  <div className="rounded-xl p-4 sm:p-5 bg-[var(--surface-subtle)] border border-[var(--border-subtle)] space-y-2.5">
                    <p className="text-xs font-sans-ui font-semibold text-[var(--celestial)]">
                      पदार्थ · Word-by-Word Meanings
                    </p>
                    <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
                      {activePassage.wordMeanings.map((wm, idx) => (
                        <div
                          key={`${activePassage.id}-wm-${idx}`}
                          className="pb-2 border-b border-[var(--border-subtle)]/70 min-w-0 space-y-0.5"
                        >
                          <dt className="font-devanagari text-xs font-semibold text-[var(--ink-primary)] leading-snug break-words [overflow-wrap:anywhere]">
                            {wm.term}
                          </dt>
                          <dd className="text-[11.5px] font-sans-ui text-[var(--ink-muted)] leading-relaxed break-words [overflow-wrap:anywhere]">
                            {wm.meaning}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                )}

                {/* Direct Hindi Translation & English Meaning */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 border-t border-[var(--border-subtle)]">
                  <div className="space-y-1">
                    <p className="text-xs font-sans-ui font-semibold text-[var(--gold)]">
                      हिन्दी अनुवाद एवं अर्थ
                    </p>
                    <p className="font-devanagari text-sm text-[var(--ink-primary)] leading-relaxed">
                      {activePassage.hindi}
                    </p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs font-sans-ui font-semibold text-[var(--celestial)]">
                      English Translation
                    </p>
                    <p className="text-xs sm:text-sm font-sans-ui text-[var(--ink-secondary)] leading-relaxed">
                      {activePassage.english}
                    </p>
                  </div>
                </div>

                {/* Passage-level Philosophical Commentary */}
                <div className="rounded-xl p-4 bg-[var(--surface-subtle)] border border-[var(--border-subtle)] space-y-1.5">
                  <p className="text-xs font-sans-ui font-semibold text-[var(--gold)]">
                    दार्शनिक व्याख्या · Textual Context
                  </p>
                  <p className="font-devanagari text-xs sm:text-sm text-[var(--ink-primary)] leading-relaxed">
                    {activePassage.explanationHi}
                  </p>
                  <p className="text-xs font-sans-ui text-[var(--ink-secondary)] leading-relaxed">
                    {activePassage.explanationEn}
                  </p>
                </div>

                {/* Traditional Bhāṣya / Ṭīkā Commentary Reference */}
                {(activePassage.bhashyaTitle || activePassage.bhashyaNoteEn || activePassage.bhashyaNoteHi) && (
                  <div className="rounded-xl p-4 border border-[var(--gold)]/30 bg-[var(--gold-soft)]/35 space-y-1.5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="text-xs font-sans-ui font-semibold text-[var(--gold)]">
                        प्रामाणिक भाष्य / टीका · {activePassage.bhashyaTitle ?? 'Classical Commentary'}
                      </p>
                      {(activePassage.bhashyaAuthor || activePassage.bhashyaEra) && (
                        <span className="text-[11px] font-sans-ui text-[var(--ink-muted)]">
                          {[activePassage.bhashyaAuthor, activePassage.bhashyaEra].filter(Boolean).join(' · ')}
                        </span>
                      )}
                    </div>
                    {activePassage.bhashyaNoteHi && (
                      <p className="font-devanagari text-xs sm:text-sm text-[var(--ink-primary)] leading-relaxed">
                        {activePassage.bhashyaNoteHi}
                      </p>
                    )}
                    {activePassage.bhashyaNoteEn && (
                      <p className="text-xs font-sans-ui text-[var(--ink-secondary)] leading-relaxed">
                        {activePassage.bhashyaNoteEn}
                      </p>
                    )}
                  </div>
                )}

                <footer className="pt-2 border-t border-[var(--border-subtle)] text-[11px] font-sans-ui text-[var(--ink-muted)]">
                  Source Citation: {activePassage.sourceCitation}
                </footer>
              </article>
            )}
          </div>
        )}
      </section>

      {/* C. Chapter-Wise / Section-Wise Structure */}
      <section className="matrix-panel-subtle rounded-2xl p-5 sm:p-6 space-y-4">
        <div>
          <p className="text-xs font-devanagari text-[var(--gold)]">अध्याय एवं प्रकरण संरचना</p>
          <h2 className="text-lg font-display font-semibold text-[var(--ink-primary)]">
            Original Chapter &amp; Section Structure
          </h2>
        </div>
        <div className="divide-y divide-[var(--border-subtle)]">
          {detail.chapters.map((ch) => (
            <div key={ch.section} className="py-3 flex flex-col sm:flex-row sm:items-start justify-between gap-2">
              <div className="space-y-0.5">
                <div className="flex flex-wrap items-baseline gap-2">
                  <span className="text-xs font-sans-ui font-semibold text-[var(--gold)]">
                    {ch.section}
                  </span>
                  <h3 className="text-sm font-display font-semibold text-[var(--ink-primary)]">
                    {ch.title}
                  </h3>
                  {ch.titleLocal && (
                    <span className="font-devanagari text-xs text-[var(--ink-muted)]">
                      {ch.titleLocal}
                    </span>
                  )}
                </div>
                <p className="text-xs font-sans-ui text-[var(--ink-secondary)] leading-relaxed">
                  {ch.summary}
                </p>
              </div>
              {ch.hasDigitizedSample && (
                <span className="text-[11px] font-sans-ui text-[var(--celestial)] whitespace-nowrap shrink-0">
                  Sample Above
                </span>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* E. Detailed Philosophical Explanation */}
      <section className="matrix-panel rounded-2xl p-5 sm:p-6 space-y-3">
        <div>
          <p className="text-xs font-devanagari text-[var(--gold)]">दार्शनिक सार</p>
          <h2 className="text-lg font-display font-semibold text-[var(--ink-primary)]">
            Philosophical Significance
          </h2>
        </div>
        <p className="text-xs sm:text-sm font-sans-ui text-[var(--ink-secondary)] leading-relaxed">
          {detail.philosophicalOverviewEn}
        </p>
        <p className="font-devanagari text-sm text-[var(--ink-primary)] leading-relaxed">
          {detail.philosophicalOverviewHi}
        </p>
      </section>

      {/* F. Traditional Commentaries & Related Works */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="matrix-panel-subtle rounded-2xl p-5 space-y-3">
          <div>
            <p className="text-xs font-devanagari text-[var(--gold)]">प्रामाणिक टीका एवं भाष्य</p>
            <h2 className="text-base font-display font-semibold text-[var(--ink-primary)]">
              Traditional Commentaries
            </h2>
          </div>
          <div className="space-y-3">
            {detail.commentaries.map((c) => (
              <div key={c.title} className="pb-3 border-b border-[var(--border-subtle)] last:border-b-0 last:pb-0 space-y-0.5">
                <p className="text-xs font-sans-ui font-semibold text-[var(--ink-primary)]">
                  {c.title}
                </p>
                <p className="text-[11px] font-sans-ui text-[var(--gold)]">
                  {c.author} · {c.era}
                </p>
                <p className="text-xs font-sans-ui text-[var(--ink-secondary)] leading-relaxed">
                  {c.notes}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="matrix-panel-subtle rounded-2xl p-5 space-y-3">
          <div>
            <p className="text-xs font-devanagari text-[var(--gold)]">संबद्ध ग्रंथ</p>
            <h2 className="text-base font-display font-semibold text-[var(--ink-primary)]">
              Related Works &amp; Cross-References
            </h2>
          </div>
          <ul className="space-y-2 text-xs font-sans-ui text-[var(--ink-secondary)]">
            {detail.relatedWorks.map((rw) => (
              <li key={rw} className="pb-2 border-b border-[var(--border-subtle)] last:border-b-0 last:pb-0">
                {rw}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* G. Source Editions & Manuscript References */}
      <section className="matrix-panel-subtle rounded-2xl p-5 sm:p-6 space-y-3">
        <div>
          <p className="text-xs font-devanagari text-[var(--gold)]">संस्करण एवं पाण्डुलिपि संदर्भ</p>
          <h2 className="text-base font-display font-semibold text-[var(--ink-primary)]">
            Published Editions &amp; Manuscript Sources
          </h2>
        </div>
        <div className="space-y-3">
          {detail.editions.map((ed) => (
            <div key={ed.edition} className="pb-3 border-b border-[var(--border-subtle)] last:border-b-0 last:pb-0 space-y-0.5">
              <p className="text-xs font-sans-ui font-semibold text-[var(--ink-primary)]">
                {ed.edition}
              </p>
              <p className="text-xs font-sans-ui text-[var(--ink-secondary)] leading-relaxed">
                {ed.details}
              </p>
              {ed.repository && (
                <p className="text-[11px] font-sans-ui text-[var(--celestial)]">
                  Repository: {ed.repository}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
