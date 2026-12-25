import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildNotificationPlan,
  formatBytesCompact,
  getNotificationId,
  selectAudioPlayableSource,
  shouldScheduleEveningForDay,
} from './notificationPlanner';
import type { DayEntry, ReminderSettings } from '../types/app';

const SAMPLE_DAYS: DayEntry[] = [
  {
    id: 'den-1',
    dayNumber: 1,
    weekdayIndex: 0,
    dateIso: '2026-12-21',
    weekdayLabel: 'Po',
    title: 'Pět minut ticha',
    category: 'ticho',
    challengeText: 'Odlož telefon na pět minut.',
    isMajorDay: false,
    ornamentIndex: 0,
    reflectionTitle: 'Začít v tichu',
    reflectionText: '...',
  },
  {
    id: 'den-2',
    dayNumber: 2,
    weekdayIndex: 1,
    dateIso: '2026-12-22',
    weekdayLabel: 'Út',
    title: 'Slovo vděčnosti',
    category: 'vztahy',
    challengeText: 'Poděkuj jednomu člověku.',
    isMajorDay: false,
    ornamentIndex: 1,
    reflectionTitle: 'Vděčnost',
    reflectionText: '...',
  },
];

const REMINDERS: ReminderSettings = {
  morningEnabled: true,
  morningTime: '07:30',
  eveningEnabled: true,
  eveningTime: '20:30',
};

test('cancels today evening notification when today is completed while keeping tomorrow', () => {
  const now = new Date(2026, 11, 21, 9, 0, 0); // 21.12. 09:00
  const plan = buildNotificationPlan({
    days: SAMPLE_DAYS,
    reminders: REMINDERS,
    completedDayIds: ['den-1'],
    todayIso: '2026-12-21',
    now,
  });

  const ids = plan.map((n) => n.identifier);
  assert.equal(ids.includes(getNotificationId('evening', '2026-12-21')), false);
  assert.equal(ids.includes(getNotificationId('evening', '2026-12-22')), true);
  assert.equal(ids.includes(getNotificationId('morning', '2026-12-22')), true);
});

test('reschedules today evening notification when unchecked before evening time', () => {
  const nowBeforeEvening = new Date(2026, 11, 21, 14, 0, 0);
  const plan = buildNotificationPlan({
    days: SAMPLE_DAYS,
    reminders: REMINDERS,
    completedDayIds: [],
    todayIso: '2026-12-21',
    now: nowBeforeEvening,
  });

  const todayEvening = plan.find(
    (n) => n.identifier === getNotificationId('evening', '2026-12-21'),
  );
  assert.ok(todayEvening);
  assert.equal(todayEvening.title, 'Klidné ohlédnutí na závěr dne');
});

test('does not schedule today evening notification if evening time already passed', () => {
  const nowAfterEvening = new Date(2026, 11, 21, 21, 15, 0);
  const shouldSchedule = shouldScheduleEveningForDay({
    dayDateIso: '2026-12-21',
    todayIso: '2026-12-21',
    isDayCompleted: false,
    triggerDate: new Date(2026, 11, 21, 20, 30, 0),
    now: nowAfterEvening,
  });
  assert.equal(shouldSchedule, false);
});

test('selectAudioPlayableSource always prefers local file over remote URL', () => {
  assert.deepEqual(
    selectAudioPlayableSource({
      remoteUrl: 'https://example.com/a.mp3',
      localUri: 'file:///cache/den-1.mp3',
    }),
    { uri: 'file:///cache/den-1.mp3', isOffline: true },
  );
  assert.deepEqual(
    selectAudioPlayableSource({
      remoteUrl: 'https://example.com/a.mp3',
      localUri: null,
    }),
    { uri: 'https://example.com/a.mp3', isOffline: false },
  );
});

test('formatBytesCompact formats KB and MB cleanly', () => {
  assert.equal(formatBytesCompact(0), '0 MB');
  assert.equal(formatBytesCompact(42000), '41 KB');
  assert.equal(formatBytesCompact(2_621_440), '2.5 MB');
});
