import React from 'react'
import { Image, SafeAreaView, Text, TouchableOpacity, View } from 'react-native'
import { useRouter } from 'expo-router'
import { ChevronLeft } from 'lucide-react-native'
import { Button } from '@/components/ui/button'
import { useMode, useTheme, useThemeTokens } from '@/lib/theme/ThemeProvider'

export default function IntroducingHeyPlana() {
    const router = useRouter()
    const { mode } = useMode()
    const { theme } = useTheme()
    const tokens = useThemeTokens()

    const handleEnter = () => {
        router.replace('/(main)/(tabs)/home')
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
            <View className="z-10 w-full px-8 pb-10 pt-4">
                <TouchableOpacity onPress={() => router.back()} className="mb-2 self-start flex flex-row items-center gap-1" hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}>
                    <ChevronLeft size={22} color={tokens.foreground} />
                    <Text className='text-foreground text-sm font-medium tracking-tight'>Back</Text>
                </TouchableOpacity>
                {/* Graphic */}
                <View className="mb-6 items-center justify-center">
                    <Image
                        source={
                          theme === 'light' && mode === 'focus'
                            ? require('@/assets/images/ai-ball-focus-light.png')
                            : mode === 'focus'
                              ? require('@/assets/images/ai-ball-focus.png')
                              : require('@/assets/images/ai-ball.png')
                        }
                        className="h-40 w-40"
                        resizeMode="contain"
                    />
                </View>
                {/* Headline */}
                <View className="mb-6 items-center">
                    <Text className="text-center text-4xl font-bold font-instrument-serif-italic">
                        <Text className="text-foreground">Meet </Text>
                        <Text
                            className="text-button-primary"
                            style={{
                                textShadowColor: tokens.buttonPrimaryBg,
                                textShadowOffset: { width: 0, height: 0 },
                                textShadowRadius: 12,
                            }}
                        >
                            Plana.
                        </Text>
                    </Text>
                    <Text className="text-foreground-muted mt-2 max-w-[280px] text-center text-sm leading-relaxed">
                        Your planning assistant. {'\n'} Organize, reflect, adjust and smarten your day.
                    </Text>
                </View>

                {/* Hero: "Hey Plana…" as the one thing to remember */}
                <View className="mb-8 rounded-2xl border border-button-primary/15 bg-button-primary px-6 py-8">
                    <Text className="text-button-primary-fg font-semibold mb-2 text-center text-xs uppercase tracking-widest">
                        Just say
                    </Text>
                    <Text className="text-button-primary-fg text-center text-2xl font-medium font-instrument-serif-italic">
                        {'"Hey Plana…"'}
                    </Text>
                    <Text className="text-button-primary-fg font-medium tracking-tight mt-3 text-center text-xs">
                        Anytime. Anywhere.
                    </Text>
                </View>

                {/* CTA */}
                <Text className="text-foreground-muted mb-4 text-center text-sm">
                    When you&apos;re ready, start planning your now.
                </Text>
                <Button className="w-full" onPress={handleEnter}>

                    Enter Plana
                </Button>
            </View>
        </SafeAreaView>
    )
}
