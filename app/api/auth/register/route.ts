import prisma from '@/lib/prisma'
import { NextResponse } from 'next/server'
import bcrypt from 'bcryptjs'

export async function POST(request: Request) {
  try {
    const { username, password, email } = await request.json()
    if (!username || !password || !email) {
      return NextResponse.json(
        {
          success: false,
          message: 'all fields required',
        },
        { status: 400 }
      )
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        {
          success: false,
          message: 'invalid email format',
        },
        { status: 400 }
      )
    }

    if (password.length < 6) {
      return NextResponse.json(
        {
          success: false,
          message: 'password must be at least 6 characters',
        },
        { status: 400 }
      )
    }
    const existingUser = await prisma.users.findUnique({
      where: { email },
    })
    if (existingUser) {
      return NextResponse.json(
        {
          success: false,
          message: 'user already exists',
        },
        { status: 400 }
      )
    }

    //将用户密码加密存储
    const hashedPassword = await bcrypt.hash(password, 10)
    const user = await prisma.users.create({
      data: {
        name: username,
        email,
        password: hashedPassword,
      },
    })

    if (user) {
      return NextResponse.json(
        {
          success: true,
          message: 'user created successfully',
        },
        { status: 201 }
      )
    }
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
