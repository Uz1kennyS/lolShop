import prisma from '@/lib/prisma'
import { AUTH_COOKIE_NAME, getCookieOptions } from '@/lib/auth'
import { NextResponse } from 'next/server'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'

export async function POST(request: Request) {
  try {
    const { password, email } = await request.json()
    if (!password || !email) {
      return NextResponse.json(
        {
          success: false,
          message: 'all fields required',
        },
        { status: 400 }
      )
    }
    const user = await prisma.users.findUnique({
      where: { email },
    })
    if (!user) {
      return NextResponse.json(
        {
          success: false,
          message: '用户名或密码错误!',
        },
        { status: 400 }
      )
    }
    const iscorrectPwd = await bcrypt.compare(password, user.password)
    if (!iscorrectPwd) {
      return NextResponse.json(
        {
          success: false,
          message: '用户名或密码错误!',
        },
        { status: 400 }
      )
    }
    // 生成 JWT Token
    const token = jwt.sign(
      {
        id: user.id,
        name: user.name,
        email: user.email,
      },
      process.env.JWT_SECRET || 'your-default-jwt-secret-key',
      { expiresIn: '7d' }
    )
    console.log(token)

    const response = NextResponse.json(
      {
        success: true,
        message: '登录成功',
        token,
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
        },
      },
      { status: 200 }
    )

    // 将 token 写入 httpOnly Cookie，方便同源/同主域子域名共享鉴权
    // 若其他跨域项目需共用，可直接使用响应体中的 token，并通过 Authorization: Bearer <token> 传递
    response.cookies.set(AUTH_COOKIE_NAME, token, getCookieOptions())

    return response
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: 'internal server error',
      },
      { status: 500 }
    )
  }
}
