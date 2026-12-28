import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Bookmark,
  Check,
  ChevronDown,
  Columns2,
  Copy,
  MessageSquareText,
  X,
} from 'lucide-react';
import type {
  BibleChapter,
  BibleDifficultPassage,
  BiblePericope,
  BibleVerse,
} from '../types/bible';
import { buildAiProviderUrl, buildBibleAiPrompt } from '../utils/bibleUtils';
import {
  type CrossReferenceIndex,
  type GospelCrossReferenceBundle,
  type ParsedGospelReference,
  type ResolvedGospelReference,
  resolveParsedGospelReference,
} from '../utils/crossReferenceUtils';
import { LinkedScriptureText } from './LinkedScriptureText';

interface BibleCommentaryPanelProps {
  chapter: BibleChapter;
  verse: BibleVerse;
  pericope: BiblePericope;
  difficultPassage: BibleDifficultPassage | null;
  pericopeDifficultPassages: BibleDifficultPassage[];
  crossRefIndex: CrossReferenceIndex;
  crossRefBundle: GospelCrossReferenceBundle;
  deepExpanded: boolean;
  onToggleDeepExpanded: () => void;
  onJumpToVerse: (verseNumber: number, openDeep?: boolean) => void;
  onJumpToCrossReference: (
    bookId: string,
    chapterNumber: number,
    verseNumber: number,
  ) => void;
  onOpenParallelComparison: () => void;
  isSaved: boolean;
  onToggleSave: () => void;
  onCloseMobile?: () => void;
}

