import React from 'react';
import {Image, Pressable, StyleSheet, Text, View} from 'react-native';
import {BORDER_RADIUS, COLORS, FONT_SIZES, SPACING} from '../../constants/theme';
import type {Track} from '../../types';

interface TrackCardProps {
  track: Track;
  onPress: (track: Track) => void;
}

export function TrackCard({track, onPress}: TrackCardProps) {
  return (
    <Pressable style={styles.container} onPress={() => onPress(track)}>
      <Image source={{uri: track.artwork}} style={styles.artwork} />
      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={1}>
          {track.title}
        </Text>
        <Text style={styles.artist} numberOfLines={1}>
          {track.artist}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 140,
    marginRight: SPACING.md,
  },
  artwork: {
    width: 140,
    height: 140,
    borderRadius: BORDER_RADIUS.md,
    backgroundColor: COLORS.surface,
  },
  info: {
    marginTop: SPACING.sm,
  },
  title: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '600',
    color: COLORS.text,
  },
  artist: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
});
