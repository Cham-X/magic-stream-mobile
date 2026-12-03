import { router } from 'expo-router'
import { Text, View } from 'react-native'
import { SignInPrompt } from '@/components/auth/SignInPrompt'
import { EmptyState, ErrorState, LoadingView } from '@/components/common/StateViews'
import { MovieGrid } from '@/components/movies/MovieGrid'
import { Button } from '@/components/ui/Button'
import { Screen } from '@/components/ui/Screen'
import { useRecommendedMovies } from '@/hooks/queries'
import { useAuth } from '@/hooks/useAuth'
import { getErrorMessage } from '@/lib/api'

export default function RecommendedScreen() {
  const { user, isLoading } = useAuth()
  const recommended = useRecommendedMovies()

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
        <SignInPrompt title="Picks made for you" description="Sign in to see the best-ranked movies in the genres you love." />
      </Screen>
    )
  }

  const favourites = user.favourite_genres ?? []

  const header = (
    <View className="gap-3 pb-2 pt-4">
      <Text className="text-xs font-bold uppercase tracking-[3px] text-primary">For you</Text>
      <Text className="text-3xl font-bold text-foreground">Picked for {user.first_name}</Text>
      {favourites.length > 0 ? (
        <View className="flex-row flex-wrap items-center gap-2">
          {favourites.map((g) => (
            <View key={g.genre_id} className="rounded-full bg-muted px-3 py-1">
              <Text className="text-xs font-medium text-foreground">{g.genre_name}</Text>
            </View>
          ))}
        </View>
      ) : (
        <Text className="text-muted-foreground">Top-ranked movies based on the genres you love.</Text>
      )}
    </View>
  )

  if (recommended.isPending) {
    return (
      <Screen>
        <LoadingView />
      </Screen>
    )
  }

  return (
    <Screen>
      <MovieGrid
        movies={recommended.data ?? []}
        header={header}
        refreshing={recommended.isRefetching}
        onRefresh={() => void recommended.refetch()}
        empty={
          recommended.isError ? (
            <ErrorState message={getErrorMessage(recommended.error)} onRetry={() => void recommended.refetch()} />
          ) : (
            <EmptyState
              icon={favourites.length === 0 ? 'sparkles-outline' : 'compass-outline'}
              title={favourites.length === 0 ? 'No favourite genres yet' : 'Nothing to recommend yet'}
              description={
                favourites.length === 0
                  ? "Your account has no favourite genres, so there's nothing to base picks on."
                  : 'No movies match your favourite genres yet. Check back when more are added.'
              }
              action={<Button title="Browse all movies" variant="outline" onPress={() => router.navigate('/')} />}
            />
          )
        }
      />
    </Screen>
  )
}
