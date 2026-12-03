import { api } from '@/lib/api'
import type { Genre, Movie, NewMovieInput, Ranking } from '@/types'

export const movieService = {
  async getMovies() {
    const { data } = await api.get<Movie[]>('/movies')
    return data
  },

  async getMovie(imdbId: string) {
    const { data } = await api.get<Movie>(`/movie/${encodeURIComponent(imdbId)}`)
    return data
  },

  async getRecommended() {
    const { data } = await api.get<Movie[]>('/recommendedmovies')
    return data
  },

  async addMovie(movie: NewMovieInput) {
    const { data } = await api.post<Movie>('/movie', movie)
    return data
  },

  async updateReview(imdbId: string, adminReview: string) {
    const { data } = await api.patch<Movie>(`/movie/${encodeURIComponent(imdbId)}/review`, {
      admin_review: adminReview,
    })
    return data
  },

  async getGenres() {
    const { data } = await api.get<Genre[]>('/genres')
    return data
  },

  async getRankings() {
    const { data } = await api.get<Ranking[]>('/rankings')
    return data
  },
}
