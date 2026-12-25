import { useState } from 'react';
import {
  CheckCircle2,
  Download,
  Minus,
  Monitor,
  Moon,
  Plus,
  RotateCcw,
  Sun,
  Trash2,
} from 'lucide-react';
import type { AppSettings, ThemePreference } from '../types/app';
import type { OfflineAudioSummary } from '../services/offlineAudioService';
import { stepTimeString } from '../utils/dateUtils';
import { formatBytesCompact } from '../utils/notificationPlanner';

interface SettingsViewProps {
  settings: AppSettings;
  completedCount: number;
  isTodayCompleted: boolean;
  isTodayEveningScheduled: boolean;
  offlineAudio: OfflineAudioSummary;
  isDownloadingAudio: boolean;
  downloadProgress: number;
  downloadLabel: string;
  offlineError: string | null;
  onUpdateSettings: (next: AppSettings) => void;
  onResetProgress: () => void;
  onDownloadAllAudio: () => void;
  onClearAudioCache: () => void;
}

const THEME_OPTIONS: {
  value: ThemePreference;
  label: string;
  icon: typeof Monitor;
}[] = [
  { value: 'system', label: 'Systém', icon: Monitor },
  { value: 'light', label: 'Světlý', icon: Sun },
  { value: 'dark', label: 'Tmavý', icon: Moon },
];

