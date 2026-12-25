import type { DayEntry, ReminderSettings } from '../types/app';
import {
  buildNotificationPlan,
  buildTriggerDate,
  getNotificationId,
  shouldScheduleEveningForDay,
  type PlannedNotification,
} from '../utils/notificationPlanner';

const SCHEDULE_STORAGE_KEY = 'ticha_cesta:scheduled_notifications:v1';

export interface StoredNotificationRecord {
  identifier: string;
  kind: 'morning' | 'evening';
  dateIso: string;
  title: string;
  triggerIso: string;
}

function saveSchedule(records: StoredNotificationRecord[]): void {
  try {
    window.localStorage.setItem(SCHEDULE_STORAGE_KEY, JSON.stringify(records));
  } catch {
    // Ignorovat chyby úložiště
  }
}

export function getScheduledRecords(): StoredNotificationRecord[] {
  try {
    const raw = window.localStorage.getItem(SCHEDULE_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as StoredNotificationRecord[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function toRecord(n: PlannedNotification): StoredNotificationRecord {
  return {
    identifier: n.identifier,
    kind: n.kind,
    dateIso: n.dateIso,
    title: n.title,
    triggerIso: n.triggerDate.toISOString(),
  };
}

/**
 * Webový protějšek expo-app/src/services/notificationService.ts.
 * Udržuje deterministický rozvrh notifikací (`morning:YYYY-MM-DD`, `evening:YYYY-MM-DD`)
 * a uplatňuje stejné podmíněné pravidlo pro zrušení dnešní večerní připomínky.
 */
export function syncScheduledNotifications(params: {
  days: DayEntry[];
  reminders: ReminderSettings;
  completedDayIds: string[];
  todayIso: string;
  now?: Date;
}): StoredNotificationRecord[] {
  const records = buildNotificationPlan(params).map(toRecord);
  saveSchedule(records);
  return records;
}

export function cancelTodaysEveningNotification(
  todayIso: string,
): StoredNotificationRecord[] {
  const id = getNotificationId('evening', todayIso);
  const next = getScheduledRecords().filter((r) => r.identifier !== id);
  saveSchedule(next);
  return next;
}

export function rescheduleTodaysEveningIfEligible(params: {
  todayDay: DayEntry;
  todayIso: string;
  reminders: ReminderSettings;
  now?: Date;
}): StoredNotificationRecord[] {
  const { todayDay, todayIso, reminders, now = new Date() } = params;
  const current = getScheduledRecords();
  if (!reminders.eveningEnabled) return current;

  const triggerDate = buildTriggerDate(todayIso, reminders.eveningTime);
  const eligible = shouldScheduleEveningForDay({
    dayDateIso: todayIso,
    todayIso,
    isDayCompleted: false,
    triggerDate,
    now,
  });
  if (!eligible) return current;

  const id = getNotificationId('evening', todayIso);
  const withoutExisting = current.filter((r) => r.identifier !== id);
  const next: StoredNotificationRecord[] = [
    ...withoutExisting,
    {
      identifier: id,
      kind: 'evening' as const,
      dateIso: todayIso,
      title: `Klidné ohlédnutí na závěr dne (${todayDay.title})`,
      triggerIso: triggerDate.toISOString(),
    },
  ].sort((a, b) => a.triggerIso.localeCompare(b.triggerIso));

  saveSchedule(next);
  return next;
}
