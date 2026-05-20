import React from 'react';
import {Pressable, ScrollView, StyleSheet, Text, View} from 'react-native';
import {AppHeader} from '../components/common/AppHeader';
import {ScreenWrapper} from '../components/layout/ScreenWrapper';
import {TrackCard} from '../components/track/TrackCard';
import {FEATURED_PLAYLISTS} from '../constants/tracks';
import {BORDER_RADIUS, COLORS, FONT_SIZES, SPACING} from '../constants/theme';
import {usePlayer} from '../hooks/usePlayer';
import type {MainTabScreenProps} from '../types/navigation';

export function HomeScreen({}: MainTabScreenProps<'Home'>) {
  const {tracks, playTrack, currentTrack} = usePlayer();

  return (
    <ScreenWrapper>
      <ScrollView showsVerticalScrollIndicator={false}>
        <AppHeader title="Discover" subtitle="Your music, your way" />

        <Text style={styles.sectionTitle}>Playlists</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.playlistRow}>
          {FEATURED_PLAYLISTS.map(playlist => (
            <Pressable
              key={playlist.id}
              style={[styles.playlistCard, {backgroundColor: playlist.color}]}
              onPress={() => playTrack(tracks[0])}>
              <Text style={styles.playlistName}>{playlist.name}</Text>
              <Text style={styles.playlistCount}>
                {playlist.trackCount} tracks
              </Text>
            </Pressable>
          ))}
        </ScrollView>

        <Text style={styles.sectionTitle}>Recently Added</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.trackRow}>
          {tracks.map(track => (
            <TrackCard
              key={track.id}
              track={track}
              onPress={t => playTrack(t)}
            />
          ))}
        </ScrollView>

        <Text style={styles.sectionTitle}>Now Playing Queue</Text>
        <View style={styles.queuePreview}>
          {tracks.slice(0, 3).map((track, i) => (
            <Pressable
              key={track.id}
              style={styles.queueItem}
              onPress={() => playTrack(track)}>
              <Text style={styles.queueIndex}>{i + 1}</Text>
              <View>
                <Text
                  style={[
                    styles.queueTitle,
                    currentTrack?.id === track.id && styles.active,
                  ]}>
                  {track.title}
                </Text>
                <Text style={styles.queueArtist}>{track.artist}</Text>
              </View>
            </Pressable>
          ))}
        </View>
      </ScrollView>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  sectionTitle: {
    fontSize: FONT_SIZES.lg,
    fontWeight: '700',
    color: COLORS.text,
    marginHorizontal: SPACING.md,
    marginTop: SPACING.lg,
    marginBottom: SPACING.md,
  },
  playlistRow: {
    paddingHorizontal: SPACING.md,
    paddingBottom: SPACING.sm,
  },
  playlistCard: {
    width: 160,
    height: 100,
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.md,
    marginRight: SPACING.md,
    justifyContent: 'flex-end',
  },
  playlistName: {
    fontSize: FONT_SIZES.md,
    fontWeight: '700',
    color: COLORS.text,
  },
  playlistCount: {
    fontSize: FONT_SIZES.xs,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 4,
  },
  trackRow: {
    paddingHorizontal: SPACING.md,
    paddingBottom: SPACING.md,
  },
  queuePreview: {
    marginHorizontal: SPACING.md,
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.sm,
    marginBottom: SPACING.xl,
  },
  queueItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SPACING.sm,
  },
  queueIndex: {
    width: 28,
    color: COLORS.textMuted,
    fontSize: FONT_SIZES.sm,
  },
  queueTitle: {
    fontSize: FONT_SIZES.md,
    fontWeight: '600',
    color: COLORS.text,
  },
  active: {
    color: COLORS.primary,
  },
  queueArtist: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.textSecondary,
  },
});
