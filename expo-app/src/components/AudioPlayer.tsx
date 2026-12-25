import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import Slider from '@react-native-community/slider';
import { useAudioPlayer, useAudioPlayerStatus } from 'expo-audio';
import { Ionicons } from '@expo/vector-icons';
import { getPlayableAudioUri } from '../services/offlineAudioService';
import type { ColorPalette } from '../theme/colors';
import { formatSecondsToTime } from '../utils/dateUtils';

const SPEED_OPTIONS = [1, 1.25, 1.5] as const;

interface AudioPlayerProps {
  dayId: string;
  uri: string;
  title: string;
  fallbackDurationSec?: number;
  palette: ColorPalette;
}

/**
 * Audio přehrávač nad `expo-audio`.
 * Vždy nejdříve zkontroluje lokálně stažený soubor a až pokud neexistuje, streamuje z URL.
 */
export function AudioPlayer({
  dayId,
  uri,
  title,
  fallbackDurationSec = 0,
  palette,
}: AudioPlayerProps) {
  const [resolvedUri, setResolvedUri] = useState<string>(uri);
  const [isOffline, setIsOffline] = useState<boolean>(false);

  useEffect(() => {
    let active = true;
    void getPlayableAudioUri(dayId, uri).then((source) => {
      if (!active) return;
      setResolvedUri(source.uri);
      setIsOffline(source.isOffline);
    });
    return () => {
      active = false;
    };
  }, [dayId, uri]);

  const player = useAudioPlayer({ uri: resolvedUri });
  const status = useAudioPlayerStatus(player);
  const [playbackRate, setPlaybackRate] =
    useState<(typeof SPEED_OPTIONS)[number]>(1);
  const [isSeeking, setIsSeeking] = useState(false);
  const [seekPreview, setSeekPreview] = useState(0);

  const duration =
    status.duration && status.duration > 0
      ? status.duration
      : fallbackDurationSec;
  const currentTime = isSeeking ? seekPreview : (status.currentTime ?? 0);
  const isPlaying = Boolean(status.playing);
  const isBuffering = Boolean(status.isBuffering);

  const handleTogglePlay = () => {
    if (isPlaying) {
      player.pause();
    } else {
      player.setPlaybackRate(playbackRate);
      player.play();
    }
  };

  const handleRestart = () => {
    void player.seekTo(0);
  };

  const handleSelectRate = (rate: (typeof SPEED_OPTIONS)[number]) => {
    setPlaybackRate(rate);
    player.setPlaybackRate(rate);
  };

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: palette.surface,
          borderColor: palette.border,
        },
      ]}
    >
      <View style={styles.headerRow}>
        <View style={styles.titleBlock}>
          <Text style={[styles.kicker, { color: palette.textMuted }]}>
            Audio zamyšlení · {isOffline ? 'Offline' : 'Online stream'}
          </Text>
          <Text
            numberOfLines={1}
            style={[styles.title, { color: palette.primary }]}
          >
            {title}
          </Text>
        </View>

        <View style={styles.controls}>
          <Pressable
            onPress={handleRestart}
            accessibilityLabel="Přehrát od začátku"
            style={styles.restartBtn}
          >
            <Ionicons
              name="refresh-outline"
              size={20}
              color={palette.textMuted}
            />
          </Pressable>

          <Pressable
            onPress={handleTogglePlay}
            accessibilityLabel={
              isPlaying ? 'Pozastavit nahrávku' : 'Přehrát nahrávku'
            }
            style={[styles.playBtn, { backgroundColor: palette.primary }]}
          >
            {isBuffering ? (
              <ActivityIndicator color={palette.onPrimary} size="small" />
            ) : (
              <Ionicons
                name={isPlaying ? 'pause' : 'play'}
                size={22}
                color={palette.onPrimary}
                style={isPlaying ? undefined : { marginLeft: 2 }}
              />
            )}
          </Pressable>
        </View>
      </View>

      <Slider
        style={styles.slider}
        minimumValue={0}
        maximumValue={Math.max(duration, 1)}
        value={Math.min(currentTime, Math.max(duration, 1))}
        minimumTrackTintColor={palette.accent}
        maximumTrackTintColor={palette.surfaceMuted}
        thumbTintColor={palette.accent}
        onSlidingStart={() => {
          setIsSeeking(true);
          setSeekPreview(currentTime);
        }}
        onValueChange={(val) => setSeekPreview(val)}
        onSlidingComplete={(val) => {
          setIsSeeking(false);
          void player.seekTo(val);
        }}
      />

      <View style={styles.timeRow}>
        <Text style={[styles.timeText, { color: palette.textMuted }]}>
          {formatSecondsToTime(currentTime)}
        </Text>
        <Text style={[styles.timeText, { color: palette.textMuted }]}>
          {formatSecondsToTime(duration)}
        </Text>
      </View>

      <View style={[styles.speedRow, { borderTopColor: palette.border }]}>
        <Text style={[styles.speedLabel, { color: palette.textMuted }]}>
          Rychlost přehrávání
        </Text>
        <View
          style={[
            styles.speedGroup,
            { backgroundColor: palette.surfaceMuted },
          ]}
        >
          {SPEED_OPTIONS.map((rate) => {
            const active = playbackRate === rate;
            return (
              <Pressable
                key={rate}
                onPress={() => handleSelectRate(rate)}
                style={[
                  styles.speedBtn,
                  active && { backgroundColor: palette.surface },
                ]}
              >
                <Text
                  style={[
                    styles.speedBtnText,
                    { color: active ? palette.primary : palette.textMuted },
                  ]}
                >
                  {rate}x
                </Text>
              </Pressable>
            );
          })}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 24,
    borderWidth: 1,
    padding: 20,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  titleBlock: {
    flex: 1,
  },
  kicker: {
    fontSize: 12,
    fontWeight: '500',
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    marginTop: 2,
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  restartBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  playBtn: {
    width: 54,
    height: 54,
    borderRadius: 27,
    alignItems: 'center',
    justifyContent: 'center',
  },
  slider: {
    width: '100%',
    height: 36,
    marginTop: 12,
  },
  timeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  timeText: {
    fontSize: 12,
    fontWeight: '500',
    fontVariant: ['tabular-nums'],
  },
  speedRow: {
    marginTop: 14,
    paddingTop: 14,
    borderTopWidth: StyleSheet.hairlineWidth,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  speedLabel: {
    fontSize: 12,
    fontWeight: '500',
  },
  speedGroup: {
    flexDirection: 'row',
    borderRadius: 12,
    padding: 3,
    gap: 2,
  },
  speedBtn: {
    minWidth: 48,
    minHeight: 34,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 8,
  },
  speedBtnText: {
    fontSize: 12,
    fontWeight: '600',
    fontVariant: ['tabular-nums'],
  },
});
