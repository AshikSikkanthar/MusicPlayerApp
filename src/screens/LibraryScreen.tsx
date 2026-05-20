import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {AppHeader} from '../components/common/AppHeader';
import {ScreenWrapper} from '../components/layout/ScreenWrapper';
import {TrackList} from '../components/track/TrackList';
import {COLORS, FONT_SIZES, SPACING} from '../constants/theme';
import {usePlayer} from '../hooks/usePlayer';
import type {MainTabScreenProps} from '../types/navigation';

export function LibraryScreen({}: MainTabScreenProps<'Library'>) {
  const {tracks, currentTrack, playTrack} = usePlayer();

  return (
    <ScreenWrapper>
      <AppHeader
        title="Library"
        subtitle={`${tracks.length} songs in your collection`}
      />
      <View style={styles.statsRow}>
        <View style={styles.stat}>
          <Text style={styles.statValue}>{tracks.length}</Text>
          <Text style={styles.statLabel}>Tracks</Text>
        </View>
        <View style={styles.stat}>
          <Text style={styles.statValue}>3</Text>
          <Text style={styles.statLabel}>Playlists</Text>
        </View>
        <View style={styles.stat}>
          <Text style={styles.statValue}>
            {Math.round(tracks.reduce((a, t) => a + t.duration, 0) / 60)}m
          </Text>
          <Text style={styles.statLabel}>Duration</Text>
        </View>
      </View>
      <TrackList
        tracks={tracks}
        currentTrackId={currentTrack?.id}
        onTrackPress={playTrack}
        showIndex
      />
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  statsRow: {
    flexDirection: 'row',
    marginHorizontal: SPACING.md,
    marginBottom: SPACING.md,
    gap: SPACING.sm,
  },
  stat: {
    flex: 1,
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    padding: SPACING.md,
    alignItems: 'center',
  },
  statValue: {
    fontSize: FONT_SIZES.lg,
    fontWeight: '700',
    color: COLORS.primary,
  },
  statLabel: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.textSecondary,
    marginTop: 4,
  },
});
