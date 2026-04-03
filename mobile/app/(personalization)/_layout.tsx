import { Stack } from 'expo-router'

export default function Layout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="plan-type" />
      <Stack.Screen name="preferences" />
      <Stack.Screen name="introducing-hey-plana" />
    </Stack>
  )
}
