import { NextRequest, NextResponse } from 'next/server'
import jwt from 'jsonwebtoken'
import prisma from '@/lib/prisma'

interface JwtPayload {
  id: number
  name: string
  email: string
}

export async function GET(request: NextRequest) {
  try {
    // 1. 获取 Token：优先从 Authorization 请求头获取，其次从 Cookie 获取
    let token: string | undefined

    const authHeader = request.headers.get('authorization')
    if (authHeader && authHeader.startsWith('Bearer ')) {
      token = authHeader.substring(7)
    } else {
      token = request.cookies.get('auth_token')?.value
    }

    if (!token) {
      return NextResponse.json(
        {
          success: false,
          message: '未登录或未提供认证 Token',
        },
        { status: 401 }
      )
    }

    // 2. 验证并解析 JWT Token
    const secret = process.env.JWT_SECRET || 'your-default-jwt-secret-key'
    let decoded: JwtPayload

    try {
      decoded = jwt.verify(token, secret) as JwtPayload
    } catch {
      return NextResponse.json(
        {
          success: false,
          message: 'Token 无效或已过期',
        },
        { status: 401 }
      )
    }

    // 3. 查询数据库获取最新用户信息（排除 password）
    const user = await prisma.users.findUnique({
      where: { id: decoded.id },
      select: {
        id: true,
        name: true,
        email: true,
      },
    })

    if (!user) {
      return NextResponse.json(
        {
          success: false,
          message: '用户不存在或已被删除',
        },
        { status: 401 }
      )
    }

    // 4. 返回当前登录用户信息
    return NextResponse.json(
      {
        success: true,
        user,
      },
      { status: 200 }
    )
  } catch {
    return NextResponse.json(
      {
        success: false,
        message: '服务器内部错误',
      },
      { status: 500 }
    )
  }
}
