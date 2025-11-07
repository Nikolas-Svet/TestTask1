import { defineStore } from 'pinia'
import type { IUser } from '@/types/user.ts'

interface State {
  isAuthenticated: boolean
  user: IUser | null
  loginModalOpen: boolean
}

export const LS_KEY = 'auth:user'

export const useAuthStore = defineStore('auth', {
  state: (): State => ({
    isAuthenticated: false,
    user: null,
    loginModalOpen: false,
  }),

  actions: {
    openLogin() {
      this.loginModalOpen = true
    },
    closeLogin() {
      this.loginModalOpen = false
    },

    setUser(user: IUser) {
      this.user = user
      this.isAuthenticated = true
      localStorage.setItem(LS_KEY, JSON.stringify(user))
    },

    clearUser() {
      this.user = null
      this.isAuthenticated = false
      localStorage.removeItem(LS_KEY)
    },

    hydrate() {
      try {
        const raw = localStorage.getItem(LS_KEY)
        if (!raw) return
        const u = JSON.parse(raw) as IUser
        this.user = u
        this.isAuthenticated = true
      } catch {}
    },
  },
})
