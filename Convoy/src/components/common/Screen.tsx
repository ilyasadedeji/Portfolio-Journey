// src/components/common/Screen.tsx
import React from 'react';
import { SafeAreaView, View, StyleSheet, StatusBar, ViewStyle } from 'react-native';
import { Colors, Spacing } from '../../constants';

interface ScreenProps {
  children: React.ReactNode;
  style?: ViewStyle;
  backgroundColor?: string;
  withPadding?: boolean;
  statusBarStyle?: 'dark-content' | 'light-content';
}

export const Screen: React.FC<ScreenProps> = ({
  children,
  style,
  backgroundColor = Colors.background,
  withPadding = true,
  statusBarStyle = 'dark-content',
}) => {
  return (
    <SafeAreaView style={[styles.container, { backgroundColor }]}>
      <StatusBar barStyle={statusBarStyle} backgroundColor={backgroundColor} />
      <View
        style={[
          styles.content,
          withPadding && styles.withPadding,
          style,
        ]}
      >
        {children}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
  },
  withPadding: {
    padding: Spacing.screenPadding,
  },
});
