import { cookies, headers } from 'next/headers'
import { connection } from 'next/server'
import { NextResponse } from 'next/server'
import jwt from 'jsonwebtoken'
import prisma from '@/lib/prisma'
import { User } from '@/types'

interface JwtPayload {
  id: number
  name: string
  email: string
}

export const AUTH_COOKIE_NAME = 'auth_token'

export function getCookieOptions(maxAge = 60 * 60 * 24 * 7) {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax' as const,
    domain: process.env.COOKIE_DOMAIN || undefined,
    maxAge,
    path: '/',
  }
}

/**
 * 统一提取 Token：
 * 1. 优先从请求头 Authorization: Bearer <token> 或 x-auth-token 获取（方便其他项目/移动端共用）
 * 2. 回退从 httpOnly Cookie (auth_token) 获取（同源或同主域子域名共享）
 */
export async function getAuthToken(request?: Request): Promise<string | null> {
  let authHeader: string | null = null
  let customTokenHeader: string | null = null

  if (request) {
    authHeader = request.headers.get('authorization')
    customTokenHeader = request.headers.get('x-auth-token')
  } else {
    const headerStore = await headers()
    authHeader = headerStore.get('authorization')
    customTokenHeader = headerStore.get('x-auth-token')
  }

  if (authHeader) {
    const match = authHeader.match(/^Bearer\s+(.+)$/i)
    if (match?.[1]) {
      return match[1].trim()
    }
  }

  if (customTokenHeader) {
    return customTokenHeader.trim()
  }

  const cookieStore = await cookies()
  return cookieStore.get(AUTH_COOKIE_NAME)?.value ?? null
}

/**
 * 服务端鉴权：在 Server Components / Server Actions / Route Handlers 中获取当前登录用户
 */
export async function getCurrentUser(request?: Request): Promise<User | null> {
  try {
    // 告知 Next.js 16 此处为动态请求阶段，允许安全执行 Date.now() (JWT 验签) 与动态 Cookie/Header
    await connection()

    const token = await getAuthToken(request)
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

/**
 * API 路由拦截器：自动校验登录状态并注入 user，未登录统一返回 401
 */
export function withAuth<TArgs extends unknown[]>(
  handler: (user: User, request: Request, ...args: TArgs) => Promise<Response> | Response
) {
  return async (request: Request, ...args: TArgs) => {
    const user = await getCurrentUser(request)

    if (!user) {
      return NextResponse.json(
        {
          success: false,
          message: '未登录或登录已过期',
        },
        { status: 401 }
      )
    }

    return handler(user, request, ...args)
  }
}

/**
 * Server Action 拦截器：自动校验登录状态并注入 user，未登录统一返回 { success: false, message: '请先登录' }
 */
export function withActionAuth<TArgs extends unknown[], TResult>(
  action: (user: User, ...args: TArgs) => Promise<TResult>
) {
  return async (...args: TArgs): Promise<TResult | { success: false; message: string }> => {
    const user = await getCurrentUser()

    if (!user) {
      return { success: false, message: '请先登录' }
    }

    return action(user, ...args)
  }
}
