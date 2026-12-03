import { api, isUnauthorized } from '@/lib/api'
import type { RegisterInput, User } from '@/types'

/** The backend sets and clears the session cookies; these calls only ever see the profile. */
export const authService = {
  async login(email: string, password: string) {
    const { data } = await api.post<User>('/auth/login', { email, password })
    return data
  },

  async register(input: RegisterInput) {
    const { data } = await api.post<User>('/auth/register', input)
    return data
  },

  /** The signed-in user, or null when there is no valid session. */
  async me(): Promise<User | null> {
    try {
      const { data } = await api.get<User>('/me')
      return data
    } catch (err) {
      if (isUnauthorized(err)) return null
      throw err
    }
  },

  async logout() {
    await api.post('/auth/logout')
  },
}
