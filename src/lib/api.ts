import axios, { create, isAxiosError, type AxiosError, type InternalAxiosRequestConfig } from 'axios'
import Constants from 'expo-constants'
import { Platform } from 'react-native'

/**
 * Where the Go backend lives (just the server address, without /api).
 * 1. EXPO_PUBLIC_API_URL from .env, if set (use this for a deployed server).
 * 2. Otherwise, in development, the computer running `expo start` on port 8080.
 *    Expo knows that computer's LAN address, so a real phone on the same Wi-Fi works too.
 */
function resolveServerUrl(): string {
  const fromEnv = process.env.EXPO_PUBLIC_API_URL
  // Accept the address with or without a trailing /api so it's never doubled.
  if (fromEnv) return fromEnv.replace(/\/+$/, '').replace(/\/api$/, '')

  const host = Constants.expoConfig?.hostUri?.split(':')[0]
  if (host) return `http://${host}:8080`

  // Fallbacks for emulators: Android's emulator reaches the computer via 10.0.2.2.
  return Platform.OS === 'android' ? 'http://10.0.2.2:8080' : 'http://localhost:8080'
}

/** Every backend route lives under /api, e.g. GET /api/movies. */
export const API_BASE_URL = `${resolveServerUrl()}/api`

/**
 * The session lives in httpOnly cookies set by the backend. React Native's
 * networking layer stores and sends them like a browser would; this code
 * never reads or stores a token itself.
 */
const DEFAULT_HEADERS = {
  // The backend rejects state-changing requests without this header (CSRF protection).
  'X-Requested-With': 'XMLHttpRequest',
}

export const api = create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  headers: DEFAULT_HEADERS,
  timeout: 30_000,
})

type SessionListener = () => void
const sessionExpiredListeners = new Set<SessionListener>()

/** Called when the session can't be refreshed, so the UI can sign the user out. */
export function onSessionExpired(listener: SessionListener) {
  sessionExpiredListeners.add(listener)
  return () => {
    sessionExpiredListeners.delete(listener)
  }
}

// Several requests can fail with 401 at once; share a single refresh call between them.
let refreshing: Promise<boolean> | null = null

async function refreshSession(): Promise<boolean> {
  try {
    await axios.post(`${API_BASE_URL}/auth/refresh`, null, {
      withCredentials: true,
      headers: DEFAULT_HEADERS,
    })
    return true
  } catch {
    return false
  }
}

type RetryableConfig = InternalAxiosRequestConfig & { _retried?: boolean }
const NO_RETRY_URLS = ['/auth/login', '/auth/register', '/auth/refresh', '/auth/logout']

api.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const original = error.config as RetryableConfig | undefined

    if (
      error.response?.status === 401 &&
      original &&
      !original._retried &&
      !NO_RETRY_URLS.includes(original.url ?? '')
    ) {
      original._retried = true
      refreshing ??= refreshSession().finally(() => {
        refreshing = null
      })

      if (await refreshing) return api(original)

      sessionExpiredListeners.forEach((listener) => listener())
    }

    return Promise.reject(error)
  },
)

/** Turns any API error into a sentence a person can read. */
export function getErrorMessage(err: unknown, fallback = 'Something went wrong'): string {
  if (isAxiosError(err)) {
    if (!err.response) return `Can't reach the server at ${API_BASE_URL}. Is the backend running?`
    if (err.response.status === 429) return 'Too many attempts. Please wait a minute and try again.'
    const data = err.response.data as { error?: string } | undefined
    if (data?.error) return data.error
  }
  return fallback
}

export function isUnauthorized(err: unknown) {
  return isAxiosError(err) && err.response?.status === 401
}
