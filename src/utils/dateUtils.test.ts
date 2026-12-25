import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getMondayOfWeek,
  getWeekDatesIso,
  isFutureIsoDate,
  formatSecondsToTime,
  stepTimeString,
  computeWreathProgress,
} from './dateUtils';
import type { DayEntry } from '../types/app';

test('getMondayOfWeek resolves Sunday back to previous Monday', () => {
  const sunday = new Date(2026, 11, 20); // Dec 20, 2026 is Sunday
  const monday = getMondayOfWeek(sunday);
  assert.equal(monday.getFullYear(), 2026);
  assert.equal(monday.getMonth(), 11);
  assert.equal(monday.getDate(), 14);
});

test('getWeekDatesIso returns 7 consecutive ISO dates starting Monday', () => {
  const wednesday = new Date(2026, 11, 23);
  const week = getWeekDatesIso(wednesday);
  assert.equal(week.length, 7);
  assert.equal(week[0], '2026-12-21');
  assert.equal(week[6], '2026-12-27');
});

test('isFutureIsoDate compares dates accurately', () => {
  assert.equal(isFutureIsoDate('2026-12-22', '2026-12-21'), true);
  assert.equal(isFutureIsoDate('2026-12-21', '2026-12-21'), false);
  assert.equal(isFutureIsoDate('2026-12-20', '2026-12-21'), false);
});

test('formatSecondsToTime handles valid, zero, and invalid numbers', () => {
  assert.equal(formatSecondsToTime(0), '0:00');
  assert.equal(formatSecondsToTime(75), '1:15');
  assert.equal(formatSecondsToTime(372), '6:12');
  assert.equal(formatSecondsToTime(Number.NaN), '0:00');
});

test('stepTimeString wraps around midnight cleanly', () => {
  assert.equal(stepTimeString('07:30', 15), '07:45');
  assert.equal(stepTimeString('00:00', -15), '23:45');
  assert.equal(stepTimeString('23:45', 30), '00:15');
});

test('computeWreathProgress separates weekday ornaments and Sunday candles', () => {
  const sampleDays: DayEntry[] = [
    {
      id: 'd1',
      dayNumber: 1,
      weekdayIndex: 0,
      dateIso: '2026-12-21',
      weekdayLabel: 'Po',
      title: 'Pondělí',
      category: 'ticho',
      challengeText: '...',
      isMajorDay: false,
      ornamentIndex: 0,
      reflectionTitle: '...',
      reflectionText: '...',
    },
    {
      id: 'd7',
      dayNumber: 7,
      weekdayIndex: 6,
      dateIso: '2026-12-27',
      weekdayLabel: 'Ne',
      title: 'Neděle',
      category: 'neděle',
      challengeText: '...',
      isMajorDay: true,
      candleIndex: 0,
      reflectionTitle: '...',
      reflectionText: '...',
    },
  ];

  const stats = computeWreathProgress(sampleDays, ['d1', 'd7']);
  assert.deepEqual(stats.completedOrnaments, [0]);
  assert.deepEqual(stats.completedCandles, [0]);
  assert.equal(stats.totalCompleted, 2);
  assert.equal(stats.totalDays, 2);
});
