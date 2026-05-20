import React, {useCallback} from 'react';
import {LayoutChangeEvent, Pressable, StyleSheet, Text, View} from 'react-native';
import {COLORS, FONT_SIZES, SPACING} from '../../constants/theme';
import {formatTime} from '../../utils/formatTime';

interface ProgressBarProps {
  position: number;
  duration: number;
  onSeek: (position: number) => void;
}

export function ProgressBar({position, duration, onSeek}: ProgressBarProps) {
  const [barWidth, setBarWidth] = React.useState(1);
  const progress = duration > 0 ? Math.min(position / duration, 1) : 0;

  const handleLayout = useCallback((e: LayoutChangeEvent) => {
    setBarWidth(e.nativeEvent.layout.width);
  }, []);

  const handlePress = useCallback(
    (locationX: number) => {
      if (duration <= 0) {
        return;
      }
      const ratio = Math.max(0, Math.min(locationX / barWidth, 1));
      onSeek(ratio * duration);
    },
    [barWidth, duration, onSeek],
  );

  return (
    <View style={styles.container}>
      <Pressable
        onLayout={handleLayout}
        onPress={e => handlePress(e.nativeEvent.locationX)}
        style={styles.barContainer}>
        <View style={styles.track}>
          <View style={[styles.fill, {width: `${progress * 100}%`}]} />
        </View>
      </Pressable>
      <View style={styles.labels}>
        <Text style={styles.time}>{formatTime(position)}</Text>
        <Text style={styles.time}>{formatTime(duration)}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    paddingHorizontal: SPACING.md,
  },
  barContainer: {
    paddingVertical: SPACING.sm,
  },
  track: {
    height: 4,
    backgroundColor: COLORS.surfaceLight,
    borderRadius: 2,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    backgroundColor: COLORS.primary,
    borderRadius: 2,
  },
  labels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: SPACING.xs,
  },
  time: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.textMuted,
  },
});
