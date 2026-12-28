import { ArrowUpRight, Check, Headphones, BookOpen } from 'lucide-react';
import type { DayEntry } from '../types/app';
import { CATEGORY_LABELS } from '../data/seasonData';
import {
  formatLongCzechDate,
  formatSecondsToTime,
} from '../utils/dateUtils';

interface DayChallengeCardProps {
  day: DayEntry;
  isToday: boolean;
  isCompleted: boolean;
  onToggleComplete: () => void;
  onOpenReflection: () => void;
  onOpenBible?: () => void;
}

export function DayChallengeCard({
  day,
  isToday,
  isCompleted,
  onToggleComplete,
  onOpenReflection,
  onOpenBible,
}: DayChallengeCardProps) {
  const categoryLabel = CATEGORY_LABELS[day.category] ?? day.category;
  const dateLabel = formatLongCzechDate(day.dateIso);

  return (
    <section
      aria-label={`Výzva pro ${dateLabel}`}
      className="rounded-3xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 transition-colors duration-200 sm:p-7"
    >
      {/* Klidná metadata bez pilulek */}
      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[var(--color-text-muted)]">
        <span>{isToday ? `Dnes · ${dateLabel}` : dateLabel}</span>
        <span aria-hidden="true">·</span>
        <span>{categoryLabel}</span>
        {day.audioUrl && (
          <>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1 tabular-nums">
              <Headphones className="h-3.5 w-3.5" aria-hidden="true" />
              {day.audioDurationSec
                ? `${formatSecondsToTime(day.audioDurationSec)} audio`
                : 'Audio zamyšlení'}
            </span>
          </>
        )}
      </div>

      <h2 className="mt-3 font-serif text-2xl font-semibold tracking-tight text-[var(--color-primary)] sm:text-[28px] [text-wrap:balance]">
        {day.title}
      </h2>

      <p className="mt-3 text-[16px] leading-[1.68] text-[var(--color-text)]">
        {day.challengeText}
      </p>

      {/* Volitelné klikací odkazy */}
      {day.links && day.links.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 border-t border-[var(--color-border)] pt-4">
          {day.links.map((link) => (
            <a
              key={link.url + link.label}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[36px] items-center gap-1 text-sm font-medium text-[var(--color-accent)] transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
            >
              <span>{link.label}</span>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </a>
          ))}
        </div>
      )}

      {/* Akční tlačítka */}
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <button
          type="button"
          onClick={onToggleComplete}
          aria-pressed={isCompleted}
          className={[
            'inline-flex min-h-[50px] w-full flex-1 items-center justify-center gap-2 rounded-2xl px-6 py-3 text-[15px] font-semibold transition-all duration-150 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]',
            isCompleted
              ? 'border border-[var(--color-accent)] bg-[var(--color-accent-soft)] text-[var(--color-text)] hover:opacity-90'
              : 'bg-[var(--color-primary)] text-[var(--color-on-primary)] hover:opacity-95',
          ].join(' ')}
        >
          <Check
            className={[
              'h-4 w-4 stroke-[2.5] transition-opacity',
              isCompleted ? 'text-[var(--color-accent)] opacity-100' : 'opacity-85',
            ].join(' ')}
            aria-hidden="true"
          />
          <span className="whitespace-nowrap">
            {isCompleted ? 'Splněno' : 'Splnit výzvu'}
          </span>
        </button>

        <button
          type="button"
          onClick={onOpenReflection}
          className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-2xl border border-[var(--color-border)] bg-transparent px-5 py-3 text-[15px] font-medium text-[var(--color-text)] transition-colors duration-150 hover:bg-[var(--color-surface-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)] sm:shrink-0"
        >
          {day.audioUrl ? (
            <Headphones className="h-4 w-4 text-[var(--color-accent)]" aria-hidden="true" />
          ) : (
            <BookOpen className="h-4 w-4 text-[var(--color-accent)]" aria-hidden="true" />
          )}
          <span className="whitespace-nowrap">
            {day.audioUrl ? 'Poslechnout zamyšlení' : 'Otevřít zamyšlení'}
          </span>
        </button>
      </div>

      {day.category === 'písmo' && onOpenBible && (
        <button
          type="button"
          onClick={onOpenBible}
          className="mt-3 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[var(--color-accent)] transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
        >
          <span>Otevřít čtečku Písma (Marek 1–2)</span>
        </button>
      )}

      <p className="mt-4 text-xs text-[var(--color-text-muted)]">
        {day.isMajorDay
          ? isCompleted
            ? 'Nedělní svíčka na věnci hoří.'
            : 'Splněním nedělní výzvy zapálíš svíčku na věnci.'
          : isCompleted
            ? 'Ozdoba na věnci pro tento den je rozsvícená. Klepnutím stav vrátíš.'
            : 'Splněním výzvy se rozsvítí jedna ozdoba na věnci.'}
      </p>
    </section>
  );
}
