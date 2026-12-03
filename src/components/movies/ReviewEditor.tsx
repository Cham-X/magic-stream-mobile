import { useState } from 'react'
import { Alert, KeyboardAvoidingView, Modal, Platform, Text, View } from 'react-native'
import { Button } from '@/components/ui/Button'
import { TextField } from '@/components/ui/TextField'
import { useUpdateReview } from '@/hooks/queries'
import { getErrorMessage } from '@/lib/api'
import { getRankingStyle } from '@/lib/ranking'
import type { Movie } from '@/types'

/** Admin-only button + bottom sheet to rewrite a review. Claude picks the new ranking. */
export function ReviewEditor({ movie }: { movie: Movie }) {
  const [open, setOpen] = useState(false)
  const [review, setReview] = useState(movie.admin_review)
  const updateReview = useUpdateReview()

  const trimmed = review.trim()
  const valid = trimmed.length >= 2 && trimmed.length <= 5000

  const save = () => {
    updateReview.mutate(
      { imdbId: movie.imdb_id, review: trimmed },
      {
        onSuccess: (updated) => {
          setOpen(false)
          Alert.alert('Review updated', `Claude ranked it: ${getRankingStyle(updated.ranking).label}`)
        },
        onError: (err) => Alert.alert("Couldn't update the review", getErrorMessage(err)),
      },
    )
  }

  return (
    <>
      <Button
        title="Update review"
        icon="sparkles"
        variant="outline"
        onPress={() => {
          setReview(movie.admin_review)
          setOpen(true)
        }}
      />

      <Modal
        visible={open}
        animationType="slide"
        transparent
        onRequestClose={() => {
          if (!updateReview.isPending) setOpen(false)
        }}
      >
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} className="flex-1 justify-end bg-black/60">
          <View className="gap-4 rounded-t-3xl border-t border-border bg-card p-6 pb-10">
            <View className="h-1 w-10 self-center rounded-full bg-border" />
            <View className="gap-1">
              <Text className="text-xl font-bold text-foreground">Update admin review</Text>
              <Text className="text-sm text-muted-foreground">
                Claude reads your review of {movie.title} and picks the matching ranking.
              </Text>
            </View>
            <TextField
              label="Review"
              value={review}
              onChangeText={setReview}
              multiline
              maxLength={5000}
              placeholder="What did you think of it?"
              editable={!updateReview.isPending}
              autoFocus
            />
            <Text className="-mt-2 self-end text-xs text-muted-foreground">{trimmed.length}/5000</Text>
            <View className="flex-row gap-3">
              <Button title="Cancel" variant="ghost" className="flex-1" disabled={updateReview.isPending} onPress={() => setOpen(false)} />
              <Button
                title={updateReview.isPending ? 'Ranking…' : 'Save review'}
                icon="sparkles"
                className="flex-1"
                loading={updateReview.isPending}
                disabled={!valid}
                onPress={save}
              />
            </View>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </>
  )
}
