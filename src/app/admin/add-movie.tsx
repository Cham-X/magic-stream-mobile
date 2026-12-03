import { router } from 'expo-router'
import { Alert, KeyboardAvoidingView, Platform, ScrollView, View } from 'react-native'
import { EmptyState, ErrorState, LoadingView } from '@/components/common/StateViews'
import { MovieForm } from '@/components/movies/MovieForm'
import { useAddMovie, useGenres, useRankings } from '@/hooks/queries'
import { useAuth } from '@/hooks/useAuth'
import { getErrorMessage } from '@/lib/api'
import type { NewMovieInput } from '@/types'

export default function AddMovieScreen() {
  const { isAdmin, isLoading } = useAuth()
  const genres = useGenres()
  const rankings = useRankings()
  const addMovie = useAddMovie()

  // The backend enforces this too; this only keeps non-admins out of the form.
  if (isLoading) return <LoadingView />
  if (!isAdmin) {
    return (
      <View className="flex-1 justify-center bg-background px-4">
        <EmptyState icon="shield-outline" title="Admins only" description="Only admins can add movies." />
      </View>
    )
  }

  if (genres.isPending || rankings.isPending) return <LoadingView />

  const submit = (movie: NewMovieInput) =>
    addMovie.mutate(movie, {
      onSuccess: (created) => {
        Alert.alert('Movie added', `${created.title} is now in the catalogue.`)
        router.replace({ pathname: '/movie/[imdbId]', params: { imdbId: created.imdb_id } })
      },
      onError: (err) => Alert.alert("Couldn't add the movie", getErrorMessage(err)),
    })

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} className="flex-1 bg-background">
      <ScrollView contentContainerClassName="p-4 pb-12" keyboardShouldPersistTaps="handled">
        {genres.isError || rankings.isError || !genres.data || !rankings.data ? (
          <ErrorState
            message={getErrorMessage(genres.error ?? rankings.error, "Couldn't load form options")}
            onRetry={() => {
              void genres.refetch()
              void rankings.refetch()
            }}
          />
        ) : (
          <MovieForm genres={genres.data} rankings={rankings.data} submitting={addMovie.isPending} onSubmit={submit} />
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  )
}
