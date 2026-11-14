'use client'

import React, { createContext, useContext } from 'react'
import { useRouter } from 'next/navigation'
import { User } from '@/types'

export interface AuthContextType {
  user: User | null
  logout: () => Promise<void>
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined)

/**
 * 官方推荐模式：由根布局 (Server Component) 直出 initialUser，
 * 客户端 Context 仅作为分发中枢，零额外网络请求、零客户端闪烁。
 */
export const AuthProvider = ({
  children,
  initialUser = null,
}: {
  children: React.ReactNode
  initialUser?: User | null
}) => {
  const router = useRouter()

  const logout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' })
    } catch {
      // 容错处理
    } finally {
      router.push('/login')
      router.refresh()
    }
  }

  return (
    <AuthContext.Provider value={{ user: initialUser, logout }}>{children}</AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
