import React from 'react';
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useAppState } from '../../src/context/AppStateContext';
import type { ThemePreference } from '../../src/services/storageService';
import { stepTimeString } from '../../src/utils/dateUtils';
import { formatBytesCompact } from '../../src/utils/notificationPlanner';

const THEME_OPTIONS: {
  value: ThemePreference;
  label: string;
}[] = [
  { value: 'system', label: 'Systém' },
  { value: 'light', label: 'Světlý' },
  { value: 'dark', label: 'Tmavý' },
];

export default function SettingsScreen() {
  const {
    season,
    todayIso,
    settings,
    progress,
    palette,
    notificationPermission,
    offlineAudio,
    isDownloadingAudio,
    downloadProgress,
    downloadLabel,
    offlineError,
    updateSettings,
    resetProgress,
    enableNotifications,
    downloadAllSeasonAudio,
    clearAllOfflineAudio,
  } = useAppState();

  const todayEntry = season.days.find((d) => d.dateIso === todayIso);
  const isTodayCompleted = todayEntry
    ? progress.completedDayIds.includes(todayEntry.id)
    : false;

  const handleSetTheme = (theme: ThemePreference) => {
    void updateSettings({ ...settings, theme });
  };

  const handleReminderChange = (
    key: 'morningEnabled' | 'eveningEnabled' | 'morningTime' | 'eveningTime',
    value: boolean | string,
  ) => {
    void updateSettings({
      ...settings,
      reminders: { ...settings.reminders, [key]: value },
    });
  };

  const confirmClearAudio = () => {
    Alert.alert(
      'Smazat stažené nahrávky?',
      'Audio soubory budou odstraněny z telefonu. Zamyšlení půjde dál přehrávat online přes internet.',
      [
        { text: 'Zrušit', style: 'cancel' },
        {
          text: 'Smazat',
          style: 'destructive',
          onPress: () => void clearAllOfflineAudio(),
        },
      ],
    );
  };

  const confirmReset = () => {
    Alert.alert(
      'Resetovat lokální progres?',
      'Všechny splněné výzvy a rozsvícené ozdoby či svíčky budou vráceny do výchozího stavu. Nastavení vzhledu zůstane zachováno.',
      [
        { text: 'Zrušit', style: 'cancel' },
        {
          text: 'Resetovat',
          style: 'destructive',
          onPress: () => void resetProgress(),
        },
      ],
    );
  };

  const allAudioCached =
    offlineAudio.totalAudioDays > 0 &&
    offlineAudio.cachedCount >= offlineAudio.totalAudioDays;
  const percent = Math.round(Math.min(1, Math.max(0, downloadProgress)) * 100);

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
          <Text style={[styles.title, { color: palette.primary }]}>
            Nastavení
          </Text>
          <Text style={[styles.subtitle, { color: palette.textMuted }]}>
            Vzhled, připomínky, offline audio a správa lokálního pokroku.
          </Text>
        </View>

        {/* Vzhled */}
        <View
          style={[
            styles.card,
            { backgroundColor: palette.surface, borderColor: palette.border },
          ]}
        >
          <Text style={[styles.sectionTitle, { color: palette.primary }]}>
            Vzhled
          </Text>
          <View
            style={[
              styles.segmented,
              { backgroundColor: palette.surfaceMuted },
            ]}
          >
            {THEME_OPTIONS.map((opt) => {
              const active = settings.theme === opt.value;
              return (
                <Pressable
                  key={opt.value}
                  onPress={() => handleSetTheme(opt.value)}
                  style={[
                    styles.segBtn,
                    active && { backgroundColor: palette.surface },
                  ]}
                >
                  <Text
                    style={[
                      styles.segText,
                      { color: active ? palette.primary : palette.textMuted },
                    ]}
                  >
                    {opt.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        {/* Připomínky */}
        <View
          style={[
            styles.card,
            { backgroundColor: palette.surface, borderColor: palette.border },
          ]}
        >
          <Text style={[styles.sectionTitle, { color: palette.primary }]}>
            Připomínky
          </Text>
          <Text style={[styles.note, { color: palette.textMuted }]}>
            Splněním dnešní výzvy se dnešní večerní připomínka automaticky zruší.
            Následující dny zůstanou naplánované.
          </Text>

          {notificationPermission !== 'granted' && (
            <Pressable
              onPress={() => void enableNotifications()}
              style={[
                styles.permissionBtn,
                { backgroundColor: palette.accentSoft, borderColor: palette.accent },
              ]}
            >
              <Ionicons
                name="notifications-outline"
                size={16}
                color={palette.accent}
              />
              <Text style={[styles.permissionText, { color: palette.text }]}>
                {notificationPermission === 'denied'
                  ? 'Oprávnění k oznámením je zakázáno — klepni pro obnovení'
                  : 'Povolit lokální oznámení'}
              </Text>
            </Pressable>
          )}

          <View style={styles.reminderBlock}>
            <View style={styles.switchRow}>
              <View style={styles.switchText}>
                <Text style={[styles.rowTitle, { color: palette.text }]}>
                  Ranní připomínka
                </Text>
                <Text style={[styles.rowSub, { color: palette.textMuted }]}>
                  Oznámení s textem dnešní výzvy
                </Text>
              </View>
              <Switch
                value={settings.reminders.morningEnabled}
                onValueChange={(v) => handleReminderChange('morningEnabled', v)}
                trackColor={{
                  false: palette.surfaceMuted,
                  true: palette.accent,
                }}
              />
            </View>
            {settings.reminders.morningEnabled && (
              <View style={styles.timeRow}>
                <Text style={[styles.rowSub, { color: palette.textMuted }]}>
                  Čas připomínky
                </Text>
                <View style={styles.stepper}>
                  <Pressable
                    onPress={() =>
                      handleReminderChange(
                        'morningTime',
                        stepTimeString(settings.reminders.morningTime, -15),
                      )
                    }
                    style={[styles.stepBtn, { borderColor: palette.border }]}
                  >
                    <Ionicons name="remove" size={18} color={palette.text} />
                  </Pressable>
                  <Text style={[styles.timeVal, { color: palette.primary }]}>
                    {settings.reminders.morningTime}
                  </Text>
                  <Pressable
                    onPress={() =>
                      handleReminderChange(
                        'morningTime',
                        stepTimeString(settings.reminders.morningTime, 15),
                      )
                    }
                    style={[styles.stepBtn, { borderColor: palette.border }]}
                  >
                    <Ionicons name="add" size={18} color={palette.text} />
                  </Pressable>
                </View>
              </View>
            )}
          </View>

          <View style={[styles.divider, { backgroundColor: palette.border }]} />

          <View style={styles.reminderBlock}>
            <View style={styles.switchRow}>
              <View style={styles.switchText}>
                <Text style={[styles.rowTitle, { color: palette.text }]}>
                  Večerní připomínka
                </Text>
                <Text style={[styles.rowSub, { color: palette.textMuted }]}>
                  {settings.reminders.eveningEnabled && isTodayCompleted
                    ? 'Pro dnešek zrušeno (výzva je splněná)'
                    : 'Tiché ohlédnutí před spaním'}
                </Text>
              </View>
              <Switch
                value={settings.reminders.eveningEnabled}
                onValueChange={(v) => handleReminderChange('eveningEnabled', v)}
                trackColor={{
                  false: palette.surfaceMuted,
                  true: palette.accent,
                }}
              />
            </View>
            {settings.reminders.eveningEnabled && (
              <View style={styles.timeRow}>
                <Text style={[styles.rowSub, { color: palette.textMuted }]}>
                  Čas připomínky
                </Text>
                <View style={styles.stepper}>
                  <Pressable
                    onPress={() =>
                      handleReminderChange(
                        'eveningTime',
                        stepTimeString(settings.reminders.eveningTime, -15),
                      )
                    }
                    style={[styles.stepBtn, { borderColor: palette.border }]}
                  >
                    <Ionicons name="remove" size={18} color={palette.text} />
                  </Pressable>
                  <Text style={[styles.timeVal, { color: palette.primary }]}>
                    {settings.reminders.eveningTime}
                  </Text>
                  <Pressable
                    onPress={() =>
                      handleReminderChange(
                        'eveningTime',
                        stepTimeString(settings.reminders.eveningTime, 15),
                      )
                    }
                    style={[styles.stepBtn, { borderColor: palette.border }]}
                  >
                    <Ionicons name="add" size={18} color={palette.text} />
                  </Pressable>
                </View>
              </View>
            )}
          </View>
        </View>

        {/* Offline audio */}
        <View
          style={[
            styles.card,
            { backgroundColor: palette.surface, borderColor: palette.border },
          ]}
        >
          <Text style={[styles.sectionTitle, { color: palette.primary }]}>
            Offline audio
          </Text>
          <Text style={[styles.note, { color: palette.textMuted }]}>
            Staženo {offlineAudio.cachedCount} / {offlineAudio.totalAudioDays}{' '}
            nahrávek · {formatBytesCompact(offlineAudio.totalBytes)}.
            Přehrávač vždy nejdříve použije lokální soubor.
          </Text>

          {isDownloadingAudio && (
            <View style={styles.progressWrap}>
              <View
                style={[
                  styles.progressTrack,
                  { backgroundColor: palette.surfaceMuted },
                ]}
              >
                <View
                  style={[
                    styles.progressFill,
                    {
                      backgroundColor: palette.accent,
                      width: `${percent}%`,
                    },
                  ]}
                />
              </View>
              <Text style={[styles.progressLabel, { color: palette.textMuted }]}>
                {downloadLabel} · {percent} %
              </Text>
            </View>
          )}

          {offlineError && (
            <Text style={[styles.errorText, { color: palette.danger }]}>
              {offlineError}
            </Text>
          )}

          <View style={styles.offlineActions}>
            <Pressable
              disabled={isDownloadingAudio || allAudioCached}
              onPress={() => void downloadAllSeasonAudio()}
              style={[
                styles.primaryActionBtn,
                {
                  backgroundColor: allAudioCached
                    ? palette.accentSoft
                    : palette.primary,
                  opacity: isDownloadingAudio ? 0.6 : 1,
                },
              ]}
            >
              <Ionicons
                name={
                  allAudioCached ? 'checkmark-circle-outline' : 'download-outline'
                }
                size={18}
                color={allAudioCached ? palette.accent : palette.onPrimary}
              />
              <Text
                style={[
                  styles.primaryActionText,
                  {
                    color: allAudioCached ? palette.text : palette.onPrimary,
                  },
                ]}
              >
                {isDownloadingAudio
                  ? 'Stahuji…'
                  : allAudioCached
                    ? 'Všechny nahrávky staženy'
                    : 'Stáhnout audio pro období'}
              </Text>
            </Pressable>

            {offlineAudio.cachedCount > 0 && !isDownloadingAudio && (
              <Pressable
                onPress={confirmClearAudio}
                style={[styles.secondaryDangerBtn, { borderColor: palette.border }]}
              >
                <Ionicons
                  name="trash-outline"
                  size={16}
                  color={palette.textMuted}
                />
                <Text
                  style={[
                    styles.secondaryDangerText,
                    { color: palette.textMuted },
                  ]}
                >
                  Smazat cache
                </Text>
              </Pressable>
            )}
          </View>
        </View>

        {/* Reset */}
        <View
          style={[
            styles.card,
            { backgroundColor: palette.surface, borderColor: palette.border },
          ]}
        >
          <Text style={[styles.sectionTitle, { color: palette.primary }]}>
            Lokální pokrok
          </Text>
          <Text style={[styles.note, { color: palette.textMuted }]}>
            Splněné dny uložené v telefonu: {progress.completedDayIds.length}.
          </Text>
          <Pressable
            onPress={confirmReset}
            style={[styles.resetBtn, { borderColor: palette.danger }]}
          >
            <Ionicons name="refresh-outline" size={16} color={palette.danger} />
            <Text style={[styles.resetText, { color: palette.danger }]}>
              Resetovat lokální progres
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 18,
    paddingTop: 12,
    paddingBottom: 36,
    gap: 16,
  },
  header: {
    gap: 4,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
  },
  subtitle: {
    fontSize: 14,
  },
  card: {
    borderRadius: 24,
    borderWidth: 1,
    padding: 20,
    gap: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
  },
  note: {
    fontSize: 13,
    lineHeight: 19,
  },
  permissionBtn: {
    minHeight: 42,
    borderRadius: 12,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingHorizontal: 12,
  },
  permissionText: {
    fontSize: 13,
    fontWeight: '500',
  },
  segmented: {
    flexDirection: 'row',
    borderRadius: 14,
    padding: 4,
    gap: 4,
  },
  segBtn: {
    flex: 1,
    minHeight: 42,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  segText: {
    fontSize: 14,
    fontWeight: '600',
  },
  reminderBlock: {
    gap: 12,
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  switchText: {
    flex: 1,
  },
  rowTitle: {
    fontSize: 15,
    fontWeight: '600',
  },
  rowSub: {
    fontSize: 12,
    marginTop: 2,
  },
  timeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stepBtn: {
    width: 38,
    height: 38,
    borderRadius: 10,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  timeVal: {
    minWidth: 54,
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '600',
    fontVariant: ['tabular-nums'],
  },
  divider: {
    height: StyleSheet.hairlineWidth,
  },
  progressWrap: {
    gap: 6,
  },
  progressTrack: {
    height: 8,
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
  },
  progressLabel: {
    fontSize: 12,
    fontVariant: ['tabular-nums'],
  },
  errorText: {
    fontSize: 12,
    lineHeight: 18,
  },
  offlineActions: {
    gap: 8,
    marginTop: 2,
  },
  primaryActionBtn: {
    minHeight: 48,
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingHorizontal: 16,
  },
  primaryActionText: {
    fontSize: 14,
    fontWeight: '600',
  },
  secondaryDangerBtn: {
    minHeight: 44,
    borderRadius: 14,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  secondaryDangerText: {
    fontSize: 13,
    fontWeight: '500',
  },
  resetBtn: {
    marginTop: 4,
    minHeight: 46,
    borderRadius: 14,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  resetText: {
    fontSize: 14,
    fontWeight: '600',
  },
});
