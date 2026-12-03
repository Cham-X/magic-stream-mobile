export interface Genre {
  genre_id: number
  genre_name: string
}

export interface Ranking {
  ranking_value: number
  ranking_name: string
}

export interface Movie {
  _id?: string
  imdb_id: string
  title: string
  poster_path: string
  youtube_id: string
  genre: Genre[]
  admin_review: string
  ranking: Ranking
}

export type Role = 'ADMIN' | 'USER'

export interface User {
  user_id: string
  first_name: string
  last_name: string
  email: string
  role: Role
  favourite_genres: Genre[]
  created_at: string
}

export interface RegisterInput {
  first_name: string
  last_name: string
  email: string
  password: string
  favourite_genres: Genre[]
}

export type NewMovieInput = Omit<Movie, '_id'>
