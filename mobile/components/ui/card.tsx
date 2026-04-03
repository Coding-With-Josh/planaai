import type { ReactNode } from 'react'
import { View, ViewProps } from 'react-native'
import { useThemeTokens } from '@/lib/theme/ThemeProvider'

type CardProps = ViewProps & {
  children?: ReactNode
  className?: string
}

/**
 * Reusable card with theme-based background and rounded corners.
 * Use for progress card, placeholder cards, and any content blocks on Home.
 */
export function Card({ children, className, style, ...props }: CardProps) {
  const tokens = useThemeTokens()
  const backgroundColor = tokens.foreground + '08'

  return (
    <View
      className={`rounded-3xl px-5 py-7 ${className ?? ''}`}
      style={[{ backgroundColor }, style]}
      {...props}
    >
      {children ?? null}
    </View>
  )
}
