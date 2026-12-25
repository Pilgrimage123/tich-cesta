import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import type { DayEntry } from '../data/seasonData';
import type { ColorPalette } from '../theme/colors';
import { isFutureIsoDate } from '../utils/dateUtils';

interface WeekStripProps {
  days: DayEntry[];
  todayIso: string;
  selectedDayId: string;
  completedDayIds: Set<string>;
  palette: ColorPalette;
  onSelectDay: (day: DayEntry) => void;
  onLockedTap: (day: DayEntry) => void;
}

export function WeekStrip({
  days,
  todayIso,
  selectedDayId,
  completedDayIds,
  palette,
  onSelectDay,
  onLockedTap,
}: WeekStripProps) {
  return (
    <View style={styles.row} accessibilityRole="tablist">
      {days.map((day) => {
        const isToday = day.dateIso === todayIso;
        const isFuture = isFutureIsoDate(day.dateIso, todayIso);
        const isCompleted = completedDayIds.has(day.id);
        const isSelected = day.id === selectedDayId;
        const dayNum = day.dateIso.split('-')[2]?.replace(/^0/, '') ?? '';

        const bgColor = isSelected
          ? palette.primary
          : isToday
            ? palette.accentSoft
            : isFuture
              ? 'transparent'
              : palette.surface;

        const textColor = isSelected
          ? palette.onPrimary
          : isFuture
            ? palette.textMuted
            : palette.text;

        return (
          <Pressable
            key={day.id}
            accessibilityRole="tab"
            accessibilityState={{ selected: isSelected, disabled: isFuture }}
            onPress={() => {
              if (isFuture) {
                onLockedTap(day);
              } else {
                onSelectDay(day);
              }
            }}
            style={[
              styles.item,
              {
                backgroundColor: bgColor,
                borderColor:
                  isToday && !isSelected ? palette.accent : 'transparent',
                borderWidth: isToday && !isSelected ? 1 : 0,
                opacity: isFuture ? 0.52 : 1,
              },
            ]}
          >
            <Text
              style={[
                styles.weekday,
                { color: isSelected ? palette.onPrimary : palette.textMuted },
              ]}
            >
              {day.weekdayLabel}
            </Text>
            <Text style={[styles.dayNum, { color: textColor }]}>{dayNum}</Text>
            <View style={styles.markerSlot}>
              {isFuture ? (
                <Ionicons
                  name="lock-closed-outline"
                  size={12}
                  color={palette.textMuted}
                />
              ) : isCompleted ? (
                <Ionicons
                  name="checkmark"
                  size={14}
                  color={isSelected ? palette.accent : palette.accent}
                />
              ) : day.isMajorDay ? (
                <View
                  style={[
                    styles.majorDot,
                    {
                      backgroundColor: isSelected
                        ? palette.onPrimary
                        : palette.accent,
                    },
                  ]}
                />
              ) : null}
            </View>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: 6,
  },
  item: {
    flex: 1,
    minHeight: 66,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
  },
  weekday: {
    fontSize: 11,
    fontWeight: '500',
  },
  dayNum: {
    fontSize: 14,
    fontWeight: '600',
    marginTop: 4,
    fontVariant: ['tabular-nums'],
  },
  markerSlot: {
    height: 15,
    marginTop: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  majorDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    opacity: 0.75,
  },
});
