import { useThemeTokens } from '@/lib/theme/ThemeProvider'
import { useRouter } from 'expo-router'
import { useEffect } from 'react'
import { ActivityIndicator, SafeAreaView, Text, TouchableOpacity, View } from 'react-native'

export default function Home() {
  const tokens = useThemeTokens()
  const router = useRouter()

  useEffect(() => {
    setTimeout(() => {
      router.push('/onboarding')
    }, 3000)
  }, [router])

  return (
    <SafeAreaView className="flex-1 bg-background px-6 pt-8 items-center justify-center">
      <ActivityIndicator
        size="small"
        color={tokens.buttonPrimaryBg}
      />
    </SafeAreaView>
  )
}
