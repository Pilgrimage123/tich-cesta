import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import * as Linking from 'expo-linking';
import { Ionicons } from '@expo/vector-icons';
import { CATEGORY_LABELS, type DayEntry } from '../data/seasonData';
import type { ColorPalette } from '../theme/colors';
import { formatLongCzechDate, formatSecondsToTime } from '../utils/dateUtils';

interface DayChallengeCardProps {
  day: DayEntry;
  isToday: boolean;
  isCompleted: boolean;
  palette: ColorPalette;
  onToggleComplete: () => void;
  onOpenReflection: () => void;
}

export function DayChallengeCard({
  day,
  isToday,
  isCompleted,
  palette,
  onToggleComplete,
  onOpenReflection,
}: DayChallengeCardProps) {
  const dateLabel = formatLongCzechDate(day.dateIso);
  const categoryLabel = CATEGORY_LABELS[day.category] ?? day.category;

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: palette.surface,
          borderColor: palette.border,
        },
      ]}
    >
      <Text style={[styles.meta, { color: palette.textMuted }]}>
        {isToday ? `Dnes · ${dateLabel}` : dateLabel} · {categoryLabel}
        {day.audioUrl && day.audioDurationSec
          ? ` · ${formatSecondsToTime(day.audioDurationSec)} audio`
          : ''}
      </Text>

      <Text style={[styles.title, { color: palette.primary }]}>
        {day.title}
      </Text>

      <Text style={[styles.body, { color: palette.text }]}>
        {day.challengeText}
      </Text>

      {day.links && day.links.length > 0 && (
        <View style={[styles.linksWrap, { borderTopColor: palette.border }]}>
          {day.links.map((link) => (
            <Pressable
              key={link.url + link.label}
              onPress={() => void Linking.openURL(link.url)}
              style={styles.linkRow}
            >
              <Text style={[styles.linkText, { color: palette.accent }]}>
                {link.label}
              </Text>
              <Ionicons
                name="arrow-up-outline"
                size={14}
                color={palette.accent}
                style={{ transform: [{ rotate: '45deg' }] }}
              />
            </Pressable>
          ))}
        </View>
      )}

      <View style={styles.actions}>
        <Pressable
          onPress={onToggleComplete}
          accessibilityRole="button"
          accessibilityState={{ checked: isCompleted }}
          style={[
            styles.primaryBtn,
            isCompleted
              ? {
                  backgroundColor: palette.accentSoft,
                  borderColor: palette.accent,
                  borderWidth: 1,
                }
              : {
                  backgroundColor: palette.primary,
                },
          ]}
        >
          <Ionicons
            name="checkmark"
            size={18}
            color={isCompleted ? palette.accent : palette.onPrimary}
          />
          <Text
            style={[
              styles.primaryBtnText,
              { color: isCompleted ? palette.text : palette.onPrimary },
            ]}
          >
            {isCompleted ? 'Splněno' : 'Splnit výzvu'}
          </Text>
        </Pressable>

        <Pressable
          onPress={onOpenReflection}
          accessibilityRole="button"
          style={[
            styles.secondaryBtn,
            { borderColor: palette.border },
          ]}
        >
          <Ionicons
            name={day.audioUrl ? 'headset-outline' : 'book-outline'}
            size={18}
            color={palette.accent}
          />
          <Text style={[styles.secondaryBtnText, { color: palette.text }]}>
            {day.audioUrl ? 'Poslechnout zamyšlení' : 'Otevřít zamyšlení'}
          </Text>
        </Pressable>
      </View>

      <Text style={[styles.hint, { color: palette.textMuted }]}>
        {day.isMajorDay
          ? isCompleted
            ? 'Nedělní svíčka na věnci hoří.'
            : 'Splněním nedělní výzvy zapálíš svíčku na věnci.'
          : isCompleted
            ? 'Ozdoba na věnci pro tento den je rozsvícená.'
            : 'Splněním výzvy se rozsvítí jedna ozdoba na věnci.'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 24,
    borderWidth: 1,
    padding: 22,
  },
  meta: {
    fontSize: 12,
    fontWeight: '500',
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    marginTop: 8,
  },
  body: {
    fontSize: 16,
    lineHeight: 26,
    marginTop: 10,
  },
  linksWrap: {
    marginTop: 16,
    paddingTop: 12,
    borderTopWidth: StyleSheet.hairlineWidth,
    gap: 8,
  },
  linkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 4,
  },
  linkText: {
    fontSize: 14,
    fontWeight: '600',
  },
  actions: {
    marginTop: 20,
    gap: 10,
  },
  primaryBtn: {
    minHeight: 52,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingHorizontal: 20,
  },
  primaryBtnText: {
    fontSize: 15,
    fontWeight: '600',
  },
  secondaryBtn: {
    minHeight: 48,
    borderRadius: 16,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingHorizontal: 16,
  },
  secondaryBtnText: {
    fontSize: 15,
    fontWeight: '500',
  },
  hint: {
    fontSize: 12,
    marginTop: 14,
    textAlign: 'center',
  },
});
