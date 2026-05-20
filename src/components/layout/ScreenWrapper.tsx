import React from 'react';
import {StyleSheet, View, ViewStyle} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {COLORS} from '../../constants/theme';

interface ScreenWrapperProps {
  children: React.ReactNode;
  style?: ViewStyle;
  withMiniPlayerPadding?: boolean;
}

export function ScreenWrapper({
  children,
  style,
  withMiniPlayerPadding = true,
}: ScreenWrapperProps) {
  const insets = useSafeAreaInsets();
  const bottomPad = withMiniPlayerPadding ? 88 : 0;

  return (
    <View
      style={[
        styles.container,
        {paddingTop: insets.top, paddingBottom: insets.bottom + bottomPad},
        style,
      ]}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
});
