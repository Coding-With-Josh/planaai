import React from 'react'
import { SafeAreaView, Text, View } from 'react-native'

export default function AI() {
  return (
    <SafeAreaView className="flex-1 bg-background">
      <View className="flex-1 items-center justify-center px-6">
        <Text className="text-foreground text-center text-lg font-medium">
          AI
        </Text>
        <Text className="text-foreground-muted mt-2 text-center text-sm">
          Talk to Plana. Plan your now.
        </Text>
      </View>
    </SafeAreaView>
  )
}
