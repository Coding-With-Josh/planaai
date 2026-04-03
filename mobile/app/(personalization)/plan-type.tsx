import React, { useState } from 'react'
import { Image, SafeAreaView, Text, TouchableOpacity, View } from 'react-native'
import { useRouter } from 'expo-router'
import { ChevronLeft } from 'lucide-react-native'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { Button } from '@/components/ui/button'
import { useMode, useTheme, useThemeTokens } from '@/lib/theme/ThemeProvider'

const LIFE_PLAN_KEY = 'plana-life-plan'

const OPTIONS = [
  'Student',
  'Builder',
  'Creator',
  'Resetting',
  'Just planning life',
] as const

export default function PlanType() {
  const [selected, setSelected] = useState<string | null>(null)
  const router = useRouter()
  const { mode } = useMode()
  const { theme } = useTheme()
  const tokens = useThemeTokens()

  const handleContinue = async () => {
    if (selected) {
      await AsyncStorage.setItem(LIFE_PLAN_KEY, selected)
      router.push('/(personalization)/preferences')
    }
  }

  return (
    <SafeAreaView className="flex-1 bg-background relative items-center justify-end">
      <Image
        source={
          theme === 'light' && mode === 'focus'
            ? require('@/assets/images/blur-light-focus.png')
            : mode === 'focus'
              ? require('@/assets/images/blur-focus.png')
              : require('@/assets/images/blur.png')
        }
        className="h-full w-full object-cover opacity-90"
      />
      <View className="z-10 w-full px-8 pb-8 pt-6 gap-6">
      <TouchableOpacity onPress={() => router.back()} className="mb-2 self-start flex flex-row items-center gap-1" hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}>
                    <ChevronLeft size={22} color={tokens.foreground} />
                    <Text className='text-foreground text-sm font-medium tracking-tight'>Back</Text>
                </TouchableOpacity>
        <Text className="text-foreground text-center text-3xl font-bold font-instrument-serif-italic">
          How do you plan your life?
        </Text>
        <Text className="text-foreground-muted text-center text-sm">
          One tap. No overload.
        </Text>

        <View className="gap-3">
          {OPTIONS.map((option) => (
            <TouchableOpacity
              key={option}
              onPress={() => setSelected(option)}
              activeOpacity={0.8}
              className={`rounded-full border px-6 py-4 ${selected === option
                ? ' border-button-primary bg-white/3 text-button-primary-fg'
                : 'border-foreground/10 bg-white/5'
                }`}
            >
              <Text
                className={`text-center text-base font-medium ${selected === option ? 'text-button-primary' : 'text-foreground-muted'
                  }`}
              >
                {option}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Button className="w-full" onPress={handleContinue} disabled={!selected} style={{ opacity: selected ? 1 : 0.5 }}>
          Continue
        </Button>
      </View>
    </SafeAreaView>
  )
}
