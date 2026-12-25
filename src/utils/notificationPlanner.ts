import type { DayEntry, ReminderSettings } from '../types/app';

export type NotificationKind = 'morning' | 'evening';

export interface PlannedNotification {
  identifier: string; // např. "morning:2026-12-21" nebo "evening:2026-12-21"
  kind: NotificationKind;
  dayId: string;
  dateIso: string;
  title: string;
  body: string;
  triggerDate: Date;
}

export function getNotificationId(
  kind: NotificationKind,
  dateIso: string,
): string {
  return `${kind}:${dateIso}`;
}

export function parseTimeHHmm(time: string): { hour: number; minute: number } {
  const [hRaw, mRaw] = time.split(':').map(Number);
  const hour =
    Number.isFinite(hRaw) && hRaw >= 0 && hRaw <= 23 ? Math.floor(hRaw) : 7;
  const minute =
    Number.isFinite(mRaw) && mRaw >= 0 && mRaw <= 59 ? Math.floor(mRaw) : 30;
  return { hour, minute };
}

export function buildTriggerDate(dateIso: string, timeHHmm: string): Date {
  const [year, month, day] = dateIso.split('-').map(Number);
  const { hour, minute } = parseTimeHHmm(timeHHmm);
  return new Date(year, (month ?? 1) - 1, day ?? 1, hour, minute, 0, 0);
}

/**
 * Určuje, zda má být pro konkrétní den naplánována večerní připomínka.
 * Klíčové pravidlo: pro dnešek se zruší, jakmile je dnešní výzva splněná.
 * Budoucí dny zůstávají naplánované (dokud nebudou splněné).
 */
export function shouldScheduleEveningForDay(params: {
  dayDateIso: string;
  todayIso: string;
  isDayCompleted: boolean;
  triggerDate: Date;
  now: Date;
}): boolean {
  const { dayDateIso, todayIso, isDayCompleted, triggerDate, now } = params;
  if (triggerDate.getTime() <= now.getTime()) return false;
  if (dayDateIso < todayIso) return false;
  if (isDayCompleted) return false;
  return true;
}

/**
 * Vypočítá kompletní plán lokálních notifikací pro dané období.
 * Zahrnuje ranní připomínky (text dnešní výzvy) a podmíněné večerní připomínky.
 */
export function buildNotificationPlan(params: {
  days: DayEntry[];
  reminders: ReminderSettings;
  completedDayIds: string[];
  todayIso: string;
  now?: Date;
}): PlannedNotification[] {
  const { days, reminders, completedDayIds, todayIso, now = new Date() } = params;
  const completedSet = new Set(completedDayIds);
  const plan: PlannedNotification[] = [];

  for (const day of days) {
    if (day.dateIso < todayIso) continue;
    const isCompleted = completedSet.has(day.id);

    if (reminders.morningEnabled) {
      const morningTrigger = buildTriggerDate(day.dateIso, reminders.morningTime);
      if (morningTrigger.getTime() > now.getTime()) {
        plan.push({
          identifier: getNotificationId('morning', day.dateIso),
          kind: 'morning',
          dayId: day.id,
          dateIso: day.dateIso,
          title: `Dnešní výzva: ${day.title}`,
          body: day.challengeText,
          triggerDate: morningTrigger,
        });
      }
    }

    if (reminders.eveningEnabled) {
      const eveningTrigger = buildTriggerDate(day.dateIso, reminders.eveningTime);
      if (
        shouldScheduleEveningForDay({
          dayDateIso: day.dateIso,
          todayIso,
          isDayCompleted: isCompleted,
          triggerDate: eveningTrigger,
          now,
        })
      ) {
        plan.push({
          identifier: getNotificationId('evening', day.dateIso),
          kind: 'evening',
          dayId: day.id,
          dateIso: day.dateIso,
          title: 'Klidné ohlédnutí na závěr dne',
          body: `Ještě zbývá chvilka na dnešní krok: ${day.title}. Pokud je to možné, zastav se na chvíli před spaním.`,
          triggerDate: eveningTrigger,
        });
      }
    }
  }

  return plan.sort(
    (a, b) => a.triggerDate.getTime() - b.triggerDate.getTime(),
  );
}

export function formatBytesCompact(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 MB';
  if (bytes < 1024 * 1024) {
    return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  }
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function selectAudioPlayableSource(params: {
  remoteUrl: string;
  localUri: string | null;
}): { uri: string; isOffline: boolean } {
  if (params.localUri) {
    return { uri: params.localUri, isOffline: true };
  }
  return { uri: params.remoteUrl, isOffline: false };
}
