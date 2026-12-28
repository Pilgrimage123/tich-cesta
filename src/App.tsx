import { useEffect, useMemo, useState } from 'react';
import {
  BookOpenText,
  Flame,
  Headphones,
  Moon,
  Settings as SettingsIcon,
  Sun,
} from 'lucide-react';
import { buildSampleSeason } from './data/seasonData';
import {
  DEFAULT_SETTINGS,
  storageService,
} from './services/storageService';
import {
  cancelTodaysEveningNotification,
  rescheduleTodaysEveningIfEligible,
  syncScheduledNotifications,
  type StoredNotificationRecord,
} from './services/notificationService';
import {
  clearAudioCache,
  downloadSeasonAudio,
  getOfflineAudioSummary,
  type OfflineAudioSummary,
} from './services/offlineAudioService';
import type { AppSettings, DayEntry, UserProgress } from './types/app';
import {
  computeWreathProgress,
  formatShortCzechDate,
  toIsoDate,
} from './utils/dateUtils';
import { getNotificationId } from './utils/notificationPlanner';
import { WeekStrip } from './components/WeekStrip';
import { ProgressVisual } from './components/ProgressVisual';
import { DayChallengeCard } from './components/DayChallengeCard';
import { ReflectionView } from './components/ReflectionView';
import { SettingsView } from './components/SettingsView';
import { BibleReaderView } from './components/BibleReaderView';

type ActiveRoute =
  | { name: 'home' }
  | { name: 'bible' }
  | { name: 'settings' }
  | { name: 'reflection'; dayId: string };

function triggerGentleHaptic() {
  if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
    navigator.vibrate(14);
  }
}

