import { defineStore } from 'pinia'
import type { User } from '@/services/auth/auth.types'

interface AuthState {
  user: User | null
  accessToken: string | null
}

export const useAuthStore = defineStore('auth', {
  state: (): AuthState => ({
    user: null,
    accessToken: null,
  }),

  getters: {
    isAuthenticated: (state) =>
      !!state.accessToken,
  },

  actions: {
    setAuth(payload: {
      user: User
      accessToken: string
    }) {
      this.user = payload.user
      this.accessToken = payload.accessToken
    },

    clearAuth() {
      this.user = null
      this.accessToken = null
    },
  },
})
