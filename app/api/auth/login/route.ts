import prisma from '@/lib/prisma'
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

    // 将 token 写入 httpOnly Cookie，方便后续鉴权
    // 同源请求自动携带cookie
    response.cookies.set('auth_token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 60 * 60 * 24 * 7, // 7 天
      path: '/',
    })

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
