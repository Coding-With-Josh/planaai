import React from 'react'
import { Platform, StyleSheet, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { useThemeTokens, useTheme } from '@/lib/theme/ThemeProvider'

/**
 * Tab bar background using Plana theme/mode. Translucent background + hairline separator.
 */
export default function TabBarBackground() {
  const insets = useSafeAreaInsets()
  const tokens = useThemeTokens()
  const { theme } = useTheme()

  const isDark = theme === 'dark'
  const backgroundColor = isDark
    ? tokens.background + 'E6'
    : tokens.background + 'F2'
  const separatorColor = tokens.foreground + '14'
  const height = 64 + insets.bottom

  return (
    <View
      style={[
        styles.container,
        {
          height,
          paddingBottom: insets.bottom,
          backgroundColor,
          borderTopColor: separatorColor,
        },
      ]}
    >
      <View style={[styles.separator, { backgroundColor: separatorColor }]} />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },
  separator: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    height: StyleSheet.hairlineWidth,
  },
})
