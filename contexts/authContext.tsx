'use client'

import React, { createContext, useContext, useEffect, useState } from 'react'
import { User, AuthResponse } from '@/types'

export interface AuthContextType {
  user: User | null
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
    const initUser = async () => {
      try {
        const res = await fetch('/api/auth/me')
        if (res.ok) {
          const data: AuthResponse = await res.json()
          if (data.success && data.user) {
            setUser(data.user)
          }
        }
      } catch {
        setUser(null)
      }
    }

    initUser()
  }, [])

  return <AuthContext.Provider value={{ user }}>{children}</AuthContext.Provider>
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
