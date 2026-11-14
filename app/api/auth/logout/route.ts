import { NextResponse } from 'next/server'

export async function POST() {
  const response = NextResponse.json({ message: 'Logout successful' }, { status: 200 })
  response.cookies.set('auth_token', '', {
    maxAge: 0, //将maxage设置为0，通知浏览器立即销毁
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    path: '/',
  })
  return response
}
