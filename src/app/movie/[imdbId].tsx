import Ionicons from '@expo/vector-icons/Ionicons'
import { Image } from 'expo-image'
import { useLocalSearchParams } from 'expo-router'
import { Linking, Pressable, ScrollView, Text, View } from 'react-native'
import { SignInPrompt } from '@/components/auth/SignInPrompt'
import { ErrorState, LoadingView } from '@/components/common/StateViews'
import { Poster } from '@/components/movies/Poster'
import { RankingBadge } from '@/components/movies/RankingBadge'
import { ReviewEditor } from '@/components/movies/ReviewEditor'
import { TrailerPlayer } from '@/components/movies/TrailerPlayer'
import { Screen } from '@/components/ui/Screen'
import { useMovie } from '@/hooks/queries'
import { useAuth } from '@/hooks/useAuth'
import { getErrorMessage } from '@/lib/api'

export default function MovieScreen() {
  const { imdbId = '' } = useLocalSearchParams<{ imdbId: string }>()
  const { isAuthenticated, isAdmin, isLoading } = useAuth()
  const { data: movie, isPending, isError, error, refetch } = useMovie(isAuthenticated ? imdbId : '')

  if (isLoading) return <LoadingView />

  if (!isAuthenticated) {
    return (
      <Screen edges={['top', 'bottom']}>
        <SignInPrompt title="Sign in to watch" description="Movie pages and trailers are for signed-in members." />
      </Screen>
    )
  }

  if (isPending) return <LoadingView />

  if (isError || !movie) {
    return (
      <Screen edges={['top', 'bottom']} className="justify-center px-4">
        <ErrorState message={getErrorMessage(error, 'Movie not found')} onRetry={() => void refetch()} />
      </Screen>
    )
  }

  return (
    <ScrollView className="flex-1 bg-background" contentContainerClassName="pb-12">
      {/* Blurred poster backdrop */}
      <View className="h-72">
        <Image source={{ uri: movie.poster_path }} contentFit="cover" blurRadius={30} style={{ position: 'absolute', inset: 0, opacity: 0.5 }} />
        <View className="absolute inset-0 bg-background/40" />
        <View className="absolute bottom-0 h-24 w-full bg-background/80" />
      </View>

      <View className="-mt-48 gap-6 px-4">
        <View className="flex-row gap-4">
          <View className="w-32 overflow-hidden rounded-2xl border border-white/10">
            <Poster uri={movie.poster_path} />
          </View>
          <View className="flex-1 justify-end gap-2 pb-1">
            <RankingBadge ranking={movie.ranking} />
            <Text className="text-2xl font-black leading-tight text-foreground">{movie.title}</Text>
            <Text className="text-xs text-muted-foreground">{movie.genre.map((g) => g.genre_name).join(' • ')}</Text>
          </View>
        </View>

        <TrailerPlayer youtubeId={movie.youtube_id} title={movie.title} />

        <View className="gap-4 rounded-2xl border border-border bg-card p-5">
          <View className="flex-row items-center gap-2">
            <Ionicons name="chatbubble-ellipses" size={16} color="#a78bfa" />
            <Text className="font-semibold text-foreground">Admin review</Text>
          </View>
          <Text className="text-base leading-relaxed text-foreground/90">
            {movie.admin_review || 'No review yet.'}
          </Text>
          {isAdmin && <ReviewEditor movie={movie} />}
        </View>

        <Pressable
          onPress={() => Linking.openURL(`https://www.imdb.com/title/${movie.imdb_id}/`)}
          accessibilityRole="link"
          className="flex-row items-center justify-center gap-2 rounded-xl border border-border py-3 active:bg-muted"
        >
          <Text className="font-medium text-foreground">View on IMDb</Text>
          <Ionicons name="open-outline" size={16} color="#f5f3fa" />
        </Pressable>
      </View>
    </ScrollView>
  )
}
