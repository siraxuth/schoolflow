import { MotiView } from 'moti'
import { SafeAreaView, Text, View } from 'react-native'

export default function HomeScreen() {
  return (
    <SafeAreaView className="flex-1 bg-secondary">
      <View className="flex-1 items-center justify-center px-6">
        <MotiView
          from={{ opacity: 0, translateY: 16 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ type: 'timing', duration: 400 }}
          className="items-center"
        >
          <View className="mb-4 h-16 w-16 items-center justify-center rounded-2xl bg-primary">
            <Text className="text-2xl text-white">🚌</Text>
          </View>
          <Text className="font-display text-2xl font-bold text-slate-900">SchoolFlow Driver</Text>
          <Text className="mt-2 text-center text-sm text-muted">
            Real-time route tracking for school bus drivers
          </Text>
        </MotiView>
      </View>
    </SafeAreaView>
  )
}
