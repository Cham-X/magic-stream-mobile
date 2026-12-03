import { router } from 'expo-router'
import { View } from 'react-native'
import { EmptyState } from '@/components/common/StateViews'
import { Button } from '@/components/ui/Button'

/** Shown in place of signed-in-only content. */
export function SignInPrompt({ title, description }: { title: string; description: string }) {
  return (
    <View className="flex-1 justify-center px-4">
      <EmptyState
        icon="lock-closed"
        title={title}
        description={description}
        action={
          <View className="w-full gap-3">
            <Button title="Sign in" icon="log-in" onPress={() => router.push('/login')} />
            <Button title="Create an account" variant="outline" onPress={() => router.push('/register')} />
          </View>
        }
      />
    </View>
  )
}
