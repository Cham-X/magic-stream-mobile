import Ionicons from '@expo/vector-icons/Ionicons'
import type { ComponentProps } from 'react'
import { ActivityIndicator, Pressable, Text } from 'react-native'

type Variant = 'primary' | 'outline' | 'ghost' | 'destructive'

interface ButtonProps {
  title: string
  onPress?: () => void
  variant?: Variant
  icon?: ComponentProps<typeof Ionicons>['name']
  loading?: boolean
  disabled?: boolean
  className?: string
}

const CONTAINER: Record<Variant, string> = {
  primary: 'bg-primary active:bg-violet-600',
  outline: 'border border-border bg-card active:bg-muted',
  ghost: 'active:bg-muted',
  destructive: 'bg-rose-500/15 active:bg-rose-500/25',
}
const LABEL: Record<Variant, string> = {
  primary: 'text-primary-foreground',
  outline: 'text-foreground',
  ghost: 'text-foreground',
  destructive: 'text-rose-400',
}
const ICON_COLOR: Record<Variant, string> = {
  primary: '#ffffff',
  outline: '#f5f3fa',
  ghost: '#f5f3fa',
  destructive: '#fb7185',
}

export function Button({ title, onPress, variant = 'primary', icon, loading, disabled, className = '' }: ButtonProps) {
  const inactive = disabled || loading
  return (
    <Pressable
      onPress={onPress}
      disabled={inactive}
      accessibilityRole="button"
      accessibilityState={{ disabled: inactive, busy: loading }}
      className={`h-12 flex-row items-center justify-center gap-2 rounded-xl px-5 ${CONTAINER[variant]} ${inactive ? 'opacity-60' : ''} ${className}`}
    >
      {loading ? (
        <ActivityIndicator color={ICON_COLOR[variant]} size="small" />
      ) : (
        icon && <Ionicons name={icon} size={18} color={ICON_COLOR[variant]} />
      )}
      <Text className={`text-base font-semibold ${LABEL[variant]}`}>{title}</Text>
    </Pressable>
  )
}
