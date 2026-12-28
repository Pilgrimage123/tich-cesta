import type {
  AppSettings,
  IStorageService,
  UserProgress,
} from '../types/app';

const PROGRESS_KEY = 'ticha_cesta:progress:v1';
const SETTINGS_KEY = 'ticha_cesta:settings:v1';

export const DEFAULT_SETTINGS: AppSettings = {
  theme: 'system',
  reminders: {
    morningEnabled: true,
    morningTime: '07:30',
    eveningEnabled: false,
    eveningTime: '20:30',
  },
};

export function createEmptyProgress(): UserProgress {
  return {
    completedDayIds: [],
    savedBibleVerseKeys: [],
    lastUpdatedAt: new Date().toISOString(),
  };
}

/**
 * Webová implementace rozhraní IStorageService nad localStorage.
 * V mobilní Expo aplikaci (expo-app/src/services/storageService.ts)
 * je stejné rozhraní implementováno přes @react-native-async-storage/async-storage.
 */
class WebLocalStorageService implements IStorageService {
  async getProgress(): Promise<UserProgress> {
    try {
      const raw = window.localStorage.getItem(PROGRESS_KEY);
      if (!raw) return createEmptyProgress();
      const parsed = JSON.parse(raw) as Partial<UserProgress>;
      if (!Array.isArray(parsed.completedDayIds)) {
        return createEmptyProgress();
      }
      return {
        completedDayIds: parsed.completedDayIds.filter(
          (id): id is string => typeof id === 'string',
        ),
        savedBibleVerseKeys: Array.isArray(parsed.savedBibleVerseKeys)
          ? parsed.savedBibleVerseKeys.filter(
              (key): key is string => typeof key === 'string',
            )
          : [],
        lastUpdatedAt:
          typeof parsed.lastUpdatedAt === 'string'
            ? parsed.lastUpdatedAt
            : new Date().toISOString(),
      };
    } catch {
      return createEmptyProgress();
    }
  }

  async saveProgress(progress: UserProgress): Promise<void> {
    try {
      window.localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
    } catch {
      // Ignorovat chyby kvóty v anonymním režimu prohlížeče
    }
  }

  async toggleDayCompleted(dayId: string): Promise<UserProgress> {
    const current = await this.getProgress();
    const set = new Set(current.completedDayIds);
    if (set.has(dayId)) {
      set.delete(dayId);
    } else {
      set.add(dayId);
    }
    const next: UserProgress = {
      completedDayIds: Array.from(set),
      savedBibleVerseKeys: current.savedBibleVerseKeys ?? [],
      lastUpdatedAt: new Date().toISOString(),
    };
    await this.saveProgress(next);
    return next;
  }

  async toggleSavedBibleVerse(verseKey: string): Promise<UserProgress> {
    const current = await this.getProgress();
    const set = new Set(current.savedBibleVerseKeys ?? []);
    if (set.has(verseKey)) {
      set.delete(verseKey);
    } else {
      set.add(verseKey);
    }
    const next: UserProgress = {
      completedDayIds: current.completedDayIds,
      savedBibleVerseKeys: Array.from(set),
      lastUpdatedAt: new Date().toISOString(),
    };
    await this.saveProgress(next);
    return next;
  }

  async resetProgress(): Promise<UserProgress> {
    const empty = createEmptyProgress();
    await this.saveProgress(empty);
    return empty;
  }

  async getSettings(): Promise<AppSettings> {
    try {
      const raw = window.localStorage.getItem(SETTINGS_KEY);
      if (!raw) return DEFAULT_SETTINGS;
      const parsed = JSON.parse(raw) as Partial<AppSettings>;
      const theme =
        parsed.theme === 'light' ||
        parsed.theme === 'dark' ||
        parsed.theme === 'system'
          ? parsed.theme
          : DEFAULT_SETTINGS.theme;

      return {
        theme,
        reminders: {
          morningEnabled:
            typeof parsed.reminders?.morningEnabled === 'boolean'
              ? parsed.reminders.morningEnabled
              : DEFAULT_SETTINGS.reminders.morningEnabled,
          morningTime:
            typeof parsed.reminders?.morningTime === 'string'
              ? parsed.reminders.morningTime
              : DEFAULT_SETTINGS.reminders.morningTime,
          eveningEnabled:
            typeof parsed.reminders?.eveningEnabled === 'boolean'
              ? parsed.reminders.eveningEnabled
              : DEFAULT_SETTINGS.reminders.eveningEnabled,
          eveningTime:
            typeof parsed.reminders?.eveningTime === 'string'
              ? parsed.reminders.eveningTime
              : DEFAULT_SETTINGS.reminders.eveningTime,
        },
      };
    } catch {
      return DEFAULT_SETTINGS;
    }
  }

  async saveSettings(settings: AppSettings): Promise<AppSettings> {
    try {
      window.localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    } catch {
      // Ignorovat chyby úložiště
    }
    return settings;
  }
}

export const storageService: IStorageService = new WebLocalStorageService();
