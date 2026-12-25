import { Platform } from 'react-native';
import * as Notifications from 'expo-notifications';
import type { DayEntry } from '../data/seasonData';
import type { ReminderSettings } from './storageService';
import {
  buildNotificationPlan,
  buildTriggerDate,
  getNotificationId,
  shouldScheduleEveningForDay,
} from '../utils/notificationPlanner';

export const ANDROID_CHANNEL_ID = 'daily-reminders';

export type PermissionState = 'granted' | 'denied' | 'undetermined';

// Nastavení zobrazení notifikace i při otevřené aplikaci
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

export async function ensureAndroidNotificationChannel(): Promise<void> {
  if (Platform.OS !== 'android') return;
  await Notifications.setNotificationChannelAsync(ANDROID_CHANNEL_ID, {
    name: 'Denní připomínky',
    description: 'Klidné ranní a večerní připomínky k duchovnímu ztišení.',
    importance: Notifications.AndroidImportance.DEFAULT,
    vibrationPattern: [0, 120],
    lightColor: '#C59A3D',
  });
}

export async function getNotificationPermissionState(): Promise<PermissionState> {
  const { status } = await Notifications.getPermissionsAsync();
  if (status === 'granted') return 'granted';
  if (status === 'denied') return 'denied';
  return 'undetermined';
}

export async function requestNotificationPermission(): Promise<PermissionState> {
  await ensureAndroidNotificationChannel();
  const existing = await Notifications.getPermissionsAsync();
  if (existing.status === 'granted') {
    return 'granted';
  }
  const requested = await Notifications.requestPermissionsAsync();
  if (requested.status === 'granted') return 'granted';
  if (requested.status === 'denied') return 'denied';
  return 'undetermined';
}

/**
 * Kompletní synchronizace ranních a podmíněných večerních připomínek.
 * Každá notifikace má deterministické ID (`morning:YYYY-MM-DD`, `evening:YYYY-MM-DD`).
 */
export async function syncScheduledNotifications(params: {
  days: DayEntry[];
  reminders: ReminderSettings;
  completedDayIds: string[];
  todayIso: string;
  now?: Date;
}): Promise<number> {
  await ensureAndroidNotificationChannel();
  const permission = await getNotificationPermissionState();
  if (permission !== 'granted') {
    return 0;
  }

  // Zrušíme starý rozvrh našeho modulu a nahradíme ho aktuálním
  await Notifications.cancelAllScheduledNotificationsAsync();

  const plan = buildNotificationPlan(params);
  for (const item of plan) {
    await Notifications.scheduleNotificationAsync({
      identifier: item.identifier,
      content: {
        title: item.title,
        body: item.body,
        data: { dayId: item.dayId, kind: item.kind },
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.DATE,
        date: item.triggerDate,
        channelId: Platform.OS === 'android' ? ANDROID_CHANNEL_ID : undefined,
      },
    });
  }

  return plan.length;
}

/**
 * Okamžitě zruší dnešní večerní připomínku po splnění dnešní výzvy.
 * Následující dny zůstanou naplánované beze změny.
 */
export async function cancelTodaysEveningNotification(
  todayIso: string,
): Promise<void> {
  const id = getNotificationId('evening', todayIso);
  try {
    await Notifications.cancelScheduledNotificationAsync(id);
  } catch {
    // Pokud notifikace už neexistuje, není třeba házet chybu
  }
}

/**
 * Pokud uživatel odznačí dnešní splněnou výzvu a večerní čas ještě nenastal,
 * naplánuje dnešní večerní připomínku znovu.
 */
export async function rescheduleTodaysEveningIfEligible(params: {
  todayDay: DayEntry;
  todayIso: string;
  reminders: ReminderSettings;
  now?: Date;
}): Promise<boolean> {
  const { todayDay, todayIso, reminders, now = new Date() } = params;
  if (!reminders.eveningEnabled) return false;

  const permission = await getNotificationPermissionState();
  if (permission !== 'granted') return false;

  const triggerDate = buildTriggerDate(todayIso, reminders.eveningTime);
  const eligible = shouldScheduleEveningForDay({
    dayDateIso: todayIso,
    todayIso,
    isDayCompleted: false,
    triggerDate,
    now,
  });

  if (!eligible) return false;

  await ensureAndroidNotificationChannel();
  const id = getNotificationId('evening', todayIso);
  await Notifications.scheduleNotificationAsync({
    identifier: id,
    content: {
      title: 'Klidné ohlédnutí na závěr dne',
      body: `Ještě zbývá chvilka na dnešní krok: ${todayDay.title}. Pokud je to možné, zastav se na chvíli před spaním.`,
      data: { dayId: todayDay.id, kind: 'evening' },
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.DATE,
      date: triggerDate,
      channelId: Platform.OS === 'android' ? ANDROID_CHANNEL_ID : undefined,
    },
  });

  return true;
}

export async function getScheduledNotificationIds(): Promise<string[]> {
  const items = await Notifications.getAllScheduledNotificationsAsync();
  return items.map((n) => n.identifier);
}