export function SettingsView({
  settings,
  completedCount,
  isTodayCompleted,
  isTodayEveningScheduled,
  offlineAudio,
  isDownloadingAudio,
  downloadProgress,
  downloadLabel,
  offlineError,
  onUpdateSettings,
  onResetProgress,
  onDownloadAllAudio,
  onClearAudioCache,
}: SettingsViewProps) {
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);
  const [confirmClearAudioOpen, setConfirmClearAudioOpen] = useState(false);

  const setTheme = (theme: ThemePreference) => {
    onUpdateSettings({ ...settings, theme });
  };

  const updateReminder = (
    key: 'morningEnabled' | 'eveningEnabled' | 'morningTime' | 'eveningTime',
    value: boolean | string,
  ) => {
    onUpdateSettings({
      ...settings,
      reminders: {
        ...settings.reminders,
        [key]: value,
      },
    });
  };

  const allAudioCached =
    offlineAudio.totalAudioDays > 0 &&
    offlineAudio.cachedCount >= offlineAudio.totalAudioDays;
  const percent = Math.round(Math.min(1, Math.max(0, downloadProgress)) * 100);

  return (
    <div className="mx-auto w-full max-w-2xl pb-12">
      <header>
        <h1 className="font-serif text-3xl font-semibold tracking-tight text-[var(--color-primary)]">
          Nastavení
        </h1>
        <p className="mt-1.5 text-sm text-[var(--color-text-muted)]">
          Vzhled aplikace, podmíněné připomínky, offline audio a správa lokálního pokroku.
        </p>
      </header>

      {/* Vzhled */}
      <section className="mt-8 rounded-3xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6">
        <h2 className="text-base font-semibold text-[var(--color-primary)]">
          Vzhled
        </h2>
        <p className="mt-1 text-sm text-[var(--color-text-muted)]">
          Vyber si světlý krémový režim, noční tmavě modrou, nebo se řiď systémem.
        </p>

        <div
          className="mt-4 grid grid-cols-3 gap-1.5 rounded-2xl bg-[var(--color-surface-muted)] p-1.5"
          role="radiogroup"
          aria-label="Režim vzhledu"
        >
          {THEME_OPTIONS.map((opt) => {
            const Icon = opt.icon;
            const active = settings.theme === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => setTheme(opt.value)}
                className={[
                  'flex min-h-[46px] items-center justify-center gap-2 rounded-xl px-2 text-sm font-medium transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]',
                  active
                    ? 'bg-[var(--color-surface)] text-[var(--color-primary)] shadow-sm'
                    : 'text-[var(--color-text-muted)] hover:text-[var(--color-text)]',
                ].join(' ')}
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="whitespace-nowrap">{opt.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Připomínky */}
      <section className="mt-5 rounded-3xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6">
        <h2 className="text-base font-semibold text-[var(--color-primary)]">
          Připomínky
        </h2>
        <p className="mt-1 text-sm text-[var(--color-text-muted)]">
          Splněním dnešní výzvy se dnešní večerní připomínka automaticky zruší.
          Následující dny zůstanou naplánované.
        </p>

        <div className="mt-5 divide-y divide-[var(--color-border)]">
          {/* Ranní */}
          <div className="py-4 first:pt-0">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-[15px] font-medium text-[var(--color-text)]">
                  Ranní připomínka
                </p>
                <p className="text-xs text-[var(--color-text-muted)]">
                  Oznámení s textem dnešní výzvy
                </p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={settings.reminders.morningEnabled}
                aria-label="Zapnout ranní připomínku"
                onClick={() =>
                  updateReminder(
                    'morningEnabled',
                    !settings.reminders.morningEnabled,
                  )
                }
                className={[
                  'relative inline-flex h-8 w-14 shrink-0 items-center rounded-full p-1 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]',
                  settings.reminders.morningEnabled
                    ? 'bg-[var(--color-accent)]'
                    : 'bg-[var(--color-surface-muted)]',
                ].join(' ')}
              >
                <span
                  className={[
                    'h-6 w-6 rounded-full bg-white shadow-sm transition-transform duration-200',
                    settings.reminders.morningEnabled
                      ? 'translate-x-6'
                      : 'translate-x-0',
                  ].join(' ')}
                />
              </button>
            </div>

            {settings.reminders.morningEnabled && (
              <div className="mt-3 flex items-center justify-between">
                <span className="text-sm text-[var(--color-text-muted)]">
                  Čas připomínky
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Posunout ranní připomínku o 15 minut dříve"
                    onClick={() =>
                      updateReminder(
                        'morningTime',
                        stepTimeString(settings.reminders.morningTime, -15),
                      )
                    }
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--color-border)] text-[var(--color-text)] transition-colors hover:bg-[var(--color-surface-muted)]"
                  >
                    <Minus className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <span className="min-w-[60px] text-center text-base font-semibold text-[var(--color-primary)] tabular-nums">
                    {settings.reminders.morningTime}
                  </span>
                  <button
                    type="button"
                    aria-label="Posunout ranní připomínku o 15 minut později"
                    onClick={() =>
                      updateReminder(
                        'morningTime',
                        stepTimeString(settings.reminders.morningTime, 15),
                      )
                    }
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--color-border)] text-[var(--color-text)] transition-colors hover:bg-[var(--color-surface-muted)]"
                  >
                    <Plus className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Večerní */}
          <div className="py-4 last:pb-0">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-[15px] font-medium text-[var(--color-text)]">
                  Večerní připomínka
                </p>
                <p className="text-xs text-[var(--color-text-muted)]">
                  {!settings.reminders.eveningEnabled
                    ? 'Tiché ohlédnutí a vděčnost před spaním'
                    : isTodayCompleted
                      ? 'Pro dnešek zrušeno (dnešní výzva je splněná)'
                      : isTodayEveningScheduled
                        ? `Naplánováno pro dnešek na ${settings.reminders.eveningTime}`
                        : 'Dnešní večerní čas už uplynul · zítra znovu'}
                </p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={settings.reminders.eveningEnabled}
                aria-label="Zapnout večerní připomínku"
                onClick={() =>
                  updateReminder(
                    'eveningEnabled',
                    !settings.reminders.eveningEnabled,
                  )
                }
                className={[
                  'relative inline-flex h-8 w-14 shrink-0 items-center rounded-full p-1 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]',
                  settings.reminders.eveningEnabled
                    ? 'bg-[var(--color-accent)]'
                    : 'bg-[var(--color-surface-muted)]',
                ].join(' ')}
              >
                <span
                  className={[
                    'h-6 w-6 rounded-full bg-white shadow-sm transition-transform duration-200',
                    settings.reminders.eveningEnabled
                      ? 'translate-x-6'
                      : 'translate-x-0',
                  ].join(' ')}
                />
              </button>
            </div>

            {settings.reminders.eveningEnabled && (
              <div className="mt-3 flex items-center justify-between">
                <span className="text-sm text-[var(--color-text-muted)]">
                  Čas připomínky
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Posunout večerní připomínku o 15 minut dříve"
                    onClick={() =>
                      updateReminder(
                        'eveningTime',
                        stepTimeString(settings.reminders.eveningTime, -15),
                      )
                    }
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--color-border)] text-[var(--color-text)] transition-colors hover:bg-[var(--color-surface-muted)]"
                  >
                    <Minus className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <span className="min-w-[60px] text-center text-base font-semibold text-[var(--color-primary)] tabular-nums">
                    {settings.reminders.eveningTime}
                  </span>
                  <button
                    type="button"
                    aria-label="Posunout večerní připomínku o 15 minut později"
                    onClick={() =>
                      updateReminder(
                        'eveningTime',
                        stepTimeString(settings.reminders.eveningTime, 15),
                      )
                    }
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--color-border)] text-[var(--color-text)] transition-colors hover:bg-[var(--color-surface-muted)]"
                  >
                    <Plus className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Offline audio */}
      <section className="mt-5 rounded-3xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6">
        <h2 className="text-base font-semibold text-[var(--color-primary)]">
          Offline audio
        </h2>
        <p className="mt-1 text-sm text-[var(--color-text-muted)] tabular-nums">
          Staženo {offlineAudio.cachedCount} / {offlineAudio.totalAudioDays}{' '}
          nahrávek · {formatBytesCompact(offlineAudio.totalBytes)}. Přehrávač
          vždy nejdříve hledá lokálně stažený soubor.
        </p>

        {isDownloadingAudio && (
          <div className="mt-4 space-y-2">
            <div
              className="h-2 w-full overflow-hidden rounded-full bg-[var(--color-surface-muted)]"
              role="progressbar"
              aria-valuenow={percent}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Průběh stahování audio nahrávek"
            >
              <div
                className="h-full rounded-full bg-[var(--color-accent)] transition-all duration-150"
                style={{ width: `${percent}%` }}
              />
            </div>
            <p className="text-xs text-[var(--color-text-muted)] tabular-nums">
              {downloadLabel} · {percent} %
            </p>
          </div>
        )}

        {offlineError && (
          <p
            role="alert"
            className="mt-3 text-xs leading-relaxed text-[var(--color-danger)]"
          >
            {offlineError}
          </p>
        )}

        <div className="mt-4 flex flex-col gap-2.5 sm:flex-row sm:items-center">
          <button
            type="button"
            disabled={isDownloadingAudio || allAudioCached}
            onClick={onDownloadAllAudio}
            className={[
              'inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-2xl px-5 py-2.5 text-sm font-semibold transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)] disabled:opacity-65',
              allAudioCached
                ? 'border border-[var(--color-accent)] bg-[var(--color-accent-soft)] text-[var(--color-text)]'
                : 'bg-[var(--color-primary)] text-[var(--color-on-primary)] hover:opacity-95',
            ].join(' ')}
          >
            {allAudioCached ? (
              <CheckCircle2
                className="h-4 w-4 text-[var(--color-accent)]"
                aria-hidden="true"
              />
            ) : (
              <Download className="h-4 w-4" aria-hidden="true" />
            )}
            <span>
              {isDownloadingAudio
                ? 'Stahuji…'
                : allAudioCached
                  ? 'Všechny nahrávky staženy'
                  : 'Stáhnout audio pro období'}
            </span>
          </button>

          {offlineAudio.cachedCount > 0 && !isDownloadingAudio && (
            <button
              type="button"
              onClick={() => setConfirmClearAudioOpen(true)}
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-2xl border border-[var(--color-border)] px-4 py-2.5 text-sm font-medium text-[var(--color-text-muted)] transition-colors hover:bg-[var(--color-surface-muted)] hover:text-[var(--color-text)]"
            >
              <Trash2 className="h-4 w-4" aria-hidden="true" />
              <span>Smazat cache</span>
            </button>
          )}
        </div>
      </section>

      {/* Správa dat / Reset */}
      <section className="mt-5 rounded-3xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6">
        <h2 className="text-base font-semibold text-[var(--color-primary)]">
          Lokální pokrok
        </h2>
        <p className="mt-1 text-sm text-[var(--color-text-muted)] tabular-nums">
          Splněné dny uložené v tomto zařízení: {completedCount}. Všechna data
          zůstávají pouze lokálně, bez účtu a bez reklam.
        </p>

        <button
          type="button"
          onClick={() => setConfirmResetOpen(true)}
          className="mt-4 inline-flex min-h-[46px] items-center justify-center gap-2 rounded-2xl border border-[var(--color-danger)]/40 px-5 py-2.5 text-sm font-semibold text-[var(--color-danger)] transition-colors hover:bg-[var(--color-danger)]/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-danger)]"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          <span>Resetovat lokální progres</span>
        </button>
      </section>

      {/* O aplikaci */}
      <p className="mt-6 text-center text-xs text-[var(--color-text-muted)]">
        Tichá cesta · Fáze 2 · Bez reklam a žebříčků
      </p>

      {/* Potvrzovací dialog: smazání offline cache */}
      {confirmClearAudioOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="clear-audio-dialog-title"
          aria-describedby="clear-audio-dialog-desc"
        >
          <div className="w-full max-w-sm rounded-3xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-xl">
            <h3
              id="clear-audio-dialog-title"
              className="font-serif text-xl font-semibold text-[var(--color-primary)]"
            >
              Smazat stažené nahrávky?
            </h3>
            <p
              id="clear-audio-dialog-desc"
              className="mt-2 text-sm leading-relaxed text-[var(--color-text-muted)]"
            >
              Offline soubory budou odstraněny z mezipaměti. Zamyšlení půjde dál
              přehrávat online přes internet.
            </p>
            <div className="mt-6 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setConfirmClearAudioOpen(false)}
                className="min-h-[44px] rounded-xl px-4 text-sm font-medium text-[var(--color-text-muted)] transition-colors hover:bg-[var(--color-surface-muted)] hover:text-[var(--color-text)]"
              >
                Zrušit
              </button>
              <button
                type="button"
                onClick={() => {
                  onClearAudioCache();
                  setConfirmClearAudioOpen(false);
                }}
                className="min-h-[44px] rounded-xl bg-[var(--color-danger)] px-5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
              >
                Smazat
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Potvrzovací dialog: reset progresu */}
      {confirmResetOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="reset-dialog-title"
          aria-describedby="reset-dialog-desc"
        >
          <div className="w-full max-w-sm rounded-3xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-xl">
            <h3
              id="reset-dialog-title"
              className="font-serif text-xl font-semibold text-[var(--color-primary)]"
            >
              Resetovat progres?
            </h3>
            <p
              id="reset-dialog-desc"
              className="mt-2 text-sm leading-relaxed text-[var(--color-text-muted)]"
            >
              Všechny splněné výzvy a rozsvícené ozdoby či svíčky na věnci budou
              vráceny do výchozího stavu. Nastavení vzhledu a připomínek zůstane
              zachováno.
            </p>
            <div className="mt-6 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setConfirmResetOpen(false)}
                className="min-h-[44px] rounded-xl px-4 text-sm font-medium text-[var(--color-text-muted)] transition-colors hover:bg-[var(--color-surface-muted)] hover:text-[var(--color-text)]"
              >
                Zrušit
              </button>
              <button
                type="button"
                onClick={() => {
                  onResetProgress();
                  setConfirmResetOpen(false);
                }}
                className="min-h-[44px] rounded-xl bg-[var(--color-danger)] px-5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
              >
                Resetovat
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
