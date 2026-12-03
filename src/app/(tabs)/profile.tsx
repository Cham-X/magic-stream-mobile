import Ionicons from '@expo/vector-icons/Ionicons'
import { router } from 'expo-router'
import { Alert, ScrollView, Text, View } from 'react-native'
import { SignInPrompt } from '@/components/auth/SignInPrompt'
import { LoadingView } from '@/components/common/StateViews'
import { Button } from '@/components/ui/Button'
import { Screen } from '@/components/ui/Screen'
import { useAuth } from '@/hooks/useAuth'
import { API_BASE_URL } from '@/lib/api'

export default function ProfileScreen() {
  const { user, isAdmin, isLoading, logout } = useAuth()

  if (isLoading) {
    return (
      <Screen>
        <LoadingView />
      </Screen>
    )
  }

  if (!user) {
    return (
      <Screen>
        <SignInPrompt title="Your MagicStream account" description="Sign in to get recommendations, watch trailers and more." />
      </Screen>
    )
  }

  const initials = `${user.first_name[0] ?? ''}${user.last_name[0] ?? ''}`.toUpperCase()

  const confirmSignOut = () =>
    Alert.alert('Sign out?', 'You can sign back in any time.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Sign out', style: 'destructive', onPress: () => void logout() },
    ])

  return (
    <Screen>
      <ScrollView contentContainerClassName="gap-6 p-4 pb-12">
        <Text className="text-3xl font-bold text-foreground">Profile</Text>

        <View className="flex-row items-center gap-4 rounded-2xl border border-border bg-card p-5">
          <View className="size-16 items-center justify-center rounded-full bg-primary">
            <Text className="text-xl font-bold text-white">{initials}</Text>
          </View>
          <View className="flex-1 gap-1">
            <View className="flex-row items-center gap-2">
              <Text className="text-lg font-semibold text-foreground" numberOfLines={1}>
                {user.first_name} {user.last_name}
              </Text>
              {isAdmin && (
                <View className="flex-row items-center gap-1 rounded-full bg-primary/15 px-2 py-0.5">
                  <Ionicons name="shield-checkmark" size={11} color="#a78bfa" />
                  <Text className="text-xs font-semibold text-violet-300">Admin</Text>
                </View>
              )}
            </View>
            <Text className="text-sm text-muted-foreground" numberOfLines={1}>{user.email}</Text>
          </View>
        </View>

        <View className="gap-3">
          <Text className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">Favourite genres</Text>
          {user.favourite_genres.length > 0 ? (
            <View className="flex-row flex-wrap gap-2">
              {user.favourite_genres.map((g) => (
                <View key={g.genre_id} className="rounded-full border border-border bg-card px-3.5 py-1.5">
                  <Text className="text-sm text-foreground">{g.genre_name}</Text>
                </View>
              ))}
            </View>
          ) : (
            <Text className="text-muted-foreground">None chosen.</Text>
          )}
        </View>

        {isAdmin && (
          <View className="gap-3">
            <Text className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">Admin</Text>
            <Button title="Add a movie" icon="add-circle" onPress={() => router.push('/admin/add-movie')} />
          </View>
        )}

        <Button title="Sign out" icon="log-out-outline" variant="destructive" onPress={confirmSignOut} />

        <Text className="text-center text-xs text-muted-foreground">Connected to {API_BASE_URL}</Text>
      </ScrollView>
    </Screen>
  )
}
