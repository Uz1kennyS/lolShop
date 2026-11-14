import { NextResponse } from 'next/server'
import { getCurrentUser } from '@/lib/auth'

export async function GET() {
  const user = await getCurrentUser()

  if (!user) {
    return NextResponse.json(
      {
        success: false,
        message: '未登录或登录已过期',
      },
      { status: 401 }
    )
  }

  return NextResponse.json(
    {
      success: true,
      user,
    },
    { status: 200 }
  )
}
