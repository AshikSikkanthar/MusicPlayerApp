import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import {AlbumArt} from '../components/player/AlbumArt';
import {PlayerControls} from '../components/player/PlayerControls';
import {ProgressBar} from '../components/player/ProgressBar';
import {LoadingSpinner} from '../components/common/LoadingSpinner';
import {COLORS, FONT_SIZES, SPACING} from '../constants/theme';
import {usePlayer} from '../hooks/usePlayer';
import type {RootStackScreenProps} from '../types/navigation';

export function NowPlayingScreen({
  navigation,
}: RootStackScreenProps<'NowPlaying'>) {
  const {
    currentTrack,
    isPlaying,
    isReady,
    position,
    duration,
    repeatMode,
    togglePlayPause,
    skipToNext,
    skipToPrevious,
    seekTo,
    cycleRepeatMode,
  } = usePlayer();

  if (!isReady) {
    return <LoadingSpinner />;
  }

  if (!currentTrack) {
    return (
      <View style={styles.empty}>
        <Text style={styles.emptyText}>No track selected</Text>
        <Pressable onPress={() => navigation.goBack()}>
          <Text style={styles.backLink}>Go back</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Pressable style={styles.backButton} onPress={() => navigation.goBack()}>
        <Text style={styles.backText}>↓ Down</Text>
      </Pressable>

      <View style={styles.artContainer}>
        <AlbumArt uri={currentTrack.artwork} size="large" />
      </View>

      <View style={styles.meta}>
        <Text style={styles.title}>{currentTrack.title}</Text>
        <Text style={styles.artist}>{currentTrack.artist}</Text>
        <Text style={styles.album}>{currentTrack.album}</Text>
      </View>

      <ProgressBar position={position} duration={duration} onSeek={seekTo} />

      <PlayerControls
        isPlaying={isPlaying}
        repeatMode={repeatMode}
        onPlayPause={togglePlayPause}
        onNext={skipToNext}
        onPrevious={skipToPrevious}
        onRepeat={cycleRepeatMode}
        size="full"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingTop: SPACING.xl,
  },
  backButton: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
  },
  backText: {
    fontSize: FONT_SIZES.md,
    color: COLORS.textSecondary,
  },
  artContainer: {
    alignItems: 'center',
    marginVertical: SPACING.xl,
  },
  meta: {
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    marginBottom: SPACING.lg,
  },
  title: {
    fontSize: FONT_SIZES.xl,
    fontWeight: '700',
    color: COLORS.text,
    textAlign: 'center',
  },
  artist: {
    fontSize: FONT_SIZES.md,
    color: COLORS.textSecondary,
    marginTop: SPACING.xs,
  },
  album: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textMuted,
    marginTop: SPACING.xs,
  },
  empty: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.background,
  },
  emptyText: {
    color: COLORS.text,
    fontSize: FONT_SIZES.lg,
  },
  backLink: {
    color: COLORS.primary,
    marginTop: SPACING.md,
  },
});
