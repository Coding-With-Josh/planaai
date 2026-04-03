import { Tabs } from 'expo-router'
import { Platform } from 'react-native'
import { HapticTab } from '@/components/HapticTab'
import TabBarBackground from '@/components/ui/TabBarBackground'
import { useThemeTokens } from '@/lib/theme/ThemeProvider'
import { Home, Sparkles, Calendar, TrendingUp, User } from 'lucide-react-native'

export default function TabLayout() {
    const tokens = useThemeTokens()

    const activeTintColor = tokens.buttonPrimaryBg
    const inactiveTintColor = tokens.foregroundMuted

    return (
        <Tabs
            screenOptions={{
                tabBarActiveTintColor: activeTintColor,
                tabBarInactiveTintColor: inactiveTintColor,
                tabBarShowLabel: true,
                tabBarLabelStyle: { fontSize: 12, letterSpacing: -0.7 },
                headerShown: false,
                tabBarButton: HapticTab,
                tabBarBackground: TabBarBackground,
                tabBarStyle: Platform.select({
                    ios: {
                        position: 'absolute',
                        borderTopWidth: 0,
                        borderTopColor: 'transparent',
                        backgroundColor: 'transparent',
                        shadowOpacity: 0,
                        elevation: 0,
                        paddingTop: 3,
                    },
                    default: {
                        borderTopWidth: 0,
                        borderTopColor: 'transparent',
                        backgroundColor: 'transparent',
                        shadowOpacity: 0,
                        elevation: 0,
                        paddingBottom: 4,
                    },
                }),
            }}
        >
            <Tabs.Screen
                name="home"
                options={{
                    title: 'Home',
                    tabBarIcon: ({ color, focused }) => (
                        <Home size={focused ? 24 : 20} color={color} />
                    ),
                }}
            />
            <Tabs.Screen
                name="ai"
                options={{
                    title: 'AI',
                    tabBarIcon: ({ color, focused }) => (
                        <Sparkles size={focused ? 24 : 20} color={color} />
                    ),
                }}
            />
            <Tabs.Screen
                name="plan"
                options={{
                    title: 'Plan',
                    tabBarIcon: ({ color, focused }) => (
                        <Calendar size={focused ? 24 : 20} color={color} />
                    ),
                }}
            />
            <Tabs.Screen
                name="progress"
                options={{
                    title: 'Progress',
                    tabBarIcon: ({ color, focused }) => (
                        <TrendingUp size={focused ? 24 : 20} color={color} />
                    ),
                }}
            />
            <Tabs.Screen
                name="me"
                options={{
                    title: 'Me',
                    tabBarIcon: ({ color, focused }) => (
                        <User size={focused ? 24 : 20} color={color} />
                    ),
                }}
            />
        </Tabs>
    )
}