export default function App() {
  const season = useMemo(() => buildSampleSeason(new Date()), []);
  const todayIso = useMemo(() => toIsoDate(new Date()), []);

  const todayEntry = useMemo(
    () => season.days.find((d) => d.dateIso === todayIso) ?? season.days[0],
    [season.days, todayIso],
  );

  const [selectedDayId, setSelectedDayId] = useState<string>(todayEntry.id);
  const [route, setRoute] = useState<ActiveRoute>({ name: 'home' });
  const [progress, setProgress] = useState<UserProgress>({
    completedDayIds: [],
    lastUpdatedAt: '',
  });
  const [settings, setSettings] = useState<AppSettings>(DEFAULT_SETTINGS);
  const [loaded, setLoaded] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [isDarkResolved, setIsDarkResolved] = useState(false);

  const [scheduledRecords, setScheduledRecords] = useState<
    StoredNotificationRecord[]
  >([]);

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

  // Načtení uloženého stavu, synchronizace plánovače notifikací a stavu offline cache
  useEffect(() => {
    let active = true;
    Promise.all([
      storageService.getProgress(),
      storageService.getSettings(),
      getOfflineAudioSummary(season.days),
    ]).then(([savedProgress, savedSettings, audioSummary]) => {
      if (!active) return;
      setProgress(savedProgress);
      setSettings(savedSettings);
      setOfflineAudio(audioSummary);
      const records = syncScheduledNotifications({
        days: season.days,
        reminders: savedSettings.reminders,
        completedDayIds: savedProgress.completedDayIds,
        todayIso,
      });
      setScheduledRecords(records);
      setLoaded(true);
    });
    return () => {
      active = false;
    };
  }, [season.days, todayIso]);

  // Synchronizace světlého / tmavého / systémového režimu
  useEffect(() => {
    const root = document.documentElement;
    const apply = (prefersDark: boolean) => {
      const shouldBeDark =
        settings.theme === 'dark' ||
        (settings.theme === 'system' && prefersDark);
      root.classList.toggle('dark', shouldBeDark);
      setIsDarkResolved(shouldBeDark);
    };

    const media = window.matchMedia('(prefers-color-scheme: dark)');
    apply(media.matches);

    const listener = (e: MediaQueryListEvent) => apply(e.matches);
    media.addEventListener('change', listener);
    return () => media.removeEventListener('change', listener);
  }, [settings.theme]);

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(null), 3200);
    return () => window.clearTimeout(timer);
  }, [notice]);

  const completedSet = useMemo(
    () => new Set(progress.completedDayIds),
    [progress.completedDayIds],
  );

  const selectedDay =
    season.days.find((d) => d.id === selectedDayId) ?? season.days[0];

  const reflectionDay =
    route.name === 'reflection'
      ? season.days.find((d) => d.id === route.dayId) ?? selectedDay
      : selectedDay;

  const wreathStats = useMemo(
    () => computeWreathProgress(season.days, progress.completedDayIds),
    [season.days, progress.completedDayIds],
  );

  const isTodayCompleted = completedSet.has(todayEntry.id);
  const isTodayEveningScheduled = scheduledRecords.some(
    (r) => r.identifier === getNotificationId('evening', todayIso),
  );

  const handleToggleDay = async (dayId: string) => {
    triggerGentleHaptic();
    const next = await storageService.toggleDayCompleted(dayId);
    setProgress(next);

    // Klíčové pravidlo Fáze 2: podmíněné zrušení / přeplánování dnešní večerní připomínky
    if (dayId === todayEntry.id) {
      const nowCompleted = next.completedDayIds.includes(dayId);
      if (nowCompleted) {
        setScheduledRecords(cancelTodaysEveningNotification(todayIso));
      } else {
        setScheduledRecords(
          rescheduleTodaysEveningIfEligible({
            todayDay: todayEntry,
            todayIso,
            reminders: settings.reminders,
          }),
        );
      }
    }
  };

  const handleToggleSaveBibleVerse = async (verseKey: string) => {
    triggerGentleHaptic();
    const next = await storageService.toggleSavedBibleVerse(verseKey);
    setProgress(next);
  };

  const handleUpdateSettings = async (next: AppSettings) => {
    setSettings(next);
    await storageService.saveSettings(next);
    setScheduledRecords(
      syncScheduledNotifications({
        days: season.days,
        reminders: next.reminders,
        completedDayIds: progress.completedDayIds,
        todayIso,
      }),
    );
  };

  const handleResetProgress = async () => {
    triggerGentleHaptic();
    const empty = await storageService.resetProgress();
    setProgress(empty);
    setScheduledRecords(
      syncScheduledNotifications({
        days: season.days,
        reminders: settings.reminders,
        completedDayIds: [],
        todayIso,
      }),
    );
    setNotice('Lokální progres byl vynulován.');
  };

  const handleDownloadAllAudio = async () => {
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
      setNotice('Audio nahrávky byly staženy pro offline poslech.');
    } catch {
      setOfflineError(
        'Vzdálený server neumožnil stažení audia do prohlížeče (CORS nebo síť). V mobilní Expo aplikaci funguje přímé stažení přes expo-file-system.',
      );
    } finally {
      setIsDownloadingAudio(false);
    }
  };

  const handleClearAudioCache = async () => {
    setOfflineError(null);
    await clearAudioCache();
    setOfflineAudio(await getOfflineAudioSummary(season.days));
    setDownloadProgress(0);
    setDownloadLabel('');
    setNotice('Stažené audio nahrávky byly smazány.');
  };

  const handleLockedTap = (day: DayEntry) => {
    triggerGentleHaptic();
    setNotice(
      `Den ${day.weekdayLabel} ${formatShortCzechDate(day.dateIso)} se odemkne až ráno v daný den.`,
    );
  };

  const handleOpenFirstAvailableAudio = () => {
    const unlockedWithAudio =
      season.days.find(
        (d) => d.audioUrl && d.dateIso <= todayIso && d.id === selectedDay.id,
      ) ??
      season.days.find((d) => d.audioUrl && d.dateIso <= todayIso) ??
      selectedDay;
    setRoute({ name: 'reflection', dayId: unlockedWithAudio.id });
  };

  if (!loaded) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[var(--color-bg)]">
        <p className="font-serif text-lg text-[var(--color-text-muted)]">
          Načítání…
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--color-bg)] text-[var(--color-text)] transition-colors duration-200">
      <header className="border-b border-[var(--color-border)] bg-[var(--color-bg)]">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => setRoute({ name: 'home' })}
            className="whitespace-nowrap shrink-0 font-serif text-xl font-semibold tracking-tight text-[var(--color-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
          >
            Tichá cesta
          </button>

          <nav
            aria-label="Hlavní navigace"
            className="hidden items-center gap-7 text-sm font-medium sm:flex"
          >
            <button
              type="button"
              onClick={() => setRoute({ name: 'home' })}
              className={[
                'whitespace-nowrap shrink-0 pb-0.5 transition-colors',
                route.name === 'home'
                  ? 'border-b-2 border-[var(--color-accent)] text-[var(--color-primary)]'
                  : 'text-[var(--color-text-muted)] hover:text-[var(--color-text)]',
              ].join(' ')}
            >
              Dnes
            </button>
            <button
              type="button"
              onClick={handleOpenFirstAvailableAudio}
              className={[
                'whitespace-nowrap shrink-0 pb-0.5 transition-colors',
                route.name === 'reflection'
                  ? 'border-b-2 border-[var(--color-accent)] text-[var(--color-primary)]'
                  : 'text-[var(--color-text-muted)] hover:text-[var(--color-text)]',
              ].join(' ')}
            >
              Zamyšlení
            </button>
            <button
              type="button"
              onClick={() => setRoute({ name: 'bible' })}
              className={[
                'whitespace-nowrap shrink-0 pb-0.5 transition-colors',
                route.name === 'bible'
                  ? 'border-b-2 border-[var(--color-accent)] text-[var(--color-primary)]'
                  : 'text-[var(--color-text-muted)] hover:text-[var(--color-text)]',
              ].join(' ')}
            >
              Písmo
            </button>
            <button
              type="button"
              onClick={() => setRoute({ name: 'settings' })}
              className={[
                'whitespace-nowrap shrink-0 pb-0.5 transition-colors',
                route.name === 'settings'
                  ? 'border-b-2 border-[var(--color-accent)] text-[var(--color-primary)]'
                  : 'text-[var(--color-text-muted)] hover:text-[var(--color-text)]',
              ].join(' ')}
            >
              Nastavení
            </button>
          </nav>

          <button
            type="button"
            onClick={() =>
              handleUpdateSettings({
                ...settings,
                theme: isDarkResolved ? 'light' : 'dark',
              })
            }
            aria-label={
              isDarkResolved
                ? 'Přepnout na světlý režim'
                : 'Přepnout na tmavý režim'
            }
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--color-border)] text-[var(--color-text-muted)] transition-colors hover:bg-[var(--color-surface-muted)] hover:text-[var(--color-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
          >
            {isDarkResolved ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 pb-24 pt-6 sm:px-6 sm:pb-12 sm:pt-9 lg:px-8">
        {route.name === 'home' && (
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="order-1 space-y-6 lg:col-span-7">
              <div>
                <p className="text-xs font-medium text-[var(--color-text-muted)]">
                  {season.subtitle}
                </p>
                <h1 className="mt-1 font-serif text-3xl font-semibold tracking-tight text-[var(--color-primary)] sm:text-[34px] [text-wrap:balance]">
                  Dnešní krok v klidu
                </h1>
              </div>

              <WeekStrip
                days={season.days}
                todayIso={todayIso}
                selectedDayId={selectedDay.id}
                completedDayIds={completedSet}
                onSelectDay={(day) => {
                  triggerGentleHaptic();
                  setSelectedDayId(day.id);
                  setNotice(null);
                }}
                onLockedTap={handleLockedTap}
              />

              {notice && (
                <p
                  role="status"
                  aria-live="polite"
                  className="rounded-2xl bg-[var(--color-accent-soft)] px-4 py-3 text-sm text-[var(--color-text)]"
                >
                  {notice}
                </p>
              )}

              <div className="py-1 lg:hidden">
                <ProgressVisual
                  completedOrnaments={wreathStats.completedOrnaments}
                  completedCandles={wreathStats.completedCandles}
                  totalLitCount={wreathStats.completedOrnaments.length}
                  totalCandleCount={wreathStats.completedCandles.length}
                />
              </div>

              <DayChallengeCard
                day={selectedDay}
                isToday={selectedDay.dateIso === todayIso}
                isCompleted={completedSet.has(selectedDay.id)}
                onToggleComplete={() => handleToggleDay(selectedDay.id)}
                onOpenReflection={() =>
                  setRoute({ name: 'reflection', dayId: selectedDay.id })
                }
                onOpenBible={() => setRoute({ name: 'bible' })}
              />
            </div>

            <aside className="order-2 hidden lg:col-span-5 lg:flex lg:flex-col lg:items-center lg:pt-8">
              <div className="flex w-full flex-col items-center rounded-3xl border border-[var(--color-border)] bg-[var(--color-surface)] px-6 py-10">
                <ProgressVisual
                  completedOrnaments={wreathStats.completedOrnaments}
                  completedCandles={wreathStats.completedCandles}
                  totalLitCount={wreathStats.completedOrnaments.length}
                  totalCandleCount={wreathStats.completedCandles.length}
                />
                <p className="mt-5 max-w-[260px] text-center text-sm leading-relaxed text-[var(--color-text-muted)]">
                  Každý splněný všední den rozsvítí jednu ozdobu, neděle zapálí
                  svíčku.
                </p>
              </div>
            </aside>
          </div>
        )}

        {route.name === 'bible' && (
          <BibleReaderView
            savedVerseKeys={progress.savedBibleVerseKeys ?? []}
            onToggleSaveVerse={handleToggleSaveBibleVerse}
          />
        )}

        {route.name === 'reflection' && (
          <ReflectionView
            day={reflectionDay}
            isCompleted={completedSet.has(reflectionDay.id)}
            onBack={() => setRoute({ name: 'home' })}
            onToggleComplete={() => handleToggleDay(reflectionDay.id)}
          />
        )}

        {route.name === 'settings' && (
          <>
            {notice && (
              <p
                role="status"
                aria-live="polite"
                className="mx-auto mb-4 max-w-2xl rounded-2xl bg-[var(--color-accent-soft)] px-4 py-3 text-sm text-[var(--color-text)]"
              >
                {notice}
              </p>
            )}
            <SettingsView
              settings={settings}
              completedCount={progress.completedDayIds.length}
              isTodayCompleted={isTodayCompleted}
              isTodayEveningScheduled={isTodayEveningScheduled}
              offlineAudio={offlineAudio}
              isDownloadingAudio={isDownloadingAudio}
              downloadProgress={downloadProgress}
              downloadLabel={downloadLabel}
              offlineError={offlineError}
              onUpdateSettings={handleUpdateSettings}
              onResetProgress={handleResetProgress}
              onDownloadAllAudio={handleDownloadAllAudio}
              onClearAudioCache={handleClearAudioCache}
            />
          </>
        )}
      </main>

      <nav
        aria-label="Spodní navigace"
        className="fixed bottom-0 left-0 right-0 z-40 border-t border-[var(--color-border)] bg-[var(--color-surface)]/95 backdrop-blur-md sm:hidden"
      >
        <div className="grid h-16 grid-cols-4 items-center">
          <button
            type="button"
            onClick={() => setRoute({ name: 'home' })}
            className={[
              'flex h-full flex-col items-center justify-center gap-1 transition-colors',
              route.name === 'home'
                ? 'text-[var(--color-primary)]'
                : 'text-[var(--color-text-muted)]',
            ].join(' ')}
          >
            <Flame
              className={[
                'h-5 w-5',
                route.name === 'home' ? 'text-[var(--color-accent)]' : '',
              ].join(' ')}
              aria-hidden="true"
            />
            <span className="text-[11px] font-medium">Dnes</span>
          </button>

          <button
            type="button"
            onClick={handleOpenFirstAvailableAudio}
            className={[
              'flex h-full flex-col items-center justify-center gap-1 transition-colors',
              route.name === 'reflection'
                ? 'text-[var(--color-primary)]'
                : 'text-[var(--color-text-muted)]',
            ].join(' ')}
          >
            <Headphones
              className={[
                'h-5 w-5',
                route.name === 'reflection' ? 'text-[var(--color-accent)]' : '',
              ].join(' ')}
              aria-hidden="true"
            />
            <span className="text-[11px] font-medium">Zamyšlení</span>
          </button>

          <button
            type="button"
            onClick={() => setRoute({ name: 'bible' })}
            className={[
              'flex h-full flex-col items-center justify-center gap-1 transition-colors',
              route.name === 'bible'
                ? 'text-[var(--color-primary)]'
                : 'text-[var(--color-text-muted)]',
            ].join(' ')}
          >
            <BookOpenText
              className={[
                'h-5 w-5',
                route.name === 'bible' ? 'text-[var(--color-accent)]' : '',
              ].join(' ')}
              aria-hidden="true"
            />
            <span className="text-[11px] font-medium">Písmo</span>
          </button>

          <button
            type="button"
            onClick={() => setRoute({ name: 'settings' })}
            className={[
              'flex h-full flex-col items-center justify-center gap-1 transition-colors',
              route.name === 'settings'
                ? 'text-[var(--color-primary)]'
                : 'text-[var(--color-text-muted)]',
            ].join(' ')}
          >
            <SettingsIcon
              className={[
                'h-5 w-5',
                route.name === 'settings' ? 'text-[var(--color-accent)]' : '',
              ].join(' ')}
              aria-hidden="true"
            />
            <span className="text-[11px] font-medium">Nastavení</span>
          </button>
        </div>
      </nav>
    </div>
  );
}
