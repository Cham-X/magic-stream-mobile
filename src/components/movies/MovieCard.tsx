import { Link } from 'expo-router'
import { Pressable, Text, View } from 'react-native'
import { Poster } from '@/components/movies/Poster'
import { RankingBadge } from '@/components/movies/RankingBadge'
import type { Movie } from '@/types'

export function MovieCard({ movie }: { movie: Movie }) {
  return (
    <Link href={{ pathname: '/movie/[imdbId]', params: { imdbId: movie.imdb_id } }} asChild>
      <Pressable
        accessibilityLabel={`${movie.title}, ranked ${movie.ranking?.ranking_name?.trim() ?? 'not ranked'}`}
        className="flex-1 overflow-hidden rounded-2xl border border-border bg-card active:opacity-80"
      >
        <View>
          <Poster uri={movie.poster_path} />
          <RankingBadge ranking={movie.ranking} className="absolute left-2 top-2" />
        </View>
        <View className="gap-1 p-3">
          <Text numberOfLines={2} className="font-semibold leading-tight text-foreground">
            {movie.title}
          </Text>
          <Text numberOfLines={1} className="text-xs text-muted-foreground">
            {movie.genre.map((g) => g.genre_name).join(' • ')}
          </Text>
        </View>
      </Pressable>
    </Link>
  )
}
