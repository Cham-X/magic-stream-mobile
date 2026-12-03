import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useAuth } from '@/hooks/useAuth'
import { movieService } from '@/services/movieService'
import type { Movie, NewMovieInput } from '@/types'

/** One place for every cache key, so invalidation can't drift out of sync. */
export const queryKeys = {
  movies: ['movies'] as const,
  movie: (imdbId: string) => ['movies', imdbId] as const,
  recommended: (userId: string) => ['recommended', userId] as const,
  genres: ['genres'] as const,
  rankings: ['rankings'] as const,
}

const ONE_HOUR = 60 * 60 * 1000

export function useMovies() {
  return useQuery({ queryKey: queryKeys.movies, queryFn: movieService.getMovies })
}

export function useMovie(imdbId: string) {
  return useQuery({
    queryKey: queryKeys.movie(imdbId),
    queryFn: () => movieService.getMovie(imdbId),
    enabled: Boolean(imdbId),
  })
}

export function useRecommendedMovies() {
  const { user } = useAuth()
  return useQuery({
    queryKey: queryKeys.recommended(user?.user_id ?? ''),
    queryFn: movieService.getRecommended,
    enabled: Boolean(user),
  })
}

/** Genres and rankings almost never change, so keep them for an hour. */
export function useGenres() {
  return useQuery({ queryKey: queryKeys.genres, queryFn: movieService.getGenres, staleTime: ONE_HOUR })
}

export function useRankings() {
  return useQuery({ queryKey: queryKeys.rankings, queryFn: movieService.getRankings, staleTime: ONE_HOUR })
}

export function useAddMovie() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (movie: NewMovieInput) => movieService.addMovie(movie),
    onSuccess: (created: Movie) => {
      qc.setQueryData(queryKeys.movie(created.imdb_id), created)
      void qc.invalidateQueries({ queryKey: queryKeys.movies, exact: true })
      void qc.invalidateQueries({ queryKey: ['recommended'] })
    },
  })
}

export function useUpdateReview() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ imdbId, review }: { imdbId: string; review: string }) =>
      movieService.updateReview(imdbId, review),
    onSuccess: (updated: Movie) => {
      qc.setQueryData(queryKeys.movie(updated.imdb_id), updated)
      void qc.invalidateQueries({ queryKey: queryKeys.movies, exact: true })
      void qc.invalidateQueries({ queryKey: ['recommended'] })
    },
  })
}