export function BibleCommentaryPanel({
  chapter,
  verse,
  pericope,
  difficultPassage,
  pericopeDifficultPassages,
  crossRefIndex,
  crossRefBundle,
  deepExpanded,
  onToggleDeepExpanded,
  onJumpToVerse,
  onJumpToCrossReference,
  onOpenParallelComparison,
  isSaved,
  onToggleSave,
  onCloseMobile,
}: BibleCommentaryPanelProps) {
  const [aiOpen, setAiOpen] = useState(false);
  const [customQuestion, setCustomQuestion] = useState('');
  const [copied, setCopied] = useState(false);
  const [copyFallbackNotice, setCopyFallbackNotice] = useState(false);
  const [previewRef, setPreviewRef] = useState<ResolvedGospelReference | null>(
    null,
  );
  const [showAllRelated, setShowAllRelated] = useState(false);
  const previewCardRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setCopied(false);
    setCopyFallbackNotice(false);
  }, [chapter.id, verse.verse, customQuestion]);

  useEffect(() => {
    setPreviewRef(null);
    setShowAllRelated(false);
  }, [chapter.id, pericope.id]);

  const handleSelectInlineCitation = (parsed: ParsedGospelReference) => {
    const resolved = resolveParsedGospelReference(
      parsed,
      crossRefIndex.chaptersByKey,
      'outgoing',
      'Zmínka ve výkladu',
    );
    if (!resolved) return;
    setPreviewRef(resolved);
    setTimeout(() => {
      previewCardRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
      });
    }, 30);
  };

  const handleTogglePreviewRef = (ref: ResolvedGospelReference) => {
    setPreviewRef((prev) => (prev?.id === ref.id ? null : ref));
  };

  const promptText = useMemo(
    () =>
      buildBibleAiPrompt({
        chapter,
        verse,
        pericope,
        userQuestion: customQuestion,
      }),
    [chapter, verse, pericope, customQuestion],
  );

  const geminiUrl = useMemo(
    () => buildAiProviderUrl('gemini', promptText),
    [promptText],
  );
  const chatGptUrl = useMemo(
    () => buildAiProviderUrl('chatgpt', promptText),
    [promptText],
  );

  const handleCopyPrompt = async () => {
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(promptText);
        setCopied(true);
        setCopyFallbackNotice(false);
        return;
      }
    } catch {
      // Try execCommand fallback below
    }

    try {
      const textarea = document.createElement('textarea');
      textarea.value = promptText;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(textarea);
      if (ok) {
        setCopied(true);
        setCopyFallbackNotice(false);
        return;
      }
    } catch {
      // Fall through to manual notice
    }

    setCopyFallbackNotice(true);
  };

  return (
    <div className="space-y-5">
      {/* Hlavička vybraného verše */}
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-xs font-medium text-[var(--color-text-muted)]">
            {pericope.rangeLabel} · {pericope.title}
          </p>
          <h2 className="mt-1 font-serif text-xl font-semibold tracking-tight text-[var(--color-primary)] sm:text-2xl [text-wrap:balance]">
            {chapter.bookName} {chapter.chapter},{verse.verse}
          </h2>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={onToggleSave}
            aria-pressed={isSaved}
            aria-label={
              isSaved
                ? `Odebrat verš ${chapter.bookName} ${chapter.chapter},${verse.verse} z uložených`
                : `Uložit verš ${chapter.bookName} ${chapter.chapter},${verse.verse} k rozjímání`
            }
            className={[
              'inline-flex min-h-[44px] items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]',
              isSaved
                ? 'border-[var(--color-accent)] bg-[var(--color-accent-soft)] text-[var(--color-text)]'
                : 'border-[var(--color-border)] text-[var(--color-text-muted)] hover:bg-[var(--color-surface-muted)] hover:text-[var(--color-text)]',
            ].join(' ')}
          >
            <Bookmark
              className={[
                'h-4 w-4',
                isSaved ? 'fill-[var(--color-accent)] text-[var(--color-accent)]' : '',
              ].join(' ')}
              aria-hidden="true"
            />
            <span>{isSaved ? 'Uloženo' : 'Uložit větu'}</span>
          </button>

          {onCloseMobile && (
            <button
              type="button"
              onClick={onCloseMobile}
              aria-label="Zavřít komentář"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-[var(--color-border)] text-[var(--color-text-muted)] transition-colors hover:bg-[var(--color-surface-muted)] hover:text-[var(--color-text)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      <blockquote className="rounded-2xl bg-[var(--color-surface-muted)]/60 px-4 py-3.5 font-serif text-[16px] leading-relaxed text-[var(--color-text)]">
        {verse.text}
      </blockquote>

      {verse.footnote && (
        <p className="text-sm leading-relaxed text-[var(--color-text-muted)]">
          {verse.footnote}
        </p>
      )}

      {/* Delší výklad problematické či nejasné pasáže */}
      {difficultPassage ? (
        <section
          aria-label={`Delší výklad nejasné pasáže ${difficultPassage.rangeLabel}`}
          className="border-t border-[var(--color-border)] pt-5"
        >
          <p className="text-xs font-medium text-[var(--color-text-muted)]">
            Nejasná pasáž · {difficultPassage.rangeLabel}
          </p>
          <h3 className="mt-1 font-serif text-[17px] font-semibold leading-snug text-[var(--color-primary)]">
            {difficultPassage.questionTitle}
          </h3>
          {!deepExpanded && (
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-text-muted)]">
              {difficultPassage.shortHint}
            </p>
          )}

          <button
            type="button"
            onClick={onToggleDeepExpanded}
            aria-expanded={deepExpanded}
            className="mt-3 inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[var(--color-accent)] bg-[var(--color-accent-soft)]/55 px-4 py-2 text-sm font-medium text-[var(--color-primary)] whitespace-nowrap shrink-0 transition-colors hover:bg-[var(--color-accent-soft)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
          >
            <span>
              {deepExpanded ? 'Skrýt delší výklad' : 'Zobrazit delší výklad'}
            </span>
            <ChevronDown
              className={[
                'h-4 w-4 text-[var(--color-accent)] transition-transform duration-150',
                deepExpanded ? 'rotate-180' : '',
              ].join(' ')}
              aria-hidden="true"
            />
          </button>

          {deepExpanded && (
            <div className="mt-4 space-y-3.5">
              {difficultPassage.paragraphs.map((paragraph, index) => (
                <p
                  key={`${difficultPassage.id}-p-${index}`}
                  className="text-[15px] leading-[1.72] text-[var(--color-text)]"
                >
                  <LinkedScriptureText
                    text={paragraph}
                    chaptersByKey={crossRefIndex.chaptersByKey}
                    onSelectCitation={handleSelectInlineCitation}
                  />
                </p>
              ))}
              <div className="border-t border-[var(--color-border)] pt-3.5">
                <p className="text-xs font-semibold tracking-wide text-[var(--color-text-muted)]">
                  Shrnutí
                </p>
                <p className="mt-1 text-sm font-medium leading-relaxed text-[var(--color-primary)]">
                  <LinkedScriptureText
                    text={difficultPassage.keyTakeaway}
                    chaptersByKey={crossRefIndex.chaptersByKey}
                    onSelectCitation={handleSelectInlineCitation}
                  />
                </p>
              </div>
            </div>
          )}
        </section>
      ) : (
        pericopeDifficultPassages.length > 0 && (
          <div className="border-t border-[var(--color-border)] pt-4">
            <p className="text-xs font-medium text-[var(--color-text-muted)]">
              Delší výklad nejasného místa v tomto oddílu
            </p>
            <div className="mt-2 space-y-1.5">
              {pericopeDifficultPassages.map((dp) => (
                <button
                  key={dp.id}
                  type="button"
                  onClick={() => onJumpToVerse(dp.verseStart, true)}
                  className="flex min-h-[44px] w-full items-center justify-between gap-3 rounded-xl px-2.5 py-2 text-left text-sm font-medium text-[var(--color-primary)] transition-colors hover:bg-[var(--color-surface-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
                >
                  <span className="leading-snug">
                    {dp.rangeLabel} · {dp.questionTitle}
                  </span>
                  <span className="text-xs font-semibold text-[var(--color-accent)] whitespace-nowrap shrink-0">
                    Zobrazit
                  </span>
                </button>
              ))}
            </div>
          </div>
        )
      )}

      {/* Strukturovaný katolický komentář */}
      <div className="space-y-4 border-t border-[var(--color-border)] pt-5">
        <div>
          <h3 className="text-xs font-semibold tracking-wide text-[var(--color-text-muted)]">
            Kontext pasáže
          </h3>
          <p className="mt-1.5 text-[15px] leading-relaxed text-[var(--color-text)]">
            <LinkedScriptureText
              text={pericope.context}
              chaptersByKey={crossRefIndex.chaptersByKey}
              onSelectCitation={handleSelectInlineCitation}
            />
          </p>
        </div>

        <div className="border-t border-[var(--color-border)] pt-4">
          <h3 className="text-xs font-semibold tracking-wide text-[var(--color-text-muted)]">
            Katolický pohled a tradice
          </h3>
          <p className="mt-1.5 text-[15px] leading-relaxed text-[var(--color-text)]">
            <LinkedScriptureText
              text={pericope.catholicTradition}
              chaptersByKey={crossRefIndex.chaptersByKey}
              onSelectCitation={handleSelectInlineCitation}
            />
          </p>
        </div>

        <div className="border-t border-[var(--color-border)] pt-4">
          <h3 className="text-xs font-semibold tracking-wide text-[var(--color-text-muted)]">
            Krok pro dnešek (Lectio Divina)
          </h3>
          <p className="mt-1.5 text-[15px] font-medium leading-relaxed text-[var(--color-primary)]">
            {pericope.lectioDivinaQuestion}
          </p>
          <p className="mt-2 text-sm italic leading-relaxed text-[var(--color-text-muted)]">
            {pericope.prayerImpulse}
          </p>
        </div>

        {(crossRefBundle.allUniqueGospelRefs.length > 0 ||
          crossRefBundle.otherScriptureRefs.length > 0 ||
          previewRef) && (
          <div className="border-t border-[var(--color-border)] pt-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-xs font-semibold tracking-wide text-[var(--color-text-muted)]">
                Souvislosti a paralely v evangeliích
              </h3>

              {crossRefBundle.parallelBooksCount >= 2 && (
                <button
                  type="button"
                  onClick={onOpenParallelComparison}
                  className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-[var(--color-accent)]/70 bg-[var(--color-accent-soft)]/50 px-2.5 py-1 text-xs font-semibold text-[var(--color-primary)] whitespace-nowrap shrink-0 transition-colors hover:bg-[var(--color-accent-soft)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
                >
                  <Columns2
                    className="h-3.5 w-3.5 text-[var(--color-accent)]"
                    aria-hidden="true"
                  />
                  <span>
                    Porovnat ({crossRefBundle.parallelBooksCount} evang.)
                  </span>
                </button>
              )}
            </div>

            {/* Přímé odkazy v evangeliích */}
            {crossRefBundle.outgoingGospel.length > 0 && (
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {crossRefBundle.outgoingGospel.map((ref) => {
                  const isPreviewed = previewRef?.id === ref.id;
                  return (
                    <button
                      key={ref.id}
                      type="button"
                      onClick={() => handleTogglePreviewRef(ref)}
                      aria-expanded={isPreviewed}
                      className={[
                        'inline-flex min-h-[34px] items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]',
                        isPreviewed
                          ? 'border-[var(--color-primary)] bg-[var(--color-primary)] text-[var(--color-on-primary)]'
                          : 'border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-primary)] hover:border-[var(--color-accent)] hover:bg-[var(--color-accent-soft)]/50',
                      ].join(' ')}
                    >
                      {ref.label}
                    </button>
                  );
                })}
              </div>
            )}

            {/* Zpětné odkazy a odvozené synoptické paralely */}
            {(() => {
              const related = [
                ...crossRefBundle.incomingBacklinks,
                ...crossRefBundle.transitiveParallels,
              ];
              if (related.length === 0) return null;
              const visibleRelated = showAllRelated
                ? related
                : related.slice(0, 4);
              const hiddenCount = related.length - visibleRelated.length;

              return (
                <div className="mt-3">
                  <p className="text-[11px] font-medium text-[var(--color-text-muted)]">
                    Zpětné odkazy a souběžné paralely
                  </p>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {visibleRelated.map((ref) => {
                      const isPreviewed = previewRef?.id === ref.id;
                      return (
                        <button
                          key={ref.id}
                          type="button"
                          onClick={() => handleTogglePreviewRef(ref)}
                          aria-expanded={isPreviewed}
                          title={`${ref.pericopeTitle} (${ref.relationLabel})`}
                          className={[
                            'inline-flex min-h-[34px] items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]',
                            isPreviewed
                              ? 'border-[var(--color-primary)] bg-[var(--color-primary)] text-[var(--color-on-primary)]'
                              : 'border-[var(--color-border)]/80 bg-[var(--color-surface-muted)]/55 text-[var(--color-text)] hover:border-[var(--color-accent)] hover:text-[var(--color-primary)]',
                          ].join(' ')}
                        >
                          {ref.label}
                        </button>
                      );
                    })}
                    {hiddenCount > 0 && (
                      <button
                        type="button"
                        onClick={() => setShowAllRelated(true)}
                        className="inline-flex min-h-[34px] items-center rounded-lg px-2 py-1 text-xs font-medium text-[var(--color-accent)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
                      >
                        + dalších {hiddenCount}
                      </button>
                    )}
                  </div>
                </div>
              );
            })()}

            {/* Inline náhled vybraného křížového odkazu */}
            {previewRef && (
              <div
                ref={previewCardRef}
                role="region"
                aria-label={`Náhled odkazu ${previewRef.label}`}
                className="mt-3.5 rounded-2xl border border-[var(--color-accent)]/60 bg-[var(--color-bg)] p-4"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-[11px] font-medium text-[var(--color-text-muted)]">
                      {previewRef.label} · {previewRef.relationLabel}
                    </p>
                    <p className="mt-0.5 font-serif text-sm font-semibold text-[var(--color-primary)]">
                      {previewRef.pericopeTitle}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPreviewRef(null)}
                    aria-label="Zavřít náhled odkazu"
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[var(--color-text-muted)] hover:bg-[var(--color-surface-muted)] hover:text-[var(--color-text)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>

                <div className="mt-2.5 max-h-72 space-y-1.5 overflow-y-auto pr-1">
                  {previewRef.verses.map((pv) => (
                    <p
                      key={`${previewRef.id}-${pv.chapter}-${pv.verse}`}
                      className="font-serif text-[14px] leading-relaxed text-[var(--color-text)]"
                    >
                      <span className="mr-1 font-mono text-[10px] tabular-nums text-[var(--color-text-muted)]">
                        {pv.chapter !== previewRef.chapterNumber
                          ? `${pv.chapter},${pv.verse}`
                          : pv.verse}
                      </span>
                      {pv.text}
                    </p>
                  ))}
                  {previewRef.totalMatchedVerses > previewRef.verses.length && (
                    <p className="pt-1 text-xs italic text-[var(--color-text-muted)]">
                      … a dalších{' '}
                      {previewRef.totalMatchedVerses - previewRef.verses.length}{' '}
                      veršů v oddílu.
                    </p>
                  )}
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-[var(--color-border)] pt-3">
                  <button
                    type="button"
                    onClick={() =>
                      onJumpToCrossReference(
                        previewRef.bookId,
                        previewRef.chapterNumber,
                        previewRef.startVerse,
                      )
                    }
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[var(--color-primary)] px-3.5 py-1.5 text-xs font-semibold text-[var(--color-on-primary)] whitespace-nowrap transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
                  >
                    <span>
                      Přejít na {previewRef.shortBook}{' '}
                      {previewRef.chapterNumber},{previewRef.startVerse}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}

            {/* Ostatní biblické odkazy (Starý zákon / listy / Zjevení) */}
            {crossRefBundle.otherScriptureRefs.length > 0 && (
              <p className="mt-3 text-xs leading-relaxed text-[var(--color-text-muted)]">
                Ostatní Písmo: {crossRefBundle.otherScriptureRefs.join(' · ')}
              </p>
            )}
          </div>
        )}
      </div>

      {/* Předání do vlastní AI uživatele (bez API klíče) */}
      <div className="border-t border-[var(--color-border)] pt-5">
        <button
          type="button"
          onClick={() => setAiOpen((prev) => !prev)}
          aria-expanded={aiOpen}
          className="inline-flex min-h-[44px] w-full items-center justify-between gap-3 rounded-2xl border border-[var(--color-border)] px-4 py-2.5 text-left text-sm font-medium text-[var(--color-text)] transition-colors hover:bg-[var(--color-surface-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
        >
          <span className="inline-flex items-center gap-2">
            <MessageSquareText
              className="h-4 w-4 shrink-0 text-[var(--color-accent)]"
              aria-hidden="true"
            />
            <span>Zeptat se vlastní AI na tento verš</span>
          </span>
          <span className="text-xs text-[var(--color-text-muted)] whitespace-nowrap shrink-0">
            {aiOpen ? 'Skrýt' : 'Bez API'}
          </span>
        </button>

        {aiOpen && (
          <div className="mt-4 space-y-3">
            <p className="text-xs leading-relaxed text-[var(--color-text-muted)]">
              Aplikace nepotřebuje placené API. Připravený podnět s veršem si
              můžeš zkopírovat nebo rovnou otevřít ve svém vlastním účtu Gemini
              či ChatGPT.
            </p>

            <div>
              <label
                htmlFor={`custom-question-${chapter.id}-${verse.verse}`}
                className="block text-xs font-medium text-[var(--color-text-muted)]"
              >
                Vlastní otázka k verši (nepovinné)
              </label>
              <input
                id={`custom-question-${chapter.id}-${verse.verse}`}
                type="text"
                value={customQuestion}
                onChange={(e) => setCustomQuestion(e.target.value)}
                placeholder="Např. Co v té době znamenalo být celníkem?"
                className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] px-3.5 py-2 text-sm text-[var(--color-text)] placeholder:text-[var(--color-text-muted)]/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
              />
            </div>

            <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] p-3">
              <p className="whitespace-pre-line text-xs leading-relaxed text-[var(--color-text-muted)]">
                {promptText}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleCopyPrompt}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[var(--color-primary)] px-4 py-2 text-xs font-semibold text-[var(--color-on-primary)] whitespace-nowrap shrink-0 transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
              >
                {copied ? (
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                <span>{copied ? 'Prompt zkopírován' : 'Zkopírovat prompt'}</span>
              </button>

              <a
                href={geminiUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-[var(--color-border)] px-3.5 py-2 text-xs font-medium text-[var(--color-text)] whitespace-nowrap shrink-0 transition-colors hover:bg-[var(--color-surface-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
              >
                <span>Otevřít v Gemini</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[var(--color-accent)]" aria-hidden="true" />
              </a>

              <a
                href={chatGptUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-[var(--color-border)] px-3.5 py-2 text-xs font-medium text-[var(--color-text)] whitespace-nowrap shrink-0 transition-colors hover:bg-[var(--color-surface-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
              >
                <span>Otevřít v ChatGPT</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[var(--color-accent)]" aria-hidden="true" />
              </a>
            </div>

            {copyFallbackNotice && (
              <p className="text-xs text-[var(--color-text-muted)]">
                Prohlížeč nepovolil automatické kopírování — text výše můžeš
                označit a zkopírovat ručně, nebo použít přímý odkaz.
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
