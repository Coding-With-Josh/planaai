import React, { useState } from 'react'
import { Image, Platform, SafeAreaView, Text, TextInput, View } from 'react-native'
import { useRouter } from 'expo-router'
import { Button } from '@/components/ui/button'
import { AppleIcon } from '@/components/icons/AppleIcon'
import { GoogleIcon } from '@/components/icons/GoogleIcon'
import { useThemeTokens, useMode, useTheme } from '@/lib/theme/ThemeProvider'

const CreateAccount = () => {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const tokens = useThemeTokens()
    const isIos = Platform.OS === 'ios'
    const router = useRouter()
    const { mode } = useMode()
    const { theme } = useTheme()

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
            <View className="z-1 w-full px-8 pb-8 pt-6 gap-6">
                <View className="gap-2">
                    <Text className="text-3xl font-bold font-instrument-serif-italic text-foreground text-center">
                        Create account
                    </Text>
                    <Text className="text-sm text-foreground-muted text-center">
                        Just identity. No personalization yet.
                    </Text>
                </View>

                <View className="gap-4">
                    <View className="bg-white/5 rounded-full border border-foreground/10 justify-center px-3 pl-6 py-4">
                        <TextInput
                            placeholder="Email"
                            value={email}
                            onChangeText={setEmail}
                            autoCapitalize="none"
                            autoCorrect={false}
                            keyboardType="email-address"
                            placeholderTextColor={tokens.foregroundMuted}
                                className="text-foreground font-medium tracking-tight items-center justify-center text-base"
                        />
                    </View>
                    <View className="bg-white/5 rounded-full border border-foreground/10 justify-center px-3 pl-6 py-4">
                        <TextInput
                            placeholder="Password"
                            value={password}
                            onChangeText={setPassword}
                            autoCapitalize="none"
                            autoCorrect={false}
                            secureTextEntry
                            placeholderTextColor={tokens.foregroundMuted}
                            className="text-foreground font-medium tracking-tight items-center justify-center text-base"
                        />
                    </View>
                </View>

                <Button className="w-full" onPress={() => router.push('/(personalization)/plan-type')}>
                    Continue
                </Button>

                <View className="gap-3">
                    <Button variant="secondary" className="w-full">
                        <View className="flex-row items-center justify-center gap-2">
                            <GoogleIcon size={20} />
                            <Text className="text-lg font-semibold tracking-tighter text-button-secondary-fg">
                                Sign up with Google
                            </Text>
                        </View>
                    </Button>
                    {isIos && (
                        <Button variant="secondary" className="w-full">
                            <View className="flex-row items-center justify-center gap-2">
                                <AppleIcon size={20} color={tokens.buttonSecondaryFg} />
                                <Text className="text-lg font-semibold tracking-tighter text-button-secondary-fg">
                                    Sign up with Apple
                                </Text>
                            </View>
                        </Button>
                    )}
                </View>

                {/* Guest mode — later */}
                {/* <Text className="text-sm text-foreground text-center">Use as guest</Text> */}

                <Text className="text-sm text-foreground text-center">
                    Already have an account?{' '}
                    <Text className="text-button-primary font-medium underline" onPress={() => router.push('/(auth)/sign-in')}>
                        Sign in
                    </Text>
                </Text>
            </View>
        </SafeAreaView>
    )
}

export default CreateAccount
