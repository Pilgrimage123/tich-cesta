import type { DayEntry } from '../types/app';

export const WEEKDAY_LABELS = ['Po', 'Út', 'St', 'Čt', 'Pá', 'So', 'Ne'] as const;

export function toIsoDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getMondayOfWeek(referenceDate: Date): Date {
  const date = new Date(
    referenceDate.getFullYear(),
    referenceDate.getMonth(),
    referenceDate.getDate(),
  );
  const jsDay = date.getDay(); // 0 = Sun, 1 = Mon, ...
  const diffToMonday = jsDay === 0 ? -6 : 1 - jsDay;
  date.setDate(date.getDate() + diffToMonday);
  return date;
}

export function addDays(base: Date, days: number): Date {
  const copy = new Date(base.getFullYear(), base.getMonth(), base.getDate());
  copy.setDate(copy.getDate() + days);
  return copy;
}

export function getWeekDatesIso(referenceDate: Date): string[] {
  const monday = getMondayOfWeek(referenceDate);
  return Array.from({ length: 7 }, (_, i) => toIsoDate(addDays(monday, i)));
}

export function isFutureIsoDate(dateIso: string, todayIso: string): boolean {
  return dateIso > todayIso;
}

export function formatShortCzechDate(dateIso: string): string {
  const parts = dateIso.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) {
    return dateIso;
  }
  const [, month, day] = parts;
  return `${day}. ${month}.`;
}

export function formatLongCzechDate(dateIso: string): string {
  const parts = dateIso.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) {
    return dateIso;
  }
  const [year, month, day] = parts;
  const d = new Date(year, month - 1, day);
  try {
    return new Intl.DateTimeFormat('cs-CZ', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
    }).format(d);
  } catch {
    return `${day}. ${month}. ${year}`;
  }
}

export function formatSecondsToTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) {
    return '0:00';
  }
  const total = Math.floor(seconds);
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return `${mins}:${String(secs).padStart(2, '0')}`;
}

export function stepTimeString(time: string, deltaMinutes: number): string {
  const [hRaw, mRaw] = time.split(':').map(Number);
  const hours = Number.isFinite(hRaw) ? hRaw : 7;
  const minutes = Number.isFinite(mRaw) ? mRaw : 0;
  const total = (hours * 60 + minutes + deltaMinutes + 1440) % 1440;
  const nextH = Math.floor(total / 60);
  const nextM = total % 60;
  return `${String(nextH).padStart(2, '0')}:${String(nextM).padStart(2, '0')}`;
}

export interface ProgressStats {
  completedOrnaments: number[];
  completedCandles: number[];
  totalCompleted: number;
  totalDays: number;
}

export function computeWreathProgress(
  days: DayEntry[],
  completedDayIds: string[],
): ProgressStats {
  const completedSet = new Set(completedDayIds);
  const completedOrnaments: number[] = [];
  const completedCandles: number[] = [];

  for (const day of days) {
    if (!completedSet.has(day.id)) continue;
    if (day.isMajorDay && typeof day.candleIndex === 'number') {
      completedCandles.push(day.candleIndex);
    } else if (typeof day.ornamentIndex === 'number') {
      completedOrnaments.push(day.ornamentIndex);
    }
  }

  return {
    completedOrnaments,
    completedCandles,
    totalCompleted: days.filter((d) => completedSet.has(d.id)).length,
    totalDays: days.length,
  };
}
