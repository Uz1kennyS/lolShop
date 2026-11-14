import { cookies } from 'next/headers'
import { connection } from 'next/server'
import jwt from 'jsonwebtoken'
import prisma from '@/lib/prisma'
import { User } from '@/types'

interface JwtPayload {
  id: number
  name: string
  email: string
}

/**
 * 服务端鉴权：在 Server Components / Route Handlers 中直接从 Cookie 获取当前登录用户
 */
export async function getCurrentUser(): Promise<User | null> {
  try {
    // 告知 Next.js 16 此处为动态请求阶段，允许安全执行 Date.now() (JWT 验签) 与动态 Cookie
    await connection()

    const cookieStore = await cookies()
    const token = cookieStore.get('auth_token')?.value

    if (!token) {
      return null
    }

    const secret = process.env.JWT_SECRET || 'your-default-jwt-secret-key'
    const decoded = jwt.verify(token, secret) as JwtPayload

    if (!decoded || !decoded.id) {
      return null
    }

    const user = await prisma.users.findUnique({
      where: { id: decoded.id },
      select: {
        id: true,
        name: true,
        email: true,
      },
    })

    return user
  } catch {
    return null
  }
}
