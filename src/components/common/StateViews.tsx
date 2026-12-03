import Ionicons from '@expo/vector-icons/Ionicons'
import type { ComponentProps, ReactNode } from 'react'
import { ActivityIndicator, Text, View } from 'react-native'
import { Button } from '@/components/ui/Button'

type IconName = ComponentProps<typeof Ionicons>['name']

export function LoadingView() {
  return (
    <View className="flex-1 items-center justify-center bg-background py-16">
      <ActivityIndicator color="#8b5cf6" size="large" />
    </View>
  )
}

interface EmptyStateProps {
  icon: IconName
  title: string
  description?: string
  action?: ReactNode
}

export function EmptyState({ icon, title, description, action }: EmptyStateProps) {
  return (
    <View className="items-center gap-4 rounded-2xl border border-dashed border-border bg-card/40 px-6 py-12">
      <View className="size-14 items-center justify-center rounded-full bg-primary/15">
        <Ionicons name={icon} size={26} color="#8b5cf6" />
      </View>
      <View className="items-center gap-1">
        <Text className="text-lg font-semibold text-foreground">{title}</Text>
        {description && <Text className="text-center text-sm text-muted-foreground">{description}</Text>}
      </View>
      {action}
    </View>
  )
}

export function ErrorState({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <View className="gap-3 rounded-2xl border border-rose-500/30 bg-rose-500/10 p-4">
      <View className="flex-row items-center gap-2">
        <Ionicons name="warning" size={18} color="#fb7185" />
        <Text className="font-semibold text-rose-300">Something went wrong</Text>
      </View>
      <Text className="text-sm text-rose-200/90">{message}</Text>
      {onRetry && <Button title="Try again" icon="refresh" variant="outline" onPress={onRetry} />}
    </View>
  )
}
