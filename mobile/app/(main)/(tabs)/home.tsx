import React, { useState } from 'react'
import {
    Image,
    ScrollView,
    SafeAreaView,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native'
import {
    Bell,
    Calendar,
    Check,
    LayoutGrid,
    Mic,
    RefreshCw,
    Timer,
} from 'lucide-react-native'
import { useThemeTokens, useMode, useTheme } from '@/lib/theme/ThemeProvider'
import { Card } from '@/components/ui/card'

type PillId = 'dashboard' | 'plan' | 'progress'

const CONTEXTUAL_INSIGHTS = [
    'You focus best between 8–10pm',
    'Mondays are usually lighter for you',
    'You complete more when plans are shorter',
]

// Mock data
const MOCK_TODAY_PLAN = [
    { id: '1', label: 'Review design docs', done: true },
    { id: '2', label: 'Call mom', done: false },
    { id: '3', label: 'Gym', done: false },
]

const MOCK_QUICK_STATS = {
    tasksDone: 12,
    focusSessions: 3,
    nextEvent: 'Team standup at 10am',
}

const MOCK_SUGGESTED_PRIORITIES = ['Finish presentation', 'Reply to emails']

export default function Home() {
    const tokens = useThemeTokens()
    const { mode } = useMode()
    const { theme } = useTheme()
    const [activePill, setActivePill] = useState<PillId>('dashboard')
    const [priorityInput, setPriorityInput] = useState('')
    const [insightIndex] = useState(() =>
        Math.floor(Math.random() * CONTEXTUAL_INSIGHTS.length)
    )

    const blurSource =
        theme === 'light' && mode === 'focus'
            ? require('@/assets/images/blur-light-focus.png')
            : mode === 'focus'
                ? require('@/assets/images/blur-focus.png')
                : require('@/assets/images/blur.png')

    return (
        <SafeAreaView className="flex-1 bg-background">
        {/* Blur image — behind content, shifted left and top */}
        {/* <View className="absolute inset-0 z-0" pointerEvents="none"> */}
            <Image
                source={blurSource}
                className="absolute inset-0 z-0 left-0 top-0 opacity-90"
                style={{ transform: [{ translateX: -600 }, { translateY: -1000 }] }}
                resizeMode="cover"
            />
        {/* </View> */}
        <ScrollView
            className="z-10 flex-1"
            contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 60 }}
            showsVerticalScrollIndicator={false}
        >
            {/* Header: date left, bell right */}
            <View className="mb-6 mt-6 flex-row items-start justify-between pt-2">
                <View>
                    <View className="flex-row items-center gap-2">
                        <Text className="text-foreground text-xl font-semibold tracking-tighter">
                            Monday 12
                        </Text>
                        <View className="h-1.5 w-1.5 rounded-full bg-accent" />
                    </View>
                    <Text className="text-foreground-muted -mt-1 text-lg font-semibold tracking-tighter">
                        February
                    </Text>
                    <Text className="text-foreground-muted mt-1 text-xs">
                        Evening • 5:41
                    </Text>
                </View>
                <TouchableOpacity
                    className="items-center justify-center rounded-full p-2.5"
                    style={{
                        borderColor: tokens.buttonPrimaryBg + '40',
                        shadowColor: tokens.buttonPrimaryBg,
                        shadowOffset: { width: 0, height: 0 },
                        shadowOpacity: 0.3,
                        shadowRadius: 8,
                        elevation: 4,
                    }}
                    hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
                >
                    <Bell size={20} color={tokens.foreground} />
                </TouchableOpacity>
            </View>
            
                {/* 2. Personal greeting — keep exactly as is */}
                <Text className="text-foreground mt-4 text-2xl font-semibold tracking-tighter">
                    Good Evening, Joshua!
                </Text>
                <Text className="text-foreground-muted mb-6 text-base font-medium tracking-tight opacity-80">
                    How did your day go?
                </Text>

                {/* 3. Primary action input — Plana's heart */}
                <View
                    className="mb-6 flex-row items-center justify-center gap-2 rounded-full px-6 py-4"
                    style={{ backgroundColor: tokens.foreground + '08' }}
                >
                    <TextInput
                        placeholder="What's your next priority?"
                        placeholderTextColor={tokens.foregroundMuted}
                        value={priorityInput}
                        onChangeText={setPriorityInput}
                        className="text-foreground flex-1 text-base font-medium tracking-tight"
                    />
                    <TouchableOpacity
                        hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
                    >
                        <Mic size={20} color={tokens.foregroundMuted} />
                    </TouchableOpacity>
                </View>

                {/* Suggested priorities — tap to fill input */}
                <View className="mb-4 flex-row flex-wrap gap-2">
                    {MOCK_SUGGESTED_PRIORITIES.map((suggestion) => (
                        <TouchableOpacity
                            key={suggestion}
                            onPress={() => setPriorityInput(suggestion)}
                            activeOpacity={0.8}
                            className="rounded-full px-4 py-2"
                            style={{ backgroundColor: tokens.foreground + '0C' }}
                        >
                            <Text className="text-foreground-muted text-sm font-medium">
                                {suggestion}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View>

                {/* 4. Quick navigation pills — Dashboard, Plan, Progress */}
                <View className="mb-6 flex-row flex-wrap gap-2">
                    {[
                        {
                            key: 'dashboard' as PillId,
                            label: 'Dashboard',
                            icon: <LayoutGrid size={15} color="#f97316" />,
                        },
                        {
                            key: 'plan' as PillId,
                            label: 'Plan',
                            icon: <Calendar size={15} color={tokens.accent} />,
                        },
                        {
                            key: 'progress' as PillId,
                            label: 'Progress',
                            icon: <RefreshCw size={15} color="#84cc16" />,
                        },
                    ].map((tab) => (
                        <TouchableOpacity
                            key={tab.key}
                            onPress={() => setActivePill(tab.key)}
                            activeOpacity={0.8}
                            className="flex-row items-center justify-center gap-2 rounded-full px-5 py-3"
                            style={{
                                backgroundColor:
                                    activePill === tab.key
                                        ? tokens.foreground + '14'
                                        : tokens.foreground + '09',
                            }}
                        >
                            {tab.icon}
                            <Text className="text-foreground text-sm font-medium">
                                {tab.label}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View>

                {/* 5 & 6. Today's progress card + momentum — use Card */}
                <Card className="mb-6">
                    <View className="mb-3 flex-row items-center justify-between">
                        <View className="flex-row items-center gap-2">
                            <RefreshCw size={18} color={tokens.foreground} />
                            <Text className="text-foreground text-base font-semibold">
                                Progress in motion
                            </Text>
                        </View>
                        <View className="rounded-full bg-amber-400 px-3 py-1">
                            <Text className="text-black text-xs font-semibold">
                                67% complete
                            </Text>
                        </View>
                    </View>
                    <View
                        className="my-3 w-full rounded-full"
                        style={{ height: 1, backgroundColor: tokens.foreground + '10' }}
                    />
                    <Text className="text-foreground-muted mb-1 text-sm font-medium opacity-80">
                        Momentum
                    </Text>
                    <Text className="text-foreground mb-4 text-sm font-medium tracking-tight">
                        You&apos;re on a roll! 4 days strong.
                    </Text>
                    {/* Progress bar: 10 segments, 7 filled */}
                    <View className="flex-row gap-1">
                        {Array.from({ length: 10 }).map((_, i) => (
                            <View
                                key={i}
                                className="h-2 flex-1 rounded-sm"
                                style={{
                                    backgroundColor:
                                        i < 7 ? '#22c55e' : tokens.foreground + '20',
                                }}
                            />
                        ))}
                    </View>
                </Card>

                {/* 7. Contextual insight — one rotating line only */}
                <Card className="mb-6 py-4">
                    <Text className="text-foreground-muted text-center text-sm italic">
                        {CONTEXTUAL_INSIGHTS[insightIndex]}
                    </Text>
                </Card>

                {/* 8. Focus Mode entry — subtle */}
                <TouchableOpacity
                    activeOpacity={0.8}
                    className="mb-6 flex-row items-center justify-center gap-2 rounded-full py-3"
                    style={{ backgroundColor: tokens.foreground + '08' }}
                >
                    <Timer size={18} color={tokens.foregroundMuted} />
                    <Text className="text-foreground-muted text-sm font-medium">
                        Focus for 25 minutes
                    </Text>
                </TouchableOpacity>

                {/* Bottom: Today's plan + This week — mock data */}
                <View className="flex-row gap-3">
                    <Card className="min-h-[100] flex-1">
                        <Text className="text-foreground mb-3 text-sm font-semibold">
                            Today&apos;s plan
                        </Text>
                        {MOCK_TODAY_PLAN.map((item) => (
                            <View
                                key={item.id}
                                className="flex-row items-center gap-2 py-1.5"
                            >
                                <View
                                    className="h-4 w-4 items-center justify-center rounded-full"
                                    style={{
                                        backgroundColor: item.done
                                            ? '#22c55e'
                                            : tokens.foreground + '20',
                                        borderWidth: item.done ? 0 : 1.5,
                                        borderColor: tokens.foreground + '30',
                                    }}
                                >
                                    {item.done && (
                                        <Check size={10} color="#fff" strokeWidth={3} />
                                    )}
                                </View>
                                <Text
                                    className={`flex-1 text-sm ${
                                        item.done
                                            ? 'text-foreground-muted line-through'
                                            : 'text-foreground'
                                    }`}
                                    numberOfLines={1}
                                >
                                    {item.label}
                                </Text>
                            </View>
                        ))}
                    </Card>
                    <Card className="min-h-[100] flex-1">
                        <Text className="text-foreground mb-3 text-sm font-semibold">
                            This week
                        </Text>
                        <Text className="text-foreground-muted mb-2 text-xs">
                            {MOCK_QUICK_STATS.tasksDone} tasks done
                        </Text>
                        <Text className="text-foreground-muted mb-2 text-xs">
                            {MOCK_QUICK_STATS.focusSessions} focus sessions
                        </Text>
                        <Text className="text-foreground mt-2 text-xs font-medium">
                            Next: {MOCK_QUICK_STATS.nextEvent}
                        </Text>
                    </Card>
                </View>
            </ScrollView>
        </SafeAreaView>
    )
}
