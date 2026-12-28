import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  BookOpenText,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { ALL_GOSPEL_CHAPTERS, GOSPEL_BOOKS } from '../data/gospelsData';
import {
  buildVerseKey,
  findDifficultPassageForVerse,
  findDifficultPassageStartingAtVerse,
  findDifficultPassagesInPericope,
  findPericopeForVerse,
  formatVerseQuote,
  getBookShortName,
  listAllDifficultPassages,
  resolveSavedVerses,
} from '../utils/bibleUtils';
import {
  buildCrossReferenceIndex,
  buildSynopticColumns,
  getCrossReferencesForPericope,
} from '../utils/crossReferenceUtils';
import { BibleCommentaryPanel } from './BibleCommentaryPanel';
import { GospelParallelModal } from './GospelParallelModal';

interface BibleReaderViewProps {
  savedVerseKeys: string[];
  onToggleSaveVerse: (verseKey: string) => void;
}

type ReaderTab = 'chapter' | 'difficult' | 'saved';

interface ReaderHistoryEntry {
  bookId: string;
  chapterNumber: number;
  verseNumber: number;
  label: string;
}

export function BibleReaderView({
  savedVerseKeys,
  onToggleSaveVerse,
}: BibleReaderViewProps) {
  const [bookId, setBookId] = useState<string>(GOSPEL_BOOKS[0].id);
  const [chapterNumber, setChapterNumber] = useState<number>(1);
  const [selectedVerseNumber, setSelectedVerseNumber] = useState<number>(1);
  const [activeTab, setActiveTab] = useState<ReaderTab>('chapter');
  const [deepExpanded, setDeepExpanded] = useState<boolean>(false);
  const [mobileSheetOpen, setMobileSheetOpen] = useState<boolean>(false);
  const [parallelModalOpen, setParallelModalOpen] = useState<boolean>(false);
  const [backStack, setBackStack] = useState<ReaderHistoryEntry[]>([]);

  const crossRefIndex = useMemo(
    () => buildCrossReferenceIndex(ALL_GOSPEL_CHAPTERS),
    [],
  );

  const activeBook = useMemo(
    () => GOSPEL_BOOKS.find((b) => b.id === bookId) ?? GOSPEL_BOOKS[0],
    [bookId],
  );

  const activeChapter = useMemo(
    () =>
      activeBook.chapters.find((c) => c.chapter === chapterNumber) ??
      activeBook.chapters[0],
    [activeBook, chapterNumber],
  );

  const selectedVerse = useMemo(
    () =>
      activeChapter.verses.find((v) => v.verse === selectedVerseNumber) ??
      activeChapter.verses[0],
    [activeChapter, selectedVerseNumber],
  );

  const selectedPericope = useMemo(
    () => findPericopeForVerse(activeChapter, selectedVerse.verse),
    [activeChapter, selectedVerse.verse],
  );

  const selectedDifficultPassage = useMemo(
    () => findDifficultPassageForVerse(activeChapter, selectedVerse.verse),
    [activeChapter, selectedVerse.verse],
  );

  const pericopeDifficultPassages = useMemo(
    () => findDifficultPassagesInPericope(activeChapter, selectedPericope.id),
    [activeChapter, selectedPericope.id],
  );

  const bookDifficultPassages = useMemo(
    () => listAllDifficultPassages(activeBook.chapters),
    [activeBook.chapters],
  );

  const savedSet = useMemo(() => new Set(savedVerseKeys), [savedVerseKeys]);

  const savedItems = useMemo(
    () => resolveSavedVerses(ALL_GOSPEL_CHAPTERS, savedVerseKeys),
    [savedVerseKeys],
  );

  const crossRefBundle = useMemo(
    () => getCrossReferencesForPericope(crossRefIndex, selectedPericope),
    [crossRefIndex, selectedPericope],
  );

  const synopticColumns = useMemo(
    () =>
      buildSynopticColumns(
        crossRefIndex,
        selectedPericope.id,
        crossRefBundle,
      ),
    [crossRefIndex, selectedPericope.id, crossRefBundle],
  );

  useEffect(() => {
    if (!mobileSheetOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileSheetOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileSheetOpen]);

  const openMobileSheetIfSmall = () => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(max-width: 1023px)').matches
    ) {
      setMobileSheetOpen(true);
    }
  };

  const scrollToTopIfNeeded = () => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSelectBook = (nextBookId: string) => {
    if (nextBookId === bookId) {
      setActiveTab('chapter');
      return;
    }
    setBookId(nextBookId);
    setChapterNumber(1);
    setSelectedVerseNumber(1);
    setDeepExpanded(false);
    setActiveTab('chapter');
  };

  const handleSelectChapter = (nextChapter: number, scrollTop = false) => {
    setChapterNumber(nextChapter);
    setSelectedVerseNumber(1);
    setDeepExpanded(false);
    setActiveTab('chapter');
    if (scrollTop) {
      scrollToTopIfNeeded();
    }
  };

  const handleSelectVerse = (verseNum: number, openDeep = false) => {
    setSelectedVerseNumber(verseNum);
    setDeepExpanded(openDeep);
    openMobileSheetIfSmall();
  };

  const handleJumpToDifficultPassage = (
    targetBookId: string,
    chNum: number,
    verseStart: number,
  ) => {
    setBookId(targetBookId);
    setChapterNumber(chNum);
    setSelectedVerseNumber(verseStart);
    setDeepExpanded(true);
    setActiveTab('chapter');
    openMobileSheetIfSmall();
    scrollToTopIfNeeded();
  };

  const handleJumpToSavedVerse = (
    targetBookId: string,
    chNum: number,
    vNum: number,
  ) => {
    setBookId(targetBookId);
    setChapterNumber(chNum);
    setSelectedVerseNumber(vNum);
    setDeepExpanded(false);
    setActiveTab('chapter');
    openMobileSheetIfSmall();
    scrollToTopIfNeeded();
  };

  const handleJumpToCrossReference = (
    targetBookId: string,
    chNum: number,
    vNum: number,
  ) => {
    if (
      targetBookId !== activeChapter.bookId ||
      chNum !== activeChapter.chapter ||
      vNum !== selectedVerse.verse
    ) {
      const originLabel = `${getBookShortName(activeChapter.bookId)} ${activeChapter.chapter},${selectedVerse.verse}`;
      setBackStack((prev) => [
        ...prev.slice(-9),
        {
          bookId: activeChapter.bookId,
          chapterNumber: activeChapter.chapter,
          verseNumber: selectedVerse.verse,
          label: originLabel,
        },
      ]);
    }
    setBookId(targetBookId);
    setChapterNumber(chNum);
    setSelectedVerseNumber(vNum);
    setDeepExpanded(false);
    setActiveTab('chapter');
    setMobileSheetOpen(false);
    scrollToTopIfNeeded();
  };

  const handleGoBack = () => {
    const previous = backStack.at(-1);
    if (!previous) return;
    setBackStack((prev) => prev.slice(0, -1));
    setBookId(previous.bookId);
    setChapterNumber(previous.chapterNumber);
    setSelectedVerseNumber(previous.verseNumber);
    setDeepExpanded(false);
    setActiveTab('chapter');
    scrollToTopIfNeeded();
  };

  const activeVerseKey = buildVerseKey(
    activeChapter.bookId,
    activeChapter.chapter,
    selectedVerse.verse,
  );

  const hasPrevChapter = activeChapter.chapter > 1;
  const hasNextChapter = activeChapter.chapter < activeBook.chapters.length;

  return (
    <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
      {/* Levý sloupec: Text Písma */}
      <div className="space-y-6 lg:col-span-7">
        <div>
          <p className="text-xs font-medium text-[var(--color-text-muted)]">
            {activeChapter.translationName} · {activeChapter.verses.length}{' '}
            veršů · volné dílo
          </p>
          <h1 className="mt-1 font-serif text-3xl font-semibold tracking-tight text-[var(--color-primary)] sm:text-[34px] [text-wrap:balance]">
            {activeBook.fullTitle}
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--color-text-muted)]">
            {activeBook.translationNote}
          </p>
        </div>

        {/* Přepínač evangelia, nejasných pasáží a uložených vět */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div
              role="group"
              aria-label="Výběr evangelia"
              className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-1"
            >
              {GOSPEL_BOOKS.map((book) => {
                const isActive = book.id === activeBook.id;
                return (
                  <button
                    key={book.id}
                    type="button"
                    onClick={() => handleSelectBook(book.id)}
                    aria-pressed={isActive}
                    className={[
                      'min-h-[44px] rounded-lg px-3.5 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]',
                      isActive
                        ? 'bg-[var(--color-primary)] text-[var(--color-on-primary)]'
                        : 'text-[var(--color-text-muted)] hover:text-[var(--color-text)]',
                    ].join(' ')}
                  >
                    {book.name} ({book.chapters.length} kap.)
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setActiveTab((prev) =>
                    prev === 'difficult' ? 'chapter' : 'difficult',
                  )
                }
                aria-pressed={activeTab === 'difficult'}
                className={[
                  'inline-flex min-h-[44px] items-center gap-2 rounded-xl border px-3.5 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]',
                  activeTab === 'difficult'
                    ? 'border-[var(--color-accent)] bg-[var(--color-accent-soft)] text-[var(--color-text)]'
                    : 'border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text-muted)] hover:text-[var(--color-text)]',
                ].join(' ')}
              >
                <BookOpenText
                  className="h-4 w-4 text-[var(--color-accent)]"
                  aria-hidden="true"
                />
                <span className="tabular-nums">
                  Nejasná místa ({bookDifficultPassages.length})
                </span>
              </button>

              <button
                type="button"
                onClick={() =>
                  setActiveTab((prev) =>
                    prev === 'saved' ? 'chapter' : 'saved',
                  )
                }
                aria-pressed={activeTab === 'saved'}
                className={[
                  'inline-flex min-h-[44px] items-center gap-2 rounded-xl border px-3.5 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]',
                  activeTab === 'saved'
                    ? 'border-[var(--color-accent)] bg-[var(--color-accent-soft)] text-[var(--color-text)]'
                    : 'border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text-muted)] hover:text-[var(--color-text)]',
                ].join(' ')}
              >
                <Bookmark
                  className="h-4 w-4 text-[var(--color-accent)]"
                  aria-hidden="true"
                />
                <span className="tabular-nums">
                  Uložené věty ({savedItems.length})
                </span>
              </button>
            </div>
          </div>

          {backStack.length > 0 && (
            <div className="flex items-center">
              <button
                type="button"
                onClick={handleGoBack}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-[var(--color-accent)]/60 bg-[var(--color-accent-soft)]/50 px-3 py-1.5 text-xs font-semibold text-[var(--color-primary)] transition-colors hover:bg-[var(--color-accent-soft)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
              >
                <ArrowLeft
                  className="h-3.5 w-3.5 text-[var(--color-accent)]"
                  aria-hidden="true"
                />
                <span>Zpět na {backStack.at(-1)!.label}</span>
              </button>
            </div>
          )}

          {/* Kompaktní mřížka kapitol vybraného evangelia */}
          <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-2.5 sm:p-3">
            <div className="mb-2 flex items-center justify-between px-1">
              <span className="text-xs font-medium text-[var(--color-text-muted)]">
                Kapitoly · {activeBook.name} (1–{activeBook.chapters.length})
              </span>
              <span className="text-xs font-medium tabular-nums text-[var(--color-primary)]">
                {activeChapter.title}
              </span>
            </div>
            <div
              role="group"
              aria-label={`Výběr kapitoly – ${activeBook.name}`}
              className="grid grid-cols-7 gap-1.5 sm:grid-cols-10"
            >
              {activeBook.chapters.map((ch) => {
                const isActive =
                  activeTab === 'chapter' && ch.chapter === chapterNumber;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => handleSelectChapter(ch.chapter)}
                    aria-pressed={isActive}
                    aria-label={`${activeBook.name}, kapitola ${ch.chapter}: ${ch.subtitle}`}
                    className={[
                      'inline-flex min-h-[44px] items-center justify-center rounded-xl text-sm font-medium tabular-nums transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]',
                      isActive
                        ? 'bg-[var(--color-primary)] font-semibold text-[var(--color-on-primary)]'
                        : 'text-[var(--color-text-muted)] hover:bg-[var(--color-surface-muted)] hover:text-[var(--color-text)]',
                    ].join(' ')}
                  >
                    {ch.chapter}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {activeTab === 'difficult' ? (
          <section
            aria-label="Přehled nejasných a problematických pasáží"
            className="rounded-3xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 sm:p-7"
          >
            <h2 className="font-serif text-xl font-semibold text-[var(--color-primary)]">
              Delší výklady nejasných pasáží · {activeBook.name}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-muted)]">
              Výběr míst v{' '}
              {activeBook.id === 'mt'
                ? 'Matoušově evangeliu'
                : activeBook.id === 'mk'
                  ? 'Markově evangeliu'
                  : activeBook.id === 'lk'
                    ? 'Lukášově evangeliu'
                    : 'Janově evangeliu'}{' '}
              (kapitoly 1–{activeBook.chapters.length}), která při čtení často
              vyvolávají otázky. Klepnutím otevřeš příslušný verš s rozbaleným
              delším výkladem.
            </p>
            <ul className="mt-5 divide-y divide-[var(--color-border)]">
              {bookDifficultPassages.map(
                ({ bookId: itemBookId, chapterNumber: chNum, chapterTitle, passage }) => (
                  <li key={passage.id} className="py-4 first:pt-1 last:pb-1">
                    <button
                      type="button"
                      onClick={() =>
                        handleJumpToDifficultPassage(
                          itemBookId,
                          chNum,
                          passage.verseStart,
                        )
                      }
                      className="group flex min-h-[44px] w-full items-start justify-between gap-4 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-medium text-[var(--color-text-muted)]">
                          {passage.rangeLabel} · {chapterTitle}
                        </p>
                        <p className="mt-1 font-serif text-[17px] font-semibold leading-snug text-[var(--color-primary)] group-hover:text-[var(--color-accent)]">
                          {passage.questionTitle}
                        </p>
                        <p className="mt-1 text-sm leading-relaxed text-[var(--color-text-muted)]">
                          {passage.shortHint}
                        </p>
                      </div>
                      <span className="mt-1 text-xs font-semibold text-[var(--color-accent)] whitespace-nowrap shrink-0">
                        Otevřít výklad
                      </span>
                    </button>
                  </li>
                ),
              )}
            </ul>
          </section>
        ) : activeTab === 'saved' ? (
          <section
            aria-label="Uložené verše k rozjímání"
            className="rounded-3xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 sm:p-7"
          >
            <h2 className="font-serif text-xl font-semibold text-[var(--color-primary)]">
              Pokladnice uložených vět
            </h2>
            {savedItems.length === 0 ? (
              <p className="mt-3 text-[15px] leading-relaxed text-[var(--color-text-muted)]">
                Zatím nemáš uložený žádný verš. Klepni na libovolný verš v textu
                a zvol „Uložit větu“, abys ho měl kdykoli po ruce.
              </p>
            ) : (
              <ul className="mt-4 divide-y divide-[var(--color-border)]">
                {savedItems.map((item) => (
                  <li key={item.key} className="py-4 first:pt-1 last:pb-1">
                    <div className="flex items-start justify-between gap-4">
                      <button
                        type="button"
                        onClick={() =>
                          handleJumpToSavedVerse(
                            item.bookId,
                            item.chapterNumber,
                            item.verseNumber,
                          )
                        }
                        className="text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
                      >
                        <p className="text-xs font-medium text-[var(--color-text-muted)]">
                          {item.citation} · {item.pericopeTitle}
                        </p>
                        <p className="mt-1 font-serif text-[16px] leading-relaxed text-[var(--color-text)] hover:text-[var(--color-primary)]">
                          {formatVerseQuote(item.text)}
                        </p>
                      </button>
                      <button
                        type="button"
                        onClick={() => onToggleSaveVerse(item.key)}
                        aria-label={`Odebrat ${item.citation} z uložených`}
                        className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-xl text-[var(--color-accent)] transition-colors hover:bg-[var(--color-surface-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
                      >
                        <Bookmark
                          className="h-4 w-4 fill-[var(--color-accent)]"
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>
        ) : (
          <article
            aria-label={`${activeBook.fullTitle}, ${activeChapter.title}`}
            className="rounded-3xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 sm:p-8"
          >
            <header className="border-b border-[var(--color-border)] pb-5">
              <p className="text-xs font-medium text-[var(--color-text-muted)]">
                {activeChapter.bookName} · {activeChapter.title}
              </p>
              <h2 className="mt-1 font-serif text-2xl font-semibold text-[var(--color-primary)] [text-wrap:balance]">
                {activeChapter.subtitle}
              </h2>
              <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 lg:hidden">
                <p className="text-xs text-[var(--color-text-muted)]">
                  Klepni na libovolný verš pro zobrazení výkladu.
                </p>
                <button
                  type="button"
                  onClick={() => setMobileSheetOpen(true)}
                  className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-semibold text-[var(--color-accent)] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
                >
                  <BookOpenText className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    Výklad {activeChapter.bookName} {activeChapter.chapter},
                    {selectedVerse.verse}
                  </span>
                </button>
              </div>
            </header>

            <div className="mt-6 space-y-8">
              {activeChapter.pericopes.map((pericope) => {
                const pericopeVerses = activeChapter.verses.filter(
                  (v) => v.pericopeId === pericope.id,
                );
                return (
                  <section
                    key={pericope.id}
                    aria-labelledby={`heading-${pericope.id}`}
                    className="space-y-3"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3
                        id={`heading-${pericope.id}`}
                        className="font-serif text-lg font-semibold text-[var(--color-primary)]"
                      >
                        {pericope.title}
                      </h3>
                      <span className="text-xs font-medium tabular-nums text-[var(--color-text-muted)]">
                        {pericope.rangeLabel}
                      </span>
                    </div>

                    <div className="space-y-1">
                      {pericopeVerses.map((v) => {
                        const vKey = buildVerseKey(
                          activeChapter.bookId,
                          activeChapter.chapter,
                          v.verse,
                        );
                        const isSelected = v.verse === selectedVerse.verse;
                        const isSaved = savedSet.has(vKey);
                        const startsDifficult =
                          findDifficultPassageStartingAtVerse(
                            activeChapter,
                            v.verse,
                          );

                        return (
                          <button
                            key={v.verse}
                            type="button"
                            onClick={() => handleSelectVerse(v.verse, false)}
                            aria-pressed={isSelected}
                            aria-label={`${activeChapter.bookName} ${activeChapter.chapter},${v.verse} – ${v.text}`}
                            className={[
                              'group flex min-h-[44px] w-full items-baseline gap-3 rounded-xl px-3 py-2 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]',
                              isSelected
                                ? 'bg-[var(--color-accent-soft)]/75 text-[var(--color-text)]'
                                : 'hover:bg-[var(--color-surface-muted)]/60 text-[var(--color-text)]',
                            ].join(' ')}
                          >
                            <span
                              className={[
                                'w-7 shrink-0 text-right font-mono text-xs tabular-nums select-none',
                                isSelected
                                  ? 'font-semibold text-[var(--color-primary)]'
                                  : 'text-[var(--color-text-muted)]',
                              ].join(' ')}
                            >
                              {v.verse}
                            </span>
                            <span className="flex-1 font-serif text-[17px] leading-[1.72]">
                              {v.text}
                              {startsDifficult && (
                                <span className="ml-2 font-sans text-xs font-medium text-[var(--color-accent)] whitespace-nowrap">
                                  · delší výklad
                                </span>
                              )}
                            </span>
                            {isSaved && (
                              <Bookmark
                                className="mt-1 h-3.5 w-3.5 shrink-0 fill-[var(--color-accent)] text-[var(--color-accent)]"
                                aria-hidden="true"
                              />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </section>
                );
              })}
            </div>

            <footer className="mt-8 flex items-center justify-between gap-3 border-t border-[var(--color-border)] pt-5">
              <button
                type="button"
                disabled={!hasPrevChapter}
                onClick={() =>
                  handleSelectChapter(activeChapter.chapter - 1, true)
                }
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[var(--color-border)] px-3.5 py-2 text-sm font-medium text-[var(--color-text)] transition-colors hover:bg-[var(--color-surface-muted)] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                <span>Předchozí kapitola</span>
              </button>

              <span className="text-xs font-medium tabular-nums text-[var(--color-text-muted)]">
                {activeChapter.chapter} / {activeBook.chapters.length}
              </span>

              <button
                type="button"
                disabled={!hasNextChapter}
                onClick={() =>
                  handleSelectChapter(activeChapter.chapter + 1, true)
                }
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[var(--color-border)] px-3.5 py-2 text-sm font-medium text-[var(--color-text)] transition-colors hover:bg-[var(--color-surface-muted)] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
              >
                <span>Další kapitola</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </footer>
          </article>
        )}
      </div>

      {/* Pravý sloupec na desktopu: Fixní komentář k vybranému verši */}
      <aside
        aria-label="Komentář k vybranému verši"
        className="hidden lg:sticky lg:top-6 lg:col-span-5 lg:block"
      >
        <div className="max-h-[calc(100vh-3rem)] overflow-y-auto rounded-3xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 sm:p-7">
          <BibleCommentaryPanel
            chapter={activeChapter}
            verse={selectedVerse}
            pericope={selectedPericope}
            difficultPassage={selectedDifficultPassage}
            pericopeDifficultPassages={pericopeDifficultPassages}
            crossRefIndex={crossRefIndex}
            crossRefBundle={crossRefBundle}
            deepExpanded={deepExpanded}
            onToggleDeepExpanded={() => setDeepExpanded((prev) => !prev)}
            onJumpToVerse={(vNum, openDeep) =>
              handleSelectVerse(vNum, Boolean(openDeep))
            }
            onJumpToCrossReference={handleJumpToCrossReference}
            onOpenParallelComparison={() => setParallelModalOpen(true)}
            isSaved={savedSet.has(activeVerseKey)}
            onToggleSave={() => onToggleSaveVerse(activeVerseKey)}
          />
        </div>
      </aside>

      {/* Mobilní tlačítko pro otevření aktuálního výkladu */}
      <div className="lg:hidden">
        <button
          type="button"
          onClick={() => setMobileSheetOpen(true)}
          className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] px-5 py-3 text-sm font-semibold text-[var(--color-primary)] transition-colors hover:bg-[var(--color-surface-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
        >
          <BookOpenText
            className="h-4 w-4 text-[var(--color-accent)]"
            aria-hidden="true"
          />
          <span>
            Otevřít výklad k {activeChapter.bookName} {activeChapter.chapter},
            {selectedVerse.verse}
          </span>
        </button>
      </div>

      {/* Mobilní dialog / spodní list s komentářem */}
      {mobileSheetOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Výklad k ${activeChapter.bookName} ${activeChapter.chapter},${selectedVerse.verse}`}
          className="fixed inset-0 z-50 flex items-end bg-black/50 backdrop-blur-xs lg:hidden"
          onClick={() => setMobileSheetOpen(false)}
        >
          <div
            className="max-h-[85vh] w-full overflow-y-auto rounded-t-3xl border-t border-[var(--color-border)] bg-[var(--color-surface)] p-6 pb-8"
            onClick={(e) => e.stopPropagation()}
          >
            <BibleCommentaryPanel
              chapter={activeChapter}
              verse={selectedVerse}
              pericope={selectedPericope}
              difficultPassage={selectedDifficultPassage}
              pericopeDifficultPassages={pericopeDifficultPassages}
              crossRefIndex={crossRefIndex}
              crossRefBundle={crossRefBundle}
              deepExpanded={deepExpanded}
              onToggleDeepExpanded={() => setDeepExpanded((prev) => !prev)}
              onJumpToVerse={(vNum, openDeep) =>
                handleSelectVerse(vNum, Boolean(openDeep))
              }
              onJumpToCrossReference={handleJumpToCrossReference}
              onOpenParallelComparison={() => {
                setMobileSheetOpen(false);
                setParallelModalOpen(true);
              }}
              isSaved={savedSet.has(activeVerseKey)}
              onToggleSave={() => onToggleSaveVerse(activeVerseKey)}
              onCloseMobile={() => setMobileSheetOpen(false)}
            />
          </div>
        </div>
      )}

      {/* Synoptické a křížové porovnání paralel napříč 4 evangelii */}
      <GospelParallelModal
        isOpen={parallelModalOpen}
        onClose={() => setParallelModalOpen(false)}
        columns={synopticColumns}
        currentBookName={activeChapter.bookName}
        currentRangeLabel={selectedPericope.rangeLabel}
        onJumpToPassage={handleJumpToCrossReference}
      />
    </div>
  );
}
