import AsyncStorage from '@react-native-async-storage/async-storage';

export type ThemePreference = 'system' | 'light' | 'dark';

export interface ReminderSettings {
  morningEnabled: boolean;
  morningTime: string;
  eveningEnabled: boolean;
  eveningTime: string;
}

export interface AppSettings {
  theme: ThemePreference;
  reminders: ReminderSettings;
}

export interface UserProgress {
  completedDayIds: string[];
  lastUpdatedAt: string;
}

export interface IStorageService {
  getProgress(): Promise<UserProgress>;
  saveProgress(progress: UserProgress): Promise<void>;
  toggleDayCompleted(dayId: string): Promise<UserProgress>;
  resetProgress(): Promise<UserProgress>;
  getSettings(): Promise<AppSettings>;
  saveSettings(settings: AppSettings): Promise<AppSettings>;
}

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
    lastUpdatedAt: new Date().toISOString(),
  };
}

/**
 * Implementace rozhraní IStorageService nad AsyncStorage.
 * Ve Fázi 2 lze pod stejným rozhraním přidat cloudovou synchronizaci.
 */
class AsyncStorageService implements IStorageService {
  async getProgress(): Promise<UserProgress> {
    try {
      const raw = await AsyncStorage.getItem(PROGRESS_KEY);
      if (!raw) return createEmptyProgress();
      const parsed = JSON.parse(raw) as Partial<UserProgress>;
      if (!Array.isArray(parsed.completedDayIds)) {
        return createEmptyProgress();
      }
      return {
        completedDayIds: parsed.completedDayIds.filter(
          (id): id is string => typeof id === 'string',
        ),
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
    await AsyncStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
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
      const raw = await AsyncStorage.getItem(SETTINGS_KEY);
      if (!raw) return DEFAULT_SETTINGS;
      const parsed = JSON.parse(raw) as Partial<AppSettings>;
      const theme: ThemePreference =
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
    await AsyncStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    return settings;
  }
}

export const storageService: IStorageService = new AsyncStorageService();
