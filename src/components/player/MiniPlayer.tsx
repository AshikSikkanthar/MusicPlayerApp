import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import type {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {COLORS, FONT_SIZES, SPACING} from '../../constants/theme';
import {usePlayer} from '../../hooks/usePlayer';
import type {RootStackParamList} from '../../types/navigation';
import {AlbumArt} from './AlbumArt';
import {PlayerControls} from './PlayerControls';

export function MiniPlayer() {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const {
    currentTrack,
    isPlaying,
    repeatMode,
    togglePlayPause,
    skipToNext,
    skipToPrevious,
    cycleRepeatMode,
  } = usePlayer();

  if (!currentTrack) {
    return null;
  }

  return (
    <View style={styles.container}>
      <Pressable
        style={styles.infoRow}
        onPress={() => navigation.navigate('NowPlaying')}>
        <AlbumArt uri={currentTrack.artwork} size="small" />
        <View style={styles.textContainer}>
          <Text style={styles.title} numberOfLines={1}>
            {currentTrack.title}
          </Text>
          <Text style={styles.artist} numberOfLines={1}>
            {currentTrack.artist}
          </Text>
        </View>
      </Pressable>
      <PlayerControls
        isPlaying={isPlaying}
        repeatMode={repeatMode}
        onPlayPause={togglePlayPause}
        onNext={skipToNext}
        onPrevious={skipToPrevious}
        onRepeat={cycleRepeatMode}
        size="compact"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: COLORS.surface,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingBottom: SPACING.sm,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.md,
    paddingTop: SPACING.sm,
  },
  textContainer: {
    flex: 1,
    marginLeft: SPACING.md,
  },
  title: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '600',
    color: COLORS.text,
  },
  artist: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.textSecondary,
  },
});
