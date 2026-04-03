import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useThemeTokens } from '@/lib/theme/ThemeProvider';
import { EditScreenInfo } from './EditScreenInfo';

type ScreenContentProps = {
  title: string;
  path: string;
  children?: React.ReactNode;
};

export const ScreenContent = ({ title, path, children }: ScreenContentProps) => {
  const tokens = useThemeTokens();

  return (
    <View style={[styles.container, { backgroundColor: tokens.background }]}>
      <Text style={[styles.title, { color: tokens.foreground }]}>{title}</Text>
      <View style={[styles.separator, { backgroundColor: tokens.foregroundMuted }]} />
      <EditScreenInfo path={path} />
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  separator: {
    height: 1,
    marginVertical: 28,
    width: '80%',
  },
});
