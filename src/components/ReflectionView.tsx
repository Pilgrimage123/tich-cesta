import { ArrowLeft, ArrowUpRight, Check } from 'lucide-react';
import type { DayEntry } from '../types/app';
import { CATEGORY_LABELS } from '../data/seasonData';
import { formatLongCzechDate } from '../utils/dateUtils';
import { AudioPlayer } from './AudioPlayer';
import { RichTextWithLinks } from './RichTextWithLinks';

interface ReflectionViewProps {
  day: DayEntry;
  isCompleted: boolean;
  onBack: () => void;
  onToggleComplete: () => void;
}

export function ReflectionView({
  day,
  isCompleted,
  onBack,
  onToggleComplete,
}: ReflectionViewProps) {
  const categoryLabel = CATEGORY_LABELS[day.category] ?? day.category;
  const dateLabel = formatLongCzechDate(day.dateIso);

  return (
    <div className="mx-auto w-full max-w-2xl pb-12">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex min-h-[44px] items-center gap-2 rounded-xl pr-3 text-sm font-medium text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-text)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Zpět na dnešní den</span>
      </button>

      <header className="mt-4">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[var(--color-text-muted)]">
          <span>{dateLabel}</span>
          <span aria-hidden="true">·</span>
          <span>{categoryLabel}</span>
          {day.isMajorDay && (
            <>
              <span aria-hidden="true">·</span>
              <span>Hlavní den týdne</span>
            </>
          )}
        </div>
        <h1 className="mt-2 font-serif text-3xl font-semibold leading-tight tracking-tight text-[var(--color-primary)] sm:text-4xl [text-wrap:balance]">
          {day.reflectionTitle}
        </h1>
      </header>

      {day.audioUrl && (
        <div className="mt-7">
          <AudioPlayer
            dayId={day.id}
            src={day.audioUrl}
            title={day.title}
            fallbackDurationSec={day.audioDurationSec}
          />
        </div>
      )}

      <article className="mt-8">
        <RichTextWithLinks text={day.reflectionText} />
      </article>

      {day.links && day.links.length > 0 && (
        <div className="mt-8 border-t border-[var(--color-border)] pt-6">
          <h2 className="text-xs font-semibold tracking-wide text-[var(--color-text-muted)]">
            Další odkazy k zamyšlení
          </h2>
          <ul className="mt-3 divide-y divide-[var(--color-border)]">
            {day.links.map((link) => (
              <li key={link.url + link.label}>
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[52px] items-center justify-between gap-3 py-3 text-[15px] font-medium text-[var(--color-text)] transition-colors hover:text-[var(--color-accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-[var(--color-accent)]"
                    aria-hidden="true"
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="mt-9 border-t border-[var(--color-border)] pt-6">
        <p className="text-xs font-medium text-[var(--color-text-muted)]">
          Výzva dne
        </p>
        <p className="mt-1.5 text-[15px] leading-relaxed text-[var(--color-text)]">
          {day.challengeText}
        </p>
        <button
          type="button"
          onClick={onToggleComplete}
          aria-pressed={isCompleted}
          className={[
            'mt-5 inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-2xl px-6 py-3 text-[15px] font-semibold transition-all duration-150 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)] sm:w-auto sm:min-w-[220px]',
            isCompleted
              ? 'border border-[var(--color-accent)] bg-[var(--color-accent-soft)] text-[var(--color-text)]'
              : 'bg-[var(--color-primary)] text-[var(--color-on-primary)] hover:opacity-95',
          ].join(' ')}
        >
          <Check
            className={[
              'h-4 w-4 stroke-[2.5]',
              isCompleted ? 'text-[var(--color-accent)]' : '',
            ].join(' ')}
            aria-hidden="true"
          />
          <span>{isCompleted ? 'Splněno' : 'Splnit výzvu'}</span>
        </button>
      </div>
    </div>
  );
}
