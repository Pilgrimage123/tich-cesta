import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { useColorScheme } from 'react-native';
import * as Haptics from 'expo-haptics';
import { buildSampleSeason, type SeasonData } from '../data/seasonData';
import {
  DEFAULT_SETTINGS,
  storageService,
  type AppSettings,
  type UserProgress,
} from '../services/storageService';
import {
  cancelTodaysEveningNotification,
  getNotificationPermissionState,
  requestNotificationPermission,
  rescheduleTodaysEveningIfEligible,
  syncScheduledNotifications,
  type PermissionState,
} from '../services/notificationService';
import {
  clearAudioCache,
  downloadSeasonAudio,
  getOfflineAudioSummary,
  type OfflineAudioSummary,
} from '../services/offlineAudioService';
import { DARK_PALETTE, LIGHT_PALETTE, type ColorPalette } from '../theme/colors';
import { toIsoDate } from '../utils/dateUtils';

interface AppStateContextValue {
  season: SeasonData;
  todayIso: string;
  progress: UserProgress;
  settings: AppSettings;
  palette: ColorPalette;
  isDark: boolean;
  isLoaded: boolean;
  notificationPermission: PermissionState;
  offlineAudio: OfflineAudioSummary;
  isDownloadingAudio: boolean;
  downloadProgress: number;
  downloadLabel: string;
  offlineError: string | null;
  toggleDayCompleted: (dayId: string) => Promise<void>;
  updateSettings: (next: AppSettings) => Promise<void>;
  resetProgress: () => Promise<void>;
  enableNotifications: () => Promise<PermissionState>;
  downloadAllSeasonAudio: () => Promise<void>;
  clearAllOfflineAudio: () => Promise<void>;
}

const AppStateContext = createContext<AppStateContextValue | null>(null);

