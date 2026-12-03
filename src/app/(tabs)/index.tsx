import Ionicons from '@expo/vector-icons/Ionicons'
import { useMemo, useState } from 'react'
import { Pressable, Text, TextInput, View } from 'react-native'
import { Logo } from '@/components/common/Logo'
import { EmptyState, ErrorState, LoadingView } from '@/components/common/StateViews'
import { GenreFilter } from '@/components/movies/GenreChips'
import { MovieGrid } from '@/components/movies/MovieGrid'
import { Button } from '@/components/ui/Button'
import { Screen } from '@/components/ui/Screen'
import { useGenres, useMovies } from '@/hooks/queries'
import { getErrorMessage } from '@/lib/api'
import { compareByRanking } from '@/lib/ranking'

type SortKey = 'ranking' | 'title'

export default function BrowseScreen() {
  const movies = useMovies()
  const genres = useGenres()
  const [query, setQuery] = useState('')
  const [genreId, setGenreId] = useState<number | null>(null)
  const [sort, setSort] = useState<SortKey>('ranking')

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()
    return (movies.data ?? [])
      .filter(
        (m) =>
          (!q || m.title.toLowerCase().includes(q)) &&
          (genreId === null || m.genre.some((g) => g.genre_id === genreId)),
      )
      .sort(sort === 'title' ? (a, b) => a.title.localeCompare(b.title) : compareByRanking)
  }, [movies.data, query, genreId, sort])

  const header = (
    <View className="-mx-4 gap-4 pb-2 pt-2">
      <View className="flex-row items-center justify-between px-4">
        <Logo />
      </View>

      <View className="gap-1 px-4">
        <Text className="text-3xl font-bold text-foreground">Browse movies</Text>
        <Text className="text-sm text-muted-foreground">
          {movies.data ? `${visible.length} of ${movies.data.length} titles` : 'Loading the catalogue…'}
        </Text>
      </View>

      {/* Search and sort share the same 48px height. */}
      <View className="flex-row gap-2 px-4">
        <View className="h-12 flex-1 flex-row items-center gap-2 rounded-xl border border-border bg-card px-3">
          <Ionicons name="search" size={18} color="#6f6a7d" />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search titles…"
            placeholderTextColor="#6f6a7d"
            returnKeyType="search"
            accessibilityLabel="Search titles"
            className="flex-1 text-base text-foreground"
          />
          {query.length > 0 && (
            <Pressable onPress={() => setQuery('')} accessibilityLabel="Clear search" hitSlop={8}>
              <Ionicons name="close-circle" size={18} color="#6f6a7d" />
            </Pressable>
          )}
        </View>
        <Pressable
          onPress={() => setSort((s) => (s === 'ranking' ? 'title' : 'ranking'))}
          accessibilityRole="button"
          accessibilityLabel={`Sorted by ${sort === 'ranking' ? 'top ranked' : 'title'}. Tap to change.`}
          className="h-12 flex-row items-center gap-1.5 rounded-xl border border-border bg-card px-3 active:bg-muted"
        >
          <Ionicons name={sort === 'ranking' ? 'trophy-outline' : 'text-outline'} size={16} color="#a78bfa" />
          <Text className="text-sm font-medium text-foreground">{sort === 'ranking' ? 'Top' : 'A–Z'}</Text>
        </Pressable>
      </View>

      {genres.data && <GenreFilter genres={genres.data} selected={genreId} onChange={setGenreId} />}
    </View>
  )

  if (movies.isPending) {
    return (
      <Screen>
        <LoadingView />
      </Screen>
    )
  }

  return (
    <Screen>
      <MovieGrid
        movies={movies.isError ? [] : visible}
        header={header}
        refreshing={movies.isRefetching}
        onRefresh={() => void movies.refetch()}
        empty={
          movies.isError ? (
            <ErrorState message={getErrorMessage(movies.error)} onRetry={() => void movies.refetch()} />
          ) : movies.data.length === 0 ? (
            <EmptyState icon="film-outline" title="No movies yet" description="Movies added by an admin will appear here." />
          ) : (
            <EmptyState
              icon="search"
              title="No matches"
              description="Try a different title or genre."
              action={
                <Button
                  title="Clear filters"
                  variant="outline"
                  onPress={() => {
                    setQuery('')
                    setGenreId(null)
                  }}
                />
              }
            />
          )
        }
      />
    </Screen>
  )
}
