import React, { useState } from 'react'
import { Image, SafeAreaView, Switch, Text, TouchableOpacity, View } from 'react-native'
import { useRouter } from 'expo-router'
import { ChevronLeft } from 'lucide-react-native'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { Button } from '@/components/ui/button'
import { useTheme, useMode, useThemeTokens } from '@/lib/theme/ThemeProvider'

const DAILY_VERSES_KEY = 'plana-daily-verses'

export default function Preferences() {
  const tokens = useThemeTokens()
  const { theme, setTheme } = useTheme()
  const { mode, setMode } = useMode()
  const [dailyVerses, setDailyVerses] = useState(false)
  const router = useRouter()

  const handleContinue = async () => {
    await AsyncStorage.setItem(DAILY_VERSES_KEY, dailyVerses ? '1' : '0')
    router.push('/(personalization)/introducing-hey-plana')
  }

  return (
    <SafeAreaView className="flex-1 bg-background relative items-center justify-end">
      <Image
        source={
          theme === 'light' && mode === 'focus'
            ? require('@/assets/images/blur-light-focus.png')
            : mode === 'plana'
              ? require('@/assets/images/blur.png')
              : require('@/assets/images/blur-focus.png')
        }
        className="h-full w-full object-cover opacity-90"
      />
      <View className="z-10 w-full px-8 pb-8 pt-6 gap-6">
      <TouchableOpacity onPress={() => router.back()} className="mb-2 self-start flex flex-row items-center gap-1" hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}>
                    <ChevronLeft size={22} color={tokens.foreground} />
                    <Text className='text-foreground text-sm font-medium tracking-tight'>Back</Text>
                </TouchableOpacity>
        <Text className="text-foreground text-center text-3xl font-bold font-instrument-serif-italic">
          Modes & preferences
        </Text>
        <Text className="text-foreground-muted text-center text-sm">
          Set defaults. You can change these anytime.
        </Text>

        {/* Default mode */}
        <View className="gap-2">
          <Text className="text-foreground text-sm font-medium">Default mode</Text>
          <View className="flex-row gap-3">
            {(['focus', 'plana'] as const).map((m) => (
              <TouchableOpacity
                key={m}
                onPress={() => setMode(m)}
                activeOpacity={0.8}
                className={`flex-1 rounded-full border px-4 py-3 ${mode === m ? 'border-button-primary bg-foreground/10 text-button-primary' : 'border-foreground/10 bg-white/5'
                  }`}
              >
                <Text
                  className={`text-center text-sm font-medium ${mode === m ? 'text-foreground' : 'text-foreground-muted'
                    }`}
                >
                  {m === 'focus' ? 'Focus Mode' : 'Plana Mode'}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Theme */}
        <View className="gap-2">
          <Text className="text-foreground text-sm font-medium">Theme</Text>
          <View className="flex-row gap-3">
            {(['light', 'dark'] as const).map((t) => (
              <TouchableOpacity
                key={t}
                onPress={() => setTheme(t)}
                activeOpacity={0.8}
                className={`flex-1 rounded-full border px-4 py-3 ${theme === t ? 'border-foreground bg-foreground/10' : 'border-foreground/10 bg-white/5'
                  }`}
              >
                <Text
                  className={`text-center text-sm font-medium ${theme === t ? 'text-foreground' : 'text-foreground-muted'
                    }`}
                >
                  {t === 'light' ? 'Light' : 'Dark'}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Show daily verses — optional, soft */}
        <View className="flex-row items-center justify-between rounded-2xl border border-foreground/10 bg-white/5 px-4 py-3">
          <Text className="text-foreground text-sm">Show daily verses?</Text>
          <Switch
            value={dailyVerses}
            onValueChange={setDailyVerses}
            trackColor={{ false: '#e5e5e5', true: '#171717' }}
            thumbColor={tokens.buttonPrimaryBg}
          />
        </View>

        <Button className="w-full" onPress={handleContinue}>
          Continue
        </Button>
      </View>
    </SafeAreaView>
  )
}
