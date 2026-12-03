import { Link, router } from 'expo-router'
import { useState } from 'react'
import { KeyboardAvoidingView, Platform, ScrollView, Text, View } from 'react-native'
import { Logo } from '@/components/common/Logo'
import { Button } from '@/components/ui/Button'
import { TextField } from '@/components/ui/TextField'
import { useAuth } from '@/hooks/useAuth'
import { getErrorMessage } from '@/lib/api'

export default function LoginScreen() {
  const { login } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  const submit = async () => {
    setError(null)
    setSubmitting(true)
    try {
      await login(email.trim(), password)
      router.back()
    } catch (err) {
      setError(getErrorMessage(err, "Couldn't sign you in"))
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} className="flex-1 bg-background">
      <ScrollView contentContainerClassName="gap-8 p-6" keyboardShouldPersistTaps="handled">
        <View className="gap-4">
          <Logo size="lg" />
          <View className="gap-1">
            <Text className="text-3xl font-bold text-foreground">Welcome back</Text>
            <Text className="text-muted-foreground">Sign in to watch trailers and get your recommendations.</Text>
          </View>
        </View>

        <View className="gap-4">
          <TextField
            label="Email"
            value={email}
            onChangeText={setEmail}
            placeholder="you@example.com"
            keyboardType="email-address"
            autoCapitalize="none"
            autoComplete="email"
            textContentType="emailAddress"
          />
          <TextField
            label="Password"
            value={password}
            onChangeText={setPassword}
            placeholder="••••••••"
            secureTextEntry
            autoComplete="current-password"
            textContentType="password"
            onSubmitEditing={submit}
            returnKeyType="go"
          />
          {error && <Text className="rounded-xl bg-rose-500/10 px-4 py-3 text-sm text-rose-300">{error}</Text>}
          <Button title="Sign in" icon="log-in" loading={submitting} disabled={!email || !password} onPress={submit} />
        </View>

        <View className="flex-row justify-center gap-1">
          <Text className="text-muted-foreground">New to MagicStream?</Text>
          <Link href="/register" replace>
            <Text className="font-semibold text-primary">Create an account</Text>
          </Link>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  )
}
