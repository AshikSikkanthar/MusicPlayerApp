import React, {useMemo, useState} from 'react';
import {StyleSheet, TextInput, View} from 'react-native';
import {AppHeader} from '../components/common/AppHeader';
import {EmptyState} from '../components/common/EmptyState';
import {ScreenWrapper} from '../components/layout/ScreenWrapper';
import {TrackList} from '../components/track/TrackList';
import {COLORS, FONT_SIZES, SPACING} from '../constants/theme';
import {usePlayer} from '../hooks/usePlayer';
import type {MainTabScreenProps} from '../types/navigation';

export function SearchScreen({}: MainTabScreenProps<'Search'>) {
  const [query, setQuery] = useState('');
  const {tracks, currentTrack, playTrack} = usePlayer();

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return tracks;
    }
    return tracks.filter(
      t =>
        t.title.toLowerCase().includes(q) ||
        t.artist.toLowerCase().includes(q) ||
        t.album.toLowerCase().includes(q),
    );
  }, [query, tracks]);

  return (
    <ScreenWrapper>
      <AppHeader title="Search" subtitle="Find songs, artists, albums" />
      <View style={styles.searchBox}>
        <TextInput
          style={styles.input}
          placeholder="Search music..."
          placeholderTextColor={COLORS.textMuted}
          value={query}
          onChangeText={setQuery}
          autoCapitalize="none"
          autoCorrect={false}
        />
      </View>
      {filtered.length === 0 ? (
        <EmptyState
          title="No results"
          message={`Nothing found for "${query}"`}
        />
      ) : (
        <TrackList
          tracks={filtered}
          currentTrackId={currentTrack?.id}
          onTrackPress={playTrack}
        />
      )}
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  searchBox: {
    paddingHorizontal: SPACING.md,
    marginBottom: SPACING.md,
  },
  input: {
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
    fontSize: FONT_SIZES.md,
    color: COLORS.text,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
});
