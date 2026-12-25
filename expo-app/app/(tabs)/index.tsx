import React, { useMemo, useState } from 'react';
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import { useAppState } from '../../src/context/AppStateContext';
import { WeekStrip } from '../../src/components/WeekStrip';
import { ProgressVisual } from '../../src/components/ProgressVisual';
import { DayChallengeCard } from '../../src/components/DayChallengeCard';
import {
  computeWreathProgress,
  formatShortCzechDate,
} from '../../src/utils/dateUtils';
import type { DayEntry } from '../../src/data/seasonData';

export default function HomeScreen() {
  const router = useRouter();
  const { season, todayIso, progress, palette, isLoaded, toggleDayCompleted } =
    useAppState();

  const defaultDayId = useMemo(() => {
    const today = season.days.find((d) => d.dateIso === todayIso);
    return today?.id ?? season.days[0].id;
  }, [season.days, todayIso]);

  const [selectedDayId, setSelectedDayId] = useState(defaultDayId);
  const [notice, setNotice] = useState<string | null>(null);

  const completedSet = useMemo(
    () => new Set(progress.completedDayIds),
    [progress.completedDayIds],
  );

  const selectedDay =
    season.days.find((d) => d.id === selectedDayId) ?? season.days[0];

  const wreathStats = useMemo(
    () => computeWreathProgress(season.days, progress.completedDayIds),
    [season.days, progress.completedDayIds],
  );

  const handleSelectDay = (day: DayEntry) => {
    void Haptics.selectionAsync();
    setSelectedDayId(day.id);
    setNotice(null);
  };

  const handleLockedTap = (day: DayEntry) => {
    void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    setNotice(
      `Den ${day.weekdayLabel} ${formatShortCzechDate(day.dateIso)} se odemkne až ráno v daný den.`,
    );
  };

  if (!isLoaded) {
    return (
      <SafeAreaView
        style={[styles.loadingWrap, { backgroundColor: palette.background }]}
      >
        <ActivityIndicator color={palette.accent} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView
      edges={['top']}
      style={[styles.safe, { backgroundColor: palette.background }]}
    >
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={[styles.subtitle, { color: palette.textMuted }]}>
            {season.subtitle}
          </Text>
          <Text style={[styles.title, { color: palette.primary }]}>
            {season.title}
          </Text>
        </View>

        <WeekStrip
          days={season.days}
          todayIso={todayIso}
          selectedDayId={selectedDay.id}
          completedDayIds={completedSet}
          palette={palette}
          onSelectDay={handleSelectDay}
          onLockedTap={handleLockedTap}
        />

        {notice && (
          <View
            style={[styles.notice, { backgroundColor: palette.accentSoft }]}
          >
            <Text style={[styles.noticeText, { color: palette.text }]}>
              {notice}
            </Text>
          </View>
        )}

        <View style={styles.wreathWrap}>
          <ProgressVisual
            completedOrnaments={wreathStats.completedOrnaments}
            completedCandles={wreathStats.completedCandles}
            palette={palette}
          />
        </View>

        <DayChallengeCard
          day={selectedDay}
          isToday={selectedDay.dateIso === todayIso}
          isCompleted={completedSet.has(selectedDay.id)}
          palette={palette}
          onToggleComplete={() => void toggleDayCompleted(selectedDay.id)}
          onOpenReflection={() =>
            router.push({
              pathname: '/reflection/[dayId]',
              params: { dayId: selectedDay.id },
            })
          }
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },
  loadingWrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    paddingHorizontal: 18,
    paddingTop: 12,
    paddingBottom: 32,
    gap: 18,
  },
  header: {
    gap: 2,
  },
  subtitle: {
    fontSize: 12,
    fontWeight: '500',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
  },
  notice: {
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  noticeText: {
    fontSize: 13,
    lineHeight: 19,
  },
  wreathWrap: {
    paddingVertical: 4,
    alignItems: 'center',
  },
});
