import { useQuery, useQueryClient } from '@tanstack/react-query'
import { useCallback, useEffect, useMemo, type ReactNode } from 'react'
import { AuthContext, type AuthContextValue } from '@/context/auth-context'
import { onSessionExpired } from '@/lib/api'
import { authService } from '@/services/authService'
import type { RegisterInput } from '@/types'

const ME_KEY = ['me'] as const

export function AuthProvider({ children }: { children: ReactNode }) {
  const queryClient = useQueryClient()

  // Who is signed in comes from the server, using the session cookie.
  const me = useQuery({ queryKey: ME_KEY, queryFn: authService.me, staleTime: Infinity, retry: false })
  const user = me.data ?? null

  /** Forget the user and every cached response that belonged to them. */
  const resetSession = useCallback(() => {
    queryClient.removeQueries({ predicate: (q) => q.queryKey[0] !== ME_KEY[0] })
    queryClient.setQueryData(ME_KEY, null)
  }, [queryClient])

  useEffect(() => onSessionExpired(resetSession), [resetSession])

  const login = useCallback(
    async (email: string, password: string) => {
      const profile = await authService.login(email, password)
      queryClient.setQueryData(ME_KEY, profile)
      return profile
    },
    [queryClient],
  )

  const register = useCallback(
    async (input: RegisterInput) => {
      await authService.register(input)
      return login(input.email, input.password)
    },
    [login],
  )

  const logout = useCallback(async () => {
    try {
      await authService.logout()
    } catch {
      // Even if the server call fails, the user is signed out locally.
    }
    resetSession()
  }, [resetSession])

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isLoading: me.isPending,
      isAuthenticated: user !== null,
      isAdmin: user?.role === 'ADMIN',
      login,
      register,
      logout,
    }),
    [user, me.isPending, login, register, logout],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
