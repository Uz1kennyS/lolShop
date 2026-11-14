import type { Metadata } from 'next'
import './globals.css'
import { Suspense } from 'react'
import { AuthProvider } from '@/contexts/authContext'
import { getCurrentUser } from '@/lib/auth'

export const metadata: Metadata = {
  title: '品质好物，正品低价，高性价比，潮流大牌',
  description: '提供专业的购物体验',
}

// 异步组件：在服务端流式读取 Cookie
async function AuthUserLoader({ children }: { children: React.ReactNode }) {
  const user = await getCurrentUser()
  return <AuthProvider initialUser={user}>{children}</AuthProvider>
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh">
      <body className="bg-slate-100 text-slate-900">
        <Suspense fallback={<AuthProvider initialUser={null}>{children}</AuthProvider>}>
          <AuthUserLoader>{children}</AuthUserLoader>
        </Suspense>
      </body>
    </html>
  )
}
