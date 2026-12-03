import { Link, router } from 'expo-router'
import { useState } from 'react'
import { ActivityIndicator, KeyboardAvoidingView, Platform, ScrollView, Text, View } from 'react-native'
import { GenrePicker } from '@/components/movies/GenreChips'
import { Button } from '@/components/ui/Button'
import { TextField } from '@/components/ui/TextField'
import { useGenres } from '@/hooks/queries'
import { useAuth } from '@/hooks/useAuth'
import { getErrorMessage } from '@/lib/api'
import type { Genre } from '@/types'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function RegisterScreen() {
  const { register } = useAuth()
  const genres = useGenres()
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [favourites, setFavourites] = useState<Genre[]>([])
  const [error, setError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  const validate = () => {
    if (firstName.trim().length < 2 || lastName.trim().length < 2) return 'First and last name must be at least 2 characters.'
    if (!EMAIL_RE.test(email.trim())) return 'Please enter a valid email address.'
    if (password.length < 8 || password.length > 72) return 'Password must be 8-72 characters.'
    if (password !== confirm) return "Passwords don't match."
    return null
  }

  const submit = async () => {
    const problem = validate()
    if (problem) return setError(problem)
    setError(null)
    setSubmitting(true)
    try {
      await register({
        first_name: firstName.trim(),
        last_name: lastName.trim(),
        email: email.trim(),
        password,
        favourite_genres: favourites,
      })
      router.dismissAll()
      router.navigate('/recommended')
    } catch (err) {
      setError(getErrorMessage(err, "Couldn't create your account"))
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} className="flex-1 bg-background">
      <ScrollView contentContainerClassName="gap-6 p-6 pb-12" keyboardShouldPersistTaps="handled">
        <View className="gap-1">
          <Text className="text-3xl font-bold text-foreground">Create your account</Text>
          <Text className="text-muted-foreground">Pick the genres you love and we&apos;ll do the rest.</Text>
        </View>

        <View className="flex-row gap-3">
          <View className="flex-1">
            <TextField label="First name" value={firstName} onChangeText={setFirstName} autoComplete="given-name" />
          </View>
          <View className="flex-1">
            <TextField label="Last name" value={lastName} onChangeText={setLastName} autoComplete="family-name" />
          </View>
        </View>
        <TextField label="Email" value={email} onChangeText={setEmail} placeholder="you@example.com" keyboardType="email-address" autoCapitalize="none" autoComplete="email" />
        <TextField label="Password" value={password} onChangeText={setPassword} placeholder="8-72 characters" secureTextEntry autoComplete="new-password" textContentType="newPassword" />
        <TextField label="Confirm password" value={confirm} onChangeText={setConfirm} secureTextEntry autoComplete="new-password" />

        <View className="gap-3">
          <View>
            <Text className="text-sm font-medium text-foreground">Favourite genres</Text>
            <Text className="text-xs text-muted-foreground">We use these to recommend movies for you.</Text>
          </View>
          {genres.isPending ? (
            <ActivityIndicator color="#8b5cf6" />
          ) : (
            <GenrePicker genres={genres.data ?? []} value={favourites} onChange={setFavourites} />
          )}
        </View>

        {error && <Text className="rounded-xl bg-rose-500/10 px-4 py-3 text-sm text-rose-300">{error}</Text>}
        <Button title="Create account" icon="person-add" loading={submitting} onPress={submit} />

        <View className="flex-row justify-center gap-1">
          <Text className="text-muted-foreground">Already have an account?</Text>
          <Link href="/login" replace>
            <Text className="font-semibold text-primary">Sign in</Text>
          </Link>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  )
}
