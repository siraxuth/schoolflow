import { SafeAreaView, Text, View } from 'react-native'

export default function TrackingScreen() {
  return (
    <SafeAreaView className="flex-1 bg-surface">
      <View className="flex-1 items-center justify-center">
        <Text className="font-display text-lg font-semibold text-slate-900">Live Tracking</Text>
        <Text className="mt-1 text-sm text-muted">Map view — coming soon</Text>
      </View>
    </SafeAreaView>
  )
}
