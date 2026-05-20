import React from 'react';
import {Image, StyleSheet, View} from 'react-native';
import {BORDER_RADIUS, COLORS} from '../../constants/theme';

interface AlbumArtProps {
  uri: string;
  size?: 'small' | 'medium' | 'large';
}

const SIZES = {
  small: 48,
  medium: 120,
  large: 280,
};

export function AlbumArt({uri, size = 'large'}: AlbumArtProps) {
  const dimension = SIZES[size];

  return (
    <View style={[styles.shadow, {width: dimension, height: dimension}]}>
      <Image
        source={{uri}}
        style={[
          styles.image,
          {
            width: dimension,
            height: dimension,
            borderRadius: size === 'small' ? BORDER_RADIUS.sm : BORDER_RADIUS.lg,
          },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  shadow: {
    shadowColor: COLORS.primary,
    shadowOffset: {width: 0, height: 8},
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 12,
  },
  image: {
    backgroundColor: COLORS.surface,
  },
});
