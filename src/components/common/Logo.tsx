import Ionicons from '@expo/vector-icons/Ionicons'
import { Text, View } from 'react-native'

export function Logo({ size = 'md' }: { size?: 'md' | 'lg' }) {
  const box = size === 'lg' ? 'size-12 rounded-2xl' : 'size-9 rounded-xl'
  const text = size === 'lg' ? 'text-3xl' : 'text-xl'
  return (
    <View className="flex-row items-center gap-2.5">
      <View className={`${box} items-center justify-center bg-primary`}>
        <Ionicons name="film" size={size === 'lg' ? 24 : 18} color="#ffffff" />
      </View>
      <Text className={`${text} font-bold text-foreground`}>
        Magic<Text className="text-primary">Stream</Text>
      </Text>
    </View>
  )
}
