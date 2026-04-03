import { Image, SafeAreaView, Text, View } from 'react-native'
import React from 'react'
import { Button } from '@/components/ui/button'
import { useRouter } from 'expo-router'
import { useMode, useTheme } from '@/lib/theme/ThemeProvider'

const Onboarding = () => {
    const router = useRouter()
    const { mode } = useMode()
    const { theme } = useTheme()
    const handleGetStarted = () => {
        router.push('/(auth)/create-account')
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
            <View className=" z-1 w-full px-8 pb-8 pt-6 gap-6">
                <Text className="text-4xl font-bold font-instrument-serif-italic text-foreground text-center">
                    PlanaAI
                </Text>
                <Text className="text-sm font-medium text-foreground-muted text-center leading-relaxed">
                    Plan your now.{'\n'}
                    Adapt daily.
                    Live your best life.
                </Text>
                <Button className="w-full" onPress={handleGetStarted}> Get Started</Button>
                <Text className="text-xs text-foreground-muted text-center tracking-tight">
                    By continuing, you agree to our{' '}
                    <Text className="text-foreground font-medium">Terms of Service</Text> and{' '}
                    <Text className="text-foreground font-medium">Privacy Policy</Text>
                </Text>
                <Text className="text-sm text-foreground text-center">
                    Already have an account?{' '}
                    <Text className="text-button-primary font-medium underline">Sign in</Text>
                </Text>
            </View>
        </SafeAreaView>
    )
}

export default Onboarding
