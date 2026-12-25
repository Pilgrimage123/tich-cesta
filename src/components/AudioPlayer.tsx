import { useEffect, useRef, useState } from 'react';
import { Loader2, Pause, Play, RotateCcw } from 'lucide-react';
import { getPlayableAudioUri } from '../services/offlineAudioService';
import { formatSecondsToTime } from '../utils/dateUtils';

const SPEED_OPTIONS = [1, 1.25, 1.5] as const;

interface AudioPlayerProps {
  dayId: string;
  src: string;
  title: string;
  fallbackDurationSec?: number;
}

export function AudioPlayer({
  dayId,
  src,
  title,
  fallbackDurationSec = 0,
}: AudioPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [resolvedSrc, setResolvedSrc] = useState(src);
  const [isOffline, setIsOffline] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(fallbackDurationSec);
  const [playbackRate, setPlaybackRate] =
    useState<(typeof SPEED_OPTIONS)[number]>(1);

  // Vždy nejdříve zkontrolovat lokálně stažený soubor, teprve pak streamovat z URL
  useEffect(() => {
    let active = true;
    let revokeFn: (() => void) | undefined;

    void getPlayableAudioUri(dayId, src).then((source) => {
      if (!active) {
        source.revoke?.();
        return;
      }
      revokeFn = source.revoke;
      setResolvedSrc(source.uri);
      setIsOffline(source.isOffline);
    });

    return () => {
      active = false;
      revokeFn?.();
    };
  }, [dayId, src]);

  useEffect(() => {
    setIsPlaying(false);
    setCurrentTime(0);
    setDuration(fallbackDurationSec);
    setErrorMsg(null);
    setIsLoading(false);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      audioRef.current.playbackRate = playbackRate;
    }
  }, [resolvedSrc, fallbackDurationSec]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.playbackRate = playbackRate;
    }
  }, [playbackRate]);

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    setErrorMsg(null);

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
      return;
    }

    try {
      setIsLoading(true);
      await audio.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
      setErrorMsg(
        'Audio nahrávku se teď nepodařilo spustit. Zkontroluj připojení k internetu a zkus to znovu.',
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleSeek = (value: number) => {
    const audio = audioRef.current;
    setCurrentTime(value);
    if (audio && Number.isFinite(value)) {
      audio.currentTime = value;
    }
  };

  const handleRestart = () => {
    const audio = audioRef.current;
    setCurrentTime(0);
    if (audio) {
      audio.currentTime = 0;
    }
  };

  const safeMax = Math.max(duration, 1);

  return (
    <div
      className="rounded-3xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 sm:p-6"
      aria-label={`Audio přehrávač: ${title}`}
    >
      <audio
        ref={audioRef}
        src={resolvedSrc}
        preload="metadata"
        onLoadedMetadata={(e) => {
          const d = e.currentTarget.duration;
          if (Number.isFinite(d) && d > 0) setDuration(d);
          setIsLoading(false);
        }}
        onTimeUpdate={(e) => {
          setCurrentTime(e.currentTarget.currentTime);
        }}
        onWaiting={() => setIsLoading(true)}
        onCanPlay={() => setIsLoading(false)}
        onPause={() => setIsPlaying(false)}
        onPlay={() => setIsPlaying(true)}
        onEnded={() => {
          setIsPlaying(false);
          setCurrentTime(0);
        }}
        onError={() => {
          setIsLoading(false);
          setIsPlaying(false);
          setErrorMsg(
            'Nahrávku se nepodařilo načíst. Můžeš dál klidně číst psaný text zamyšlení níže.',
          );
        }}
      />

      <div className="flex items-center justify-between gap-4">
        <div className="min-w-0">
          <p className="flex items-center gap-1.5 text-xs font-medium text-[var(--color-text-muted)]">
            <span>Audio zamyšlení</span>
            <span aria-hidden="true">·</span>
            <span>{isOffline ? 'Offline' : 'Online stream'}</span>
          </p>
          <p className="truncate font-serif text-lg font-medium text-[var(--color-primary)]">
            {title}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={handleRestart}
            aria-label="Přehrát od začátku"
            className="flex h-11 w-11 items-center justify-center rounded-full text-[var(--color-text-muted)] transition-colors hover:bg-[var(--color-surface-muted)] hover:text-[var(--color-text)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? 'Pozastavit nahrávku' : 'Přehrát nahrávku'}
            className="flex h-14 w-14 items-center justify-center rounded-full bg-[var(--color-primary)] text-[var(--color-on-primary)] transition-transform duration-150 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
          >
            {isLoading ? (
              <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
            ) : isPlaying ? (
              <Pause className="h-5 w-5 fill-current" aria-hidden="true" />
            ) : (
              <Play
                className="h-5 w-5 translate-x-0.5 fill-current"
                aria-hidden="true"
              />
            )}
          </button>
        </div>
      </div>

      {/* Posuvník času */}
      <div className="mt-5">
        <input
          type="range"
          min={0}
          max={safeMax}
          step={1}
          value={Math.min(currentTime, safeMax)}
          onChange={(e) => handleSeek(Number(e.target.value))}
          aria-label="Pozice přehrávání"
          className="audio-slider"
        />
        <div className="mt-2 flex items-center justify-between text-xs font-medium text-[var(--color-text-muted)] tabular-nums">
          <span>{formatSecondsToTime(currentTime)}</span>
          <span>{formatSecondsToTime(duration)}</span>
        </div>
      </div>

      {/* Přepínač rychlosti přehrávání */}
      <div className="mt-4 flex items-center justify-between border-t border-[var(--color-border)] pt-4">
        <span className="text-xs font-medium text-[var(--color-text-muted)]">
          Rychlost přehrávání
        </span>
        <div
          className="flex items-center gap-1 rounded-xl bg-[var(--color-surface-muted)] p-1"
          role="group"
          aria-label="Rychlost přehrávání"
        >
          {SPEED_OPTIONS.map((rate) => {
            const active = playbackRate === rate;
            return (
              <button
                key={rate}
                type="button"
                onClick={() => setPlaybackRate(rate)}
                aria-pressed={active}
                className={[
                  'min-h-[34px] min-w-[48px] rounded-lg px-2.5 text-xs font-semibold tabular-nums transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]',
                  active
                    ? 'bg-[var(--color-surface)] text-[var(--color-primary)] shadow-sm'
                    : 'text-[var(--color-text-muted)] hover:text-[var(--color-text)]',
                ].join(' ')}
              >
                {rate}x
              </button>
            );
          })}
        </div>
      </div>

      {errorMsg && (
        <p
          role="alert"
          className="mt-3 text-xs leading-relaxed text-[var(--color-danger)]"
        >
          {errorMsg}
        </p>
      )}
    </div>
  );
}
