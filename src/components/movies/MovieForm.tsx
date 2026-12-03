import { useState } from 'react'
import { Pressable, Text, View } from 'react-native'
import { GenrePicker } from '@/components/movies/GenreChips'
import { Poster } from '@/components/movies/Poster'
import { Button } from '@/components/ui/Button'
import { TextField } from '@/components/ui/TextField'
import type { Genre, NewMovieInput, Ranking } from '@/types'

interface MovieFormProps {
  genres: Genre[]
  rankings: Ranking[]
  submitting: boolean
  onSubmit: (movie: NewMovieInput) => void
}

/** Pulls the video id out of a full YouTube link, or returns the input unchanged. */
function toYouTubeId(value: string) {
  const match = value.match(/(?:v=|youtu\.be\/|embed\/)([\w-]{11})/)
  return match ? match[1] : value.trim()
}

export function MovieForm({ genres, rankings, submitting, onSubmit }: MovieFormProps) {
  const [imdbId, setImdbId] = useState('')
  const [title, setTitle] = useState('')
  const [poster, setPoster] = useState('')
  const [youtube, setYoutube] = useState('')
  const [review, setReview] = useState('')
  const [selectedGenres, setSelectedGenres] = useState<Genre[]>([])
  const [ranking, setRanking] = useState<Ranking | null>(null)
  const [error, setError] = useState<string | null>(null)

  const submit = () => {
    if (!/^tt\d{5,}$/.test(imdbId.trim())) return setError('IMDb ID should look like tt1234567.')
    if (title.trim().length < 2) return setError('Title must be at least 2 characters.')
    if (!/^https?:\/\//.test(poster.trim())) return setError('Poster must be a full image URL.')
    if (!youtube.trim()) return setError("Add the trailer's YouTube ID or link.")
    if (selectedGenres.length === 0) return setError('Pick at least one genre.')
    if (!ranking) return setError('Choose a ranking.')
    setError(null)
    onSubmit({
      imdb_id: imdbId.trim(),
      title: title.trim(),
      poster_path: poster.trim(),
      youtube_id: toYouTubeId(youtube),
      admin_review: review.trim(),
      genre: selectedGenres,
      ranking: { ranking_value: ranking.ranking_value, ranking_name: ranking.ranking_name.trim() },
    })
  }

  return (
    <View className="gap-5">
      <View className="flex-row gap-4">
        <View className="w-24 overflow-hidden rounded-xl border border-border">
          <Poster uri={poster.trim()} />
        </View>
        <View className="flex-1 justify-center gap-1">
          <Text className="font-semibold text-foreground" numberOfLines={2}>{title || 'Movie title'}</Text>
          <Text className="text-xs text-muted-foreground" numberOfLines={2}>
            {selectedGenres.map((g) => g.genre_name).join(' • ') || 'Genres'}
          </Text>
        </View>
      </View>

      <TextField label="IMDb ID" value={imdbId} onChangeText={setImdbId} placeholder="tt7131622" autoCapitalize="none" autoCorrect={false} />
      <TextField label="Title" value={title} onChangeText={setTitle} placeholder="Once Upon a Time in Hollywood" />
      <TextField label="Poster URL" value={poster} onChangeText={setPoster} placeholder="https://image.tmdb.org/t/p/w300/…" autoCapitalize="none" keyboardType="url" autoCorrect={false} />
      <TextField label="YouTube trailer" value={youtube} onChangeText={setYoutube} placeholder="Video ID or full YouTube link" autoCapitalize="none" autoCorrect={false} />

      <View className="gap-2">
        <Text className="text-sm font-medium text-foreground">Genres</Text>
        <GenrePicker genres={genres} value={selectedGenres} onChange={setSelectedGenres} />
      </View>

      <View className="gap-2">
        <Text className="text-sm font-medium text-foreground">Ranking</Text>
        <View className="flex-row flex-wrap gap-2">
          {rankings.map((r) => {
            const active = ranking?.ranking_value === r.ranking_value
            return (
              <Pressable
                key={r.ranking_value}
                onPress={() => setRanking(r)}
                accessibilityRole="radio"
                accessibilityState={{ selected: active }}
                className={`rounded-full border px-3.5 py-2 ${active ? 'border-primary bg-primary/15' : 'border-border bg-card'}`}
              >
                <Text className={`text-sm ${active ? 'text-foreground' : 'text-muted-foreground'}`}>
                  {r.ranking_name.trim().replace('_', ' ')}
                </Text>
              </Pressable>
            )
          })}
        </View>
      </View>

      <TextField label="Admin review (optional)" value={review} onChangeText={setReview} multiline placeholder="Your take on the movie" />

      {error && <Text className="rounded-xl bg-rose-500/10 px-4 py-3 text-sm text-rose-300">{error}</Text>}

      <Button title="Add movie" icon="save" loading={submitting} onPress={submit} />
    </View>
  )
}
