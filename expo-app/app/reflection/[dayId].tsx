import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import * as Linking from 'expo-linking';
import { Ionicons } from '@expo/vector-icons';
import { useAppState } from '../../src/context/AppStateContext';
import { CATEGORY_LABELS } from '../../src/data/seasonData';
import { formatLongCzechDate } from '../../src/utils/dateUtils';
import { AudioPlayer } from '../../src/components/AudioPlayer';
import { RichTextWithLinks } from '../../src/components/RichTextWithLinks';

export default function ReflectionScreen() {
  const { dayId } = useLocalSearchParams<{ dayId: string }>();
  const { season, progress, palette, toggleDayCompleted } = useAppState();

  const day =
    season.days.find((d) => d.id === dayId) ?? season.days[0];
  const isCompleted = progress.completedDayIds.includes(day.id);

  return (
    <ScrollView
      style={[styles.screen, { backgroundColor: palette.background }]}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Text style={[styles.meta, { color: palette.textMuted }]}>
        {formatLongCzechDate(day.dateIso)} · {CATEGORY_LABELS[day.category]}
      </Text>
      <Text style={[styles.title, { color: palette.primary }]}>
        {day.reflectionTitle}
      </Text>

      {day.audioUrl ? (
        <View style={styles.playerWrap}>
          <AudioPlayer
            dayId={day.id}
            uri={day.audioUrl}
            title={day.title}
            fallbackDurationSec={day.audioDurationSec}
            palette={palette}
          />
        </View>
      ) : null}

      <View style={styles.bodyWrap}>
        <RichTextWithLinks text={day.reflectionText} palette={palette} />
      </View>

      {day.links && day.links.length > 0 && (
        <View style={[styles.linksBox, { borderTopColor: palette.border }]}>
          <Text style={[styles.linksHeading, { color: palette.textMuted }]}>
            Další odkazy k zamyšlení
          </Text>
          {day.links.map((link) => (
            <Pressable
              key={link.url + link.label}
              onPress={() => void Linking.openURL(link.url)}
              style={[styles.linkItem, { borderBottomColor: palette.border }]}
            >
              <Text style={[styles.linkLabel, { color: palette.text }]}>
                {link.label}
              </Text>
              <Ionicons
                name="arrow-up-outline"
                size={16}
                color={palette.accent}
                style={{ transform: [{ rotate: '45deg' }] }}
              />
            </Pressable>
          ))}
        </View>
      )}

      <View style={[styles.footer, { borderTopColor: palette.border }]}>
        <Text style={[styles.linksHeading, { color: palette.textMuted }]}>
          Výzva dne
        </Text>
        <Text style={[styles.challenge, { color: palette.text }]}>
          {day.challengeText}
        </Text>
        <Pressable
          onPress={() => void toggleDayCompleted(day.id)}
          style={[
            styles.cta,
            isCompleted
              ? {
                  backgroundColor: palette.accentSoft,
                  borderColor: palette.accent,
                  borderWidth: 1,
                }
              : { backgroundColor: palette.primary },
          ]}
        >
          <Ionicons
            name="checkmark"
            size={18}
            color={isCompleted ? palette.accent : palette.onPrimary}
          />
          <Text
            style={[
              styles.ctaText,
              { color: isCompleted ? palette.text : palette.onPrimary },
            ]}
          >
            {isCompleted ? 'Splněno' : 'Splnit výzvu'}
          </Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 40,
  },
  meta: {
    fontSize: 12,
    fontWeight: '500',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    lineHeight: 35,
    marginTop: 6,
  },
  playerWrap: {
    marginTop: 22,
  },
  bodyWrap: {
    marginTop: 24,
  },
  linksBox: {
    marginTop: 28,
    paddingTop: 20,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  linksHeading: {
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 8,
  },
  linkItem: {
    minHeight: 50,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  linkLabel: {
    fontSize: 15,
    fontWeight: '500',
    flex: 1,
    paddingRight: 12,
  },
  footer: {
    marginTop: 28,
    paddingTop: 20,
    borderTopWidth: StyleSheet.hairlineWidth,
    gap: 10,
  },
  challenge: {
    fontSize: 15,
    lineHeight: 23,
  },
  cta: {
    marginTop: 8,
    minHeight: 52,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  ctaText: {
    fontSize: 15,
    fontWeight: '600',
  },
});
