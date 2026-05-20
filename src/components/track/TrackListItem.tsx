import React from 'react';
import {Image, Pressable, StyleSheet, Text, View} from 'react-native';
import {COLORS, FONT_SIZES, SPACING} from '../../constants/theme';
import type {Track} from '../../types';
import {formatTime} from '../../utils/formatTime';

interface TrackListItemProps {
  track: Track;
  index?: number;
  isActive?: boolean;
  onPress: (track: Track) => void;
}

export function TrackListItem({
  track,
  index,
  isActive = false,
  onPress,
}: TrackListItemProps) {
  return (
    <Pressable
      style={[styles.container, isActive && styles.active]}
      onPress={() => onPress(track)}>
      {index !== undefined ? (
        <Text style={styles.index}>{index + 1}</Text>
      ) : (
        <Image source={{uri: track.artwork}} style={styles.artwork} />
      )}
      <View style={styles.info}>
        <Text style={[styles.title, isActive && styles.activeText]} numberOfLines={1}>
          {track.title}
        </Text>
        <Text style={styles.artist} numberOfLines={1}>
          {track.artist}
        </Text>
      </View>
      <Text style={styles.duration}>{formatTime(track.duration)}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
    borderRadius: 8,
  },
  active: {
    backgroundColor: COLORS.surfaceLight,
  },
  index: {
    width: 32,
    fontSize: FONT_SIZES.sm,
    color: COLORS.textMuted,
    textAlign: 'center',
  },
  artwork: {
    width: 48,
    height: 48,
    borderRadius: 8,
    backgroundColor: COLORS.surface,
  },
  info: {
    flex: 1,
    marginLeft: SPACING.md,
  },
  title: {
    fontSize: FONT_SIZES.md,
    fontWeight: '600',
    color: COLORS.text,
  },
  activeText: {
    color: COLORS.primary,
  },
  artist: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  duration: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textMuted,
    marginLeft: SPACING.sm,
  },
});
