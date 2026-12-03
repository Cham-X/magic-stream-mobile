import Ionicons from '@expo/vector-icons/Ionicons'
import { Text, View } from 'react-native'
import { getRankingStyle } from '@/lib/ranking'
import type { Ranking } from '@/types'

export function RankingBadge({ ranking, className = '' }: { ranking?: Ranking; className?: string }) {
  const style = getRankingStyle(ranking)
  return (
    <View className={`flex-row items-center gap-1 self-start rounded-full border px-2.5 py-1 ${style.container} ${className}`}>
      <Ionicons name="star" size={11} color={style.color} />
      <Text className={`text-xs font-semibold ${style.text}`}>{style.label}</Text>
    </View>
  )
}
