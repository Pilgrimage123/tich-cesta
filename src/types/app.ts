export type DayCategory =
  | 'modlitba'
  | 'služba'
  | 'vztahy'
  | 'ticho'
  | 'písmo'
  | 'neděle';

export interface ResourceLink {
  label: string;
  url: string;
}

export interface DayEntry {
  id: string;
  dayNumber: number;
  weekdayIndex: number; // 0 = Po, 1 = Út, ..., 6 = Ne
  dateIso: string;      // YYYY-MM-DD
  weekdayLabel: string; // "Po" | "Út" | "St" | "Čt" | "Pá" | "So" | "Ne"
  title: string;
  category: DayCategory;
  challengeText: string;
  isMajorDay: boolean;  // true for Sunday / major liturgical day (lights candle)
  candleIndex?: number; // 0..3
  ornamentIndex?: number; // 0..23
  links?: ResourceLink[];
  audioUrl?: string;
  audioDurationSec?: number;
  reflectionTitle: string;
  reflectionText: string;
}

export interface SeasonData {
  id: string;
  title: string;
  subtitle: string;
  days: DayEntry[];
}

export type ThemePreference = 'system' | 'light' | 'dark';

export interface ReminderSettings {
  morningEnabled: boolean;
  morningTime: string; // "HH:mm"
  eveningEnabled: boolean;
  eveningTime: string; // "HH:mm"
}

export interface AppSettings {
  theme: ThemePreference;
  reminders: ReminderSettings;
}

export interface UserProgress {
  completedDayIds: string[];
  savedBibleVerseKeys?: string[];
  lastUpdatedAt: string;
}

export interface IStorageService {
  getProgress(): Promise<UserProgress>;
  saveProgress(progress: UserProgress): Promise<void>;
  toggleDayCompleted(dayId: string): Promise<UserProgress>;
  toggleSavedBibleVerse(verseKey: string): Promise<UserProgress>;
  resetProgress(): Promise<UserProgress>;
  getSettings(): Promise<AppSettings>;
  saveSettings(settings: AppSettings): Promise<AppSettings>;
}
