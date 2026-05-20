import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import {COLORS, SPACING} from '../../constants/theme';
import type {RepeatMode} from '../../types';

interface PlayerControlsProps {
  isPlaying: boolean;
  repeatMode: RepeatMode;
  onPlayPause: () => void;
  onNext: () => void;
  onPrevious: () => void;
  onRepeat: () => void;
  size?: 'compact' | 'full';
}

export function PlayerControls({
  isPlaying,
  repeatMode,
  onPlayPause,
  onNext,
  onPrevious,
  onRepeat,
  size = 'full',
}: PlayerControlsProps) {
  const playSize = size === 'full' ? 72 : 48;
  const repeatLabel =
    repeatMode === 'off' ? '↻' : repeatMode === 'queue' ? '↻Q' : '↻1';

  return (
    <View style={[styles.container, size === 'compact' && styles.compact]}>
      <Pressable onPress={onRepeat} style={styles.sideButton}>
        <Text
          style={[
            styles.repeatText,
            repeatMode !== 'off' && styles.repeatActive,
          ]}>
          {repeatLabel}
        </Text>
      </Pressable>

      <Pressable onPress={onPrevious} style={styles.sideButton}>
        <Text style={styles.controlIcon}>⏮</Text>
      </Pressable>

      <Pressable
        onPress={onPlayPause}
        style={[styles.playButton, {width: playSize, height: playSize}]}>
        <Text style={styles.playIcon}>{isPlaying ? '⏸' : '▶'}</Text>
      </Pressable>

      <Pressable onPress={onNext} style={styles.sideButton}>
        <Text style={styles.controlIcon}>⏭</Text>
      </Pressable>

      <View style={styles.sideButton} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.lg,
    paddingVertical: SPACING.md,
  },
  compact: {
    gap: SPACING.md,
  },
  sideButton: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  controlIcon: {
    fontSize: 28,
    color: COLORS.text,
  },
  playButton: {
    backgroundColor: COLORS.primary,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
  },
  playIcon: {
    fontSize: 28,
    color: COLORS.text,
  },
  repeatText: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.textMuted,
  },
  repeatActive: {
    color: COLORS.primary,
  },
});