export function AppStateProvider({ children }: { children: React.ReactNode }) {
  const systemScheme = useColorScheme();
  const season = useMemo(() => buildSampleSeason(new Date()), []);
  const todayIso = useMemo(() => toIsoDate(new Date()), []);

  const [progress, setProgress] = useState<UserProgress>({
    completedDayIds: [],
    lastUpdatedAt: '',
  });
  const [settings, setSettings] = useState<AppSettings>(DEFAULT_SETTINGS);
  const [isLoaded, setIsLoaded] = useState(false);

  const [notificationPermission, setNotificationPermission] =
    useState<PermissionState>('undetermined');

  const [offlineAudio, setOfflineAudio] = useState<OfflineAudioSummary>({
    cachedDayIds: [],
    cachedCount: 0,
    totalAudioDays: season.days.filter((d) => Boolean(d.audioUrl)).length,
    totalBytes: 0,
  });
  const [isDownloadingAudio, setIsDownloadingAudio] = useState(false);
  const [downloadProgress, setDownloadProgress] = useState(0);
  const [downloadLabel, setDownloadLabel] = useState('');
  const [offlineError, setOfflineError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    Promise.all([
      storageService.getProgress(),
      storageService.getSettings(),
      getNotificationPermissionState(),
      getOfflineAudioSummary(season.days),
    ]).then(([savedProgress, savedSettings, permState, audioSummary]) => {
      if (!active) return;
      setProgress(savedProgress);
      setSettings(savedSettings);
      setNotificationPermission(permState);
      setOfflineAudio(audioSummary);
      setIsLoaded(true);

      if (permState === 'granted') {
        void syncScheduledNotifications({
          days: season.days,
          reminders: savedSettings.reminders,
          completedDayIds: savedProgress.completedDayIds,
          todayIso,
        });
      }
    });
    return () => {
      active = false;
    };
  }, [season.days, todayIso]);

  const isDark =
    settings.theme === 'dark' ||
    (settings.theme === 'system' && systemScheme === 'dark');

  const palette = isDark ? DARK_PALETTE : LIGHT_PALETTE;

  const enableNotifications = useCallback(async () => {
    const nextPerm = await requestNotificationPermission();
    setNotificationPermission(nextPerm);
    if (nextPerm === 'granted') {
      await syncScheduledNotifications({
        days: season.days,
        reminders: settings.reminders,
        completedDayIds: progress.completedDayIds,
        todayIso,
      });
    }
    return nextPerm;
  }, [season.days, settings.reminders, progress.completedDayIds, todayIso]);

  const toggleDayCompleted = useCallback(
    async (dayId: string) => {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      const next = await storageService.toggleDayCompleted(dayId);
      setProgress(next);

      // Klíčové pravidlo pro dnešní večerní notifikaci:
      const targetDay = season.days.find((d) => d.id === dayId);
      if (targetDay && targetDay.dateIso === todayIso) {
        const nowCompleted = next.completedDayIds.includes(dayId);
        if (nowCompleted) {
          await cancelTodaysEveningNotification(todayIso);
        } else {
          await rescheduleTodaysEveningIfEligible({
            todayDay: targetDay,
            todayIso,
            reminders: settings.reminders,
          });
        }
      }
    },
    [season.days, settings.reminders, todayIso],
  );

  const updateSettings = useCallback(
    async (next: AppSettings) => {
      setSettings(next);
      await storageService.saveSettings(next);

      const turningOnReminder =
        (next.reminders.morningEnabled && !settings.reminders.morningEnabled) ||
        (next.reminders.eveningEnabled && !settings.reminders.eveningEnabled);

      let perm = notificationPermission;
      if (turningOnReminder && perm !== 'granted') {
        perm = await requestNotificationPermission();
        setNotificationPermission(perm);
      }

      if (perm === 'granted') {
        await syncScheduledNotifications({
          days: season.days,
          reminders: next.reminders,
          completedDayIds: progress.completedDayIds,
          todayIso,
        });
      }
    },
    [
      notificationPermission,
      progress.completedDayIds,
      season.days,
      settings.reminders,
      todayIso,
    ],
  );

  const resetProgress = useCallback(async () => {
    await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    const empty = await storageService.resetProgress();
    setProgress(empty);

    if (notificationPermission === 'granted') {
      await syncScheduledNotifications({
        days: season.days,
        reminders: settings.reminders,
        completedDayIds: [],
        todayIso,
      });
    }
  }, [notificationPermission, season.days, settings.reminders, todayIso]);

  const downloadAllSeasonAudio = useCallback(async () => {
    if (isDownloadingAudio) return;
    setOfflineError(null);
    setIsDownloadingAudio(true);
    setDownloadProgress(0);
    setDownloadLabel('Připravuji stahování…');
    try {
      const summary = await downloadSeasonAudio(
        season.days,
        (fraction, currentTitle) => {
          setDownloadProgress(fraction);
          setDownloadLabel(currentTitle);
        },
      );
      setOfflineAudio(summary);
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    } catch {
      setOfflineError(
        'Audio nahrávky se nepodařilo stáhnout. Zkontroluj připojení k internetu a zkus to znovu.',
      );
    } finally {
      setIsDownloadingAudio(false);
    }
  }, [isDownloadingAudio, season.days]);

  const clearAllOfflineAudio = useCallback(async () => {
    setOfflineError(null);
    await clearAudioCache();
    const summary = await getOfflineAudioSummary(season.days);
    setOfflineAudio(summary);
    setDownloadProgress(0);
    setDownloadLabel('');
  }, [season.days]);

  const value = useMemo(
    () => ({
      season,
      todayIso,
      progress,
      settings,
      palette,
      isDark,
      isLoaded,
      notificationPermission,
      offlineAudio,
      isDownloadingAudio,
      downloadProgress,
      downloadLabel,
      offlineError,
      toggleDayCompleted,
      updateSettings,
      resetProgress,
      enableNotifications,
      downloadAllSeasonAudio,
      clearAllOfflineAudio,
    }),
    [
      season,
      todayIso,
      progress,
      settings,
      palette,
      isDark,
      isLoaded,
      notificationPermission,
      offlineAudio,
      isDownloadingAudio,
      downloadProgress,
      downloadLabel,
      offlineError,
      toggleDayCompleted,
      updateSettings,
      resetProgress,
      enableNotifications,
      downloadAllSeasonAudio,
      clearAllOfflineAudio,
    ],
  );

  return (
    <AppStateContext.Provider value={value}>
      {children}
    </AppStateContext.Provider>
  );
}

export function useAppState(): AppStateContextValue {
  const ctx = useContext(AppStateContext);
  if (!ctx) {
    throw new Error('useAppState musí být použito uvnitř AppStateProvider');
  }
  return ctx;
}
