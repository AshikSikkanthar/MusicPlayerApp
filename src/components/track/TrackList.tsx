import React from 'react';
import {FlatList, StyleSheet, View} from 'react-native';
import type {Track} from '../../types';
import {TrackListItem} from './TrackListItem';

interface TrackListProps {
  tracks: Track[];
  currentTrackId?: string;
  onTrackPress: (track: Track) => void;
  showIndex?: boolean;
}

export function TrackList({
  tracks,
  currentTrackId,
  onTrackPress,
  showIndex = false,
}: TrackListProps) {
  return (
    <FlatList
      data={tracks}
      keyExtractor={item => item.id}
      renderItem={({item, index}) => (
        <TrackListItem
          track={item}
          index={showIndex ? index : undefined}
          isActive={item.id === currentTrackId}
          onPress={onTrackPress}
        />
      )}
      contentContainerStyle={styles.list}
      ItemSeparatorComponent={() => <View style={styles.separator} />}
      showsVerticalScrollIndicator={false}
    />
  );
}

const styles = StyleSheet.create({
  list: {
    paddingBottom: 16,
  },
  separator: {
    height: 4,
  },
});
