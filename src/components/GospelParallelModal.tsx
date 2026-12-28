import { useEffect, useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import type { ParallelColumnData } from '../utils/crossReferenceUtils';

interface GospelParallelModalProps {
  isOpen: boolean;
  onClose: () => void;
  columns: ParallelColumnData[];
  currentBookName: string;
  currentRangeLabel: string;
  onJumpToPassage: (
    bookId: string,
    chapterNumber: number,
    verseNumber: number,
  ) => void;
}

/**
 * Side-by-side synoptic comparison modal for reading parallel passages across
 * Matthew, Mark, Luke, and John in authentic Sýkora–Hejčl (1947) text.
 */
export function GospelParallelModal({
  isOpen,
  onClose,
  columns,
  currentBookName,
  currentRangeLabel,
  onJumpToPassage,
}: GospelParallelModalProps) {
  const [mobileActiveId, setMobileActiveId] = useState<string>('');

  useEffect(() => {
    if (!isOpen) return;
    const preferred =
      columns.find((c) => !c.isCurrent)?.pericopeId ??
      columns[0]?.pericopeId ??
      '';
    setMobileActiveId(preferred);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, columns, onClose]);

  if (!isOpen || columns.length === 0) return null;

  const gridColsClass =
    columns.length >= 4
      ? 'lg:grid-cols-2 xl:grid-cols-4'
      : columns.length === 3
        ? 'lg:grid-cols-3'
        : 'lg:grid-cols-2';

  const activeMobileColumn =
    columns.find((c) => c.pericopeId === mobileActiveId) ?? columns[0];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Porovnání paralelních míst k ${currentRangeLabel}`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-3 backdrop-blur-xs sm:p-6"
      onClick={onClose}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-7xl flex-col overflow-hidden rounded-3xl border border-[var(--color-border)] bg-[var(--color-surface)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Hlavička */}
        <header className="flex shrink-0 items-start justify-between gap-4 border-b border-[var(--color-border)] px-5 py-4 sm:px-7 sm:py-5">
          <div className="min-w-0">
            <p className="text-xs font-medium text-[var(--color-text-muted)]">
              Synoptické a křížové porovnání · {currentBookName} · {columns.length}{' '}
              {columns.length === 1
                ? 'evangelium'
                : columns.length <= 4
                  ? 'evangelia'
                  : 'evangelií'}
            </p>
            <h2 className="mt-0.5 font-serif text-xl font-semibold text-[var(--color-primary)] sm:text-2xl [text-wrap:balance]">
              Paralely k oddílu {currentRangeLabel}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Zavřít porovnání paralel"
            className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-xl border border-[var(--color-border)] text-[var(--color-text-muted)] transition-colors hover:bg-[var(--color-surface-muted)] hover:text-[var(--color-text)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </header>

        {/* Mobilní přepínač evangelií */}
        <div className="shrink-0 border-b border-[var(--color-border)] px-4 py-3 lg:hidden">
          <div
            role="tablist"
            aria-label="Výběr paralelního evangelia"
            className="flex flex-wrap gap-1.5"
          >
            {columns.map((col) => {
              const isSelected = col.pericopeId === activeMobileColumn.pericopeId;
              return (
                <button
                  key={`tab-${col.pericopeId}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setMobileActiveId(col.pericopeId)}
                  className={[
                    'min-h-[40px] rounded-xl border px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]',
                    isSelected
                      ? 'border-[var(--color-primary)] bg-[var(--color-primary)] text-[var(--color-on-primary)]'
                      : 'border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-text-muted)] hover:text-[var(--color-text)]',
                  ].join(' ')}
                >
                  {col.shortBook} {col.chapterNumber},{col.startVerse}
                  {col.isCurrent ? ' (teď)' : ''}
                </button>
              );
            })}
          </div>
        </div>

        {/* Mobilní single-column tělo */}
        <div className="flex-1 overflow-y-auto p-5 lg:hidden">
          <ParallelColumnCard
            column={activeMobileColumn}
            onJump={(bookId, ch, v) => {
              onJumpToPassage(bookId, ch, v);
              onClose();
            }}
          />
        </div>

        {/* Desktop side-by-side sloupce */}
        <div
          className={`hidden flex-1 overflow-hidden p-6 lg:grid lg:gap-5 ${gridColsClass}`}
        >
          {columns.map((col) => (
            <ParallelColumnCard
              key={col.pericopeId}
              column={col}
              scrollable
              onJump={(bookId, ch, v) => {
                onJumpToPassage(bookId, ch, v);
                onClose();
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

interface ParallelColumnCardProps {
  column: ParallelColumnData;
  scrollable?: boolean;
  onJump: (bookId: string, chapterNumber: number, verseNumber: number) => void;
}

function ParallelColumnCard({
  column,
  scrollable = false,
  onJump,
}: ParallelColumnCardProps) {
  return (
    <section
      aria-label={`${column.bookName}, ${column.rangeLabel}`}
      className={[
        'flex min-h-0 flex-col rounded-2xl border p-4 sm:p-5',
        scrollable ? 'lg:max-h-[calc(90vh-148px)]' : '',
        column.isCurrent
          ? 'border-[var(--color-accent)] bg-[var(--color-accent-soft)]/25'
          : 'border-[var(--color-border)] bg-[var(--color-bg)]/55',
      ].join(' ')}
    >
      <div className="shrink-0 flex items-start justify-between gap-2 border-b border-[var(--color-border)] pb-3">
        <div className="min-w-0">
          <p className="text-[11px] font-semibold tracking-wide text-[var(--color-text-muted)]">
            {column.rangeLabel} · {column.relationLabel}
          </p>
          <h3 className="mt-1 font-serif text-base font-semibold leading-snug text-[var(--color-primary)]">
            {column.pericopeTitle}
          </h3>
        </div>
      </div>

      <div
        className={[
          'mt-3 min-h-0 flex-1 space-y-2',
          scrollable ? 'overflow-y-auto pr-1.5' : '',
        ].join(' ')}
      >
        {column.verses.map((v) => (
          <p
            key={`${column.pericopeId}-${v.verse}`}
            className="font-serif text-[15px] leading-[1.68] text-[var(--color-text)]"
          >
            <span className="mr-1.5 font-mono text-[11px] font-medium tabular-nums text-[var(--color-text-muted)]">
              {v.verse}
            </span>
            {v.text}
          </p>
        ))}
      </div>

      {!column.isCurrent && (
        <div className="mt-4 shrink-0 border-t border-[var(--color-border)] pt-3">
          <button
            type="button"
            onClick={() =>
              onJump(column.bookId, column.chapterNumber, column.startVerse)
            }
            className="inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-2 text-xs font-semibold text-[var(--color-primary)] transition-colors hover:border-[var(--color-accent)] hover:bg-[var(--color-accent-soft)]/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
          >
            <span>Otevřít v čtečce ({column.rangeLabel})</span>
            <ArrowRight className="h-3.5 w-3.5 text-[var(--color-accent)]" aria-hidden="true" />
          </button>
        </div>
      )}
    </section>
  );
}
