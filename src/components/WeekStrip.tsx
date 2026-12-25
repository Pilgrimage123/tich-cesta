import { Check, Lock } from 'lucide-react';
import type { DayEntry } from '../types/app';
import { formatShortCzechDate, isFutureIsoDate } from '../utils/dateUtils';

interface WeekStripProps {
  days: DayEntry[];
  todayIso: string;
  selectedDayId: string;
  completedDayIds: Set<string>;
  onSelectDay: (day: DayEntry) => void;
  onLockedTap: (day: DayEntry) => void;
}

export function WeekStrip({
  days,
  todayIso,
  selectedDayId,
  completedDayIds,
  onSelectDay,
  onLockedTap,
}: WeekStripProps) {
  return (
    <div
      className="grid grid-cols-7 gap-1.5 sm:gap-2"
      role="tablist"
      aria-label="Dny aktuálního týdne"
    >
      {days.map((day) => {
        const isToday = day.dateIso === todayIso;
        const isFuture = isFutureIsoDate(day.dateIso, todayIso);
        const isCompleted = completedDayIds.has(day.id);
        const isSelected = day.id === selectedDayId;
        const dayNum = day.dateIso.split('-')[2]?.replace(/^0/, '') ?? '';

        return (
          <button
            key={day.id}
            type="button"
            role="tab"
            aria-selected={isSelected}
            aria-label={`${day.weekdayLabel} ${formatShortCzechDate(day.dateIso)}${isToday ? ', dnes' : ''}${isCompleted ? ', splněno' : ''}${isFuture ? ', zamčeno' : ''}`}
            onClick={() => {
              if (isFuture) {
                onLockedTap(day);
              } else {
                onSelectDay(day);
              }
            }}
            className={[
              'flex min-h-[64px] flex-col items-center justify-center rounded-2xl px-1 py-2 transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]',
              isSelected
                ? 'bg-[var(--color-primary)] text-[var(--color-on-primary)] shadow-sm'
                : isToday
                  ? 'bg-[var(--color-accent-soft)] text-[var(--color-text)] ring-1 ring-[var(--color-accent)]'
                  : isFuture
                    ? 'bg-transparent text-[var(--color-text-muted)] opacity-55 hover:opacity-75'
                    : 'bg-[var(--color-surface)] text-[var(--color-text)] hover:bg-[var(--color-surface-muted)]',
            ].join(' ')}
          >
            <span
              className={[
                'text-[11px] font-medium leading-none',
                isSelected
                  ? 'text-[var(--color-on-primary)] opacity-85'
                  : 'text-[var(--color-text-muted)]',
              ].join(' ')}
            >
              {day.weekdayLabel}
            </span>
            <span className="mt-1.5 text-sm font-semibold leading-none tabular-nums">
              {dayNum}
            </span>
            <span className="mt-1.5 flex h-3.5 items-center justify-center">
              {isFuture ? (
                <Lock className="h-3 w-3" aria-hidden="true" />
              ) : isCompleted ? (
                <Check
                  className={[
                    'h-3.5 w-3.5 stroke-[2.5]',
                    isSelected
                      ? 'text-[var(--color-accent)] dark:text-[var(--color-on-primary)]'
                      : 'text-[var(--color-accent)]',
                  ].join(' ')}
                  aria-hidden="true"
                />
              ) : day.isMajorDay ? (
                <span
                  className={[
                    'h-1.5 w-1.5 rounded-full',
                    isSelected
                      ? 'bg-[var(--color-on-primary)] opacity-70'
                      : 'bg-[var(--color-accent)] opacity-70',
                  ].join(' ')}
                  aria-hidden="true"
                />
              ) : (
                <span className="h-1.5 w-1.5" aria-hidden="true" />
              )}
            </span>
          </button>
        );
      })}
    </div>
  );
}
