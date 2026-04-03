import React from 'react'
import type { BottomTabBarButtonProps } from '@react-navigation/bottom-tabs'
import { PlatformPressable } from '@react-navigation/elements'

/**
 * Tab bar button wrapper. Pass-through; add expo-haptics and Haptics.selectionAsync() in onPress for haptics.
 */
export function HapticTab(props: BottomTabBarButtonProps) {
  return <PlatformPressable {...props} />
}
