import { createContext } from 'react'
import type { RegisterInput, User } from '@/types'

export interface AuthContextValue {
  user: User | null
  /** True while the first /me check is in flight. */
  isLoading: boolean
  isAuthenticated: boolean
  isAdmin: boolean
  login: (email: string, password: string) => Promise<User>
  register: (input: RegisterInput) => Promise<User>
  logout: () => Promise<void>
}

export const AuthContext = createContext<AuthContextValue | null>(null)
