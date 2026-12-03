import '../global.css'

import { QueryClientProvider } from '@tanstack/react-query'
import { DarkTheme, Stack, ThemeProvider } from 'expo-router'
import { StatusBar } from 'expo-status-bar'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import { AuthProvider } from '@/context/AuthProvider'
import { queryClient } from '@/lib/queryClient'

// Navigation colours to match the Tailwind palette.
const theme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    primary: '#8b5cf6',
    background: '#0d0b14',
    card: '#0d0b14',
    text: '#f5f3fa',
    border: '#2a2634',
  },
}

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <QueryClientProvider client={queryClient}>
        <AuthProvider>
          <ThemeProvider value={theme}>
            <StatusBar style="light" />
            <Stack
              screenOptions={{
                headerStyle: { backgroundColor: '#0d0b14' },
                headerTintColor: '#f5f3fa',
                headerShadowVisible: false,
                contentStyle: { backgroundColor: '#0d0b14' },
              }}
            >
              <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
              <Stack.Screen name="movie/[imdbId]" options={{ title: '', headerTransparent: true }} />
              <Stack.Screen name="login" options={{ presentation: 'modal', title: 'Sign in' }} />
              <Stack.Screen name="register" options={{ presentation: 'modal', title: 'Create account' }} />
              <Stack.Screen name="admin/add-movie" options={{ title: 'Add a movie' }} />
            </Stack>
          </ThemeProvider>
        </AuthProvider>
      </QueryClientProvider>
    </SafeAreaProvider>
  )
}
