import { create } from 'zustand'
import type { User } from 'firebase/auth'

interface AppState {
  user: User | null
  role: string | null
  permissions: string[]
  currentBranch: string | null
  setUser: (user: User | null, role: string | null, permissions: string[], branch: string | null) => void
  clearUser: () => void
}

export const useAppStore = create<AppState>((set) => ({
  user: null,
  role: null,
  permissions: [],
  currentBranch: null,
  setUser: (user, role, permissions, branch) => set({ user, role, permissions, currentBranch: branch }),
  clearUser: () => set({ user: null, role: null, permissions: [], currentBranch: null }),
}))
