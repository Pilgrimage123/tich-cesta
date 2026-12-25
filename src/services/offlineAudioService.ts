import type { DayEntry } from '../types/app';
import { selectAudioPlayableSource } from '../utils/notificationPlanner';

const CACHE_NAME = 'ticha-cesta-audio-v1';
const META_KEY = 'ticha_cesta:offline_audio_meta:v1';

export interface OfflineAudioSummary {
  cachedDayIds: string[];
  cachedCount: number;
  totalAudioDays: number;
  totalBytes: number;
}

interface StoredMeta {
  sizes: Record<string, number>;
}

function readMeta(): StoredMeta {
  try {
    const raw = window.localStorage.getItem(META_KEY);
    if (!raw) return { sizes: {} };
    const parsed = JSON.parse(raw) as Partial<StoredMeta>;
    return { sizes: parsed.sizes ?? {} };
  } catch {
    return { sizes: {} };
  }
}

function writeMeta(meta: StoredMeta): void {
  try {
    window.localStorage.setItem(META_KEY, JSON.stringify(meta));
  } catch {
    // Ignorovat chyby úložiště
  }
}

function getCacheKeyUrl(dayId: string): string {
  const safeId = dayId.replace(/[^a-zA-Z0-9_-]/g, '_');
  return `${window.location.origin}/__offline-audio/${safeId}.mp3`;
}

/**
 * Webový protějšek expo-app/src/services/offlineAudioService.ts nad Cache API.
 * Vždy nejdříve zkontroluje lokální cache, a až pokud záznam neexistuje, streamuje ze vzdálené URL.
 */
export async function getPlayableAudioUri(
  dayId: string,
  remoteUrl: string,
): Promise<{ uri: string; isOffline: boolean; revoke?: () => void }> {
  if (typeof caches !== 'undefined') {
    try {
      const cache = await caches.open(CACHE_NAME);
      const match = await cache.match(getCacheKeyUrl(dayId));
      if (match) {
        const blob = await match.blob();
        const objectUrl = URL.createObjectURL(blob);
        const picked = selectAudioPlayableSource({
          remoteUrl,
          localUri: objectUrl,
        });
        return {
          ...picked,
          revoke: () => URL.revokeObjectURL(objectUrl),
        };
      }
    } catch {
      // Bezpečný pád zpět na stream
    }
  }
  return selectAudioPlayableSource({ remoteUrl, localUri: null });
}

export async function getOfflineAudioSummary(
  days: DayEntry[],
): Promise<OfflineAudioSummary> {
  const audioDays = days.filter((d) => Boolean(d.audioUrl));
  const meta = readMeta();
  const cachedDayIds: string[] = [];
  let totalBytes = 0;

  if (typeof caches !== 'undefined') {
    try {
      const cache = await caches.open(CACHE_NAME);
      for (const day of audioDays) {
        const match = await cache.match(getCacheKeyUrl(day.id));
        if (match) {
          cachedDayIds.push(day.id);
          totalBytes += meta.sizes[day.id] ?? 0;
        }
      }
    } catch {
      // Bez Cache API zobrazíme prázdnou cache
    }
  }

  return {
    cachedDayIds,
    cachedCount: cachedDayIds.length,
    totalAudioDays: audioDays.length,
    totalBytes,
  };
}

export async function downloadSeasonAudio(
  days: DayEntry[],
  onProgress?: (progress: number, currentTitle: string) => void,
): Promise<OfflineAudioSummary> {
  const audioDays = days.filter(
    (d): d is DayEntry & { audioUrl: string } => Boolean(d.audioUrl),
  );
  if (audioDays.length === 0 || typeof caches === 'undefined') {
    return getOfflineAudioSummary(days);
  }

  const cache = await caches.open(CACHE_NAME);
  const meta = readMeta();

  for (let i = 0; i < audioDays.length; i += 1) {
    const day = audioDays[i];
    const keyUrl = getCacheKeyUrl(day.id);
    const existing = await cache.match(keyUrl);
    if (existing) {
      onProgress?.((i + 1) / audioDays.length, day.title);
      continue;
    }

    onProgress?.(i / audioDays.length, day.title);
    const response = await fetch(day.audioUrl);
    if (!response.ok) {
      throw new Error(`Nepodařilo se stáhnout nahrávku: ${day.title}`);
    }

    const totalHeader = Number(response.headers.get('content-length') ?? 0);
    const reader = response.body?.getReader();
    let blob: Blob;

    if (reader) {
      const chunks: Uint8Array[] = [];
      let loaded = 0;
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        if (value) {
          chunks.push(value);
          loaded += value.byteLength;
          const fileFraction =
            totalHeader > 0 ? Math.min(1, loaded / totalHeader) : 0.5;
          onProgress?.((i + fileFraction) / audioDays.length, day.title);
        }
      }
      blob = new Blob(chunks as BlobPart[], { type: 'audio/mpeg' });
    } else {
      blob = await response.blob();
    }

    await cache.put(
      keyUrl,
      new Response(blob, {
        headers: { 'Content-Type': 'audio/mpeg' },
      }),
    );
    meta.sizes[day.id] = blob.size;
    writeMeta(meta);
    onProgress?.((i + 1) / audioDays.length, day.title);
  }

  onProgress?.(1, 'Hotovo');
  return getOfflineAudioSummary(days);
}

export async function clearAudioCache(): Promise<void> {
  if (typeof caches !== 'undefined') {
    try {
      await caches.delete(CACHE_NAME);
    } catch {
      // Ignorovat
    }
  }
  writeMeta({ sizes: {} });
}
