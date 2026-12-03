import type { ReactElement } from 'react'
import { FlatList, RefreshControl, View } from 'react-native'
import { MovieCard } from '@/components/movies/MovieCard'
import type { Movie } from '@/types'

interface MovieGridProps {
  movies: Movie[]
  header?: ReactElement
  empty?: ReactElement
  refreshing?: boolean
  onRefresh?: () => void
}

/** Two-column, pull-to-refresh grid of movie cards. */
export function MovieGrid({ movies, header, empty, refreshing = false, onRefresh }: MovieGridProps) {
  return (
    <FlatList
      data={movies}
      keyExtractor={(m) => m.imdb_id}
      numColumns={2}
      ListHeaderComponent={header}
      ListEmptyComponent={empty}
      contentContainerClassName="gap-4 px-4 pb-10"
      columnWrapperClassName="gap-4"
      renderItem={({ item }) => (
        <View className="flex-1">
          <MovieCard movie={item} />
        </View>
      )}
      refreshControl={
        onRefresh ? (
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#8b5cf6" colors={['#8b5cf6']} />
        ) : undefined
      }
      keyboardShouldPersistTaps="handled"
    />
  )
}
