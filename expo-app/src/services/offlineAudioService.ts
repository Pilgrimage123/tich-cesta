import * as FileSystem from 'expo-file-system';
import type { DayEntry } from '../data/seasonData';
import { selectAudioPlayableSource } from '../utils/notificationPlanner';

const CACHE_DIR = `${FileSystem.documentDirectory ?? ''}audio-cache/`;

export interface OfflineAudioSummary {
  cachedDayIds: string[];
  cachedCount: number;
  totalAudioDays: number;
  totalBytes: number;
}

async function ensureCacheDir(): Promise<void> {
  if (!CACHE_DIR) return;
  const info = await FileSystem.getInfoAsync(CACHE_DIR);
  if (!info.exists) {
    await FileSystem.makeDirectoryAsync(CACHE_DIR, { intermediates: true });
  }
}

export function getLocalAudioPath(dayId: string): string {
  const safeId = dayId.replace(/[^a-zA-Z0-9_-]/g, '_');
  return `${CACHE_DIR}${safeId}.mp3`;
}

/**
 * Vždy nejdříve zkontroluje lokálně stažený soubor.
 * Až pokud lokální soubor neexistuje, vrátí vzdálenou URL pro streamování.
 */
export async function getPlayableAudioUri(
  dayId: string,
  remoteUrl: string,
): Promise<{ uri: string; isOffline: boolean }> {
  try {
    const localPath = getLocalAudioPath(dayId);
    const info = await FileSystem.getInfoAsync(localPath);
    if (info.exists && !info.isDirectory && (info.size ?? 0) > 0) {
      return selectAudioPlayableSource({ remoteUrl, localUri: localPath });
    }
  } catch {
    // Bezpečný pád zpět na online stream
  }
  return selectAudioPlayableSource({ remoteUrl, localUri: null });
}

export async function getOfflineAudioSummary(
  days: DayEntry[],
): Promise<OfflineAudioSummary> {
  const audioDays = days.filter((d) => Boolean(d.audioUrl));
  const cachedDayIds: string[] = [];
  let totalBytes = 0;

  for (const day of audioDays) {
    try {
      const info = await FileSystem.getInfoAsync(getLocalAudioPath(day.id));
      if (info.exists && !info.isDirectory) {
        cachedDayIds.push(day.id);
        totalBytes += info.size ?? 0;
      }
    } catch {
      // Ignorovat nedostupný záznam
    }
  }

  return {
    cachedDayIds,
    cachedCount: cachedDayIds.length,
    totalAudioDays: audioDays.length,
    totalBytes,
  };
}

/**
 * Stáhne všechny audio nahrávky zadaného období do lokálního úložiště aplikace.
 * Hlásí průběžný postup (0..1) a po dokončení vrátí aktualizovaný přehled cache.
 */
export async function downloadSeasonAudio(
  days: DayEntry[],
  onProgress?: (progress: number, currentTitle: string) => void,
): Promise<OfflineAudioSummary> {
  await ensureCacheDir();
  const audioDays = days.filter(
    (d): d is DayEntry & { audioUrl: string } => Boolean(d.audioUrl),
  );

  if (audioDays.length === 0) {
    return getOfflineAudioSummary(days);
  }

  for (let i = 0; i < audioDays.length; i += 1) {
    const day = audioDays[i];
    const targetPath = getLocalAudioPath(day.id);

    const existing = await FileSystem.getInfoAsync(targetPath);
    if (existing.exists && !existing.isDirectory && (existing.size ?? 0) > 0) {
      onProgress?.((i + 1) / audioDays.length, day.title);
      continue;
    }

    const resumable = FileSystem.createDownloadResumable(
      day.audioUrl,
      targetPath,
      {},
      (event) => {
        const fileFraction =
          event.totalBytesExpectedToWrite > 0
            ? event.totalBytesWritten / event.totalBytesExpectedToWrite
            : 0.5;
        const overall = (i + Math.min(1, Math.max(0, fileFraction))) / audioDays.length;
        onProgress?.(overall, day.title);
      },
    );

    const result = await resumable.downloadAsync();
    if (!result || result.status < 200 || result.status >= 300) {
      await FileSystem.deleteAsync(targetPath, { idempotent: true });
      throw new Error(`Nepodařilo se stáhnout nahrávku: ${day.title}`);
    }
  }

  onProgress?.(1, 'Hotovo');
  return getOfflineAudioSummary(days);
}

/**
 * Smaže celou složku se staženými audio nahrávkami.
 */
export async function clearAudioCache(): Promise<void> {
  if (!CACHE_DIR) return;
  try {
    await FileSystem.deleteAsync(CACHE_DIR, { idempotent: true });
  } catch {
    // Pokud složka neexistuje, považujeme ji za vyčištěnou
  }
}
